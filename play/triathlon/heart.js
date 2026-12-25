(()=>{var Vd=Object.create;var Sh=Object.defineProperty;var Wd=Object.getOwnPropertyDescriptor;var Xd=Object.getOwnPropertyNames;var Yd=Object.getPrototypeOf,qd=Object.prototype.hasOwnProperty;var wh=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var xn=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Qd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Xd(t))!qd.call(i,s)&&s!==e&&Sh(i,s,{get:()=>t[s],enumerable:!(n=Wd(t,s))||n.enumerable});return i};var yn=(i,t,e)=>(e=i!=null?Vd(Yd(i)):{},Qd(t||!i||!i.__esModule?Sh(e,"default",{value:i,enumerable:!0}):e,i));var Vo=xn((db,Go)=>{(function(i){"use strict";let t=(u,f,m)=>u.map((A,g)=>A+f[g]*(m??1)),e=(u,f)=>u.map((m,A)=>m-f[A]),n=(u,f)=>u[0]*f[0]+u[1]*f[1]+u[2]*f[2],s=u=>{let f=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/f,u[1]/f,u[2]/f]},r=(u,f)=>[u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]],a=(u,f,m)=>u.map((A,g)=>A+(f[g]-A)*m),l=(u,f,m)=>u+(f-u)*m,c=(u,f,m)=>Math.max(f,Math.min(m,u)),o={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function d(u,f,m){let A=s(a(f,s(t(u,f,.42)),m)),g=n(A,u),h=c(g,-.342,.588),y=s(r(u,[1,0,0])),S=e(A,u.map(M=>M*g)),b=n(S,y)>.02?s(S):y;return s(t(b.map(M=>M*Math.sqrt(1-h*h)),u,h))}function v(u,f){let m=u.q,A=s(m.sp),g=(I,C,P)=>{let k=[Math.cos(C),P||0,-Math.sin(C)],j=n(I,k);return s(e(k,[I[0]*j,I[1]*j,I[2]*j]))},h=s([Math.cos(m.pt||0),m.pdrop||0,-Math.sin(m.pt||0)]),y=g(A,m.pt||0,(m.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=t(S.pel,A,o.lo);let b=s(m.ch),M=g(b,m.tw||0,-(m.pdrop||0)*.5),x=r(M,b),p=s(m.hd);S.che=t(S.wai,b,o.up),S.nec=t(t(S.che,s(a(b,p,.4)),o.neck),x,.008),S.hea=t(t(S.nec,p,o.head*.92),[0,0,1],.012);for(let[I,C]of[["L",1],["R",-1]]){let P=m["g"+I]||0,k=s(m["a"+I]),j=Math.max(0,k[1]+.25);S["sh"+I]=t(t(t(S.che,M,(o.sh-j*.022)*C),b,-.034+j*.05+(m.br||0)*.02),x,P),S["el"+I]=t(S["sh"+I],k,o.ua);let Q=s(m["f"+I]);S["wr"+I]=t(S["el"+I],Q,o.fa),S["fd"+I]=Q,S["ha"+I]=t(S["wr"+I],Q,.075),S["hi"+I]=t(t(S.pel,h,o.hip*C),A,-.03);let B=s(m["t"+I]),K=s(m["s"+I]);S["kn"+I]=t(S["hi"+I],B,o.thigh),S["an"+I]=t(S["kn"+I],K,o.shin);let et=m["p"+I],st=m["y"+I]||0,V=[Math.sin(st),0,Math.cos(st)],it=s(e(V,[K[0]*n(V,K)*.3,K[1]*n(V,K)*.3,K[2]*n(V,K)*.3])),q=m["d"+I]?s(m["d"+I]):d(K,V,c(et,0,1)),tt=s(r([1,0,0],q));!m["d"+I]&&tt[1]>0&&Math.abs(tt[1])>.02&&et<.2&&tt.forEach((gt,ct)=>tt[ct]=-gt);let ht=n(tt,K)<0?tt.map(gt=>-gt):tt;S["fw"+I]=q,S["so"+I]=ht,S["tw"+I]=m["e"+I]?s(m["e"+I]):s(t(q,ht,-.62*c(et,0,1)*(K[2]<-.1&&K[1]<-.5?1:.25))),S["he"+I]=t(t(S["an"+I],q,-.052),ht,o.ank),S["ba"+I]=t(t(S["an"+I],q,.098),ht,o.ank),S["to"+I]=t(S["ba"+I],S["tw"+I],.062),S["b0"+I]=S["he"+I],S["b1"+I]=t(S["ba"+I],ht,.004),S["b2"+I]=S["to"+I]}let _=9;for(let I of["b0L","b1L","b2L","b0R","b1R","b2R"])_=Math.min(_,S[I][1]);u.lo!=null&&(_=u.lo);let R=m.w>=0?l(S.anL[2],S.anR[2],m.w):0,E=Math.cos(u.yaw),L=Math.sin(u.yaw),z=Math.cos(u.bank||0),N=Math.sin(u.bank||0),G=I=>{let C=I[1]-_,P=I[0]*z-C*N,k=I[0]*N+C*z,j=I[2]-R;return[P*E+j*L+f[0],k,-P*L+j*E+f[2]]},D=G([0,0,0]),U=I=>e(G(I),D),O={},X=/^(so|fw|tw|fd)[LR]$/;for(let I in S)O[I]=X.test(I)?U(S[I]):G(S[I]);O.low=_,O.up=U(A),O.left=U(y),O.cu=U(b),O.cl=U(M),O.cf=U(x),O.pf=U(r(y,A)),O.hu=U(p);let W=m.hy||0,J=[Math.sin(W),0,Math.cos(W)],$=n(p,J);return O.hf=U(s(e(J,p.map(I=>I*$)))),O.bodyL=U([1,0,0]),O.ground=[f[0],0,f[2]],O}i.LightJoints={L:o,joints:v},typeof Go<"u"&&Go.exports&&(Go.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var df=xn((pb,Wo)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof wh<"u"&&Vo();function s(r,a,l,c){let o=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,d=l||0,v=Object.assign({},o,{ch:[o.ch[0],o.ch[1],o.ch[2]-.012*d],br:.25*d});return n.joints({q:v,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Wo<"u"&&Wo.exports&&(Wo.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var pf=xn((gb,Xo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,l=.098,c=9.8,o=.052,d=.062,v=(C,P,k)=>Math.max(P,Math.min(k,C)),u=(C,P,k)=>C+(P-C)*k,f=C=>(C=v(C,0,1),C*C*(3-2*C)),m=C=>(C%1+1)%1,A=C=>{let P=Math.hypot(...C)||1;return C.map(k=>k/P)},g=(C,P,k)=>A(C.map((j,Q)=>u(j,P[Q],k)));function h(C,P){let k=0;for(;k<C.length-2&&C[k+1][0]<=P;)k++;let j=C[k],Q=C[k+1],B=C[k-1]||[2*j[0]-Q[0],j[1]],K=C[k+2]||[2*Q[0]-j[0],Q[1]],et=Q[0]-j[0],st=v((P-j[0])/et,0,1),V=(Q[1]-B[1])/(Q[0]-B[0])*et,it=(K[1]-j[1])/(K[0]-j[0])*et,q=st*st,tt=q*st;return(2*tt-3*q+1)*j[1]+(tt-2*q+st)*V+(-2*tt+3*q)*Q[1]+(tt-q)*it}let y={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=C=>Math.min(.62+.205*C,1.6+.051*C),b=C=>Math.min(.95,.59+.055*C),M=5.4,x=(n+s)*.997,p=64,_=.17,R=-.27,E=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function L(C,P){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},y,C),size:P||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:_,b:2,g:!0},R:{z:R,b:22,g:!0}}}}function z(C,P){let k=E[0],j=E[1],Q=f(P),B=u(k.px,j.px,Q);C.on=!1,C.set=Q,C.f.L.z=_-B,C.f.R.z=R-B,C.slope=0,C.load=1,C.f.L.b=u(k.bL,j.bL,Q),C.f.R.b=u(k.bR,j.bR,Q),C.px=B*C.size}function N(C){C.on=!0,C.t=0,C.ph=.5,C.acc=.9,C.f.L.g=!0,C.f.R.g=!1,C.f.L.len=C.f.L.z+.5,C.f.L.z0=C.f.L.z,C.f.R.u0=.5,C.f.L.b0=null}let G=(C,P,k,j)=>4+1.55*Math.max(0,C-5.5)+Math.atan(P/c)/t+Math.atan(.0049*k*Math.abs(k)/c)/t+j*(j>0?26:17),D=C=>-.05-.27*Math.max(0,C.acc)+.16*Math.max(0,-C.acc)+(C.CL||b(C.v))*.47,U=C=>f(Math.max(0,C.acc)/.5),O=3.9;function X(C,P,k){let j=Math.max(0,P.v)/C.size;C.t+=k,C.v=j,C.acc+=(v((P.a||0)/M,-.6,1)-C.acc)*(1-Math.exp(-k/.1)),C.slope+=((P.slope||0)-C.slope)*(1-Math.exp(-k/.15)),C.tired=P.tired||0;let Q=C.slope;C.SL=u(S(j),Math.min(S(j),Math.max(.6,j/O)),C.on?U(C):0)*C.st.len*(1-.6*Q)*(1-.22*v((Math.abs(P.bend||0)-.35)/.65,0,1)),C.CL=b(j)*(1+1.2*Q)*(1+.1*C.tired),C.sd=v(C.CL/(2*C.SL),.12,.42);let B=j*k,K=C.ph;C.hit="";let et=P.hop;if(C.pre=0,C.leap){let st=C.leap;C.sd=st.c2/2,C.ph+=k*(1-st.c2)/2/st.tf,Math.floor(C.ph*2)>st.n&&(C.leap=null,C.abs=1,C.absT=st.tf)}else{let st=v(C.sd*2,.05,.98),V=m(C.ph*2);if(C.abs&&V>st&&(C.abs=0),et&&et.id!==C.did&&C.on){let q=et.d/C.size,tt=m(st-V),ht=Math.max(0,Math.round(q/C.SL-tt)),gt=(tt+ht)*C.SL;gt>.12&&(C.SL*=v(q/gt,.84,1.18)),ht===0&&V<st&&(C.pre=1,C.preT=et.tf)}C.ph+=B/(2*C.SL);let it=m(C.ph*2);C.pre&&it>=st&&(C.leap={tf:et.tf,c2:st,n:Math.floor(C.ph*2)},C.did=et.id,C.pre=0)}for(let st of["R","L"]){let V=st==="R"?0:.5,it=m(C.ph+V),q=m(K+V),tt=C.f[st];it<q&&(tt.g=!0,tt.out=!1,tt.z=D(C),tt.z0=tt.z,tt.len=C.CL,C.hit=st==="R"?"right":"left",C.n++),tt.g&&(tt.z-=B,tt.s=v((tt.z0-tt.z)/tt.len,0,1),(tt.out||tt.z<=tt.z0-tt.len||it>=Math.max(C.sd,.44))&&(tt.g=!1,tt.u0=Math.min(it,.6)))}}let W=(C,P)=>(P*15+4*(1-f(C/.25)))*(1-f((C-.3)/.2))+(58+8*P)*Math.pow(f((C-.34)/.86),1.05);function J(C,P,k,j,Q){let B=Math.atan(Q||0);j-=C*(Q||0);let K,et,st,V;do K=P*t-B,et=C-l*Math.cos(K)+a*Math.sin(K)-k,st=j-(l*Math.sin(K)+a*Math.cos(K)+.004),V=Math.hypot(et,st),P+=.4;while(V>x&&et<0&&P<p);let it=V>x;return V=v(V,.3,x),{th:(Math.atan2(et,st)+Math.acos(v((n*n+V*V-s*s)/(2*n*V),-1,1)))/t,out:it,kn:180-Math.acos(v((n*n+s*s-V*V)/(2*n*s),-1,1))/t,b:K}}function $(C,P){P=P||{};let k=C.st,j=C.v,Q=Math.max(0,C.acc),B=Math.max(0,-C.acc),K=P.tired||0,et=C.on&&P.dig||0,st=et*(1-K*.28),V=U(C),it=C.on?f((et-.62)/.34)*(1-K*.25)*(1-.6*V):0,q=P.br||0,tt=C.slope,ht=C.sd,gt=v(j/6.5,0,1.1),ct=m(C.ph),Mt=E[0],vt=E[1],bt=k.rd||{},Nt=Ht=>u(Mt[Ht],vt[Ht]+(bt[Ht]||0),C.set),Ut=C.on?f(C.t/.42):0,H=Math.cos(e*2*ct),Et=C.on?v(.35+j/4,0,1):0,kt=G(j*C.size,C.acc*M*C.size,P.wind==null?j*C.size:P.wind,tt)+k.lean+15*V+2.2*H*gt,Jt=kt*.93-3*H*gt+K*4+st*1.5-q*2.2,_t=Math.min(kt*.42,22)-4+K*2.5*(1+Math.sin(e*2*ct)*.8)-q*1.5*(et+K)+k.head,he=.17*Et*k.twist*Math.cos(e*(ct-.8))*(1+Q*.5+st*.2),Xt=-he*(1.75+.95*st+.45*it+.4*K),Ot=C.SL/Math.max(1.2,j),F=m(ct*2),w=v(ht*2,.05,.98),rt=Ot*w,yt=C.leap?C.leap.tf:Ot-rt,pt=C.leap?Math.sin(Math.PI*v((F-w)/(1-w),0,1)):0,Tt=c*yt/2,wt=.835-.085*Q-.012*K,ut=(F-w)/(1-w)*yt,dt=Ht=>Math.min(.1,c*Ht/2*rt/Math.PI*1.1),St=Math.min(.05,Tt*rt/Math.PI*1.25+.006)*k.bounce*(1+K*.3),Bt=f(F/w),Y=C.pre?u(St,Math.max(St,dt(C.preT)),Bt):C.abs?u(Math.max(St,dt(C.absT)),St,Bt):St,ft=Math.sin(Math.PI*v(F/w,0,1));C.load=C.on?F<w?1+Y*Math.pow(Math.PI/rt,2)/c*ft:0:1;let xt=F<w?wt-Y*ft:wt+(Tt*ut-c*ut*ut/2)*(C.leap?1:k.bounce);kt+=3*pt,Jt-=2*pt,Ut<1&&(kt=u(Nt("sp"),kt,Ut),Jt=u(Nt("ch"),Jt,Ut),_t=u(Nt("hd"),_t,Ut),he=u(Nt("pt"),he,Ut),Xt=u(Nt("tw"),Xt,Ut),xt=u(Nt("Y"),xt,Ut));let At=F<w?Math.sin(Math.PI*F/w):0,It=ct<.5?-1:1,Lt=It*(.022*At*gt+.03*K*Math.sin(Math.PI*F))*Ut,Kt=It*.07*At*gt*Ut,mt={w:-1,hy:0,ph:ct,amp:1,roll:0,pt:he,tw:Xt,pdrop:Kt,px:C.on?0:C.px||0},ee=(Ht,ce)=>[Ht,-Math.cos(ce),Math.sin(ce)],Yt=(25+5.6*Math.min(j,7.6))*k.knee*(1-K*.13)+Q*6+st*(19-15*V)+it*9+tt*90,Pt=(52+10*Math.min(j,7.4))*k.kick*(1-K*.07)-Q*24+st*8+it*6;for(let[Ht,ce,Ze]of[["R",-1,0],["L",1,.5]]){let fe=C.f[Ht],Ii=m(ct+Ze),$i=[Math.sin(ce*.05),0,Math.cos(.05)],ts=-.03*Math.sin(kt*t)-Math.sin(he)*r*ce,es=xt-.03*Math.cos(kt*t),De,on,ln;mt["y"+Ht]=ce*.05;let ns=Re=>[$i[0]*Math.cos(Re),-Math.sin(Re),Math.cos(Re)];if(fe.g){C.on&&(fe.b=C.n<1&&Ht==="L"?u(fe.b0=fe.b0==null?fe.b:fe.b0,62,f((fe.s||0)/.95)):W(fe.s||0,Q)+60*tt*(1-f((fe.s||0)/.3)));let Re=J(fe.z,fe.b,ts,es,tt);De=Re.th,on=Re.kn,ln=ns(Re.b),fe.th=De,fe.kn=on,fe.ba=Re.b,fe.out=Re.out&&C.on&&fe.z<0,mt["e"+Ht]=[$i[0],tt-.02,1],mt["p"+Ht]=v(Re.b/1.1,0,1)}else{let Re=fe.u=v((Ii-(fe.u0||0))/(1-(fe.u0||0)),0,1),T=.17*Et*k.twist*Math.cos(e*(Ze-.8+(ce<0,0)))*(1+Q*.5),Z=J(D(C),W(0,Q)+60*tt,-.03*Math.sin(kt*t)-Math.sin(T)*r*ce,wt-.03,tt),lt={th:fe.th,kn:fe.kn};if(lt.th==null){let ne=J(fe.z,fe.b,ts,es,tt);lt.th=fe.th=ne.th,lt.kn=fe.kn=ne.kn}let at=Math.max(Yt,Z.th+8),ot=Math.max(Pt,lt.kn+10);De=h([[-.1,lt.th+7],[0,lt.th],[.1,lt.th+1-6*it],[.3,u(lt.th,at,.36-.05*it)],[.55,at*.94],[.68,at],[.84,u(at,Z.th,.45)],[1,Z.th],[1.1,Z.th-9]],Re),on=h([[-.1,lt.kn-4],[0,lt.kn],[.14,u(lt.kn,ot,.6-.12*it)],[.36,ot],[.56,ot*.9],[.76,u(ot,Z.kn,.55)],[.92,Math.max(9,u(ot,Z.kn,.97))],[1,Z.kn],[1.1,Z.kn+6]],Re),pt&&(Ii>.5?(De+=20*pt,on=Math.max(8,on-6*pt)):(De-=9*pt,on+=16*pt));let Ct=fe.ba==null?fe.b*t:fe.ba,zt=Z.b,Rt=.045*Math.sin(Math.PI*v(Re,0,1)),Dt=0,Qt,jt;do{let ne=(De-on)*t,Gt=ne+(88-36*Math.exp(-Re*9))*t;ln=g(g([$i[0]*.8,-Math.cos(Gt),Math.sin(Gt)],ns(Ct),1-f(Re/.22)),ns(zt),f((Re-.66)/.34)),jt=g([$i[0],tt-.02,1],ln,f(Re/.16));let ie=es-n*Math.cos(De*t)-s*Math.cos(ne),Ae=Math.hypot(ln[0],ln[2]),pe=-a*Ae*(ln[2]<0?-1:1);Qt=Math.min(ie+pe-o*ln[1],ie+pe+l*ln[1],ie+pe+l*ln[1]+d*jt[1])-Rt-tt*(ts+n*Math.sin(De*t)+s*Math.sin(ne)),Qt<0&&(De+=Math.min(3,-Qt*90),on+=Math.min(6,-Qt*180))}while(Qt<-.001&&++Dt<14);mt["p"+Ht]=.2,mt["e"+Ht]=jt}mt["d"+Ht]=ln,mt["t"+Ht]=ee(-ce*.05+ce*.03*K,De*t),mt["s"+Ht]=ee(-ce*.015,(De-on)*t);let pi=Math.cos(e*(Ii-.29)),vn=pi*(1+.3*st*(1-pi*pi)),Li=-ce*(P.bend||0),Pi=(14+26*gt+Q*15+st*25+it*12)*k.arm*(1-K*.16)*(Li>0?1+.22*Li:1+.32*Li),Gs=I(C,Ht),$n=-13-27*V+Pi*(1-.24*V)*vn+(vn>0?3:0)-4*st,is=93+k.elbow+(11+24*st)*Math.max(0,vn)+11*Math.min(0,vn)-14*Math.exp(-Math.pow((vn+.1)/.35,2))-K*6-st*10*Math.max(0,-vn),Vs=.16+.12*Math.max(0,-vn)+K*.16+k.out+.12*Math.max(0,Li)+.2*pt,ss=C.on?f(C.t/.3):0;$n=u(Gs[0],$n,ss),Vs=u(Gs[1],Vs,ss),is=u(Gs[2],is,ss);let Nr=($n+is)*t;$n*=t,mt["a"+Ht]=[ce*Vs,-Math.cos($n),Math.sin($n)],mt["f"+Ht]=[-ce*u(.05,.42,v(.5+vn*.5,0,1))*u(.3,1,ss),-Math.cos(Nr),Math.sin(Nr)],mt["g"+Ht]=vn*.03*gt}return mt.br=q*.9+K*.7+et*.25,mt.lo=-xt,mt.sp=[Lt,Math.cos(kt*t),Math.sin(kt*t)],mt.ch=[-Lt*.7+(P.turn||0),Math.cos(Jt*t),Math.sin(Jt*t)],mt.hd=[Lt*.3+Math.sin(e*ct)*(.03*K+.05*K*et),Math.cos(_t*t),Math.sin(_t*t)],mt}let I=(C,P)=>E[0].arm["a"+P].map((k,j)=>u(k,E[1].arm["a"+P][j]+(C.st.rd&&j!==1?j?C.st.rd.el||0:(P==="L"?-1:1)*(C.st.rd.arm||0):0),C.set));i.LightStride={create:L,stand:z,go:N,step:X,pose:$,STYLE:y,AMAX:M,stepLen:S,contact:b,lean:G},typeof Xo<"u"&&Xo.exports&&(Xo.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var mf=xn((vb,Yo)=>{(function(i){"use strict";let t={wait:[142,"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",15],joy:[171,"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",30],up:[186,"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",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(t[c][1]):Buffer.from(t[c][1],"base64").toString("binary"),o=>o.charCodeAt(0)));function l(c,o){let d=a(c),v=t[c][0],u=Math.max(0,Math.min(v-1.001,o*t[c][2])),f=Math.floor(u),m=u-f,A=h=>(d[f*s+h]+(d[(f+1)*s+h]-d[f*s+h])*m)/126,g={pL:0,pR:0};return e.forEach((h,y)=>{g[h]=[A(y*3),A(y*3+1),A(y*3+2)]}),n.forEach((h,y)=>{g[h]=A(e.length*3+y)*2}),g}i.LightActs={at:l,secs:c=>t[c][0]/t[c][2]},typeof Yo<"u"&&Yo.exports&&(Yo.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var gf=xn((xb,qo)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,y)=>Object.assign({},y==="body"?t:y==="wear"?n:e,(s[h]||{})[y]);function a(h,y){let S=Math.pow(h.H/159,.35),b=y.leftUpperLeg[1],M=y.leftFoot[1],x=y.leftLowerLeg[1],p=y.neck[1],_=y.head[1],R=(h.H/100-S*(1.59-_)-M*S)/((x-M)*h.leg*h.shin+(b-x)*h.leg+(p-b)*h.tor+(_-p)*h.nk),E=(S+R)/2,L={hips:[R*h.hi*1.045,R*h.tor,R*(1+(h.hi-1)*.8)],spine:[R*h.wa*1.03,R*h.tor,R*(1+(h.wa-1)*.9)],chest:[R*(h.wa+h.ch)/2*1.05,R*h.tor,R*h.ch*1.05],upperChest:[R*h.ch*1.05,R*h.tor,R*h.ch*1.05],neck:[R*(1+(h.ch-1)*.4),R*h.nk,R],head:[S,S,S]};for(let z of["left","right"])L[z+"Shoulder"]=[R*(1+(h.sh-h.ch)*2.2+(h.ch-1)),R,R],L[z+"UpperArm"]=[R*h.arm,R*h.gA,R*h.gA],L[z+"LowerArm"]=[R*h.arm,R*h.gF,R*h.gF],L[z+"Hand"]=[E,E,E],L[z+"UpperLeg"]=[R*h.gT,R*h.leg,R*h.gT],L[z+"LowerLeg"]=[R*h.gC,R*h.leg*h.shin,R*h.gC],L[z+"Foot"]=L[z+"Toes"]=[S,S,S];return L}let l=(h,y,S)=>{let b=a(r(h,"body"),y),M=y.leftUpperLeg[1],x=y.leftLowerLeg[1],p=y.leftFoot[1];return((M-x)*b.leftUpperLeg[1]+(x-p)*b.leftLowerLeg[1]+p*b.leftFoot[1])/M/S};function c(h,y,S,b,M){let x=a(r(h,"body"),b),p=l(h,b,M),_=y.length,R={},E=[],L=[];y.forEach(($,I)=>{R[$]=I,E[I]=S[$]==null?-1:R[S[$]],L[I]=x[$].map(C=>C/M)});let z=y.map($=>b[$]),N=y.map(()=>[0,0,0]),G=["left","right"].map($=>({u:R[$+"UpperLeg"],l:R[$+"LowerLeg"],f:R[$+"Foot"],t:R[$+"Toes"],b:[b[$+"Toes"][0],0,b[$+"Toes"][2]]})),D=($,I,C)=>{let P=I*12,k=[0,0,0];for(let j=0;j<3;j++)k[j]=$[P+j*4]*C[0]+$[P+j*4+1]*C[1]+$[P+j*4+2]*C[2]+$[P+j*4+3];return k},U=($,I,C)=>{let P=I*12,k=z[I];for(let j=0;j<3;j++)$[P+j*4+3]=C[j]-($[P+j*4]*k[0]+$[P+j*4+1]*k[1]+$[P+j*4+2]*k[2])},O=($,I,C,P)=>{let k=I*12,j=C[1]*P[2]-C[2]*P[1],Q=C[2]*P[0]-C[0]*P[2],B=C[0]*P[1]-C[1]*P[0],K=C[0]*P[0]+C[1]*P[1]+C[2]*P[2],et=1/(1+K),st=[K+j*j*et,j*Q*et-B,j*B*et+Q,j*Q*et+B,K+Q*Q*et,Q*B*et-j,j*B*et-Q,Q*B*et+j,K+B*B*et];for(let V=0;V<3;V++){let it=$[k+V],q=$[k+4+V],tt=$[k+8+V];for(let ht=0;ht<3;ht++)$[k+ht*4+V]=st[ht*3]*it+st[ht*3+1]*q+st[ht*3+2]*tt}},X=($,I)=>[$[0]-I[0],$[1]-I[1],$[2]-I[2]],W=$=>Math.hypot($[0],$[1],$[2]),J=$=>{let I=W($)||1;return[$[0]/I,$[1]/I,$[2]/I]};return $=>{let I=G.map(k=>D($,k.u,z[k.u])),C=G.map(k=>D($,k.f,k.b));for(let k=0;k<_;k++){let j=k*12,Q=E[k],B=z[k],K=N[k];if(Q<0){let et=D($,k,B);K[0]=et[0],K[1]=et[1],K[2]=et[2]}else{let et=Q*12,st=z[Q];for(let V=0;V<3;V++)K[V]=N[Q][V]+$[et+V*4]*(B[0]-st[0])+$[et+V*4+1]*(B[1]-st[1])+$[et+V*4+2]*(B[2]-st[2])}for(let et=0;et<3;et++)for(let st=0;st<3;st++)$[j+et*4+st]*=L[k][st];U($,k,K)}let P=[0,1,2].map(k=>(p*(I[0][k]+I[1][k])-N[G[0].u][k]-N[G[1].u][k])/2);for(let k=0;k<_;k++)for(let j=0;j<3;j++)N[k][j]+=P[j],$[k*12+j*4+3]+=P[j];return G.forEach((k,j)=>{let Q=N[k.u],B=N[k.l],K=N[k.f],et=D($,k.f,k.b),st=W(X(B,Q)),V=W(X(K,B)),it=[0,1,2].map(H=>p*C[j][H]+K[H]-et[H]),q=X(it,Q),tt=Math.min(W(q),(st+V)*.9998),ht=J(q),gt=X(B,Q),ct=gt[0]*ht[0]+gt[1]*ht[1]+gt[2]*ht[2],Mt=J(gt.map((H,Et)=>H-ht[Et]*ct)),vt=(st*st+tt*tt-V*V)/(2*tt),bt=Math.sqrt(Math.max(0,st*st-vt*vt)),Nt=Q.map((H,Et)=>H+ht[Et]*vt+Mt[Et]*bt),Ut=Q.map((H,Et)=>H+ht[Et]*tt);O($,k.u,J(X(B,Q)),J(X(Nt,Q))),O($,k.l,J(X(K,B)),J(X(Ut,Nt))),U($,k.u,Q),U($,k.l,Nt);for(let H of[k.f,k.t])for(let Et=0;Et<3;Et++)$[H*12+Et*4+3]+=Ut[Et]-K[Et]}),$}}let o=h=>{let y=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/y,h[1]/y,h[2]/y]},d=(h,y,S)=>o(h.map((b,M)=>b+(y[M]-b)*S));function v(h,y){let S=r(y,"move"),b=Object.assign({},h),M=Math.PI/180;for(let[_,R]of[["L",1],["R",-1]])b["a"+_]=d([R*.2,-.97,.05],h["a"+_],S.arm),b["f"+_]=d([R*.05,-.96,.27],h["f"+_],S.arm);b.sp=d([0,1,0],h.sp,S.body),b.ch=d([0,1,0],h.ch,S.body),b.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*S.turn;let x=S.head*M,p=b.hy;b.hd=o(h.hd.map((_,R)=>_+[Math.sin(p),0,Math.cos(p)][R]*Math.tan(x)));{let _=Math.hypot(b.hd[0],b.hd[2]),R=Math.atan2(_,b.hd[1]),E=26*M,L=E*Math.tanh(R/E),z=_>1e-4?Math.sin(L)/_:0;b.hd=[b.hd[0]*z,Math.cos(L),b.hd[2]*z]}return b}let u=h=>Math.atan2(Math.sin(h),Math.cos(h)),f=(h,y,S)=>{let b=Object.assign({},h);for(let M in y){let x=y[M],p=h[M];b[M]=Array.isArray(x)?Array.isArray(p)?o(p.map((_,R)=>_+(x[R]-_)*S)):x:typeof p=="number"||p==null?(p||0)+(M==="hy"||M==="pt"||M==="tw"?u(x-(p||0)):x-(p||0))*S:x}return b},m={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},A=null;function g(h,y,S){let b=i.LightActs,M=r(y,"move"),x=b.secs("wait"),p=1.6,_=(S*M.tempo+40-M.late)%(x+p),R=Math.min(1,_/1.2,Math.max(0,x-_)/1.2);if(R<=0)return h;let E=R*R*(3-2*R),L=b.at("wait",_),z=Object.assign({},h);A=A||b.at("wait",0);for(let N in m){let G=E*m[N]*(N==="sp"||N==="ch"?M.body:N==="hd"?1:M.arm);z[N]=o(h[N].map((D,U)=>D+(L[N][U]-A[N][U])*G))}return z.hy=(h.hy||0)+.5*Math.tanh(u(L.hy-A.hy)*M.turn/.5)*E,z.tw=(h.tw||0)+u(L.tw-A.tw)*E*M.body*.6,z}i.LightPeople={TABLE:s,get:r,scales:a,legs:l,shaper:c,move:v,blend:f,sway:g},typeof qo<"u"&&qo.exports&&(qo.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var vf=xn((yb,Qo)=>{(function(i){"use strict";let e=Math.PI*2,n=(h,y,S)=>Math.max(y,Math.min(S,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},l=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,y)=>({wear:y||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:l(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:l(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),o=(h,y)=>{let S=Math.cos(y),b=Math.sin(y),M=h[1]*S-h[2]*b;h[2]=h[1]*b+h[2]*S,h[1]=M};function d(h,y,S,b){let M=Math.max(1,Math.ceil(b/.006)),x=b/M,p=e*a.f,_=y.on&&y.v>.8?n(y.load,0,4)-1:0,R=y.tired||0;for(let G=0;G<M;G++)h.sv+=(_*9.8-p*p*h.s-2*a.z*(1-R*.3)*p*h.sv)*x,h.s+=h.sv*x,h.h+=(h.s-h.h)*(1-Math.exp(-x/.045));let E=Math.PI/180,L=n(h.s,-.035,.045),z=n(h.h,-.035,.045),N=1+R*.4;o(S.ch,L*a.chest*N*E),o(S.hd,z*a.nod*N*E);for(let G of r)S["f"+G][1]-=L*a.arm;return h.br=-L*a.sh,S}function v(h,y,S,b,M){let x=h.o,p=x.l;h.a||(h.a=y.slice());let _=Math.max(1,Math.ceil(M/.008)),R=M/_,E=h.a,L=0;for(let z=0;z<3;z++)L=Math.max(L,Math.abs(y[z]-E[z]));if(L>.5){h.a=y.slice();return}h.w||(h.w=h.x.map(z=>z.map((N,G)=>N+E[G])));for(let z=1;z<=_;z++){let N=y.map((D,U)=>E[U]+(D-E[U])*z/_),G=N;for(let D=0;D<2;D++){let U=h.w[D],O=h.v[D],X=U.slice();for(let J=0;J<3;J++){let $=N[J]-(J===1?p*(D+1):0),I=(J===1?-9.8:0)+S[J]*x.drag*(1+D*.35)-b[J]-x.c*O[J]-x.k*(U[J]-$);O[J]+=I*R,U[J]+=O[J]*R}let W=Math.hypot(U[0]-G[0],U[1]-G[1],U[2]-G[2])||1;if(W>p)for(let J=0;J<3;J++)U[J]=G[J]+(U[J]-G[J])*p/W;for(let J=0;J<3;J++)O[J]=n((U[J]-X[J])/R,-9,9);G=U}}h.a=y.slice();for(let z=0;z<2;z++)for(let N=0;N<3;N++)h.out[z][N]=h.w[z][N]-y[N]+(N===1?p*(z+1):0)}let u=(h,y)=>h>0?y*Math.tanh(h/y):h;function f(h,y,S){h.out.forEach((b,M)=>{let x=h.o.l/.17*(M+1),p=b[0]*y+b[2]*S,_=b[0]*S-b[2]*y,R=u(p,.022*x),E=Math.sign(_)*u(Math.abs(_),.055*x);b[0]=R*y+E*S,b[2]=R*S-E*y,b[1]=u(b[1],.03*x+.6*Math.max(0,-R))})}let m={max:.075,half:45,idle:1.1,wave:[3,3.2]};function A(h,y,S,b){let M=Math.max(S,m.idle),x=Math.hypot(y[0],y[2]),p=Math.min(1,b*6),_=h.flow;if(x>.05){_[0]+=(y[0]/x-_[0])*p,_[1]+=(y[2]/x-_[1])*p;let E=Math.hypot(_[0],_[1])||1;_[0]/=E,_[1]/=E}_[2]=(_[2]+b*(m.wave[0]+m.wave[1]*M)/Math.sqrt(h.wear.topW))%(e*100);let R=E=>m.max*M*M/(M*M+m.half*E);h.flap[0]+=(R(h.wear.topW)-h.flap[0])*p,h.flap[1]+=(R(h.wear.legW)*.8-h.flap[1])*p,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function g(h,y,S,b,M,x){if(!M)return h;let p=y.v*(y.size||1),_=Math.sin(b),R=Math.cos(b),E=y.wf==null?p:y.wf,L=y.ws||0,z=Math.hypot(E,L),N=z*E,G=z*L,D=[-_*N+R*G,.1*N,-R*N-_*G],U=(y.acc||0)*5.4,O=y.al||0,X=[_*U+R*O,0,R*U-_*O],W=h.tm=(h.tm||Math.random()*9)+M,J=z*z*.055*(Math.sin(W*31)+.6*Math.sin(W*47+1));if(D[1]+=J,D[0]+=R*J*.6,D[2]-=_*J*.6,v(h.hair,S.hea,D,X,M),f(h.hair,_,R),v(h.cloth,S.pel,D,X,M),A(h,D,z,M),x===0)return h;let $=y.tired||0,I=y.slope||0,C=n(y.load||0,0,4)/3.4,P=y.on&&p>.5?1:0;return r.forEach((k,j)=>{let Q=y.f[k],B=Q.g&&P,K=Q.s||0,et=Q.u||0,st=h.act[k],V=h.sh[k],it=(Mt,vt,bt)=>s((bt-Mt)/(vt-Mt)),q=1+.3*Math.max(0,y.acc),tt=P?B?[C*(1.05-it(.4,.95,K))*q+Math.max(0,-I)*2.5,.6*(1-it(.1,.6,K)),C*(.35+.75*it(.15,.55,K))*q+Math.max(0,I)*2.5]:[.3*it(.6,.85,et)+.2*(1-it(.1,.4,et)),.85*it(.6,.85,et),.35*it(.8,1,et)]:[y.set*.6,y.set*.3,y.set*.6];for(let Mt=0;Mt<3;Mt++){let vt=n(tt[Mt],0,1.15);st[Mt]+=(vt-st[Mt])*(1-Math.exp(-M/(vt>st[Mt]?.022:.05)))}if(B&&!h.was[k]){let Mt=a.shake[2]*n(p/6.5,0,1.2)*(1+$*.25-I*2);V[1]-=Mt,V[3]-=Mt*.8}h.was[k]=B;let ht=Math.max(1,Math.ceil(M/.004)),gt=M/ht;for(let Mt=0;Mt<ht;Mt++)for(let vt of[0,2]){let bt=vt?st[2]:Math.max(st[0],st[1]),Nt=e*(a.shake[0]+4*bt);V[vt+1]+=(-Nt*Nt*V[vt]-2*(a.shake[1]+.2*bt)*Nt*V[vt+1])*gt,V[vt]+=V[vt+1]*gt}let ct=x??1;for(let Mt=0;Mt<3;Mt++){let vt=h.mu[j*4+Mt],bt=V[Mt===2?2:0]*ct;vt[0]=a.bulge[Mt]*st[Mt]*ct,vt[1]=_*bt*-.35,vt[2]=bt,vt[3]=R*bt*-.35}}),h}i.LightWeight={create:c,body:d,soft:g,P:a,F:m},typeof Qo<"u"&&Qo.exports&&(Qo.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var xf=xn((_b,Jo)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,l=.098,c=.052,o=(n+s)*.999,d=.62,v=(_,R,E)=>Math.max(R,Math.min(E,_)),u=(_,R,E)=>_+(R-_)*E,f=_=>(_=v(_,0,1),_*_*(3-2*_)),m=_=>(_%1+1)%1;function A(_,R){let E=0;for(;E<_.length-2&&_[E+1][0]<=R;)E++;let L=_[E],z=_[E+1],N=_[E-1]||[2*L[0]-z[0],L[1]],G=_[E+2]||[2*z[0]-L[0],z[1]],D=z[0]-L[0],U=v((R-L[0])/D,0,1),O=(z[1]-N[1])/(z[0]-N[0])*D,X=(G[1]-L[1])/(G[0]-L[0])*D,W=U*U,J=W*U;return(2*J-3*W+1)*L[1]+(J-2*W+U)*O+(-2*J+3*W)*z[1]+(J-W)*X}let g={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=_=>.36+.24*_,y=(_,R)=>({ph:.1,k:0,v:0,SL:.6,size:R||1,st:Object.assign({},g,_),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(_,R,E,L){R=Math.max(0,R)/_.size,_.v=R,_.k+=((R>.12?1:0)-_.k)*(1-Math.exp(-E/.22)),_.slope+=((L||0)-_.slope)*(1-Math.exp(-E/.3)),_.SL=h(R)*_.st.len*(1-.5*Math.abs(_.slope));let z=_.ph;_.ph+=R*E/(2*_.SL),_.hit="";for(let[N,G]of[["right",0],["left",.5]])m(_.ph+G)<m(z+G)&&(_.hit=N)}let b=_=>_<.09?-17*(1-f(_/.09)):_<.36?0:52*Math.pow(f((_-.36)/.36),1.15);function M(_,R){let E=R*t;return E<0?[_-c+c*Math.cos(E)+a*Math.sin(E),a*Math.cos(E)-c*Math.sin(E)]:[_+l-l*Math.cos(E)+a*Math.sin(E),l*Math.sin(E)+a*Math.cos(E)]}function x(_,R,E,L){let z=_-E,N=L-R,G=Math.hypot(z,N);return G=v(G,.3,o),{th:(Math.atan2(z,N)+Math.acos(v((n*n+G*G-s*s)/(2*n*G),-1,1)))/t,kn:180-Math.acos(v((n*n+s*s-G*G)/(2*n*s),-1,1))/t}}function p(_,R){let E=_.st,L=_.k,z=m(_.ph),N=2*_.SL,G=_.slope,D=Math.cos(e*z),U=R||0,O=u(.862,.853+.021*E.bounce*Math.cos(e*2*(z-.31))-Math.max(0,G)*.05,L),X=.085*E.twist*L*Math.cos(e*(z-.98)),W=-X*.9,J=E.sp+2.2*L+G*40,$=J*.6-1.2*U,I=-.017*L*Math.sin(e*(z+0)),C=.05*L*Math.sin(e*(z-.04)),P={w:-1,hy:0,ph:z,amp:1,roll:0,pt:X,tw:W,pdrop:-C,px:0},k=(K,et)=>[K,-Math.cos(et),Math.sin(et)],j=O-.03,Q=.5*d*N*.98;_.load=1;for(let[K,et,st]of[["R",-1,0],["L",1,.5]]){let V=m(z+st),it=-Math.sin(X)*r*et-.03*Math.sin(J*t),q=_.f[K],tt,ht,gt,ct=H=>{let Et=b(H),kt=M(Q-H*N-.035,Et),Jt=G*kt[0];return Object.assign(x(kt[0],kt[1]+Jt,it,j),{b:Et})};if(q.g=V<d,V<d){let H=ct(V);tt=H.th,ht=H.kn,gt=H.b,q.s=V/d}else{let H=(V-d)/(1-d),Et=ct(d),kt=ct(d-.03),Jt=ct(0),_t=M(Q-.035,-17),he=(Et.kn-kt.kn)/.03*(1-d),Xt=(Et.th-kt.th)/.03*(1-d),Ot=Math.max(60,Et.kn+14)+Math.max(0,G)*90;ht=A([[-.12,Et.kn-he*.12],[0,Et.kn],[.32,Ot],[.55,Ot*.78],[.8,u(Ot,Jt.kn,.72)],[1,Jt.kn],[1.1,Jt.kn+2]],H),tt=A([[-.12,Et.th-Xt*.12],[0,Et.th],[.32,u(Et.th,Jt.th+6,.62)],[.62,Jt.th+6+Math.max(0,G)*60],[.85,Jt.th+3],[1,Jt.th],[1.1,Jt.th-2]],H),gt=u(u(Et.b,4,f(H/.5)),-17,f((H-.45)/.5)),q.s=1,q.u=H}let Mt=x(-.02+et*.012,a,it,j);tt=u(Mt.th,tt,L),ht=u(Mt.kn,ht,L),gt=u(0,gt,L);let vt=gt*t-Math.atan(G)*(V<d?1:.5);P["t"+K]=k(et*u(.03,-.045,L)-I*.4,tt*t),P["s"+K]=k(et*-.012*L-I*.4,(tt-ht)*t),P["d"+K]=[Math.sin(et*.09)*Math.cos(vt),-Math.sin(vt),Math.cos(vt)];{let H=V<d?1-f((gt-2)/-6):1-f((V-d)/.12),Et=P["d"+K];P["e"+K]=[u(Et[0],et*.09,H),u(Et[1],G,H),u(Et[2],1,H)]}P["p"+K]=0,P["y"+K]=et*.09;let bt=Math.cos(e*(V-.52)),Nt=(bt>0?17:21)*bt*E.arm*L-3,Ut=14+E.elbow+(bt>0?17:5)*bt*L*E.arm+3;P["a"+K]=[et*(.15+E.out),-Math.cos(Nt*t),Math.sin(Nt*t)],P["f"+K]=[et*-.02,-Math.cos((Nt+Ut)*t),Math.sin((Nt+Ut)*t)],P["g"+K]=.01*bt*L}P.br=U*.35,P.lo=-O,P.sp=[I,Math.cos(J*t),Math.sin(J*t)],P.ch=[-I*.9,Math.cos($*t),Math.sin($*t)];let B=E.hd+1.2*L*Math.cos(e*2*(z-.1));return P.hd=[I*.3,Math.cos(B*t),Math.sin(B*t)],P}i.LightGait={create:y,step:S,pose:p,stepLen:h,SD:d},typeof Jo<"u"&&Jo.exports&&(Jo.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Cr=xn((Cb,tl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof tl<"u"&&tl.exports,s=n?Vo():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(D,U){let O=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(D,U)}finally{Object.assign(s.L,O)}}let l=(D,U,O)=>Math.max(U,Math.min(O,D)),c=(D,U,O)=>D+(U-D)*O,o=D=>(D=l(D,0,1),D*D*(3-2*D)),d=D=>(D%1+1)%1,v=(D,U)=>1-Math.exp(-D/U);function u(D,U,O,X,W){let J=2/X,$=J*W,I=1/(1+$+.48*$*$+.235*$*$*$),C="~"+U,P=D[U]-O,k=((D[C]||0)+J*P)*W;D[C]=((D[C]||0)-J*k)*I,D[U]=O+(P+k)*I}let f=(D,U,O)=>D.map((X,W)=>X+U[W]*(O??1)),m=(D,U)=>D.map((O,X)=>O-U[X]),A=(D,U)=>D[0]*U[0]+D[1]*U[1]+D[2]*U[2],g=D=>Math.hypot(D[0],D[1],D[2]),h=D=>{let U=g(D)||1;return D.map(O=>O/U)},y=(D,U)=>[D[1]*U[2]-D[2]*U[1],D[2]*U[0]-D[0]*U[2],D[0]*U[1]-D[1]*U[0]],S=(D,U,O)=>D.map((X,W)=>X+(U[W]-X)*O);function b(D,U){U=d(U);let O=D.length,X=O-1;for(let q=0;q<O;q++)D[q][0]<=U&&(X=q);U<D[0][0]&&(X=O-1);let W=q=>{let tt=Math.floor(q/O),ht=D[(q%O+O)%O];return[ht,ht[0]+tt]},[J,$]=W(X),[I,C]=W(X+1),[P,k]=W(X-1),[j,Q]=W(X+2),B=U<$?U+1:U,K=C-$,et=(B-$)/K,st=et*et,V=st*et,it=[];for(let q=1;q<J.length;q++){let tt=(J[q]-P[q])/($-k),ht=(I[q]-J[q])/K,gt=(j[q]-I[q])/(Q-C),ct=(bt,Nt,Ut,H)=>bt*Nt<=0?0:(Ut+H)*3/((2*H+Ut)/bt+(H+2*Ut)/Nt),Mt=ct(tt,ht,$-k,K)*K,vt=ct(ht,gt,K,Q-C)*K;it.push((2*V-3*st+1)*J[q]+(V-2*st+et)*Mt+(-2*V+3*st)*I[q]+(V-st)*vt)}return it}function M(D,U,O,X,W){let J=m(U,D),$=h(J),I=l(g(J),Math.abs(O-X)+.02,(O+X)*.9995),C=(O*O+I*I-X*X)/(2*O*I),P=Math.sqrt(Math.max(0,1-C*C)),k=h(m(W,$.map(K=>K*A(W,$)))),j=f($.map(K=>K*C),k,P),Q=j.map(K=>K*O),B=$.map(K=>K*I);return[j,h(m(B,Q))]}let x=(D,U,O)=>{let X=[Math.cos(U),O||0,-Math.sin(U)];return h(m(X,D.map(W=>W*A(D,X))))};function p(D,U,O){let X=h(D.sp),W=h(D.ch),J=x(W,D.tw||0,-(D.pdrop||0)*.5),$=y(J,W),I=Math.max(0,O[1]+.25);return f(f(f(f(X.map(C=>C*r.lo),W,r.up),J,(r.sh-I*.022)*U),W,-.034+I*.05+(D.br||0)*.02),$,D[U>0?"gL":"gR"]||0)}function _(D,U){let O=h([Math.cos(D.pt||0),D.pdrop||0,-Math.sin(D.pt||0)]);return f(O.map(X=>X*r.hip*U),h(D.sp),-.03)}function R(D,U,O,X){let W=h(m(O,[U*.15,.35,0])),J=W;for(let $=0;$<4;$++)[W,J]=M(p(D,U,W),O,r.ua,r.fa,X);return[W,J]}function E(D,U,O){if(O<=0)return D;if(O>=1)return U;let X=Object.assign({},D);for(let W in U){let J=D[W],$=U[W];X[W]=Array.isArray($)?Array.isArray(J)?h(S(J,$,O)):$:typeof $=="number"?c(typeof J=="number"?J:$,$,O):$}return X}let L=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,z=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function N(D){let U=D.size||1,O=D.off||[0,0,0],X=D.tip||0,W=D.bank||0,J=Math.atan(D.slope||0),$=D.yaw||0,I=D.at||[0,0,0],C=Math.cos(X),P=Math.sin(X),k=Math.cos(W),j=Math.sin(W),Q=Math.cos(J),B=Math.sin(J),K=Math.cos($),et=Math.sin($),st=V=>{let[it,q,tt]=V;return[q,tt]=[q*C-tt*P,q*P+tt*C],[it,q]=[it*k+q*j,q*k-it*j],[q,tt]=[q*Q+tt*B,tt*Q-q*B],[it*K+tt*et,q,tt*K-it*et]};return{dir:st,pt:V=>f(st([(V[0]+O[0])*U,(V[1]+O[1])*U,(V[2]+O[2])*U]),I)}}function G(D,U){let O=a({q:D,yaw:0,lo:0,bank:0},[0,0,0]),X={};for(let W in O)X[W]=z.test(W)?U.pt(O[W]):L.test(W)?U.dir(O[W]):O[W];return X}i.TriCore={D:t,TAU:e,L:r,clamp:l,mix:c,ss:o,cyc:d,ease:v,soft:u,add:f,sub:m,dot:A,len:g,norm:h,cross:y,lerp:S,loop:b,reach:M,arm:R,hip:_,shoulder:p,blend:E,frame:N,place:G,joints:a},n&&(tl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var Tf=xn((Rb,el)=>{(function(i){"use strict";let t=typeof el<"u"&&el.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},l=51.5,c=159,o=(M,x)=>{let p=n[x],_=M.frame*M.frame,R=r[x]?M.muU:M.muL,E=Math.max(.25,M.fat*(1+M.low*s[x]));return[p[0]*_,p[1]*R,p[2]*E,p[3]*(.75+.25*_)]},d=M=>M.reduce((x,p)=>x+p,0),v=M=>M[0]*e.bone+M[1]*e.mus+M[2]*e.fat+M[3]*e.org,u=M=>{M=Object.assign({},a,M);let x={};for(let p in n)x[p]=Math.sqrt(d(o(M,p))/d(n[p]))*(p==="hi"&&M.pel||1);return x},f={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},m={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},A={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},g=[.4151,.5754,.4559,.3612,.4416];function h(M){M=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,M);let x=M.H/c,p={nk:1,tor:M.tor,arm:M.arm,leg:M.leg,shin:M.leg*M.shin},_={},R=[0,0,0,0],E=0,L=0,z=m[M.sex],N=A[M.sex]||g;for(let P in f){let[k,j,Q]=f[P],B=z?z[P]:k,K=j?j.split(" "):null,et=K?K.map(tt=>o(M,tt)):[[.15,.25,.12,.48]],st=K?K.map(tt=>n[tt]):et,V=d(st.map(v)),it=(P==="head"?Math.pow(x,1.05):x*x*x)*p[Q]*(P==="trunk"?.6+.4*M.sh:1),q=l*B/100*it*d(et.map(v))/V;_[P]=q,E+=q,[e.bone,e.mus,e.fat,e.org].forEach((tt,ht)=>{let gt=l*B/100*it*d(et.map(ct=>ct[ht]))*tt/V;R[ht]+=gt,ht===1&&(P==="thigh"||P==="shank")&&(L+=gt)})}let G=.353*M.leg,D=.415*M.leg*M.shin,U=.101,O=.47*M.tor,X=M.H/100/(1.59+(G+D-.768)+(O-.47)),W=(U+D+G)*X,J=W+O*X,$={head:J+.17*X,trunk:J-N[0]*(O+.03)*X,upperArm:J-(.05+N[1]*.22*M.arm)*X,foreArm:J-(.05+.22*M.arm+N[2]*.215*M.arm)*X,hand:J-(.05+.435*M.arm+.05)*X,thigh:W-N[3]*G*X,shank:(U+D*(1-N[4]))*X,foot:.04},I=0;for(let P in _)I+=_[P]*$[P];let C=L/(.55*x);return{mass:E,height:M.H/100,bmi:E/Math.pow(M.H/100,2),com:I/E,leg:W,radius:.19*x*M.sh,fat:R[2]/E,muscle:R[1]/E,power:C/E,parts:_,tissue:{bone:R[0],muscle:R[1],fat:R[2],other:R[3]}}}let y=h({}).power,S=M=>{let x=h(M);return x.power/=y,x},b={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:S,MADE:b,DEN:e},t&&(el.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var Ef=xn((Ib,nl)=>{(function(i){"use strict";let t=typeof nl<"u"&&nl.exports,e=t?Cr():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=e,l=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=l.length,o=.37,d={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},v=3.2,u=(S,b)=>S<b?S/b*o:o+(S-b)/(1-b)*(1-o),f=(S,b,M)=>r(d[S],u(s(b),M))[0]/v,m=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function A(S,b,M,x){x=x||{};let p=b.v*(b.size||1),_=b.on&&p>.5?a((p-.5)/1.8):0,R=n(.62+.13*p,.6,1.5)*.92,E=n((x.acc||0)/4,-1,1),L=x.slope||0;for(let[z,N]of[["R",0],["L",.5]]){let G=s(b.ph+N),D=b.sd||.3,U=G>.8||G<.2?R:.55+.45*R,O=S.act[z],X=C=>f(C,G,D)*U,W=Math.cos(e.TAU*(G-.29)),J=-Math.sin(e.TAU*(G-.29)),$=G<D?Math.sin(Math.PI*G/D):0,I=[X("glut")*(1+.4*Math.max(0,E)+2.5*Math.max(0,L)),X("quad")*(1+.35*Math.max(0,-E)+1.5*Math.abs(L)),X("ham")*(1+.3*Math.max(0,E)),X("calf")*(1+.35*Math.max(0,E)+1.8*Math.max(0,L)),X("shin"),X("psoas")*(1+.3*Math.max(0,E)),.12+.38*R*Math.max(0,J-.3*W),.12+.45*R*Math.max(0,-J+.3*W),.28+.18*R*Math.max(0,W),.1+.25*R*Math.max(0,-J),.18+.4*R*$,.15+.35*R*Math.max(0,Math.sin(e.TAU*G))];for(let C=0;C<c;C++){let P=n(I[C],0,1)*_+.04*(1-_);O[C]+=(P-O[C])*(1-Math.exp(-M/(P>O[C]?.02:.045)))}}return S}let g=(S,b)=>{for(let M of["L","R"])for(let x=0;x<c;x++)S.act[M][x]+=(.04-S.act[M][x])*(1-Math.exp(-b/.15))},h=(S,b,M)=>{let x=n(1-Math.abs(S-b)/M,0,1);return x*x*(3-2*x)};function y(S,b,M,x,p,_){let R=Math.abs(S),E=a(x*1.1+.4),L=a(-x*1.1+.4);if(/UpperLeg$/.test(_)&&b<.8){let z=(.868-b)/.353,N=h(z,.55,.52);return E>L?[1,N*E]:[2,N*L]}if(/LowerLeg$/.test(_)){let z=(.515-b)/.415;return L>E*.9?[3,h(z,.3,.42)*L]:[4,h(z,.36,.4)*E]}if(/^hips$|UpperLeg$/.test(_))return x<0?[0,h(b,.865,.11)*L]:[5,h(b,.86,.09)*E*(R>.03?1:.3)];if(/UpperArm$/.test(_)){let z=(R-.109)/.22;return z<.32?[x>0?6:7,h(z,.1,.34)]:p>-.1&&x>-.3?[8,h(z,.62,.38)]:[9,h(z,.58,.42)]}return/Shoulder$/.test(_)?[x>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(_)?x<-.25?[10,h(b,1.12,.2)*L*(R<.11?1:.5)]:R>.055?[11,h(b,1.05,.12)]:[11,.35*h(b,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:l,N:c,EMG:d,at:f,create:m,step:A,rest:g,where:y},t&&(nl.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var Cf=xn((Lb,il)=>{(function(i){"use strict";let t=typeof il<"u"&&il.exports,e=t?Cr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:l,ss:c,cyc:o,ease:d,soft:v,add:u,sub:f,norm:m,lerp:A,reach:g,arm:h}=e,y={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,b=78*n,M=.012,x=.105,p=.336,_=.268,R=.405,E=.575,L=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([V,it])=>V/it),z=V=>V,N=(V,it)=>15+18*Math.cos(s*(V-.75))+(it?it.heel:0),G=(V,it)=>[0,S*Math.cos(s*V),S*Math.sin(s*V)].map((q,tt)=>q+it[tt]),D=(V,it,q)=>{let tt=it*n,ht=[Math.sin(q)*Math.cos(tt),-Math.sin(tt),Math.cos(q)*Math.cos(tt)],gt=[0,-Math.cos(tt),-Math.sin(tt)];return[u(u(V,ht,-.098),gt,-(r.ank+M)),ht]},U=(V,it)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(V[1]-it[1],V[2]-it[2]),2))/(2*r.thigh*r.shin),-1,1))/n,O={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},X=(V,it)=>{let q=tt=>[0,Math.cos(tt*n),Math.sin(tt*n)];V.sp=q(it[0]),V.ch=q(it[1]),V.hd=q(it[2])},W=(()=>{let V={pt:0,tw:0,pdrop:0};X(V,O.lo);let it=e.hip(V,1),q=.5,tt=1,ht=Mt=>{let vt=180;for(let bt=0;bt<60;bt++)vt=Math.min(vt,U([0,Mt*Math.sin(b)+it[1],-Mt*Math.cos(b)+it[2]],D(G(bt/60,[0,0,0]),N(bt/60),0)[0]));return vt};for(let Mt=0;Mt<40;Mt++){let vt=(q+tt)/2;ht(vt)>37?q=vt:tt=vt}let gt=[0,q*Math.sin(b),-q*Math.cos(b)],ct=Object.assign({},V);return X(ct,O.aero),{pel:gt,lo:u(gt,e.shoulder(V,1,[0,-.6,.8])),aero:u(gt,e.shoulder(ct,1,[0,-.9,.3]))}})();function J(V,it,q,tt){let ht=(q+tt)/(r.ua+r.fa),gt=.422*ht,ct=-.3*ht,Mt=[.17,V[1]+ct,V[2]+Math.sqrt(gt*gt-ct*ct-.03*.03)],vt=u(it,[-.03,-q*Math.cos(20*n),q*Math.sin(20*n)]);return{hood:Mt,pad:vt,bar:u(vt,[-.03,.035,tt*.98])}}let $=Object.assign({crank:S,seat:u(W.pel,[0,-.098,-.015]),foot:x,wheel:p,bb:_},J(W.lo,W.aero,r.ua,r.fa)),I=(V,it,q,tt,ht)=>{V.G=Object.assign({},$,J(it,q,tt,ht))},C=(V,it)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},y,V),up:0,hover:0,stop:1,on:0,G:$,size:it||1});function P(V,it,q){let tt=Math.max(0,it.v||0),ht=(Ut,H,Et)=>v(V,Ut,H,Et*1.6,q);V.v=tt,V.w+=tt*q/p,V.gt-=q;let gt=Ut=>tt/(s*p*L[Ut])*60,ct=78*V.st.cad*(it.stand>.5?.82:1),Mt=96*V.st.cad;V.gt<=0&&(gt(V.g)>Mt&&V.g<L.length-1?(V.g++,V.gt=.45):gt(V.g)<ct&&V.g>0&&(V.g--,V.gt=.45));let vt=tt<.35;ht("stop",vt?1:0,.22);let bt=it.coast||it.air||vt,Nt=bt?0:gt(V.g)/60;if(bt){let Ut=vt?0:.25,H=vt?1:.5,Et=o((Ut-V.ph)/H)*H;V.cad=Math.min(V.cad+q*2,Et<.004?0:Math.max(.12,Math.min(1.6,Et*5))),V.ph+=Math.min(Et,V.cad*q),Et<.004&&(V.cad=0)}else ht("cad",Nt,.12),V.ph+=V.cad*q;ht("lean",a(it.lean||0,0,1),.3),ht("hover",it.air?1:0,.1),ht("up",a(Math.max(it.stand||0,it.air?.55:0),0,1),.22),ht("on",bt?0:1,.2)}let k=V=>.07*V.st.sway*c(V.up)*V.on*Math.sin(s*V.ph)+.07*c(V.stop),j=V=>_/V.size;function Q(V){let it=k(V),q=Math.cos(it),tt=Math.sin(it),ht=j(V);return gt=>{let ct=gt[0],Mt=gt[1]+ht;return[ct*q+Mt*tt,Mt*q-ct*tt,gt[2]]}}function B(V){let it=V.G,q=c(V.up),tt=c(V.lean)*(1-q),ht=c(V.stop),gt=c(V.hover),ct={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(V.w*.05),pt:0,tw:0,gL:0,gR:0},Mt=V.ph,vt=Math.sin(s*Mt),bt=V.on,Nt=V.st,Ut=Ot=>l(l(l(O.lo[Ot],O.aero[Ot],tt),O.up[Ot],q),[16,24,4][Ot],ht)+(Ot===2?Nt.head:0)+(Ot<2?6*gt:0);X(ct,[Ut(0)+q*bt*2*Math.cos(s*2*Mt),Ut(1),Ut(2)]),ct.pt=.035*bt*(1+q)*Math.cos(s*Mt),ct.tw=-.03*bt*(1+1.6*q)*Math.cos(s*Mt),ct.pdrop=.03*bt*vt*(1+q);let H=j(V),Et=u(W.pel,[0,H,0]),kt=[0,H+W.pel[1]+.02+.022*Math.cos(s*2*(Mt-.14))*bt-.05*gt,l(-.06,-.12,gt)],Jt=[.03,.845,.03],_t=A(A(Et,kt,q),Jt,ht);_t[0]+=-.028*q*bt*vt,V.pel=_t;let he=Q(V),Xt=Ot=>f(he(Ot),_t);for(let[Ot,F,w]of[["R",-1,0],["L",1,.5]]){let rt=o(Mt+w),yt=F*.06,pt=l(N(rt,Nt),14,1-bt)+7*q*bt+gt*4,Tt=Xt(u(G(rt,[0,0,0]),[F*x,0,0])),[wt,ut]=D(Tt,pt,yt);if(F>0&&ht>0){let[xt,At]=D([.2-_t[0],M*0-_t[1],.1-_t[2]],2,.16);wt=A(wt,xt,ht),wt[1]+=.1*Math.sin(Math.PI*ht),ut=m(A(ut,At,ht))}let[dt,St]=g(e.hip(ct,F),wt,r.thigh,r.shin,[F*(.05+Nt.knee)+F*.03*q,.35,1]);ct["t"+Ot]=dt,ct["s"+Ot]=St,ct["d"+Ot]=ut,ct["e"+Ot]=ut,ct["p"+Ot]=0,ct["y"+Ot]=yt;let Bt=A(it.hood,it.bar,tt);Bt[1]+=.05*Math.sin(Math.PI*tt),V.hand=Bt;let Y=Xt([F*Bt[0],Bt[1],Bt[2]]),ft=A([F*.75,-1,-.3],[F*.35,-1,.1],tt);[ct["a"+Ot],ct["f"+Ot]]=h(ct,F,Y,ft)}return ct.lo=-_t[1],ct}let K=(V,it,q)=>e.frame({size:it.unit?1:V.size,off:q,bank:it.bank,slope:it.slope,yaw:it.yaw,at:it.at}),et=(V,it,q)=>e.place(it,K(V,q,V.pel||u(W.pel,[0,j(V),0])));function st(V,it){let q=V.G,tt=Q(V),ht=K(V,it),gt=V.size,ct=(H,Et,kt)=>ht.pt(tt([H,Et,kt])),Mt=p/gt,vt=Mt-_/gt,bt={size:gt,radius:p,spin:V.w},Nt=q.hood[2]-.115,Ut=q.hood[1]-.045;bt.bb=ct(0,0,0),bt.rear=ct(0,vt,-R),bt.front=ct(0,vt,Math.max(E,(p+.27)/gt)),bt.seat=ct(0,q.seat[1],q.seat[2]),bt.nose=ct(0,q.seat[1]-.005,q.seat[2]+.16),bt.tail=ct(0,q.seat[1]+.012,q.seat[2]-.1),bt.tailL=ct(.068,q.seat[1]+.01,q.seat[2]-.085),bt.tailR=ct(-.068,q.seat[1]+.01,q.seat[2]-.085),bt.seatTop=ct(0,q.seat[1]*.8,q.seat[2]*.8),bt.headTop=ct(0,Ut-.05,Nt-.075),bt.headLow=ct(0,Ut-.17,Nt-.035),bt.stem=ct(0,Ut,Nt);for(let[H,Et]of[["L",1],["R",-1]]){let kt=V.hand||q.hood;bt["wrist"+H]=ct(Et*kt[0],kt[1],kt[2]),bt["bar"+H]=ct(Et*q.hood[0],Ut,Nt),bt["hood"+H]=ct(Et*q.hood[0],q.hood[1]-.02,q.hood[2]+.02),bt["lever"+H]=ct(Et*q.hood[0],q.hood[1]+.045,q.hood[2]+.075),bt["drop1"+H]=ct(Et*q.hood[0],q.hood[1]-.12,q.hood[2]-.005),bt["drop2"+H]=ct(Et*q.hood[0],q.hood[1]-.145,q.hood[2]-.12),bt["pad"+H]=ct(Et*q.pad[0],q.pad[1]-.035,q.pad[2]),bt["aero"+H]=ct(Et*q.bar[0],q.bar[1]-.03,q.bar[2]+.03),bt["tip"+H]=ct(Et*q.bar[0],q.bar[1]+.03,q.bar[2]+.1);let Jt=V.ph+(Et>0?.5:0),_t=G(Jt,[0,0,0]);bt["arm"+H]=ct(Et*.055,_t[1],_t[2]),bt["ped"+H]=ct(Et*x,_t[1],_t[2]),bt["pedal"+H]=ct(Et*(x+.045),_t[1],_t[2]),bt["bb"+H]=ct(Et*.055,0,0)}return bt.dir=H=>ht.dir(((Et,kt,Jt)=>[H[0]*kt+H[1]*Jt,H[1]*kt-H[0]*Jt,H[2]])(0,Math.cos(k(V)),Math.sin(k(V)))),bt}i.TriBike={create:C,step:P,pose:B,body:et,parts:st,GEOM:$,tune:I,TRUNK:O,STYLE:y,GEAR:L,pitch:N,bend:U,tilt:k},t&&(il.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var Rf=xn((Pb,sl)=>{(function(i){"use strict";let t=typeof sl<"u"&&sl.exports,e=t?Cr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:l,ss:c,cyc:o,ease:d,soft:v,add:u,norm:f,loop:m,arm:A,blend:g}=e,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},y=.13,S=I=>I<1.3?l(.4,.61,a((I-.7)/.6,0,1)):.61+(I-1.3)*.596,b=(I,C)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:C||1,st:Object.assign({},h,I)}),M=I=>{I.one||(I.one=1)};function x(I,C,P){let k=Math.max(0,C.v||0)/I.size,j=I.ph;v(I,"v",k,.6,P),v(I,"un",a(C.under||0,0,1),.6,P),v(I,"sp",I.v>.25||C.push>.05||I.one?1:0,.75,P),I.hit="",v(I,"push",C.push==null?a(I.v/1.3,0,1):a(C.push,0,1),.45,P),I.ph+=S(I.v)*I.st.rate*P,I.fp+=P*.55,Math.floor(I.ph)!==Math.floor(j)&&(I.hit="left",I.n++),Math.floor(I.ph+.5)!==Math.floor(j+.5)&&(I.hit="right",I.n++);let Q=I.push>.08||I.one,B=I.up;if((Q||o(I.up)>.22)&&(I.up+=P*l(.42,.72,I.push)),Math.floor(I.up)!==Math.floor(B)&&(I.one=0,Q||(I.up=Math.floor(I.up))),I.kp+=I.un<.5?(I.ph-j)*3:P*l(1.1,2.1,I.push),I.un<.5){let K=I.ph*3-I.kp;I.kp+=(K-Math.round(K))*d(P,.4)}}let p=(r.ua+r.fa)/.475,_=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],R=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],E=[.785,1],L=.875,z=(I,C)=>I<C?I/C*.43:.43+(I-C)/(1-C)*.57,N=(I,C)=>I<.43?I/.43*C:C+(I-.43)/.57*(1-C),G=I=>a(.43-a((I.v-1.3)/.52,0,1)*.13+I.st.glide,.25,.55);function D(I,C,P,k,j,Q){for(let[B,K,et]of[["L",1,0],["R",-1,.5]]){let st=s*(C+et),V=(Q||0)+P*Math.sin(st),it=Math.pow(.5+.5*Math.cos(st+.35),1.4),q=4+k*it,tt=V-q,ht=24+11*Math.cos(st),gt=j*.6,ct=(Mt,vt)=>[K*Mt+Math.sin(gt)*Math.sin(vt*n),-Math.cos(vt*n),Math.cos(gt)*Math.sin(vt*n)];I["t"+B]=f(ct(-.045,V)),I["s"+B]=f(ct(-.03,tt)),I["d"+B]=f(ct(-.1,tt+ht)),I["e"+B]=f(ct(-.1,tt+ht-6)),I["p"+B]=0,I["y"+B]=0}}let U=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function O(I,C){let P=I.st,k=U(),j=G(I),Q=N(L,j),B=a((I.v-.7)/1.1,0,1),K=o(I.ph),et=0,st=Math.floor(I.ph);if(P.breath)for(let[gt,ct]of[[1,0],[-1,.5]]){let Mt=I.ph+ct,vt=Math.floor(Mt-Q+.5),bt=vt*2+(gt<0?-1:0),Nt=P.breath===2?gt===P.side:(bt%P.breath+P.breath)%P.breath===0,Ut=Mt-vt-Q+.085;Nt&&(et+=gt*(1-c((Math.abs(Ut)-.055)/.135)))}I.br=Math.abs(et);let V=(52+9*Math.abs(et))*P.roll,it=Math.cos(s*(K-Q));k.tw=V*n*it,k.pt=25*n*P.roll*Math.cos(s*(K-Q-.03)),k.hy=et*88*n,k.br=I.br*.6;let q=C.sight||0,tt=-12-P.head-48*q,ht=-4-10*q;k.sp=[0,1,0],k.ch=[0,Math.cos(ht*n),Math.sin(ht*n)],k.hd=f([et*.03,Math.cos(tt*n*(1-.6*I.br)),Math.sin(tt*n*(1-.6*I.br))]);for(let[gt,ct,Mt]of[["L",1,0],["R",-1,.5]]){let vt=z(o(K+Mt),j),[bt,Nt,Ut,H,Et,kt]=m(_,vt),Jt=e.shoulder(k,ct,[0,l(-.9,.7,c((Nt+.45)/.9)),0]),_t=vt>.4&&vt<.7?1-Math.abs(vt-.55)/.15:0;k["g"+gt]=0,[k["a"+gt],k["f"+gt]]=A(k,ct,u(Jt,[ct*bt,Nt,Ut].map(he=>he*p)),[ct*H*l(1,P.elbow,_t),Et,kt])}return D(k,I.kp+.12,l(6,10,B)*P.kick,l(17,30,B)*P.kick,k.pt,11),k}function X(I){let C=U(),P=o(I.up),k=Math.sin(s*(P-.42))*l(2,5,I.push),j=-6-16*c((P-.45)/.2)*(1-c((P-.8)/.18));C.sp=[0,Math.cos(k*.6*n),Math.sin(k*.6*n)],C.ch=[0,Math.cos(-k*n),Math.sin(-k*n)],C.hd=[0,Math.cos(j*n),Math.sin(j*n)],C.pt=.05*Math.sin(s*I.kp);for(let[Q,B]of[["L",1],["R",-1]]){let[K,et,st,V,it,q]=m(R,P),tt=e.shoulder(C,B,[0,l(-.9,.9,c((et+.45)/.9)),0]);C["g"+Q]=0,[C["a"+Q],C["f"+Q]]=A(C,B,u(tt,[B*K,et,st].map(ht=>ht*p)),[B*V,it,q])}return D(C,I.kp,l(7,14,I.push)*I.st.kick,l(22,46,I.push)*I.st.kick,0,1),C}function W(I){let C=U(),P=I.fp,k=Math.sin(s*P*.4);C.sp=[0,Math.cos(5*n),Math.sin(5*n)],C.ch=[.02*k,Math.cos(3*n),Math.sin(3*n)],C.hd=[0,1,-.03],C.br=.3*k,C.tw=.05*k;for(let[j,Q,B]of[["L",1,0],["R",-1,.08]]){let K=s*(P+B),et=e.shoulder(C,Q,[0,-.5,0]);C["g"+j]=0,[C["a"+j],C["f"+j]]=A(C,Q,u(et,[Q*(.19+.11*Math.sin(K)),-.2+.035*Math.cos(K),.27-.06*Math.sin(K)]),[Q*.8,-.6,-.4])}for(let[j,Q,B]of[["L",1,0],["R",-1,.5]]){let K=s*(P*.9+B),et=34+17*Math.sin(K),st=50+24*Math.cos(K-.3),V=(it,q)=>f([Q*it,-Math.cos(q*n),Math.sin(q*n)]);C["t"+j]=V(.14,et),C["s"+j]=V(.02,et-st),C["d"+j]=V(.05,et-st+42+10*Math.sin(K)),C["e"+j]=C["d"+j],C["p"+j]=0,C["y"+j]=0}return C}function J(I,C){C=C||{};let P=c(I.sp),k=c(I.un),j=null;if(P>0&&k<1&&(j=O(I,C)),P>0&&k>0){let Q=X(I);j=j?g(j,Q,k):Q}if(P<1){let Q=W(I);j=j?g(Q,j,P):Q}return j.lay=P,j}function $(I,C,P){let k=C.lay==null?1:C.lay,j=c(I.un),Q=l(82*n,l(6.5*n,0,j)+(P.pitch||0),k),B=P.at||[0,0,0],K=P.unit?1:I.size,et=.008*Math.sin(s*2*I.ph)*k*(1-j),st=(l(-.62,-y,k)+et)*K*(1-j)+.015*Math.sin(s*I.fp*.4)*(1-k);return e.place(C,e.frame({size:K,tip:Math.PI/2-Q,yaw:P.yaw,bank:P.bank,at:[B[0],B[1]+st,B[2]]}))}i.TriSwim={create:b,step:x,pose:J,body:$,pull:M,rate:S,glide:G,crawl:O,STYLE:h,DEEP:y,REC:E,warp:z,unwarp:N},t&&(sl.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var jh=0,jl=1,Kh=2;var fr=1,Zh=2,Cs=3,wi=0,Ie=1,Le=2,Vi=0,Rs=1,Kl=2,Zl=3,$l=4,Va=5;var Wi=100,$h=101,tu=102,eu=103,nu=104,Wa=200,Xa=201,iu=202,su=203,tc=204,ec=205,Ya=206,qa=207,ru=208,au=209,ou=210,lu=211,cu=212,hu=213,uu=214,ua=0,fa=1,da=2,ys=3,pa=4,ma=5,_s=6,ga=7,nc=0,fu=1,du=2,Yn=0,ic=1,sc=2,rc=3,ac=4,oc=5,lc=6,cc=7;var hc=300,oi=301,Ti=302,dr=303,pr=304,va=1e3,Gn=1001,xa=1002,Se=1003,Qa=1004;var uc=1005;var je=1006,pu=1007;var li=1008;var pn=1009,fc=1010,dc=1011,Is=1012,Ja=1013,Pn=1014,Sn=1015,Dn=1016,ja=1017,Ka=1018,Xi=1020,pc=35902,mc=35899,gc=1021,vc=1022,Fn=1023,Wn=1026,qn=1027,xc=1028,Za=1029,Ei=1030,$a=1031;var to=1033,mr=33776,gr=33777,vr=33778,xr=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,yr=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,vo=37813,xo=37814,yo=37815,_o=37816,Mo=37817,bo=37818,Ao=37819,So=37820,wo=37821,To=36492,Eo=36494,Co=36495,Ro=36283,Io=36284,_r=36285,Lo=36286;var Qs=2300,ya=2301,ca=2302,Wl=2303,Xl=2400,Yl=2401,ql=2402;var mu=3200;var yc=0,gu=1,Bn="",Qe="srgb",Js="srgb-linear",js="linear",me="srgb";var ha=7680;var vu=519,xu=512,yu=513,_u=514,_c=515,Mu=516,bu=517,Mc=518,bc=519,Au=35044,Ac=35048;var Sc="300 es",Mn=2e3,Ks=2001;function Jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jd.Float16Array=Float16Array);function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=Zs("canvas");return i.style.display="block",i}var Th={},Ms=null;function wc(...i){let t="THREE."+i.shift();Ms?Ms("log",t,...i):console.log(t,...i)}function wu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=wu(i);let t="THREE."+i.shift();if(Ms)Ms("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=wu(i);let t="THREE."+i.shift();if(Ms)Ms("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vn(...i){let t=i.join(" ");t in Th||(Th[t]=!0,$t(...i))}function Tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Eu={[ua]:ua,[da]:_s,[pa]:pa,[ys]:ma,[fa]:fa,[_s]:da,[ga]:ga,[ma]:ys},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,_a=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Zd(i,t){return(i%t+t)%t}function bl(i,t,e){return(1-e)*i+e*t}function Po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function t0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lc=class Lc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lc.prototype.isVector2=!0;var re=Lc,An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],o=n[s+1],d=n[s+2],v=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],A=r[a+3];if(v!==A||c!==u||o!==f||d!==m){let g=c*u+o*f+d*m+v*A;g<0&&(u=-u,f=-f,m=-m,A=-A,g=-g);let h=1-l;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);h=Math.sin(h*y)/S,l=Math.sin(l*y)/S,c=c*h+u*l,o=o*h+f*l,d=d*h+m*l,v=v*h+A*l}else{c=c*h+u*l,o=o*h+f*l,d=d*h+m*l,v=v*h+A*l;let y=1/Math.sqrt(c*c+o*o+d*d+v*v);c*=y,o*=y,d*=y,v*=y}}t[e]=c,t[e+1]=o,t[e+2]=d,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],d=n[s+3],v=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=l*m+d*v+c*f-o*u,t[e+1]=c*m+d*u+o*v-l*f,t[e+2]=o*m+d*f+l*u-c*v,t[e+3]=d*m-l*v-c*u-o*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(n/2),d=l(s/2),v=l(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*d*v+o*f*m,this._y=o*f*v-u*d*m,this._z=o*d*m+u*f*v,this._w=o*d*v-u*f*m;break;case"YXZ":this._x=u*d*v+o*f*m,this._y=o*f*v-u*d*m,this._z=o*d*m-u*f*v,this._w=o*d*v+u*f*m;break;case"ZXY":this._x=u*d*v-o*f*m,this._y=o*f*v+u*d*m,this._z=o*d*m+u*f*v,this._w=o*d*v-u*f*m;break;case"ZYX":this._x=u*d*v-o*f*m,this._y=o*f*v+u*d*m,this._z=o*d*m-u*f*v,this._w=o*d*v+u*f*m;break;case"YZX":this._x=u*d*v+o*f*m,this._y=o*f*v+u*d*m,this._z=o*d*m-u*f*v,this._w=o*d*v-u*f*m;break;case"XZY":this._x=u*d*v-o*f*m,this._y=o*f*v-u*d*m,this._z=o*d*m+u*f*v,this._w=o*d*v+u*f*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],d=e[6],v=e[10],u=n+l+v;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-o)*f,this._z=(a-s)*f}else if(n>l&&n>v){let f=2*Math.sqrt(1+n-l-v);this._w=(d-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+o)/f}else if(l>v){let f=2*Math.sqrt(1+l-n-v);this._w=(r-o)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+v-n-l);this._w=(a-s)/f,this._x=(r+o)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,d=e._w;return this._x=n*d+a*l+s*o-r*c,this._y=s*d+a*c+r*l-n*o,this._z=r*d+a*o+n*c-s*l,this._w=a*d-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),d=Math.sin(o);c=Math.sin(c*o)/d,e=Math.sin(e*o)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pc=class Pc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*s-l*n),d=2*(l*e-r*s),v=2*(r*n-a*e);return this.x=e+c*o+a*v-l*d,this.y=n+c*d+l*o-r*v,this.z=s+c*v+r*d-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pc.prototype.isVector3=!0;var nt=Pc,Al=new nt,Eh=new An,Dc=class Dc{constructor(t,e,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o)}set(t,e,n,s,r,a,l,c,o){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],d=n[4],v=n[7],u=n[2],f=n[5],m=n[8],A=s[0],g=s[3],h=s[6],y=s[1],S=s[4],b=s[7],M=s[2],x=s[5],p=s[8];return r[0]=a*A+l*y+c*M,r[3]=a*g+l*S+c*x,r[6]=a*h+l*b+c*p,r[1]=o*A+d*y+v*M,r[4]=o*g+d*S+v*x,r[7]=o*h+d*b+v*p,r[2]=u*A+f*y+m*M,r[5]=u*g+f*S+m*x,r[8]=u*h+f*b+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],d=t[8];return e*a*d-e*l*o-n*r*d+n*l*c+s*r*o-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],d=t[8],v=d*a-l*o,u=l*c-d*r,f=o*r-a*c,m=e*v+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=v*A,t[1]=(s*o-d*n)*A,t[2]=(l*n-s*a)*A,t[3]=u*A,t[4]=(d*e-s*c)*A,t[5]=(s*r-l*e)*A,t[6]=f*A,t[7]=(n*c-o*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+t,-s*o,s*c,-s*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sl.makeScale(t,e)),this}rotate(t){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sl.makeRotation(-t)),this}translate(t,e){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dc.prototype.isMatrix3=!0;var te=Dc,Sl=new te,Ch=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:js,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Ch,fromXYZ:Rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var oe=e0();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=Zs("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(wl(s[a].image)):r.push(wl(s[a]))}else r=wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var i0=0,Tl=new nt,Xe=class i extends Xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=je,a=li,l=Fn,c=pn,o=i.DEFAULT_ANISOTROPY,d=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Mr(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case va:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case va:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=hc;Xe.DEFAULT_ANISOTROPY=1;var Fc=class Fc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,o=c[0],d=c[4],v=c[8],u=c[1],f=c[5],m=c[9],A=c[2],g=c[6],h=c[10];if(Math.abs(d-u)<.01&&Math.abs(v-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(v+A)<.1&&Math.abs(m+g)<.1&&Math.abs(o+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(o+1)/2,b=(f+1)/2,M=(h+1)/2,x=(d+u)/4,p=(v+A)/4,_=(m+g)/4;return S>b&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=x/n,r=p/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=p/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(v-A)*(v-A)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(v-A)/y,this.z=(u-d)/y,this.w=Math.acos((o+f+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fc.prototype.isVector4=!0;var qt=Fc,ba=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qt(0,0,t,e),this.scissorTest=!1,this.viewport=new qt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$s=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ga=class Ga{constructor(t,e,n,s,r,a,l,c,o,d,v,u,f,m,A,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o,d,v,u,f,m,A,g)}set(t,e,n,s,r,a,l,c,o,d,v,u,f,m,A,g){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=l,h[13]=c,h[2]=o,h[6]=d,h[10]=v,h[14]=u,h[3]=f,h[7]=m,h[11]=A,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),d=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let u=a*d,f=a*v,m=l*d,A=l*v;e[0]=c*d,e[4]=-c*v,e[8]=o,e[1]=f+m*o,e[5]=u-A*o,e[9]=-l*c,e[2]=A-u*o,e[6]=m+f*o,e[10]=a*c}else if(t.order==="YXZ"){let u=c*d,f=c*v,m=o*d,A=o*v;e[0]=u+A*l,e[4]=m*l-f,e[8]=a*o,e[1]=a*v,e[5]=a*d,e[9]=-l,e[2]=f*l-m,e[6]=A+u*l,e[10]=a*c}else if(t.order==="ZXY"){let u=c*d,f=c*v,m=o*d,A=o*v;e[0]=u-A*l,e[4]=-a*v,e[8]=m+f*l,e[1]=f+m*l,e[5]=a*d,e[9]=A-u*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let u=a*d,f=a*v,m=l*d,A=l*v;e[0]=c*d,e[4]=m*o-f,e[8]=u*o+A,e[1]=c*v,e[5]=A*o+u,e[9]=f*o-m,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*o,m=l*c,A=l*o;e[0]=c*d,e[4]=A-u*v,e[8]=m*v+f,e[1]=v,e[5]=a*d,e[9]=-l*d,e[2]=-o*d,e[6]=f*v+m,e[10]=u-A*v}else if(t.order==="XZY"){let u=a*c,f=a*o,m=l*c,A=l*o;e[0]=c*d,e[4]=-v,e[8]=o*d,e[1]=u*v+A,e[5]=a*d,e[9]=f*v-m,e[2]=m*v-f,e[6]=l*d,e[10]=A*v+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,r0)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),gi.crossVectors(n,cn),gi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),gi.crossVectors(n,cn)),gi.normalize(),Or.crossVectors(cn,gi),s[0]=gi.x,s[4]=Or.x,s[8]=cn.x,s[1]=gi.y,s[5]=Or.y,s[9]=cn.y,s[2]=gi.z,s[6]=Or.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],d=n[1],v=n[5],u=n[9],f=n[13],m=n[2],A=n[6],g=n[10],h=n[14],y=n[3],S=n[7],b=n[11],M=n[15],x=s[0],p=s[4],_=s[8],R=s[12],E=s[1],L=s[5],z=s[9],N=s[13],G=s[2],D=s[6],U=s[10],O=s[14],X=s[3],W=s[7],J=s[11],$=s[15];return r[0]=a*x+l*E+c*G+o*X,r[4]=a*p+l*L+c*D+o*W,r[8]=a*_+l*z+c*U+o*J,r[12]=a*R+l*N+c*O+o*$,r[1]=d*x+v*E+u*G+f*X,r[5]=d*p+v*L+u*D+f*W,r[9]=d*_+v*z+u*U+f*J,r[13]=d*R+v*N+u*O+f*$,r[2]=m*x+A*E+g*G+h*X,r[6]=m*p+A*L+g*D+h*W,r[10]=m*_+A*z+g*U+h*J,r[14]=m*R+A*N+g*O+h*$,r[3]=y*x+S*E+b*G+M*X,r[7]=y*p+S*L+b*D+M*W,r[11]=y*_+S*z+b*U+M*J,r[15]=y*R+S*N+b*O+M*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],d=t[2],v=t[6],u=t[10],f=t[14],m=t[3],A=t[7],g=t[11],h=t[15],y=c*f-o*u,S=l*f-o*v,b=l*u-c*v,M=a*f-o*d,x=a*u-c*d,p=a*v-l*d;return e*(A*y-g*S+h*b)-n*(m*y-g*M+h*x)+s*(m*S-A*M+h*p)-r*(m*b-A*x+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],d=t[10];return e*(a*d-l*o)-n*(r*d-l*c)+s*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],d=t[8],v=t[9],u=t[10],f=t[11],m=t[12],A=t[13],g=t[14],h=t[15],y=e*l-n*a,S=e*c-s*a,b=e*o-r*a,M=n*c-s*l,x=n*o-r*l,p=s*o-r*c,_=d*A-v*m,R=d*g-u*m,E=d*h-f*m,L=v*g-u*A,z=v*h-f*A,N=u*h-f*g,G=y*N-S*z+b*L+M*E-x*R+p*_;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/G;return t[0]=(l*N-c*z+o*L)*D,t[1]=(s*z-n*N-r*L)*D,t[2]=(A*p-g*x+h*M)*D,t[3]=(u*x-v*p-f*M)*D,t[4]=(c*E-a*N-o*R)*D,t[5]=(e*N-s*E+r*R)*D,t[6]=(g*b-m*p-h*S)*D,t[7]=(d*p-u*b+f*S)*D,t[8]=(a*z-l*E+o*_)*D,t[9]=(n*E-e*z-r*_)*D,t[10]=(m*x-A*b+h*y)*D,t[11]=(v*b-d*x-f*y)*D,t[12]=(l*R-a*L-c*_)*D,t[13]=(e*L-n*R+s*_)*D,t[14]=(A*S-m*M-g*y)*D,t[15]=(d*M-v*S+u*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,o=r*a,d=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,d*l+n,d*c-s*a,0,o*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,d=a+a,v=l+l,u=r*o,f=r*d,m=r*v,A=a*d,g=a*v,h=l*v,y=c*o,S=c*d,b=c*v,M=n.x,x=n.y,p=n.z;return s[0]=(1-(A+h))*M,s[1]=(f+b)*M,s[2]=(m-S)*M,s[3]=0,s[4]=(f-b)*x,s[5]=(1-(u+h))*x,s[6]=(g+y)*x,s[7]=0,s[8]=(m+S)*p,s[9]=(g-y)*p,s[10]=(1-(u+A))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=as.set(s[0],s[1],s[2]).length(),l=as.set(s[4],s[5],s[6]).length(),c=as.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let o=1/a,d=1/l,v=1/c;return En.elements[0]*=o,En.elements[1]*=o,En.elements[2]*=o,En.elements[4]*=d,En.elements[5]*=d,En.elements[6]*=d,En.elements[8]*=v,En.elements[9]*=v,En.elements[10]*=v,e.setFromRotationMatrix(En),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=Mn,c=!1){let o=this.elements,d=2*r/(e-t),v=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,A;if(c)m=r/(a-r),A=a*r/(a-r);else if(l===Mn)m=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(l===Ks)m=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=v,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=A,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Mn,c=!1){let o=this.elements,d=2/(e-t),v=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,A;if(c)m=1/(a-r),A=a/(a-r);else if(l===Mn)m=-2/(a-r),A=-(a+r)/(a-r);else if(l===Ks)m=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=v,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=m,o[14]=A,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ga.prototype.isMatrix4=!0;var ge=Ga,as=new nt,En=new ge,s0=new nt(0,0,0),r0=new nt(1,1,1),gi=new nt,Or=new nt,cn=new nt,Ih=new ge,Lh=new An,_i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],d=s[9],v=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-v,f),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,o),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},a0=0,Ph=new nt,os=new An,ti=new ge,zr=new nt,Ws=new nt,o0=new nt,l0=new An,Dh=new nt(1,0,0),Fh=new nt(0,1,0),Bh=new nt(0,0,1),Nh={type:"added"},c0={type:"removed"},ls={type:"childadded",child:null},El={type:"childremoved",child:null},Cl=!0,Rl=!0,fn=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new _i,n=new An,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new te}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Cl,this.matrixWorldAutoUpdate=Rl,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Bh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ws,zr,this.up):ti.lookAt(zr,Ws,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ti),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),ls.child=t,this.dispatchEvent(ls),ls.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c0),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,o0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,d=c.length;o<d;o++){let v=c[o];r(t.shapes,v)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),d=a(t.images),v=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),d.length>0&&(n.images=d),v.length>0&&(n.shapes=v),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){let c=[];for(let o in l){let d=l[o];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl=t}};fn.DEFAULT_UP=new nt(0,1,0);var bn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,n),h=this._getHandJoint(o,A);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let d=o.joints["index-finger-tip"],v=o.joints["thumb-tip"],u=d.position.distanceTo(v.position),f=.02,m=.005;o.inputState.pinching&&u>f+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&u<=f-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function Il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Zd(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Il(a,r,t+1/3),this.g=Il(a,r,t),this.b=Il(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return oe.workingToColorSpace(We.copy(this),t),Math.round(le(We.r*255,0,255))*65536+Math.round(le(We.g*255,0,255))*256+Math.round(le(We.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,d=(l+a)/2;if(l===a)c=0,o=0;else{let v=a-l;switch(o=d<=.5?v/(a+l):v/(2-a-l),a){case n:c=(s-r)/v+(s<r?6:0);break;case s:c=(r-n)/v+2;break;case r:c=(n-s)/v+4;break}c/=6}return t.h=c,t.s=o,t.l=d,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Qe){oe.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Bi),Cn.s===0&&(Cn.h=Bi.h),Bi.s===0&&(Bi.h=Cn.h);let n=bl(Cn.h,Bi.h,e),s=bl(Cn.s,Bi.s,e),r=bl(Cn.l,Bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new se;se.NAMES=Cu;var er=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rn=new nt,ei=new nt,Ll=new nt,ni=new nt,cs=new nt,hs=new nt,Uh=new nt,Pl=new nt,Dl=new nt,Fl=new nt,Bl=new qt,Nl=new qt,Ul=new qt,nr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),ei.subVectors(n,e),Ll.subVectors(t,e);let a=Rn.dot(Rn),l=Rn.dot(ei),c=Rn.dot(Ll),o=ei.dot(ei),d=ei.dot(Ll),v=a*o-l*l;if(v===0)return r.set(0,0,0),null;let u=1/v,f=(o*c-l*d)*u,m=(a*d-l*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(a,ni.y),c.addScaledVector(l,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Bl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,n),Ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Ul,r.z),a}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),ei.subVectors(t,e),Rn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Rn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;cs.subVectors(s,n),hs.subVectors(r,n),Pl.subVectors(t,n);let c=cs.dot(Pl),o=hs.dot(Pl);if(c<=0&&o<=0)return e.copy(n);Dl.subVectors(t,s);let d=cs.dot(Dl),v=hs.dot(Dl);if(d>=0&&v<=d)return e.copy(s);let u=c*v-d*o;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(cs,a);Fl.subVectors(t,r);let f=cs.dot(Fl),m=hs.dot(Fl);if(m>=0&&f<=m)return e.copy(r);let A=f*o-c*m;if(A<=0&&o>=0&&m<=0)return l=o/(o-m),e.copy(n).addScaledVector(hs,l);let g=d*m-f*v;if(g<=0&&v-d>=0&&f-m>=0)return Uh.subVectors(r,s),l=(v-d)/(v-d+(f-m)),e.copy(s).addScaledVector(Uh,l);let h=1/(g+A+u);return a=A*h,l=u*h,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xs),Hr.subVectors(this.max,Xs),us.subVectors(t.a,Xs),fs.subVectors(t.b,Xs),ds.subVectors(t.c,Xs),!Ol(u0,us,fs,ds,Hr)))return!1;vi.subVectors(fs,us),xi.subVectors(ds,fs),Ni.subVectors(us,ds);let e=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Ni.z,Ni.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Ni.z,0,-Ni.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Ni.y,Ni.x,0];return Ol(e,us,fs,ds,Hr)?(Gr.crossVectors(vi,xi),e=[Gr.x,Gr.y,Gr.z],Ol(e,us,fs,ds,Hr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],In=new nt,kr=new Mi,us=new nt,fs=new nt,ds=new nt,vi=new nt,xi=new nt,Ni=new nt,Xs=new nt,Hr=new nt,Gr=new nt,Ui=new nt,u0=[1,0,0,0,1,0,0,0,1];function Ol(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let l=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=t.dot(Ui),o=e.dot(Ui),d=n.dot(Ui);if(Math.max(-Math.max(c,o,d),Math.min(c,o,d))>l)return!1}return!0}var Pe=new nt,Vr=new re,f0=0,Be=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):t0(t,this.array)}};var ir=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $e=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},d0=new Mi,Ys=new nt,zl=new nt,Ss=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(zl)),this.expandByPoint(Ys.copy(t.center).sub(zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},p0=0,_n=new ge,kl=new fn,ps=new nt,hn=new Mi,qs=new Mi,kn=new nt,Wr=new nt,Xr=new nt,Ke=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?sr:ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wr.addVectors(this.boundingBox.min,hn.min),Xr.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Wr),this.boundingBox.expandByPoint(Xr)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];qs.setFromBufferAttribute(l),this.morphTargetsRelative?(Wr.addVectors(hn.min,qs.min),Xr.addVectors(hn.max,qs.max),hn.expandByPoint(Wr),hn.expandByPoint(Xr)):(hn.expandByPoint(qs.min),hn.expandByPoint(qs.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,d=l.count;o<d;o++)kn.fromBufferAttribute(l,o),c&&(ps.fromBufferAttribute(t,o),kn.add(ps)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new nt,c[R]=new nt;let d=new nt,v=new nt,u=new nt,f=new re,m=new re,A=new re,g=new nt,h=new nt;function y(R,E,L){o[R]=o[E]=o[L]=1,d.fromBufferAttribute(n,R),v.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,E),A.fromBufferAttribute(r,L),v.sub(d),u.sub(d),m.sub(f),A.sub(f);let z=1/(m.x*A.y-A.x*m.y);isFinite(z)&&(g.copy(v).multiplyScalar(A.y).addScaledVector(u,-m.y).multiplyScalar(z),h.copy(u).multiplyScalar(m.x).addScaledVector(v,-A.x).multiplyScalar(z),l[R].add(g),l[E].add(g),l[L].add(g),c[R].add(h),c[E].add(h),c[L].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,E=S.length;R<E;++R){let L=S[R],z=L.start,N=L.count;for(let G=z,D=Math.min(t.count,z+N);G<D;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new nt,M=new nt,x=new nt,p=new nt;function _(R){x.fromBufferAttribute(s,R),p.copy(x);let E=l[R];b.copy(E),b.sub(x.multiplyScalar(x.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),M.crossVectors(p,E);let z=M.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,z)}for(let R=0,E=n.count;R<E;++R)o[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new nt,r=new nt,a=new nt,l=new nt,c=new nt,o=new nt,d=new nt,v=new nt;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),A=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,g),d.subVectors(a,r),v.subVectors(s,r),d.cross(v),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,A),o.fromBufferAttribute(n,g),l.add(d),c.add(d),o.add(d),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(g,o.x,o.y,o.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),v.subVectors(s,r),d.cross(v),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(l,c){let o=l.array,d=l.itemSize,v=l.normalized,u=new o.constructor(c.length*d),f=0,m=0;for(let A=0,g=c.length;A<g;A++){l.isInterleavedBufferAttribute?f=c[A]*l.data.stride+l.offset:f=c[A]*d;for(let h=0;h<d;h++)u[m++]=o[f++]}return new Be(u,d,v)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=t(c,n);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let d=0,v=o.length;d<v;d++){let u=o[d],f=t(u,n);c.push(f)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let o=n[c];t.data.attributes[c]=o.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],d=[];for(let v=0,u=o.length;v<u;v++){let f=o[v];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let o in s){let d=s[o];this.setAttribute(o,d.clone(e))}let r=t.morphAttributes;for(let o in r){let d=[],v=r[o];for(let u=0,f=v.length;u<f;u++)d.push(v[u].clone(e));this.morphAttributes[o]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,d=a.length;o<d;o++){let v=a[o];this.addGroup(v.start,v.count,v.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hl=new nt,m0=new nt,g0=new te,Ln=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hl.subVectors(n,e).cross(m0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||g0.getNormalMatrix(t),s=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},v0=0,ki=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=Rs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new nt,Gl=new nt,Yr=new nt,qr=new nt,Sa=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gl.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(Gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),l=qr.dot(this.direction),c=-qr.dot(Yr),o=qr.lengthSq(),d=Math.abs(1-a*a),v,u,f,m;if(d>0)if(v=a*c-l,u=a*l-c,m=r*d,v>=0)if(u>=-m)if(u<=m){let A=1/d;v*=A,u*=A,f=v*(v+a*u+2*l)+u*(a*v+u+2*c)+o}else u=r,v=Math.max(0,-(a*u+l)),f=-v*v+u*(u+2*c)+o;else u=-r,v=Math.max(0,-(a*u+l)),f=-v*v+u*(u+2*c)+o;else u<=-m?(v=Math.max(0,-(-a*r+l)),u=v>0?-r:Math.min(Math.max(-r,-c),r),f=-v*v+u*(u+2*c)+o):u<=m?(v=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+o):(v=Math.max(0,-(a*r+l)),u=v>0?r:Math.min(Math.max(-r,-c),r),f=-v*v+u*(u+2*c)+o);else u=a>0?-r:r,v=Math.max(0,-(a*u+l)),f=-v*v+u*(u+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(Gl).addScaledVector(Yr,u),f}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,o=1/this.direction.x,d=1/this.direction.y,v=1/this.direction.z,u=this.origin;return o>=0?(n=(t.min.x-u.x)*o,s=(t.max.x-u.x)*o):(n=(t.max.x-u.x)*o,s=(t.min.x-u.x)*o),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(l=(t.min.z-u.z)*v,c=(t.max.z-u.z)*v):(l=(t.max.z-u.z)*v,c=(t.min.z-u.z)*v),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,d=l.z,v=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,A=e.y-a.y,g=e.z-a.z,h=n.x-a.x,y=n.y-a.y,S=n.z-a.z,b=Math.abs(c),M=Math.abs(o),x=Math.abs(d),p,_,R,E,L,z,N,G,D,U,O,X;if(b>=M&&b>=x?(R=c,z=v,D=m,X=h,c>=0?(p=o,_=d,E=u,L=f,N=A,G=g,U=y,O=S):(p=d,_=o,E=f,L=u,N=g,G=A,U=S,O=y)):M>=x?(R=o,z=u,D=A,X=y,o>=0?(p=d,_=c,E=f,L=v,N=g,G=m,U=S,O=h):(p=c,_=d,E=v,L=f,N=m,G=g,U=h,O=S)):(R=d,z=f,D=g,X=S,d>=0?(p=c,_=o,E=v,L=u,N=m,G=A,U=h,O=y):(p=o,_=c,E=u,L=v,N=A,G=m,U=y,O=h)),R===0)return null;let W=p/R,J=_/R,$=1/R,I=E-W*z,C=L-J*z,P=N-W*D,k=G-J*D,j=U-W*X,Q=O-J*X,B=j*k-Q*P,K=I*Q-C*j,et=P*C-k*I;if(s){if(B<0||K<0||et<0)return null}else if((B<0||K<0||et<0)&&(B>0||K>0||et>0))return null;let st=B+K+et;if(st===0)return null;let V=$*(B*z+K*D+et*X);return(st>0?V<0:V>0)?null:this.at(V/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wa=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Oh=new ge,Oi=new Sa,Qr=new Ss,zh=new nt,Jr=new nt,jr=new nt,Kr=new nt,kh=new nt,Hh=new nt,Gh=new nt,Zr=new re,$r=new re,ta=new re,Vl=new qt,ea=new qt,Vh=new nt,na=new nt,we=class extends fn{constructor(t=new Ke,e=new wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){ea.setScalar(0);for(let o=0,d=a.length;o<d;o++){let v=c[o];v!==0&&(Vl.fromBufferAttribute(a[o],e),l?ea.addScaledVector(Vl,v):ea.addScaledVector(Vl.sub(n),v))}n.add(ea)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Qr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Qr,zh)===null||Oi.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Oh.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,d=r.attributes.uv1,v=r.attributes.normal,u=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,A=u.length;m<A;m++){let g=u[m],h=a[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,M=S;b<M;b+=3){let x=l.getX(b),p=l.getX(b+1),_=l.getX(b+2);s=ia(this,h,t,n,o,d,v,x,p,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),A=Math.min(l.count,f.start+f.count);for(let g=m,h=A;g<h;g+=3){let y=l.getX(g),S=l.getX(g+1),b=l.getX(g+2);s=ia(this,a,t,n,o,d,v,y,S,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,A=u.length;m<A;m++){let g=u[m],h=a[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,M=S;b<M;b+=3){let x=b,p=b+1,_=b+2;s=ia(this,h,t,n,o,d,v,x,p,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),A=Math.min(c.count,f.start+f.count);for(let g=m,h=A;g<h;g+=3){let y=g,S=g+1,b=g+2;s=ia(this,a,t,n,o,d,v,y,S,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function x0(i,t,e,n,s,r,a,l){let c;if(t.side===Ie?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===wi,l),c===null)return null;na.copy(l),na.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(na);return o<e.near||o>e.far?null:{distance:o,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Jr),i.getVertexAttribute("position",c,jr),i.getVertexAttribute("position",o,Kr);let d=x0(i,t,e,n,Jr,jr,Kr,Vh);if(d){let v=new nt;nr.getBarycoord(Vh,Jr,jr,Kr,v),s&&(i.getVertexAttribute("uv",l,Zr),i.getVertexAttribute("uv",c,$r),i.getVertexAttribute("uv",o,ta),d.uv=new re().addScaledVector(Zr,v.x).addScaledVector($r,v.y).addScaledVector(ta,v.z)),r&&(i.getVertexAttribute("uv1",l,Zr),i.getVertexAttribute("uv1",c,$r),i.getVertexAttribute("uv1",o,ta),d.uv1=new re().addScaledVector(Zr,v.x).addScaledVector($r,v.y).addScaledVector(ta,v.z)),a&&(i.getVertexAttribute("normal",l,kh),i.getVertexAttribute("normal",c,Hh),i.getVertexAttribute("normal",o,Gh),d.normal=new nt().addScaledVector(kh,v.x).addScaledVector(Hh,v.y).addScaledVector(Gh,v.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:l,b:c,c:o,normal:new nt,materialIndex:0};nr.getNormal(Jr,jr,Kr,u.normal),d.face=u,d.barycoord=v}return d}var ws=class extends Xe{constructor(t=null,e=1,n=1,s,r,a,l,c,o=Se,d=Se,v,u){super(null,a,l,c,o,d,s,r,v,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var zi=new Ss,y0=new re(.5,.5),sa=new nt,Hi=class{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],d=r[4],v=r[5],u=r[6],f=r[7],m=r[8],A=r[9],g=r[10],h=r[11],y=r[12],S=r[13],b=r[14],M=r[15];if(s[0].setComponents(o-a,f-d,h-m,M-y).normalize(),s[1].setComponents(o+a,f+d,h+m,M+y).normalize(),s[2].setComponents(o+l,f+v,h+A,M+S).normalize(),s[3].setComponents(o-l,f-v,h-A,M-S).normalize(),n)s[4].setComponents(c,u,g,b).normalize(),s[5].setComponents(o-c,f-u,h-g,M-b).normalize();else if(s[4].setComponents(o-c,f-u,h-g,M-b).normalize(),e===Mn)s[5].setComponents(o+c,f+u,h+g,M+b).normalize();else if(e===Ks)s[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=y0.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wh=new ge,Ta=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(Wh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ar=class extends Xe{constructor(t=[],e=oi,n,s,r,a,l,c,o,d){super(t,e,n,s,r,a,l,c,o,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ai=class extends Xe{constructor(t,e,n=Pn,s,r,a,l=Se,c=Se,o,d=Wn,v=1){if(d!==Wn&&d!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:v};super(u,s,r,a,l,c,d,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},or=class extends ai{constructor(t,e=Pn,n=oi,s,r,a=Se,l=Se,c,o=Wn){let d={width:t,height:t,depth:1},v=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,l,c,o),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lr=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ts=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],d=[],v=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(v,2));function m(A,g,h,y,S,b,M,x,p,_,R){let E=b/p,L=M/_,z=b/2,N=M/2,G=x/2,D=p+1,U=_+1,O=0,X=0,W=new nt;for(let J=0;J<U;J++){let $=J*L-N;for(let I=0;I<D;I++){let C=I*E-z;W[A]=C*y,W[g]=$*S,W[h]=G,o.push(W.x,W.y,W.z),W[A]=0,W[g]=0,W[h]=x>0?1:-1,d.push(W.x,W.y,W.z),v.push(I/p),v.push(1-J/_),O+=1}}for(let J=0;J<_;J++)for(let $=0;$<p;$++){let I=u+$+D*J,C=u+$+D*(J+1),P=u+($+1)+D*(J+1),k=u+($+1)+D*J;c.push(I,C,k),c.push(C,P,k),X+=6}l.addGroup(f,X,R),f+=X,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gi=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),o=l+1,d=c+1,v=t/l,u=e/c,f=[],m=[],A=[],g=[];for(let h=0;h<d;h++){let y=h*u-a;for(let S=0;S<o;S++){let b=S*v-r;m.push(b,-y,0),A.push(0,0,1),g.push(S/l),g.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<l;y++){let S=y+o*h,b=y+o*(h+1),M=y+1+o*(h+1),x=y+1+o*h;f.push(S,b,x),f.push(b,M,x)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(A,3)),this.setAttribute("uv",new $e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Xh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ec(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Ru={clone:Yi,merge:Ye},M0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=_0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ea=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ca=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Yl:r=t,l=2*e-n;break;case ql:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:a=t,c=2*n-e;break;case ql:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let o=(n-e)*.5,d=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,d=this._offsetPrev,v=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),A=m*m,g=A*m,h=-u*g+2*u*A-u*m,y=(1+u)*g+(-1.5-2*u)*A+(-.5+u)*m+1,S=(-1-f)*g+(1.5+f)*A+.5*m,b=f*g-f*A;for(let M=0;M!==l;++M)r[M]=h*a[d+M]+y*a[o+M]+S*a[c+M]+b*a[v+M];return r}},La=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,d=(n-e)/(s-e),v=1-d;for(let u=0;u!==l;++u)r[u]=a[o+u]*v+a[c+u]*d;return r}},Pa=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,d=this.inTangents,v=this.outTangents;if(!d||!v){let m=(n-e)/(s-e),A=1-m;for(let g=0;g!==l;++g)r[g]=a[o+g]*A+a[c+g]*m;return r}let u=l*2,f=t-1;for(let m=0;m!==l;++m){let A=a[o+m],g=a[c+m],h=f*u+m*2,y=v[h],S=v[h+1],b=t*u+m*2,M=d[b],x=d[b+1],p=S0(n,e,y,M,s);r[m]=Iu(p,A,S,x,g)}return r}};function Iu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function A0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function S0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Iu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=A0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ra(t.settings)&&(n.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break;case Wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ra(this.settings)&&(Yh(this.settings.inTangents,t),Yh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ra(this.settings)&&(qh(this.settings.inTangents,t),qh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Zt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&Kd(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){Zt("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],d=t[l+1];if(o!==d&&(l!==1||o!==t[0]))if(s)c=!0;else{let v=l*n,u=v-n,f=v+n;for(let m=0;m!==n;++m){let A=e[v+m];if(A!==e[u+m]||A!==e[f+m]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let v=l*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[v+f]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=ya;var Ai=class extends dn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Qs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="color";var Ba=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="number";var Na=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),o=t*l;for(let d=o+l;o!==d;o+=4)An.slerpFlat(r,0,a,o-l,a,o,c);return r}},cr=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends dn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Qs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,v){return o.push(d,v),this},this.removeHandler=function(d){let v=o.indexOf(d);return v!==-1&&o.splice(v,2),this},this.getHandler=function(d){for(let v=0,u=o.length;v<u;v+=2){let f=o[v],m=o[v+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lu=new Oa,za=class{constructor(t){this.manager=t!==void 0?t:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=new nt,oa=new An,Hn=new nt,hr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(aa,oa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(aa,oa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new nt,Qh=new re,Jh=new re,Je=class extends hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,Jh),e.subVectors(Jh,Qh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ka=class extends hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ur=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var gs=-90,vs=1,Es=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(gs,vs,t,e);s.layers=this.layers,this.add(s);let r=new Je(gs,vs,t,e);r.layers=this.layers,this.add(r);let a=new Je(gs,vs,t,e);a.layers=this.layers,this.add(a);let l=new Je(gs,vs,t,e);l.layers=this.layers,this.add(l);let c=new Je(gs,vs,t,e);c.layers=this.layers,this.add(c);let o=new Je(gs,vs,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,d]=this.children,v=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(v,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ha=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cc="\\[\\]\\.:\\/",w0=new RegExp("["+Cc+"]","g"),Rc="[^"+Cc+"]",T0="[^"+Cc.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",Rc),C0=/(WCOD+)?/.source.replace("WCOD",T0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),L0=new RegExp("^"+E0+C0+R0+I0+"$"),P0=["material","materials","bones","map"],la=["__proto__","constructor","prototype"],Ql=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){let e=L0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(la.includes(n)||la.includes(e.objectIndex)||la.includes(s)||la.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===o){o=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Ql;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);var Bc=class Bc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bc.prototype.isMatrix2=!0;var Jl=Bc;function Ic(i,t,e,n){let s=D0(n);switch(e){case gc:return i*t;case xc:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case vc:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case to:return i*t*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(t,8)/4;case eo:case io:return Math.max(i,8)*Math.max(t,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case yr:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case To:case Eo:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ro:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _r:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D0(i){switch(i){case pn:case fc:return{byteLength:1,components:1};case Is:case dc:case Dn:return{byteLength:2,components:1};case ja:case Ka:return{byteLength:2,components:4};case Pn:case Ja:case Sn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $u(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function N0(i){let t=new WeakMap;function e(c,o){let d=c.array,v=c.usage,u=d.byteLength,f=i.createBuffer();i.bindBuffer(o,f),i.bufferData(o,d,v),c.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=i.HALF_FLOAT;else if(d instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,o,d){let v=o.array,u=o.updateRanges;if(i.bindBuffer(d,c),u.length===0)i.bufferSubData(d,0,v);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let A=u[f],g=u[m];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,A=u.length;m<A;m++){let g=u[m];i.bufferSubData(d,g.start*v.BYTES_PER_ELEMENT,v,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=t.get(c);o&&(i.deleteBuffer(o.buffer),t.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let v=t.get(c);(!v||v.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,o));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,o),d.version=c.version}}return{get:r,remove:a,update:l}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cp=`#ifdef USE_ANISOTROPY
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:U0,alphahash_pars_fragment:O0,alphamap_fragment:z0,alphamap_pars_fragment:k0,alphatest_fragment:H0,alphatest_pars_fragment:G0,aomap_fragment:V0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:Y0,begin_vertex:q0,beginnormal_vertex:Q0,bsdfs:J0,iridescence_fragment:j0,bumpmap_pars_fragment:K0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:tp,clipping_planes_vertex:ep,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:fp,colorspace_pars_fragment:dp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Cp,envmap_vertex:xp,fog_vertex:yp,fog_pars_vertex:_p,fog_fragment:Mp,fog_pars_fragment:bp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Sp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Tp,lights_pars_begin:Ep,lights_toon_fragment:Rp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Lp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Fp,lights_fragment_begin:Bp,lights_fragment_maps:Np,lights_fragment_end:Up,lightprobes_pars_fragment:Op,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Gp,map_fragment:Vp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:Yp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:Jp,morphcolor_vertex:jp,morphnormal_vertex:Kp,morphtarget_pars_vertex:Zp,morphtarget_vertex:$p,normal_fragment_begin:tm,normal_fragment_maps:em,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:ym,shadowmap_vertex:_m,shadowmask_pars_fragment:Mm,skinbase_vertex:bm,skinning_pars_vertex:Am,skinning_vertex:Sm,skinnormal_vertex:wm,specularmap_fragment:Tm,specularmap_pars_fragment:Em,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Im,transmission_pars_fragment:Lm,uv_pars_fragment:Pm,uv_pars_vertex:Dm,uv_vertex:Fm,worldpos_vertex:Bm,background_vert:Nm,background_frag:Um,backgroundCube_vert:Om,backgroundCube_frag:zm,cube_vert:km,cube_frag:Hm,depth_vert:Gm,depth_frag:Vm,distance_vert:Wm,distance_frag:Xm,equirect_vert:Ym,equirect_frag:qm,linedashed_vert:Qm,linedashed_frag:Jm,meshbasic_vert:jm,meshbasic_frag:Km,meshlambert_vert:Zm,meshlambert_frag:$m,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:pg,sprite_frag:mg},Sr=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Vi});r.uniforms.tEquirect.value=e;let a=new we(s,r),l=e.minFilter;return e.minFilter===li&&(e.minFilter=je),new Es(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Es(1,10,null),this._boxMesh=new we(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===oi||t.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function No(i,t,e){return new Sr(i,{minFilter:li,generateMipmaps:t,type:Dn,colorSpace:Js,depthBuffer:e})}function Ps(i,t,e){return new Te({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ie,blending:Vi,depthTest:!1,depthWrite:!1})}function Pu(i){return Ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Du(i){return Ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gg=256,Fu=256,vg=512,Oc=class{constructor(t){this._cubeMapGenerator=new Bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Po(6/r),16),gg),l=Math.min(2*a,Fu),c=2/l,o=2/a,d=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=No(a,!1,!1),n.texture.minFilter=je);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xg());let u=this._blurMaterial.uniforms;return u.envMap.value=v.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(v.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===oi||t.mapping===Ti?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Po(s),Fu),vg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=No(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function xg(){return Ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Jn={basic:{uniforms:Ye([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Ye([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Ye([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Ye([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Ye([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Ye([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Ye([Ft.points,Ft.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Ye([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Ye([Ft.common,Ft.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Ye([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Ye([Ft.sprite,Ft.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Ye([Ft.common,Ft.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Ye([Ft.lights,Ft.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Jn.physical={uniforms:Ye([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Do={r:0,b:0,g:0},yg=new ge,tf=new te;tf.set(-1,0,0,0,1,0,0,0,1);function _g(i,t,e,n,s,r){let a=new se(0),l=s===!0?0:1,c,o,d=null,v=0,u=null,f=new WeakMap,m=null;function A(M){let x=M.isScene===!0?M.background:null;if(x&&x.isTexture){let p=x.mapping;(p===oi||p===Ti||p===dr||p===pr)&&M.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=g(M):x=t.get(x)}return x}function g(M){let x=M.background,p=f.get(M);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(M,p));let _=M.backgroundBlurriness;if(p.texture!==x||p.version!==x.pmremVersion||p.blurriness!==_){let R=x.image;if(!(R&&(x.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Oc(i)),p.renderTarget=m.fromTexture(x,_,p.renderTarget),p.texture!==x&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),x.addEventListener("dispose",p.onTextureDispose),p.texture=x),p.version=x.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function h(M){let x=!1,p=A(M);p===null?S(a,l):p&&p.isColor&&(S(p,1),x=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,x){let p=A(x);p&&p.isCubeTexture?(o===void 0&&(o=new we(new Ts(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Yi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(_,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=p,o.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(x.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(tf),o.material.toneMapped=oe.getTransfer(p.colorSpace)!==me,(d!==p||v!==p.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,d=p,v=p.version,u=i.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new we(new Gi(2,2),new Te({name:"BackgroundMaterial",uniforms:Yi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=oe.getTransfer(p.colorSpace)!==me,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||v!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,v=p.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function S(M,x){M.getRGB(Do,Ec(i)),e.buffers.color.setClear(Do.r,Do.g,Do.b,x,r)}function b(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,S(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,S(a,l)},render:h,addToRenderList:y,dispose:b}}function Mg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(L,z,N,G,D){let U=!1,O=v(L,G,N,z);r!==O&&(r=O,o(r.object)),U=f(L,G,N,D),U&&m(L,G,N,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(L,z,N,G),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function o(L){return i.bindVertexArray(L)}function d(L){return i.deleteVertexArray(L)}function v(L,z,N,G){let D=G.wireframe===!0,U=n[z.id];U===void 0&&(U={},n[z.id]=U);let O=L.isInstancedMesh===!0?L.id:0,X=U[O];X===void 0&&(X={},U[O]=X);let W=X[N.id];W===void 0&&(W={},X[N.id]=W);let J=W[D];return J===void 0&&(J=u(c()),W[D]=J),J}function u(L){let z=[],N=[],G=[];for(let D=0;D<e;D++)z[D]=0,N[D]=0,G[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:G,object:L,attributes:{},index:null}}function f(L,z,N,G){let D=r.attributes,U=z.attributes,O=0,X=N.getAttributes();for(let W in X)if(X[W].location>=0){let $=D[W],I=U[W];if(I===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(I=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(I=L.instanceColor)),$===void 0||$.attribute!==I||I&&$.data!==I.data)return!0;O++}return r.attributesNum!==O||r.index!==G}function m(L,z,N,G){let D={},U=z.attributes,O=0,X=N.getAttributes();for(let W in X)if(X[W].location>=0){let $=U[W];$===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let I={};I.attribute=$,$&&$.data&&(I.data=$.data),D[W]=I,O++}r.attributes=D,r.attributesNum=O,r.index=G}function A(){let L=r.newAttributes;for(let z=0,N=L.length;z<N;z++)L[z]=0}function g(L){h(L,0)}function h(L,z){let N=r.newAttributes,G=r.enabledAttributes,D=r.attributeDivisors;N[L]=1,G[L]===0&&(i.enableVertexAttribArray(L),G[L]=1),D[L]!==z&&(i.vertexAttribDivisor(L,z),D[L]=z)}function y(){let L=r.newAttributes,z=r.enabledAttributes;for(let N=0,G=z.length;N<G;N++)z[N]!==L[N]&&(i.disableVertexAttribArray(N),z[N]=0)}function S(L,z,N,G,D,U,O){O===!0?i.vertexAttribIPointer(L,z,N,D,U):i.vertexAttribPointer(L,z,N,G,D,U)}function b(L,z,N,G){A();let D=G.attributes,U=N.getAttributes(),O=z.defaultAttributeValues;for(let X in U){let W=U[X];if(W.location>=0){let J=D[X];if(J===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let $=J.normalized,I=J.itemSize,C=t.get(J);if(C===void 0)continue;let P=C.buffer,k=C.type,j=C.bytesPerElement,Q=k===i.INT||k===i.UNSIGNED_INT||J.gpuType===Ja;if(J.isInterleavedBufferAttribute){let B=J.data,K=B.isInterleavedBuffer===!0?B.stride:B.itemSize,et=J.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)h(W.location+st,B.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let st=0;st<W.locationSize;st++)g(W.location+st);i.bindBuffer(i.ARRAY_BUFFER,P);for(let st=0;st<W.locationSize;st++)S(W.location+st,I/W.locationSize,k,$,K*j,(et+I/W.locationSize*st)*j,Q)}else{if(J.isInstancedBufferAttribute){for(let B=0;B<W.locationSize;B++)h(W.location+B,J.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let B=0;B<W.locationSize;B++)g(W.location+B);i.bindBuffer(i.ARRAY_BUFFER,P);for(let B=0;B<W.locationSize;B++)S(W.location+B,I/W.locationSize,k,$,I*j,I/W.locationSize*B*j,Q)}}else if(O!==void 0){let $=O[X];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(W.location,$);break;case 3:i.vertexAttrib3fv(W.location,$);break;case 4:i.vertexAttrib4fv(W.location,$);break;default:i.vertexAttrib1fv(W.location,$)}}}}y()}function M(){R();for(let L in n){let z=n[L];for(let N in z){let G=z[N];for(let D in G){let U=G[D];for(let O in U)d(U[O].object),delete U[O];delete G[D]}}delete n[L]}}function x(L){if(n[L.id]===void 0)return;let z=n[L.id];for(let N in z){let G=z[N];for(let D in G){let U=G[D];for(let O in U)d(U[O].object),delete U[O];delete G[D]}}delete n[L.id]}function p(L){for(let z in n){let N=n[z];for(let G in N){let D=N[G];if(D[L.id]===void 0)continue;let U=D[L.id];for(let O in U)d(U[O].object),delete U[O];delete D[L.id]}}}function _(L){for(let z in n){let N=n[z],G=L.isInstancedMesh===!0?L.id:0,D=N[G];if(D!==void 0){for(let U in D){let O=D[U];for(let X in O)d(O[X].object),delete O[X];delete D[U]}delete N[G],Object.keys(N).length===0&&delete n[z]}}}function R(){E(),a=!0,r!==s&&(r=s,o(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:x,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:A,enableAttribute:g,disableUnusedAttributes:y}}function bg(i,t,e){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),e.update(o,n,1)}function a(c,o,d){d!==0&&(i.drawArraysInstanced(n,c,o,d),e.update(o,n,d))}function l(c,o,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,d);let u=0;for(let f=0;f<d;f++)u+=o[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Ag(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Fn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let _=p===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==pn&&p!==Sn&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",d=c(o);d!==o&&($t("WebGLRenderer:",o,"not supported, using",d,"instead."),o=d);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:v,maxTextures:f,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:M,samples:x}}function Sg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ln,l=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(v,u){let f=v.length!==0||u||n!==0||s;return s=u,n=v.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,u){e=d(v,u,0)},this.setState=function(v,u,f){let m=v.clippingPlanes,A=v.clipIntersection,g=v.clipShadows,h=i.get(v);if(!s||m===null||m.length===0||r&&!g)r?d(null):o();else{let y=r?0:n,S=y*4,b=h.clippingState||null;c.value=b,b=d(m,u,S,f);for(let M=0;M!==S;++M)b[M]=e[M];h.clippingState=b,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=y}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(v,u,f,m){let A=v!==null?v.length:0,g=null;if(A!==0){if(g=c.value,m!==!0||g===null){let h=f+A*4,y=u.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<h)&&(g=new Float32Array(h));for(let S=0,b=f;S!==A;++S,b+=4)a.copy(v[S]).applyMatrix4(y,l),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}var Bu=256,wg=3,Tg=20,ef=256,nf=16,Eg=3,Cg=new nt,Rg=new se,Uo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Cg}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let v=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(Rg));let g=new Es(n,s,d);return g.position.copy(l),g.update(c,t),c.autoClear=v,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=A,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bu,Po(t))}_fromTexture(t,e){t.mapping===oi||t.mapping===Ti?this._setSize(t.image.length===0?Bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=No(t,!1,!1),n=Math.log2(t)-wg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=No(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ig(),this._integrationMaterial=Lg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nf);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Eg)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(ef*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Pg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ig(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`)}function Lg(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nf}},`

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
	`)}function Pg(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function Dg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===dr||f===pr)if(t.has(u)){let m=t.get(u).texture;return l(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let A=new Sr(m.height);return A.fromEquirectangularTexture(i,u),t.set(u,A),u.addEventListener("dispose",o),l(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===dr||f===pr,A=f===oi||f===Ti;if(m||A){let g=e.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new Uo(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||A&&y&&c(y)?(n===null&&(n=new Uo(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function l(u,f){return f===dr?u.mapping=oi:f===pr&&(u.mapping=Ti),u}function c(u){let f=0,m=6;for(let A=0;A<m;A++)u[A]!==void 0&&f++;return f===m}function o(u){let f=u.target;f.removeEventListener("dispose",o);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function Fg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vn("WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let A=r.get(m);A&&(t.remove(A),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(m,A){return s[A.id]!==void 0||(A.addEventListener("dispose",l),s[A.id]=new WeakRef(A),a.register(A,A.id,A),e.memory.geometries++),A}function d(m){let A=m.attributes;for(let g in A)t.update(A[g],i.ARRAY_BUFFER)}function v(m){let A=m.index,g=m.attributes.position,h=0;if(g===void 0)return;let y=A!==null?A.count:g.count-1,S=g.count>=65535?sr:ir,b=new S(Math.ceil(y/3)*6,1),M=b.array;if(A!==null){let p=A.array;h=A.version;for(let _=0,R=0;_<y;_+=3){let E=p[_+0],L=p[_+1],z=p[_+2];M[R++]=E,M[R++]=L,M[R++]=L,M[R++]=z,M[R++]=z,M[R++]=E}}else{h=g.version;for(let p=0,_=0;p<y;p+=3){let R=p+0,E=p+1,L=p+2;M[_++]=R,M[_++]=E,M[_++]=E,M[_++]=L,M[_++]=L,M[_++]=R}}b.version=h;let x=r.get(m);x&&t.remove(x),r.set(m,b)}function u(m){let A=r.get(m);if(A){let g=m.index;g!==null&&A.version<g.version&&v(m)}else v(m);return r.get(m)}function f(){for(let m in s){let A=s[m].deref();A!==void 0&&c(A)}}return{get:o,update:d,getWireframeAttribute:u,dispose:f}}function Ng(i,t,e){let n;function s(v){n=v}let r,a;function l(v){r=v.type,a=v.bytesPerElement}function c(v,u){i.drawElements(n,u,r,v*a),e.update(u,n,1)}function o(v,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,v*a,f),e.update(u,n,f))}function d(v,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,v,0,f);let A=0;for(let g=0;g<f;g++)A+=u[g];e.update(A,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=d}function Ug(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,t,e){let n=new WeakMap,s=new qt;function r(a,l,c){let o=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,v=d!==void 0?d.length:0,u=n.get(l);if(u===void 0||u.count!==v){let R=function(){p.dispose(),n.delete(l),l.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],h=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),A===!0&&(S=3);let b=l.attributes.position.count*S,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let x=new Float32Array(b*M*4*v),p=new $s(x,b,M,v);p.type=Sn,p.needsUpdate=!0;let _=S*4;for(let E=0;E<v;E++){let L=g[E],z=h[E],N=y[E],G=b*M*4*E;for(let D=0;D<L.count;D++){let U=D*_;f===!0&&(s.fromBufferAttribute(L,D),x[G+U+0]=s.x,x[G+U+1]=s.y,x[G+U+2]=s.z,x[G+U+3]=0),m===!0&&(s.fromBufferAttribute(z,D),x[G+U+4]=s.x,x[G+U+5]=s.y,x[G+U+6]=s.z,x[G+U+7]=0),A===!0&&(s.fromBufferAttribute(N,D),x[G+U+8]=s.x,x[G+U+9]=s.y,x[G+U+10]=s.z,x[G+U+11]=N.itemSize===4?s.w:1)}}u={count:v,texture:p,size:new re(b,M)},n.set(l,u),l.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let A=0;A<o.length;A++)f+=o[A];let m=l.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function zg(i,t,e,n,s){let r=new WeakMap;function a(o){let d=s.render.frame,v=o.geometry,u=t.get(o,v);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==d&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,d))),o.isSkinnedMesh){let f=o.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function l(){r=new WeakMap}function c(o){let d=o.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:l}}var kg={[ic]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[rc]:"CINEON_TONE_MAPPING",[ac]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function Hg(i,t,e,n,s,r){let a=new un(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,d=new Ke;d.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new $e([0,2,0,0,2,0],2));let v=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new we(d,v),f=new ka(-1,1,1,-1,0,1),m=null,A=null,g=!1,h,y=null,S=[],b=!1,M=performance.now();this.setSize=function(x,p){a.setSize(x,p),l!==null&&l.setSize(x,p),c!==null&&c.setSize(x,p);for(let _=0;_<S.length;_++){let R=S[_];R.setSize&&R.setSize(x,p)}},this.setEffects=function(x){S=x,b=S.length>0&&S[0].isRenderPass===!0;let p=a.width,_=a.height;S.length>0&&l===null&&(l=new un(p,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new un(p,_,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&o===null&&(o=new ai(p,_),r===!0&&(o.format=qn,o.type=Xi)),a.dispose(),a.depthTexture=R?o:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){let L=S[E];L.setSize&&L.setSize(p,_),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(o)}},this.begin=function(x,p){if(g||x.toneMapping===Yn&&S.length===0)return!1;if(y=p,p!==null){let _=p.width,R=p.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return b===!1&&x.setRenderTarget(a),h=x.toneMapping,x.toneMapping=Yn,!0},this.hasRenderPass=function(){return b},this.end=function(x){x.toneMapping=h,g=!0;let p=performance.now(),_=(p-M)/1e3;M=p;let R=a,E=l;for(let L=0;L<S.length;L++){let z=S[L];z.enabled!==!1&&(z.render(x,E,R,_),z.needsSwap!==!1&&(R=E,E=E===l?c:l))}if(m!==x.outputColorSpace||A!==x.toneMapping){m=x.outputColorSpace,A=x.toneMapping,v.defines={},oe.getTransfer(m)===me&&(v.defines.SRGB_TRANSFER="");let L=kg[A];L&&(v.defines[L]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=R.texture,x.setRenderTarget(y),x.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),d.dispose(),v.dispose()}}var sf=new Xe,rf=new ai(1,1),af=new or(1),of=new $s,lf=new Aa,cf=new ar,Nu=[],Uu=[],Ou=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=Uu[t];e===void 0&&(e=new Int32Array(t),Uu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),Ue(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),Ue(e,n)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),Ue(e,n)}}function Jg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function ko(i){return i.version===0&&(i.compareFunction=bc,i.needsUpdate=!0),i}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(rf):r=sf,e.setTexture2D(t||r,s)}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lf,s)}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(af):r=cf,e.setTextureCube(t||r,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function o1(i){switch(i){case 5126:return Gg;case 35664:return Vg;case 35665:return Wg;case 35666:return Xg;case 35674:return Yg;case 35675:return qg;case 35676:return Qg;case 5124:case 35670:return Jg;case 35667:case 35671:return jg;case 35668:case 35672:return Kg;case 35669:case 35673:return Zg;case 5125:return $g;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}function l1(i,t){i.uniform1fv(this.addr,t)}function c1(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function h1(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function u1(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function f1(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d1(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function p1(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function m1(i,t){i.uniform1iv(this.addr,t)}function g1(i,t){i.uniform2iv(this.addr,t)}function v1(i,t){i.uniform3iv(this.addr,t)}function x1(i,t){i.uniform4iv(this.addr,t)}function y1(i,t){i.uniform1uiv(this.addr,t)}function _1(i,t){i.uniform2uiv(this.addr,t)}function M1(i,t){i.uniform3uiv(this.addr,t)}function b1(i,t){i.uniform4uiv(this.addr,t)}function A1(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(rf):a=sf;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function S1(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lf,r[a])}function w1(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(af):a=cf;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function T1(i,t,e){let n=this.cache,s=t.length,r=zo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||of,r[a])}function E1(i){switch(i){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return v1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return _1;case 36295:return M1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o1(e.type)}},kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E1(e.type)}},Hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Hu(i,t){i.seq.push(t),i.map[t.id]=t}function C1(i,t,e){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),a=Nc.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Hu(e,o===void 0?new zc(l,i,t):new kc(l,i,t));break}else{let v=e.map[l];v===void 0&&(v=new Hc(l),Hu(e,v)),e=v}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);C1(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var R1=37297,I1=0;function L1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Vu=new te;function P1(i){oe._getMatrix(Vu,oe.workingColorSpace,i);let t=`mat3( ${Vu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case js:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+L1(i.getShaderSource(t),l)}else return r}function D1(i,t){let e=P1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F1={[ic]:"Linear",[sc]:"Reinhard",[rc]:"Cineon",[ac]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[oc]:"Custom"};function B1(i,t){let e=F1[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new nt;function N1(){oe.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function O1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Ar(i){return i!==""}function Xu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(i){return i.replace(k1,H1)}function H1(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gc(e)}var G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(i){return i.replace(G1,V1)}function V1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var W1={[fr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function X1(i){return W1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y1={[Ti]:"ENVMAP_MODE_REFRACTION"};function q1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q1={[nc]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[du]:"ENVMAP_BLENDING_ADD"};function J1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[i.combine]||"ENVMAP_BLENDING_NONE"}function j1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=X1(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=q1(e),v=J1(e),u=U1(e),f=O1(r),m=s.createProgram(),A,g,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ar).join(`
`),A.length>0&&(A+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ar).join(`
`),g.length>0&&(g+=`
`)):(A=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),g=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+d:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Yn?B1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,D1("linearToOutputTexel",e.outputColorSpace),N1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=Gc(a),a=Xu(a,e),a=Yu(a,e),l=Gc(l),l=Xu(l,e),l=Yu(l,e),a=qu(a),l=qu(l),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,g=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=h+A+a,S=h+g+l,b=Gu(s,s.VERTEX_SHADER,y),M=Gu(s,s.FRAGMENT_SHADER,S);s.attachShader(m,b),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function x(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(M)||"",G=L.trim(),D=z.trim(),U=N.trim(),O=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,M);else{let W=Wu(s,b,"vertex"),J=Wu(s,M,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+W+`
`+J)}else G!==""?$t("WebGLProgram: Program Info Log:",G):(D===""||U==="")&&(X=!1);X&&(E.diagnostics={runnable:O,programLog:G,vertexShader:{log:D,prefix:A},fragmentShader:{log:U,prefix:g}})}s.deleteShader(b),s.deleteShader(M),p=new Ls(s,m),_=z1(s,m)}let p;this.getUniforms=function(){return p===void 0&&x(this),p};let _;this.getAttributes=function(){return _===void 0&&x(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,R1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=M,this}var K1=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wc(t),e.set(t,n)),n}},Wc=class{constructor(t){this.id=K1++,this.code=t,this.usedTimes=0}};function Z1(i){return i===Ei||i===yr||i===_r}function $1(i,t,e,n,s,r){let a=new tr,l=new Vc,c=new Set,o=[],d=new Map,v=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,_,R,E,L,z){let N=E.fog,G=L.geometry,D=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,O=t.get(p.envMap||D,U),X=u[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&$t("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$=J!==void 0?J.length:0,I=0;G.morphAttributes.position!==void 0&&(I=1),G.morphAttributes.normal!==void 0&&(I=2),G.morphAttributes.color!==void 0&&(I=3);let C,P,k,j;if(X){let Pt=Jn[X];C=Pt.vertexShader,P=Pt.fragmentShader}else{C=p.vertexShader,P=p.fragmentShader;let Pt=l.getVertexShaderStage(p),Ht=l.getFragmentShaderStage(p);l.update(p,Pt,Ht),k=Pt.id,j=Ht.id}let Q=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),K=L.isInstancedMesh===!0,et=L.isBatchedMesh===!0,st=!!p.map,V=!!p.matcap,it=!!O,q=it&&O.isPMREMTexture===!0,tt=!!p.aoMap,ht=!!p.lightMap,gt=!!p.bumpMap&&p.wireframe===!1,ct=!!p.normalMap,Mt=!!p.displacementMap,vt=!!p.emissiveMap,bt=!!p.metalnessMap,Nt=!!p.roughnessMap,Ut=p.anisotropy>0,H=p.clearcoat>0,Et=p.diffuseRoughness>0,kt=p.dispersion>0,Jt=p.retroreflectivity>0,_t=p.iridescence>0,he=p.sheen>0,Xt=p.transmission>0,Ot=Ut&&!!p.anisotropyMap,F=H&&!!p.clearcoatMap,w=H&&!!p.clearcoatNormalMap,rt=H&&!!p.clearcoatRoughnessMap,yt=Et&&!!p.diffuseRoughnessMap,pt=_t&&!!p.iridescenceMap,Tt=_t&&!!p.iridescenceThicknessMap,wt=he&&!!p.sheenColorMap,ut=he&&!!p.sheenRoughnessMap,dt=!!p.specularMap,St=!!p.specularColorMap,Bt=!!p.specularIntensityMap,Y=Xt&&!!p.transmissionMap,ft=Xt&&!!p.thicknessMap,xt=!!p.gradientMap,At=!!p.alphaMap,It=p.alphaTest>0,Lt=!!p.alphaHash,Kt=!!p.extensions,mt=Yn;p.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(mt=i.toneMapping);let ee=q?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Yt={shaderID:X,shaderType:p.type,shaderName:p.name,vertexShader:C,fragmentShader:P,defines:p.defines,customVertexShaderID:k,customFragmentShaderID:j,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:et,batchingColor:et&&L._colorsTexture!==null,instancing:K,instancingColor:K&&L.instanceColor!==null,instancingMorph:K&&L.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:st,matcap:V,envMap:it,envMapMode:it&&O.mapping,envMapPMREM:q,envMapMaxLod:q?ee.length-1:null,envMapSize:q?ee[0].width:null,aoMap:tt,lightMap:ht,bumpMap:gt,normalMap:ct,displacementMap:Mt,emissiveMap:vt,normalMapObjectSpace:ct&&p.normalMapType===gu,normalMapTangentSpace:ct&&p.normalMapType===yc,packedNormalMap:ct&&p.normalMapType===yc&&Z1(p.normalMap.format),metalnessMap:bt,roughnessMap:Nt,anisotropy:Ut,anisotropyMap:Ot,clearcoat:H,clearcoatMap:F,clearcoatNormalMap:w,clearcoatRoughnessMap:rt,diffuseRoughness:Et,diffuseRoughnessMap:yt,dispersion:kt,retroreflection:Jt,iridescence:_t,iridescenceMap:pt,iridescenceThicknessMap:Tt,sheen:he,sheenColorMap:wt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:St,specularIntensityMap:Bt,transmission:Xt,transmissionMap:Y,thicknessMap:ft,gradientMap:xt,opaque:p.transparent===!1&&p.blending===Rs&&p.alphaToCoverage===!1,alphaMap:At,alphaTest:It,alphaHash:Lt,combine:p.combine,mapUv:st&&f(p.map.channel),aoMapUv:tt&&f(p.aoMap.channel),lightMapUv:ht&&f(p.lightMap.channel),bumpMapUv:gt&&f(p.bumpMap.channel),normalMapUv:ct&&f(p.normalMap.channel),displacementMapUv:Mt&&f(p.displacementMap.channel),emissiveMapUv:vt&&f(p.emissiveMap.channel),metalnessMapUv:bt&&f(p.metalnessMap.channel),roughnessMapUv:Nt&&f(p.roughnessMap.channel),anisotropyMapUv:Ot&&f(p.anisotropyMap.channel),clearcoatMapUv:F&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ut&&f(p.sheenRoughnessMap.channel),specularMapUv:dt&&f(p.specularMap.channel),specularColorMapUv:St&&f(p.specularColorMap.channel),specularIntensityMapUv:Bt&&f(p.specularIntensityMap.channel),transmissionMapUv:Y&&f(p.transmissionMap.channel),thicknessMapUv:ft&&f(p.thicknessMap.channel),alphaMapUv:At&&f(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ct||Ut),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(st||At),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:B,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:I,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:st&&p.map.isVideoTexture===!0&&oe.getTransfer(p.map.colorSpace)===me,decodeVideoTextureEmissive:vt&&p.emissiveMap.isVideoTexture===!0&&oe.getTransfer(p.emissiveMap.colorSpace)===me,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Le,flipSided:p.side===Ie,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Kt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&p.extensions.multiDraw===!0||et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function A(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)_.push(R),_.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(g(_,p),h(_,p)),_.push(p.customProgramCacheKey),_.join()}function g(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function h(p,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let _=u[p.type],R;if(_){let E=Jn[_];R=Ru.clone(E.uniforms)}else R=p.uniforms;return R}function S(p,_){let R=d.get(_);return R!==void 0?++R.usedTimes:(R=new j1(i,_,p,s),o.push(R),d.set(_,R)),R}function b(p){if(--p.usedTimes===0){let _=o.indexOf(p);o[_]=o[o.length-1],o.pop(),d.delete(p.cacheKey),p.destroy()}}function M(p){l.remove(p)}function x(){l.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:M,programs:o,dispose:x}}function tv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ev(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function l(u,f,m,A,g,h){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:g,group:h},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=a(u),y.groupOrder=A,y.renderOrder=u.renderOrder,y.z=g,y.group=h),t++,y}function c(u,f,m,A,g,h,y){y.reversedDepth===!0&&(g=-g);let S=l(u,f,m,A,g,h);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function o(u,f,m,A,g,h){let y=l(u,f,m,A,g,h);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function d(u,f){e.length>1&&e.sort(u||ev),n.length>1&&n.sort(f||Ju),s.length>1&&s.sort(f||Ju)}function v(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:v,sort:d}}function nv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ju,i.set(n,[a])):s>=r.length?(a=new ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function iv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new se};break;case"SpotLight":e={position:new nt,direction:new nt,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var rv=0;function av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ov(i){let t=new iv,e=sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new ge,a=new ge;function l(o){let d=0,v=0,u=0,f=0,m=0,A=0,g=0,h=0,y=0,S=0,b=0,M=0,x=0,p=0,_=0,R=0;o.sort(av);for(let L=0,z=o.length;L<z;L++){let N=o[L],G=N.color,D=N.intensity,U=N.distance,O=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ei?O=N.shadow.map.texture:O=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=G.r*D,v+=G.g*D,u+=G.b*D;else if(N.isSunLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,J=e.get(N);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=O;let $=W.getViewportCount();for(let I=0;I<$;I++)n.sunShadowMatrix[A+I]=W.getMatrix(I),n.sunShadowCascade[A+I]=W._cascadeData[I];A+=$,m++}n.sun[f]=X,f++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,J=e.get(N);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=N.shadow.matrix,M++}n.directional[g]=X,g++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(G).multiplyScalar(D),X.distance=U,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[y]=X;let W=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,W.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[y]=W.matrix,N.castShadow){let J=e.get(N);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=O,p++}y++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(G).multiplyScalar(D),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=X,S++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let W=N.shadow,J=e.get(N);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[h]=J,n.pointShadowMap[h]=O,n.pointShadowMatrix[h]=N.shadow.matrix,x++}n.point[h]=X,h++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(D),X.groundColor.copy(N.groundColor).multiplyScalar(D),n.hemi[b]=X,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=v,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==h||E.spotLength!==y||E.rectAreaLength!==S||E.hemiLength!==b||E.numSunShadows!==m||E.numDirectionalShadows!==M||E.numPointShadows!==x||E.numSpotShadows!==p||E.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=h,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=g,E.pointLength=h,E.spotLength=y,E.rectAreaLength=S,E.hemiLength=b,E.numSunShadows=m,E.numDirectionalShadows=M,E.numPointShadows=x,E.numSpotShadows=p,E.numSpotMaps=_,n.version=rv++)}function c(o,d){let v=0,u=0,f=0,m=0,A=0,g=0,h=d.matrixWorldInverse;for(let y=0,S=o.length;y<S;y++){let b=o[y];if(b.isSunLight){let M=n.sun[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(h),v++}else if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(h),u++}else if(b.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(h),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(h),m++}else if(b.isRectAreaLight){let M=n.rectArea[A];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(h),a.identity(),r.copy(b.matrixWorld),r.premultiply(h),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),A++}else if(b.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(h),f++}else if(b.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(h),g++}}}return{setup:l,setupView:c,state:n}}function Ku(i){let t=new ov(i),e=[],n=[],s=[];function r(v){d.camera=v,e.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):e.push(v)}function l(v){n.push(v)}function c(){t.setup(e),s.sort((v,u)=>v.priority-u.priority||v.id-u.id)}function o(v){t.setupView(e,v)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function lv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Ku(i),t.set(s,[l])):r>=a.length?(l=new Ku(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`,uv=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],fv=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],Zu=new ge,br=new nt,Uc=new nt;function dv(i,t,e){let n=new Hi,s=new re,r=new re,a=new qt,l=new Ca,c=new Ra,o={},d=e.maxTextureSize,v={[wi]:Ie,[Ie]:wi,[Le]:Le},u=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:cv,fragmentShader:hv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ke;m.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new we(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let h=this.type;this.render=function(x,p,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===Zh&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Vi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=h!==this.type;N&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(D=>D.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,D=x.length;G<D;G++){let U=x[G],O=U.shadow;if(O===void 0){$t("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();s.multiply(X),r.copy(O.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Cs){if(U.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new un(s.x,s.y,{format:Ei,type:Dn,minFilter:je,magFilter:je,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new ai(s.x,s.y,Sn),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Wn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Se,O.map.depthTexture.magFilter=Se}else U.isPointLight?(O.map=new Sr(s.x),O.map.depthTexture=new or(s.x,Pn)):(O.map=new un(s.x,s.y),O.map.depthTexture=new ai(s.x,s.y,Pn)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Wn,this.type===fr?(O.map.depthTexture.compareFunction=W?Mc:_c,O.map.depthTexture.minFilter=je,O.map.depthTexture.magFilter=je):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Se,O.map.depthTexture.magFilter=Se);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,_);let $=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let I=0;I<J;I++){let C=O.getCamera(I);if(U.isPointLight){let P=O.camera,k=O.matrix,j=U.distance||P.far;j!==P.far&&(P.far=j,P.updateProjectionMatrix()),br.setFromMatrixPosition(U.matrixWorld),P.position.copy(br),Uc.copy(P.position),Uc.add(uv[I]),P.up.copy(fv[I]),P.lookAt(Uc),P.updateMatrixWorld(),k.makeTranslation(-br.x,-br.y,-br.z),Zu.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Zu,P.coordinateSystem,P.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,I),i.clear();else{I===0&&(i.setRenderTarget(O.map),i.clear());let P=O.getViewport(I);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),z.viewport(a)}n=O.getFrustum(I),b(p,_,C,U,$,this.type)}O.isPointLightShadow!==!0&&this.type===Cs&&y(O,_),O.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,L)};function y(x,p){let _=t.update(A);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new un(s.x,s.y,{format:Ei,type:Dn}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(p,null,_,u,A,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(p,null,_,f,A,null)}function S(x,p,_,R){let E=null,L=_.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(L!==void 0)E=L;else if(E=_.isPointLight===!0?c:l,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let z=E.uuid,N=p.uuid,G=o[z];G===void 0&&(G={},o[z]=G);let D=G[N];D===void 0&&(D=E.clone(),G[N]=D,p.addEventListener("dispose",M)),E=D}if(E.visible=p.visible,E.wireframe=p.wireframe,R===Cs?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:v[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let z=i.properties.get(E);z.light=_}return E}function b(x,p,_,R,E,L){if(x.visible===!1)return;if(x.layers.test(E)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&L===Cs)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,x.matrixWorld);let G=t.update(x),D=x.material;if(Array.isArray(D)){let U=G.groups;for(let O=0,X=U.length;O<X;O++){let W=U[O],J=D[W.materialIndex];if(J&&J.visible){let $=S(x,J,R,L);x.onBeforeShadow(i,x,p,_,G,$,W),i.renderBufferDirect(_,null,G,$,x,W),x.onAfterShadow(i,x,p,_,G,$,W)}}}else if(D.visible){let U=S(x,D,R,L);x.onBeforeShadow(i,x,p,_,G,U,null),i.renderBufferDirect(_,null,G,U,x,null),x.onAfterShadow(i,x,p,_,G,U,null)}}let N=x.children;for(let G=0,D=N.length;G<D;G++)b(N[G],p,_,R,E,L)}function M(x){x.target.removeEventListener("dispose",M);for(let _ in o){let R=o[_],E=x.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function pv(i,t){function e(){let Y=!1,ft=new qt,xt=null,At=new qt(0,0,0,0);return{setMask:function(It){xt!==It&&!Y&&(i.colorMask(It,It,It,It),xt=It)},setLocked:function(It){Y=It},setClear:function(It,Lt,Kt,mt,ee){ee===!0&&(It*=mt,Lt*=mt,Kt*=mt),ft.set(It,Lt,Kt,mt),At.equals(ft)===!1&&(i.clearColor(It,Lt,Kt,mt),At.copy(ft))},reset:function(){Y=!1,xt=null,At.set(-1,0,0,0)}}}function n(){let Y=!1,ft=!1,xt=null,At=null,It=null;return{setReversed:function(Lt){if(ft!==Lt){let Kt=t.get("EXT_clip_control");Lt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),ft=Lt;let mt=It;It=null,this.setClear(mt)}},getReversed:function(){return ft},setTest:function(Lt){Lt?B(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Lt){xt!==Lt&&!Y&&(i.depthMask(Lt),xt=Lt)},setFunc:function(Lt){if(ft&&(Lt=Eu[Lt]),At!==Lt){switch(Lt){case ua:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case _s:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Lt}},setLocked:function(Lt){Y=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,ft&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){Y=!1,xt=null,At=null,It=null,ft=!1}}}function s(){let Y=!1,ft=null,xt=null,At=null,It=null,Lt=null,Kt=null,mt=null,ee=null;return{setTest:function(Yt){Y||(Yt?B(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Yt){ft!==Yt&&!Y&&(i.stencilMask(Yt),ft=Yt)},setFunc:function(Yt,Pt,Ht){(xt!==Yt||At!==Pt||It!==Ht)&&(i.stencilFunc(Yt,Pt,Ht),xt=Yt,At=Pt,It=Ht)},setOp:function(Yt,Pt,Ht){(Lt!==Yt||Kt!==Pt||mt!==Ht)&&(i.stencilOp(Yt,Pt,Ht),Lt=Yt,Kt=Pt,mt=Ht)},setLocked:function(Yt){Y=Yt},setClear:function(Yt){ee!==Yt&&(i.clearStencil(Yt),ee=Yt)},reset:function(){Y=!1,ft=null,xt=null,At=null,It=null,Lt=null,Kt=null,mt=null,ee=null}}}let r=new e,a=new n,l=new s,c={},o=new WeakMap,d={},v={},u={},f=new WeakMap,m=[],A=null,g=!1,h=null,y=null,S=null,b=null,M=null,x=null,p=null,_=new se(0,0,0),R=0,E=!1,L=null,z=null,N=null,G=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=X>=2);let J=null,$={},I=i.getParameter(i.SCISSOR_BOX),C=i.getParameter(i.VIEWPORT),P=new qt().fromArray(I),k=new qt().fromArray(C);function j(Y,ft,xt,At){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(Y,Lt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<xt;Kt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(ft+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let Q={};Q[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),B(i.DEPTH_TEST),a.setFunc(ys),ct(!1),Mt(jl),B(i.CULL_FACE),ht(Vi);function B(Y){d[Y]!==!0&&(i.enable(Y),d[Y]=!0)}function K(Y){d[Y]!==!1&&(i.disable(Y),d[Y]=!1)}function et(Y,ft){return Y===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ft&&u[i.READ_FRAMEBUFFER]===ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ft),u[i.DRAW_FRAMEBUFFER]=ft,u[i.READ_FRAMEBUFFER]=ft,!0):u[Y]===ft?!1:(i.bindFramebuffer(Y,ft),u[Y]=ft,!0)}function st(Y){return Y===i.FRAMEBUFFER&&(Y=i.DRAW_FRAMEBUFFER),u[Y]||null}function V(Y,ft){let xt=m,At=!1;if(Y){xt=f.get(ft),xt===void 0&&(xt=[],f.set(ft,xt));let It=Y.textures;if(xt.length!==It.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Kt=It.length;Lt<Kt;Lt++)xt[Lt]=i.COLOR_ATTACHMENT0+Lt;xt.length=It.length,At=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,At=!0);At&&i.drawBuffers(xt)}function it(Y){return A!==Y?(i.useProgram(Y),A=Y,!0):!1}let q={[Wi]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};q[eu]=i.MIN,q[nu]=i.MAX;let tt={[Wa]:i.ZERO,[Xa]:i.ONE,[iu]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[Ya]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[ec]:i.ONE_MINUS_SRC_ALPHA,[au]:i.ONE_MINUS_DST_COLOR,[qa]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(Y,ft,xt,At,It,Lt,Kt,mt,ee,Yt){if(Y===Vi){g===!0&&(K(i.BLEND),g=!1);return}if(g===!1&&(B(i.BLEND),g=!0),Y!==Va){if(Y!==h||Yt!==E){if((y!==Wi||M!==Wi)&&(i.blendEquation(i.FUNC_ADD),y=Wi,M=Wi),Yt)switch(Y){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kl:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zl:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",Y);break}S=null,b=null,x=null,p=null,_.set(0,0,0),R=0,h=Y,E=Yt}return}It=It||ft,Lt=Lt||xt,Kt=Kt||At,(ft!==y||It!==M)&&(i.blendEquationSeparate(q[ft],q[It]),y=ft,M=It),(xt!==S||At!==b||Lt!==x||Kt!==p)&&(i.blendFuncSeparate(tt[xt],tt[At],tt[Lt],tt[Kt]),S=xt,b=At,x=Lt,p=Kt),(mt.equals(_)===!1||ee!==R)&&(i.blendColor(mt.r,mt.g,mt.b,ee),_.copy(mt),R=ee),h=Y,E=!1}function gt(Y,ft){Y.side===Le?K(i.CULL_FACE):B(i.CULL_FACE);let xt=Y.side===Ie;ft&&(xt=!xt),ct(xt),Y.blending===Rs&&Y.transparent===!1?ht(Vi):ht(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let At=Y.stencilWrite;l.setTest(At),At&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),bt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(Y){L!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),L=Y)}function Mt(Y){Y!==jh?(B(i.CULL_FACE),Y!==z&&(Y===jl?i.cullFace(i.BACK):Y===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),z=Y}function vt(Y){Y!==N&&(O&&i.lineWidth(Y),N=Y)}function bt(Y,ft,xt){Y?(B(i.POLYGON_OFFSET_FILL),(G!==ft||D!==xt)&&(G=ft,D=xt,a.getReversed()&&(ft=-ft,xt=-xt),i.polygonOffset(ft,xt))):K(i.POLYGON_OFFSET_FILL)}function Nt(Y){Y?B(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Ut(Y){Y===void 0&&(Y=i.TEXTURE0+U-1),J!==Y&&(i.activeTexture(Y),J=Y)}function H(Y,ft,xt){xt===void 0&&(J===null?xt=i.TEXTURE0+U-1:xt=J);let At=$[xt];At===void 0&&(At={type:void 0,texture:void 0},$[xt]=At),(At.type!==Y||At.texture!==ft)&&(J!==xt&&(i.activeTexture(xt),J=xt),i.bindTexture(Y,ft||Q[Y]),At.type=Y,At.texture=ft)}function Et(){let Y=$[J];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function _t(){try{i.texSubImage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function he(){try{i.texSubImage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function F(){try{i.texStorage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function w(){try{i.texStorage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function rt(){try{i.texImage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function yt(){try{i.texImage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function pt(Y){return v[Y]!==void 0?v[Y]:i.getParameter(Y)}function Tt(Y,ft){v[Y]!==ft&&(i.pixelStorei(Y,ft),v[Y]=ft)}function wt(Y){P.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),P.copy(Y))}function ut(Y){k.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),k.copy(Y))}function dt(Y,ft){let xt=o.get(ft);xt===void 0&&(xt=new WeakMap,o.set(ft,xt));let At=xt.get(Y);At===void 0&&(At=i.getUniformBlockIndex(ft,Y.name),i.uniformBlockBinding(ft,At,At),xt.set(Y,At))}function St(Y,ft,xt){let It=o.get(ft).get(Y);c[It]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,xt),c[It]=xt)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},v={},J=null,$={},u={},c={},f=new WeakMap,m=[],A=null,g=!1,h=null,y=null,S=null,b=null,M=null,x=null,p=null,_=new se(0,0,0),R=0,E=!1,L=null,z=null,N=null,G=null,D=null,P.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:B,disable:K,bindFramebuffer:et,getBoundFramebuffer:st,drawBuffers:V,useProgram:it,setBlending:ht,setMaterial:gt,setFlipSided:ct,setCullFace:Mt,setLineWidth:vt,setPolygonOffset:bt,setScissorTest:Nt,activeTexture:Ut,bindTexture:H,unbindTexture:Et,compressedTexImage2D:kt,compressedTexImage3D:Jt,texImage2D:rt,texImage3D:yt,pixelStorei:Tt,getParameter:pt,updateUBOMapping:dt,uniformBlockBinding:St,texStorage2D:F,texStorage3D:w,texSubImage2D:_t,texSubImage3D:he,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Ot,scissor:wt,viewport:ut,reset:Bt}}function mv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new re,d=new WeakMap,v=new Set,u,f=new WeakMap,m=new Set,A=new FinalizationRegistry(F=>m.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(F,w){return g?new OffscreenCanvas(F,w):Zs("canvas")}function y(F,w,rt){let yt=1,pt=Ot(F);if((pt.width>rt||pt.height>rt)&&(yt=rt/Math.max(pt.width,pt.height)),yt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Tt=Math.floor(yt*pt.width),wt=Math.floor(yt*pt.height);u===void 0&&(u=h(Tt,wt));let ut=w?h(Tt,wt):u;return ut.width=Tt,ut.height=wt,ut.getContext("2d").drawImage(F,0,0,Tt,wt),$t("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Tt+"x"+wt+")."),ut}else return"data"in F&&$t("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),F;return F}function S(F){return F.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function b(F){i.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(F,w,rt,yt,pt,Tt=!1){if(F!==null){if(i[F]!==void 0)return i[F];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let wt;yt&&(wt=t.get("EXT_texture_norm16"),wt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=w;if(w===i.RED&&(rt===i.FLOAT&&(ut=i.R32F),rt===i.HALF_FLOAT&&(ut=i.R16F),rt===i.UNSIGNED_BYTE&&(ut=i.R8),rt===i.UNSIGNED_SHORT&&wt&&(ut=wt.R16_EXT),rt===i.SHORT&&wt&&(ut=wt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.R8UI),rt===i.UNSIGNED_SHORT&&(ut=i.R16UI),rt===i.UNSIGNED_INT&&(ut=i.R32UI),rt===i.BYTE&&(ut=i.R8I),rt===i.SHORT&&(ut=i.R16I),rt===i.INT&&(ut=i.R32I)),w===i.RG&&(rt===i.FLOAT&&(ut=i.RG32F),rt===i.HALF_FLOAT&&(ut=i.RG16F),rt===i.UNSIGNED_BYTE&&(ut=i.RG8),rt===i.UNSIGNED_SHORT&&wt&&(ut=wt.RG16_EXT),rt===i.SHORT&&wt&&(ut=wt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RG8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RG16UI),rt===i.UNSIGNED_INT&&(ut=i.RG32UI),rt===i.BYTE&&(ut=i.RG8I),rt===i.SHORT&&(ut=i.RG16I),rt===i.INT&&(ut=i.RG32I)),w===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),rt===i.UNSIGNED_INT&&(ut=i.RGB32UI),rt===i.BYTE&&(ut=i.RGB8I),rt===i.SHORT&&(ut=i.RGB16I),rt===i.INT&&(ut=i.RGB32I)),w===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),rt===i.UNSIGNED_INT&&(ut=i.RGBA32UI),rt===i.BYTE&&(ut=i.RGBA8I),rt===i.SHORT&&(ut=i.RGBA16I),rt===i.INT&&(ut=i.RGBA32I)),w===i.RGB&&(rt===i.UNSIGNED_SHORT&&wt&&(ut=wt.RGB16_EXT),rt===i.SHORT&&wt&&(ut=wt.RGB16_SNORM_EXT),rt===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),rt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),w===i.RGBA){let dt=Tt?js:oe.getTransfer(pt);rt===i.FLOAT&&(ut=i.RGBA32F),rt===i.HALF_FLOAT&&(ut=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(ut=dt===me?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT&&wt&&(ut=wt.RGBA16_EXT),rt===i.SHORT&&wt&&(ut=wt.RGBA16_SNORM_EXT),rt===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function p(F,w){let rt;return F?w===null||w===Pn||w===Xi?rt=i.DEPTH24_STENCIL8:w===Sn?rt=i.DEPTH32F_STENCIL8:w===Is&&(rt=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pn||w===Xi?rt=i.DEPTH_COMPONENT24:w===Sn?rt=i.DEPTH_COMPONENT32F:w===Is&&(rt=i.DEPTH_COMPONENT16),rt}function _(F,w){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==Se&&F.minFilter!==je?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function R(F){let w=new WeakRef(F);n.get(F).__ref=w,m.add(w),A.register(F,w,w)}function E(F){let w=n.get(F).__ref;w!==void 0&&(m.delete(w),A.unregister(w))}function L(F){N(F.target)}function z(F){G(F.target)}function N(F){F.removeEventListener("dispose",L),E(F),U(F),F.isVideoTexture&&d.delete(F),F.isHTMLTexture&&v.delete(F)}function G(F){F.removeEventListener("dispose",z),E(F),X(F)}function D(){for(let F of m){let w=F.deref();w!==void 0&&(w.isRenderTarget===!0?G(w):N(w))}m.clear(),v.clear()}function U(F){let w=n.get(F);if(w.__webglInit===void 0)return;let rt=F.source,yt=f.get(rt);if(yt){let pt=yt[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&O(F),Object.keys(yt).length===0&&f.delete(rt)}n.remove(F)}function O(F){let w=n.get(F);i.deleteTexture(w.__webglTexture);let rt=F.source,yt=f.get(rt);delete yt[w.__cacheKey],a.memory.textures--}function X(F){let w=n.get(F);w.__depthDisposeCallback&&w.__depthDisposeCallback();let rt=F.depthTexture;if(rt&&rt.renderTarget===F&&N(rt),F.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(w.__webglFramebuffer[pt]))for(let Tt=0;Tt<w.__webglFramebuffer[pt].length;Tt++)i.deleteFramebuffer(w.__webglFramebuffer[pt][Tt]);else i.deleteFramebuffer(w.__webglFramebuffer[pt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[pt])}else{if(Array.isArray(w.__webglFramebuffer))for(let pt=0;pt<w.__webglFramebuffer.length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[pt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pt=0;pt<w.__webglColorRenderbuffer.length;pt++)w.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[pt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let yt=F.textures;for(let pt=0,Tt=yt.length;pt<Tt;pt++){let wt=n.get(yt[pt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(yt[pt])}n.remove(F)}let W=0;function J(){W=0}function $(){return W}function I(F){W=F}function C(){let F=W;return F>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,F}function P(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.mipmapsAutoUpdate),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function k(F,w){let rt=n.get(F);if(F.isVideoTexture&&he(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&rt.__version!==F.version){let yt=F.image;if(yt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(rt,F,w);return}}else F.isExternalTexture&&(rt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+w)}function j(F,w){let rt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&rt.__version!==F.version){ht(rt,F,w);return}else F.isExternalTexture&&(rt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+w)}function Q(F,w){let rt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&rt.__version!==F.version){ht(rt,F,w);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+w)}function B(F,w){let rt=n.get(F);if(F.version>0&&rt.__version!==F.version){gt(rt,F,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+w)}let K={[va]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},et={[Se]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[uc]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[pu]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},st={[xu]:i.NEVER,[bc]:i.ALWAYS,[yu]:i.LESS,[_c]:i.LEQUAL,[_u]:i.EQUAL,[Mc]:i.GEQUAL,[Mu]:i.GREATER,[bu]:i.NOTEQUAL};function V(F,w){let rt=w.magFilter,yt=w.minFilter;if(w.type===Sn&&w.format!==Wn&&w.format!==qn&&t.has("OES_texture_float_linear")===!1&&((rt!==Se||yt!==Se&&yt!==Qa)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),rt=Se,yt=yt!==Se&&yt!==je&&w.mipmaps.length>0?Qa:Se),i.texParameteri(F,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,K[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,et[rt]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,et[yt]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,st[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Se||w.minFilter!==uc&&w.minFilter!==li||w.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function it(F,w){let rt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",L),R(w));let yt=w.source,pt=f.get(yt);pt===void 0&&(pt={},f.set(yt,pt));let Tt=P(w);if(Tt!==F.__cacheKey){pt[Tt]===void 0&&(pt[Tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,rt=!0),pt[Tt].usedTimes++;let wt=pt[F.__cacheKey];wt!==void 0&&(pt[F.__cacheKey].usedTimes--,wt.usedTimes===0&&O(w)),F.__cacheKey=Tt,F.__webglTexture=pt[Tt].texture}return rt}function q(F,w,rt){return Math.floor(Math.floor(F/rt)/w)}function tt(F,w,rt,yt){let Tt=F.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,rt,yt,w.data);else{Tt.sort((Bt,Y)=>Bt.start-Y.start);let wt=0;for(let Bt=1;Bt<Tt.length;Bt++){let Y=Tt[wt],ft=Tt[Bt],xt=Y.start+Y.count,At=q(ft.start,w.width,4),It=q(Y.start,w.width,4);ft.start<=xt+1&&At===It&&q(ft.start+ft.count-1,w.width,4)===At?Y.count=Math.max(Y.count,ft.start+ft.count-Y.start):(++wt,Tt[wt]=ft)}Tt.length=wt+1;let ut=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Bt=0,Y=Tt.length;Bt<Y;Bt++){let ft=Tt[Bt],xt=Math.floor(ft.start/4),At=Math.ceil(ft.count/4),It=xt%w.width,Lt=Math.floor(xt/w.width),Kt=At,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,Kt,mt,rt,yt,w.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function ht(F,w,rt){let yt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(yt=i.TEXTURE_3D);let pt=it(F,w),Tt=w.source;e.bindTexture(yt,F.__webglTexture,i.TEXTURE0+rt);let wt=n.get(Tt);if(Tt.version!==wt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+rt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let mt=oe.getPrimaries(oe.workingColorSpace),ee=w.colorSpace===Bn?null:oe.getPrimaries(w.colorSpace),Yt=w.colorSpace===Bn||mt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let dt=y(w.image,!1,s.maxTextureSize);dt=Xt(w,dt);let St=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),Y=x(w.internalFormat,St,Bt,w.normalized,w.colorSpace,w.isVideoTexture);V(yt,w);let ft,xt=w.mipmaps,At=w.isVideoTexture!==!0,It=wt.__version===void 0||pt===!0,Lt=Tt.dataReady,Kt=_(w,dt);if(w.isDepthTexture)Y=p(w.format===qn,w.type),It&&(At?e.texStorage2D(i.TEXTURE_2D,1,Y,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Y,dt.width,dt.height,0,St,Bt,null));else if(w.isDataTexture)if(xt.length>0){At&&It&&e.texStorage2D(i.TEXTURE_2D,Kt,Y,xt[0].width,xt[0].height);for(let mt=0,ee=xt.length;mt<ee;mt++)ft=xt[mt],At?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,ft.width,ft.height,St,Bt,ft.data):e.texImage2D(i.TEXTURE_2D,mt,Y,ft.width,ft.height,0,St,Bt,ft.data);w.generateMipmaps=!1}else At?(It&&e.texStorage2D(i.TEXTURE_2D,Kt,Y,dt.width,dt.height),Lt&&tt(w,dt,St,Bt)):e.texImage2D(i.TEXTURE_2D,0,Y,dt.width,dt.height,0,St,Bt,dt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){At&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Y,xt[0].width,xt[0].height,dt.depth);for(let mt=0,ee=xt.length;mt<ee;mt++)if(ft=xt[mt],w.format!==Fn)if(St!==null)if(At){if(Lt)if(w.layerUpdates.size>0){let Yt=Ic(ft.width,ft.height,w.format,w.type);for(let Pt of w.layerUpdates){let Ht=ft.data.subarray(Pt*Yt/ft.data.BYTES_PER_ELEMENT,(Pt+1)*Yt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Pt,ft.width,ft.height,1,St,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,ft.width,ft.height,dt.depth,St,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,Y,ft.width,ft.height,dt.depth,0,ft.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,ft.width,ft.height,dt.depth,St,Bt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,Y,ft.width,ft.height,dt.depth,0,St,Bt,ft.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{At&&It&&e.texStorage2D(i.TEXTURE_2D,Kt,Y,xt[0].width,xt[0].height);for(let mt=0,ee=xt.length;mt<ee;mt++)ft=xt[mt],w.format!==Fn?St!==null?At?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,ft.width,ft.height,St,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,Y,ft.width,ft.height,0,ft.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,ft.width,ft.height,St,Bt,ft.data):e.texImage2D(i.TEXTURE_2D,mt,Y,ft.width,ft.height,0,St,Bt,ft.data)}else if(w.isDataArrayTexture)if(At){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Y,dt.width,dt.height,dt.depth),Lt)if(w.layerUpdates.size>0){let mt=Ic(dt.width,dt.height,w.format,w.type);for(let ee of w.layerUpdates){let Yt=dt.data.subarray(ee*mt/dt.data.BYTES_PER_ELEMENT,(ee+1)*mt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,dt.width,dt.height,1,St,Bt,Yt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,St,Bt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,dt.width,dt.height,dt.depth,0,St,Bt,dt.data);else if(w.isData3DTexture)At?(It&&e.texStorage3D(i.TEXTURE_3D,Kt,Y,dt.width,dt.height,dt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,St,Bt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Y,dt.width,dt.height,dt.depth,0,St,Bt,dt.data);else if(w.isFramebufferTexture){if(It)if(At)e.texStorage2D(i.TEXTURE_2D,Kt,Y,dt.width,dt.height);else{let mt=dt.width,ee=dt.height;for(let Yt=0;Yt<Kt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,Y,mt,ee,0,St,Bt,null),mt>>=1,ee>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==mt){mt.appendChild(dt),v.add(w),mt.onpaint=Ht=>{let ce=Ht.changedElements;for(let Ze of v)ce.includes(Ze.image)&&(Ze.needsUpdate=!0)},mt.requestPaint();return}let ee;try{ee=mt.getElementImageDefaultSize(dt)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;mt.requestPaint();return}let Yt=Math.ceil(ee.width),Pt=Math.ceil(ee.height);if(Yt===0||Pt===0)return;(It||F.__width!==Yt||F.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Yt,F.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:Yt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(At&&It){let mt=Ot(xt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,Y,mt.width,mt.height)}for(let mt=0,ee=xt.length;mt<ee;mt++)ft=xt[mt],At?Lt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,St,Bt,ft):e.texImage2D(i.TEXTURE_2D,mt,Y,St,Bt,ft);w.generateMipmaps=!1}else if(At){if(It){let mt=Ot(dt);e.texStorage2D(i.TEXTURE_2D,Kt,Y,mt.width,mt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Bt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Y,St,Bt,dt);S(w)&&w.mipmapsAutoUpdate===!0&&b(yt),wt.__version=Tt.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function gt(F,w,rt){if(w.image.length!==6)return;let yt=it(F,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+rt);let Tt=n.get(pt);if(pt.version!==Tt.__version||yt===!0){e.activeTexture(i.TEXTURE0+rt);let wt=oe.getPrimaries(oe.workingColorSpace),ut=w.colorSpace===Bn?null:oe.getPrimaries(w.colorSpace),dt=w.colorSpace===Bn||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let St=w.isCompressedTexture||w.image[0].isCompressedTexture,Bt=w.image[0]&&w.image[0].isDataTexture,Y=[];for(let Pt=0;Pt<6;Pt++)!St&&!Bt?Y[Pt]=y(w.image[Pt],!0,s.maxCubemapSize):Y[Pt]=Bt?w.image[Pt].image:w.image[Pt],Y[Pt]=Xt(w,Y[Pt]);let ft=Y[0],xt=r.convert(w.format,w.colorSpace),At=r.convert(w.type),It=x(w.internalFormat,xt,At,w.normalized,w.colorSpace),Lt=w.isVideoTexture!==!0,Kt=Tt.__version===void 0||yt===!0,mt=pt.dataReady,ee=_(w,ft);V(i.TEXTURE_CUBE_MAP,w);let Yt;if(w.isDepthTexture){if(It=p(w.format===qn,w.type),Kt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,ft.width,ft.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,ft.width,ft.height,0,xt,At,null)}else if(St){Lt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,It,ft.width,ft.height);for(let Pt=0;Pt<6;Pt++){Yt=Y[Pt].mipmaps;for(let Ht=0;Ht<Yt.length;Ht++){let ce=Yt[Ht];w.format!==Fn?xt!==null?Lt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht,0,0,ce.width,ce.height,xt,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht,It,ce.width,ce.height,0,ce.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht,0,0,ce.width,ce.height,xt,At,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht,It,ce.width,ce.height,0,xt,At,ce.data)}}}else{if(Yt=w.mipmaps,Lt&&Kt){Yt.length>0&&ee++;let Pt=Ot(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,It,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Bt){Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Y[Pt].width,Y[Pt].height,xt,At,Y[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,Y[Pt].width,Y[Pt].height,0,xt,At,Y[Pt].data);for(let Ht=0;Ht<Yt.length;Ht++){let Ze=Yt[Ht].image[Pt].image;Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht+1,0,0,Ze.width,Ze.height,xt,At,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht+1,It,Ze.width,Ze.height,0,xt,At,Ze.data)}}else{Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,xt,At,Y[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,xt,At,Y[Pt]);for(let Ht=0;Ht<Yt.length;Ht++){let ce=Yt[Ht];Lt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht+1,0,0,xt,At,ce.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ht+1,It,xt,At,ce.image[Pt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Tt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function ct(F,w,rt,yt,pt,Tt){let wt=r.convert(rt.format,rt.colorSpace),ut=r.convert(rt.type),dt=x(rt.internalFormat,wt,ut,rt.normalized,rt.colorSpace),St=n.get(w),Bt=n.get(rt);if(Bt.__renderTarget=w,!St.__hasExternalTextures){let Y=Math.max(1,w.width>>Tt),ft=Math.max(1,w.height>>Tt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Tt,dt,Y,ft,w.depth,0,wt,ut,null):e.texImage2D(pt,Tt,dt,Y,ft,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),_t(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,pt,Bt.__webglTexture,0,Jt(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,pt,Bt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(F,w,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){let yt=w.depthTexture,pt=yt&&yt.isDepthTexture?yt.type:null,Tt=p(w.stencilBuffer,pt),wt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(w),Tt,w.width,w.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(w),Tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,F)}else{let yt=w.textures;for(let pt=0;pt<yt.length;pt++){let Tt=yt[pt],wt=r.convert(Tt.format,Tt.colorSpace),ut=r.convert(Tt.type),dt=x(Tt.internalFormat,wt,ut,Tt.normalized,Tt.colorSpace);_t(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(w),dt,w.width,w.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(w),dt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,dt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(F,w,rt){let yt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(w.depthTexture);pt.__renderTarget=w;let Tt=yt?w.depthTexture.image[0]:w.depthTexture.image;(!pt.__webglTexture||Tt.width!==w.width||Tt.height!==w.height)&&(Tt.width=w.width,Tt.height=w.height,w.depthTexture.needsUpdate=!0),yt?B(w.depthTexture,0):k(w.depthTexture,0);let wt=pt.__webglTexture,ut=Jt(w),dt=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+rt:i.TEXTURE_2D,St=w.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Wn)_t(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,dt,wt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,St,dt,wt,0);else if(w.depthTexture.format===qn)_t(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,dt,wt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,St,dt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(F){let w=n.get(F),rt=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let yt=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),yt){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,yt.removeEventListener("dispose",pt)};yt.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=yt}if(F.depthTexture&&!w.__autoAllocateDepthBuffer)if(rt)for(let yt=0;yt<6;yt++)vt(w.__webglFramebuffer[yt],F,yt);else F.texture.mipmaps.length>0?vt(w.__webglFramebuffer[0],F,0):vt(w.__webglFramebuffer,F,0);else if(rt){w.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[yt]),w.__webglDepthbuffer[yt]===void 0)w.__webglDepthbuffer[yt]=i.createRenderbuffer(),Mt(w.__webglDepthbuffer[yt],F,!1);else{let pt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Tt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Mt(w.__webglDepthbuffer,F,!1);else{let pt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(F,w,rt){let yt=n.get(F);w!==void 0&&ct(yt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&bt(F)}function Ut(F){let w=F.texture,rt=n.get(F),yt=n.get(w);F.addEventListener("dispose",z),R(F);let pt=F.textures,Tt=F.isWebGLCubeRenderTarget===!0,wt=pt.length>1;if(wt||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=w.version,a.memory.textures++),Tt){rt.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps.length>0){rt.__webglFramebuffer[ut]=[];for(let dt=0;dt<w.mipmaps.length;dt++)rt.__webglFramebuffer[ut][dt]=i.createFramebuffer()}else rt.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(w.mipmaps.length>0){rt.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)rt.__webglFramebuffer[ut]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,dt=pt.length;ut<dt;ut++){let St=n.get(pt[ut]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&_t(F)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let ut=0;ut<pt.length;ut++){let dt=pt[ut];rt.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[ut]);let St=r.convert(dt.format,dt.colorSpace),Bt=r.convert(dt.type),Y=x(dt.internalFormat,St,Bt,dt.normalized,dt.colorSpace,F.isXRRenderTarget===!0),ft=Jt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Y,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(rt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),V(i.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)ct(rt.__webglFramebuffer[ut][dt],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,dt);else ct(rt.__webglFramebuffer[ut],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);S(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ut=0,dt=pt.length;ut<dt;ut++){let St=pt[ut],Bt=n.get(St),Y=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Y=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,Bt.__webglTexture),V(Y,St),ct(rt.__webglFramebuffer,F,St,i.COLOR_ATTACHMENT0+ut,Y,0),S(St)&&b(Y)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ut=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,yt.__webglTexture),V(ut,w),w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)ct(rt.__webglFramebuffer[dt],F,w,i.COLOR_ATTACHMENT0,ut,dt);else ct(rt.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,ut,0);S(w)?b(ut):w.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&bt(F)}function H(F){let w=F.textures;for(let rt=0,yt=w.length;rt<yt;rt++){let pt=w[rt];if(S(pt)&&pt.mipmapsAutoUpdate===!0){let Tt=M(F),wt=n.get(pt).__webglTexture;e.bindTexture(Tt,wt),b(Tt),e.unbindTexture()}}}let Et=[];function kt(F){if(F.samples>0){if(_t(F)===!1){let w=F.textures,rt=F.width,yt=F.height,pt=i.COLOR_BUFFER_BIT,Tt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(F),ut=w.length>1;if(ut)for(let St=0;St<w.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<w.length;St++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Bt=n.get(w[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,rt,yt,0,0,rt,yt,pt,i.NEAREST),c===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+St),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Et.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let St=0;St<w.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Bt=n.get(w[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Jt(F){return Math.min(s.maxSamples,F.samples)}function _t(F){let w=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function he(F){let w=a.render.frame;d.get(F)!==w&&(d.set(F,w),F.update())}function Xt(F,w){let rt=F.colorSpace,yt=F.format,pt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||rt!==Js&&rt!==Bn&&(oe.getTransfer(rt)===me?(yt!==Fn||pt!==pn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",rt)),w}function Ot(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(o.width=F.naturalWidth||F.width,o.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(o.width=F.displayWidth,o.height=F.displayHeight):(o.width=F.width,o.height=F.height),o}this.allocateTextureUnit=C,this.resetTextureUnits=J,this.getTextureUnits=$,this.setTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=j,this.setTexture3D=Q,this.setTextureCube=B,this.rebindTextures=Nt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=_t,this.dispose=D}function gv(i,t){function e(n,s=Bn){let r,a=oe.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return i.BYTE;if(n===dc)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===vc)return i.RGB;if(n===Fn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===mr||n===gr||n===vr||n===xr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===yr||n===ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yr)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===yo||n===_o||n===Mo||n===bo||n===Ao||n===So||n===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Eo||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Io||n===_r||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:vv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends Xn{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,d=null,v=null,u=null,f=null,m=null,A=typeof XRWebGLBinding<"u",g=new Xc,h={},y=e.getContextAttributes(),S=null,b=null,M=[],x=[],p=new re,_=null,R=null,E=new Je;E.viewport=new qt;let L=new Je;L.viewport=new qt;let z=[E,L],N=new Ha,G=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let k=M[P];return k===void 0&&(k=new As,M[P]=k),k.getTargetRaySpace()},this.getControllerGrip=function(P){let k=M[P];return k===void 0&&(k=new As,M[P]=k),k.getGripSpace()},this.getHand=function(P){let k=M[P];return k===void 0&&(k=new As,M[P]=k),k.getHandSpace()};function U(P){let k=x.indexOf(P.inputSource);if(k===-1)return;let j=M[k];j!==void 0&&(j.update(P.inputSource,P.frame,o||a),j.dispatchEvent({type:P.type,data:P.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let P=0;P<M.length;P++){let k=x[P];k!==null&&(x[P]=null,M[P].disconnect(k))}G=null,D=null,g.reset();for(let P in h)delete h[P];if(t.setRenderTarget(S),f=null,u=null,v=null,s=null,b=null,C.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(p.width,p.height,!1),R!==null){let P=R.camera;P.fov=R.fov,P.zoom=R.zoom,P.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){l=P,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(P){o=P},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return v===null&&A&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(p),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,Q=null,B=null;y.depth&&(B=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=y.stencil?qn:Wn,Q=y.stencil?Xi:Pn);let K={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:r};v=this.getBinding(),u=v.createProjectionLayer(K),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new un(u.textureWidth,u.textureHeight,{format:Fn,type:pn,depthTexture:new ai(u.textureWidth,u.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new un(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),C.setContext(s),C.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(P){for(let k=0;k<P.removed.length;k++){let j=P.removed[k],Q=x.indexOf(j);Q>=0&&(x[Q]=null,M[Q].disconnect(j))}for(let k=0;k<P.added.length;k++){let j=P.added[k],Q=x.indexOf(j);if(Q===-1){for(let K=0;K<M.length;K++)if(K>=x.length){x.push(j),Q=K;break}else if(x[K]===null){x[K]=j,Q=K;break}if(Q===-1)break}let B=M[Q];B&&B.connect(j)}}function W(P,k){k===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(k.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let k=P.near,j=P.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(j=g.depthFar)),N.near=L.near=E.near=k,N.far=L.far=E.far=j,(G!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,D=N.far),N.layers.mask=P.layers.mask|6,E.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Q=P.parent,B=N.cameras;W(N,Q);for(let K=0;K<B.length;K++)W(B[K],Q);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&P.isPerspectiveCamera&&(R={camera:P,fov:P.fov,zoom:P.zoom}),J(P,N,Q)};function J(P,k,j){j===null?P.matrix.copy(k.matrixWorld):(P.matrix.copy(j.matrixWorld),P.matrix.invert(),P.matrix.multiply(k.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(k.projectionMatrix),P.projectionMatrixInverse.copy(k.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=_a*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(P){c=P,u!==null&&(u.fixedFoveation=P),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=P)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(P){return h[P]};let $=null;function I(P,k){if(d=k.getViewerPose(o||a),m=k,d!==null){let j=d.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Q=!1;j.length!==N.cameras.length&&(N.cameras.length=0,Q=!0);for(let st=0;st<j.length;st++){let V=j[st],it=null;if(f!==null)it=f.getViewport(V);else{let tt=v.getViewSubImage(u,V);it=tt.viewport,st===0&&(t.setRenderTargetTextures(b,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(b))}let q=z[st];q===void 0&&(q=new Je,q.layers.enable(st),q.viewport=new qt,z[st]=q),q.matrix.fromArray(V.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(V.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(it.x,it.y,it.width,it.height),st===0&&(N.matrix.copy(q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Q===!0&&N.cameras.push(q)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){v=n.getBinding();let st=v.getDepthInformation(j[0]);st&&st.isValid&&st.texture&&g.init(st,s.renderState)}if(B&&B.includes("camera-access")&&A){t.state.unbindTexture(),v=n.getBinding();for(let st=0;st<j.length;st++){let V=j[st].camera;if(V){let it=h[V];it||(it=new lr,h[V]=it);let q=v.getCameraImage(V);it.sourceTexture=q}}}}for(let j=0;j<M.length;j++){let Q=x[j],B=M[j];Q!==null&&B!==void 0&&B.update(Q,k,o||a)}$&&$(P,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),m=null}let C=new $u;C.setAnimationLoop(I),this.setAnimationLoop=function(P){$=P},this.dispose=function(){}}},yv=new ge,hf=new te;hf.set(-1,0,0,0,1,0,0,0,1);function _v(i,t){function e(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,Ec(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,y,S,b){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(g,h):h.isMeshLambertMaterial?(r(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(g,h),v(g,h)):h.isMeshPhongMaterial?(r(g,h),d(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(g,h),u(g,h),h.isMeshPhysicalMaterial&&f(g,h,b)):h.isMeshMatcapMaterial?(r(g,h),m(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),A(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&l(g,h)):h.isPointsMaterial?c(g,h,y,S):h.isSpriteMaterial?o(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,e(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,e(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Ie&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,e(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Ie&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,e(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,e(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let y=t.get(h),S=y.envMap,b=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hf),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,e(h.map,g.mapTransform))}function l(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function c(g,h,y,S){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*y,g.scale.value=S*.5,h.map&&(g.map.value=h.map,e(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,e(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function v(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function f(g,h,y){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ie&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,h){h.matcap&&(g.matcap.value=h.matcap)}function A(g,h){let y=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mv(i,t,e,n){let s={},r={};function a(y,S){let b=S.program;n.uniformBlockBinding(y,b,s[y.id])}function l(y,S){let b=s[y.id];b===void 0&&(m(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",g));let M=S.program;n.updateUBOMapping(y,M);let x=t.render.frame;r[y.id]!==x&&(o(y),r[y.id]=x)}function c(y){let S=i.createBuffer(),b=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function o(y){let S=s[y.id],b=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let x=0,p=b.length;x<p;x++){let _=b[x];if(Array.isArray(_))for(let R=0,E=_.length;R<E;R++)d(_[R],x,R,M);else d(_,x,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,S,b,M){if(u(y,S,b,M)===!0){let x=y.__offset,p=y.value;if(Array.isArray(p)){let _=0;for(let R=0;R<p.length;R++){let E=p[R],L=A(E,!0);v(E,y.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else v(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function v(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function u(y,S,b,M){let x=y.value,p=S+"_"+b;if(Array.isArray(x)){M[p]===void 0&&(M[p]=[]);let _=M[p],R=!1;for(let E=0;E<x.length;E++)f(x[E],_,E)===!0&&(R=!0);return R}return f(x,M,p)}function f(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{let M=S[b];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function m(y){let S=y.uniforms,b=0,M=16;for(let p=0,_=S.length;p<_;p++){let R=Array.isArray(S[p])?S[p]:[S[p]];for(let E=0,L=R.length;E<L;E++){let z=R[E],N=Array.isArray(z.value)?z.value:[z.value],G=Array.isArray(S[p])||Array.isArray(z.value),D=b;for(let O=0,X=N.length;O<X;O++){let W=N[O],J=A(W,G),$=b%M,I=$%J.boundary,C=$+I;b+=I,C!==0&&M-C<J.storage&&(b+=M-C),O===0&&(D=b),b+=J.storage}let U=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new U((b-D)/Float32Array.BYTES_PER_ELEMENT),z.__offset=D}}let x=b%M;return x>0&&(b+=M-x),y.__size=b,y.__cache={},this}function A(y,S){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:h}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Av(){return Qn===null&&(Qn=new ws(bv,16,16,Ei,Dn),Qn.name="DFG_LUT",Qn.minFilter=je,Qn.magFilter=je,Qn.wrapS=Gn,Qn.wrapT=Gn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Oo=class{constructor(t={}){let{canvas:e=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:u=!1,outputBufferType:f=pn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let A=f,g=new Set([to,$a,Za]),h=new Set([pn,Pn,Is,Xi,ja,Ka]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,x=null,p=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,z=null,N=null,G=null,D=null;this._outputColorSpace=Qe;let U=0,O=0,X=null,W=-1,J=null,$=new qt,I=new qt,C=null,P=new se(0),k=0,j=e.width,Q=e.height,B=1,K=null,et=null,st=new qt(0,0,j,Q),V=new qt(0,0,j,Q),it=!1,q=new Hi,tt=new Ta,ht=!1,gt=!1,ct=new ge,Mt=new nt,vt=new qt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Ut(){return X===null?B:1}let H=n;function Et(T,Z){return e.getContext(T,Z)}let kt,Jt,_t,he,Xt,Ot,F,w,rt,yt,pt,Tt,wt,ut,dt,St,Bt,Y,ft,xt,At,It,Lt;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:d,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){let Z="webgl2";if(H=Et(Z,T),H===null)throw Et(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Zt("WebGLRenderer: "+T.message),T}function Kt(){kt=new Fg(H),kt.init(),At=new gv(H,kt),Jt=new Ag(H,kt,t,At),_t=new pv(H,kt),Jt.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),N=H.createFramebuffer(),G=H.createFramebuffer(),D=H.createFramebuffer(),he=new Ug(H),Xt=new tv,Ot=new mv(H,kt,_t,Xt,Jt,At,he),F=new Dg(E),w=new N0(H),It=new Mg(H,w),rt=new Bg(H,w,he,It),yt=new zg(H,rt,w,It,he),Y=new Og(H,Jt,Ot),dt=new Sg(Xt),pt=new $1(E,F,kt,Jt,It,dt),Tt=new _v(E,Xt),wt=new nv,ut=new lv(kt),Bt=new _g(E,F,_t,yt,m,c),St=new dv(E,yt,Jt),Lt=new Mv(H,he,Jt,_t),ft=new bg(H,kt,he),xt=new Ng(H,kt,he),he.programs=pt.programs,E.capabilities=Jt,E.extensions=kt,E.properties=Xt,E.renderLists=wt,E.shadowMap=St,E.state=_t,E.info=he}A!==pn&&(R=new Hg(A,e.width,e.height,l,s,r));let mt=new Yc(E,H);this.xr=mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T===void 0||T===B||(B=T,this.setSize(j,Q,!1))},this.getSize=function(T){return T.set(j,Q)},this.setSize=function(T,Z,lt=!0){if(mt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,Q=Z,e.width=Math.floor(T*B),e.height=Math.floor(Z*B),lt===!0&&(e.style.width=T+"px",e.style.height=Z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,Z)},this.getDrawingBufferSize=function(T){return T.set(j*B,Q*B).floor()},this.setDrawingBufferSize=function(T,Z,lt){j=T,Q=Z,B=lt,e.width=Math.floor(T*lt),e.height=Math.floor(Z*lt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,Z)},this.setEffects=function(T){if(A===pn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let Z=0;Z<T.length;Z++)if(T[Z].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(st)},this.setViewport=function(T,Z,lt,at){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,Z,lt,at),_t.viewport($.copy(st).multiplyScalar(Ut()).round())},this.getScissor=function(T){return T.copy(V)},this.setScissor=function(T,Z,lt,at){T.isVector4?V.set(T.x,T.y,T.z,T.w):V.set(T,Z,lt,at),_t.scissor(I.copy(V).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(T){_t.setScissorTest(it=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(T=!0,Z=!0,lt=!0){let at=0;if(T){let ot=!1;if(X!==null){let Ct=X.texture.format;ot=g.has(Ct)}if(ot){let Ct=X.texture.type,zt=h.has(Ct),Rt=Bt.getClearColor(),Dt=Bt.getClearAlpha(),Qt=Rt.r,jt=Rt.g,ne=Rt.b;zt?(y[0]=Qt,y[1]=jt,y[2]=ne,y[3]=Dt,H.clearBufferuiv(H.COLOR,0,y)):(S[0]=Qt,S[1]=jt,S[2]=ne,S[3]=Dt,H.clearBufferiv(H.COLOR,0,S))}else at|=H.COLOR_BUFFER_BIT}Z&&(at|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(at|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&H.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),R!==null&&R.dispose(),Bt.dispose(),wt.dispose(),ut.dispose(),Ot.dispose(),Xt.dispose(),F.dispose(),yt.dispose(),rt.dispose(),It.dispose(),Lt.dispose(),pt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ts),mt.removeEventListener("sessionend",es),De.stop()};function ee(T){T.preventDefault(),wc("WebGLRenderer: Context Lost."),L=!0}function Yt(){wc("WebGLRenderer: Context Restored."),L=!1;let T=he.autoReset,Z=St.enabled,lt=St.autoUpdate,at=St.needsUpdate,ot=St.type;Kt(),he.autoReset=T,St.enabled=Z,St.autoUpdate=lt,St.needsUpdate=at,St.type=ot}function Pt(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ht(T){let Z=T.target;Z.removeEventListener("dispose",Ht),ce(Z)}function ce(T){Ze(T),Xt.remove(T)}function Ze(T){let Z=Xt.get(T).programs;Z!==void 0&&(Z.forEach(function(lt){pt.releaseProgram(lt)}),(T.isShaderMaterial||T.isNodeMaterial)&&pt.releaseShaderCache(T))}this.renderBufferDirect=function(T,Z,lt,at,ot,Ct){Z===null&&(Z=bt);let zt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Rt=Vs(T,Z,lt,at,ot);_t.setMaterial(at,zt);let Dt=lt.index,Qt=1;if(at.wireframe===!0){if(Dt=rt.getWireframeAttribute(lt),Dt===void 0)return;Qt=2}let jt=lt.drawRange,ne=lt.attributes.position,Gt=jt.start*Qt,ie=(jt.start+jt.count)*Qt;Ct!==null&&(Gt=Math.max(Gt,Ct.start*Qt),ie=Math.min(ie,(Ct.start+Ct.count)*Qt)),Dt!==null?(Gt=Math.max(Gt,0),ie=Math.min(ie,Dt.count)):ne!=null&&(Gt=Math.max(Gt,0),ie=Math.min(ie,ne.count));let Ae=ie-Gt;if(Ae<0||Ae===1/0)return;It.setup(ot,at,Rt,lt,Dt);let pe,ve=ft;if(Dt!==null&&(pe=w.get(Dt),ve=xt,ve.setIndex(pe)),ot.isMesh)at.wireframe===!0?(_t.setLineWidth(at.wireframeLinewidth*Ut()),ve.setMode(H.LINES)):ve.setMode(H.TRIANGLES);else if(ot.isLine){let He=at.linewidth;He===void 0&&(He=1),_t.setLineWidth(He*Ut()),ot.isLineSegments?ve.setMode(H.LINES):ot.isLineLoop?ve.setMode(H.LINE_LOOP):ve.setMode(H.LINE_STRIP)}else ot.isPoints?ve.setMode(H.POINTS):ot.isSprite&&ve.setMode(H.TRIANGLES);if(ot.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))ve.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let He=ot._multiDrawStarts,Vt=ot._multiDrawCounts,qe=ot._multiDrawCount,de=Dt?w.get(Dt).bytesPerElement:1,Di=Xt.get(at).currentProgram.getUniforms();for(let Ge=0;Ge<qe;Ge++)Di.setValue(H,"_gl_DrawID",Ge),ve.render(He[Ge]/de,Vt[Ge])}else if(ot.isInstancedMesh)ve.renderInstances(Gt,Ae,ot.count);else if(lt.isInstancedBufferGeometry){let He=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Vt=Math.min(lt.instanceCount,He);ve.renderInstances(Gt,Ae,Vt)}else ve.render(Gt,Ae)};function fe(T,Z,lt,at){z!==null&&T.isNodeMaterial&&z.setObject(at,T),ht===!0&&dt.setState(T,lt,!1),T.transparent===!0&&T.side===Le&&T.forceSinglePass===!1?(T.side=Ie,T.needsUpdate=!0,Pi(T,Z,at),T.side=wi,T.needsUpdate=!0,Pi(T,Z,at),T.side=Le):Pi(T,Z,at)}this.compile=function(T,Z,lt=null){lt===null&&(lt=T),z!==null&&z.renderStart(T,Z,lt),x=ut.get(lt),x.init(Z),_.push(x),lt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Z.layers)&&(x.pushLight(ot),ot.castShadow&&x.pushShadow(ot))}),T!==lt&&T.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Z.layers)&&(x.pushLight(ot),ot.castShadow&&x.pushShadow(ot))}),x.setupLights(),z!==null&&z.updateLights(x.state.lightsArray),gt=this.localClippingEnabled,ht=dt.init(this.clippingPlanes,gt),ht===!0&&dt.setGlobalState(this.clippingPlanes,Z),z!==null&&St.render(x.state.shadowsArray,lt,Z);let at=new Set;return T.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ct=ot.material;if(Ct)if(Array.isArray(Ct))for(let zt=0;zt<Ct.length;zt++){let Rt=Ct[zt];fe(Rt,lt,Z,ot),at.add(Rt)}else fe(Ct,lt,Z,ot),at.add(Ct)}),x=_.pop(),z!==null&&z.renderEnd(),at},this.compileAsync=function(T,Z,lt=null){let at=this.compile(T,Z,lt);return new Promise(ot=>{function Ct(){if(at.forEach(function(zt){let Dt=Xt.get(zt).currentProgram;(Dt===void 0||Dt.isReady())&&at.delete(zt)}),at.size===0){ot(T);return}setTimeout(Ct,10)}kt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ii=null;function $i(T){Ii&&Ii(T)}function ts(){De.stop()}function es(){De.start()}let De=new $u;De.setAnimationLoop($i),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(T){Ii=T,mt.setAnimationLoop(T),T===null?De.stop():De.start()},mt.addEventListener("sessionstart",ts),mt.addEventListener("sessionend",es),this.render=function(T,Z){if(Z!==void 0&&Z.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(T,Z);let lt=mt.enabled===!0&&mt.isPresenting===!0,at=R!==null&&(X===null||lt)&&R.begin(E,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(Z),Z=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,Z,X),x=ut.get(T,_.length),x.init(Z),x.state.textureUnits=Ot.getTextureUnits(),_.push(x),ct.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?tt.setFromArrayCamera(Z):q.setFromProjectionMatrix(ct,Mn,Z.reversedDepth),gt=this.localClippingEnabled,ht=dt.init(this.clippingPlanes,gt),M=wt.get(T,p.length),M.init(),p.push(M),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let zt=E.xr.getDepthSensingMesh();zt!==null&&on(zt,Z,-1/0,E.sortObjects)}on(T,Z,0,E.sortObjects),M.finish(),z!==null&&z.updateLights(x.state.lightsArray),E.sortObjects===!0&&M.sort(K,et),Nt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Nt&&Bt.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),ht===!0&&dt.beginShadows();let ot=x.state.shadowsArray;if(St.render(ot,T,Z),ht===!0&&dt.endShadows(),(at&&R.hasRenderPass())===!1){let zt=M.opaque,Rt=M.transmissive;if(x.setupLights(),Z.isArrayCamera){let Dt=Z.cameras;if(Rt.length>0)for(let Qt=0,jt=Dt.length;Qt<jt;Qt++){let ne=Dt[Qt];ns(zt,Rt,T,ne)}Nt&&Bt.render(T);for(let Qt=0,jt=Dt.length;Qt<jt;Qt++){let ne=Dt[Qt];ln(M,T,ne,ne.viewport)}}else Rt.length>0&&ns(zt,Rt,T,Z),Nt&&Bt.render(T),ln(M,T,Z)}X!==null&&O===0&&(Ot.updateMultisampleRenderTarget(X),Ot.updateRenderTargetMipmap(X)),at&&R.end(E),T.isScene===!0&&T.onAfterRender(E,T,Z),It.resetDefaultState(),W=-1,J=null,_.pop(),_.length>0?(x=_[_.length-1],Ot.setTextureUnits(x.state.textureUnits),ht===!0&&dt.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,p.pop(),p.length>0?M=p[p.length-1]:M=null,z!==null&&z.renderEnd()};function on(T,Z,lt,at){if(T.visible===!1)return;if(T.layers.test(Z.layers)){if(T.isGroup)lt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Z);else if(T.isLight)x.pushLight(T),T.castShadow&&x.pushShadow(T);else if(T.isSprite){let zt=Z.isArrayCamera?tt:q;if(!T.frustumCulled||T.intersectsFrustum(zt)){at&&vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ct);let Rt=yt.update(T),Dt=T.material;Dt.visible&&M.push(T,Rt,Dt,lt,vt.z,null,Z)}}else if(T.isMesh||T.isLine||T.isPoints){let zt=Z.isArrayCamera?tt:q;if(!T.frustumCulled||T.intersectsFrustum(zt)){let Rt=yt.update(T),Dt=T.material;if(at&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),vt.copy(T.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),vt.copy(Rt.boundingSphere.center)),vt.applyMatrix4(T.matrixWorld).applyMatrix4(ct)),Array.isArray(Dt)){let Qt=Rt.groups;for(let jt=0,ne=Qt.length;jt<ne;jt++){let Gt=Qt[jt],ie=Dt[Gt.materialIndex];ie&&ie.visible&&M.push(T,Rt,ie,lt,vt.z,Gt,Z)}}else Dt.visible&&M.push(T,Rt,Dt,lt,vt.z,null,Z)}}}let Ct=T.children;for(let zt=0,Rt=Ct.length;zt<Rt;zt++)on(Ct[zt],Z,lt,at)}function ln(T,Z,lt,at){let{opaque:ot,transmissive:Ct,transparent:zt}=T;x.setupLightsView(lt),ht===!0&&dt.setGlobalState(E.clippingPlanes,lt),at&&_t.viewport($.copy(at)),ot.length>0&&pi(ot,Z,lt),Ct.length>0&&pi(Ct,Z,lt),zt.length>0&&pi(zt,Z,lt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ns(T,Z,lt,at){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[at.id]===void 0){let Gt=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[at.id]=new un(1,1,{generateMipmaps:!0,type:Gt?Dn:pn,minFilter:li,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Ct=x.state.transmissionRenderTarget[at.id],zt=at.viewport||$;Ct.setSize(zt.z*E.transmissionResolutionScale,zt.w*E.transmissionResolutionScale);let Rt=E.getRenderTarget(),Dt=E.getActiveCubeFace(),Qt=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(P),k=E.getClearAlpha(),k<1&&E.setClearColor(16777215,.5),E.clear(),Nt&&Bt.render(lt);let jt=E.toneMapping;E.toneMapping=Yn;let ne=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),x.setupLightsView(at),ht===!0&&dt.setGlobalState(E.clippingPlanes,at),pi(T,lt,at),Ot.updateMultisampleRenderTarget(Ct),Ot.updateRenderTargetMipmap(Ct),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ie=0,Ae=Z.length;ie<Ae;ie++){let pe=Z[ie],{object:ve,geometry:He,material:Vt,group:qe}=pe;if(Vt.side===Le&&ve.layers.test(at.layers)){let de=Vt.side;Vt.side=Ie,Vt.needsUpdate=!0,vn(ve,lt,at,He,Vt,qe),Vt.side=de,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Ot.updateMultisampleRenderTarget(Ct),Ot.updateRenderTargetMipmap(Ct))}E.setRenderTarget(Rt,Dt,Qt),E.setClearColor(P,k),ne!==void 0&&(at.viewport=ne),E.toneMapping=jt}function pi(T,Z,lt){let at=Z.isScene===!0?Z.overrideMaterial:null;for(let ot=0,Ct=T.length;ot<Ct;ot++){let zt=T[ot],{object:Rt,geometry:Dt,group:Qt}=zt,jt=zt.material;jt.allowOverride===!0&&at!==null&&(jt=at),Rt.layers.test(lt.layers)&&vn(Rt,Z,lt,Dt,jt,Qt)}}function vn(T,Z,lt,at,ot,Ct){z!==null&&ot.isNodeMaterial&&z.setObject(T,ot),T.onBeforeRender(E,Z,lt,at,ot,Ct),T.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ot.onBeforeRender(E,Z,lt,at,T,Ct),ot.transparent===!0&&ot.side===Le&&ot.forceSinglePass===!1?(ot.side=Ie,ot.needsUpdate=!0,E.renderBufferDirect(lt,Z,at,ot,T,Ct),ot.side=wi,ot.needsUpdate=!0,E.renderBufferDirect(lt,Z,at,ot,T,Ct),ot.side=Le):E.renderBufferDirect(lt,Z,at,ot,T,Ct),T.onAfterRender(E,Z,lt,at,ot,Ct)}function Li(T){let Z=0;for(let lt of T)lt.texture!==null&&Z++;return Z}function Pi(T,Z,lt){Z.isScene!==!0&&(Z=bt);let at=Xt.get(T),ot=x.state.lights,Ct=x.state.shadowsArray,zt=ot.state.version,Rt=pt.getParameters(T,ot.state,Ct,Z,lt,x.state.lightProbeGridArray),Dt=pt.getProgramCacheKey(Rt),Qt=at.programs;at.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?Z.environment:null,at.fog=Z.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;at.envMap=F.get(T.envMap||at.environment,jt),at.envMapRotation=at.environment!==null&&T.envMap===null?Z.environmentRotation:T.envMapRotation,Qt===void 0&&(T.addEventListener("dispose",Ht),Qt=new Map,at.programs=Qt,at.programVariants=new Map);let ne=Qt.get(Dt);if(ne!==void 0){if(at.currentProgram===ne&&at.lightsStateVersion===zt)return is(T,Rt),ne}else Rt.uniforms=pt.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,lt,Rt),T.onBeforeCompile(Rt,E),ne=pt.acquireProgram(Rt,Dt),Qt.set(Dt,ne),at.uniforms=Rt.uniforms;let Gt=at.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=dt.uniform),is(T,Rt),at.needsLights=Nr(T),at.lightsStateVersion=zt,at.needsLights&&(Gt.ambientLightColor.value=ot.state.ambient,Gt.sunLights.value=ot.state.sun,Gt.sunLightShadows.value=ot.state.sunShadow,Gt.directionalLights.value=ot.state.directional,Gt.directionalLightShadows.value=ot.state.directionalShadow,Gt.spotLights.value=ot.state.spot,Gt.spotLightShadows.value=ot.state.spotShadow,Gt.rectAreaLights.value=ot.state.rectArea,Gt.ltc_1.value=ot.state.rectAreaLTC1,Gt.ltc_2.value=ot.state.rectAreaLTC2,Gt.pointLights.value=ot.state.point,Gt.pointLightShadows.value=ot.state.pointShadow,Gt.hemisphereLights.value=ot.state.hemi,Gt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Gt.sunShadowCascade.value=ot.state.sunShadowCascade,Gt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Gt.spotLightMatrix.value=ot.state.spotLightMatrix,Gt.spotLightMap.value=ot.state.spotLightMap,Gt.pointShadowMatrix.value=ot.state.pointShadowMatrix),at.numLightProbeGrids=Li(x.state.lightProbeGridArray),at.currentProgram=ne,at.uniformsList=null,ne}function Gs(T,Z,lt,at,ot){let Ct=Xt.get(T),zt=Ct.currentProgram.id+","+at+","+ot,Rt=Ct.programVariants.get(zt);return Rt===void 0?(Rt=Pi(T,Z,lt),Ct.programVariants.set(zt,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=at,Ct.toneMapping=ot),Rt}function $n(T){if(T.uniformsList===null){let Z=T.currentProgram.getUniforms();T.uniformsList=Ls.seqWithValue(Z.seq,T.uniforms)}return T.uniformsList}function is(T,Z){let lt=Xt.get(T);lt.outputColorSpace=Z.outputColorSpace,lt.batching=Z.batching,lt.batchingColor=Z.batchingColor,lt.instancing=Z.instancing,lt.instancingColor=Z.instancingColor,lt.instancingMorph=Z.instancingMorph,lt.skinning=Z.skinning,lt.morphTargets=Z.morphTargets,lt.morphNormals=Z.morphNormals,lt.morphColors=Z.morphColors,lt.morphTargetsCount=Z.morphTargetsCount,lt.numClippingPlanes=Z.numClippingPlanes,lt.numIntersection=Z.numClipIntersection,lt.vertexAlphas=Z.vertexAlphas,lt.vertexTangents=Z.vertexTangents,lt.toneMapping=Z.toneMapping}function Vs(T,Z,lt,at,ot){Z.isScene!==!0&&(Z=bt),Ot.resetTextureUnits();let Ct=Z.fog,zt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Z.environment:null,Rt=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:oe.workingColorSpace,Dt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Qt=F.get(at.envMap||zt,Dt),jt=at.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ne=!!lt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Gt=!!lt.morphAttributes.position,ie=!!lt.morphAttributes.normal,Ae=!!lt.morphAttributes.color,pe=Yn;at.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(pe=E.toneMapping);let ve=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,He=ve!==void 0?ve.length:0,Vt=Xt.get(at),qe=x.state.lights;if(ht===!0&&(gt===!0||T!==J)){let ye=T===J&&at.id===W;dt.setState(at,T,ye)}let de=!1,Di=!1;at.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==qe.state.version||ot.isBatchedMesh&&Vt.batching===!1||!ot.isBatchedMesh&&Vt.batching===!0||ot.isBatchedMesh&&Vt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Vt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Vt.instancing===!1||!ot.isInstancedMesh&&Vt.instancing===!0||ot.isSkinnedMesh&&Vt.skinning===!1||!ot.isSkinnedMesh&&Vt.skinning===!0||ot.isInstancedMesh&&Vt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Vt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Vt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Vt.instancingMorph===!1&&ot.morphTexture!==null||Vt.envMap!==Qt||at.fog===!0&&Vt.fog!==Ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==dt.numPlanes||Vt.numIntersection!==dt.numIntersection)||Vt.vertexAlphas!==jt||Vt.vertexTangents!==ne||Vt.morphTargets!==Gt||Vt.morphNormals!==ie||Vt.morphColors!==Ae||Vt.morphTargetsCount!==He||Vt.numLightProbeGrids!==Li(x.state.lightProbeGridArray)?de=!0:(Vt.outputColorSpace!==Rt||Vt.toneMapping!==pe)&&(Di=!0):(de=!0,Vt.__version=at.version);let Ge=Vt.currentProgram;(de===!0||Di===!0)&&(Ge=Di===!0?Gs(at,Z,ot,Rt,pe):Pi(at,Z,ot),z&&at.isNodeMaterial&&z.onUpdateProgram(at,Ge,Vt));let Ur=!1,mi=!1,Fi=!1,ue=Ge.getUniforms(),Oe=Vt.uniforms;if(_t.useProgram(Ge.program)&&(Ur=!0,mi=!0,Fi=!0),at.id!==W&&(W=at.id,mi=!0),Ur||J!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(H,"projectionMatrix",T.projectionMatrix),ue.setValue(H,"viewMatrix",T.matrixWorldInverse);let Fe=ue.map.cameraPosition;Fe!==void 0&&Fe.setValue(H,Mt.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&ue.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&ue.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,mi=!0,Fi=!0)}if(Vt.needsLights&&(qe.state.sunShadowMap.length>0&&ue.setValue(H,"sunShadowMap",qe.state.sunShadowMap,Ot),qe.state.directionalShadowMap.length>0&&ue.setValue(H,"directionalShadowMap",qe.state.directionalShadowMap,Ot),qe.state.spotShadowMap.length>0&&ue.setValue(H,"spotShadowMap",qe.state.spotShadowMap,Ot),qe.state.pointShadowMap.length>0&&ue.setValue(H,"pointShadowMap",qe.state.pointShadowMap,Ot)),ot.isSkinnedMesh){ue.setOptional(H,ot,"bindMatrix"),ue.setOptional(H,ot,"bindMatrixInverse");let ye=ot.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ue.setValue(H,"boneTexture",ye.boneTexture,Ot))}ot.isBatchedMesh&&(ue.setOptional(H,ot,"batchingTexture"),ue.setValue(H,"batchingTexture",ot._matricesTexture,Ot),ue.setOptional(H,ot,"batchingIdTexture"),ue.setValue(H,"batchingIdTexture",ot._indirectTexture,Ot),ue.setOptional(H,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ue.setValue(H,"batchingColorTexture",ot._colorsTexture,Ot));let Tn=lt.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Y.update(ot,lt,Ge),(mi||Vt.receiveShadow!==ot.receiveShadow)&&(Vt.receiveShadow=ot.receiveShadow,ue.setValue(H,"receiveShadow",ot.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Z.environment!==null&&(Oe.envMapIntensity.value=Z.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Av()),mi){if(ue.setValue(H,"toneMappingExposure",E.toneMappingExposure),Vt.needsLights&&ss(Oe,Fi),Ct&&at.fog===!0&&Tt.refreshFogUniforms(Oe,Ct),Tt.refreshMaterialUniforms(Oe,at,B,Q,x.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let ye=b,Fe=0;for(let zn of x.state.lightProbeGridArray)zn.texture!==null&&(ye.textures[Fe]=zn.texture,ye.min[Fe]=zn.boundingBox.min,ye.max[Fe]=zn.boundingBox.max,ye.resolution[Fe]=zn.resolution,ye.intensity[Fe]=zn.intensity,Fe++);for(let zn in ye)ye[zn].length=Fe;Oe.probesSH.value=ye.textures,Oe.probesMin.value=ye.min,Oe.probesMax.value=ye.max,Oe.probesResolution.value=ye.resolution,Oe.probesIntensity.value=ye.intensity}Ls.upload(H,$n(Vt),Oe,Ot)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ls.upload(H,$n(Vt),Oe,Ot),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&ue.setValue(H,"center",ot.center),ue.setValue(H,"modelViewMatrix",ot.modelViewMatrix),ue.setValue(H,"normalMatrix",ot.normalMatrix),ue.setValue(H,"modelMatrix",ot.matrixWorld),at.uniformsGroups!==void 0){let ye=at.uniformsGroups;for(let Fe=0,zn=ye.length;Fe<zn;Fe++){let Ah=ye[Fe];Lt.update(Ah,Ge),Lt.bind(Ah,Ge)}}return Ge}function ss(T,Z){T.ambientLightColor.needsUpdate=Z,T.sunLights.needsUpdate=Z,T.sunLightShadows.needsUpdate=Z,T.directionalLights.needsUpdate=Z,T.directionalLightShadows.needsUpdate=Z,T.pointLights.needsUpdate=Z,T.pointLightShadows.needsUpdate=Z,T.spotLights.needsUpdate=Z,T.spotLightShadows.needsUpdate=Z,T.rectAreaLights.needsUpdate=Z,T.hemisphereLights.needsUpdate=Z}function Nr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,Z,lt){let at=Xt.get(T);at.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=Z,Xt.get(T.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:lt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Z){let lt=Xt.get(T);lt.__webglFramebuffer=Z,lt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(T,Z=0,lt=0){X=T,U=Z,O=lt;let at=null,ot=!1,Ct=!1;if(T){let Rt=Xt.get(T);if(Rt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(H.FRAMEBUFFER,Rt.__webglFramebuffer),$.copy(T.viewport),I.copy(T.scissor),C=T.scissorTest,_t.viewport($),_t.scissor(I),_t.setScissorTest(C),W=-1;return}else if(Rt.__webglFramebuffer===void 0)Ot.setupRenderTarget(T);else if(Rt.__hasExternalTextures)Ot.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(Rt.__boundDepthTexture!==jt){if(jt!==null&&Xt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(T)}}let Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Ct=!0);let Qt=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qt[Z])?at=Qt[Z][lt]:at=Qt[Z],ot=!0):T.samples>0&&Ot.useMultisampledRTT(T)===!1?at=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Qt)?at=Qt[lt]:at=Qt,$.copy(T.viewport),I.copy(T.scissor),C=T.scissorTest}else $.copy(st).multiplyScalar(B).round(),I.copy(V).multiplyScalar(B).round(),C=it;if(lt!==0&&(at=N),_t.bindFramebuffer(H.FRAMEBUFFER,at)&&_t.drawBuffers(T,at),_t.viewport($),_t.scissor(I),_t.setScissorTest(C),ot){let Rt=Xt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Rt.__webglTexture,lt)}else if(Ct){let Rt=Z;for(let Dt=0;Dt<T.textures.length;Dt++){let Qt=Xt.get(T.textures[Dt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Dt,Qt.__webglTexture,lt,Rt)}}else if(T!==null&&lt!==0){let Rt=Xt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rt.__webglTexture,lt)}W=-1};function Re(T){let Z=Xt.get(T);return(Z.__readFormat!==T.format||Z.__readType!==T.type)&&(Z.__readFormat=T.format,Z.__readType=T.type,Z.__formatReadable=Jt.textureFormatReadable(T.format),Z.__typeReadable=Jt.textureTypeReadable(T.type)),Z}this.readRenderTargetPixels=function(T,Z,lt,at,ot,Ct,zt,Rt=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Qt=_t.getBoundFramebuffer(H.READ_FRAMEBUFFER);_t.bindFramebuffer(H.READ_FRAMEBUFFER,Dt);try{let jt=T.textures[Rt],ne=jt.format,Gt=jt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Rt);let ie=Re(jt);if(ie.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=T.width-at&&lt>=0&&lt<=T.height-ot&&H.readPixels(Z,lt,at,ot,At.convert(ne),At.convert(Gt),Ct)}finally{_t.bindFramebuffer(H.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(T,Z,lt,at,ot,Ct,zt,Rt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(Z>=0&&Z<=T.width-at&&lt>=0&&lt<=T.height-ot){let Qt=_t.getBoundFramebuffer(H.READ_FRAMEBUFFER);_t.bindFramebuffer(H.READ_FRAMEBUFFER,Dt);let jt=T.textures[Rt],ne=jt.format,Gt=jt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Rt);let ie=Re(jt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ae),H.bufferData(H.PIXEL_PACK_BUFFER,Ct.byteLength,H.STREAM_READ),H.readPixels(Z,lt,at,ot,At.convert(ne),At.convert(Gt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(H.READ_FRAMEBUFFER,Qt);let pe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Tu(H,pe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ae),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ct),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ae),H.deleteSync(pe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Z=null,lt=0){let at=Math.pow(2,-lt),ot=Math.floor(T.image.width*at),Ct=Math.floor(T.image.height*at),zt=Z!==null?Z.x:0,Rt=Z!==null?Z.y:0;Ot.setTexture2D(T,0),_t.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,lt,0,0,zt,Rt,ot,Ct),_t.unbindTexture()},this.copyTextureToTexture=function(T,Z,lt=null,at=null,ot=0,Ct=0){let zt,Rt,Dt,Qt,jt,ne,Gt,ie,Ae,pe=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(lt!==null)zt=lt.max.x-lt.min.x,Rt=lt.max.y-lt.min.y,Dt=lt.isBox3?lt.max.z-lt.min.z:1,Qt=lt.min.x,jt=lt.min.y,ne=lt.isBox3?lt.min.z:0;else{let ue=Math.pow(2,-ot);zt=Math.floor(T.width*ue),Rt=Math.floor(T.height*ue),T.isDataArrayTexture?Dt=pe.depth:T.isData3DTexture?Dt=Math.floor(pe.depth*ue):Dt=1,Qt=0,jt=0,ne=0}at!==null?(Gt=at.x,ie=at.y,Ae=at.z):(Gt=0,ie=0,Ae=0);let ve=At.convert(Z.format),He=At.convert(Z.type),Vt;Z.isData3DTexture?(Ot.setTexture3D(Z,0),Vt=H.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ot.setTexture2DArray(Z,0),Vt=H.TEXTURE_2D_ARRAY):(Ot.setTexture2D(Z,0),Vt=H.TEXTURE_2D),_t.activeTexture(H.TEXTURE0),_t.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Z.flipY),_t.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),_t.pixelStorei(H.UNPACK_ALIGNMENT,Z.unpackAlignment);let qe=_t.getParameter(H.UNPACK_ROW_LENGTH),de=_t.getParameter(H.UNPACK_IMAGE_HEIGHT),Di=_t.getParameter(H.UNPACK_SKIP_PIXELS),Ge=_t.getParameter(H.UNPACK_SKIP_ROWS),Ur=_t.getParameter(H.UNPACK_SKIP_IMAGES);_t.pixelStorei(H.UNPACK_ROW_LENGTH,pe.width),_t.pixelStorei(H.UNPACK_IMAGE_HEIGHT,pe.height),_t.pixelStorei(H.UNPACK_SKIP_PIXELS,Qt),_t.pixelStorei(H.UNPACK_SKIP_ROWS,jt),_t.pixelStorei(H.UNPACK_SKIP_IMAGES,ne);let mi=T.isDataArrayTexture||T.isData3DTexture,Fi=Z.isDataArrayTexture||Z.isData3DTexture;if(T.isDepthTexture){let ue=Xt.get(T),Oe=Xt.get(Z),Tn=Xt.get(ue.__renderTarget),ye=Xt.get(Oe.__renderTarget);_t.bindFramebuffer(H.READ_FRAMEBUFFER,Tn.__webglFramebuffer),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Fe=0;Fe<Dt;Fe++)mi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,ot,ne+Fe),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(Z).__webglTexture,Ct,Ae+Fe)),H.blitFramebuffer(Qt,jt,Qt+zt,jt+Rt,Gt,ie,Gt+zt,ie+Rt,H.DEPTH_BUFFER_BIT,H.NEAREST);_t.bindFramebuffer(H.READ_FRAMEBUFFER,null),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ot!==0||T.isRenderTargetTexture||Xt.has(T)){let ue=Xt.get(T),Oe=Xt.get(Z);_t.bindFramebuffer(H.READ_FRAMEBUFFER,G),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let Tn=0;Tn<Dt;Tn++)mi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ue.__webglTexture,ot,ne+Tn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ue.__webglTexture,ot),Fi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.__webglTexture,Ct,Ae+Tn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Oe.__webglTexture,Ct),ot!==0?H.blitFramebuffer(Qt,jt,Qt+zt,jt+Rt,Gt,ie,Gt+zt,ie+Rt,H.COLOR_BUFFER_BIT,H.NEAREST):Fi?H.copyTexSubImage3D(Vt,Ct,Gt,ie,Ae+Tn,Qt,jt,zt,Rt):H.copyTexSubImage2D(Vt,Ct,Gt,ie,Qt,jt,zt,Rt);_t.bindFramebuffer(H.READ_FRAMEBUFFER,null),_t.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fi?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Vt,Ct,Gt,ie,Ae,zt,Rt,Dt,ve,He,pe.data):Z.isCompressedArrayTexture?H.compressedTexSubImage3D(Vt,Ct,Gt,ie,Ae,pe.width,pe.height,Dt,ve,pe.data):H.texSubImage3D(Vt,Ct,Gt,ie,Ae,zt,Rt,Dt,ve,He,pe):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ct,Gt,ie,zt,Rt,ve,He,pe.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ct,Gt,ie,pe.width,pe.height,ve,pe.data):H.texSubImage2D(H.TEXTURE_2D,Ct,Gt,ie,zt,Rt,ve,He,pe);_t.pixelStorei(H.UNPACK_ROW_LENGTH,qe),_t.pixelStorei(H.UNPACK_IMAGE_HEIGHT,de),_t.pixelStorei(H.UNPACK_SKIP_PIXELS,Di),_t.pixelStorei(H.UNPACK_SKIP_ROWS,Ge),_t.pixelStorei(H.UNPACK_SKIP_IMAGES,Ur),Ct===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&H.generateMipmap(Vt),_t.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&Ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ot.setTextureCube(T,0):T.isData3DTexture?Ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ot.setTexture2DArray(T,0):Ot.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){U=0,O=0,X=null,_t.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Fs=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),wr=(i,t,e)=>({value:new nt(i,t,e)}),uf=new ws(new Uint8Array([255,255,255,255]),1,1);uf.needsUpdate=!0;var ff={uT:{value:0},uRes:{value:new re(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new se},uTop:{value:new se},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:wr(.4,.8,.45),uSunC:wr(.6,.6,.6),uSkyC:wr(.5,.5,.5),uGndC:wr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new qt(0,-999,0,0))},uLampC:wr(1,.72,.4),uSh:{value:uf},uShM:{value:new ge},uShOn:{value:0}},Tr=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var ze=ff;var Sv="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var wv=()=>new Te({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},ff),side:Le,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Sv}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Fs?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var Ho=class{constructor(t){this.max=t;let e=this.geo=new ur;e.setAttribute("position",new $e([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new rr(new Float32Array(t*s),s);r.setUsage(Ac),e.setAttribute(n,r)}this.mesh=new we(e,wv()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};var tA=yn(Vo()),eA=yn(df()),nA=yn(pf()),iA=yn(mf()),sA=yn(gf()),rA=yn(vf()),aA=yn(xf());var jo=i=>new nt(i[0],i[1],i[2]),mn=(i,t,e,n)=>{let s=(r,a)=>{let l=r.clone().normalize(),c=a.clone().addScaledVector(l,-a.dot(l)).normalize();return new ge().makeBasis(l,c,new nt().crossVectors(l,c))};return new An().setFromRotationMatrix(s(jo(e),jo(n)).multiply(s(jo(i),jo(t)).transpose()))};function yf(i){let t=i.humanoid,e=y=>t.getNormalizedBoneNode(y),n=y=>t.getRawBoneNode(y),s=y=>y.getWorldPosition(new nt);i.scene.updateMatrixWorld(!0);let r={};for(let y of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[y]=s(n(y));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,l=e("hips").position.clone(),c={},o=(y,S,b)=>{c[y]=S;let M=e(y);M&&M.quaternion.copy(b?c[b].clone().invert().multiply(S):S)},d=[1,0,0],v=[0,1,0],u=[0,0,1],f=y=>y.map(S=>-S),m=(y,S,b)=>y.map((M,x)=>M+(S[x]-M)*b),A=(y,S)=>y.map((b,M)=>b-S[M]),g=(y,S)=>[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]];function h(y,S){o("hips",mn(v,d,y.up,y.left)),o("spine",mn(v,d,m(y.up,y.cu,.4),m(y.left,y.cl,.35)),"hips"),o("chest",mn(v,d,m(y.up,y.cu,.8),m(y.left,y.cl,.7)),"spine"),o("upperChest",mn(v,d,y.cu,y.cl),"chest");let b=g(y.hu,y.hf);o("neck",mn(v,d,m(y.cu,y.hu,.5),m(y.cl,b,.5)),"upperChest"),o("head",mn(v,d,y.hu,b),"neck");for(let[x,p,_]of[["left","L",1],["right","R",-1]]){let R=A(y["kn"+p],y["hi"+p]),E=A(y["an"+p],y["kn"+p]),L=y.left,z=f(v);o(x+"UpperLeg",mn(z,d,R,L),"hips"),o(x+"LowerLeg",mn(z,d,E,L),x+"UpperLeg"),o(x+"Foot",mn(u,v,y["fw"+p],f(y["so"+p])),x+"LowerLeg"),o(x+"Toes",mn(u,v,y["tw"+p],m(f(y["so"+p]),v,.2)),x+"Foot");let N=A(y["el"+p],y["sh"+p]),G=y["fd"+p],D=[_,0,0],U=[0,-_,0],O=g(N,G);Math.hypot(...O)<.04&&(O=g(N,y.cf));let X=Math.max(0,N[1]/.25+.2)*.45,W=A(y["sh"+p],y.che),J=W[0]*y.cf[0]+W[1]*y.cf[1]+W[2]*y.cf[2],$=m(m(y.cl.map(j=>j*_),y.cu,X-.06+(S.br||0)*.1),y.cf,J*3.2);o(x+"Shoulder",mn(D,u,$,y.cf),"upperChest"),o(x+"UpperArm",mn(D,U,N,O),x+"Shoulder"),o(x+"LowerArm",mn(D,U,G,O),x+"UpperArm"),o(x+"Hand",c[x+"LowerArm"].clone(),x+"LowerArm");let I=S.open?.12:1;for(let j of["Index","Middle","Ring","Little"])for(let[Q,B]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let K=e(x+j+Q);K&&K.rotation.set(0,0,-_*B*I)}let C=e(x+"ThumbMetacarpal"),P=e(x+"ThumbProximal"),k=e(x+"ThumbDistal");C&&C.rotation.set(0,_*.35*I,-_*.25*I),P&&P.rotation.set(0,_*.55*I,0),k&&k.rotation.set(0,_*.6*I,0)}let M=((y.hiL[1]+y.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(l.x+y.pel[0]*a,l.y+M-r.leftUpperLeg.y,l.z+y.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:h}}var _f=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var Tv=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Ev=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Cv=(i,t)=>{let e=0;for(let[n,s,r,a,l,c]of Tv){let o=Math.abs(t-n);o>180&&(o=360-o),e+=c*Math.exp(-Math.pow(o/s,2)-Math.pow((i-r)/(i>r?a:l),2))}return e};var Mf=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=Cv(t,Math.atan2(Math.abs(i)-.077,e-Ev(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*_f(.16,.26,t)*(1-_f(.56,.63,t))};var qc=Math.PI/2,Nn=(i,t,e)=>Math.max(t,Math.min(e,i)),qi=(i,t,e)=>(e=Nn((e-i)/(t-i),0,1),e*e*(3-2*e)),Zo=(i,t)=>Math.exp(-i*i/(2*t*t)),hi=(i,t,e,n,s=1.4,r=0)=>(a,l)=>{let c=a-i[0],o=l-i[1],d=Math.hypot(c,o)||1e-9,v=t[0]-i[0],u=t[1]-i[1],f=Math.hypot(v,u),m=Math.acos(Nn((c*v+o*u)/(d*f),-1,1))*57.3;if(m>=n||d>=f*s)return[0,0,0];let A=Math.cos(m/n*qc)**2,g=A*(d<f?Math.sin(d/f*qc)**1.5:Math.cos((d-f)/(f*(s-1))*qc)**1.2)*e*.001;return[-c/d*g,-o/d*g,d<f?r*.001*A*Math.sin(d/f*Math.PI):0]},tn=(i,t,e,n)=>(s,r)=>{let a=Zo(s-i[0],t)*Zo(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},Ci=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},Rv={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},fi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Ko=fi.length,ui=Object.fromEntries(fi.map((i,t)=>[i,t])),Qc=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Iv=([i,t,e,n,s,r,a,l,c,o])=>{let d=Math.min(12.5,s*1e3),v=m=>1+s*1.6/Math.hypot(s-m[0],r-m[1]),u=[.06,t-.016],f=[.058,r+.002];return{frontM:hi([a*.8,l+.062],[a+.002,l],5.5,30,1.35),frontL:hi([c-.004,o+.06],[c-.012,o+.002],5,34,1.35),corr:Ci(hi([.002,l-.02],[a+.01,l],5.2,42,1.55),tn([a*.5,l-.004],.008,.01,[0,-1.2,1])),proc:Ci(hi([.002,t-.012],[a*.55,l-.006],3.2,34,1.5),tn([.004,t+.006],.006,.006,[0,0,.8])),palp:Ci(tn([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),tn([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:Ci(tn([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),tn([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),tn([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),tn([c,o],.014,.008,[-.4,-1,0])),lev:tn([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:Ci(hi(u,[s,r],d*.62,40,v(u),1.2),tn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Ci(hi([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),tn([.01,1.409],.006,.007,[1,1.6,.3])),ris:hi(f,[s,r],d*.42,30,v([.058,r])),dep:hi([s+.012,r-.034],[s,r],d*.36,24,1.25),depL:hi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Ci(tn([0,r-.02],.012,.008,[0,3.4,1]),tn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(m,A)=>{let g=1-qi(.012,.03,Math.hypot(m,(A-r)*1.6));return[-m*.3*g,-(A-r)*.18*g,1.6*.001*g*Zo(m,.012)]},mass:Ci(tn([.052,r+.004],.01,.014,[1.3,.2,.6]),(m,A)=>{let g=(1-qi(.01,.022,Math.abs(m)))*Zo(A-r,.007);return[0,-(A-r)*.38*g,-.4*.001*g]}),jaw:(m,A)=>{let g=qi(r-.002,r-.03,A)*(1-qi(.045,.07,Math.abs(m)));return[0,-6*.001*g,-1.2*.001*g]}}},Lv={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Pv(i,t){let e=1-Nn(i.mouth*1.6,0,1),n=Math.max(qi(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,l)=>{t[ui[a]]=l};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Nn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Er=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function bf(i,t,e){let n=Rv[i.id],s=Lv[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,l=t.attributes.normal.array,c=t.attributes.shade.array,o=t.attributes.si.array,d=t.attributes.mb.array,v=t.attributes.ma.array,u=t.attributes.sway.array,f=[],m=[];for(let Q=0;Q<r;Q++){if(o[Q*4]!==5||u[Q])continue;let B=Er(c,Q,255,210,200)?0:Er(c,Q,220,211,220)?1:Er(c,Q,255,255,255)?2:Er(c,Q,200,154,154)?3:Er(c,Q,240,232,232)?4:-1;B>=0&&(f.push(Q),m.push(B))}let A=f.length;if(!A)return null;let g=(Q,B)=>i.lo[B]+a[Q*3+B]/65535*(i.hi[B]-i.lo[B]),h=f.map(Q=>g(Q,0)),y=f.map(Q=>g(Q,1)),S=f.map(Q=>g(Q,2)),b=[];for(let Q=0;Q<A;Q++)!m[Q]&&S[Q]>-.02&&l[f[Q]*3+2]>20&&b.push(Q);let M=(Q,B)=>{let K=0,et=0;for(let st of b){let V=(h[st]-Q)**2+(y[st]-B)**2+4e-6,it=1/(V*V);K+=it*S[st],et+=it}return K/et},x=.004,p=Iv(n),_=fi.map(()=>[]);for(let Q=0;Q<A;Q++){let B=h[Q],K=y[Q],et=S[Q];if(et<-.045||m[Q]===4)continue;let st=qi(-.045,-.01,et),V=null,it=0;fi.forEach((q,tt)=>{if(!(m[Q]===1&&q!=="palp"&&q!=="orb"&&q!=="lev"))for(let ht of[1,-1]){let gt=qi(-.004,.004,ht*B)*st;if(!gt)continue;let ct=p[q](ht*B,K),Mt=ct[0]*ht*gt*Qc[tt],vt=ct[1]*gt*Qc[tt];Math.abs(Mt)+Math.abs(vt)+Math.abs(ct[2])<2e-5||(V===null&&(V=et>0?(M(B+x,K)-M(B-x,K))/(2*x):0,it=et>0?(M(B,K+x)-M(B,K-x))/(2*x):0),_[tt].push(Q,ht>0?0:1,Mt,vt,ct[2]*gt*Qc[tt]+Nn(V,-1.5,1.5)*Mt+Nn(it,-1.5,1.5)*vt))}})}let R=_.map(Q=>Float32Array.from(Q)),E=new Float32Array(A*3),L=new Float32Array(A*3);f.forEach((Q,B)=>{for(let K=0;K<3;K++)E[B*3+K]=d[Q*3+K]/127*i.mo,L[B*3+K]=v[Q*3+K]/127*i.mo});let z=new e(new Float32Array(r*3),3);z.setUsage(35048),t.setAttribute("mb",z);let N=[];{let Q=f[0],B=Q;for(let K of f)K>B+40&&(N.push([Q*3,(B-Q+1)*3]),Q=K),B=K;N.push([Q*3,(B-Q+1)*3])}let G=new Float32Array(Ko),D=new Float32Array(Ko),U=new Float32Array(A*3),O={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},X=Math.min(1,(n[3]/.014)**1.5),W=fi.map(Q=>(s.g[Q]||1)*(Q==="palp"?X:1)),J=fi.map(Q=>s.r[Q]||0),$=fi.map(Q=>s.lr&&s.lr[Q]||[1,1]),I=s.r.close||0,C=fi.map(Q=>s.e&&s.e[Q]||0),P=r*7%10,k=0,j=(Q,B)=>{U.fill(0);let K=[0,0],et=1-k;for(let it=0;it<2;it++)K[it]=Nn(I*et+Q[ui.orb]*.42+Q[ui.palp]*.22-Q[ui.lev]*.15,-.12,1)*(1-B)+B;let st=Q[ui.jaw]*.84;for(let it=0;it<A;it++){let q=h[it]>0?K[0]:K[1];for(let tt=0;tt<3;tt++)U[it*3+tt]=E[it*3+tt]*q+L[it*3+tt]*st;m[it]===4&&(U[it*3+2]=-.0024-.0016*Math.max(0,q))}for(let it=0;it<Ko;it++){let q=Q[it];if(q<.004)continue;let tt=R[it],ht=Math.min(1.5,q*$[it][0]),gt=Math.min(1.5,q*$[it][1]);for(let ct=0;ct<tt.length;ct+=5){let Mt=tt[ct]*3,vt=tt[ct+1]?gt:ht;U[Mt]+=tt[ct+2]*vt,U[Mt+1]+=tt[ct+3]*vt,U[Mt+2]+=tt[ct+4]*vt}}let V=z.array;for(let it=0;it<A;it++){let q=f[it]*3;V[q]=U[it*3],V[q+1]=U[it*3+1],V[q+2]=U[it*3+2]}z.clearUpdateRanges();for(let[it,q]of N)z.addUpdateRange(it,q);z.needsUpdate=!0};return{now:D,count:A,names:fi,write:j,drive(Q,B){for(let et in O)O[et]=Nn(Q[et]||0,0,1);Pv(O,G),P+=B,k+=(Nn(O.ef*1.3+O.joy+O.grit+O.wow,0,1)-k)*(B>0?Math.min(1,B*4):1);let K=1+.07*Math.sin(P*31)*O.ef;for(let et=0;et<Ko;et++){let st=Nn((G[et]*W[et]+C[et]*O.ef)*1.2*(et===ui.mass||et===ui.palp?K:1)+J[et]*(1-.6*k)*(et===ui.zyg?1-O.ef:1),0,1.4),V=st>D[et];D[et]+=(st-D[et])*(B>0?Math.min(1,B*(et===ui.jaw?22:V?12:4)):1)}j(D,Nn(Q.blink||0,0,1))}}}var jn=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])jn.push(i+t);var $o=jn.length,Ri={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Ri[i+"Shoulder"]="upperChest",Ri[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Ri[i+t]=i+e}function Dv(i){let t={},e=new fn;for(let s of jn){let r=t[s]=new fn,a=i[s],l=Ri[s]?i[Ri[s]]:[0,0,0];r.position.set(a[0]-l[0],a[1]-l[1],a[2]-l[2]),(Ri[s]?t[Ri[s]]:e).add(r)}let n=yf({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),jn.forEach((l,c)=>{let o=t[l].matrixWorld.elements,d=i[l],v=c*12;for(let u=0;u<3;u++){let f=o[u],m=o[4+u],A=o[8+u];a[v+u*4]=f,a[v+u*4+1]=m,a[v+u*4+2]=A,a[v+u*4+3]=o[12+u]-(f*d[0]+m*d[1]+A*d[2])}})}}var jc=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${$o*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,Af=jc+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Fv=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Sf=Fv+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Bv=jc+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",Nv="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Uv={uKey:{value:new nt(-.38,.66,.65)},uKeyC:{value:new nt(.86,.8,.8)},uAmb:{value:new nt(.2,.2,.27)},uRim:{value:new nt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new nt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new ge},uSd:{value:null},uSdM:{value:new ge}},Ov=["haru","mio","tou"];function zv(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,l=i.attributes.sw.array,c=i.attributes.sway.array,o=i.attributes.glow.array,d=f=>(f=Math.max(0,Math.min(1,f)),f*f*(3-2*f)),v=(f,m,A,g)=>d(1-Math.abs(f-m)/(f<m?A:g)),u=t.joints;for(let f=0;f<e;f++){if(c[f]||o[f]>50)continue;let m=t.lo[1]+s[f*3+1]/65535*(t.hi[1]-t.lo[1]),A=r[f*3+2]/127;["left","right"].forEach((g,h)=>{let y=jn.indexOf(g+"UpperLeg"),S=y+1,b=0;for(let L=0;L<4;L++)(a[f*4+L]===y||a[f*4+L]===S)&&(b+=l[f*4+L]/255);if(b<.3)return;let M=t.lo[0]+s[f*3]/65535*(t.hi[0]-t.lo[0]),x=t.lo[2]+s[f*3+2]/65535*(t.hi[2]-t.lo[2]);n[f*4+3]=Math.round(Ov.includes(t.id)?0:Mf(M,m,x)*127);let p=u[g+"UpperLeg"][1],_=u[g+"LowerLeg"][1],R=u[g+"Foot"][1];[L=>v((p-L)/(p-_),.52,.42,.4)*d(A*.9+.45),L=>v((p-L)/(p-_),.6,.28,.34)*d(-A*.9+.35),L=>v((_-L)/(_-R),.27,.22,.42)*d(-A*.8+.5)].forEach((L,z)=>{let N=L(m)*b;N>n[f*4+1]/127&&(n[f*4]=h*4+z,n[f*4+1]=Math.round(Math.min(1,N)*127),n[f*4+2]=Math.round(Math.max(-1,Math.min(1,(L(m+.01)-L(m-.01))/.02*b/20))*127))})})}return n}function kv(i,t){let e=t.n,n=new Int8Array(e*2),s=x=>i.attributes[x].array,r=s("position"),a=s("normal"),l=s("si"),c=s("sw"),o=s("shade"),d=s("sway"),v=s("glow"),u=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),f=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!f)return n;let m=(x,p)=>t.lo[p]+r[x*3+p]/65535*(t.hi[p]-t.lo[p]),A=x=>o[x*3]<<16|o[x*3+1]<<8|o[x*3+2],g=new Uint8Array(e),h=new Map;for(let x=0;x<e;x++){let p=0;for(let z=1;z<4;z++)c[x*4+z]>c[x*4+p]&&(p=z);let _=g[x]=l[x*4+p],R=m(x,1);if(d[x]||v[x]||o[x*3]>250&&o[x*3+1]<216)continue;let E=A(x),L=h.get(E)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(E,L),_===3&&L.chest++,L.y1=Math.max(L.y1,R),R>.3&&R<.5&&L.shin++,R>.3&&(L.y0=Math.min(L.y0,R)),_>5&&_<9&&(L.x1=Math.max(L.x1,Math.abs(m(x,0))))}let y=[...h.entries()].sort((x,p)=>p[1].chest-x[1].chest)[0];if(!y)return n;let S=y[1],b=x=>x>5&&x<9||x>13&&x<17,M=x=>x===10||x===11||x===18||x===19;for(let x=0;x<e;x++){let p=h.get(A(x)),_=g[x];if(!p||d[x]||v[x])continue;let R=m(x,0),E=m(x,1),L=a[x*3+2]/127,z=A(x)===y[0],N=0,G=0;if(b(_)){let D=Math.max(0,Math.min(1,(Math.abs(R)-.17)/(S.x1-.17)));N=(S.x1>.42?Math.sin(Math.PI*D):D)*f.top,G=R>0?1:-1}else if(z&&_<4)N=(.3+.7*u((1.15-E)/.32))*u((1.34-E)/.1)*(1-u(L*2)*u((E-.95)/.08))*f.top;else if(p.y1>.8&&(!z||S.shin>9)&&(M(_)||_===0)&&E>.03){let D=p.shin>9?.1:p.y0;N=(p.shin>9?.55:.25+.75*u((.8-E)/Math.max(.05,.8-D)))*u((.74-E)/.14)*u((E-.08)/.1)*f.leg,G=.5}n[x*2]=Math.round(Math.min(1,N)*127),n[x*2+1]=Math.round(G*127)}return n}var Jc={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function wf(i,t){let e={},n=null;async function s(c,o,d){let v=await fetch(c);if(!v.ok)throw new Error("lite.bin "+v.status);let u=new Uint8Array(await v.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let f=new DataView(u.buffer),m=f.getUint32(0,!0),A=JSON.parse(new TextDecoder().decode(u.subarray(4,4+m))),g=4+m;for(let h of A){let y=u.slice(g+h.at,g+h.at+h.bin).buffer,S=0,b=(N,G)=>{let D=new N(y,S,G);return S+=D.byteLength,D},M=new Ke,x=h.n,p=(N,G,D,U)=>M.setAttribute(N,new Be(G,D,U)),_=b(Uint16Array,h.ni);M.setIndex(new Be(_,1)),p("position",b(Uint16Array,x*3),3,!0),p("uv",b(Uint16Array,x*2),2,!0),p("normal",b(Int8Array,x*3),3,!0);let R=b(Int8Array,x*12);["mb","ma","mh","ms"].forEach((N,G)=>{let D=new Int8Array(x*3);for(let U=0;U<x;U++)for(let O=0;O<3;O++)D[U*3+O]=R[U*12+G*3+O];p(N,D,3,!0)}),p("sway",b(Uint8Array,x),1,!0),p("shade",b(Uint8Array,x*3),3,!0),p("line",b(Uint8Array,x*3),3,!0),p("glow",b(Uint8Array,x),1,!0),p("si",b(Uint8Array,x*4),4,!1),p("sw",b(Uint8Array,x*4),4,!0),M.setAttribute("mu",new Be(zv(M,h),4,!0)),M.setAttribute("fl",new Be(kv(M,h),2,!0));let E=bf(h,M,Be),L=await createImageBitmap(new Blob([u.slice(g+h.at+h.bin,g+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),z=new Xe(L);z.flipY=!1,z.colorSpace=Bn,z.anisotropy=4,z.generateMipmaps=!0,z.minFilter=li,z.needsUpdate=!0,e[o||h.id]={h,g:M,t:z,face:E},n=n||Dv(h.joints),d&&d(Object.keys(e).length/A.length)}return A}let r=await s(i,"",t),a=jc+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,l="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,o,d){let v=Object.assign({},c.U,{uK:{value:o},uLn:{value:d}});return new Te({uniforms:v,vertexShader:a,fragmentShader:l,side:d?Ie:Le})},has:c=>!!e[c],add:(c,o)=>s(c,o),drop(c){let o=e[c];o&&(o.g.dispose(),o.t.dispose(),delete e[c])},make(c){let{h:o,g:d,t:v,face:u}=e[c],f=o.id,m=globalThis.LightPeople?globalThis.LightPeople.shaper(f,jn,Ri,o.joints,o.h):null,A=Array.from({length:$o*3},()=>new qt),g=new Float32Array($o*12),h=Array.from({length:4},()=>new qt(0,0,0,.112)),y=[new qt,new qt],S=(U,O)=>{let X=jn.indexOf(U)*12,W=o.joints[U],J=g,$=I=>J[X+I*4]*W[0]+J[X+I*4+1]*W[1]+J[X+I*4+2]*W[2]+J[X+I*4+3];O.x=$(0),O.y=$(1),O.z=$(2)},b=Object.assign({map:{value:v},uB:{value:A},uLo:{value:new nt(...o.lo)},uSz:{value:new nt(...o.hi.map((U,O)=>U-o.lo[O]))},uSw:{value:new nt},uAt:{value:new nt},uGr:{value:0},uWf:{value:0},uLm:{value:new nt},uMo:{value:new qt},uSm:{value:new nt},uCm:{value:new nt},uCt:{value:new nt},uMu:{value:Array.from({length:8},()=>new qt(0,0,0,0))},uTeam:{value:new nt(1,1,1)},uFlu:{value:new qt(...Jc[f]||Jc.rina)},uFlk:{value:0},uH:{value:o.h},uBr:{value:new qt},uSoft:{value:o.soft||0},uMir:{value:new nt},uLg:{value:h},uFw:{value:new qt(0,1,0,0)},uFa:{value:new nt},uTo:{value:y}},Uv),M=U=>new Te(Object.assign({uniforms:b},U)),x=new bn,p=new Ke;for(let U in d.attributes)p.setAttribute(U,d.attributes[U]);p.setIndex(d.index),p.setDrawRange(0,o.nl);let _=new we(d,M({vertexShader:Af,fragmentShader:Sf,side:Le})),R=new we(p,M({vertexShader:Bv,fragmentShader:Nv,side:Ie}));for(let U of[_,R])U.frustumCulled=!1,x.add(U);_.renderOrder=1,R.renderOrder=2;let E=new we(d,M({vertexShader:Af,fragmentShader:Sf,side:Le,defines:{MIR:1},depthWrite:!1,depthFunc:_s,blending:Va,blendSrc:qa,blendDst:Ya,blendSrcAlpha:Wa,blendDstAlpha:Xa}));E.frustumCulled=!1,E.renderOrder=.5,E.visible=!1,x.add(E);let L=new nt,z=new nt,N=new nt,G=null,D=0;return{id:f,G:x,body:_,mir:E,face:u,h:o.h*(m?globalThis.LightPeople.legs(f,o.joints,o.h):1),bare:o.bare||0,tris:(o.ni+o.nl)/3,line:R,U:b,bone:(U,O)=>{let X=jn.indexOf(U)*12,W=o.joints[U],J=g,$=I=>(J[X+I*4]*W[0]+J[X+I*4+1]*W[1]+J[X+I*4+2]*W[2]+J[X+I*4+3])*o.h;return(O||new nt).set($(0),$(1),$(2)).add(b.uAt.value)},set(U,O,X){let W=X.weight;{let k=Jc[f];if(k){let j=Math.min(1,.45*(X.ef||0)+.7*(X.tire||0))*k[4];b.uFlk.value+=(j-b.uFlk.value)*Math.min(1,(X.dt||0)/k[5])}}n(U,{open:!1,br:(X.br||0)-.3+(W&&W.br||0)},g),m&&m(g);for(let k=0;k<$o*3;k++)A[k].fromArray(g,k*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((k,j)=>S(k,h[j])),S("spine",y[0]),S("upperChest",y[1]),b.uAt.value.set(O[0],O[1],O[2]);{let k=X.bb||0,j=X.ex||0;b.uBr.value.set(.009*k,.02*k,.0042*k-.003*j,.0035*k)}if(u?(b.uMo.value.set(1,0,0,0),X.near===!1?u.skip=1:(u.drive({ef:X.ef||0,tire:X.tire||0,mouth:X.mouth,joy:X.smile,grit:X.grit||0,wow:X.wow||0,blink:X.lid===void 0?X.blink:X.lid},u.skip?0:Math.min(.05,X.dt||0)),u.skip=0)):b.uMo.value.set((X.blink||0)*o.mo,(X.mouth||0)*o.mo,(X.smile||0)*o.mo,(X.fight||0)*o.mo),W){b.uSm.value.fromArray(W.hair.out[0]),b.uSw.value.fromArray(W.hair.out[1]),b.uCm.value.fromArray(W.cloth.out[0]),b.uCt.value.fromArray(W.cloth.out[1]),W.mu.forEach((k,j)=>b.uMu.value[j].fromArray(k)),b.uFw.value.fromArray(W.flow),b.uFa.value.fromArray(W.flap);return}let J=Math.min(.05,X.dt||0),$=U.pel[1];if(G!=null&&J){let k=($-G)/J;N.set(0,-(k-D)*.012,0),D+=(k-D)*Math.min(1,J*20)}else N.set(0,0,0);G=$,N.y=Math.max(-.12,Math.min(.12,N.y-D*.05));let I=X.wind||[0,0,0];N.x+=I[0],N.y+=I[1],N.z+=I[2],z.addScaledVector(N.sub(L).multiplyScalar(130).addScaledVector(z,-12),J),L.addScaledVector(z,J),L.length()>.6&&L.setLength(.6),b.uSw.value.copy(L),b.uSm.value.copy(L).multiplyScalar(.39),b.uSm.value.y-=.03*Math.hypot(L.x,L.z),b.uSw.value.y-=.12*Math.hypot(L.x,L.z),b.uCm.value.copy(b.uSm.value),b.uCt.value.copy(b.uSw.value)}}}}}var lA=yn(Cr()),cA=yn(Tf()),hA=yn(Ef()),uA=yn(Cf()),fA=yn(Rf());var If={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Lf={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Pf={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var Df={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Ff=(i,t)=>{let e={H:t.H};for(let n in Df[i])e[n]=+(Df[i][n]*(t[n]||1)).toFixed(4);return e};var Hv=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],Gv=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],Kc=i=>Hv.includes(i)?"m":Gv.includes(i)?"f":"";var Bf={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:1.03,nk:1.06},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},rl=Object.fromEntries(Object.keys(Bf).map(i=>[i,Ff(Kc(i),Bf[i])])),Nf={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:.96,muU:1.02,muL:1.46,fat:.95,low:.05},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:1,muU:.9,muL:1.08,fat:.84,low:-.15},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.96,muU:1.14,muL:1.08,fat:.9,low:0},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.95,frame:1,muU:1.48,muL:1.32,fat:.62,low:-.25},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.97,frame:1.08,muU:1.16,muL:1.14,fat:.58,low:-.4},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.99,frame:1,muU:1.5,muL:1.06,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},Zc={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},Uf={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},Of={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},zf={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},kf={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},Hf={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},en={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Kn=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),al={taku:{...en,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Kn(.13,.1,.26)},sou:{...en,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Kn(.09,.06,.2)},kai:{...en,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Kn(.13,.1,.24)},nagi:{...en,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...en,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...en,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...en,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...en,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Kn(.09,.06,.2)},mio:{...en,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Kn(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...en,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Kn(.1,.07,.2)},tomo:{...en,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Kn(.08,.05,.22)},shino:{...en,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Kn(.05,.03,.16)},ritsu:{...en,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Kn(.08,.05,.16)},maki:{...en,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Kn(.14,.11,.26)}},$c={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},Bs={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.845,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Ns=Math.PI*2;var Gf=(i,t)=>i.map((e,n)=>e-t[n]),Vv=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],th=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Vf=240,ol=44,Wv=[.13,.14,.17],Xv=[.62,.65,.7];function Wf(i,t,e,n,s,r){r&&(s=n,n=Wv);let a=r?.64:1,l=r?Xv:n,c=r?.16:.55,o=(u,f,m,A)=>i.line(u,f,A||n,(m||1)*a),d=t.dir([1,0,0]),v=(u,f)=>u.map((m,A)=>m+d[A]*f);for(let u of[t.rear,t.front]){let f=t.dir([0,1,0]),m=t.dir([0,0,1]),A=(g,h,y)=>u.map((S,b)=>S+(f[b]*Math.cos(g)+m[b]*Math.sin(g))*h+d[b]*y);for(let g=0;g<ol;g++){let h=g/ol*Ns,y=(g+1)/ol*Ns;o(A(h,t.radius,0),A(y,t.radius,0),1.7),g%2===0&&o(A(h,t.radius-.045,0),A(y+Ns/ol,t.radius-.045,0),.7,l)}for(let g=0;g<10;g++){let h=t.spin+g/10*Ns,y=g%2?.03:-.03;o(A(h,.02,y),A(h,t.radius-.045,0),c,l)}}for(let[u,f]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])o(u,f,2.4,s);o(t.seatTop,t.tail.map((u,f)=>(u+t.nose[f])/2),1.6);for(let u of[.045,-.045])o(v(t.bb,u*.7),v(t.rear,u),1.2,s),o(v(t.seatTop,u*.4),v(t.rear,u),1.2,s),o(v(t.headLow,u*.8),v(t.front,u),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),o(t.headTop,t.stem,1.8),o(t.barL,t.barR,1.7);for(let u of["L","R"])o(t["bar"+u],t["hood"+u],1.9),o(t["hood"+u],t["lever"+u],1.9),o(t["lever"+u],t["drop1"+u],1.2),o(t["drop1"+u],t["drop2"+u],1.7),o(t.stem,t["pad"+u],.9),o(t["pad"+u],t["aero"+u],1.3),o(t["aero"+u],t["tip"+u],1.3);{let u=th(Gf(t.armL,t.armR)),f=th(Vv(d,u)),m=.082,A=v(t.bb,-.05);for(let g=0;g<16;g++){let h=y=>A.map((S,b)=>{let M=th(Gf(u,d.map(x=>x*u.reduce((p,_,R)=>p+_*d[R],0))));return S+(M[b]*Math.cos(y)+f[b]*Math.sin(y))*m});o(h(g/16*Ns),h((g+1)/16*Ns),1)}o(A,v(t.rear,-.05),.6)}for(let u of["L","R"])o(t["bb"+u],t["arm"+u],2),o(t["arm"+u],t["pedal"+u],2.2);o(t.bbL,t.bbR,1.6)}var ll=Math.PI/180,Yv=(i,t,e)=>Math.max(t,Math.min(e,i)),nn=(i,t,e)=>i+(t-i)*e,qv=i=>(i=Yv(i,0,1),i*i*(3-2*i)),Rr=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},eh=i=>[0,Math.cos(i*ll),Math.sin(i*ll)];function cl(i,t){let e=qv((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:eh(nn(3,9,e)),ch:eh(nn(1,7,e)),hd:eh(nn(10,-3,e)),br:.2,lo:-.9},s=(a,l)=>[.05*a,-Math.cos(l*ll),Math.sin(l*ll)],r={L:[nn(24,74,e),nn(30,86,e)],R:[nn(6,-24,e),nn(26,40,e)]};for(let[a,l]of[["L",1],["R",-1]]){let[c,o]=r[a],d=s(l,c-o+72-20*e);n["t"+a]=Rr(s(l,c)),n["s"+a]=Rr(s(l,c-o)),n["d"+a]=n["e"+a]=Rr(d),n["p"+a]=0,n["y"+a]=0;let v=Math.sin(t*9+l)*.06*(1-e);n["a"+a]=Rr([l*nn(.85,.42,e),nn(.12,-.75,e)+v,l>0?nn(0,-.5,e):nn(.1,.6,e)]),n["f"+a]=Rr([l*nn(.7,.05,e),nn(.3,-.05,e),nn(.35,.9,e)]),n["g"+a]=0}return n}var Xf={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var Qi=Xf.scooter,Yf=Qi.half[1],qf=Math.PI/180,nh=i=>[0,Math.cos(i*qf),Math.sin(i*qf)];function Qf(i,t,e){let{L:n}=i,s=1/t,r=[Qi.seat[0]*s,(Qi.seat[1]+Yf)*s,Qi.seat[2]*s],a=i.clamp((e.v||0)/8,0,1),l={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:nh(9+4*a),ch:nh(16+5*a),hd:nh(3+2*a)};for(let[c,o]of[["L",1],["R",-1]]){let d=[o*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[v,u]=i.reach(i.hip(l,o),d,n.thigh,n.shin,[o*.1,1,.9]),f=i.norm([o*.12,.02,1]);l["t"+c]=v,l["s"+c]=u,l["d"+c]=l["e"+c]=f,l["p"+c]=0,l["y"+c]=o*.12;let m=[o*Qi.hands[0]*s-r[0],(Qi.hands[1]+Yf)*s-r[1],Qi.hands[2]*s-r[2]];[l["a"+c],l["f"+c]]=i.arm(l,o,m,[o*.7,-1,-.2])}return l.lo=-r[1],i.place(l,i.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}function Jf(i,t,e){let{L:n}=i,s=e.ride,r=i.ss((e.go||0)/4),a=Math.sin(s.t*1.7)*.012,l=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,o=.03+.012*r+.006*Math.sin(s.t*2.3),d={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(e.bank||0)*.6,1,l+.03+.05*r]),ch:i.norm([c*.6-(e.bank||0)*.8,1,l*.7+.02+.04*r]),hd:i.norm([a-(e.bank||0),1,.05])},v=[c*.8,n.ank+n.thigh+n.shin+.03-o,l*.8+.01];for(let[f,m]of[["L",1],["R",-1]]){let A=[m*(.1+.04*r)-v[0],n.ank-v[1],(m>0?.05+.06*r:-.03-.07*r)-v[2]],[g,h]=i.reach(i.hip(d,m),A,n.thigh,n.shin,[m*.25,0,1]),y=i.norm([m*.28,0,1]);d["t"+f]=g,d["s"+f]=h,d["d"+f]=d["e"+f]=y,d["p"+f]=0,d["y"+f]=m*.28;let S=.2+.2*r+m*c*1.5;d["a"+f]=i.norm([m*S,-1,-.06-l]),d["f"+f]=i.norm([m*(S*.7),-1,.22+.2*r-l])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return d.lo=-v[1],i.place(u>.01?i.blend(d,{...cl(1.5,s.t),lo:d.lo},u*.8):d,i.frame({size:1,off:v,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var Vb=Math.PI*2,jf=(i,t,e)=>i+(t-i)*e,Zf=(i,t,e)=>Math.max(t,Math.min(e,i)),hl=i=>(i=Zf(i,0,1),i*i*(3-2*i)),Qv={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},Jv={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Kf=["squint","knit","brow","sad","smile","shrug","tire"];function $f(i,t){let e={...Jv,...Qv[i]},n=(t||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Kf.map(g=>[g,0]))},a=0,l=0,c=1,o=1.5,d=-1,v=0,u=0,f=0,m=0,A=4;return r.step=(g,h,y,S=0,b=null)=>{if(h=h||{},(c-=g)<0){let E=s()<.45,L=e.wide*(1-.8*S);a=E?0:(s()-.5)*1*L,l=E?0:(s()-.55)*.35*L,c=e.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&d<0&&(d=0)}let M=y?y[0]:a,x=y?y[1]:l,p=1-Math.exp(-g/.035),_=1-Math.exp(-g/.32);r.x+=(M-r.x)*p,r.y+=(x-r.y)*p,r.hx+=(M*.55-r.hx)*_,r.hy+=(x*.5-r.hy)*_,d<0&&(o-=g)<0&&(d=0,v=s()<.18?1:0,o=e.blink*(.4+1.2*s())),d>=0&&(d+=g,r.blink=d<.07?hl(d/.07):d<.1?1:1-hl((d-.1)/.15),d>.27&&(r.blink=0,d=v?-0:-1,v&&(v=0,d=0))),(A-=g)<0&&(m=s()<.5?0:.35+.5*s(),A=3+4*s()),f+=(m-f)*(1-Math.exp(-g/.7));for(let E of Kf){let L=E==="squint"||E==="shrug"?.12:E==="smile"||E==="sad"?e.late:.3;r.f[E]+=((h[E]||0)-r.f[E])*(1-Math.exp(-g/L))}u=(u+g*jf(e.breath,38,r.f.tire)/60)%1;let R=u<.4?hl(u/.4):1-hl((u-.4)/.5);return r.breath=b?b.swell:(R-.45)*jf(1,1.8,r.f.tire),r.wake+=g,r.smile=Zf(e.smile+.35*f+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var ih=5,td=i=>{let t=Zc[i]||Zc[Kc(i)]||[],e=[];for(let n=0;n<ih;n++){let[s,r,a,l,c]=t[n]||[0,1,0,0,0];e.push(new qt(s,1/r,a,l),new qt(c,0,0,0))}return{value:e}};var ed=`uniform vec4 uFig[${ih*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${ih};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var jv=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Kv={base:{n:"\u4E0B\u5730\u3068\u7C89",of:{veil:{n:"\u3057\u305A\u304F\u306E\u4E0B\u5730",say:"\u8D64\u307F\u306E\u3080\u3089\u3092\u306A\u3089\u3057\u3001\u5C11\u3057\u3064\u3084\u3092\u8DB3\u3059",even:.55,dew:.35},cloud:{n:"\u96F2\u306E\u7C89",say:"\u3066\u304B\u308A\u3092\u304A\u3055\u3048\u3066\u3001\u3055\u3089\u3055\u3089\u306B",even:.7,matte:.9},pearl:{n:"\u6C34\u7389\u30AF\u30C3\u30B7\u30E7\u30F3",say:"\u3080\u3089\u3092\u306A\u3089\u3057\u3066\u3001\u306C\u308C\u305F\u3088\u3046\u306A\u3064\u3084\u306B",even:.85,dew:1},shade:{n:"\u6728\u304B\u3052\u306E\u7C89",say:"\u307B\u304A\u306E\u4E0B\u3068\u9F3B\u306E\u6A2A\u306B\u3001\u3046\u3059\u3044\u5F71\u3092\u8DB3\u3059",even:.4,matte:.3,con:.9}}},cheek:{n:"\u307B\u304A\u7D05",of:{coral:{n:"\u3055\u3093\u3054",say:"\u307B\u304A\u306E\u771F\u3093\u4E2D\u306B\u3001\u4E38\u304F",c:"#f07c66",k:.5,at:[.046,0,.015,.0085],tilt:0},rose:{n:"\u3070\u3089",say:"\u307B\u304A\u9AA8\u306B\u305D\u3063\u3066\u3001\u306A\u306A\u3081\u4E0A\u3078",c:"#dd6a78",k:.52,at:[.052,.003,.02,.007],tilt:.5},sunny:{n:"\u65E5\u3060\u307E\u308A",say:"\u9F3B\u306E\u4E0A\u307E\u3067\u3001\u6A2A\u306B\u5E83\u304F",c:"#ee8a5a",k:.46,at:[.042,.004,.02,.0075],tilt:.05,nose:.6},plum:{n:"\u3059\u3082\u3082",say:"\u6FC3\u3044\u808C\u306B\u3082\u306F\u3063\u304D\u308A\u51FA\u308B\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#c04a68",k:.55,at:[.05,.002,.018,.008],tilt:.35}}},lid:{n:"\u30A2\u30A4\u30B7\u30E3\u30C9\u30A6",of:{sand:{n:"\u7802\u6D5C",say:"\u808C\u306B\u306A\u3058\u3080\u3001\u3046\u3059\u3044\u8336",c:"#c89272",k:.6,out:["#9a644a",.45],under:["#e0a88c",.3]},dusk:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u304B\u3089\u3001\u76EE\u3058\u308A\u306E\u8D64\u8336\u3078",c:"#e0824c",k:.75,out:["#9c3f34",.75],under:["#e08a5c",.45]},rain:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306B\u3001\u7D30\u304B\u3044\u5149",c:"#6cb6c8",k:.75,out:["#2f6f8c",.65],under:["#9fd4dc",.4],spark:.5},violet:{n:"\u3059\u307F\u308C",say:"\u3046\u3059\u3080\u3089\u3055\u304D\u306B\u3001\u76EE\u3058\u308A\u3060\u3051\u6FC3\u304F",c:"#a98ac8",k:.7,out:["#6a4a8c",.65],under:["#c8a8d8",.35],spark:.25},smoke:{n:"\u591C\u9053",say:"\u7070\u307F\u306E\u8336\u3092\u3001\u76EE\u306E\u307E\u308F\u308A\u5168\u4F53\u306B",c:"#6a5048",k:.85,out:["#33262a",.85],under:["#6a5048",.6]},lamp:{n:"\u706F\u306E\u91D1",say:"\u91D1\u306E\u7C92\u304C\u3001\u5411\u304D\u3092\u5909\u3048\u308B\u3068\u5149\u308B",c:"#d8a050",k:.7,out:["#8a5530",.6],under:["#f0cc80",.45],spark:1}}},line:{n:"\u30A2\u30A4\u30E9\u30A4\u30F3",of:{ink:{n:"\u3059\u307F",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u76EE\u3058\u308A\u3067\u5C11\u3057\u306F\u306D\u4E0A\u3052\u308B",c:"#120c10",k:.9,wing:.5,low:.25},wing:{n:"\u3064\u3070\u3081",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u9577\u304F\u306F\u306D\u4E0A\u3052\u308B",c:"#0e0a0e",k:1,wing:1.25,low:.45},tea:{n:"\u3053\u3052\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336\u306E\u7DDA\u3002\u76EE\u3058\u308A\u306F\u4E0B\u3052\u304E\u307F",c:"#4a2a1e",k:.95,wing:.25,low:.35},navy:{n:"\u591C\u306E\u7D3A",say:"\u8FD1\u304F\u3067\u898B\u308B\u3068\u9752\u3044\u7DDA",c:"#152052",k:1,wing:.7,low:.5},wine:{n:"\u3076\u3069\u3046\u9152",say:"\u8D64\u3080\u3089\u3055\u304D\u306E\u7DDA\u3092\u3001\u4E0B\u307E\u3076\u305F\u306B\u3082",c:"#4e1428",k:1,wing:.6,low:.8}}},lash:{n:"\u307E\u3064\u3052",of:{soft:{n:"\u7D30\u3044\u304F\u3057",say:"1\u672C\u305A\u3064\u3001\u77ED\u304F\u3068\u304B\u3059",len:.55},long:{n:"\u9577\u3044\u304F\u3057",say:"\u76EE\u3058\u308A\u3078\u5411\u304B\u3063\u3066\u9577\u304F",len:1},both:{n:"\u4E0A\u4E0B\u306E\u304F\u3057",say:"\u4E0B\u306E\u307E\u3064\u3052\u3082\u3001\u306F\u3063\u304D\u308A",len:.95,low:1}}},brow:{n:"\u307E\u3086",of:{ash:{n:"\u7070\u8336",say:"\u8D64\u307F\u3092\u304A\u3055\u3048\u305F\u8336",c:"#5c5048",k:.85},warm:{n:"\u660E\u308B\u3044\u8336",say:"\u9AEA\u3088\u308A\u5C11\u3057\u660E\u308B\u304F",c:"#8a5c3c",k:.85},black:{n:"\u3059\u307F\u8272",say:"\u306F\u3063\u304D\u308A\u6FC3\u304F",c:"#1c1718",k:.9},red:{n:"\u308C\u3093\u304C",say:"\u8D64\u307F\u306E\u8336",c:"#7c3a2e",k:.85}}},lip:{n:"\u53E3\u7D05\u3068\u3064\u3084",of:{beige:{n:"\u6728\u306E\u5B9F",say:"\u843D\u3061\u7740\u3044\u305F\u3001\u3046\u3059\u3044\u8336",c:"#c07a66",k:.75,gloss:.7},vermil:{n:"\u6731",say:"\u306F\u3063\u304D\u308A\u3057\u305F\u6731\u8272",c:"#dc3c28",k:.95,gloss:.8},berry:{n:"\u306B\u3058\u3080\u5B9F",say:"\u5185\u304C\u308F\u307B\u3069\u6FC3\u3044\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#b02448",k:.95,gloss:.9,grad:1},brick:{n:"\u308C\u3093\u304C",say:"\u3064\u3084\u306E\u306A\u3044\u3001\u6DF1\u3044\u8D64\u8336",c:"#96382c",k:1,gloss:0,matte:1},water:{n:"\u6C34\u306E\u3064\u3084",say:"\u8272\u306F\u305D\u306E\u307E\u307E\u3001\u3064\u3084\u3060\u3051",c:"#e08f86",k:.45,gloss:2.6},peach:{n:"\u6843\u306E\u3064\u3084",say:"\u7D30\u304B\u3044\u5149\u306E\u5165\u3063\u305F\u6843\u8272",c:"#ee7f74",k:.75,gloss:2,spark:.8}}},glow:{n:"\u5149\u306E\u7C89",of:{pearl:{n:"\u771F\u73E0",say:"\u307B\u304A\u9AA8\u3068\u9F3B\u3059\u3058\u306B\u3001\u767D\u3044\u5149",c:"#fff4ee",k:.6},honey:{n:"\u306F\u3061\u307F\u3064",say:"\u91D1\u8272\u306E\u5149",c:"#ffd890",k:.65,spark:.3},shell:{n:"\u685C\u8C9D",say:"\u6843\u8272\u306E\u5149\u306B\u3001\u7D30\u304B\u3044\u7C92",c:"#ffc4c8",k:.65,spark:.7}}},nail:{n:"\u722A\u306E\u8272",wait:!0,of:{clear:{n:"\u900F\u660E",say:"\u3064\u3084\u3060\u3051",c:"#f6c8bc",k:.45},vermil:{n:"\u6731",say:"1\u8272\u3067\u3001\u306F\u3063\u304D\u308A",c:"#d8362a",k:1},rain:{n:"\u96E8\u306E\u3057\u305A\u304F",say:"\u5148\u3078\u884C\u304F\u307B\u3069\u3001\u9752\u304F",c:"#cfe8ec",c2:"#2f86a4",k:1,style:2},moon:{n:"\u4E09\u65E5\u6708",say:"\u5148\u3060\u3051\u767D\u304F",c:"#f2c0b2",c2:"#ffffff",k:.9,style:1},night:{n:"\u591C\u306E\u753A",say:"\u7D3A\u306B\u3001\u706F\u306E\u3088\u3046\u306A\u7C92",c:"#1c2650",c2:"#ffd070",k:1,style:3},tea:{n:"\u30DF\u30EB\u30AF\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336",c:"#b98468",k:1}}}};var sn=()=>({value:new qt}),nd=()=>({uBase:sn(),uCare:sn(),uCare2:sn(),uChkS:{value:new qt(.047,0,.0145,.008)},uChkT:sn(),uLidO:sn(),uLidU:sn(),uSpk:sn(),uLine:sn(),uLineS:sn(),uLashS:sn(),uBrowC:sn(),uLipF:{value:new qt(1,0,0,0)},uHi:sn(),uNail:sn(),uNail2:sn()}),sh=(i,t)=>{let e=f=>Kv[f].of[t[f]]||null,n=(f,m,A)=>i[f].value.set(...m?jv(m):[0,0,0],A||0),s=e("base")||{},r=e("cheek"),a=e("lid"),l=e("line"),c=e("lash")||{},o=e("brow"),d=e("lip"),v=e("glow")||{},u=e("nail")||{};i.uBase.value.set(s.even||0,s.matte||0,s.con||0,s.dew||0),r?(n("uChk",r.c,r.k),i.uChkS.value.set(r.at[0],r.at[1],r.at[2],r.at[3]),i.uChkT.value.set(r.tilt||0,r.nose||0,0,0)):(i.uChkS.value.set(.047,0,.0145,.008),i.uChkT.value.set(0,0,0,0)),a&&n("uLid",a.c,a.k),n("uLidO",a&&a.out[0],a&&a.out[1]),n("uLidU",a&&a.under[0],a&&a.under[1]),n("uLine",l&&l.c,l&&l.k),i.uLineS.value.set(l?l.wing:0,l?l.low:0,0,0),i.uLashS.value.set(c.len||0,c.low||0,0,0),n("uBrowC",o&&o.c,o&&o.k),d?(n("uLipC",d.c,d.k),i.uLipF.value.set(d.gloss==null?1:d.gloss,d.grad||0,d.matte||0,d.spark||0)):i.uLipF.value.set(1,0,0,0),n("uHi",v.c,v.k),i.uSpk.value.set(a&&a.spark||0,v.spark||0,u.style||0,0),n("uNail",u.c,u.k),n("uNail2",u.c2||u.c,0)},id=(i,t)=>{i.uCare.value.set(t.moist||0,t.blood||0,t.eye||0,t.hair||0),i.uCare2.value.set(t.lip||0,t.burn||0,0,0)},sd="uniform vec4 uBase,uCare,uCare2,uChkS,uChkT,uLidO,uLidU,uSpk,uLine,uLineS,uLashS,uBrowC,uLipF,uHi,uNail,uNail2,uLow;",rd=`float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// \u8272\u3092\u3001\u4E0B\u306E\u808C\u306E\u660E\u308B\u3055\u306B\u5408\u308F\u305B\u3066\u306E\u305B\u308B
vec3 dye(vec3 b,vec3 c,float k){float l=dot(b,vec3(.4,.45,.15));return mix(b,mix(b*c*1.10,c*(l*.95+.08),.55),clamp(k,0.,1.));}
// \u5149\u306E\u7C92\uFF1A\u5C0F\u3055\u306A\u56DB\u89D2\u3054\u3068\u306B\u3001\u5411\u304D\u304C\u3061\u304C\u3046
float spark(vec2 q,float s,vec3 v,float dens){vec2 c=floor(q/s),f=fract(q/s)-.5;float r=h2(c),a=h2(c+7.)*6.283;vec3 n=normalize(vec3(cos(a)*.55,sin(a)*.55,1.));return step(1.-dens,r)*smoothstep(.42,.10,length(f))*pow(max(0.,dot(n,normalize(vec3(v.x*1.4,v.y*1.4,v.z)))),18.);}
float curve(vec4 k,float a){float u=(a-.04475)/.02178;return k.x+u*(k.y+u*(k.z+u*k.w));}
// 1\u5217\u306E\u7D30\u3044\u6BDB\uFF1A\u6839\u3082\u3068 h=0 \u304B\u3089\u5148 h=len \u3078\u7D30\u304F\u306A\u308B\u3002\u5916\u3078\u884C\u304F\u307B\u3069\u3001\u5916\u3078\u305F\u304A\u308C\u308B
float hairs(float u,float h,float len,float n,float lean){float t=h/len;if(t<0.||t>1.)return 0.;float x=u*n-t*lean*(u+.35),f=abs(fract(x)-.5),w=.20*(1.-t)+.015,e=fwidth(x);return smoothstep(w+e,w-e*.5,f)*step(e,.6);}
`,ad=`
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
`;var Zv={nagi:{k:1,r:[.0128,.0138],col:[[.11,.06,.045],[.43,.25,.15],[.85,.62,.36],[1,.85,.62]]},ren:{k:2,r:[.0107,.0115],col:[[.05,.09,.06],[.2,.33,.22],[.56,.7,.4],[.9,.94,.66]]},kaya:{k:3,r:[.0113,.0122],col:[[.08,.05,.1],[.3,.22,.34],[.66,.52,.7],[.92,.8,.94]]}},od=i=>{let t=Zv[i];return{uIr:{value:t?t.k:0},uIrL:{value:new re},uIrR:{value:new re(...t?t.r:[1,1])},...Object.fromEntries([0,1,2,3].map(e=>[`uIr${e}`,{value:new nt(...t?t.col[e]:[0,0,0])}]))}},ld="uniform float uIr;uniform vec2 uIrL,uIrR;uniform vec3 uIr0,uIr1,uIr2,uIr3;varying vec2 vEv;",cd="vEv=vec2(dot(bone(vec3(1.,0.,0.),0.),normalize(cameraPosition-vP)),dot(bone(vec3(0.,1.,0.),0.),normalize(cameraPosition-vP)));",hd=`if(eye>.5&&vGw>.1&&uIr>.5){vec2 e0=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/uIrR,e=e0+clamp(-vEv*.42,-.28,.28)*max(0.,1.-dot(e0,e0)),h=e0-uIrL;float r=length(e),re=length(e0),an=atan(e.y,e.x),w=0.;vec3 dk=uIr0,md=uIr1,lt=uIr2,gw=uIr3,g;
 #define DOT(c,rx,ry) smoothstep(1.08,.92,length((h-(c))/vec2(rx,ry)))
 if(uIr<1.5){g=mix(lt,dk,smoothstep(-.65,.45,e.y));g=mix(g,gw,.28*pow(.5+.5*sin(an*30.),3.)*smoothstep(.36,.55,r)*smoothstep(.85,.6,r)*smoothstep(.3,-.2,e.y));g=mix(g,dk,smoothstep(.40,.32,length(e-vec2(0.,.06))));g=mix(g,gw,smoothstep(.13,.07,abs(length(e-vec2(0.,-.02))-.64))*smoothstep(-.12,-.46,e.y));w=max(max(DOT(vec2(-.36,.38),.22,.27),DOT(vec2(.38,-.30),.11,.11)),max(DOT(vec2(.54,-.04),.065,.065),DOT(vec2(.18,-.52),.055,.055)));}
 else if(uIr<2.5){g=mix(lt,md,smoothstep(-.3,.6,e.y));g=mix(g,gw,pow(.5+.5*cos(an*14.),5.)*smoothstep(.24,.34,r)*smoothstep(.80,.50,r));g=mix(g,gw,.9*smoothstep(.55,.1,length((e-vec2(0.,-.55))/vec2(1.5,1.))));g=mix(g,dk,smoothstep(.29,.22,r));w=max(DOT(vec2(-.36,.38),.20,.20),DOT(vec2(.38,-.32),.12,.12));}
 else{g=mix(md*.85,dk,smoothstep(-.3,.25,e.y));g=mix(g,lt,.5*smoothstep(.5,.1,length((e-vec2(0.,-.6))/vec2(1.3,1.))));g=mix(g,dk,smoothstep(.38,.31,r));w=DOT(vec2(-.28,.16),.26,.085);}
 float rg=smoothstep(.28,.45,r)*smoothstep(.95,.62,r);g*=1.+(.16*sin(an*23.+r*9.)+.10*sin(an*57.-r*17.))*rg;g+=gw*(uIr<1.5?.24:uIr<2.5?.14:.30)*rg*smoothstep(.1,.9,dot(e/max(r,.001),normalize(vec2(.4,-.45))));
 g=mix(g,dk,smoothstep(.80,.93,re));b=mix(g,vec3(1.),w);}
`,ud=`if(eye>.5&&uIr>.5&&(vGw<.06||vGw>.1)){float ir=step(.1,vGw),ex=abs(abs(vH.x)-.0411),yo=uFold.x>0.?curve(uFold,abs(vH.x)):1.4545;c*=mix(vec3(1.),vec3(.66,.62,.76),smoothstep(-.0095,-.0005,vH.y-yo)*.75);c*=mix(vec3(1.),vec3(.82,.78,.84),(1.-ir)*smoothstep(.0105,.0215,ex));if(uLow.x>0.)c+=vec3(.20,.17,.16)*exp(-pow((vH.y-curve(uLow,abs(vH.x))-.0011)/.0006,2.))*smoothstep(.017,.006,ex);}
`;var md={nagi:{lipY:1.37992,mouthW:.01187,bow:12.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],low:[1.42894,89e-5,.01117,.00239],seam:[1.43165,.00185,.00385,.00109],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.37527,mouthW:.01194,bow:10.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.45251,23e-5,-.00821,.00237],low:[1.43261,.00151,.00852,.00153],seam:[1.43462,.00192,.00308,8e-4],tip:"#d08a4e",shine:"#f3cfa6",cast:"#4a2b22",nape:0},kaya:{lipY:1.37794,mouthW:.0109,bow:8.3,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,gap:0,fold:[1.45217,78e-5,-.0073,.00216],low:[1.43186,.0019,.00729,.0015],seam:[1.434,.0026,.00248,66e-5],tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},$v={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},tx={ren:{bare:{cheek:["#eaa294",.1],lip:["#cf7a70",.5]},day:{cheek:["#e8937f",.17]}}},gd=i=>!!md[i]&&!Fs,Ji=i=>new nt(...[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255)),rh=([i,t])=>{let e=Ji(i);return new qt(e.x,e.y,e.z,t)};function ul(i,t,e){let n={...$v[e],...(tx[t]||{})[e]||{}};i.uLipC.value.copy(rh(n.lip)),i.uChk.value.copy(rh(n.cheek)),i.uLid.value.copy(rh(n.lid)),sh(i,{})}function vd(i,t,e={}){ul(i,t,"bare"),sh(i,e)}var xd=id,ah={fair:{name:"\u3059\u304D\u3068\u304A\u308B\u767D",tone:"#fcebe2",sh:[.99,1,1.03],dew:1.2,mark:[0,0,.12]},rose:{name:"\u8D64\u307F\u306E\u767D",tone:"#fbdcd6",sh:[1,.98,1.01],dew:1,mark:[0,0,.3]},base:{name:"\u307E\u3093\u4E2D\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f9e0d4",sh:[1,1,1],dew:1,mark:[0,0,0]},warm:{name:"\u9EC4\u307F\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f3d2b8",sh:[1.02,.99,.97],dew:.8,mark:[0,0,0]},peach:{name:"\u3064\u3084\u306E\u3042\u308B\u6843\u8272",tone:"#f8d3c2",sh:[1.02,.98,.99],dew:2.2,mark:[0,0,.22]},freckle:{name:"\u305D\u3070\u304B\u3059",tone:"#f8dac8",sh:[1.01,.99,.98],dew:.7,mark:[.15,1.1,.12]},mole:{name:"\u307B\u304F\u308D",tone:"#f8dfd0",sh:[1,.99,1],dew:1,mark:[0,0,.05],mole:[.0405,1.4275,-.0205,1.3775]},tan:{name:"\u590F\u306E\u65E5\u3084\u3051",tone:"#f2cfb8",sh:[.99,.98,.97],dew:1.1,mark:[1,.3,.16]},olive:{name:"\u30AA\u30EA\u30FC\u30D6",tone:"#dfbd97",sh:[1.02,1,.94],dew:.7,mark:[0,0,0]},wheat:{name:"\u3055\u3089\u3055\u3089\u306E\u5C0F\u9EA6\u8272",tone:"#d6a47f",sh:[.99,.98,.98],dew:.1,mark:[0,0,.04]},deep:{name:"\u3064\u3084\u306E\u3042\u308B\u6FC3\u3044\u5C0F\u9EA6\u8272",tone:"#bd8563",sh:[.95,.97,1],dew:1.8,mark:[0,0,0]},brown:{name:"\u6DF1\u3044\u8336",tone:"#8d5b44",sh:[.92,.95,1.02],dew:2,mark:[0,0,0]}},ex={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#f8dccb",mark:[.2,0,.02]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function ch(i,t,e){let n=ah[e]||ex[t]||ah.base,s=Ji(n.tone),r=Ji(ah.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,n.dew==null?1:n.dew),i.uSkSh.value.set(...n.sh||[1,1,1]),i.uMole.value.set(...n.mole||[9,9,9,9])}var fd={none:{name:"\u3064\u3051\u306A\u3044",k:0},brown:{name:"\u306A\u3058\u3080\u8336",ring:"#24140f",mid:"#7a4a2c",lit:"#c98d58",edge:[.5,.12],ray:[0,0],size:1.02,k:.9},rim:{name:"\u9ED2\u3075\u3061",ring:"#120d12",mid:"#6b4230",lit:"#d39a63",edge:[1,.24],ray:[0,0],size:1.06,k:.9},honey:{name:"\u306F\u3061\u307F\u3064",ring:"#5a2f12",mid:"#c98426",lit:"#ffd977",in:["#8a4a18",.5],edge:[.35,.1],ray:[.5,1],size:1.02,k:1},hazel:{name:"\u30D8\u30FC\u30BC\u30EB",ring:"#2b2a18",mid:"#77803c",lit:"#cfcf86",in:["#a4602a",.9],edge:[.6,.13],ray:[.4,1],size:1.02,k:1},green:{name:"\u7070\u307F\u306E\u7DD1",ring:"#16302b",mid:"#5b8f7c",lit:"#c3e2cb",in:["#8a7a4a",.5],edge:[.7,.14],ray:[.45,1],size:1.03,k:1},gray:{name:"\u30B0\u30EC\u30FC",ring:"#23262e",mid:"#7d8894",lit:"#d8e0e6",in:["#6e5a4e",.45],edge:[.75,.15],ray:[.35,1],size:1.03,k:1},blue:{name:"\u96E8\u306E\u9752",ring:"#14284a",mid:"#4a86b8",lit:"#b5e2f4",edge:[.8,.14],ray:[.5,1],size:1.03,k:1},aqua:{name:"\u6C34\u8272",ring:"#0f4a5a",mid:"#3fb3bd",lit:"#c6f7ee",in:["#e2e08c",.45],edge:[.6,.12],ray:[.7,2],size:1.04,k:1},violet:{name:"\u3059\u307F\u308C",ring:"#2a1a4a",mid:"#8468b4",lit:"#dccbf4",edge:[.8,.15],ray:[.6,2],size:1.04,k:1},pink:{name:"\u3055\u304F\u3089\u8336",ring:"#4a1f28",mid:"#b56a72",lit:"#ffd0c8",in:["#8a4a36",.6],edge:[.55,.13],ray:[.5,3],size:1.04,k:1},gold:{name:"\u4E8C\u8272\u306E\u91D1\u3068\u9752",ring:"#132b4c",mid:"#3d7fae",lit:"#aee0f0",in:["#f0b43c",1],edge:[.9,.16],ray:[.8,1],size:1.05,k:1}};function hh(i,t){let e=fd[t]||fd.none,n=s=>Ji(s||"#000000");i.uLn0.value.set(...n(e.ring),e.k),i.uLn1.value.set(...n(e.mid),(e.size||1)-1),i.uLn2.value.set(...n(e.lit),(e.edge||[0])[0]),i.uLn3.value.set(...n((e.in||[])[0]),(e.in||[0,0])[1]),i.uLn4.value.set((e.edge||[0,.1])[1],...e.ray||[0,0],0)}var yd=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,oh=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],lh=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],dd=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],pd=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],nx=i=>i.toFixed(4),Us=(i,t,e,n)=>`const vec${n-e} ${i}[${t.length}]=vec${n-e}[${t.length}](${t.map(s=>`vec${n-e}(${s.slice(e,n).map(nx).join(",")})`).join(",")});`,ix=`${Us("LA",oh,0,3)}${Us("LB",oh,3,6)}${Us("RA",lh,0,3)}${Us("RB",lh,3,6)}${Us("FO",dd,0,4)}${Us("PA",pd,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${oh.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${lh.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${dd.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${pd.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,sx=`${Tr}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uBow,uFull,uGap,uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;${sd}${ld}varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${yd}
${ix}
float gs(float x,float w){x/=w;return exp(-x*x);}
${rd}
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
 float cl=nz(u*2.6+3.),k=dot(normalize(T+nh*((cl-.5)*.17+(st-.5)*.05)),Hh),pk=mix(.4,pow(nz(u*15.+5.),1.6),smoothstep(.9,.3,fw*15.)),wd=.045+.075*nz(u*2.6+11.),e0=.030,sp=smoothstep(-wd*(.60+1.25*pk),-wd*(.60+1.25*pk)+.07,-k)*smoothstep(wd*.55,wd*.55-e0,-k)*(1.-rift);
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
  // \u304F\u3061\u3073\u308B\uFF1A\u5408\u308F\u305B\u76EE\uFF08\u3068\u3058\u305F\u7DDA\uFF09\u304B\u3089\u4E0A\u3068\u4E0B\u3078\u3002\u4E0A\u306F\u5C71\u304C2\u3064\u3001\u4E0B\u306F\u3075\u3063\u304F\u3089\u3002\u4E0B\u304F\u3061\u3073\u308B\u306E\u771F\u3093\u4E2D\u306B\u3064\u3084\u3001\u5408\u308F\u305B\u76EE\u306B\u7D30\u3044\u5F71
  float ly=y-uAtF.x-uBow*x*x,lx=x/uAtF.y,l2=max(0.,1.-lx*lx),up2=(.0037*sqrt(l2)*(.55+.45*l2)*(1.-.24*exp(-lx*lx*42.))+.0001)*uFull,dn2=(.0046*pow(l2,.80)+.0001)*uFull,hy=ly>0.?ly/up2:-ly/dn2,lp=step(abs(lx),1.)*smoothstep(1.06,.80,hy);lp*=step(.3,b.g/uSkin.g);
  {float lg=lp*mix(1.,smoothstep(1.02,.25,hy),uLipF.y),on=step(.001,abs(uLipF.x-1.)+uLipF.y+uLipF.z+uLipF.w);b=mix(mix(b,b*uLipC.rgb*1.12,lp*uLipC.a),dye(b,uLipC.rgb,lg*uLipC.a),on);
   b*=mix(vec3(1.),vec3(.90,.80,.80),lp*step(0.,ly)*.75);b*=mix(vec3(1.),vec3(.86,.74,.74),lp*(1.-step(0.,ly))*smoothstep(.55,1.,hy)*.45);b*=mix(vec3(1.),vec3(.52,.32,.32),exp(-pow(ly/.00052,2.))*smoothstep(1.02,.80,abs(lx))*(.72+.28*smoothstep(.45,.95,abs(lx))));b*=mix(vec3(1.),vec3(.86,.72,.71),gs(x,.0062)*gs(ly+dn2+.0014,.0013)*step(ly,-dn2*.9)*.42);
   b=mix(b,mix(b,vec3(dot(b,vec3(.34))),.35)*1.05,lp*clamp(-uCare2.x,0.,1.)*(.45+.55*step(.55,nz(x*2600.))));
   float gl=uLipF.x*(1.-uLipF.z)*(1.+.9*uCare2.x);gloss+=vec3(.27)*mix(uSkin.g*uSkin.g,.6,clamp(gl-1.,0.,1.))*(.45+uLipC.a)*max(gl,0.)*exp(-pow((x-s*.0016)/(.0042+.0016*clamp(gl-1.,0.,1.)),2.)-pow((ly+dn2*.46)/(.0008+.0004*clamp(gl-1.,0.,1.)),2.));gloss+=vec3(1.,.9,.86)*uLipF.w*lp*1.2*spark(vec2(x,y),.0007,v,.4);}
  if(uFold.x>0.&&uGap>0.){float u=(a-.04475)/.02178,t=u*.5+.5,yf=uFold.x+u*(uFold.y+u*(uFold.z+u*uFold.w))+.0088*uGap*(.62+.5*sin(min(1.,max(t,0.)*1.05)*2.51)),w=.00030+.00034*sin(clamp(t,0.,1.)*3.1416);b=mix(b,b*vec3(.60,.40,.38),smoothstep(w+.0003,w-.0001,abs(y-yf))*smoothstep(-.02,.22,t)*smoothstep(1.10,.88,t)*(1.-smoothstep(.15,.75,uMo.x/.03))*.85);}
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*(1.-step(.001,uLidO.a))*smoothstep(1.,.2,dot(e,e)));${ad}}}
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
${hd}if(eye>.5&&vGw>.1&&uLn0.a>0.){ // \u30AB\u30E9\u30FC\u30B3\u30F3\u30BF\u30AF\u30C8\uFF1A\u3082\u3068\u306E\u7D75\u306E\u660E\u308B\u3055\u3092\u3001\u30EC\u30F3\u30BA\u306E\u8272\u306B\u304A\u304D\u304B\u3048\u308B
 vec2 e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x),lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.62,.80,min(b.r,min(b.g,b.b))),pu=smoothstep(.36,.42,length(e*vec2(1.05,.88)-vec2(0.,.02)));
 vec3 g=mix(uLn0.rgb,uLn1.rgb,smoothstep(.10,.42,lu));g=mix(g,uLn2.rgb,smoothstep(.42,.82,lu));g=mix(g,uLn3.rgb*(.55+.9*lu),uLn3.a*smoothstep(.72,.40,r));
 float w=uLn4.z<1.5?pow(.5+.5*sin(an*26.+2.*sin(an*7.)),2.)*smoothstep(.40,.62,r):uLn4.z<2.5?smoothstep(.10,-.02,abs(r-(.60+.13*abs(sin(an*4.))))-.03):smoothstep(.30,.12,length(vec2(fract(an*2.8648)-.5,(r-.70)*5.)));
 g=mix(g,uLn2.rgb*(.55+.6*lu),uLn4.y*w*.55*smoothstep(1.,.8,r)*(1.-.7*smoothstep(.0,.6,e.y)));g=mix(g,uLn0.rgb,uLn2.a*smoothstep(1.-uLn4.x*1.8,1.-uLn4.x*.5,r));b=mix(b,g,uLn0.a*(1.-wh)*pu);}
if(vGw>.06&&vGw<.1)b=vH.y>1.4650?mix(b,uBrowC.rgb,uBrowC.a):mix(b,uLine.rgb,uLine.a);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
${ud}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function _d(i,t,e,n,s,r=.5){let a=md[i],l={...nd(),...od(i),uLow:{value:new qt(...a.low||[0,0,0,0])},uFold:{value:new qt(...a.fold||[0,0,0,0])},uSeam:{value:new qt(...a.seam||[0,0,0,0])},uGap:{value:a.gap??1},uOpen:{value:0},uSmile:{value:0},uBow:{value:a.bow??6},uFull:{value:a.full??1},uGrip:{value:0},uFig:td(i),uCast:{value:Ji(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new nt(1,1,1)},uSkSh:{value:new nt(1,1,1)},uMole:{value:new qt(9,9,9,9)},uMark:{value:new qt},uLn0:{value:new qt},uLn1:{value:new qt},uLn2:{value:new qt},uLn3:{value:new qt},uLn4:{value:new qt(.1,0,0,0)},uTip:{value:Ji(a.tip)},uShine:{value:Ji(a.shine)},uGaze:{value:new nt},uFace:{value:new qt},uLipC:{value:new qt},uChk:{value:new qt},uLid:{value:new qt},uAtF:{value:new qt(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};ul(l,i,"bare"),ch(l,i),hh(l,"none");let c=`uniform float uSmile;uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);{float cm1=exp(-dot(m/.0075,m/.0075));o.y+=cm1*(uSmile*.0042-uFace.w*.0034);o.x+=s*cm1*uSmile*.0014;o.z-=cm1*uSmile*.0008;}return o*${s.toFixed(4)};}uniform vec4 uLineS;vec3 wing(){if(glow<.07||glow>.1||uLineS.x<.001)return vec3(0.);vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471);float k=max(0.,abs(q.x)-.0672);return q.y>1.4640?vec3(0.):vec3(sign(q.x)*.95,.62,-.75)*k*uLineS.x*${s.toFixed(4)};}
`,o=v=>v.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+wing()+(");return{mat:new Te({uniforms:Object.assign({},t.uniforms,ze,e,l),side:Le,fragmentShader:sx,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;varying vec2 vEv;`+Md(o(t.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${(a.lipY+.0018).toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`).replace(/\}\s*$/,cd+"}")}),U:l}}var rx=ed+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,Md=i=>i.replace("vec3 place(){",rx+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function bd(i,t){let e=i.attributes.glow,n=[];for(let a=0;a<e.count;a+=3){let l=e.getX(a);l>.06&&l<.1&&n.push(a,a+1,a+2)}let s=new Ke;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new we(s,new Te({uniforms:t.mat.uniforms,side:Le,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+t.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+t.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function Ad(i,t,e,n=1,s={}){let r=i.material,a=new we(i.geometry,new Te({side:Ie,uniforms:Object.assign({},r.uniforms,ze,t,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+Md(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${Tr}${yd}uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;if(vT<0.&&vH.z>.04&&(abs(vH.x)<.021&&abs(vH.y-1.380)<.013||abs(abs(vH.x)-.041)<.0245&&abs(vH.y-1.441)<.0135))discard;${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var Cd=window.LightJoints,uh=window.LightGait,Os=window.LightStride,ax=window.LightStand,fl=window.LightWeight,ji=window.LightPeople,mh=window.TriCore,Un=window.TriBike,Ir=window.TriSwim,Pr=window.TriBody,wn=window.TriMuscle,ox={...If,...zf},lx={...Lf,...kf},cx={...Pf,...Hf},{clamp:rn,mix:ml,ss:fh,soft:MA,sub:Lr,add:dh,len:dl,reach:hx,norm:Sd,lerp:wd}=mh,ux={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Of},Td=[["L","left",1],["R","right",-1]],ph=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?ml(r,a,e):a.map((l,c)=>ml(r[c],l,e))}return n};ji.TABLE.asa=ji.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in rl)ji.TABLE[i]={body:{...rl[i]},...Uf[i]},Pr.MADE[i]=Nf[i];var gh=i=>Object.assign({},ji.get(i,"body"),Pr.BASE,Pr.MADE[i]);function Ed(i,t){let e=Object.assign(gh(i),t||{});return Object.assign(ji.TABLE[i].body,e,Pr.girths(e)),Pr.body(e)}async function Rd(i){let t=await wf(i),e={};for(let n of t.ids)e[n]=Ed(n);return{ids:t.ids,body:n=>e[n],flesh:gh,shape:(n,s)=>e[n]=Ed(n,s),make:n=>vx(t,n,e[n])}}var fx=(i,t,e,n,s,r)=>{if(!al[i])return ax.joints(i==="asa"?"rina":i,t,e,n);let a=ji.sway(r&&$c[i]?Object.assign({},al[i],$c[i]):al[i],i,n),l=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*e],br:.25*e});if(s){let c=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,o=s.f.shrug;l.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*o],l.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],l.pdrop=a.pdrop*(1+.25*c),l.hy=a.hy+s.hx,l.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*o],l.br=.35*s.breath+.9*o;for(let d of r?["aL","fL"]:["aL","aR","fL","fR"])l[d]=[a[d][0]*(1+.05*s.breath-.35*o),a[d][1],a[d][2]+.012*c+(d[0]==="f"?.12:.05)*o]}return Cd.joints({q:l,yaw:t,bank:0},[0,0,0])},dx=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,px=`${Tr}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Fs?"":`{${dx}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,pl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],mx=i=>{i=rn(i,2,6.5);let t=0;for(;t<pl.length-2&&i>pl[t+1][0];)t++;let[e,n]=pl[t],[s,r]=pl[t+1];return Math.min(1,ml(n,r,(i-e)/(s-e))/Os.stepLen(i))},gx=i=>(i.aR=Sd(wd(i.aR,[-.34,-.9,-.26],.68)),i.fR=Sd(wd(i.fR,[-.16,-.3,.94],.68)),i);function vx(i,t,e){let n=i.make(t),s=n.h,r=new bn,a=new Float32Array(wn.N*2),l={uInk:{value:new se(1,1,1)},uBg:ze.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new se(1,.36,.12)},uAct:{value:a}},c=gh(t),o=n.body.geometry.toNonIndexed(),d=o.attributes.position,v=d.count,u=o.attributes.si.array,f=o.attributes.sw.array,m=o.attributes.normal.array,A=o.attributes.mu.array,g=n.U.uLo.value,h=n.U.uSz.value,y=new Float32Array(v*3);for(let B=0;B<v;B++){let K=0;for(let ht=1;ht<4;ht++)f[B*4+ht]>f[B*4+K]&&(K=ht);let et=g.x+d.getX(B)*h.x,st=g.y+d.getY(B)*h.y,V=g.z+d.getZ(B)*h.z,it=o.attributes.sway.array[B]>0,[q,tt]=it?[0,0]:wn.where(et,st,V,m[B*3+2]/127,m[B*3+1]/127,jn[u[B*4+K]]);y[B*3]=B%3,y[B*3+1]=q+(et<0?wn.N:0),y[B*3+2]=tt,q===8&&tt>0&&(A[B*4]=(et>0?0:4)+3,A[B*4+1]=Math.round(tt*127))}o.setAttribute("cm",new Be(y,3)),o.deleteAttribute("line");let S=n.body.material,b=gd(t)?_d(t,S,l,wn.N*2,Bs[t]||.9,rn(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,M=b?b.mat:new Te({uniforms:Object.assign({},S.uniforms,ze,l),side:Le,fragmentShader:px,vertexShader:`attribute vec3 cm;uniform float uAct[${wn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Bs[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Bs[t]?".036":".055")+",q.z)*step("+(Bs[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),x=new we(o,M);x.frustumCulled=!1,r.add(x),b&&r.add(Ad(n.line,{},Bs[t]||.9,b.U.uNape.value,b.U),bd(o,b));let p=b?$f(t,t.charCodeAt(0)+t.length):null,_={color:new se(1,1,1)},R=new Ho(Vf);r.add(R.mesh),R.mesh.visible=!1;let E=new se,L=uh.create({},s),z=Os.create(ox[t]||{},s),N=fl.create(ux[t],ji.get(t,"wear")),G=wn.create(),D=Un.create(lx[t],s),U=Ir.create(cx[t],s),O=z.st.len||1;Os.stand(z,0),Os.go(z);let X=0,W=2,J="",$=0,I={k:0},C=new nt,P=B=>n.bone(B,C).toArray(),k=(B,K,et)=>Cd.joints({q:B,yaw:K,lo:B.lo,bank:-(et||0)},[0,0,0]),j=rl[t]?3:2;function Q(B,K,et,st){let V=dh(K,B.hiL.map((tt,ht)=>(tt+B.hiR[ht])/2*s)),it={dt:0,bb:et.bb,wind:et.wind,lid:et.lid,blink:et.blink,smile:et.smile},q=K;for(let tt=0,ht=st?j:1;tt<ht;tt++){n.set(B,q,it);let gt=P("leftUpperLeg"),ct=P("rightUpperLeg");if(q=q.map((Mt,vt)=>Mt+V[vt]-(gt[vt]+ct[vt])/2),st)for(let[Mt,vt]of Td){let bt=P(vt+"UpperArm"),Nt=P(vt+"LowerArm"),Ut=P(vt+"Hand"),H=V.map((he,Xt)=>he-(gt[Xt]+ct[Xt])/2),Et=dh(bt,H),kt=Lr(B["el"+Mt],B["sh"+Mt]),[Jt,_t]=hx(Et,st[Mt],dl(Lr(Nt,bt)),dl(Lr(Ut,Nt)),kt);B["el"+Mt]=dh(B["sh"+Mt],Jt,.25),B["fd"+Mt]=_t}}return n.set(B,q,et),q}{let B=[0,1].map(K=>{let et=Un.create({},s);for(let ht=0;ht<90;ht++)Un.step(et,{v:9,lean:K},.05);let st=Un.body(et,Un.pose(et),{unit:1,at:[0,0,0]});Q(st,[0,0,0],{dt:0});let V=P("leftUpperArm"),it=P("rightUpperArm"),q=P("leftLowerArm"),tt=P("leftHand");return{sh:[(V[0]-it[0])/2/s,((V[1]+it[1])/2-Un.GEOM.bb)/s,(V[2]+it[2])/2/s],ua:dl(Lr(q,V))/s,fa:dl(Lr(tt,q))/s}});Un.tune(D,B[0].sh,B[1].sh,B[0].ua,B[0].fa)}return{id:t,root:r,look:l,bikeMat:_,dressy:!!b,makeup:B=>b&&ul(b.U,t,B),skin:B=>b&&ch(b.U,t,B),lens:B=>b&&hh(b.U,B),cosme:B=>b&&vd(b.U,t,B),care:B=>b&&xd(b.U,B),body:e,act:G.act,bike:D,run:z,get hit(){return J},get stroke(){return U.ph},head:()=>n.bone("head"),bone:B=>n.bone(B),set(B,K,et){J="";let st=B.yaw,V=Math.sin(st),it=Math.cos(st),q=[B.x,B.y,B.z];X+=((B.air?1:0)-X)*(1-Math.exp(-et/.07)),(W-=et)<-.14&&(W=2+Math.random()*3);let tt={dt:et,wind:[0,0,0],blink:W<0?1:0,lid:W<0?1:0,smile:B.joy?.7:.15,mouth:0,ef:0};if(R.mesh.visible=B.mode==="bike"&&!B.ride,p){let ht=null;if(B.look){let Nt=n.bone("head",C),Ut=B.look[0]-Nt.x,H=B.look[1]-Nt.y-.06,Et=B.look[2]-Nt.z,kt=Math.atan2(Ut*Math.cos(st)-Et*Math.sin(st),Ut*Math.sin(st)+Et*Math.cos(st));ht=[rn(kt,-.95,.95),rn(Math.atan2(H,Math.hypot(Ut,Et)),-.4,.4)]}let gt=p.step(et,B.feel,ht,B.v>.5?1:0,B.body),ct=gt.f,Mt=b.U;tt.blink=tt.lid=Math.max(gt.blink,.42*ct.squint);{let Nt=Math.max(gt.smile,B.joy?.85:0),Ut=rn((Nt-.45)/.35,0,1),H=Ut*Ut*(3-2*Ut);Mt.uSmile.value=Nt*(1-H)*1.5,tt.smile=Nt*H}tt.bb=gt.breath*1.1;let vt=rn((gt.x-gt.hx)*1.5,-1,1),bt=rn((gt.y-gt.hy)*2.4,-1,1);Mt.uGrip.value=B.hold?1:0;{let Nt=.02+.09*ct.sad;Mt.uIrL.value.set(Nt*Math.sin(K*1.1),.5*Nt*Math.cos(K*1.7))}Mt.uOpen.value=rn(tt.smile*4,0,1),Mt.uGaze.value.set(.0046*vt,.003*bt,-.007*rn(tt.blink*2-1,0,1)),Mt.uFace.value.set(ct.brow-.35*ct.squint+.06*gt.breath,ct.knit+.3*ct.squint,ct.squint+.5*tt.smile,ct.sad)}if(B.ride){let ht=B.go||0;tt.wind=[-V*ht*.035,.012*ht,-it*ht*.035],B.ride.kind==="scooter"?Q(Qf(mh,s,B),q,tt,B.ride.hands):Q(Jf(mh,s,B),q,tt),wn.rest(G,et)}else if(B.mode==="bike"){let ht=Math.tan(rn(B.tilt||0,-1,1)),gt=!B.coast&&!B.air&&!B.dash&&ht>(I.k>.5?.04:.08)&&B.v<9&&B.v>.8?1:0;I.k=gt,Un.step(D,{v:B.v,lean:B.dash?1:0,stand:gt,coast:B.coast,air:B.air},et);let ct=Un.pose(D),Mt={yaw:st,bank:B.bank||0,slope:ht},vt=Un.body(D,ct,{unit:1,at:[0,0,0],...Mt}),bt=Un.parts(D,{at:q,...Mt});tt.wind=[-V*B.v*.035,.012*B.v,-it*B.v*.035],Q(vt,q,tt,{L:bt.wristL,R:bt.wristR}),wn.rest(G,et);let Nt=_.color.getRGB(E,Qe).toArray(),Ut=l.uInk.value.toArray();R.begin(),Wf(R,bt,0,Nt,Ut.map((H,Et)=>ml(H,Nt[Et],.45)),!Fs),R.end()}else if(B.mode==="swim"){let ht=Math.sin(K*1.7)*.05;B.dash&&!U.one&&U.push<.6&&Ir.pull(U),Ir.step(U,{v:B.v,under:B.surf?0:1,push:B.dash?1:rn(B.v/3.4,0,.85)},et);let gt=fh(U.sp),ct=Ir.body(U,Ir.pose(U,{}),{unit:1,at:[0,0,0],yaw:st,pitch:B.pitch||0,bank:B.bank||0});U.hit&&B.surf&&(J=U.hit),tt.wind=[-V*B.v*.05+it*ht,.07*(1-gt)-(B.vy||0)*.05,-it*B.v*.05-V*ht],Q(ct,q,tt),wn.rest(G,et)}else{let ht=B.v,gt=fh((ht-1.9)/.9),ct=et?(ht-$)/et:0;$=ht,uh.step(L,Math.min(ht,2.4),et,B.slope||0),z.st.len=O*mx(Math.max(ht,2.2)),Os.step(z,{v:Math.max(ht,2.2),a:rn(B.acc==null?ct:B.acc,-5,5),slope:B.slope||0},et),!B.air&&ht>.4&&(J=ht>2.2?z.hit:L.hit);let Mt=B.hold?gx:Ut=>Ut,vt=gt<1?k(Mt(uh.pose(L,Math.sin(K*1.7)*.4)),st):null;if(gt>0){let Ut=Os.pose(z,{dig:rn((ht-4.5)/3.5,0,.55)});B.air&&(z.load=0),fl.body(N,z,Ut,et);let H=k(Mt(Ut),st,B.bank);vt=vt?ph(vt,H,gt):H}let bt=rn(1-ht/.5,0,1);bt>0&&(vt=ph(vt,fx(t,st,Math.sin(K*1.7),K,p,B.hold),bt)),X>.01&&(vt=ph(vt,k(cl(B.vy||0,K),st),fh(X))),B.air||gt<=0?wn.rest(G,et):wn.step(G,z,et,{acc:B.acc||0,slope:B.slope||0});let Nt=z.v;z.v=ht/s,fl.soft(N,z,vt,st,et),z.v=Nt,Td.forEach(([Ut],H)=>{let Et=G.act[Ut],kt=N.mu,Jt=fl.P.bulge;kt[H*4][0]=Jt[0]*Et[1]*c.muL,kt[H*4+1][0]=Jt[1]*Et[2]*c.muL,kt[H*4+2][0]=Jt[2]*Et[3]*c.muL,kt[H*4+3][0]=.006*Et[8]*c.muU}),tt.weight=N,n.set(vt,q,tt)}this.lid=tt.lid,a.set(G.act.L,0),a.set(G.act.R,wn.N)}}}var xe=(i,t,e)=>Math.max(t,Math.min(e,i)),On=(i,t,e)=>i+(t-i)*e,zs=i=>(i=xe(i,0,1),i*i*(3-2*i)),ke=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e/n)),Me=(i,t,e,n,s,r)=>({sense:i,force:t,speed:e,settle:n,move:s,fit:r??.2+.55*s}),xx={nagi:Me(.85,.3,.15,.2,.35,.6),ren:Me(.55,.9,.9,.85,.9,.7),kaya:Me(.6,.15,.6,.25,.75,.9),chika:Me(.5,.6,.8,.6,.95),w20b:Me(.7,.35,.4,.4,.4),w20c:Me(.65,.75,.95,.7,.6),aki:Me(.5,.55,.75,.9,.7),mio:Me(.6,1,.95,.9,.9),saki:Me(.4,.3,.4,.6,.55),tomo:Me(.8,.4,.5,.3,.65),shino:Me(.45,.4,.25,.85,.35),ritsu:Me(.75,.15,.5,.7,.5),maki:Me(.7,.85,.85,.75,.8),taku:Me(.65,.85,.9,.5,.75),sou:Me(.6,.25,.2,.35,.5),kai:Me(.95,.95,.95,.95,.45),sapano:Me(.55,.45,.7,.6,.8),kenaso:Me(.6,.35,.35,.15,.3),tebido:Me(.35,.6,.6,.4,.6),modaso:Me(.9,.3,.6,.3,.4),pinamo:Me(.6,.65,.7,.5,.7),bometo:Me(.25,.6,.8,.9,.8),nopamo:Me(.7,.2,.35,.4,.3),sepido:Me(.85,.45,.7,.15,.55)},yx=Me(.55,.5,.55,.5,.5,.45);function _x(i,t,e=0){let n=Math.max(0,i)*60,s=e<0?Math.max(e,-.1)*.4:Math.min(e,.4);if(t==="ride")return 1.5;if(t==="bike")return Math.max(0,.16*i*i+.6*i+(i>.5?.6*n*Math.max(0,s):0));if(t==="swim")return i<.1?5:8+14*Math.pow(i,1.6);let r=.1*n+1.8*n*s,a=.2*n+.9*n*s;return Math.max(0,On(r,a,zs((i-1.8)/.6)))}var Mx=[1.5,2,2.5,3,4];function Id(i,t={}){let e=xx[i]||yx,n=Math.abs(((t.seed||1)*7919+[...String(i)].reduce((f,m)=>f*31+m.charCodeAt(0)|0,7))%2147483646)+1,s=()=>(n=n*16807%2147483647)/2147483647;for(let f=0;f<4;f++)s();let r=t.body&&t.body.height||1.6,a={max:38+20*e.fit,rest:72-16*e.fit,top:186,rate:15.5-2.5*e.fit+(s()-.5)*1.5,rateMax:(38+16*e.fit)*(.88+.3*s()),vt:.5*Math.pow(r/1.6,2),vtMax:1.95*Math.pow(r/1.6,3),up:46-28*e.fit,cad:.95+.1*s(),lock:s()<11/14};a.bend=(a.vtMax/a.vt-1.8)/(.8*a.vtMax/a.vt);let l={beat:a.rest,mean:a.rest,pulse:s(),beats:0,breath:a.rate,lung:0,depth:0,flow:0,effort:0,rib:0,belly:0,shoulder:0,mouth:0,flush:0,swell:0,calm:1,deep:!1,step:0},c={quick:0,hr:0,fast:0,slow:0,debt:0,warm:0,N:0,J:0,j:0,hush:0,ease:0,S:0,mid:0},o={ph:s(),T:60/a.rate,duty:.4,from:0,to:a.vt,vol:0,vt:a.vt,hold:0,deep:0,ratio:0,S0:0,S1:null,gasp:!1,sigh:60+200*s(),out:0};function d(f,m){o.ph=0,o.from=o.vol,o.gasp=!1;let A=m,g=f.talk&&A<.4,h=a.rate+(a.rateMax-a.rate)*(.35*A+.65*A*A)+5*c.N*(1-A)+1.5*c.warm,y=a.vt+(a.vtMax-a.vt)*Math.pow(xe(A/.65,0,1),.85);y*=1-.2*c.N*(1-A),h*=On(1,.97,c.hush);let S=.1*(1-.7*A)*(1-.6*c.hush);h*=1+S*(s()*2-1),y*=1+S*(s()*2-1),o.duty=On(.4,.48,A),g&&(h=11+3*s(),y*=1.35,o.duty=.2),!o.deep&&c.N>.3&&!(f.tense>.3)&&A<.3&&s()<.12+.3*e.settle&&(o.deep=3),l.deep=!1,o.deep>0&&!g?(o.deep--,l.deep=!0,h=Math.max(6,h*On(.42,.75,xe(A*2,0,1))),y=Math.min(a.vtMax,Math.max(y*1.2,.62*a.vtMax)),o.duty=.42):o.sigh<0&&A<.3&&!g&&(o.sigh=150+260*s(),y=Math.min(a.vtMax,y*2),h*=.75);let b=f.sps;if(o.ratio=0,b&&a.lock&&!l.deep){let M=b*60/h,x=_=>Math.abs(Math.log(_/M)),p=o.last&&x(o.last)<.16?o.last:Mx.reduce((_,R)=>x(R)<x(_)?R:_);if(x(p)<.22){o.ratio=o.last=p,o.S0=o.S1!=null&&Math.abs(c.S-o.S1)<.2?o.S1:c.S,o.S1=Math.round((o.S0+p)*2)/2;let _=b*60/(o.S1-o.S0);y=Math.min(a.vtMax,y*xe(h/_,.85,1.2)),h=_}}else o.last=0;o.T=60/h,o.vt=y,o.to=y}let v={id:i,P:e,B:a,q:c,s:l,startle:(f=1)=>{f=xe(f,0,1),c.J=Math.max(c.J,f),c.N=Math.max(c.N,.35*f*e.sense),o.from=o.vol,o.ph=0,o.gasp=!0,o.ratio=0,o.to=Math.max(o.vol,a.vt*(.9+.9*f)),o.duty=.3,o.T=1.3,o.hold=.35+.5*f,o.deep=0},tense:(f=1)=>{v.push=Math.max(v.push||0,xe(f,0,1))},deep:(f=3)=>{o.deep=xe(Math.round(f),0,8)},relief:()=>{v.push=0,c.N*=.45,c.ease=1,o.deep=0,o.sigh=-1},step:(f,m={})=>{f=xe(+f||0,0,60);for(let A=Math.ceil(f/.5),g=0;g<A;g++)u(f/A,m);return l},save:()=>({q:{...c},mean:l.mean}),load:f=>{if(f&&f.q)for(let m in c)Number.isFinite(f.q[m])&&(c[m]=f.q[m])}};function u(f,m){let A=Number.isFinite(m.v)?Math.max(0,m.v):0,g=m.mode||"run",h=xe(m.hot||0,0,1),y=m.sleep?1:0,S=xe(_x(A,g,m.slope||0)/(a.max-3.5),0,1),b=y||m.sit||g!=="run"?0:.03,M=Math.max(S,b);c.debt=ke(c.debt,xe((M-.5)*2,0,1),f,M>.5?120:190),c.warm=ke(c.warm,h*(.3+.7*M),f,M>.3?900:400),c.hush=ke(c.hush,y,f,240);let x=M+.35*c.debt*(1-M);c.quick=ke(c.quick,x,f,5),c.hr=ke(c.hr,c.quick,f,c.quick>c.hr?a.up:42-12*e.fit+130*c.debt);let p=v.push||0;p&&(v.push=ke(p,0,f,25),v.push<.03&&(v.push=0));let _=Math.max(xe(m.tense||0,0,1),p);c.N=ke(c.N,_,f,_>c.N?On(22,3,e.speed):On(170,35,e.settle)*(l.deep?.35:1)*(1-.6*c.ease)),c.J=ke(c.J,0,f,On(14,5,e.settle)),c.j=ke(c.j,c.J,f,c.J>c.j?1:2.5),c.ease=ke(c.ease,0,f,40),c.fast=ke(c.fast,M,f,M>c.fast?2.5:4),c.slow=ke(c.slow,M+.3*c.debt*(1-M),f,M>c.slow?35:32+60*c.debt);let R=xe(.55*c.fast+.45*c.slow,0,1);o.sigh-=f;let E=g==="run"&&A>2.2,L=0;if(m.sps=0,E){let I=a.cad*(150+8*A)/120;if(Number.isFinite(m.stride)){o.seen==null&&(o.ratio=0);let C=m.stride-(o.seen==null?m.stride:o.seen);L=C<0||C>1+3*f?I*f:C,o.seen=m.stride}else L=I*f;c.S+=L,o.sps=ke(o.sps||I,f>0?L/f:I,f,1),m.sps=o.sps}else o.seen=null,o.sps=0,o.ratio&&(o.ratio=0,o.T=Math.max(.8,o.T));E&&Number.isFinite(m.stride)&&(c.S=Math.floor(c.S)+(m.stride%1+1)%1+(Math.abs((m.stride%1+1)%1-(c.S-Math.floor(c.S)))>.5?(m.stride%1+1)%1<.5?1:-1:0)),o.hold>0&&o.gasp&&o.ph>=o.duty?o.hold-=f:o.ph=o.ratio?Math.max(o.ph,(c.S-o.S0)/(o.S1-o.S0)):o.ph+f/o.T,o.ph>=1&&d(m,R);let z=On(.18,.02,xe(R*2.5,0,1)),N=o.vol,G=o.ph<o.duty?zs(o.ph/o.duty):1-zs((o.ph-o.duty)/(1-o.duty-z));o.vol=o.ph<o.duty?On(o.from,o.to,G):o.to*G;let D=f>0?(o.vol-N)/f:0,U=60/o.T,O=27*Math.pow(6/Math.max(6,U),1.6)*xe(o.vt/(.5*a.vtMax),.7,1.1)*Math.pow(1-c.hr,3)*(1-.5*c.N);c.mid=ke(c.mid,G-.42,f,.7),l.mean=a.rest+(a.top-a.rest)*xe(c.hr,0,1)+(4+24*c.hr)*c.warm-4*c.hush*(1-c.hr)+(m.talk?4:0)*(1-c.hr)+(26*(.6+.8*e.sense)*c.N+(7+13*e.sense)*c.j-3*c.ease)*(1-c.hr),l.mean=Math.min(l.mean,a.top),l.beat=xe(l.mean+O*c.mid,45,a.top);let X=l.pulse+l.beat/60*f;l.beats+=Math.floor(X),l.pulse=X%1;let W=I=>(1+a.bend)*I/(a.vt+a.bend*I),J=xe((o.vt-a.vt)/(a.vtMax-a.vt),0,1);l.breath=U,l.effort=R,l.lung=xe(o.vol/a.vtMax,0,1),l.depth=ke(l.depth,J,f,.8),l.flow=xe(D/(a.vtMax*2.2),-1,1),c.c=ke(c.c==null?.45:c.c,.45*W(o.vt),f,1.5),l.swell=xe(W(o.vol)-c.c,-1,1.6);let $=y?1:0;l.rib=xe(l.lung*On(1.06,.75,$),0,1),l.belly=xe(l.lung*On(.94,1.25,$),0,1),l.shoulder=xe(l.lung*zs((Math.max(l.depth*.5,R)-.3)/.6)+.35*c.j*e.force,0,1),l.mouth=ke(l.mouth,xe(Math.max(zs((R-.4)/.45)*(.55+.45*Math.abs(l.flow)),.4*c.j,l.deep&&D<0?.25:0),0,1),f,.18),l.flush=ke(l.flush,xe(.8*zs((c.hr-.25)/.6)+.35*c.warm+.2*c.N*e.force,0,1),f,50),l.calm=1-c.N,l.step=o.ratio}return v.step(.01,{}),v}var Ld=i=>i.effort>.75?"\u606F\u304C\u306F\u305A\u3093\u3067\u3001\u53E3\u3067\u606F\u3092\u3057\u3066\u3044\u308B":i.effort>.45?"\u606F\u304C\u4E0A\u304C\u3063\u3066\u3044\u308B":i.deep?"\u6DF1\u304F\u606F\u3092\u3057\u3066\u3044\u308B":i.effort>.22?"\u5C11\u3057\u606F\u304C\u306F\u305A\u3093\u3067\u3044\u308B":i.calm<.65?"\u3069\u304D\u3069\u304D\u3057\u3066\u3044\u308B":"\u9759\u304B\u306B\u606F\u3092\u3057\u3066\u3044\u308B";var be=i=>document.getElementById(i),xl=new URLSearchParams(location.search),Dr=(i,t,e)=>Math.max(t,Math.min(e,i)),gn={nagi:["\u30CD\u30BB\u30DE","#257de0"],ren:["\u30D3\u30E2\u30CA","#f47230"],kaya:["\u30AB\u30D4\u30DE","#00b894"]},_h={stand:["\u7ACB\u3064",0],walk:["\u6B69\u304F",1.4],run:["\u8D70\u308B",2.8],fast:["\u901F\u304F\u8D70\u308B",4]},Ki=[["stand",20],["run",100],["stand",150]],gl=270,Hs=.25,Wt={who:gn[xl.get("who")]?xl.get("who"):"nagi",act:"stand",hot:!1,hill:!1,speed:1,auto:0,yaw:-.5,pitch:.04,zoom:1},Ee={},Br={},Ce={t:[],act:[],beat:{},breath:{}},Zn=[],an=0,Pd=0,xh=0,yh=0,Fr=null,Dd=0;for(let i in gn)Ee[i]=Id(i,{seed:5}),Ee[i].step(30,{}),Ce.beat[i]=[],Ce.breath[i]=[],Ee[i].soft=Ee[i].s.breath;var ks=new Oo({canvas:be("cv"),antialias:!0,alpha:!0,preserveDrawingBuffer:xl.has("still")}),Mh=new er,Zi=new Je(24,1,.05,60);ks.setClearColor(0,0);Zi.layers.enable(1);var Bd=new we(new Gi(.78,.6).rotateX(-Math.PI/2),new Te({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU;void main(){gl_FragColor=vec4(.10,.20,.34,.42*smoothstep(1.,.05,length(vU)));}"}));Bd.position.y=.003;Mh.add(Bd);ze.uBg.value.setRGB(.9,.95,.97);ze.uTop.value.setRGB(.8,.9,.96);ze.uFog.value=0;ze.uDay.value=1;ze.uKeep.value=0;ze.uSun.value.set(.5,.72,.62).normalize();ze.uSunC.value.set(.5,.46,.38);ze.uSkyC.value.set(.66,.7,.76);ze.uGndC.value.set(.5,.5,.48);function Nd(i){let t=i*Wt.speed;if(an+=t,Pd+=i,Wt.auto>0||Wt.auto===0&&Wt.on){Wt.auto+=t;let a=Wt.auto,l=0;for(;l<Ki.length-1&&a>Ki[l][1];)a-=Ki[l++][1];Wt.act!==Ki[l][0]&&(Wt.act=Ki[l][0],di()),l===Ki.length-1&&a>Ki[l][1]&&(Wt.on=!1,Wt.auto=0,di())}let e=_h[Wt.act][1],n={v:e,slope:Wt.hill?.08:0,hot:Wt.hot?1:0},s=Br[Wt.who];for(let a in Ee){let l=Ee[a];l.step(t,a===Wt.who&&s&&Wt.speed===1&&e>2.2?{...n,stride:s.run.ph}:n),l.soft+=(l.s.breath-l.soft)*(1-Math.exp(-t/2))}if(an>=yh){yh=an+Hs,Ce.t.push(an),Ce.act.push(Wt.act);for(let a in Ee)Ce.beat[a].push(Ee[a].s.beat),Ce.breath[a].push(Ee[a].soft);for(;Ce.t[0]<an-gl;){Ce.t.shift(),Ce.act.shift();for(let a in Ee)Ce.beat[a].shift(),Ce.breath[a].shift()}}let r=Ee[Wt.who].s;for(Zn.push([an,r.swell,r.beats]);Zn[0][0]<an-20*Wt.speed;)Zn.shift();s&&s.set({mode:"run",x:0,y:0,z:0,yaw:0,v:e,vy:0,bank:0,pitch:0,tilt:0,surf:0,slope:n.slope,coast:!1,body:r,feel:{brow:Ee[Wt.who].q.j*.9,knit:Ee[Wt.who].q.N*.4,tire:0}},Pd,Math.max(i,.001))}function Ud(){let i=be("stage").clientWidth,t=be("stage").clientHeight,e=Math.min(2,devicePixelRatio||1);(ks.domElement.width!==Math.floor(i*e)||ks.domElement.height!==Math.floor(t*e))&&(ks.setPixelRatio(e),ks.setSize(i,t,!1),ze.uRes.value.set(i/2,t/2),ze.uPx.value=.62);let n=i/t,s=Math.max(1.84,1.05/n),r=s/2/Math.tan(Zi.fov*Math.PI/360)*Wt.zoom,a=Math.cos(Wt.pitch),l=.8+.42*Dr((1-Wt.zoom)/.5,0,1);Zi.aspect=n,Zi.position.set(Math.sin(Wt.yaw)*a*r,l+Math.sin(Wt.pitch)*r,Math.cos(Wt.yaw)*a*r),Zi.lookAt(0,l,0),Zi.updateProjectionMatrix(),ks.render(Mh,Zi)}var yl="#16324a",vl="#4d6475",Od="#dbe5e9",bx="#e8eff2",zd='system-ui,-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif';function kd(i){let t=i.clientWidth,e=i.clientHeight,n=Math.min(2,devicePixelRatio||1);(i.width!==Math.round(t*n)||i.height!==Math.round(e*n))&&(i.width=Math.round(t*n),i.height=Math.round(e*n));let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),s.clearRect(0,0,t,e),s.font=`13px ${zd}`,s.lineJoin=s.lineCap="round",[s,t,e]}function Fd(i,t,e,n,s){let[r,a,l]=kd(i),c=34,o=98,d=8,v=24,u=M=>c+(a-c-o)*(1-(an-M)/gl),f=M=>d+(l-d-v)*(1-(M-e)/(n-e)),m=Ce.t;if(!m.length)return;for(let M=0,x=-1;M<=m.length;M++){let p=M<m.length&&Ce.act[M]!=="stand";if(p&&x<0&&(x=M),x>=0&&(!p||Ce.act[M]!==Ce.act[x])){let _=u(m[x]),R=u(m[Math.min(M,m.length-1)]),E=_h[Ce.act[x]][0];r.fillStyle=bx,r.fillRect(_,d,R-_,l-d-v),r.fillStyle=vl,r.textAlign="left",r.textBaseline="top",r.measureText(E).width+10<R-_&&r.fillText(E,_+5,d+4),x=p?M:-1}}r.lineWidth=1,r.textBaseline="middle";for(let M of s)r.strokeStyle=Od,r.beginPath(),r.moveTo(c,f(M)),r.lineTo(a-o,f(M)),r.stroke(),r.fillStyle=vl,r.textAlign="right",r.fillText(M,c-6,f(M));r.textAlign="center",r.textBaseline="bottom",r.fillStyle=vl;for(let M=0;M<=gl/60;M++){let x=u(an-M*60);r.fillText(M?`${M}\u5206\u524D`:"\u3044\u307E",Dr(x,c+12,a-o),l-4)}let A=Object.keys(gn).sort((M,x)=>(M===Wt.who)-(x===Wt.who));r.save(),r.beginPath(),r.rect(c,0,a-c-o+6,l),r.clip();for(let M of A){let x=t[M];r.strokeStyle=gn[M][1],r.lineWidth=M===Wt.who?3:1.75,r.beginPath(),x.forEach((p,_)=>{let R=u(m[_]),E=f(Dr(p,e,n));_?r.lineTo(R,E):r.moveTo(R,E)}),r.stroke()}r.restore();let g=m.length-1;if(Fr!=null){let M=an-gl*(1-Dr((Fr-c)/(a-c-o),0,1));for(g=0;g<m.length-1&&m[g]<M;)g++;r.strokeStyle=yl,r.lineWidth=1,r.beginPath(),r.moveTo(u(m[g]),d),r.lineTo(u(m[g]),l-v),r.stroke()}let h=Object.keys(gn).map(M=>({id:M,v:t[M][g],y:f(Dr(t[M][g],e,n))})).sort((M,x)=>M.y-x.y),y=18;for(let M=1;M<3;M++)h[M].y0=h[M].y;let S=-99;for(let M of h)M.l=Math.max(M.y,S+y),S=M.l;if(S-(l-v-4)>0){let M=l-v-4;for(let x of h.reverse())x.l=Math.min(x.l,M),M=x.l-y}for(let M of h){let x=u(m[g]);r.fillStyle="#fff",r.beginPath(),r.arc(x,M.y,6,0,7),r.fill(),r.fillStyle=gn[M.id][1],r.beginPath(),r.arc(x,M.y,4,0,7),r.fill(),r.fillRect(a-o+10,M.l-5,10,10),r.fillStyle=yl,r.textAlign="left",r.textBaseline="middle",r.font=`${M.id===Wt.who?"700 ":""}13px ${zd}`,r.fillText(`${gn[M.id][0]} ${Math.round(M.v)}`,a-o+24,M.l)}}function Ax(){let[i,t,e]=kd(be("wave")),n=34,s=98,r=20*Wt.speed,a=c=>n+(t-n-s)*(1-(an-c)/r),l=c=>10+(e-40)*(1-(c+.75)/2.05);i.strokeStyle=Od,i.lineWidth=1,i.beginPath(),i.moveTo(n,e-16),i.lineTo(t-s,e-16),i.stroke(),i.strokeStyle=gn[Wt.who][1],i.lineWidth=3,i.beginPath(),Zn.forEach(([c,o],d)=>{d?i.lineTo(a(c),l(o)):i.moveTo(a(c),l(o))}),i.stroke(),i.fillStyle=yl;for(let c=1;c<Zn.length;c++)Zn[c][2]!==Zn[c-1][2]&&(i.beginPath(),i.arc(a(Zn[c][0]),e-16,3,0,7),i.fill());i.textBaseline="middle",i.fillStyle=yl,i.fillText("\u606F",t-s+10,l(.15)),i.fillText("\u5FC3\u81D3\u306E1\u62CD",t-s+10,e-16),i.fillStyle=vl,i.textAlign="right",i.fillText("\u5438\u3046",n-4,18),i.fillText("\u5410\u304F",n-4,e-40),i.textAlign="left"}function Sx(){be("rows").innerHTML=Object.keys(gn).map(i=>{let t=Ee[i].s;return`<tr><th scope="row">${gn[i][0]}</th><td>${Math.round(t.mean)}</td><td>${Math.round(Ee[i].soft)}</td><td>${Math.round(t.effort*100)}%</td></tr>`}).join("")}function bh(){Fd(be("beat"),Ce.beat,40,200,[40,80,120,160,200]),Fd(be("breath"),Ce.breath,0,60,[0,20,40,60]),Ax();let i=`${gn[Wt.who][0]}\uFF1A${Ld(Ee[Wt.who].s)}`;be("now").textContent!==i&&(be("now").textContent=i),be("more").open&&Sx()}var vh=(i,t)=>{for(let e of be(i).children)e.setAttribute("aria-pressed",e.dataset.v===String(t))};function di(){vh("who",Wt.who),vh("act",Wt.act),vh("speed",Wt.speed),be("hot").setAttribute("aria-pressed",Wt.hot),be("hill").setAttribute("aria-pressed",Wt.hill),be("play").textContent=Wt.on?"\u901A\u3057\u3092\u3084\u3081\u308B":"\u901A\u3057\u3067\u898B\u308B";for(let i in Br)Br[i].root.visible=i===Wt.who}var Hd=(i,t)=>{be(i).innerHTML=Object.entries(t).map(([e,n])=>`<button data-v="${e}">${n}</button>`).join("")};Hd("who",Object.fromEntries(Object.entries(gn).map(([i,t])=>[i,`<i style="background:${t[1]}"></i>${t[0]}`])));Hd("act",Object.fromEntries(Object.entries(_h).map(([i,t])=>[i,t[0]])));var _l=(i,t)=>be(i).addEventListener("click",e=>{let n=e.target.closest("button");n&&(t(n.dataset.v),di())});_l("who",i=>{Wt.who=i,Zn.length=0});_l("act",i=>{Wt.act=i,Wt.on=!1,Wt.auto=0});_l("speed",i=>{Wt.speed=+i,Zn.length=0});_l("feel",i=>{for(let t in Ee)i==="startle"?Ee[t].startle(.8):i==="tense"?Ee[t].tense(1):Ee[t].deep(5)});be("hot").addEventListener("click",()=>{Wt.hot=!Wt.hot,di()});be("hill").addEventListener("click",()=>{Wt.hill=!Wt.hill,di()});be("play").addEventListener("click",()=>{Wt.on=!Wt.on,Wt.auto=0,di()});for(let i of["beat","breath"]){let t=be(i);t.addEventListener("pointermove",e=>{Fr=e.offsetX}),t.addEventListener("pointerdown",e=>{Fr=e.offsetX});for(let e of["pointerleave","pointercancel"])t.addEventListener(e,()=>{Fr=null})}{let i=be("cv"),t=null;i.addEventListener("pointerdown",e=>{i.setPointerCapture(e.pointerId),t=e.clientX}),i.addEventListener("pointermove",e=>{t!=null&&(Wt.yaw-=(e.clientX-t)*.009,t=e.clientX)});for(let e of["pointerup","pointercancel"])i.addEventListener(e,()=>{t=null});i.addEventListener("keydown",e=>{let n={ArrowLeft:-.15,ArrowRight:.15}[e.key];n&&(Wt.yaw+=n,e.preventDefault())}),be("near").addEventListener("click",()=>{Wt.zoom=Wt.zoom===1?.5:1,be("near").setAttribute("aria-pressed",Wt.zoom!==1)})}function Gd(i){Wt.still||requestAnimationFrame(Gd);let t=Math.min(.05,(i-xh)/1e3||0);xh=i,!document.hidden&&(Nd(t),Ud(),(Dd-=t)<=0&&(Dd=.05,bh()))}for(let i=0;i<60/Hs;i++){an+=Hs,Ce.t.push(an),Ce.act.push("stand");for(let t in Ee){let e=Ee[t];e.step(Hs,{}),e.soft+=(e.s.breath-e.soft)*(1-Math.exp(-Hs/2)),Ce.beat[t].push(e.s.beat),Ce.breath[t].push(e.soft)}}yh=an+Hs;window.__h={st:Wt,H:Ee,step:Nd,draw:Ud,ui:bh,press:di,men:Br};di();bh();Rd("frame.bin?v=16").then(i=>{for(let t in gn){let e=i.make(t);e.makeup("bare"),e.look.uInk.value.setRGB(.14,.2,.29),e.look.uTint.value=1,Br[t]=e,Mh.add(e.root)}Wt.on=!xl.has("still"),di(),be("msg").hidden=!0,requestAnimationFrame(t=>{xh=t,Gd(t)})}).catch(i=>{console.error(i),be("msg").textContent="\u30AD\u30E3\u30E9\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
