(()=>{var Jd=Object.create;var Xh=Object.defineProperty;var jd=Object.getOwnPropertyDescriptor;var Qd=Object.getOwnPropertyNames;var tp=Object.getPrototypeOf,ep=Object.prototype.hasOwnProperty;var qh=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var $r=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var np=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Qd(t))!ep.call(i,s)&&s!==e&&Xh(i,s,{get:()=>t[s],enumerable:!(n=jd(t,s))||n.enumerable});return i};var Kr=(i,t,e)=>(e=i!=null?Jd(tp(i)):{},np(t||!i||!i.__esModule?Xh(e,"default",{value:i,enumerable:!0}):e,i));var lh=$r((gS,cl)=>{(function(i){"use strict";let t=(h,f,p)=>h.map((v,m)=>v+f[m]*(p??1)),e=(h,f)=>h.map((p,v)=>p-f[v]),n=(h,f)=>h[0]*f[0]+h[1]*f[1]+h[2]*f[2],s=h=>{let f=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/f,h[1]/f,h[2]/f]},r=(h,f)=>[h[1]*f[2]-h[2]*f[1],h[2]*f[0]-h[0]*f[2],h[0]*f[1]-h[1]*f[0]],a=(h,f,p)=>h.map((v,m)=>v+(f[m]-v)*p),o=(h,f,p)=>h+(f-h)*p,c=(h,f,p)=>Math.max(f,Math.min(p,h)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function u(h,f,p){let v=s(a(f,s(t(h,f,.42)),p)),m=n(v,h),g=c(m,-.342,.588),_=s(r(h,[1,0,0])),S=e(v,h.map(R=>R*m)),w=n(S,_)>.02?s(S):_;return s(t(w.map(R=>R*Math.sqrt(1-g*g)),h,g))}function d(h,f){let p=h.q,v=s(p.sp),m=(E,T,C)=>{let A=[Math.cos(T),C||0,-Math.sin(T)],F=n(E,A);return s(e(A,[E[0]*F,E[1]*F,E[2]*F]))},g=s([Math.cos(p.pt||0),p.pdrop||0,-Math.sin(p.pt||0)]),_=m(v,p.pt||0,(p.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=t(S.pel,v,l.lo);let w=s(p.ch),R=m(w,p.tw||0,-(p.pdrop||0)*.5),M=r(R,w),x=s(p.hd);S.che=t(S.wai,w,l.up),S.nec=t(t(S.che,s(a(w,x,.4)),l.neck),M,.008),S.hea=t(t(S.nec,x,l.head*.92),[0,0,1],.012);for(let[E,T]of[["L",1],["R",-1]]){let C=p["g"+E]||0,A=s(p["a"+E]),F=Math.max(0,A[1]+.25);S["sh"+E]=t(t(t(S.che,R,(l.sh-F*.022)*T),w,-.034+F*.05+(p.br||0)*.02),M,C),S["el"+E]=t(S["sh"+E],A,l.ua);let k=s(p["f"+E]);S["wr"+E]=t(S["el"+E],k,l.fa),S["fd"+E]=k,S["ha"+E]=t(S["wr"+E],k,.075),S["hi"+E]=t(t(S.pel,g,l.hip*T),v,-.03);let X=s(p["t"+E]),Z=s(p["s"+E]);S["kn"+E]=t(S["hi"+E],X,l.thigh),S["an"+E]=t(S["kn"+E],Z,l.shin);let j=p["p"+E],Q=p["y"+E]||0,at=[Math.sin(Q),0,Math.cos(Q)],ft=s(e(at,[Z[0]*n(at,Z)*.3,Z[1]*n(at,Z)*.3,Z[2]*n(at,Z)*.3])),pt=p["d"+E]?s(p["d"+E]):u(Z,at,c(j,0,1)),rt=s(r([1,0,0],pt));!p["d"+E]&&rt[1]>0&&Math.abs(rt[1])>.02&&j<.2&&rt.forEach((_t,yt)=>rt[yt]=-_t);let ct=n(rt,Z)<0?rt.map(_t=>-_t):rt;S["fw"+E]=pt,S["so"+E]=ct,S["tw"+E]=p["e"+E]?s(p["e"+E]):s(t(pt,ct,-.62*c(j,0,1)*(Z[2]<-.1&&Z[1]<-.5?1:.25))),S["he"+E]=t(t(S["an"+E],pt,-.052),ct,l.ank),S["ba"+E]=t(t(S["an"+E],pt,.098),ct,l.ank),S["to"+E]=t(S["ba"+E],S["tw"+E],.062),S["b0"+E]=S["he"+E],S["b1"+E]=t(S["ba"+E],ct,.004),S["b2"+E]=S["to"+E]}let y=9;for(let E of["b0L","b1L","b2L","b0R","b1R","b2R"])y=Math.min(y,S[E][1]);h.lo!=null&&(y=h.lo);let N=p.w>=0?o(S.anL[2],S.anR[2],p.w):0,L=Math.cos(h.yaw),b=Math.sin(h.yaw),P=Math.cos(h.bank||0),I=Math.sin(h.bank||0),U=E=>{let T=E[1]-y,C=E[0]*P-T*I,A=E[0]*I+T*P,F=E[2]-N;return[C*L+F*b+f[0],A,-C*b+F*L+f[2]]},G=U([0,0,0]),O=E=>e(U(E),G),V={},W=/^(so|fw|tw|fd)[LR]$/;for(let E in S)V[E]=W.test(E)?O(S[E]):U(S[E]);V.low=y,V.up=O(v),V.left=O(_),V.cu=O(w),V.cl=O(R),V.cf=O(M),V.pf=O(r(_,v)),V.hu=O(x);let q=p.hy||0,D=[Math.sin(q),0,Math.cos(q)],Y=n(x,D);return V.hf=O(s(e(D,x.map(E=>E*Y)))),V.bodyL=O([1,0,0]),V.ground=[f[0],0,f[2]],V}i.LightJoints={L:l,joints:d},typeof cl<"u"&&cl.exports&&(cl.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var Xf=$r((xS,hl)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof qh<"u"&&lh();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,u=o||0,d=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*u],br:.25*u});return n.joints({q:d,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof hl<"u"&&hl.exports&&(hl.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var qf=$r((yS,ul)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,u=.062,d=(T,C,A)=>Math.max(C,Math.min(A,T)),h=(T,C,A)=>T+(C-T)*A,f=T=>(T=d(T,0,1),T*T*(3-2*T)),p=T=>(T%1+1)%1,v=T=>{let C=Math.hypot(...T)||1;return T.map(A=>A/C)},m=(T,C,A)=>v(T.map((F,k)=>h(F,C[k],A)));function g(T,C){let A=0;for(;A<T.length-2&&T[A+1][0]<=C;)A++;let F=T[A],k=T[A+1],X=T[A-1]||[2*F[0]-k[0],F[1]],Z=T[A+2]||[2*k[0]-F[0],k[1]],j=k[0]-F[0],Q=d((C-F[0])/j,0,1),at=(k[1]-X[1])/(k[0]-X[0])*j,ft=(Z[1]-F[1])/(Z[0]-F[0])*j,pt=Q*Q,rt=pt*Q;return(2*rt-3*pt+1)*F[1]+(rt-2*pt+Q)*at+(-2*rt+3*pt)*k[1]+(rt-pt)*ft}let _={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=T=>Math.min(.62+.205*T,1.6+.051*T),w=T=>Math.min(.95,.59+.055*T),R=5.4,M=(n+s)*.997,x=64,y=.17,N=-.27,L=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function b(T,C){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},_,T),size:C||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:y,b:2,g:!0},R:{z:N,b:22,g:!0}}}}function P(T,C){let A=L[0],F=L[1],k=f(C),X=h(A.px,F.px,k);T.on=!1,T.set=k,T.f.L.z=y-X,T.f.R.z=N-X,T.slope=0,T.load=1,T.f.L.b=h(A.bL,F.bL,k),T.f.R.b=h(A.bR,F.bR,k),T.px=X*T.size}function I(T){T.on=!0,T.t=0,T.ph=.5,T.acc=.9,T.f.L.g=!0,T.f.R.g=!1,T.f.L.len=T.f.L.z+.5,T.f.L.z0=T.f.L.z,T.f.R.u0=.5,T.f.L.b0=null}let U=(T,C,A,F)=>4+1.55*Math.max(0,T-5.5)+Math.atan(C/c)/t+Math.atan(.0049*A*Math.abs(A)/c)/t+F*(F>0?26:17),G=T=>-.05-.27*Math.max(0,T.acc)+.16*Math.max(0,-T.acc)+(T.CL||w(T.v))*.47,O=T=>f(Math.max(0,T.acc)/.5),V=3.9;function W(T,C,A){let F=Math.max(0,C.v)/T.size;T.t+=A,T.v=F,T.acc+=(d((C.a||0)/R,-.6,1)-T.acc)*(1-Math.exp(-A/.1)),T.slope+=((C.slope||0)-T.slope)*(1-Math.exp(-A/.15)),T.tired=C.tired||0;let k=T.slope;T.SL=h(S(F),Math.min(S(F),Math.max(.6,F/V)),T.on?O(T):0)*T.st.len*(1-.6*k)*(1-.22*d((Math.abs(C.bend||0)-.35)/.65,0,1)),T.CL=w(F)*(1+1.2*k)*(1+.1*T.tired),T.sd=d(T.CL/(2*T.SL),.12,.42);let X=F*A,Z=T.ph;T.hit="";let j=C.hop;if(T.pre=0,T.leap){let Q=T.leap;T.sd=Q.c2/2,T.ph+=A*(1-Q.c2)/2/Q.tf,Math.floor(T.ph*2)>Q.n&&(T.leap=null,T.abs=1,T.absT=Q.tf)}else{let Q=d(T.sd*2,.05,.98),at=p(T.ph*2);if(T.abs&&at>Q&&(T.abs=0),j&&j.id!==T.did&&T.on){let pt=j.d/T.size,rt=p(Q-at),ct=Math.max(0,Math.round(pt/T.SL-rt)),_t=(rt+ct)*T.SL;_t>.12&&(T.SL*=d(pt/_t,.84,1.18)),ct===0&&at<Q&&(T.pre=1,T.preT=j.tf)}T.ph+=X/(2*T.SL);let ft=p(T.ph*2);T.pre&&ft>=Q&&(T.leap={tf:j.tf,c2:Q,n:Math.floor(T.ph*2)},T.did=j.id,T.pre=0)}for(let Q of["R","L"]){let at=Q==="R"?0:.5,ft=p(T.ph+at),pt=p(Z+at),rt=T.f[Q];ft<pt&&(rt.g=!0,rt.out=!1,rt.z=G(T),rt.z0=rt.z,rt.len=T.CL,T.hit=Q==="R"?"right":"left",T.n++),rt.g&&(rt.z-=X,rt.s=d((rt.z0-rt.z)/rt.len,0,1),(rt.out||rt.z<=rt.z0-rt.len||ft>=Math.max(T.sd,.44))&&(rt.g=!1,rt.u0=Math.min(ft,.6)))}}let q=(T,C)=>(C*15+4*(1-f(T/.25)))*(1-f((T-.3)/.2))+(58+8*C)*Math.pow(f((T-.34)/.86),1.05);function D(T,C,A,F,k){let X=Math.atan(k||0);F-=T*(k||0);let Z,j,Q,at;do Z=C*t-X,j=T-o*Math.cos(Z)+a*Math.sin(Z)-A,Q=F-(o*Math.sin(Z)+a*Math.cos(Z)+.004),at=Math.hypot(j,Q),C+=.4;while(at>M&&j<0&&C<x);let ft=at>M;return at=d(at,.3,M),{th:(Math.atan2(j,Q)+Math.acos(d((n*n+at*at-s*s)/(2*n*at),-1,1)))/t,out:ft,kn:180-Math.acos(d((n*n+s*s-at*at)/(2*n*s),-1,1))/t,b:Z}}function Y(T,C){C=C||{};let A=T.st,F=T.v,k=Math.max(0,T.acc),X=Math.max(0,-T.acc),Z=C.tired||0,j=T.on&&C.dig||0,Q=j*(1-Z*.28),at=O(T),ft=T.on?f((j-.62)/.34)*(1-Z*.25)*(1-.6*at):0,pt=C.br||0,rt=T.slope,ct=T.sd,_t=d(F/6.5,0,1.1),yt=p(T.ph),kt=L[0],Dt=L[1],se=A.rd||{},$t=Ut=>h(kt[Ut],Dt[Ut]+(se[Ut]||0),T.set),ce=T.on?f(T.t/.42):0,K=Math.cos(e*2*yt),ae=T.on?d(.35+F/4,0,1):0,Yt=U(F*T.size,T.acc*R*T.size,C.wind==null?F*T.size:C.wind,rt)+A.lean+15*at+2.2*K*_t,Jt=Yt*.93-3*K*_t+Z*4+Q*1.5-pt*2.2,Mt=Math.min(Yt*.42,22)-4+Z*2.5*(1+Math.sin(e*2*yt)*.8)-pt*1.5*(j+Z)+A.head,Me=.17*ae*A.twist*Math.cos(e*(yt-.8))*(1+k*.5+Q*.2),Vt=-Me*(1.75+.95*Q+.45*ft+.4*Z),Gt=T.SL/Math.max(1.2,F),H=p(yt*2),z=d(ct*2,.05,.98),et=Gt*z,gt=T.leap?T.leap.tf:Gt-et,ut=T.leap?Math.sin(Math.PI*d((H-z)/(1-z),0,1)):0,St=c*gt/2,bt=.835-.085*k-.012*Z,lt=(H-z)/(1-z)*gt,ht=Ut=>Math.min(.1,c*Ut/2*et/Math.PI*1.1),vt=Math.min(.05,St*et/Math.PI*1.25+.006)*A.bounce*(1+Z*.3),Lt=f(H/z),$=T.pre?h(vt,Math.max(vt,ht(T.preT)),Lt):T.abs?h(Math.max(vt,ht(T.absT)),vt,Lt):vt,ot=Math.sin(Math.PI*d(H/z,0,1));T.load=T.on?H<z?1+$*Math.pow(Math.PI/et,2)/c*ot:0:1;let mt=H<z?bt-$*ot:bt+(St*lt-c*lt*lt/2)*(T.leap?1:A.bounce);Yt+=3*ut,Jt-=2*ut,ce<1&&(Yt=h($t("sp"),Yt,ce),Jt=h($t("ch"),Jt,ce),Mt=h($t("hd"),Mt,ce),Me=h($t("pt"),Me,ce),Vt=h($t("tw"),Vt,ce),mt=h($t("Y"),mt,ce));let xt=H<z?Math.sin(Math.PI*H/z):0,Et=yt<.5?-1:1,Rt=Et*(.022*xt*_t+.03*Z*Math.sin(Math.PI*H))*ce,Wt=Et*.07*xt*_t*ce,dt={w:-1,hy:0,ph:yt,amp:1,roll:0,pt:Me,tw:Vt,pdrop:Wt,px:T.on?0:T.px||0},jt=(Ut,he)=>[Ut,-Math.cos(he),Math.sin(he)],Ot=(25+5.6*Math.min(F,7.6))*A.knee*(1-Z*.13)+k*6+Q*(19-15*at)+ft*9+rt*90,Ct=(52+10*Math.min(F,7.4))*A.kick*(1-Z*.07)-k*24+Q*8+ft*6;for(let[Ut,he,ln]of[["R",-1,0],["L",1,.5]]){let me=T.f[Ut],Wi=p(yt+ln),os=[Math.sin(he*.05),0,Math.cos(.05)],ls=-.03*Math.sin(Yt*t)-Math.sin(Me)*r*he,cs=mt-.03*Math.cos(Yt*t),ke,pn,mn;dt["y"+Ut]=he*.05;let hs=De=>[os[0]*Math.cos(De),-Math.sin(De),Math.cos(De)];if(me.g){T.on&&(me.b=T.n<1&&Ut==="L"?h(me.b0=me.b0==null?me.b:me.b0,62,f((me.s||0)/.95)):q(me.s||0,k)+60*rt*(1-f((me.s||0)/.3)));let De=D(me.z,me.b,ls,cs,rt);ke=De.th,pn=De.kn,mn=hs(De.b),me.th=ke,me.kn=pn,me.ba=De.b,me.out=De.out&&T.on&&me.z<0,dt["e"+Ut]=[os[0],rt-.02,1],dt["p"+Ut]=d(De.b/1.1,0,1)}else{let De=me.u=d((Wi-(me.u0||0))/(1-(me.u0||0)),0,1),B=.17*ae*A.twist*Math.cos(e*(ln-.8+(he<0,0)))*(1+k*.5),J=D(G(T),q(0,k)+60*rt,-.03*Math.sin(Yt*t)-Math.sin(B)*r*he,bt-.03,rt),st={th:me.th,kn:me.kn};if(st.th==null){let Qt=D(me.z,me.b,ls,cs,rt);st.th=me.th=Qt.th,st.kn=me.kn=Qt.kn}let nt=Math.max(Ot,J.th+8),it=Math.max(Ct,st.kn+10);ke=g([[-.1,st.th+7],[0,st.th],[.1,st.th+1-6*ft],[.3,h(st.th,nt,.36-.05*ft)],[.55,nt*.94],[.68,nt],[.84,h(nt,J.th,.45)],[1,J.th],[1.1,J.th-9]],De),pn=g([[-.1,st.kn-4],[0,st.kn],[.14,h(st.kn,it,.6-.12*ft)],[.36,it],[.56,it*.9],[.76,h(it,J.kn,.55)],[.92,Math.max(9,h(it,J.kn,.97))],[1,J.kn],[1.1,J.kn+6]],De),ut&&(Wi>.5?(ke+=20*ut,pn=Math.max(8,pn-6*ut)):(ke-=9*ut,pn+=16*ut));let Tt=me.ba==null?me.b*t:me.ba,Nt=J.b,At=.045*Math.sin(Math.PI*d(De,0,1)),Pt=0,Bt,Ht;do{let Qt=(ke-pn)*t,Ft=Qt+(88-36*Math.exp(-De*9))*t;mn=m(m([os[0]*.8,-Math.cos(Ft),Math.sin(Ft)],hs(Tt),1-f(De/.22)),hs(Nt),f((De-.66)/.34)),Ht=m([os[0],rt-.02,1],mn,f(De/.16));let te=cs-n*Math.cos(ke*t)-s*Math.cos(Qt),Te=Math.hypot(mn[0],mn[2]),_e=-a*Te*(mn[2]<0?-1:1);Bt=Math.min(te+_e-l*mn[1],te+_e+o*mn[1],te+_e+o*mn[1]+u*Ht[1])-At-rt*(ls+n*Math.sin(ke*t)+s*Math.sin(Qt)),Bt<0&&(ke+=Math.min(3,-Bt*90),pn+=Math.min(6,-Bt*180))}while(Bt<-.001&&++Pt<14);dt["p"+Ut]=.2,dt["e"+Ut]=Ht}dt["d"+Ut]=mn,dt["t"+Ut]=jt(-he*.05+he*.03*Z,ke*t),dt["s"+Ut]=jt(-he*.015,(ke-pn)*t);let vi=Math.cos(e*(Wi-.29)),wn=vi*(1+.3*Q*(1-vi*vi)),Xi=-he*(C.bend||0),qi=(14+26*_t+k*15+Q*25+ft*12)*A.arm*(1-Z*.16)*(Xi>0?1+.22*Xi:1+.32*Xi),js=E(T,Ut),ti=-13-27*at+qi*(1-.24*at)*wn+(wn>0?3:0)-4*Q,us=93+A.elbow+(11+24*Q)*Math.max(0,wn)+11*Math.min(0,wn)-14*Math.exp(-Math.pow((wn+.1)/.35,2))-Z*6-Q*10*Math.max(0,-wn),Qs=.16+.12*Math.max(0,-wn)+Z*.16+A.out+.12*Math.max(0,Xi)+.2*ut,fs=T.on?f(T.t/.3):0;ti=h(js[0],ti,fs),Qs=h(js[1],Qs,fs),us=h(js[2],us,fs);let Yr=(ti+us)*t;ti*=t,dt["a"+Ut]=[he*Qs,-Math.cos(ti),Math.sin(ti)],dt["f"+Ut]=[-he*h(.05,.42,d(.5+wn*.5,0,1))*h(.3,1,fs),-Math.cos(Yr),Math.sin(Yr)],dt["g"+Ut]=wn*.03*_t}return dt.br=pt*.9+Z*.7+j*.25,dt.lo=-mt,dt.sp=[Rt,Math.cos(Yt*t),Math.sin(Yt*t)],dt.ch=[-Rt*.7+(C.turn||0),Math.cos(Jt*t),Math.sin(Jt*t)],dt.hd=[Rt*.3+Math.sin(e*yt)*(.03*Z+.05*Z*j),Math.cos(Mt*t),Math.sin(Mt*t)],dt}let E=(T,C)=>L[0].arm["a"+C].map((A,F)=>h(A,L[1].arm["a"+C][F]+(T.st.rd&&F!==1?F?T.st.rd.el||0:(C==="L"?-1:1)*(T.st.rd.arm||0):0),T.set));i.LightStride={create:b,stand:P,go:I,step:W,pose:Y,STYLE:_,AMAX:R,stepLen:S,contact:w,lean:U},typeof ul<"u"&&ul.exports&&(ul.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var Yf=$r((vS,fl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,u=.62,d=(y,N,L)=>Math.max(N,Math.min(L,y)),h=(y,N,L)=>y+(N-y)*L,f=y=>(y=d(y,0,1),y*y*(3-2*y)),p=y=>(y%1+1)%1;function v(y,N){let L=0;for(;L<y.length-2&&y[L+1][0]<=N;)L++;let b=y[L],P=y[L+1],I=y[L-1]||[2*b[0]-P[0],b[1]],U=y[L+2]||[2*P[0]-b[0],P[1]],G=P[0]-b[0],O=d((N-b[0])/G,0,1),V=(P[1]-I[1])/(P[0]-I[0])*G,W=(U[1]-b[1])/(U[0]-b[0])*G,q=O*O,D=q*O;return(2*D-3*q+1)*b[1]+(D-2*q+O)*V+(-2*D+3*q)*P[1]+(D-q)*W}let m={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},g=y=>.36+.24*y,_=(y,N)=>({ph:.1,k:0,v:0,SL:.6,size:N||1,st:Object.assign({},m,y),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(y,N,L,b){N=Math.max(0,N)/y.size,y.v=N,y.k+=((N>.12?1:0)-y.k)*(1-Math.exp(-L/.22)),y.slope+=((b||0)-y.slope)*(1-Math.exp(-L/.3)),y.SL=g(N)*y.st.len*(1-.5*Math.abs(y.slope));let P=y.ph;y.ph+=N*L/(2*y.SL),y.hit="";for(let[I,U]of[["right",0],["left",.5]])p(y.ph+U)<p(P+U)&&(y.hit=I)}let w=y=>y<.09?-17*(1-f(y/.09)):y<.36?0:52*Math.pow(f((y-.36)/.36),1.15);function R(y,N){let L=N*t;return L<0?[y-c+c*Math.cos(L)+a*Math.sin(L),a*Math.cos(L)-c*Math.sin(L)]:[y+o-o*Math.cos(L)+a*Math.sin(L),o*Math.sin(L)+a*Math.cos(L)]}function M(y,N,L,b){let P=y-L,I=b-N,U=Math.hypot(P,I);return U=d(U,.3,l),{th:(Math.atan2(P,I)+Math.acos(d((n*n+U*U-s*s)/(2*n*U),-1,1)))/t,kn:180-Math.acos(d((n*n+s*s-U*U)/(2*n*s),-1,1))/t}}function x(y,N){let L=y.st,b=y.k,P=p(y.ph),I=2*y.SL,U=y.slope,G=Math.cos(e*P),O=N||0,V=h(.862,.853+.021*L.bounce*Math.cos(e*2*(P-.31))-Math.max(0,U)*.05,b),W=.085*L.twist*b*Math.cos(e*(P-.98)),q=-W*.9,D=L.sp+2.2*b+U*40,Y=D*.6-1.2*O,E=-.017*b*Math.sin(e*(P+0)),T=.05*b*Math.sin(e*(P-.04)),C={w:-1,hy:0,ph:P,amp:1,roll:0,pt:W,tw:q,pdrop:-T,px:0},A=(Z,j)=>[Z,-Math.cos(j),Math.sin(j)],F=V-.03,k=.5*u*I*.98;y.load=1;for(let[Z,j,Q]of[["R",-1,0],["L",1,.5]]){let at=p(P+Q),ft=-Math.sin(W)*r*j-.03*Math.sin(D*t),pt=y.f[Z],rt,ct,_t,yt=K=>{let ae=w(K),Yt=R(k-K*I-.035,ae),Jt=U*Yt[0];return Object.assign(M(Yt[0],Yt[1]+Jt,ft,F),{b:ae})};if(pt.g=at<u,at<u){let K=yt(at);rt=K.th,ct=K.kn,_t=K.b,pt.s=at/u}else{let K=(at-u)/(1-u),ae=yt(u),Yt=yt(u-.03),Jt=yt(0),Mt=R(k-.035,-17),Me=(ae.kn-Yt.kn)/.03*(1-u),Vt=(ae.th-Yt.th)/.03*(1-u),Gt=Math.max(60,ae.kn+14)+Math.max(0,U)*90;ct=v([[-.12,ae.kn-Me*.12],[0,ae.kn],[.32,Gt],[.55,Gt*.78],[.8,h(Gt,Jt.kn,.72)],[1,Jt.kn],[1.1,Jt.kn+2]],K),rt=v([[-.12,ae.th-Vt*.12],[0,ae.th],[.32,h(ae.th,Jt.th+6,.62)],[.62,Jt.th+6+Math.max(0,U)*60],[.85,Jt.th+3],[1,Jt.th],[1.1,Jt.th-2]],K),_t=h(h(ae.b,4,f(K/.5)),-17,f((K-.45)/.5)),pt.s=1,pt.u=K}let kt=M(-.02+j*.012,a,ft,F);rt=h(kt.th,rt,b),ct=h(kt.kn,ct,b),_t=h(0,_t,b);let Dt=_t*t-Math.atan(U)*(at<u?1:.5);C["t"+Z]=A(j*h(.03,-.045,b)-E*.4,rt*t),C["s"+Z]=A(j*-.012*b-E*.4,(rt-ct)*t),C["d"+Z]=[Math.sin(j*.09)*Math.cos(Dt),-Math.sin(Dt),Math.cos(Dt)];{let K=at<u?1-f((_t-2)/-6):1-f((at-u)/.12),ae=C["d"+Z];C["e"+Z]=[h(ae[0],j*.09,K),h(ae[1],U,K),h(ae[2],1,K)]}C["p"+Z]=0,C["y"+Z]=j*.09;let se=Math.cos(e*(at-.52)),$t=(se>0?17:21)*se*L.arm*b-3,ce=14+L.elbow+(se>0?17:5)*se*b*L.arm+3;C["a"+Z]=[j*(.15+L.out),-Math.cos($t*t),Math.sin($t*t)],C["f"+Z]=[j*-.02,-Math.cos(($t+ce)*t),Math.sin(($t+ce)*t)],C["g"+Z]=.01*se*b}C.br=O*.35,C.lo=-V,C.sp=[E,Math.cos(D*t),Math.sin(D*t)],C.ch=[-E*.9,Math.cos(Y*t),Math.sin(Y*t)];let X=L.hd+1.2*b*Math.cos(e*2*(P-.1));return C.hd=[E*.3,Math.cos(X*t),Math.sin(X*t)],C}i.LightGait={create:_,step:S,pose:x,stepLen:g,SD:u},typeof fl<"u"&&fl.exports&&(fl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Mu=0,lc=1,Su=2;var wr=1,bu=2,Fs=3,Li=0,ze=1,Re=2,es=0,zs=1,cc=2,hc=3,uc=4,oo=5;var ns=100,wu=101,Tu=102,Au=103,Eu=104,lo=200,co=201,Ru=202,Cu=203,fc=204,dc=205,ho=206,uo=207,Pu=208,Iu=209,Lu=210,Du=211,Nu=212,Uu=213,Fu=214,Aa=0,Ea=1,Ra=2,Es=3,Ca=4,Pa=5,Rs=6,Ia=7,pc=0,zu=1,Ou=2,Zn=0,mc=1,gc=2,xc=3,_c=4,yc=5,vc=6,Mc=7;var Sc=300,hi=301,Di=302,Tr=303,Ar=304,La=1e3,Hn=1001,Da=1002,Ee=1003,fo=1004;var bc=1005;var on=1006,Bu=1007;var ui=1008;var vn=1009,wc=1010,Tc=1011,Os=1012,po=1013,Un=1014,En=1015,Fn=1016,mo=1017,go=1018,is=1020,Ac=35902,Ec=35899,Rc=1021,Cc=1022,zn=1023,Xn=1026,$n=1027,Pc=1028,xo=1029,Ni=1030,_o=1031;var yo=1033,Er=33776,Rr=33777,Cr=33778,Pr=33779,vo=35840,Mo=35841,So=35842,bo=35843,wo=36196,To=37492,Ao=37496,Eo=37488,Ro=37489,Ir=37490,Co=37491,Po=37808,Io=37809,Lo=37810,Do=37811,No=37812,Uo=37813,Fo=37814,zo=37815,Oo=37816,Bo=37817,ko=37818,Vo=37819,Go=37820,Ho=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,Zo=36284,Lr=36285,$o=36286;var rr=2300,Na=2301,wa=2302,nc=2303,ic=2400,sc=2401,rc=2402;var ku=3200;var Ic=0,Vu=1,On="",rn="srgb",Ai="srgb-linear",ar="linear",ye="srgb";var Ta=7680;var Gu=519,Hu=512,Wu=513,Xu=514,Lc=515,qu=516,Yu=517,Dc=518,Nc=519,Zu=35044,Uc=35048;var Fc="300 es",An=2e3,or=2001;function ip(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sp.Float16Array=Float16Array);function rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $u(){let i=lr("canvas");return i.style.display="block",i}var Yh={},Cs=null;function zc(...i){let t="THREE."+i.shift();Cs?Cs("log",t,...i):console.log(t,...i)}function Ku(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Ku(i);let t="THREE."+i.shift();if(Cs)Cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=Ku(i);let t="THREE."+i.shift();if(Cs)Cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wn(...i){let t=i.join(" ");t in Yh||(Yh[t]=!0,Xt(...i))}function Ju(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ju={[Aa]:Aa,[Ra]:Rs,[Ca]:Ca,[Es]:Pa,[Ea]:Ea,[Rs]:Ra,[Ia]:Ia,[Pa]:Es},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,Ua=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function ap(i,t){return(i%t+t)%t}function Dl(i,t,e){return(1-e)*i+e*t}function Ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function op(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function lp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Hc=class Hc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var re=Hc,cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||c!==h||l!==f||u!==p){let m=c*h+l*f+u*p+d*v;m<0&&(h=-h,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,c=c*g+h*o,l=l*g+f*o,u=u*g+p*o,d=d*g+v*o}else{c=c*g+h*o,l=l*g+f*o,u=u*g+p*o,d=d*g+v*o;let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+c*f-l*h,t[e+1]=c*p+u*h+l*d-o*f,t[e+2]=l*p+u*f+o*h-c*d,t[e+3]=u*p-o*d-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wc=class Wc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nl.copy(this).projectOnVector(t),this.sub(Nl)}reflect(t){return this.sub(Nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wc.prototype.isVector3=!0;var tt=Wc,Nl=new tt,Zh=new cn,Xc=class Xc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],S=s[4],w=s[7],R=s[2],M=s[5],x=s[8];return r[0]=a*v+o*_+c*R,r[3]=a*m+o*S+c*M,r[6]=a*g+o*w+c*x,r[1]=l*v+u*_+d*R,r[4]=l*m+u*S+d*M,r[7]=l*g+u*w+d*x,r[2]=h*v+f*_+p*R,r[5]=h*m+f*S+p*M,r[8]=h*g+f*w+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,p=e*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*l-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xc.prototype.isMatrix3=!0;var Kt=Xc,Ul=new Kt,$h=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ai]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var oe=cp();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=lr("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fl(s[a].image)):r.push(Fl(s[a]))}else r=Fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var up=0,zl=new tt,tn=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=on,a=ui,o=zn,c=vn,l=i.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Dr(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case La:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case La:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Sc;tn.DEFAULT_ANISOTROPY=1;var qc=class qc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,w=(f+1)/2,R=(g+1)/2,M=(u+h)/4,x=(d+v)/4,y=(p+m)/4;return S>w&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=x/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qc.prototype.isVector4=!0;var ue=qc,za=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ao=class ao{constructor(t,e,n,s,r,a,o,c,l,u,d,h,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,h,f,p,v,m)}set(t,e,n,s,r,a,o,c,l,u,d,h,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=h-v*l,e[9]=-o*c,e[2]=v-h*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,f=c*d,p=l*u,v=l*d;e[0]=h+v*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,f=c*d,p=l*u,v=l*d;e[0]=h-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=c*u,e[4]=p*l-f,e[8]=h*l+v,e[1]=c*d,e[5]=v*l+h,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,dp)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Si.crossVectors(n,gn),Si.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Si.crossVectors(n,gn)),Si.normalize(),Jr.crossVectors(gn,Si),s[0]=Si.x,s[4]=Jr.x,s[8]=gn.x,s[1]=Si.y,s[5]=Jr.y,s[9]=gn.y,s[2]=Si.z,s[6]=Jr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],S=n[7],w=n[11],R=n[15],M=s[0],x=s[4],y=s[8],N=s[12],L=s[1],b=s[5],P=s[9],I=s[13],U=s[2],G=s[6],O=s[10],V=s[14],W=s[3],q=s[7],D=s[11],Y=s[15];return r[0]=a*M+o*L+c*U+l*W,r[4]=a*x+o*b+c*G+l*q,r[8]=a*y+o*P+c*O+l*D,r[12]=a*N+o*I+c*V+l*Y,r[1]=u*M+d*L+h*U+f*W,r[5]=u*x+d*b+h*G+f*q,r[9]=u*y+d*P+h*O+f*D,r[13]=u*N+d*I+h*V+f*Y,r[2]=p*M+v*L+m*U+g*W,r[6]=p*x+v*b+m*G+g*q,r[10]=p*y+v*P+m*O+g*D,r[14]=p*N+v*I+m*V+g*Y,r[3]=_*M+S*L+w*U+R*W,r[7]=_*x+S*b+w*G+R*q,r[11]=_*y+S*P+w*O+R*D,r[15]=_*N+S*I+w*V+R*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=c*f-l*h,S=o*f-l*d,w=o*h-c*d,R=a*f-l*u,M=a*h-c*u,x=a*d-o*u;return e*(v*_-m*S+g*w)-n*(p*_-m*R+g*M)+s*(p*S-v*R+g*x)-r*(p*w-v*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,S=e*c-s*a,w=e*l-r*a,R=n*c-s*o,M=n*l-r*o,x=s*l-r*c,y=u*v-d*p,N=u*m-h*p,L=u*g-f*p,b=d*m-h*v,P=d*g-f*v,I=h*g-f*m,U=_*I-S*P+w*b+R*L-M*N+x*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(o*I-c*P+l*b)*G,t[1]=(s*P-n*I-r*b)*G,t[2]=(v*x-m*M+g*R)*G,t[3]=(h*M-d*x-f*R)*G,t[4]=(c*L-a*I-l*N)*G,t[5]=(e*I-s*L+r*N)*G,t[6]=(m*w-p*x-g*S)*G,t[7]=(u*x-h*w+f*S)*G,t[8]=(a*P-o*L+l*y)*G,t[9]=(n*L-e*P-r*y)*G,t[10]=(p*M-v*w+g*_)*G,t[11]=(d*w-u*M-f*_)*G,t[12]=(o*N-a*b-c*y)*G,t[13]=(e*b-n*N+s*y)*G,t[14]=(v*S-p*R-m*_)*G,t[15]=(u*R-d*S+h*_)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,p=r*d,v=a*u,m=a*d,g=o*d,_=c*l,S=c*u,w=c*d,R=n.x,M=n.y,x=n.z;return s[0]=(1-(v+g))*R,s[1]=(f+w)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(h+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+S)*x,s[9]=(m-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),c=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let l=1/a,u=1/o,d=1/c;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=An,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===An)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===or)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===An)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===or)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ao.prototype.isMatrix4=!0;var ve=ao,ps=new tt,Pn=new ve,fp=new tt(0,0,0),dp=new tt(1,1,1),Si=new tt,Jr=new tt,gn=new tt,Jh=new ve,jh=new cn,Ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,Qh=new tt,ms=new cn,ei=new ve,jr=new tt,tr=new tt,mp=new tt,gp=new cn,tu=new tt(1,0,0),eu=new tt(0,1,0),nu=new tt(0,0,1),iu={type:"added"},xp={type:"removed"},gs={type:"childadded",child:null},Ol={type:"childremoved",child:null},Bl=!0,kl=!0,hn=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new Ei,n=new cn,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Kt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(tr,jr,this.up):ei.lookAt(jr,tr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ei),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),gs.child=t,this.dispatchEvent(gs),gs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=t}};hn.DEFAULT_UP=new tt(0,1,0);var Ze=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},$i={h:0,s:0,l:0};function Vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=ap(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vl(a,r,t+1/3),this.g=Vl(a,r,t),this.b=Vl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return oe.workingToColorSpace(Qe.copy(this),t),Math.round(le(Qe.r*255,0,255))*65536+Math.round(le(Qe.g*255,0,255))*256+Math.round(le(Qe.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=rn){oe.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL($i),In.s===0&&(In.h=$i.h),$i.s===0&&($i.h=In.h);let n=Dl(In.h,$i.h,e),s=Dl(In.s,$i.s,e),r=Dl(In.l,$i.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ne;ne.NAMES=Qu;var ur=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new tt,ni=new tt,Gl=new tt,ii=new tt,xs=new tt,_s=new tt,su=new tt,Hl=new tt,Wl=new tt,Xl=new tt,ql=new ue,Yl=new ue,Zl=new ue,fr=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ni.subVectors(n,e),Gl.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(ni),c=Ln.dot(Gl),l=ni.dot(ni),u=ni.dot(Gl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ql,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector(Zl,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ni.subVectors(t,e),Ln.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),_s.subVectors(r,n),Hl.subVectors(t,n);let c=xs.dot(Hl),l=_s.dot(Hl);if(c<=0&&l<=0)return e.copy(n);Wl.subVectors(t,s);let u=xs.dot(Wl),d=_s.dot(Wl);if(u>=0&&d<=u)return e.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(xs,a);Xl.subVectors(t,r);let f=xs.dot(Xl),p=_s.dot(Xl);if(p>=0&&f<=p)return e.copy(r);let v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(_s,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return su.subVectors(r,s),o=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(su,o);let g=1/(m+v+h);return a=v*g,o=h*g,e.copy(n).addScaledVector(xs,a).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(er),ta.subVectors(this.max,er),ys.subVectors(t.a,er),vs.subVectors(t.b,er),Ms.subVectors(t.c,er),!$l(yp,ys,vs,Ms,ta)))return!1;bi.subVectors(vs,ys),wi.subVectors(Ms,vs),Ki.subVectors(ys,Ms);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Ki.z,Ki.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Ki.z,0,-Ki.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Ki.y,Ki.x,0];return $l(e,ys,vs,Ms,ta)?(ea.crossVectors(bi,wi),e=[ea.x,ea.y,ea.z],$l(e,ys,vs,Ms,ta)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Dn=new tt,Qr=new Yn,ys=new tt,vs=new tt,Ms=new tt,bi=new tt,wi=new tt,Ki=new tt,er=new tt,ta=new tt,ea=new tt,Ji=new tt,yp=[1,0,0,0,1,0,0,0,1];function $l(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=t.dot(Ji),l=e.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Fe=new tt,na=new re,vp=0,Ge=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lp(t,this.array)}};var dr=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mp=new Yn,nr=new tt,Kl=new tt,oi=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Kl)),this.expandByPoint(nr.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sp=0,Tn=new ve,Jl=new hn,Ss=new tt,xn=new Yn,ir=new Yn,Vn=new tt,ia=new tt,sa=new tt,Ye=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ip(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,xn.min),sa.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(ia.addVectors(xn.min,ir.min),sa.addVectors(xn.max,ir.max),xn.expandByPoint(ia),xn.expandByPoint(sa)):(xn.expandByPoint(ir.min),xn.expandByPoint(ir.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Vn.fromBufferAttribute(o,l),c&&(Ss.fromBufferAttribute(t,l),Vn.add(Ss)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new tt,c[N]=new tt;let u=new tt,d=new tt,h=new tt,f=new re,p=new re,v=new re,m=new tt,g=new tt;function _(N,L,b){l[N]=l[L]=l[b]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,L),v.fromBufferAttribute(r,b),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(P),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(P),o[N].add(m),o[L].add(m),o[b].add(m),c[N].add(g),c[L].add(g),c[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,L=S.length;N<L;++N){let b=S[N],P=b.start,I=b.count;for(let U=P,G=Math.min(t.count,P+I);U<G;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new tt,R=new tt,M=new tt,x=new tt;function y(N){M.fromBufferAttribute(s,N),x.copy(M);let L=o[N];w.copy(L),w.sub(M.multiplyScalar(M.dot(L))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),R.crossVectors(x,L);let P=R.dot(c[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,P)}for(let N=0,L=n.count;N<L;++N)l[N]&&y(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new tt,r=new tt,a=new tt,o=new tt,c=new tt,l=new tt,u=new tt,d=new tt;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let g=0;g<u;g++)h[p++]=l[f++]}return new Ge(h,u,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jl=new tt,bp=new tt,wp=new Kt,Nn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jl.subVectors(n,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wp.getNormalMatrix(t),s=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tp=0,Ri=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=zs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=dc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ri=new tt,Ql=new tt,ra=new tt,aa=new tt,mr=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ql.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ra),o=aa.dot(this.direction),c=-aa.dot(ra),l=aa.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*c-o,h=a*o-c,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ql).addScaledVector(ra,h),f}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,w=Math.abs(c),R=Math.abs(l),M=Math.abs(u),x,y,N,L,b,P,I,U,G,O,V,W;if(w>=R&&w>=M?(N=c,P=d,G=p,W=g,c>=0?(x=l,y=u,L=h,b=f,I=v,U=m,O=_,V=S):(x=u,y=l,L=f,b=h,I=m,U=v,O=S,V=_)):R>=M?(N=l,P=h,G=v,W=_,l>=0?(x=u,y=c,L=f,b=d,I=m,U=p,O=S,V=g):(x=c,y=u,L=d,b=f,I=p,U=m,O=g,V=S)):(N=u,P=f,G=m,W=S,u>=0?(x=c,y=l,L=d,b=h,I=p,U=v,O=g,V=_):(x=l,y=c,L=h,b=d,I=v,U=p,O=_,V=g)),N===0)return null;let q=x/N,D=y/N,Y=1/N,E=L-q*P,T=b-D*P,C=I-q*G,A=U-D*G,F=O-q*W,k=V-D*W,X=F*A-k*C,Z=E*k-T*F,j=C*T-A*E;if(s){if(X<0||Z<0||j<0)return null}else if((X<0||Z<0||j<0)&&(X>0||Z>0||j>0))return null;let Q=X+Z+j;if(Q===0)return null;let at=Y*(X*P+Z*G+j*W);return(Q>0?at<0:at>0)?null:this.at(at/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ba=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ru=new ve,ji=new mr,oa=new oi,au=new tt,la=new tt,ca=new tt,ha=new tt,ou=new tt,lu=new tt,cu=new tt,ua=new re,fa=new re,da=new re,tc=new ue,pa=new ue,hu=new tt,ma=new tt,Ne=class extends hn{constructor(t=new Ye,e=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){pa.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=c[l];d!==0&&(tc.fromBufferAttribute(a[l],e),o?pa.addScaledVector(tc,d):pa.addScaledVector(tc.sub(n),d))}n.add(pa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(oa.containsPoint(ji.origin)===!1&&(ji.intersectSphere(oa,au)===null||ji.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ru.copy(r).invert(),ji.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=_,R=S;w<R;w+=3){let M=o.getX(w),x=o.getX(w+1),y=o.getX(w+2);s=ga(this,g,t,n,l,u,d,M,x,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),S=o.getX(m+1),w=o.getX(m+2);s=ga(this,a,t,n,l,u,d,_,S,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=_,R=S;w<R;w+=3){let M=w,x=w+1,y=w+2;s=ga(this,g,t,n,l,u,d,M,x,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,S=m+1,w=m+2;s=ga(this,a,t,n,l,u,d,_,S,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ap(i,t,e,n,s,r,a,o){let c;if(t.side===ze?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Li,o),c===null)return null;ma.copy(o),ma.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ma);return l<e.near||l>e.far?null:{distance:l,point:ma.clone(),object:i}}function ga(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,la),i.getVertexAttribute("position",c,ca),i.getVertexAttribute("position",l,ha);let u=Ap(i,t,e,n,la,ca,ha,hu);if(u){let d=new tt;fr.getBarycoord(hu,la,ca,ha,d),s&&(i.getVertexAttribute("uv",o,ua),i.getVertexAttribute("uv",c,fa),i.getVertexAttribute("uv",l,da),u.uv=new re().addScaledVector(ua,d.x).addScaledVector(fa,d.y).addScaledVector(da,d.z)),r&&(i.getVertexAttribute("uv1",o,ua),i.getVertexAttribute("uv1",c,fa),i.getVertexAttribute("uv1",l,da),u.uv1=new re().addScaledVector(ua,d.x).addScaledVector(fa,d.y).addScaledVector(da,d.z)),a&&(i.getVertexAttribute("normal",o,ou),i.getVertexAttribute("normal",c,lu),i.getVertexAttribute("normal",l,cu),u.normal=new tt().addScaledVector(ou,d.x).addScaledVector(lu,d.y).addScaledVector(cu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new tt,materialIndex:0};fr.getNormal(la,ca,ha,h.normal),u.face=h,u.barycoord=d}return u}var ka=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ee,u=Ee,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Qi=new oi,Ep=new re(.5,.5),xa=new tt,ts=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],S=r[13],w=r[14],R=r[15];if(s[0].setComponents(l-a,f-u,g-p,R-_).normalize(),s[1].setComponents(l+a,f+u,g+p,R+_).normalize(),s[2].setComponents(l+o,f+d,g+v,R+S).normalize(),s[3].setComponents(l-o,f-d,g-v,R-S).normalize(),n)s[4].setComponents(c,h,m,w).normalize(),s[5].setComponents(l-c,f-h,g-m,R-w).normalize();else if(s[4].setComponents(l-c,f-h,g-m,R-w).normalize(),e===An)s[5].setComponents(l+c,f+h,g+m,R+w).normalize();else if(e===or)s[5].setComponents(c,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=Ep.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xa.x=s.normal.x>0?t.max.x:t.min.x,xa.y=s.normal.y>0?t.max.y:t.min.y,xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new ve,Va=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ls=class extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ga=new tt,Ha=new tt,fu=new ve,sr=new mr,_a=new oi,ec=new tt,du=new tt,Wa=class extends hn{constructor(t=new Ye,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ga.fromBufferAttribute(e,s-1),Ha.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Ha);t.setAttribute("lineDistance",new Ae(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;fu.copy(s).invert(),sr.copy(t.ray).applyMatrix4(fu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=l){let g=u.getX(v),_=u.getX(v+1),S=ya(this,t,sr,c,g,_,v);S&&e.push(S)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(f),g=ya(this,t,sr,c,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=l){let g=ya(this,t,sr,c,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=ya(this,t,sr,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ya(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ga.fromBufferAttribute(o,s),Ha.fromBufferAttribute(o,r),e.distanceSqToSegment(Ga,Ha,ec,du)>n)return;ec.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ec);if(!(l<t.near||l>t.far))return{distance:l,point:du.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pu=new tt,mu=new tt,gr=class extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pu.fromBufferAttribute(e,s),mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pu.distanceTo(mu);t.setAttribute("lineDistance",new Ae(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xr=class extends tn{constructor(t=[],e=hi,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ci=class extends tn{constructor(t,e,n=Un,s,r,a,o=Ee,c=Ee,l,u=Xn,d=1){if(u!==Xn&&u!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends ci{constructor(t,e=Un,n=hi,s,r,a=Ee,o=Ee,c,l=Xn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ds=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(d,2));function p(v,m,g,_,S,w,R,M,x,y,N){let L=w/x,b=R/y,P=w/2,I=R/2,U=M/2,G=x+1,O=y+1,V=0,W=0,q=new tt;for(let D=0;D<O;D++){let Y=D*b-I;for(let E=0;E<G;E++){let T=E*L-P;q[v]=T*_,q[m]=Y*S,q[g]=U,l.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=M>0?1:-1,u.push(q.x,q.y,q.z),d.push(E/x),d.push(1-D/y),V+=1}}for(let D=0;D<y;D++)for(let Y=0;Y<x;Y++){let E=h+Y+G*D,T=h+Y+G*(D+1),C=h+(Y+1)+G*(D+1),A=h+(Y+1)+G*D;c.push(E,T,A),c.push(T,C,A),W+=6}o.addGroup(f,W,N),f+=W,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vr=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,h=e/c,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*h-a;for(let S=0;S<l;S++){let w=S*d-r;p.push(w,-_,0),v.push(0,0,1),m.push(S/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let S=_+l*g,w=_+l*(g+1),R=_+1+l*(g+1),M=_+1+l*g;f.push(S,w,M),f.push(w,R,M)}this.setIndex(f),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Mr=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new tt,h=new tt,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],S=g/n,w=a+S*o,R=t*Math.cos(w),M=Math.sqrt(t*t-R*R),x=0;g===0&&a===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let N=y/e,L=s+N*r;d.x=-M*Math.cos(L),d.y=R,d.z=M*Math.sin(L),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(N+x,1-S),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let S=u[g][_+1],w=u[g][_],R=u[g+1][_],M=u[g+1][_+1];(g!==0||a>0)&&f.push(S,w,M),(g!==n-1||c<Math.PI)&&f.push(w,R,M)}this.setIndex(f),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(v,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=ss(i[e]);for(let s in n)t[s]=n[s]}return t}function gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var tf={clone:ss,merge:en},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qa=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=t,o=2*e-n;break;case rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sc:a=t,c=2*n-e;break;case rc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,S=(-1-f)*m+(1.5+f)*v+.5*p,w=f*m-f*v;for(let R=0;R!==o;++R)r[R]=g*a[u+R]+_*a[l+R]+S*a[c+R]+w*a[d+R];return r}},$a=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Ka=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*v+a[c+m]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[l+p],m=a[c+p],g=f*h+p*2,_=d[g],S=d[g+1],w=t*h+p*2,R=u[w],M=u[w+1],x=Lp(n,e,_,R,s);r[p]=ef(x,v,S,M,m)}return r}};function ef(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ip(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ef(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ip(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),va(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;va(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;va(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&rp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Na;var Pi=class extends yn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=rr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="color";var Qa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="number";var to=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)cn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Sr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends yn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=rr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="vector";var no=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new no,io=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=new tt,Sa=new cn,Gn=new tt,br=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ma,Sa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ma,Sa,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,Sa,Gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ti=new tt,yu=new re,vu=new re,an=class extends br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,yu,vu),e.subVectors(vu,yu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var so=class extends br{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ns=class extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ws=-90,Ts=1,Us=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(ws,Ts,t,e);s.layers=this.layers,this.add(s);let r=new an(ws,Ts,t,e);r.layers=this.layers,this.add(r);let a=new an(ws,Ts,t,e);a.layers=this.layers,this.add(a);let o=new an(ws,Ts,t,e);o.layers=this.layers,this.add(o);let c=new an(ws,Ts,t,e);c.layers=this.layers,this.add(c);let l=new an(ws,Ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ro=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",Dp=new RegExp("["+kc+"]","g"),Vc="[^"+kc+"]",Np="[^"+kc.replace("\\.","")+"]",Up=/((?:WC+[\/:])*)/.source.replace("WC",Vc),Fp=/(WCOD+)?/.source.replace("WCOD",Np),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Bp=new RegExp("^"+Up+Fp+zp+Op+"$"),kp=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],ac=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(t){let e=Bp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(e.objectIndex)||ba.includes(s)||ba.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=ac;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var Yc=class Yc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Yc.prototype.isMatrix2=!0;var oc=Yc;function Gc(i,t,e,n){let s=Vp(n);switch(e){case Rc:return i*t;case Pc:return i*t/s.components*s.byteLength;case xo:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case _o:return i*t*2/s.components*s.byteLength;case Cc:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case yo:return i*t*4/s.components*s.byteLength;case Er:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:case bo:return Math.max(i,16)*Math.max(t,8)/4;case vo:case So:return Math.max(i,8)*Math.max(t,8)/2;case wo:case To:case Eo:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Ir:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lr:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case vn:case wc:return{byteLength:1,components:1};case Os:case Tc:case Fn:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Un:case po:case En:return{byteLength:4,components:1};case Ac:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hp(i){let t=new WeakMap;function e(c,l){let u=c.array,d=c.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let v=h[f],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,s0=`#ifdef USE_BUMPMAP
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,p0=`vec3 transformedNormal = objectNormal;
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
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,U0=`#ifdef USE_ANISOTROPY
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
#endif`,F0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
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
#endif`,V0=`uniform sampler2D dfgLUT;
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
}`,G0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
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
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform float backgroundBlurriness;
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,vg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:$p,aomap_fragment:Kp,aomap_pars_fragment:Jp,batching_pars_vertex:jp,batching_vertex:Qp,begin_vertex:t0,beginnormal_vertex:e0,bsdfs:n0,iridescence_fragment:i0,bumpmap_pars_fragment:s0,clipping_planes_fragment:r0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:o0,clipping_planes_vertex:l0,color_fragment:c0,color_pars_fragment:h0,color_pars_vertex:u0,color_vertex:f0,common:d0,defaultnormal_vertex:p0,displacementmap_pars_vertex:m0,displacementmap_vertex:g0,emissivemap_fragment:x0,emissivemap_pars_fragment:_0,colorspace_fragment:y0,colorspace_pars_fragment:v0,envmap_fragment:M0,envmap_common_pars_fragment:S0,envmap_pars_fragment:b0,envmap_pars_vertex:w0,envmap_physical_pars_fragment:U0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:E0,fog_fragment:R0,fog_pars_fragment:C0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:I0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:D0,lights_pars_begin:N0,lights_toon_fragment:F0,lights_toon_pars_fragment:z0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:k0,lights_physical_pars_fragment:V0,lights_fragment_begin:G0,lights_fragment_maps:H0,lights_fragment_end:W0,lightprobes_pars_fragment:X0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:Y0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:$0,map_fragment:K0,map_pars_fragment:J0,map_particle_fragment:j0,map_particle_pars_fragment:Q0,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:dm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:_m,premultiplied_alpha_fragment:ym,project_vertex:vm,dithering_fragment:Mm,dithering_pars_fragment:Sm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Em,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Im,skinnormal_vertex:Lm,specularmap_fragment:Dm,specularmap_pars_fragment:Nm,tonemapping_fragment:Um,tonemapping_pars_fragment:Fm,transmission_fragment:zm,transmission_pars_fragment:Om,uv_pars_fragment:Bm,uv_pars_vertex:km,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:Zm,depth_vert:$m,depth_frag:Km,distance_vert:Jm,distance_frag:jm,equirect_vert:Qm,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:_g,shadow_vert:yg,shadow_frag:vg,sprite_vert:Mg,sprite_frag:Sg},Fr=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:es});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=on),new Us(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Ne(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,t,e){return new Fr(i,{minFilter:ui,generateMipmaps:t,type:Fn,colorSpace:Ai,depthBuffer:e})}function ks(i,t,e){return new He({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:ze,blending:es,depthTest:!1,depthWrite:!1})}function sf(i){return ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(i){return ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bg=256,af=256,wg=512,Kc=class{constructor(t){this._cubeMapGenerator=new Qo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ko(6/r),16),bg),o=Math.min(2*a,af),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tl(a,!1,!1),n.texture.minFilter=on);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Tg());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ko(s),af),wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Tg(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Jn={basic:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:en([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:en([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:en([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ne(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:en([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:en([It.points,It.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:en([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:en([It.common,It.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:en([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:en([It.sprite,It.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:en([It.common,It.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:en([It.lights,It.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Jn.physical={uniforms:en([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Jo={r:0,b:0,g:0},Ag=new ve,Af=new Kt;Af.set(-1,0,0,0,1,0,0,0,1);function Eg(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,c,l,u=null,d=0,h=null,f=new WeakMap,p=null;function v(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let x=M.mapping;(x===hi||x===Di||x===Tr||x===Ar)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(R):M=t.get(M)}return M}function m(R){let M=R.background,x=f.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(R,x));let y=R.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==y){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Kc(i)),x.renderTarget=p.fromTexture(M,y,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(R){let M=!1,x=v(R);x===null?S(a,o):x&&x.isColor&&(S(x,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(R,M){let x=v(M);x&&x.isCubeTexture?(l===void 0&&(l=new Ne(new Ds(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:ss(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,N,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Af),l.material.toneMapped=oe.getTransfer(x.colorSpace)!==ye,(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new vr(2,2),new He({name:"BackgroundMaterial",uniforms:ss(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function S(R,M){R.getRGB(Jo,Bc(i)),e.buffers.color.setClear(Jo.r,Jo.g,Jo.b,M,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:g,addToRenderList:_,dispose:w}}function Rg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(b,P,I,U,G){let O=!1,V=d(b,U,I,P);r!==V&&(r=V,l(r.object)),O=f(b,U,I,G),O&&p(b,U,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,w(b,P,I,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,P,I,U){let G=U.wireframe===!0,O=n[P.id];O===void 0&&(O={},n[P.id]=O);let V=b.isInstancedMesh===!0?b.id:0,W=O[V];W===void 0&&(W={},O[V]=W);let q=W[I.id];q===void 0&&(q={},W[I.id]=q);let D=q[G];return D===void 0&&(D=h(c()),q[G]=D),D}function h(b){let P=[],I=[],U=[];for(let G=0;G<e;G++)P[G]=0,I[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,P,I,U){let G=r.attributes,O=P.attributes,V=0,W=I.getAttributes();for(let q in W)if(W[q].location>=0){let Y=G[q],E=O[q];if(E===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(E=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(E=b.instanceColor)),Y===void 0||Y.attribute!==E||E&&Y.data!==E.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function p(b,P,I,U){let G={},O=P.attributes,V=0,W=I.getAttributes();for(let q in W)if(W[q].location>=0){let Y=O[q];Y===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor));let E={};E.attribute=Y,Y&&Y.data&&(E.data=Y.data),G[q]=E,V++}r.attributes=G,r.attributesNum=V,r.index=U}function v(){let b=r.newAttributes;for(let P=0,I=b.length;P<I;P++)b[P]=0}function m(b){g(b,0)}function g(b,P){let I=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;I[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),G[b]!==P&&(i.vertexAttribDivisor(b,P),G[b]=P)}function _(){let b=r.newAttributes,P=r.enabledAttributes;for(let I=0,U=P.length;I<U;I++)P[I]!==b[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function S(b,P,I,U,G,O,V){V===!0?i.vertexAttribIPointer(b,P,I,G,O):i.vertexAttribPointer(b,P,I,U,G,O)}function w(b,P,I,U){v();let G=U.attributes,O=I.getAttributes(),V=P.defaultAttributeValues;for(let W in O){let q=O[W];if(q.location>=0){let D=G[W];if(D===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(D=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(D=b.instanceColor)),D!==void 0){let Y=D.normalized,E=D.itemSize,T=t.get(D);if(T===void 0)continue;let C=T.buffer,A=T.type,F=T.bytesPerElement,k=A===i.INT||A===i.UNSIGNED_INT||D.gpuType===po;if(D.isInterleavedBufferAttribute){let X=D.data,Z=X.isInterleavedBuffer===!0?X.stride:X.itemSize,j=D.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)g(q.location+Q,X.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q);i.bindBuffer(i.ARRAY_BUFFER,C);for(let Q=0;Q<q.locationSize;Q++)S(q.location+Q,E/q.locationSize,A,Y,Z*F,(j+E/q.locationSize*Q)*F,k)}else{if(D.isInstancedBufferAttribute){for(let X=0;X<q.locationSize;X++)g(q.location+X,D.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let X=0;X<q.locationSize;X++)m(q.location+X);i.bindBuffer(i.ARRAY_BUFFER,C);for(let X=0;X<q.locationSize;X++)S(q.location+X,E/q.locationSize,A,Y,E*F,E/q.locationSize*X*F,k)}}else if(V!==void 0){let Y=V[W];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(q.location,Y);break;case 3:i.vertexAttrib3fv(q.location,Y);break;case 4:i.vertexAttrib4fv(q.location,Y);break;default:i.vertexAttrib1fv(q.location,Y)}}}}_()}function R(){N();for(let b in n){let P=n[b];for(let I in P){let U=P[I];for(let G in U){let O=U[G];for(let V in O)u(O[V].object),delete O[V];delete U[G]}}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let I in P){let U=P[I];for(let G in U){let O=U[G];for(let V in O)u(O[V].object),delete O[V];delete U[G]}}delete n[b.id]}function x(b){for(let P in n){let I=n[P];for(let U in I){let G=I[U];if(G[b.id]===void 0)continue;let O=G[b.id];for(let V in O)u(O[V].object),delete O[V];delete G[b.id]}}}function y(b){for(let P in n){let I=n[P],U=b.isInstancedMesh===!0?b.id:0,G=I[U];if(G!==void 0){for(let O in G){let V=G[O];for(let W in V)u(V[W].object),delete V[W];delete G[O]}delete I[U],Object.keys(I).length===0&&delete n[P]}}}function N(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Cg(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==vn&&x!==En&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Xt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:w,maxSamples:R,samples:M}}function Ig(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Nn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,S=_*4,w=g.clippingState||null;c.value=w,w=u(p,h,S,f);for(let R=0;R!==S;++R)w[R]=e[R];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,p!==!0||m===null){let g=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,w=f;S!==v;++S,w+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var of=256,Lg=3,Dg=20,Ef=256,Rf=16,Ng=3,Ug=new tt,Fg=new ne,el=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ug}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Fg));let m=new Us(n,s,u);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(of,Ko(t))}_fromTexture(t,e){t.mapping===hi||t.mapping===Di?this._setSize(t.image.length===0?of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tl(t,!1,!1),n=Math.log2(t)-Lg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=Og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ng)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ef*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Bg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zg(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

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
	`)}function Og(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rf}},`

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
	`)}function Bg(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function kg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Tr||f===Ar)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Fr(p.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Tr||f===Ar,v=f===hi||f===Di;if(p||v){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new el(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new el(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Tr?h.mapping=hi:f===Ar&&(h.mapping=Di),h}function c(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Vg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Gg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,S=m.count>=65535?pr:dr,w=new S(Math.ceil(_/3)*6,1),R=w.array;if(v!==null){let x=v.array;g=v.version;for(let y=0,N=0;y<_;y+=3){let L=x[y+0],b=x[y+1],P=x[y+2];R[N++]=L,R[N++]=b,R[N++]=b,R[N++]=P,R[N++]=P,R[N++]=L}}else{g=m.version;for(let x=0,y=0;x<_;x+=3){let N=x+0,L=x+1,b=x+2;R[y++]=N,R[y++]=L,R[y++]=L,R[y++]=b,R[y++]=b,R[y++]=N}}w.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,w)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function Hg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Wg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xg(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let w=o.attributes.position.count*S,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*R*4*d),x=new cr(M,w,R,d);x.type=En,x.needsUpdate=!0;let y=S*4;for(let L=0;L<d;L++){let b=m[L],P=g[L],I=_[L],U=w*R*4*L;for(let G=0;G<b.count;G++){let O=G*y;f===!0&&(s.fromBufferAttribute(b,G),M[U+O+0]=s.x,M[U+O+1]=s.y,M[U+O+2]=s.z,M[U+O+3]=0),p===!0&&(s.fromBufferAttribute(P,G),M[U+O+4]=s.x,M[U+O+5]=s.y,M[U+O+6]=s.z,M[U+O+7]=0),v===!0&&(s.fromBufferAttribute(I,G),M[U+O+8]=s.x,M[U+O+9]=s.y,M[U+O+10]=s.z,M[U+O+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new re(w,R)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function qg(i,t,e,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Yg={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[_c]:"ACES_FILMIC_TONE_MAPPING",[vc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function Zg(i,t,e,n,s,r){let a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Ye;u.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let d=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ne(u,d),f=new so(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,S=[],w=!1,R=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),c!==null&&c.setSize(M,x);for(let y=0;y<S.length;y++){let N=S[y];N.setSize&&N.setSize(M,x)}},this.setEffects=function(M){S=M,w=S.length>0&&S[0].isRenderPass===!0;let x=a.width,y=a.height;S.length>0&&o===null&&(o=new _n(x,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),c=new _n(x,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&S.some(L=>L.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&l===null&&(l=new ci(x,y),r===!0&&(l.format=$n,l.type=is)),a.dispose(),a.depthTexture=N?l:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let L=0;L<S.length;L++){let b=S[L];b.setSize&&b.setSize(x,y),N&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(M,x){if(m||M.toneMapping===Zn&&S.length===0)return!1;if(_=x,x!==null){let y=x.width,N=x.height;(a.width!==y||a.height!==N)&&this.setSize(y,N)}return w===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Zn,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),y=(x-R)/1e3;R=x;let N=a,L=o;for(let b=0;b<S.length;b++){let P=S[b];P.enabled!==!1&&(P.render(M,L,N,y),P.needsSwap!==!1&&(N=L,L=L===o?c:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,d.defines={},oe.getTransfer(p)===ye&&(d.defines.SRGB_TRANSFER="");let b=Yg[v];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(_),M.render(h,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cf=new tn,Pf=new ci(1,1),If=new _r(1),Lf=new cr,Df=new Oa,Nf=new xr,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),Xe(e,n)}}function tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),Xe(e,n)}}function ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),Xe(e,n)}}function nx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function sl(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(Pf):r=Cf,e.setTexture2D(t||r,s)}function ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Df,s)}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(If):r=Nf,e.setTextureCube(t||r,s)}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lf,s)}function px(i){switch(i){case 5126:return $g;case 35664:return Kg;case 35665:return Jg;case 35666:return jg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}function mx(i,t){i.uniform1fv(this.addr,t)}function gx(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function xx(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function _x(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function yx(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vx(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mx(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sx(i,t){i.uniform1iv(this.addr,t)}function bx(i,t){i.uniform2iv(this.addr,t)}function wx(i,t){i.uniform3iv(this.addr,t)}function Tx(i,t){i.uniform4iv(this.addr,t)}function Ax(i,t){i.uniform1uiv(this.addr,t)}function Ex(i,t){i.uniform2uiv(this.addr,t)}function Rx(i,t){i.uniform3uiv(this.addr,t)}function Cx(i,t){i.uniform4uiv(this.addr,t)}function Px(i,t,e){let n=this.cache,s=t.length,r=il(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sl(Pf):a=Cf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ix(i,t,e){let n=this.cache,s=t.length,r=il(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Df,r[a])}function Lx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sl(If):a=Nf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dx(i,t,e){let n=this.cache,s=t.length,r=il(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lf,r[a])}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return _x;case 35674:return yx;case 35675:return vx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Ex;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}var Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=px(e.type)}},jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nx(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function df(i,t){i.seq.push(t),i.map[t.id]=t}function Ux(i,t,e){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),a=Zc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){df(e,l===void 0?new Jc(o,i,t):new jc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Qc(o),df(e,d)),e=d}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ux(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fx=37297,zx=0;function Ox(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var mf=new Kt;function Bx(i){oe._getMatrix(mf,oe.workingColorSpace,i);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ox(i.getShaderSource(t),o)}else return r}function kx(i,t){let e=Bx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vx={[mc]:"Linear",[gc]:"Reinhard",[xc]:"Cineon",[_c]:"ACESFilmic",[vc]:"AgX",[Mc]:"Neutral",[yc]:"Custom"};function Gx(i,t){let e=Vx[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new tt;function Hx(){oe.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function Xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ur(i){return i!==""}function xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _f(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(i){return i.replace(Yx,Zx)}function Zx(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return th(e)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace($x,Kx)}function Kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Jx={[wr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function jx(i){return Jx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qx={[Di]:"ENVMAP_MODE_REFRACTION"};function t1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e1={[pc]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function n1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":e1[i.combine]||"ENVMAP_BLENDING_NONE"}function i1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=jx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=t1(e),d=n1(e),h=Wx(e),f=Xx(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ur).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ur).join(`
`),m.length>0&&(m+=`
`)):(v=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,kx("linearToOutputTexel",e.outputColorSpace),Hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),a=th(a),a=xf(a,e),a=_f(a,e),o=th(o),o=xf(o,e),o=_f(o,e),a=yf(a),o=yf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,S=g+m+o,w=pf(s,s.VERTEX_SHADER,_),R=pf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,w),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(L){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(R)||"",U=b.trim(),G=P.trim(),O=I.trim(),V=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,R);else{let q=gf(s,w,"vertex"),D=gf(s,R,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+q+`
`+D)}else U!==""?Xt("WebGLProgram: Program Info Log:",U):(G===""||O==="")&&(W=!1);W&&(L.diagnostics={runnable:V,programLog:U,vertexShader:{log:G,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(w),s.deleteShader(R),x=new Bs(s,p),y=qx(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Fx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var s1=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nh(t),e.set(t,n)),n}},nh=class{constructor(t){this.id=s1++,this.code=t,this.usedTimes=0}};function r1(i){return i===Ni||i===Ir||i===Lr}function a1(i,t,e,n,s,r){let a=new hr,o=new eh,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,y,N,L,b,P){let I=L.fog,U=b.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||G,O),W=h[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Xt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let D=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Y=D!==void 0?D.length:0,E=0;U.morphAttributes.position!==void 0&&(E=1),U.morphAttributes.normal!==void 0&&(E=2),U.morphAttributes.color!==void 0&&(E=3);let T,C,A,F;if(W){let Ct=Jn[W];T=Ct.vertexShader,C=Ct.fragmentShader}else{T=x.vertexShader,C=x.fragmentShader;let Ct=o.getVertexShaderStage(x),Ut=o.getFragmentShaderStage(x);o.update(x,Ct,Ut),A=Ct.id,F=Ut.id}let k=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),Z=b.isInstancedMesh===!0,j=b.isBatchedMesh===!0,Q=!!x.map,at=!!x.matcap,ft=!!V,pt=ft&&V.isPMREMTexture===!0,rt=!!x.aoMap,ct=!!x.lightMap,_t=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,kt=!!x.displacementMap,Dt=!!x.emissiveMap,se=!!x.metalnessMap,$t=!!x.roughnessMap,ce=x.anisotropy>0,K=x.clearcoat>0,ae=x.diffuseRoughness>0,Yt=x.dispersion>0,Jt=x.retroreflectivity>0,Mt=x.iridescence>0,Me=x.sheen>0,Vt=x.transmission>0,Gt=ce&&!!x.anisotropyMap,H=K&&!!x.clearcoatMap,z=K&&!!x.clearcoatNormalMap,et=K&&!!x.clearcoatRoughnessMap,gt=ae&&!!x.diffuseRoughnessMap,ut=Mt&&!!x.iridescenceMap,St=Mt&&!!x.iridescenceThicknessMap,bt=Me&&!!x.sheenColorMap,lt=Me&&!!x.sheenRoughnessMap,ht=!!x.specularMap,vt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,$=Vt&&!!x.transmissionMap,ot=Vt&&!!x.thicknessMap,mt=!!x.gradientMap,xt=!!x.alphaMap,Et=x.alphaTest>0,Rt=!!x.alphaHash,Wt=!!x.extensions,dt=Zn;x.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(dt=i.toneMapping);let jt=pt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ot={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:T,fragmentShader:C,defines:x.defines,customVertexShaderID:A,customFragmentShaderID:F,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:j,batchingColor:j&&b._colorsTexture!==null,instancing:Z,instancingColor:Z&&b.instanceColor!==null,instancingMorph:Z&&b.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:at,envMap:ft,envMapMode:ft&&V.mapping,envMapPMREM:pt,envMapMaxLod:pt?jt.length-1:null,envMapSize:pt?jt[0].width:null,aoMap:rt,lightMap:ct,bumpMap:_t,normalMap:yt,displacementMap:kt,emissiveMap:Dt,normalMapObjectSpace:yt&&x.normalMapType===Vu,normalMapTangentSpace:yt&&x.normalMapType===Ic,packedNormalMap:yt&&x.normalMapType===Ic&&r1(x.normalMap.format),metalnessMap:se,roughnessMap:$t,anisotropy:ce,anisotropyMap:Gt,clearcoat:K,clearcoatMap:H,clearcoatNormalMap:z,clearcoatRoughnessMap:et,diffuseRoughness:ae,diffuseRoughnessMap:gt,dispersion:Yt,retroreflection:Jt,iridescence:Mt,iridescenceMap:ut,iridescenceThicknessMap:St,sheen:Me,sheenColorMap:bt,sheenRoughnessMap:lt,specularMap:ht,specularColorMap:vt,specularIntensityMap:Lt,transmission:Vt,transmissionMap:$,thicknessMap:ot,gradientMap:mt,opaque:x.transparent===!1&&x.blending===zs&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:Et,alphaHash:Rt,combine:x.combine,mapUv:Q&&f(x.map.channel),aoMapUv:rt&&f(x.aoMap.channel),lightMapUv:ct&&f(x.lightMap.channel),bumpMapUv:_t&&f(x.bumpMap.channel),normalMapUv:yt&&f(x.normalMap.channel),displacementMapUv:kt&&f(x.displacementMap.channel),emissiveMapUv:Dt&&f(x.emissiveMap.channel),metalnessMapUv:se&&f(x.metalnessMap.channel),roughnessMapUv:$t&&f(x.roughnessMap.channel),anisotropyMapUv:Gt&&f(x.anisotropyMap.channel),clearcoatMapUv:H&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:z&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(x.sheenRoughnessMap.channel),specularMapUv:ht&&f(x.specularMap.channel),specularColorMapUv:vt&&f(x.specularColorMap.channel),specularIntensityMapUv:Lt&&f(x.specularIntensityMap.channel),transmissionMapUv:$&&f(x.transmissionMap.channel),thicknessMapUv:ot&&f(x.thicknessMap.channel),alphaMapUv:xt&&f(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(yt||ce),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!U.attributes.uv&&(Q||xt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:X,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:E,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&oe.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&oe.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Re,flipSided:x.side===ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||j)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)y.push(N),y.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let y=h[x.type],N;if(y){let L=Jn[y];N=tf.clone(L.uniforms)}else N=x.uniforms;return N}function S(x,y){let N=u.get(y);return N!==void 0?++N.usedTimes:(N=new i1(i,y,x,s),l.push(N),u.set(y,N)),N}function w(x){if(--x.usedTimes===0){let y=l.indexOf(x);l[y]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:R,programs:l,dispose:M}}function o1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function l1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,m,g){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=p,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=m,_.group=g),t++,_}function c(h,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let S=o(h,f,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function l(h,f,p,v,m,g){let _=o(h,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(h,f){e.length>1&&e.sort(h||l1),n.length>1&&n.sort(f||Mf),s.length>1&&s.sort(f||Mf)}function d(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function c1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Sf,i.set(n,[a])):s>=r.length?(a=new Sf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function h1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new ne};break;case"SpotLight":e={position:new tt,direction:new tt,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function u1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var f1=0;function d1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p1(i){let t=new h1,e=u1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new ve,a=new ve;function o(l){let u=0,d=0,h=0,f=0,p=0,v=0,m=0,g=0,_=0,S=0,w=0,R=0,M=0,x=0,y=0,N=0;l.sort(d1);for(let b=0,P=l.length;b<P;b++){let I=l[b],U=I.color,G=I.intensity,O=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ni?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*G,d+=U.g*G,h+=U.b*G;else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,D=e.get(I);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=D,n.sunShadowMap[p]=V;let Y=q.getViewportCount();for(let E=0;E<Y;E++)n.sunShadowMatrix[v+E]=q.getMatrix(E),n.sunShadowCascade[v+E]=q._cascadeData[E];v+=Y,p++}n.sun[f]=W,f++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,D=e.get(I);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,n.directionalShadow[m]=D,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=I.shadow.matrix,R++}n.directional[m]=W,m++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(U).multiplyScalar(G),W.distance=O,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let q=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,q.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[_]=q.matrix,I.castShadow){let D=e.get(I);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=V,x++}_++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(U).multiplyScalar(G),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=W,S++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let q=I.shadow,D=e.get(I);D.shadowIntensity=q.intensity,D.shadowBias=q.bias,D.shadowNormalBias=q.normalBias,D.shadowRadius=q.radius,D.shadowMapSize=q.mapSize,D.shadowCameraNear=q.camera.near,D.shadowCameraFar=q.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(G),W.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[w]=W,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==S||L.hemiLength!==w||L.numSunShadows!==p||L.numDirectionalShadows!==R||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=w,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=S,L.hemiLength=w,L.numSunShadows=p,L.numDirectionalShadows=R,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=y,n.version=f1++)}function c(l,u){let d=0,h=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let w=l[_];if(w.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),h++}else if(w.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let R=n.rectArea[v];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function bf(i){let t=new p1(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function m1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bf(i),t.set(s,[o])):r>=a.length?(o=new bf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`,_1=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],y1=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],wf=new ve,Nr=new tt,$c=new tt;function v1(i,t,e){let n=new ts,s=new re,r=new re,a=new ue,o=new qa,c=new Ya,l={},u=e.maxTextureSize,d={[Li]:ze,[ze]:Li,[Re]:Re},h=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:g1,fragmentShader:x1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ye;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let g=this.type;this.render=function(M,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===bu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let N=i.getRenderTarget(),L=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),P=i.state;P.setBlending(es),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=M.length;U<G;U++){let O=M[U],V=O.shadow;if(V===void 0){Xt("WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let W=V.getFrameExtents();s.multiply(W),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Fs){if(O.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new _n(s.x,s.y,{format:Ni,type:Fn,minFilter:on,magFilter:on,generateMipmaps:!1}),V.map.texture.name=O.name+".shadowMap",V.map.depthTexture=new ci(s.x,s.y,En),V.map.depthTexture.name=O.name+".shadowMapDepth",V.map.depthTexture.format=Xn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ee,V.map.depthTexture.magFilter=Ee}else O.isPointLight?(V.map=new Fr(s.x),V.map.depthTexture=new _r(s.x,Un)):(V.map=new _n(s.x,s.y),V.map.depthTexture=new ci(s.x,s.y,Un)),V.map.depthTexture.name=O.name+".shadowMap",V.map.depthTexture.format=Xn,this.type===wr?(V.map.depthTexture.compareFunction=q?Dc:Lc,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ee,V.map.depthTexture.magFilter=Ee);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let D=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();O.isPointLight!==!0&&V.updateMatrices(O,y);let Y=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:y.layers;for(let E=0;E<D;E++){let T=V.getCamera(E);if(O.isPointLight){let C=V.camera,A=V.matrix,F=O.distance||C.far;F!==C.far&&(C.far=F,C.updateProjectionMatrix()),Nr.setFromMatrixPosition(O.matrixWorld),C.position.copy(Nr),$c.copy(C.position),$c.add(_1[E]),C.up.copy(y1[E]),C.lookAt($c),C.updateMatrixWorld(),A.makeTranslation(-Nr.x,-Nr.y,-Nr.z),wf.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),V._frustum.setFromProjectionMatrix(wf,C.coordinateSystem,C.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,E),i.clear();else{E===0&&(i.setRenderTarget(V.map),i.clear());let C=V.getViewport(E);a.set(r.x*C.x,r.y*C.y,r.x*C.z,r.y*C.w),P.viewport(a)}n=V.getFrustum(E),w(x,y,T,O,Y,this.type)}V.isPointLightShadow!==!0&&this.type===Fs&&_(V,y),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,L,b)};function _(M,x){let y=t.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new _n(s.x,s.y,{format:Ni,type:Fn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,y,h,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,y,f,v,null)}function S(M,x,y,N){let L=null,b=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(b!==void 0)L=b;else if(L=y.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=L.uuid,I=x.uuid,U=l[P];U===void 0&&(U={},l[P]=U);let G=U[I];G===void 0&&(G=L.clone(),U[I]=G,x.addEventListener("dispose",R)),L=G}if(L.visible=x.visible,L.wireframe=x.wireframe,N===Fs?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let P=i.properties.get(L);P.light=y}return L}function w(M,x,y,N,L,b){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Fs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let U=t.update(M),G=M.material;if(Array.isArray(G)){let O=U.groups;for(let V=0,W=O.length;V<W;V++){let q=O[V],D=G[q.materialIndex];if(D&&D.visible){let Y=S(M,D,N,b);M.onBeforeShadow(i,M,x,y,U,Y,q),i.renderBufferDirect(y,null,U,Y,M,q),M.onAfterShadow(i,M,x,y,U,Y,q)}}}else if(G.visible){let O=S(M,G,N,b);M.onBeforeShadow(i,M,x,y,U,O,null),i.renderBufferDirect(y,null,U,O,M,null),M.onAfterShadow(i,M,x,y,U,O,null)}}let I=M.children;for(let U=0,G=I.length;U<G;U++)w(I[U],x,y,N,L,b)}function R(M){M.target.removeEventListener("dispose",R);for(let y in l){let N=l[y],L=M.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function M1(i,t){function e(){let $=!1,ot=new ue,mt=null,xt=new ue(0,0,0,0);return{setMask:function(Et){mt!==Et&&!$&&(i.colorMask(Et,Et,Et,Et),mt=Et)},setLocked:function(Et){$=Et},setClear:function(Et,Rt,Wt,dt,jt){jt===!0&&(Et*=dt,Rt*=dt,Wt*=dt),ot.set(Et,Rt,Wt,dt),xt.equals(ot)===!1&&(i.clearColor(Et,Rt,Wt,dt),xt.copy(ot))},reset:function(){$=!1,mt=null,xt.set(-1,0,0,0)}}}function n(){let $=!1,ot=!1,mt=null,xt=null,Et=null;return{setReversed:function(Rt){if(ot!==Rt){let Wt=t.get("EXT_clip_control");Rt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),ot=Rt;let dt=Et;Et=null,this.setClear(dt)}},getReversed:function(){return ot},setTest:function(Rt){Rt?X(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Rt){mt!==Rt&&!$&&(i.depthMask(Rt),mt=Rt)},setFunc:function(Rt){if(ot&&(Rt=ju[Rt]),xt!==Rt){switch(Rt){case Aa:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Rs:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Rt}},setLocked:function(Rt){$=Rt},setClear:function(Rt){Et!==Rt&&(Et=Rt,ot&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){$=!1,mt=null,xt=null,Et=null,ot=!1}}}function s(){let $=!1,ot=null,mt=null,xt=null,Et=null,Rt=null,Wt=null,dt=null,jt=null;return{setTest:function(Ot){$||(Ot?X(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Ot){ot!==Ot&&!$&&(i.stencilMask(Ot),ot=Ot)},setFunc:function(Ot,Ct,Ut){(mt!==Ot||xt!==Ct||Et!==Ut)&&(i.stencilFunc(Ot,Ct,Ut),mt=Ot,xt=Ct,Et=Ut)},setOp:function(Ot,Ct,Ut){(Rt!==Ot||Wt!==Ct||dt!==Ut)&&(i.stencilOp(Ot,Ct,Ut),Rt=Ot,Wt=Ct,dt=Ut)},setLocked:function(Ot){$=Ot},setClear:function(Ot){jt!==Ot&&(i.clearStencil(Ot),jt=Ot)},reset:function(){$=!1,ot=null,mt=null,xt=null,Et=null,Rt=null,Wt=null,dt=null,jt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,S=null,w=null,R=null,M=null,x=null,y=new ne(0,0,0),N=0,L=!1,b=null,P=null,I=null,U=null,G=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=W>=2);let D=null,Y={},E=i.getParameter(i.SCISSOR_BOX),T=i.getParameter(i.VIEWPORT),C=new ue().fromArray(E),A=new ue().fromArray(T);function F($,ot,mt,xt){let Et=new Uint8Array(4),Rt=i.createTexture();i.bindTexture($,Rt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<mt;Wt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(ot+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Rt}let k={};k[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(Es),yt(!1),kt(lc),X(i.CULL_FACE),ct(es);function X($){u[$]!==!0&&(i.enable($),u[$]=!0)}function Z($){u[$]!==!1&&(i.disable($),u[$]=!1)}function j($,ot){return $===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ot&&h[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),h[i.DRAW_FRAMEBUFFER]=ot,h[i.READ_FRAMEBUFFER]=ot,!0):h[$]===ot?!1:(i.bindFramebuffer($,ot),h[$]=ot,!0)}function Q($){return $===i.FRAMEBUFFER&&($=i.DRAW_FRAMEBUFFER),h[$]||null}function at($,ot){let mt=p,xt=!1;if($){mt=f.get(ot),mt===void 0&&(mt=[],f.set(ot,mt));let Et=$.textures;if(mt.length!==Et.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Wt=Et.length;Rt<Wt;Rt++)mt[Rt]=i.COLOR_ATTACHMENT0+Rt;mt.length=Et.length,xt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(mt)}function ft($){return v!==$?(i.useProgram($),v=$,!0):!1}let pt={[ns]:i.FUNC_ADD,[wu]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};pt[Au]=i.MIN,pt[Eu]=i.MAX;let rt={[lo]:i.ZERO,[co]:i.ONE,[Ru]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[ho]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[dc]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[uo]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Fu]:i.ONE_MINUS_CONSTANT_ALPHA};function ct($,ot,mt,xt,Et,Rt,Wt,dt,jt,Ot){if($===es){m===!0&&(Z(i.BLEND),m=!1);return}if(m===!1&&(X(i.BLEND),m=!0),$!==oo){if($!==g||Ot!==L){if((_!==ns||R!==ns)&&(i.blendEquation(i.FUNC_ADD),_=ns,R=ns),Ot)switch($){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",$);break}else switch($){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",$);break}S=null,w=null,M=null,x=null,y.set(0,0,0),N=0,g=$,L=Ot}return}Et=Et||ot,Rt=Rt||mt,Wt=Wt||xt,(ot!==_||Et!==R)&&(i.blendEquationSeparate(pt[ot],pt[Et]),_=ot,R=Et),(mt!==S||xt!==w||Rt!==M||Wt!==x)&&(i.blendFuncSeparate(rt[mt],rt[xt],rt[Rt],rt[Wt]),S=mt,w=xt,M=Rt,x=Wt),(dt.equals(y)===!1||jt!==N)&&(i.blendColor(dt.r,dt.g,dt.b,jt),y.copy(dt),N=jt),g=$,L=!1}function _t($,ot){$.side===Re?Z(i.CULL_FACE):X(i.CULL_FACE);let mt=$.side===ze;ot&&(mt=!mt),yt(mt),$.blending===zs&&$.transparent===!1?ct(es):ct($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let xt=$.stencilWrite;o.setTest(xt),xt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),se($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt($){b!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),b=$)}function kt($){$!==Mu?(X(i.CULL_FACE),$!==P&&($===lc?i.cullFace(i.BACK):$===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),P=$}function Dt($){$!==I&&(V&&i.lineWidth($),I=$)}function se($,ot,mt){$?(X(i.POLYGON_OFFSET_FILL),(U!==ot||G!==mt)&&(U=ot,G=mt,a.getReversed()&&(ot=-ot,mt=-mt),i.polygonOffset(ot,mt))):Z(i.POLYGON_OFFSET_FILL)}function $t($){$?X(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function ce($){$===void 0&&($=i.TEXTURE0+O-1),D!==$&&(i.activeTexture($),D=$)}function K($,ot,mt){mt===void 0&&(D===null?mt=i.TEXTURE0+O-1:mt=D);let xt=Y[mt];xt===void 0&&(xt={type:void 0,texture:void 0},Y[mt]=xt),(xt.type!==$||xt.texture!==ot)&&(D!==mt&&(i.activeTexture(mt),D=mt),i.bindTexture($,ot||k[$]),xt.type=$,xt.texture=ot)}function ae(){let $=Y[D];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch($){qt("WebGLState:",$)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch($){qt("WebGLState:",$)}}function Mt(){try{i.texSubImage2D(...arguments)}catch($){qt("WebGLState:",$)}}function Me(){try{i.texSubImage3D(...arguments)}catch($){qt("WebGLState:",$)}}function Vt(){try{i.compressedTexSubImage2D(...arguments)}catch($){qt("WebGLState:",$)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch($){qt("WebGLState:",$)}}function H(){try{i.texStorage2D(...arguments)}catch($){qt("WebGLState:",$)}}function z(){try{i.texStorage3D(...arguments)}catch($){qt("WebGLState:",$)}}function et(){try{i.texImage2D(...arguments)}catch($){qt("WebGLState:",$)}}function gt(){try{i.texImage3D(...arguments)}catch($){qt("WebGLState:",$)}}function ut($){return d[$]!==void 0?d[$]:i.getParameter($)}function St($,ot){d[$]!==ot&&(i.pixelStorei($,ot),d[$]=ot)}function bt($){C.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),C.copy($))}function lt($){A.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),A.copy($))}function ht($,ot){let mt=l.get(ot);mt===void 0&&(mt=new WeakMap,l.set(ot,mt));let xt=mt.get($);xt===void 0&&(xt=i.getUniformBlockIndex(ot,$.name),i.uniformBlockBinding(ot,xt,xt),mt.set($,xt))}function vt($,ot,mt){let Et=l.get(ot).get($);c[Et]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,mt),c[Et]=mt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},D=null,Y={},h={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,S=null,w=null,R=null,M=null,x=null,y=new ne(0,0,0),N=0,L=!1,b=null,P=null,I=null,U=null,G=null,C.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:Z,bindFramebuffer:j,getBoundFramebuffer:Q,drawBuffers:at,useProgram:ft,setBlending:ct,setMaterial:_t,setFlipSided:yt,setCullFace:kt,setLineWidth:Dt,setPolygonOffset:se,setScissorTest:$t,activeTexture:ce,bindTexture:K,unbindTexture:ae,compressedTexImage2D:Yt,compressedTexImage3D:Jt,texImage2D:et,texImage3D:gt,pixelStorei:St,getParameter:ut,updateUBOMapping:ht,uniformBlockBinding:vt,texStorage2D:H,texStorage3D:z,texSubImage2D:Mt,texSubImage3D:Me,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Gt,scissor:bt,viewport:lt,reset:Lt}}function S1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(H=>p.delete(H)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,z){return m?new OffscreenCanvas(H,z):lr("canvas")}function _(H,z,et){let gt=1,ut=Gt(H);if((ut.width>et||ut.height>et)&&(gt=et/Math.max(ut.width,ut.height)),gt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let St=Math.floor(gt*ut.width),bt=Math.floor(gt*ut.height);h===void 0&&(h=g(St,bt));let lt=z?g(St,bt):h;return lt.width=St,lt.height=bt,lt.getContext("2d").drawImage(H,0,0,St,bt),Xt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+St+"x"+bt+")."),lt}else return"data"in H&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),H;return H}function S(H){return H.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function w(H){i.generateMipmap(H)}function R(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(H,z,et,gt,ut,St=!1){if(H!==null){if(i[H]!==void 0)return i[H];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let bt;gt&&(bt=t.get("EXT_texture_norm16"),bt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=z;if(z===i.RED&&(et===i.FLOAT&&(lt=i.R32F),et===i.HALF_FLOAT&&(lt=i.R16F),et===i.UNSIGNED_BYTE&&(lt=i.R8),et===i.UNSIGNED_SHORT&&bt&&(lt=bt.R16_EXT),et===i.SHORT&&bt&&(lt=bt.R16_SNORM_EXT)),z===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(lt=i.R8UI),et===i.UNSIGNED_SHORT&&(lt=i.R16UI),et===i.UNSIGNED_INT&&(lt=i.R32UI),et===i.BYTE&&(lt=i.R8I),et===i.SHORT&&(lt=i.R16I),et===i.INT&&(lt=i.R32I)),z===i.RG&&(et===i.FLOAT&&(lt=i.RG32F),et===i.HALF_FLOAT&&(lt=i.RG16F),et===i.UNSIGNED_BYTE&&(lt=i.RG8),et===i.UNSIGNED_SHORT&&bt&&(lt=bt.RG16_EXT),et===i.SHORT&&bt&&(lt=bt.RG16_SNORM_EXT)),z===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(lt=i.RG8UI),et===i.UNSIGNED_SHORT&&(lt=i.RG16UI),et===i.UNSIGNED_INT&&(lt=i.RG32UI),et===i.BYTE&&(lt=i.RG8I),et===i.SHORT&&(lt=i.RG16I),et===i.INT&&(lt=i.RG32I)),z===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),et===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),et===i.UNSIGNED_INT&&(lt=i.RGB32UI),et===i.BYTE&&(lt=i.RGB8I),et===i.SHORT&&(lt=i.RGB16I),et===i.INT&&(lt=i.RGB32I)),z===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),et===i.UNSIGNED_INT&&(lt=i.RGBA32UI),et===i.BYTE&&(lt=i.RGBA8I),et===i.SHORT&&(lt=i.RGBA16I),et===i.INT&&(lt=i.RGBA32I)),z===i.RGB&&(et===i.UNSIGNED_SHORT&&bt&&(lt=bt.RGB16_EXT),et===i.SHORT&&bt&&(lt=bt.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),z===i.RGBA){let ht=St?ar:oe.getTransfer(ut);et===i.FLOAT&&(lt=i.RGBA32F),et===i.HALF_FLOAT&&(lt=i.RGBA16F),et===i.UNSIGNED_BYTE&&(lt=ht===ye?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&bt&&(lt=bt.RGBA16_EXT),et===i.SHORT&&bt&&(lt=bt.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(H,z){let et;return H?z===null||z===Un||z===is?et=i.DEPTH24_STENCIL8:z===En?et=i.DEPTH32F_STENCIL8:z===Os&&(et=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===Un||z===is?et=i.DEPTH_COMPONENT24:z===En?et=i.DEPTH_COMPONENT32F:z===Os&&(et=i.DEPTH_COMPONENT16),et}function y(H,z){return S(H)===!0||H.isFramebufferTexture&&H.minFilter!==Ee&&H.minFilter!==on?Math.log2(Math.max(z.width,z.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?z.mipmaps.length:1}function N(H){let z=new WeakRef(H);n.get(H).__ref=z,p.add(z),v.register(H,z,z)}function L(H){let z=n.get(H).__ref;z!==void 0&&(p.delete(z),v.unregister(z))}function b(H){I(H.target)}function P(H){U(H.target)}function I(H){H.removeEventListener("dispose",b),L(H),O(H),H.isVideoTexture&&u.delete(H),H.isHTMLTexture&&d.delete(H)}function U(H){H.removeEventListener("dispose",P),L(H),W(H)}function G(){for(let H of p){let z=H.deref();z!==void 0&&(z.isRenderTarget===!0?U(z):I(z))}p.clear(),d.clear()}function O(H){let z=n.get(H);if(z.__webglInit===void 0)return;let et=H.source,gt=f.get(et);if(gt){let ut=gt[z.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&V(H),Object.keys(gt).length===0&&f.delete(et)}n.remove(H)}function V(H){let z=n.get(H);i.deleteTexture(z.__webglTexture);let et=H.source,gt=f.get(et);delete gt[z.__cacheKey],a.memory.textures--}function W(H){let z=n.get(H);z.__depthDisposeCallback&&z.__depthDisposeCallback();let et=H.depthTexture;if(et&&et.renderTarget===H&&I(et),H.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(z.__webglFramebuffer[ut]))for(let St=0;St<z.__webglFramebuffer[ut].length;St++)i.deleteFramebuffer(z.__webglFramebuffer[ut][St]);else i.deleteFramebuffer(z.__webglFramebuffer[ut]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[ut])}else{if(Array.isArray(z.__webglFramebuffer))for(let ut=0;ut<z.__webglFramebuffer.length;ut++)i.deleteFramebuffer(z.__webglFramebuffer[ut]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let ut=0;ut<z.__webglColorRenderbuffer.length;ut++)z.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[ut]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let gt=H.textures;for(let ut=0,St=gt.length;ut<St;ut++){let bt=n.get(gt[ut]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(gt[ut])}n.remove(H)}let q=0;function D(){q=0}function Y(){return q}function E(H){q=H}function T(){let H=q;return H>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,H}function C(H){let z=[];return z.push(H.wrapS),z.push(H.wrapT),z.push(H.wrapR||0),z.push(H.magFilter),z.push(H.minFilter),z.push(H.anisotropy),z.push(H.internalFormat),z.push(H.format),z.push(H.type),z.push(H.generateMipmaps),z.push(H.mipmapsAutoUpdate),z.push(H.premultiplyAlpha),z.push(H.flipY),z.push(H.unpackAlignment),z.push(H.colorSpace),z.join()}function A(H,z){let et=n.get(H);if(H.isVideoTexture&&Me(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&et.__version!==H.version){let gt=H.image;if(gt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(et,H,z);return}}else H.isExternalTexture&&(et.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+z)}function F(H,z){let et=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&et.__version!==H.version){ct(et,H,z);return}else H.isExternalTexture&&(et.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+z)}function k(H,z){let et=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&et.__version!==H.version){ct(et,H,z);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+z)}function X(H,z){let et=n.get(H);if(H.version>0&&et.__version!==H.version){_t(et,H,z);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+z)}let Z={[La]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},j={[Ee]:i.NEAREST,[fo]:i.NEAREST_MIPMAP_NEAREST,[bc]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Bu]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},Q={[Hu]:i.NEVER,[Nc]:i.ALWAYS,[Wu]:i.LESS,[Lc]:i.LEQUAL,[Xu]:i.EQUAL,[Dc]:i.GEQUAL,[qu]:i.GREATER,[Yu]:i.NOTEQUAL};function at(H,z){let et=z.magFilter,gt=z.minFilter;if(z.type===En&&z.format!==Xn&&z.format!==$n&&t.has("OES_texture_float_linear")===!1&&((et!==Ee||gt!==Ee&&gt!==fo)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=Ee,gt=gt!==Ee&&gt!==on&&z.mipmaps.length>0?fo:Ee),i.texParameteri(H,i.TEXTURE_WRAP_S,Z[z.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,Z[z.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,Z[z.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,j[et]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,j[gt]),z.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,Q[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===Ee||z.minFilter!==bc&&z.minFilter!==ui||z.type===En&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||n.get(z).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(H,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),n.get(z).__currentAnisotropy=z.anisotropy}}}function ft(H,z){let et=!1;H.__webglInit===void 0&&(H.__webglInit=!0,z.addEventListener("dispose",b),N(z));let gt=z.source,ut=f.get(gt);ut===void 0&&(ut={},f.set(gt,ut));let St=C(z);if(St!==H.__cacheKey){ut[St]===void 0&&(ut[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),ut[St].usedTimes++;let bt=ut[H.__cacheKey];bt!==void 0&&(ut[H.__cacheKey].usedTimes--,bt.usedTimes===0&&V(z)),H.__cacheKey=St,H.__webglTexture=ut[St].texture}return et}function pt(H,z,et){return Math.floor(Math.floor(H/et)/z)}function rt(H,z,et,gt){let St=H.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,et,gt,z.data);else{St.sort((Lt,$)=>Lt.start-$.start);let bt=0;for(let Lt=1;Lt<St.length;Lt++){let $=St[bt],ot=St[Lt],mt=$.start+$.count,xt=pt(ot.start,z.width,4),Et=pt($.start,z.width,4);ot.start<=mt+1&&xt===Et&&pt(ot.start+ot.count-1,z.width,4)===xt?$.count=Math.max($.count,ot.start+ot.count-$.start):(++bt,St[bt]=ot)}St.length=bt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,z.width);for(let Lt=0,$=St.length;Lt<$;Lt++){let ot=St[Lt],mt=Math.floor(ot.start/4),xt=Math.ceil(ot.count/4),Et=mt%z.width,Rt=Math.floor(mt/z.width),Wt=xt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Rt,Wt,dt,et,gt,z.data)}H.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ct(H,z,et){let gt=i.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),z.isData3DTexture&&(gt=i.TEXTURE_3D);let ut=ft(H,z),St=z.source;e.bindTexture(gt,H.__webglTexture,i.TEXTURE0+et);let bt=n.get(St);if(St.version!==bt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let dt=oe.getPrimaries(oe.workingColorSpace),jt=z.colorSpace===On?null:oe.getPrimaries(z.colorSpace),Ot=z.colorSpace===On||dt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment);let ht=_(z.image,!1,s.maxTextureSize);ht=Vt(z,ht);let vt=r.convert(z.format,z.colorSpace),Lt=r.convert(z.type),$=M(z.internalFormat,vt,Lt,z.normalized,z.colorSpace,z.isVideoTexture);at(gt,z);let ot,mt=z.mipmaps,xt=z.isVideoTexture!==!0,Et=bt.__version===void 0||ut===!0,Rt=St.dataReady,Wt=y(z,ht);if(z.isDepthTexture)$=x(z.format===$n,z.type),Et&&(xt?e.texStorage2D(i.TEXTURE_2D,1,$,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,$,ht.width,ht.height,0,vt,Lt,null));else if(z.isDataTexture)if(mt.length>0){xt&&Et&&e.texStorage2D(i.TEXTURE_2D,Wt,$,mt[0].width,mt[0].height);for(let dt=0,jt=mt.length;dt<jt;dt++)ot=mt[dt],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,vt,Lt,ot.data):e.texImage2D(i.TEXTURE_2D,dt,$,ot.width,ot.height,0,vt,Lt,ot.data);z.generateMipmaps=!1}else xt?(Et&&e.texStorage2D(i.TEXTURE_2D,Wt,$,ht.width,ht.height),Rt&&rt(z,ht,vt,Lt)):e.texImage2D(i.TEXTURE_2D,0,$,ht.width,ht.height,0,vt,Lt,ht.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){xt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,$,mt[0].width,mt[0].height,ht.depth);for(let dt=0,jt=mt.length;dt<jt;dt++)if(ot=mt[dt],z.format!==zn)if(vt!==null)if(xt){if(Rt)if(z.layerUpdates.size>0){let Ot=Gc(ot.width,ot.height,z.format,z.type);for(let Ct of z.layerUpdates){let Ut=ot.data.subarray(Ct*Ot/ot.data.BYTES_PER_ELEMENT,(Ct+1)*Ot/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ct,ot.width,ot.height,1,vt,Ut)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,ht.depth,vt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,$,ot.width,ot.height,ht.depth,0,ot.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,ht.depth,vt,Lt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,$,ot.width,ot.height,ht.depth,0,vt,Lt,ot.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{xt&&Et&&e.texStorage2D(i.TEXTURE_2D,Wt,$,mt[0].width,mt[0].height);for(let dt=0,jt=mt.length;dt<jt;dt++)ot=mt[dt],z.format!==zn?vt!==null?xt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,vt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,$,ot.width,ot.height,0,ot.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,vt,Lt,ot.data):e.texImage2D(i.TEXTURE_2D,dt,$,ot.width,ot.height,0,vt,Lt,ot.data)}else if(z.isDataArrayTexture)if(xt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,$,ht.width,ht.height,ht.depth),Rt)if(z.layerUpdates.size>0){let dt=Gc(ht.width,ht.height,z.format,z.type);for(let jt of z.layerUpdates){let Ot=ht.data.subarray(jt*dt/ht.data.BYTES_PER_ELEMENT,(jt+1)*dt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,ht.width,ht.height,1,vt,Lt,Ot)}z.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,vt,Lt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,ht.width,ht.height,ht.depth,0,vt,Lt,ht.data);else if(z.isData3DTexture)xt?(Et&&e.texStorage3D(i.TEXTURE_3D,Wt,$,ht.width,ht.height,ht.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,vt,Lt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,$,ht.width,ht.height,ht.depth,0,vt,Lt,ht.data);else if(z.isFramebufferTexture){if(Et)if(xt)e.texStorage2D(i.TEXTURE_2D,Wt,$,ht.width,ht.height);else{let dt=ht.width,jt=ht.height;for(let Ot=0;Ot<Wt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,$,dt,jt,0,vt,Lt,null),dt>>=1,jt>>=1}}else if(z.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==dt){dt.appendChild(ht),d.add(z),dt.onpaint=Ut=>{let he=Ut.changedElements;for(let ln of d)he.includes(ln.image)&&(ln.needsUpdate=!0)},dt.requestPaint();return}let jt;try{jt=dt.getElementImageDefaultSize(ht)}catch(Ut){if(Ut.name!=="InvalidStateError")throw Ut;dt.requestPaint();return}let Ot=Math.ceil(jt.width),Ct=Math.ceil(jt.height);if(Ot===0||Ct===0)return;(Et||H.__width!==Ot||H.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=Ot,H.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ht,{width:Ot,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(xt&&Et){let dt=Gt(mt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,$,dt.width,dt.height)}for(let dt=0,jt=mt.length;dt<jt;dt++)ot=mt[dt],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt,Lt,ot):e.texImage2D(i.TEXTURE_2D,dt,$,vt,Lt,ot);z.generateMipmaps=!1}else if(xt){if(Et){let dt=Gt(ht);e.texStorage2D(i.TEXTURE_2D,Wt,$,dt.width,dt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Lt,ht)}else e.texImage2D(i.TEXTURE_2D,0,$,vt,Lt,ht);S(z)&&z.mipmapsAutoUpdate===!0&&w(gt),bt.__version=St.version,z.onUpdate&&z.onUpdate(z)}H.__version=z.version}function _t(H,z,et){if(z.image.length!==6)return;let gt=ft(H,z),ut=z.source;e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+et);let St=n.get(ut);if(ut.version!==St.__version||gt===!0){e.activeTexture(i.TEXTURE0+et);let bt=oe.getPrimaries(oe.workingColorSpace),lt=z.colorSpace===On?null:oe.getPrimaries(z.colorSpace),ht=z.colorSpace===On||bt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let vt=z.isCompressedTexture||z.image[0].isCompressedTexture,Lt=z.image[0]&&z.image[0].isDataTexture,$=[];for(let Ct=0;Ct<6;Ct++)!vt&&!Lt?$[Ct]=_(z.image[Ct],!0,s.maxCubemapSize):$[Ct]=Lt?z.image[Ct].image:z.image[Ct],$[Ct]=Vt(z,$[Ct]);let ot=$[0],mt=r.convert(z.format,z.colorSpace),xt=r.convert(z.type),Et=M(z.internalFormat,mt,xt,z.normalized,z.colorSpace),Rt=z.isVideoTexture!==!0,Wt=St.__version===void 0||gt===!0,dt=ut.dataReady,jt=y(z,ot);at(i.TEXTURE_CUBE_MAP,z);let Ot;if(z.isDepthTexture){if(Et=x(z.format===$n,z.type),Wt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,ot.width,ot.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,ot.width,ot.height,0,mt,xt,null)}else if(vt){Rt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Et,ot.width,ot.height);for(let Ct=0;Ct<6;Ct++){Ot=$[Ct].mipmaps;for(let Ut=0;Ut<Ot.length;Ut++){let he=Ot[Ut];z.format!==zn?mt!==null?Rt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut,0,0,he.width,he.height,mt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut,Et,he.width,he.height,0,he.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut,0,0,he.width,he.height,mt,xt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut,Et,he.width,he.height,0,mt,xt,he.data)}}}else{if(Ot=z.mipmaps,Rt&&Wt){Ot.length>0&&jt++;let Ct=Gt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Et,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Lt){Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,$[Ct].width,$[Ct].height,mt,xt,$[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,$[Ct].width,$[Ct].height,0,mt,xt,$[Ct].data);for(let Ut=0;Ut<Ot.length;Ut++){let ln=Ot[Ut].image[Ct].image;Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut+1,0,0,ln.width,ln.height,mt,xt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut+1,Et,ln.width,ln.height,0,mt,xt,ln.data)}}else{Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,mt,xt,$[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Et,mt,xt,$[Ct]);for(let Ut=0;Ut<Ot.length;Ut++){let he=Ot[Ut];Rt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut+1,0,0,mt,xt,he.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ut+1,Et,mt,xt,he.image[Ct])}}}S(z)&&z.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),St.__version=ut.version,z.onUpdate&&z.onUpdate(z)}H.__version=z.version}function yt(H,z,et,gt,ut,St){let bt=r.convert(et.format,et.colorSpace),lt=r.convert(et.type),ht=M(et.internalFormat,bt,lt,et.normalized,et.colorSpace),vt=n.get(z),Lt=n.get(et);if(Lt.__renderTarget=z,!vt.__hasExternalTextures){let $=Math.max(1,z.width>>St),ot=Math.max(1,z.height>>St);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,St,ht,$,ot,z.depth,0,bt,lt,null):e.texImage2D(ut,St,ht,$,ot,0,bt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,H),Mt(z)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ut,Lt.__webglTexture,0,Jt(z)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ut,Lt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(H,z,et){if(i.bindRenderbuffer(i.RENDERBUFFER,H),z.depthBuffer){let gt=z.depthTexture,ut=gt&&gt.isDepthTexture?gt.type:null,St=x(z.stencilBuffer,ut),bt=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(z)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(z),St,z.width,z.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(z),St,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,St,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,H)}else{let gt=z.textures;for(let ut=0;ut<gt.length;ut++){let St=gt[ut],bt=r.convert(St.format,St.colorSpace),lt=r.convert(St.type),ht=M(St.internalFormat,bt,lt,St.normalized,St.colorSpace);Mt(z)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(z),ht,z.width,z.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(z),ht,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,ht,z.width,z.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(H,z,et){let gt=z.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,H),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(z.depthTexture);ut.__renderTarget=z;let St=gt?z.depthTexture.image[0]:z.depthTexture.image;(!ut.__webglTexture||St.width!==z.width||St.height!==z.height)&&(St.width=z.width,St.height=z.height,z.depthTexture.needsUpdate=!0),gt?X(z.depthTexture,0):A(z.depthTexture,0);let bt=ut.__webglTexture,lt=Jt(z),ht=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,vt=z.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(z.depthTexture.format===Xn)Mt(z)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ht,bt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,ht,bt,0);else if(z.depthTexture.format===$n)Mt(z)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ht,bt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,ht,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(H){let z=n.get(H),et=H.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==H.depthTexture){let gt=H.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),gt){let ut=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,gt.removeEventListener("dispose",ut)};gt.addEventListener("dispose",ut),z.__depthDisposeCallback=ut}z.__boundDepthTexture=gt}if(H.depthTexture&&!z.__autoAllocateDepthBuffer)if(et)for(let gt=0;gt<6;gt++)Dt(z.__webglFramebuffer[gt],H,gt);else H.texture.mipmaps.length>0?Dt(z.__webglFramebuffer[0],H,0):Dt(z.__webglFramebuffer,H,0);else if(et){z.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[gt]),z.__webglDepthbuffer[gt]===void 0)z.__webglDepthbuffer[gt]=i.createRenderbuffer(),kt(z.__webglDepthbuffer[gt],H,!1);else{let ut=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=z.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,St)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=i.createRenderbuffer(),kt(z.__webglDepthbuffer,H,!1);else{let ut=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=z.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(H,z,et){let gt=n.get(H);z!==void 0&&yt(gt.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&se(H)}function ce(H){let z=H.texture,et=n.get(H),gt=n.get(z);H.addEventListener("dispose",P),N(H);let ut=H.textures,St=H.isWebGLCubeRenderTarget===!0,bt=ut.length>1;if(bt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=z.version,a.memory.textures++),St){et.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(z.mipmaps.length>0){et.__webglFramebuffer[lt]=[];for(let ht=0;ht<z.mipmaps.length;ht++)et.__webglFramebuffer[lt][ht]=i.createFramebuffer()}else et.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(z.mipmaps.length>0){et.__webglFramebuffer=[];for(let lt=0;lt<z.mipmaps.length;lt++)et.__webglFramebuffer[lt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(bt)for(let lt=0,ht=ut.length;lt<ht;lt++){let vt=n.get(ut[lt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(H.samples>0&&Mt(H)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let lt=0;lt<ut.length;lt++){let ht=ut[lt];et.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[lt]);let vt=r.convert(ht.format,ht.colorSpace),Lt=r.convert(ht.type),$=M(ht.internalFormat,vt,Lt,ht.normalized,ht.colorSpace,H.isXRRenderTarget===!0),ot=Jt(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,$,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,et.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(et.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),at(i.TEXTURE_CUBE_MAP,z);for(let lt=0;lt<6;lt++)if(z.mipmaps.length>0)for(let ht=0;ht<z.mipmaps.length;ht++)yt(et.__webglFramebuffer[lt][ht],H,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ht);else yt(et.__webglFramebuffer[lt],H,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);S(z)?w(i.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let lt=0,ht=ut.length;lt<ht;lt++){let vt=ut[lt],Lt=n.get(vt),$=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&($=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,Lt.__webglTexture),at($,vt),yt(et.__webglFramebuffer,H,vt,i.COLOR_ATTACHMENT0+lt,$,0),S(vt)&&w($)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(lt=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,gt.__webglTexture),at(lt,z),z.mipmaps.length>0)for(let ht=0;ht<z.mipmaps.length;ht++)yt(et.__webglFramebuffer[ht],H,z,i.COLOR_ATTACHMENT0,lt,ht);else yt(et.__webglFramebuffer,H,z,i.COLOR_ATTACHMENT0,lt,0);S(z)?w(lt):z.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&se(H)}function K(H){let z=H.textures;for(let et=0,gt=z.length;et<gt;et++){let ut=z[et];if(S(ut)&&ut.mipmapsAutoUpdate===!0){let St=R(H),bt=n.get(ut).__webglTexture;e.bindTexture(St,bt),w(St),e.unbindTexture()}}}let ae=[];function Yt(H){if(H.samples>0){if(Mt(H)===!1){let z=H.textures,et=H.width,gt=H.height,ut=i.COLOR_BUFFER_BIT,St=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(H),lt=z.length>1;if(lt)for(let vt=0;vt<z.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<z.length;vt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let Lt=n.get(z[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,et,gt,0,0,et,gt,ut,i.NEAREST),c===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+vt),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&ae.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let vt=0;vt<z.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let Lt=n.get(z[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let z=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[z])}}}function Jt(H){return Math.min(s.maxSamples,H.samples)}function Mt(H){let z=n.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function Me(H){let z=a.render.frame;u.get(H)!==z&&(u.set(H,z),H.update())}function Vt(H,z){let et=H.colorSpace,gt=H.format,ut=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||et!==Ai&&et!==On&&(oe.getTransfer(et)===ye?(gt!==zn||ut!==vn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",et)),z}function Gt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=D,this.getTextureUnits=Y,this.setTextureUnits=E,this.setTexture2D=A,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=X,this.rebindTextures=$t,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Mt,this.dispose=G}function b1(i,t){function e(n,s=On){let r,a=oe.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===zn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===Er||n===Rr||n===Cr||n===Pr)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===Mo||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===To||n===Ao||n===Eo||n===Ro||n===Ir||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===To)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ir)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===zo||n===Oo||n===Bo||n===ko||n===Vo||n===Go||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===Zo||n===Lr||n===$o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T1=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:w1,fragmentShader:T1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new ih,g={},_=e.getContextAttributes(),S=null,w=null,R=[],M=[],x=new re,y=null,N=null,L=new an;L.viewport=new ue;let b=new an;b.viewport=new ue;let P=[L,b],I=new ro,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let A=R[C];return A===void 0&&(A=new Is,R[C]=A),A.getTargetRaySpace()},this.getControllerGrip=function(C){let A=R[C];return A===void 0&&(A=new Is,R[C]=A),A.getGripSpace()},this.getHand=function(C){let A=R[C];return A===void 0&&(A=new Is,R[C]=A),A.getHandSpace()};function O(C){let A=M.indexOf(C.inputSource);if(A===-1)return;let F=R[A];F!==void 0&&(F.update(C.inputSource,C.frame,l||a),F.dispatchEvent({type:C.type,data:C.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",W);for(let C=0;C<R.length;C++){let A=M[C];A!==null&&(M[C]=null,R[C].disconnect(A))}U=null,G=null,m.reset();for(let C in g)delete g[C];if(t.setRenderTarget(S),f=null,h=null,d=null,s=null,w=null,T.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),N!==null){let C=N.camera;C.fov=N.fov,C.zoom=N.zoom,C.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(C){l=C},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,k=null,X=null;_.depth&&(X=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=_.stencil?$n:Xn,k=_.stencil?is:Un);let Z={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Z),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new _n(h.textureWidth,h.textureHeight,{format:zn,type:vn,depthTexture:new ci(h.textureWidth,h.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let F={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new _n(f.framebufferWidth,f.framebufferHeight,{format:zn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),T.setContext(s),T.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(C){for(let A=0;A<C.removed.length;A++){let F=C.removed[A],k=M.indexOf(F);k>=0&&(M[k]=null,R[k].disconnect(F))}for(let A=0;A<C.added.length;A++){let F=C.added[A],k=M.indexOf(F);if(k===-1){for(let Z=0;Z<R.length;Z++)if(Z>=M.length){M.push(F),k=Z;break}else if(M[Z]===null){M[Z]=F,k=Z;break}if(k===-1)break}let X=R[k];X&&X.connect(F)}}function q(C,A){A===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(A.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let A=C.near,F=C.far;m.texture!==null&&(m.depthNear>0&&(A=m.depthNear),m.depthFar>0&&(F=m.depthFar)),I.near=b.near=L.near=A,I.far=b.far=L.far=F,(U!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,G=I.far),I.layers.mask=C.layers.mask|6,L.layers.mask=I.layers.mask&-5,b.layers.mask=I.layers.mask&-3;let k=C.parent,X=I.cameras;q(I,k);for(let Z=0;Z<X.length;Z++)q(X[Z],k);I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&C.isPerspectiveCamera&&(N={camera:C,fov:C.fov,zoom:C.zoom}),D(C,I,k)};function D(C,A,F){F===null?C.matrix.copy(A.matrixWorld):(C.matrix.copy(F.matrixWorld),C.matrix.invert(),C.matrix.multiply(A.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Ua*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(C){c=C,h!==null&&(h.fixedFoveation=C),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=C)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(C){return g[C]};let Y=null;function E(C,A){if(u=A.getViewerPose(l||a),p=A,u!==null){let F=u.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let k=!1;F.length!==I.cameras.length&&(I.cameras.length=0,k=!0);for(let Q=0;Q<F.length;Q++){let at=F[Q],ft=null;if(f!==null)ft=f.getViewport(at);else{let rt=d.getViewSubImage(h,at);ft=rt.viewport,Q===0&&(t.setRenderTargetTextures(w,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(w))}let pt=P[Q];pt===void 0&&(pt=new an,pt.layers.enable(Q),pt.viewport=new ue,P[Q]=pt),pt.matrix.fromArray(at.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(at.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(ft.x,ft.y,ft.width,ft.height),Q===0&&(I.matrix.copy(pt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),k===!0&&I.cameras.push(pt)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Q=d.getDepthInformation(F[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(X&&X.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Q=0;Q<F.length;Q++){let at=F[Q].camera;if(at){let ft=g[at];ft||(ft=new yr,g[at]=ft);let pt=d.getCameraImage(at);ft.sourceTexture=pt}}}}for(let F=0;F<R.length;F++){let k=M[F],X=R[F];k!==null&&X!==void 0&&X.update(k,A,l||a)}Y&&Y(C,A),A.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:A}),p=null}let T=new Tf;T.setAnimationLoop(E),this.setAnimationLoop=function(C){Y=C},this.dispose=function(){}}},A1=new ve,Uf=new Kt;Uf.set(-1,0,0,0,1,0,0,0,1);function E1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Bc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ze&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ze&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,w=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ze&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R1(i,t,e,n){let s={},r={};function a(_,S){let w=S.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,S){let w=s[_.id];w===void 0&&(p(_),w=c(_),s[_.id]=w,_.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(_,R);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let S=i.createBuffer(),w=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],w=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,x=w.length;M<x;M++){let y=w[M];if(Array.isArray(y))for(let N=0,L=y.length;N<L;N++)u(y[N],M,N,R);else u(y,M,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,w,R){if(h(_,S,w,R)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let N=0;N<x.length;N++){let L=x[N],b=v(L,!0);d(L,_.__data,y),y+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function d(_,S,w){typeof _=="number"||typeof _=="boolean"?S[w]=_:_.isMatrix3?(S[w]=_.elements[0],S[w+1]=_.elements[1],S[w+2]=_.elements[2],S[w+3]=0,S[w+4]=_.elements[3],S[w+5]=_.elements[4],S[w+6]=_.elements[5],S[w+7]=0,S[w+8]=_.elements[6],S[w+9]=_.elements[7],S[w+10]=_.elements[8],S[w+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-w),w):_.toArray(S,w)}function h(_,S,w,R){let M=_.value,x=S+"_"+w;if(Array.isArray(M)){R[x]===void 0&&(R[x]=[]);let y=R[x],N=!1;for(let L=0;L<M.length;L++)f(M[L],y,L)===!0&&(N=!0);return N}return f(M,R,x)}function f(_,S,w){if(S[w]===void 0)return typeof _=="number"||typeof _=="boolean"?S[w]=_:ArrayBuffer.isView(_)?S[w]=_.slice():S[w]=_.clone(),!0;{let R=S[w];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return S[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(_){let S=_.uniforms,w=0,R=16;for(let x=0,y=S.length;x<y;x++){let N=Array.isArray(S[x])?S[x]:[S[x]];for(let L=0,b=N.length;L<b;L++){let P=N[L],I=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(S[x])||Array.isArray(P.value),G=w;for(let V=0,W=I.length;V<W;V++){let q=I[V],D=v(q,U),Y=w%R,E=Y%D.boundary,T=Y+E;w+=E,T!==0&&R-T<D.storage&&(w+=R-T),V===0&&(G=w),w+=D.storage}let O=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new O((w-G)/Float32Array.BYTES_PER_ELEMENT),P.__offset=G}}let M=w%R;return M>0&&(w+=R-M),_.__size=w,_.__cache={},this}function v(_,S){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function P1(){return Kn===null&&(Kn=new ka(C1,16,16,Ni,Fn),Kn.name="DFG_LUT",Kn.minFilter=on,Kn.magFilter=on,Kn.wrapS=Hn,Kn.wrapT=Hn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var nl=class{constructor(t={}){let{canvas:e=$u(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([yo,_o,xo]),g=new Set([vn,Un,Os,is,mo,go]),_=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,x=[],y=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,b=!1,P=null,I=null,U=null,G=null;this._outputColorSpace=rn;let O=0,V=0,W=null,q=-1,D=null,Y=new ue,E=new ue,T=null,C=new ne(0),A=0,F=e.width,k=e.height,X=1,Z=null,j=null,Q=new ue(0,0,F,k),at=new ue(0,0,F,k),ft=!1,pt=new ts,rt=new Va,ct=!1,_t=!1,yt=new ve,kt=new tt,Dt=new ue,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function ce(){return W===null?X:1}let K=n;function ae(B,J){return e.getContext(B,J)}let Yt,Jt,Mt,Me,Vt,Gt,H,z,et,gt,ut,St,bt,lt,ht,vt,Lt,$,ot,mt,xt,Et,Rt;try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),K===null){let J="webgl2";if(K=ae(J,B),K===null)throw ae(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(B){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),qt("WebGLRenderer: "+B.message),B}function Wt(){Yt=new Vg(K),Yt.init(),xt=new b1(K,Yt),Jt=new Pg(K,Yt,t,xt),Mt=new M1(K,Yt),Jt.reversedDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),I=K.createFramebuffer(),U=K.createFramebuffer(),G=K.createFramebuffer(),Me=new Wg(K),Vt=new o1,Gt=new S1(K,Yt,Mt,Vt,Jt,xt,Me),H=new kg(L),z=new Hp(K),Et=new Rg(K,z),et=new Gg(K,z,Me,Et),gt=new qg(K,et,z,Et,Me),$=new Xg(K,Jt,Gt),ht=new Ig(Vt),ut=new a1(L,H,Yt,Jt,Et,ht),St=new E1(L,Vt),bt=new c1,lt=new m1(Yt),Lt=new Eg(L,H,Mt,gt,p,c),vt=new v1(L,gt,Jt),Rt=new R1(K,Me,Jt,Mt),ot=new Cg(K,Yt,Me),mt=new Hg(K,Yt,Me),Me.programs=ut.programs,L.capabilities=Jt,L.extensions=Yt,L.properties=Vt,L.renderLists=bt,L.shadowMap=vt,L.state=Mt,L.info=Me}v!==vn&&(N=new Zg(v,e.width,e.height,o,s,r));let dt=new sh(L,K);this.xr=dt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let B=Yt.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Yt.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(B){B===void 0||B===X||(X=B,this.setSize(F,k,!1))},this.getSize=function(B){return B.set(F,k)},this.setSize=function(B,J,st=!0){if(dt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}F=B,k=J,e.width=Math.floor(B*X),e.height=Math.floor(J*X),st===!0&&(e.style.width=B+"px",e.style.height=J+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set(F*X,k*X).floor()},this.setDrawingBufferSize=function(B,J,st){F=B,k=J,X=st,e.width=Math.floor(B*st),e.height=Math.floor(J*st),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,B,J)},this.setEffects=function(B){if(v===vn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let J=0;J<B.length;J++)if(B[J].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(Y)},this.getViewport=function(B){return B.copy(Q)},this.setViewport=function(B,J,st,nt){B.isVector4?Q.set(B.x,B.y,B.z,B.w):Q.set(B,J,st,nt),Mt.viewport(Y.copy(Q).multiplyScalar(ce()).round())},this.getScissor=function(B){return B.copy(at)},this.setScissor=function(B,J,st,nt){B.isVector4?at.set(B.x,B.y,B.z,B.w):at.set(B,J,st,nt),Mt.scissor(E.copy(at).multiplyScalar(ce()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(B){Mt.setScissorTest(ft=B)},this.setOpaqueSort=function(B){Z=B},this.setTransparentSort=function(B){j=B},this.getClearColor=function(B){return B.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,st=!0){let nt=0;if(B){let it=!1;if(W!==null){let Tt=W.texture.format;it=m.has(Tt)}if(it){let Tt=W.texture.type,Nt=g.has(Tt),At=Lt.getClearColor(),Pt=Lt.getClearAlpha(),Bt=At.r,Ht=At.g,Qt=At.b;Nt?(_[0]=Bt,_[1]=Ht,_[2]=Qt,_[3]=Pt,K.clearBufferuiv(K.COLOR,0,_)):(S[0]=Bt,S[1]=Ht,S[2]=Qt,S[3]=Pt,K.clearBufferiv(K.COLOR,0,S))}else nt|=K.COLOR_BUFFER_BIT}J&&(nt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(nt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&K.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),P=B},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),N!==null&&N.dispose(),Lt.dispose(),bt.dispose(),lt.dispose(),Gt.dispose(),Vt.dispose(),H.dispose(),gt.dispose(),et.dispose(),Et.dispose(),Rt.dispose(),ut.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",ls),dt.removeEventListener("sessionend",cs),ke.stop()};function jt(B){B.preventDefault(),zc("WebGLRenderer: Context Lost."),b=!0}function Ot(){zc("WebGLRenderer: Context Restored."),b=!1;let B=Me.autoReset,J=vt.enabled,st=vt.autoUpdate,nt=vt.needsUpdate,it=vt.type;Wt(),Me.autoReset=B,vt.enabled=J,vt.autoUpdate=st,vt.needsUpdate=nt,vt.type=it}function Ct(B){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ut(B){let J=B.target;J.removeEventListener("dispose",Ut),he(J)}function he(B){ln(B),Vt.remove(B)}function ln(B){let J=Vt.get(B).programs;J!==void 0&&(J.forEach(function(st){ut.releaseProgram(st)}),(B.isShaderMaterial||B.isNodeMaterial)&&ut.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,st,nt,it,Tt){J===null&&(J=se);let Nt=it.isMesh&&it.matrixWorld.determinantAffine()<0,At=Qs(B,J,st,nt,it);Mt.setMaterial(nt,Nt);let Pt=st.index,Bt=1;if(nt.wireframe===!0){if(Pt=et.getWireframeAttribute(st),Pt===void 0)return;Bt=2}let Ht=st.drawRange,Qt=st.attributes.position,Ft=Ht.start*Bt,te=(Ht.start+Ht.count)*Bt;Tt!==null&&(Ft=Math.max(Ft,Tt.start*Bt),te=Math.min(te,(Tt.start+Tt.count)*Bt)),Pt!==null?(Ft=Math.max(Ft,0),te=Math.min(te,Pt.count)):Qt!=null&&(Ft=Math.max(Ft,0),te=Math.min(te,Qt.count));let Te=te-Ft;if(Te<0||Te===1/0)return;Et.setup(it,nt,At,st,Pt);let _e,Se=ot;if(Pt!==null&&(_e=z.get(Pt),Se=mt,Se.setIndex(_e)),it.isMesh)nt.wireframe===!0?(Mt.setLineWidth(nt.wireframeLinewidth*ce()),Se.setMode(K.LINES)):Se.setMode(K.TRIANGLES);else if(it.isLine){let Ke=nt.linewidth;Ke===void 0&&(Ke=1),Mt.setLineWidth(Ke*ce()),it.isLineSegments?Se.setMode(K.LINES):it.isLineLoop?Se.setMode(K.LINE_LOOP):Se.setMode(K.LINE_STRIP)}else it.isPoints?Se.setMode(K.POINTS):it.isSprite&&Se.setMode(K.TRIANGLES);if(it.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Se.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Ke=it._multiDrawStarts,zt=it._multiDrawCounts,sn=it._multiDrawCount,ge=Pt?z.get(Pt).bytesPerElement:1,Yi=Vt.get(nt).currentProgram.getUniforms();for(let Je=0;Je<sn;Je++)Yi.setValue(K,"_gl_DrawID",Je),Se.render(Ke[Je]/ge,zt[Je])}else if(it.isInstancedMesh)Se.renderInstances(Ft,Te,it.count);else if(st.isInstancedBufferGeometry){let Ke=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,zt=Math.min(st.instanceCount,Ke);Se.renderInstances(Ft,Te,zt)}else Se.render(Ft,Te)};function me(B,J,st,nt){P!==null&&B.isNodeMaterial&&P.setObject(nt,B),ct===!0&&ht.setState(B,st,!1),B.transparent===!0&&B.side===Re&&B.forceSinglePass===!1?(B.side=ze,B.needsUpdate=!0,qi(B,J,nt),B.side=Li,B.needsUpdate=!0,qi(B,J,nt),B.side=Re):qi(B,J,nt)}this.compile=function(B,J,st=null){st===null&&(st=B),P!==null&&P.renderStart(B,J,st),M=lt.get(st),M.init(J),y.push(M),st.traverseVisible(function(it){it.isLight&&it.layers.test(J.layers)&&(M.pushLight(it),it.castShadow&&M.pushShadow(it))}),B!==st&&B.traverseVisible(function(it){it.isLight&&it.layers.test(J.layers)&&(M.pushLight(it),it.castShadow&&M.pushShadow(it))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),_t=this.localClippingEnabled,ct=ht.init(this.clippingPlanes,_t),ct===!0&&ht.setGlobalState(this.clippingPlanes,J),P!==null&&vt.render(M.state.shadowsArray,st,J);let nt=new Set;return B.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Tt=it.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let At=Tt[Nt];me(At,st,J,it),nt.add(At)}else me(Tt,st,J,it),nt.add(Tt)}),M=y.pop(),P!==null&&P.renderEnd(),nt},this.compileAsync=function(B,J,st=null){let nt=this.compile(B,J,st);return new Promise(it=>{function Tt(){if(nt.forEach(function(Nt){let Pt=Vt.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&nt.delete(Nt)}),nt.size===0){it(B);return}setTimeout(Tt,10)}Yt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Wi=null;function os(B){Wi&&Wi(B)}function ls(){ke.stop()}function cs(){ke.start()}let ke=new Tf;ke.setAnimationLoop(os),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(B){Wi=B,dt.setAnimationLoop(B),B===null?ke.stop():ke.start()},dt.addEventListener("sessionstart",ls),dt.addEventListener("sessionend",cs),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;P!==null&&P.renderStart(B,J);let st=dt.enabled===!0&&dt.isPresenting===!0,nt=N!==null&&(W===null||st)&&N.begin(L,W);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(J),J=dt.getCamera()),B.isScene===!0&&B.onBeforeRender(L,B,J,W),M=lt.get(B,y.length),M.init(J),M.state.textureUnits=Gt.getTextureUnits(),y.push(M),yt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?rt.setFromArrayCamera(J):pt.setFromProjectionMatrix(yt,An,J.reversedDepth),_t=this.localClippingEnabled,ct=ht.init(this.clippingPlanes,_t),R=bt.get(B,x.length),R.init(),x.push(R),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Nt=L.xr.getDepthSensingMesh();Nt!==null&&pn(Nt,J,-1/0,L.sortObjects)}pn(B,J,0,L.sortObjects),R.finish(),P!==null&&P.updateLights(M.state.lightsArray),L.sortObjects===!0&&R.sort(Z,j),$t=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,$t&&Lt.addToRenderList(R,B),this.info.autoReset===!0&&this.info.reset(),ct===!0&&ht.beginShadows();let it=M.state.shadowsArray;if(vt.render(it,B,J),ct===!0&&ht.endShadows(),(nt&&N.hasRenderPass())===!1){let Nt=R.opaque,At=R.transmissive;if(M.setupLights(),J.isArrayCamera){let Pt=J.cameras;if(At.length>0)for(let Bt=0,Ht=Pt.length;Bt<Ht;Bt++){let Qt=Pt[Bt];hs(Nt,At,B,Qt)}$t&&Lt.render(B);for(let Bt=0,Ht=Pt.length;Bt<Ht;Bt++){let Qt=Pt[Bt];mn(R,B,Qt,Qt.viewport)}}else At.length>0&&hs(Nt,At,B,J),$t&&Lt.render(B),mn(R,B,J)}W!==null&&V===0&&(Gt.updateMultisampleRenderTarget(W),Gt.updateRenderTargetMipmap(W)),nt&&N.end(L),B.isScene===!0&&B.onAfterRender(L,B,J),Et.resetDefaultState(),q=-1,D=null,y.pop(),y.length>0?(M=y[y.length-1],Gt.setTextureUnits(M.state.textureUnits),ct===!0&&ht.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,P!==null&&P.renderEnd()};function pn(B,J,st,nt){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)st=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLight)M.pushLight(B),B.castShadow&&M.pushShadow(B);else if(B.isSprite){let Nt=J.isArrayCamera?rt:pt;if(!B.frustumCulled||B.intersectsFrustum(Nt)){nt&&Dt.setFromMatrixPosition(B.matrixWorld).applyMatrix4(yt);let At=gt.update(B),Pt=B.material;Pt.visible&&R.push(B,At,Pt,st,Dt.z,null,J)}}else if(B.isMesh||B.isLine||B.isPoints){let Nt=J.isArrayCamera?rt:pt;if(!B.frustumCulled||B.intersectsFrustum(Nt)){let At=gt.update(B),Pt=B.material;if(nt&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Dt.copy(B.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Dt.copy(At.boundingSphere.center)),Dt.applyMatrix4(B.matrixWorld).applyMatrix4(yt)),Array.isArray(Pt)){let Bt=At.groups;for(let Ht=0,Qt=Bt.length;Ht<Qt;Ht++){let Ft=Bt[Ht],te=Pt[Ft.materialIndex];te&&te.visible&&R.push(B,At,te,st,Dt.z,Ft,J)}}else Pt.visible&&R.push(B,At,Pt,st,Dt.z,null,J)}}}let Tt=B.children;for(let Nt=0,At=Tt.length;Nt<At;Nt++)pn(Tt[Nt],J,st,nt)}function mn(B,J,st,nt){let{opaque:it,transmissive:Tt,transparent:Nt}=B;M.setupLightsView(st),ct===!0&&ht.setGlobalState(L.clippingPlanes,st),nt&&Mt.viewport(Y.copy(nt)),it.length>0&&vi(it,J,st),Tt.length>0&&vi(Tt,J,st),Nt.length>0&&vi(Nt,J,st),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function hs(B,J,st,nt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[nt.id]===void 0){let Ft=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[nt.id]=new _n(1,1,{generateMipmaps:!0,type:Ft?Fn:vn,minFilter:ui,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Tt=M.state.transmissionRenderTarget[nt.id],Nt=nt.viewport||Y;Tt.setSize(Nt.z*L.transmissionResolutionScale,Nt.w*L.transmissionResolutionScale);let At=L.getRenderTarget(),Pt=L.getActiveCubeFace(),Bt=L.getActiveMipmapLevel();L.setRenderTarget(Tt),L.getClearColor(C),A=L.getClearAlpha(),A<1&&L.setClearColor(16777215,.5),L.clear(),$t&&Lt.render(st);let Ht=L.toneMapping;L.toneMapping=Zn;let Qt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),M.setupLightsView(nt),ct===!0&&ht.setGlobalState(L.clippingPlanes,nt),vi(B,st,nt),Gt.updateMultisampleRenderTarget(Tt),Gt.updateRenderTargetMipmap(Tt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let te=0,Te=J.length;te<Te;te++){let _e=J[te],{object:Se,geometry:Ke,material:zt,group:sn}=_e;if(zt.side===Re&&Se.layers.test(nt.layers)){let ge=zt.side;zt.side=ze,zt.needsUpdate=!0,wn(Se,st,nt,Ke,zt,sn),zt.side=ge,zt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Gt.updateMultisampleRenderTarget(Tt),Gt.updateRenderTargetMipmap(Tt))}L.setRenderTarget(At,Pt,Bt),L.setClearColor(C,A),Qt!==void 0&&(nt.viewport=Qt),L.toneMapping=Ht}function vi(B,J,st){let nt=J.isScene===!0?J.overrideMaterial:null;for(let it=0,Tt=B.length;it<Tt;it++){let Nt=B[it],{object:At,geometry:Pt,group:Bt}=Nt,Ht=Nt.material;Ht.allowOverride===!0&&nt!==null&&(Ht=nt),At.layers.test(st.layers)&&wn(At,J,st,Pt,Ht,Bt)}}function wn(B,J,st,nt,it,Tt){P!==null&&it.isNodeMaterial&&P.setObject(B,it),B.onBeforeRender(L,J,st,nt,it,Tt),B.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),it.onBeforeRender(L,J,st,nt,B,Tt),it.transparent===!0&&it.side===Re&&it.forceSinglePass===!1?(it.side=ze,it.needsUpdate=!0,L.renderBufferDirect(st,J,nt,it,B,Tt),it.side=Li,it.needsUpdate=!0,L.renderBufferDirect(st,J,nt,it,B,Tt),it.side=Re):L.renderBufferDirect(st,J,nt,it,B,Tt),B.onAfterRender(L,J,st,nt,it,Tt)}function Xi(B){let J=0;for(let st of B)st.texture!==null&&J++;return J}function qi(B,J,st){J.isScene!==!0&&(J=se);let nt=Vt.get(B),it=M.state.lights,Tt=M.state.shadowsArray,Nt=it.state.version,At=ut.getParameters(B,it.state,Tt,J,st,M.state.lightProbeGridArray),Pt=ut.getProgramCacheKey(At),Bt=nt.programs;nt.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?J.environment:null,nt.fog=J.fog;let Ht=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;nt.envMap=H.get(B.envMap||nt.environment,Ht),nt.envMapRotation=nt.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Bt===void 0&&(B.addEventListener("dispose",Ut),Bt=new Map,nt.programs=Bt,nt.programVariants=new Map);let Qt=Bt.get(Pt);if(Qt!==void 0){if(nt.currentProgram===Qt&&nt.lightsStateVersion===Nt)return us(B,At),Qt}else At.uniforms=ut.getUniforms(B),P!==null&&B.isNodeMaterial&&P.build(B,st,At),B.onBeforeCompile(At,L),Qt=ut.acquireProgram(At,Pt),Bt.set(Pt,Qt),nt.uniforms=At.uniforms;let Ft=nt.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ft.clippingPlanes=ht.uniform),us(B,At),nt.needsLights=Yr(B),nt.lightsStateVersion=Nt,nt.needsLights&&(Ft.ambientLightColor.value=it.state.ambient,Ft.sunLights.value=it.state.sun,Ft.sunLightShadows.value=it.state.sunShadow,Ft.directionalLights.value=it.state.directional,Ft.directionalLightShadows.value=it.state.directionalShadow,Ft.spotLights.value=it.state.spot,Ft.spotLightShadows.value=it.state.spotShadow,Ft.rectAreaLights.value=it.state.rectArea,Ft.ltc_1.value=it.state.rectAreaLTC1,Ft.ltc_2.value=it.state.rectAreaLTC2,Ft.pointLights.value=it.state.point,Ft.pointLightShadows.value=it.state.pointShadow,Ft.hemisphereLights.value=it.state.hemi,Ft.sunShadowMatrix.value=it.state.sunShadowMatrix,Ft.sunShadowCascade.value=it.state.sunShadowCascade,Ft.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ft.spotLightMatrix.value=it.state.spotLightMatrix,Ft.spotLightMap.value=it.state.spotLightMap,Ft.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=Xi(M.state.lightProbeGridArray),nt.currentProgram=Qt,nt.uniformsList=null,Qt}function js(B,J,st,nt,it){let Tt=Vt.get(B),Nt=Tt.currentProgram.id+","+nt+","+it,At=Tt.programVariants.get(Nt);return At===void 0?(At=qi(B,J,st),Tt.programVariants.set(Nt,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=nt,Tt.toneMapping=it),At}function ti(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=Bs.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function us(B,J){let st=Vt.get(B);st.outputColorSpace=J.outputColorSpace,st.batching=J.batching,st.batchingColor=J.batchingColor,st.instancing=J.instancing,st.instancingColor=J.instancingColor,st.instancingMorph=J.instancingMorph,st.skinning=J.skinning,st.morphTargets=J.morphTargets,st.morphNormals=J.morphNormals,st.morphColors=J.morphColors,st.morphTargetsCount=J.morphTargetsCount,st.numClippingPlanes=J.numClippingPlanes,st.numIntersection=J.numClipIntersection,st.vertexAlphas=J.vertexAlphas,st.vertexTangents=J.vertexTangents,st.toneMapping=J.toneMapping}function Qs(B,J,st,nt,it){J.isScene!==!0&&(J=se),Gt.resetTextureUnits();let Tt=J.fog,Nt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?J.environment:null,At=W===null?L.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:oe.workingColorSpace,Pt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Bt=H.get(nt.envMap||Nt,Pt),Ht=nt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Qt=!!st.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ft=!!st.morphAttributes.position,te=!!st.morphAttributes.normal,Te=!!st.morphAttributes.color,_e=Zn;nt.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(_e=L.toneMapping);let Se=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ke=Se!==void 0?Se.length:0,zt=Vt.get(nt),sn=M.state.lights;if(ct===!0&&(_t===!0||B!==D)){let be=B===D&&nt.id===q;ht.setState(nt,B,be)}let ge=!1,Yi=!1;nt.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==sn.state.version||it.isBatchedMesh&&zt.batching===!1||!it.isBatchedMesh&&zt.batching===!0||it.isBatchedMesh&&zt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&zt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&zt.instancing===!1||!it.isInstancedMesh&&zt.instancing===!0||it.isSkinnedMesh&&zt.skinning===!1||!it.isSkinnedMesh&&zt.skinning===!0||it.isInstancedMesh&&zt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&zt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&zt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&zt.instancingMorph===!1&&it.morphTexture!==null||zt.envMap!==Bt||nt.fog===!0&&zt.fog!==Tt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ht.numPlanes||zt.numIntersection!==ht.numIntersection)||zt.vertexAlphas!==Ht||zt.vertexTangents!==Qt||zt.morphTargets!==Ft||zt.morphNormals!==te||zt.morphColors!==Te||zt.morphTargetsCount!==Ke||zt.numLightProbeGrids!==Xi(M.state.lightProbeGridArray)?ge=!0:(zt.outputColorSpace!==At||zt.toneMapping!==_e)&&(Yi=!0):(ge=!0,zt.__version=nt.version);let Je=zt.currentProgram;(ge===!0||Yi===!0)&&(Je=Yi===!0?js(nt,J,it,At,_e):qi(nt,J,it),P&&nt.isNodeMaterial&&P.onUpdateProgram(nt,Je,zt));let Zr=!1,Mi=!1,Zi=!1,pe=Je.getUniforms(),qe=zt.uniforms;if(Mt.useProgram(Je.program)&&(Zr=!0,Mi=!0,Zi=!0),nt.id!==q&&(q=nt.id,Mi=!0),Zr||D!==B){Mt.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),pe.setValue(K,"projectionMatrix",B.projectionMatrix),pe.setValue(K,"viewMatrix",B.matrixWorldInverse);let Ve=pe.map.cameraPosition;Ve!==void 0&&Ve.setValue(K,kt.setFromMatrixPosition(B.matrixWorld)),Jt.logarithmicDepthBuffer&&pe.setValue(K,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&pe.setValue(K,"isOrthographic",B.isOrthographicCamera===!0),D!==B&&(D=B,Mi=!0,Zi=!0)}if(zt.needsLights&&(sn.state.sunShadowMap.length>0&&pe.setValue(K,"sunShadowMap",sn.state.sunShadowMap,Gt),sn.state.directionalShadowMap.length>0&&pe.setValue(K,"directionalShadowMap",sn.state.directionalShadowMap,Gt),sn.state.spotShadowMap.length>0&&pe.setValue(K,"spotShadowMap",sn.state.spotShadowMap,Gt),sn.state.pointShadowMap.length>0&&pe.setValue(K,"pointShadowMap",sn.state.pointShadowMap,Gt)),it.isSkinnedMesh){pe.setOptional(K,it,"bindMatrix"),pe.setOptional(K,it,"bindMatrixInverse");let be=it.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),pe.setValue(K,"boneTexture",be.boneTexture,Gt))}it.isBatchedMesh&&(pe.setOptional(K,it,"batchingTexture"),pe.setValue(K,"batchingTexture",it._matricesTexture,Gt),pe.setOptional(K,it,"batchingIdTexture"),pe.setValue(K,"batchingIdTexture",it._indirectTexture,Gt),pe.setOptional(K,it,"batchingColorTexture"),it._colorsTexture!==null&&pe.setValue(K,"batchingColorTexture",it._colorsTexture,Gt));let Cn=st.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&$.update(it,st,Je),(Mi||zt.receiveShadow!==it.receiveShadow)&&(zt.receiveShadow=it.receiveShadow,pe.setValue(K,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&J.environment!==null&&(qe.envMapIntensity.value=J.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=P1()),Mi){if(pe.setValue(K,"toneMappingExposure",L.toneMappingExposure),zt.needsLights&&fs(qe,Zi),Tt&&nt.fog===!0&&St.refreshFogUniforms(qe,Tt),St.refreshMaterialUniforms(qe,nt,X,k,M.state.transmissionRenderTarget[B.id]),zt.needsLights&&zt.numLightProbeGrids>0){let be=w,Ve=0;for(let kn of M.state.lightProbeGridArray)kn.texture!==null&&(be.textures[Ve]=kn.texture,be.min[Ve]=kn.boundingBox.min,be.max[Ve]=kn.boundingBox.max,be.resolution[Ve]=kn.resolution,be.intensity[Ve]=kn.intensity,Ve++);for(let kn in be)be[kn].length=Ve;qe.probesSH.value=be.textures,qe.probesMin.value=be.min,qe.probesMax.value=be.max,qe.probesResolution.value=be.resolution,qe.probesIntensity.value=be.intensity}Bs.upload(K,ti(zt),qe,Gt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Bs.upload(K,ti(zt),qe,Gt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&pe.setValue(K,"center",it.center),pe.setValue(K,"modelViewMatrix",it.modelViewMatrix),pe.setValue(K,"normalMatrix",it.normalMatrix),pe.setValue(K,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let be=nt.uniformsGroups;for(let Ve=0,kn=be.length;Ve<kn;Ve++){let Wh=be[Ve];Rt.update(Wh,Je),Rt.bind(Wh,Je)}}return Je}function fs(B,J){B.ambientLightColor.needsUpdate=J,B.sunLights.needsUpdate=J,B.sunLightShadows.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function Yr(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(B,J,st){let nt=Vt.get(B);nt.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Vt.get(B.texture).__webglTexture=J,Vt.get(B.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:st,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let st=Vt.get(B);st.__webglFramebuffer=J,st.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,st=0){W=B,O=J,V=st;let nt=null,it=!1,Tt=!1;if(B){let At=Vt.get(B);if(At.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(K.FRAMEBUFFER,At.__webglFramebuffer),Y.copy(B.viewport),E.copy(B.scissor),T=B.scissorTest,Mt.viewport(Y),Mt.scissor(E),Mt.setScissorTest(T),q=-1;return}else if(At.__webglFramebuffer===void 0)Gt.setupRenderTarget(B);else if(At.__hasExternalTextures)Gt.rebindTextures(B,Vt.get(B.texture).__webglTexture,Vt.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let Ht=B.depthTexture;if(At.__boundDepthTexture!==Ht){if(Ht!==null&&Vt.has(Ht)&&(B.width!==Ht.image.width||B.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(B)}}let Pt=B.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);let Bt=Vt.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Bt[J])?nt=Bt[J][st]:nt=Bt[J],it=!0):B.samples>0&&Gt.useMultisampledRTT(B)===!1?nt=Vt.get(B).__webglMultisampledFramebuffer:Array.isArray(Bt)?nt=Bt[st]:nt=Bt,Y.copy(B.viewport),E.copy(B.scissor),T=B.scissorTest}else Y.copy(Q).multiplyScalar(X).round(),E.copy(at).multiplyScalar(X).round(),T=ft;if(st!==0&&(nt=I),Mt.bindFramebuffer(K.FRAMEBUFFER,nt)&&Mt.drawBuffers(B,nt),Mt.viewport(Y),Mt.scissor(E),Mt.setScissorTest(T),it){let At=Vt.get(B.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+J,At.__webglTexture,st)}else if(Tt){let At=J;for(let Pt=0;Pt<B.textures.length;Pt++){let Bt=Vt.get(B.textures[Pt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Pt,Bt.__webglTexture,st,At)}}else if(B!==null&&st!==0){let At=Vt.get(B.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,At.__webglTexture,st)}q=-1};function De(B){let J=Vt.get(B);return(J.__readFormat!==B.format||J.__readType!==B.type)&&(J.__readFormat=B.format,J.__readType=B.type,J.__formatReadable=Jt.textureFormatReadable(B.format),J.__typeReadable=Jt.textureTypeReadable(B.type)),J}this.readRenderTargetPixels=function(B,J,st,nt,it,Tt,Nt,At=0){if(!(B&&B.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Vt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Bt=Mt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Mt.bindFramebuffer(K.READ_FRAMEBUFFER,Pt);try{let Ht=B.textures[At],Qt=Ht.format,Ft=Ht.type;B.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+At);let te=De(Ht);if(te.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-nt&&st>=0&&st<=B.height-it&&K.readPixels(J,st,nt,it,xt.convert(Qt),xt.convert(Ft),Tt)}finally{Mt.bindFramebuffer(K.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(B,J,st,nt,it,Tt,Nt,At=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Vt.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(J>=0&&J<=B.width-nt&&st>=0&&st<=B.height-it){let Bt=Mt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Mt.bindFramebuffer(K.READ_FRAMEBUFFER,Pt);let Ht=B.textures[At],Qt=Ht.format,Ft=Ht.type;B.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+At);let te=De(Ht);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Te),K.bufferData(K.PIXEL_PACK_BUFFER,Tt.byteLength,K.STREAM_READ),K.readPixels(J,st,nt,it,xt.convert(Qt),xt.convert(Ft),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(K.READ_FRAMEBUFFER,Bt);let _e=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Ju(K,_e,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Te),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Tt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Te),K.deleteSync(_e),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,st=0){let nt=Math.pow(2,-st),it=Math.floor(B.image.width*nt),Tt=Math.floor(B.image.height*nt),Nt=J!==null?J.x:0,At=J!==null?J.y:0;Gt.setTexture2D(B,0),Mt.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,st,0,0,Nt,At,it,Tt),Mt.unbindTexture()},this.copyTextureToTexture=function(B,J,st=null,nt=null,it=0,Tt=0){let Nt,At,Pt,Bt,Ht,Qt,Ft,te,Te,_e=B.isCompressedTexture?B.mipmaps[Tt]:B.image;if(st!==null)Nt=st.max.x-st.min.x,At=st.max.y-st.min.y,Pt=st.isBox3?st.max.z-st.min.z:1,Bt=st.min.x,Ht=st.min.y,Qt=st.isBox3?st.min.z:0;else{let pe=Math.pow(2,-it);Nt=Math.floor(B.width*pe),At=Math.floor(B.height*pe),B.isDataArrayTexture?Pt=_e.depth:B.isData3DTexture?Pt=Math.floor(_e.depth*pe):Pt=1,Bt=0,Ht=0,Qt=0}nt!==null?(Ft=nt.x,te=nt.y,Te=nt.z):(Ft=0,te=0,Te=0);let Se=xt.convert(J.format),Ke=xt.convert(J.type),zt;J.isData3DTexture?(Gt.setTexture3D(J,0),zt=K.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Gt.setTexture2DArray(J,0),zt=K.TEXTURE_2D_ARRAY):(Gt.setTexture2D(J,0),zt=K.TEXTURE_2D),Mt.activeTexture(K.TEXTURE0),Mt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,J.flipY),Mt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Mt.pixelStorei(K.UNPACK_ALIGNMENT,J.unpackAlignment);let sn=Mt.getParameter(K.UNPACK_ROW_LENGTH),ge=Mt.getParameter(K.UNPACK_IMAGE_HEIGHT),Yi=Mt.getParameter(K.UNPACK_SKIP_PIXELS),Je=Mt.getParameter(K.UNPACK_SKIP_ROWS),Zr=Mt.getParameter(K.UNPACK_SKIP_IMAGES);Mt.pixelStorei(K.UNPACK_ROW_LENGTH,_e.width),Mt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,_e.height),Mt.pixelStorei(K.UNPACK_SKIP_PIXELS,Bt),Mt.pixelStorei(K.UNPACK_SKIP_ROWS,Ht),Mt.pixelStorei(K.UNPACK_SKIP_IMAGES,Qt);let Mi=B.isDataArrayTexture||B.isData3DTexture,Zi=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let pe=Vt.get(B),qe=Vt.get(J),Cn=Vt.get(pe.__renderTarget),be=Vt.get(qe.__renderTarget);Mt.bindFramebuffer(K.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Mt.bindFramebuffer(K.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ve=0;Ve<Pt;Ve++)Mi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,it,Qt+Ve),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Vt.get(J).__webglTexture,Tt,Te+Ve)),K.blitFramebuffer(Bt,Ht,Bt+Nt,Ht+At,Ft,te,Ft+Nt,te+At,K.DEPTH_BUFFER_BIT,K.NEAREST);Mt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(it!==0||B.isRenderTargetTexture||Vt.has(B)){let pe=Vt.get(B),qe=Vt.get(J);Mt.bindFramebuffer(K.READ_FRAMEBUFFER,U),Mt.bindFramebuffer(K.DRAW_FRAMEBUFFER,G);for(let Cn=0;Cn<Pt;Cn++)Mi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pe.__webglTexture,it,Qt+Cn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,pe.__webglTexture,it),Zi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,qe.__webglTexture,Tt,Te+Cn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,qe.__webglTexture,Tt),it!==0?K.blitFramebuffer(Bt,Ht,Bt+Nt,Ht+At,Ft,te,Ft+Nt,te+At,K.COLOR_BUFFER_BIT,K.NEAREST):Zi?K.copyTexSubImage3D(zt,Tt,Ft,te,Te+Cn,Bt,Ht,Nt,At):K.copyTexSubImage2D(zt,Tt,Ft,te,Bt,Ht,Nt,At);Mt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Zi?B.isDataTexture||B.isData3DTexture?K.texSubImage3D(zt,Tt,Ft,te,Te,Nt,At,Pt,Se,Ke,_e.data):J.isCompressedArrayTexture?K.compressedTexSubImage3D(zt,Tt,Ft,te,Te,_e.width,_e.height,Pt,Se,_e.data):K.texSubImage3D(zt,Tt,Ft,te,Te,Nt,At,Pt,Se,Ke,_e):B.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Tt,Ft,te,Nt,At,Se,Ke,_e.data):B.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Tt,Ft,te,_e.width,_e.height,Se,_e.data):K.texSubImage2D(K.TEXTURE_2D,Tt,Ft,te,Nt,At,Se,Ke,_e);Mt.pixelStorei(K.UNPACK_ROW_LENGTH,sn),Mt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ge),Mt.pixelStorei(K.UNPACK_SKIP_PIXELS,Yi),Mt.pixelStorei(K.UNPACK_SKIP_ROWS,Je),Mt.pixelStorei(K.UNPACK_SKIP_IMAGES,Zr),Tt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&K.generateMipmap(zt),Mt.unbindTexture()},this.initRenderTarget=function(B){Vt.get(B).__webglFramebuffer===void 0&&Gt.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?Gt.setTextureCube(B,0):B.isData3DTexture?Gt.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?Gt.setTexture2DArray(B,0):Gt.setTexture2D(B,0),Mt.unbindTexture()},this.resetState=function(){O=0,V=0,W=null,Mt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var al={uT:{value:0},uRes:{value:new re(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new ne},uTop:{value:new ne},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02}},jn=al,Hs=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Ff="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",I1=.3,zf=()=>new He({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},al),side:Re,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Ff}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=uPx*iG.y*clamp(9./z,.62,1.7);vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),L1=()=>new He({uniforms:Object.assign({uSway:{value:0}},al),side:Re,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,extensions:{derivatives:!0},vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway;varying vec3 vP,vF;varying float vZ;${Ff}void main(){vF=fc;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;vec4 v=viewMatrix*p;vZ=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`#define FACE ${I1}
uniform vec3 uBg,uTop;uniform float uFog,uDay;varying vec3 vP,vF;varying float vZ;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));vec3 b=vF.x<0.?uBg:mix(uBg,vF,FACE);vec3 c=uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l);gl_FragColor=vec4(mix(uBg,c,exp(-uFog*vZ*.8)),1.);}`}),$e=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,r||this.w),this}poly(t,e,n,s,r){for(let a=0;a<t.length-(n?0:1);a++)this.line(t[a],t[(a+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let a=s??this.grp;return this.pg.push(a,a,a),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),a=Math.sin(s||0);return(o,c,l)=>[t+o*r+l*a,e+c,n-o*a+l*r]}box(t,e,n,s,r,a,o,c,l){l=l||{};let u=this.put(t,e,n,o),d=s/2,h=a/2,f=l.slope||0,p=this.fc,v=[u(-d,0,-h),u(d,0,-h),u(d,0,h),u(-d,0,h),u(-d,r,-h),u(d,r,-h),u(d,r+f,h),u(-d,r+f,h)];c&&(this.fc=c);for(let m of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...m.map(g=>v[g]),l.g);if(this.fc=p,c)for(let[m,g]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!l.flat||m>3||g>3)&&this.line(v[m],v[g],c,l.g,l.w);return u}tube(t,e,n,s,r,a,o,c,l){l=l||{};let u=this.fc;c&&(this.fc=c);let d=(h,f,p)=>{let v=(p/o+(l.turn||0))*Math.PI*2;return[t+Math.sin(v)*h,e+f,n+Math.cos(v)*h]};for(let h=0;h<o;h++){let f=d(s,0,h),p=d(s,0,h+1),v=d(r,a,h+1),m=d(r,a,h);l.open||this.quad(f,p,v,m,l.g),c&&(s&&this.line(f,p,c,l.g,l.w),r&&this.line(m,v,c,l.g,l.w),l.skip&&h%l.skip||this.line(f,m,c,l.g,l.w))}return this.fc=u,this}ring(t,e,n,s,r,a){let o=Array.from({length:n},(c,l)=>{let u=l/n*Math.PI*2;return t(Math.cos(u)*e,Math.sin(u)*e)});return this.poly(o,s,!0,r,a)}land(t,e,n,s){let r=(o,c)=>[t.x0+o*t.step,t.h[c*t.nx+o],t.z0+c*t.step],a=this.fc;for(let o=0;o<t.nz-1;o++)for(let c=0;c<t.nx-1;c++)this.fc=n(t.x0+(c+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+c])||a,this.tri(r(c,o),r(c,o+1),r(c+1,o),s).tri(r(c+1,o),r(c,o+1),r(c+1,o+1),s);this.fc=a;for(let o=0;o<t.nz;o++)for(let c=0;c<t.nx;c++){if(c<t.nx-1&&o%e===0){let l=n(t.x0+(c+.5)*t.step,t.z0+o*t.step,t.h[o*t.nx+c]);l&&this.line(r(c,o),r(c+1,o),l,s)}if(o<t.nz-1&&c%e===0){let l=n(t.x0+c*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+c]);l&&this.line(r(c,o),r(c,o+1),l,s)}}return this}mesh(t){t=t||{};let e=new Ze;if(this.p.length){let r=new Ye;r.setAttribute("position",new Ae(this.p,3)),r.setAttribute("fc",new Ae(this.pc,3)),r.setAttribute("g",new Ae(this.pg,1));let a=new Ne(r,L1());a.material.uniforms.uSway.value=t.sway||0,a.frustumCulled=!!t.cull,a.matrixAutoUpdate=!t.still,e.add(a)}let n=new Ns;n.setAttribute("position",new Ae([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("iA",new li(new Float32Array(this.a),3)),n.setAttribute("iB",new li(new Float32Array(this.b),3)),n.setAttribute("iC",new li(new Float32Array(this.c),3)),n.setAttribute("iG",new li(new Float32Array(this.g),2)),n.instanceCount=this.a.length/3;let s=new Ne(n,zf());return s.material.uniforms.uSway.value=t.sway||0,s.frustumCulled=!1,s.renderOrder=1,e.add(s),e.lines=s,e.count=n.instanceCount,e}},rl=class{constructor(t){this.max=t;let e=this.geo=new Ns;e.setAttribute("position",new Ae([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new li(new Float32Array(t*s),s);r.setUsage(Uc),e.setAttribute(n,r)}this.mesh=new Ne(e,zf()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function Of(){let i=new Ne(new Mr(1,24,16),new He({uniforms:al,side:ze,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i}var Ws=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var zr=Math.PI*2,Bf=56,ol=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function D1(i){let t=new Map,e=(d,h,f)=>{let p=d===5||d===7?"all"+d:Math.floor(h/Bf)+","+Math.floor(f/Bf),v=t.get(p);return v||(v=new $e,v.box3=new Yn,v.all=p[0]==="a",t.set(p,v)),v},n=new tt,{p:s,pg:r,a,b:o,c,g:l}=i,u=Object.keys(i).filter(d=>d!=="p"&&!["a","b","c"].includes(d)&&Array.isArray(i[d])&&s.length&&i[d].length===s.length);for(let d=0;d<r.length;d+=3){let h=d*3,f=e(r[d],(s[h]+s[h+3]+s[h+6])/3,(s[h+2]+s[h+5]+s[h+8])/3);for(let p=0;p<9;p++)f.p.push(s[h+p]);for(let p of u)for(let v=0;v<9;v++)f[p].push(i[p][h+v]);f.pg.push(r[d],r[d],r[d]);for(let p=0;p<9;p+=3)f.box3.expandByPoint(n.set(s[h+p],s[h+p+1],s[h+p+2]))}for(let d=0;d<a.length;d+=3){let h=d/3*2,f=e(l[h],(a[d]+o[d])/2,(a[d+2]+o[d+2])/2);f.a.push(a[d],a[d+1],a[d+2]),f.b.push(o[d],o[d+1],o[d+2]),f.c.push(c[d],c[d+1],c[d+2]),f.g.push(l[h],l[h+1]),f.box3.expandByPoint(n.set(a[d],a[d+1],a[d+2])).expandByPoint(n.set(o[d],o[d+1],o[d+2]))}return[...t.values()]}function kf(i,t={}){let e=i.pal,n=new Ze,s=[],r=[],a=new rl(14e3),o=[0,0,0,0,0,7,1,1],c=()=>{jn.uBg.value.setRGB(...e.bg,Ai),jn.uTop.value.setRGB(...e.top,Ai),jn.uFog.value=e.fog,jn.uDay.value=e.day};c(),n.add(Of());let l=(y,N,L)=>{for(let b of D1(y)){let P=b.mesh(Object.assign({still:1},L)),I=b.box3.getBoundingSphere(new oi);I.radius+=3;for(let U of P.children)U.material.side=Re,!b.all&&(U.geometry.boundingSphere=I,U.frustumCulled=!0);n.add(P),b.all?i.water==null&&r.push(P):s.push({G:P,s:I,far:N})}},u=e.reach||3.6/e.fog;l(i.frame,u),i.fine&&l(i.fine,e.fine||90),i.weed&&l(i.weed,u,{sway:i.weedBase});let d=(i.mills||[]).map(y=>{let N=y.frame.mesh();return N.lines.material.side=Re,N.position.set(y.x,y.y,y.z),N.rotation.order="YXZ",N.rotation.y=y.yaw||0,n.add(N),{G:N,m:y}});a.mesh.material.side=Re,n.add(a.mesh);let h=(y,N,L,b)=>a.line(y,N,L,b),f=(y,N,L,b,P)=>{let I=y(N,0);for(let U=1;U<=L;U++){let G=U/L*zr,O=y(Math.cos(G)*N,Math.sin(G)*N);h(I,O,b,P),I=O}},p=(y,N,L)=>(b,P)=>[y+b,N,L+P],v=(y,N,L,b)=>{let P=Math.cos(b),I=Math.sin(b);return(U,G)=>[y+U*P,N+G,L-U*I]};function m(y,N,L,b){let P=y.col||e.lamp,I=y.y+(y.float?0:1.2),U=.42+.06*Math.sin(b*2+N),G=V=>(W,q)=>[y.x+W*Math.cos(V),I+q,y.z+W*Math.sin(V)];for(let V=0;V<3;V++)f(G(b*.5+V*zr/6),U,14,P,1.8);f(p(y.x,y.y+(y.float?-1:.1),y.z),1.3+.5*(b*.5%1),20,P,1);let O=5+L*34;for(let[V,W]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])h([y.x+V,I+.6,y.z+W],[y.x+V,I+O,y.z+W],ol(e.bg,P,.35+.65*L),1+L)}function g(y,N,L){let b=ol(e.ink,e.lamp,N),P=y.up?p(y.x,y.y,y.z):v(y.x,y.y+y.r*.96,y.z,y.yaw);for(let I=0;I<3;I++)f(P,y.r*(1-I*.07),40,b,1.6-I*.3);for(let I=0;I<12;I++){let U=I/12*zr+L*(.1+N*.5),G=Math.cos(U),O=Math.sin(U);h(P(G*y.r,O*y.r),P(G*y.r*1.12,O*y.r*1.12),b,1.6)}if(N>.05)for(let I=0;I<5;I++)f(P,y.r*((I/5+L*.12)%1),30,ol(e.bg,b,N),.9)}function _(y){if(y.r){let[b,P,I]=y.c,U=y.rot,G=O=>{let[V,W,q,D]=U,Y=2*(W*O[2]-q*O[1]),E=2*(q*O[0]-V*O[2]),T=2*(V*O[1]-W*O[0]);return[b+O[0]+D*Y+W*T-q*E,P+O[1]+D*E+q*Y-V*T,I+O[2]+D*T+V*E-W*Y]};f((O,V)=>G([O,V,0]),y.r,14,y.col,1.2),f((O,V)=>G([O,0,V]),y.r,14,y.col,1.2),f((O,V)=>G([0,O,V]),y.r,14,y.col,1.2);return}let N=y.q,L=y.cone?[[0,1],[1,3],[3,2],[2,0],[0,4],[1,4],[2,4],[3,4]]:[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];for(let[b,P]of L)h(N[b],N[P],y.col,1.2);!y.cone&&y.hx>.4&&(h(N[4],N[7],y.col,.7),h(N[0],N[5],y.col,.7))}let S=(y,N,L)=>Math.abs(y-w.x)+Math.abs(N-w.z)<L,w=new tt;function R(y,N){let L=N*(y.v||.06),b=(y.x||0)+Math.cos(L)*y.r,P=(y.z||0)+Math.sin(L)*y.r,I=y.y+Math.sin(N*.2)*3,U=y.k||1,G=Math.cos(-L),O=Math.sin(-L),V=(F,k,X)=>[b+F*G+X*O,I+k,P-F*O+X*G],W=16,q=F=>U*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+F*.94)),.75)*(1-F*.45),D=F=>U*Math.sin(N*.9-F*3)*1.2*F*F,Y=19*U,E=null;for(let F=0;F<=W;F++){let k=F/W,X=Y*(.45-k),Z=Math.max(.12,q(k)),j=[];for(let Q=0;Q<12;Q++){let at=Q/12*zr;j.push(V(Math.cos(at)*Z,Math.sin(at)*Z*.86+D(k),X))}for(let Q=0;Q<12;Q++)h(j[Q],j[(Q+1)%12],e.whale,.8),E&&Q%2===0&&h(E[Q],j[Q],e.whale,1);E=j}let T=D(1),C=T+Math.sin(N*.9-3.4)*1.3*U,A=-Y*.55;for(let F of[1,-1]){a.poly([V(0,T,A),V(F*3.4*U,C,A-2.6*U),V(F*2.6*U,C,A-1.6*U),V(0,C*.6+T*.4,A-1.2*U)],e.whale,0,1.2);let k=Math.sin(N*.7)*.8;a.poly([V(F*2.2*U,-1*U,Y*.2),V(F*5.6*U,(-2+k)*U,Y*.05),V(F*4.6*U,(-2+k)*U,-Y*.03),V(F*2.2*U,-1*U,Y*.1)],e.whale,0,1.2)}}function M(y,N){let L=.5+.5*Math.sin(N*1.3+y.p),b=y.y+Math.sin(N*.4+y.p)*1.2,P=y.r*(.86+.2*L),I=y.r*(.95-.25*L),U=e.jelly;for(let[G,O]of[[1,0],[.82,.5],[.45,.85]])f(p(y.x,b+I*O,y.z),P*G,14,U,1);for(let G=0;G<7;G++){let O=G/7*zr,V=Math.cos(O),W=Math.sin(O);a.poly([[y.x,b+I,y.z],[y.x+V*P*.45,b+I*.85,y.z+W*P*.45],[y.x+V*P*.82,b+I*.5,y.z+W*P*.82],[y.x+V*P,b,y.z+W*P]],U,0,.8);let q=[];for(let D=0;D<=5;D++)q.push([y.x+V*P*(1-D*.1)+Math.sin(N*1.1+D+G)*.12*D,b-D*y.r*.5,y.z+W*P*(1-D*.1)+Math.cos(N*.9+D+G)*.12*D]);a.poly(q,U,0,.6)}}function x(y,N){for(let L=0;L<y.n;L++){let b=y.a+N*y.v+L*.09+Math.sin(L*7)*.05,P=y.r+Math.sin(L*3.7)*1.8,I=(y.x||0)+Math.cos(b)*P,U=(y.z||0)+Math.sin(b)*P,G=y.y+Math.sin(L*5.1)*1.4+Math.sin(N+L)*.2,O=-Math.sin(b),V=Math.cos(b),W=.38,q=Math.sin(N*9+L)*.12,D=(Y,E,T)=>[I+O*Y+Math.cos(b)*T,G+E,U+V*Y+Math.sin(b)*T];a.poly([D(W,0,0),D(0,.16,0),D(-W*.7,0,q),D(-W*1.2,.15,q*2),D(-W*1.2,-.15,q*2),D(-W*.7,0,q),D(0,-.16,0),D(W,0,0)],e.fish,0,1)}}return{root:n,live:a,parts:s,lit:o,tick(y,N,L,b,P,I=y){c(),jn.uT.value=y,w.copy(L.position);let U=Math.min(1,N*1.6);for(let O=0;O<3;O++)o[O+1]+=((b.includes(O)?1:0)-o[O+1])*U;let G=i.lights.length&&b.length>=i.lights.length;o[4]+=((G||!i.lights.length?1:0)-o[4])*U,jn.uLit.value=o;for(let O of s)O.G.visible=P?O.far>95:w.distanceTo(O.s.center)-O.s.radius<O.far;for(let O of r)O.visible=!P;for(let{G:O,m:V}of d)O.rotation.z=y*(V.v||.5);i.tick&&i.tick(y,N),a.begin(),i.lights.forEach((O,V)=>m(O,V,o[V+1],y)),i.gate&&g(i.gate,o[4],y);for(let O of i.rings||[])if(S(O.x,O.z,160)){let V=v(O.x,O.y,O.z,O.yaw);for(let W=0;W<3;W++)f(V,O.r*(1-.12*((y*.8+W/3)%1)),26,e.lamp,1.4)}if(t.props!==!1)for(let O of i.props)S(O.c[0],O.c[2],110)&&_(O);if(i.whale)for(let O of[].concat(i.whale))R(O,y);for(let O of i.jelly||[])S(O.x,O.z,110)&&M(O,y);for(let O of i.fish||[])x(O,y);i.draw&&i.draw(a,I,e,{ring:f,flat:p,face:v,near:S,mix:ol}),a.end()},dispose(){n.traverse(y=>{y.geometry&&y.geometry.dispose(),y.material&&y.material.dispose()}),n.removeFromParent()}}}function Vf(i){let t=new nl({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new ur,n=new an(55,1,.08,900);t.autoClear=!0,e.matrixWorldAutoUpdate=!0;let s=null,r=null,a=1.5,o=(f,p)=>{let v=new $e,m=f.col||p.lamp;if(f.r){for(let _ of[(S,w)=>[S,w,0],(S,w)=>[0,S,w],(S,w)=>[S,0,w]])v.ring(_,f.r,14,m,0,1.1);v.fc=m,v.tube(0,-f.r*.7,0,f.r*.66,f.r*.93,f.r*.7,8).tube(0,0,0,f.r*.93,f.r*.66,f.r*.7,8)}else if(f.cone)v.tube(0,-f.hy,0,f.hx,.03,f.hy*2,8,m,{w:1.1}).tube(0,-f.hy*.1,0,f.hx*.56,f.hx*.42,.1,8,m);else{let _=f.hx,S=f.hy,w=f.hz;v.box(0,-S,0,_*2,S*2,w*2,0,m,{w:1.1}),v.line([-_,-S,w],[_,S,w],m).line([-_,-S,-w],[_,S,-w],m)}let g=v.mesh();return g.matrixAutoUpdate=!1,g};function c(f){if(s){s.st.dispose();for(let g of s.props)e.remove(g),g.traverse(_=>{_.geometry&&(_.geometry.dispose(),_.material.dispose())})}let p=f.w,v=kf(p,{props:!1}),m=p.props.map(g=>{let _=o(g,p.pal);return e.add(_),_});e.add(v.root),r&&l(p.pal),s={G:f,st:v,props:m}}let l=f=>{r.look.uInk.value.setRGB(...f.hero),r.look.uBg.value.setRGB(...f.bg),r.look.uFace?r.look.uFace.value=.32:r.look.uTint.value=f.day?.25:1,r.bikeMat.color.setRGB(...f.lamp,rn)};function u(f){r&&e.remove(r.root),r=f,e.add(f.root),s&&l(s.G.w.pal)}function d(f,p,v,m){let g=f.w;s.props.forEach((_,S)=>{let w=g.props[S];if(_.visible=Math.abs(w.c[0]-n.position.x)+Math.abs(w.c[2]-n.position.z)<150,!!_.visible){if(w.r)_.matrix.compose(new tt(...w.c),new cn(...w.rot),new tt(1,1,1));else{let[R,M,x,y]=g.P.basis(w);_.matrix.set(R[0],M[0],x[0],y[0],R[1],M[1],x[1],y[1],R[2],M[2],x[2],y[2],0,0,0,1)}_.matrixWorldNeedsUpdate=!0}}),s.st.tick(v,m,n,p.lit,0,f.space.time),t.render(e,n)}return{gl:t,cam:n,world:c,setHero:u,draw:d,size:(f,p,v)=>{a=Math.min(v,window.devicePixelRatio||1),t.setPixelRatio(a),t.setSize(f,p,!1),n.aspect=f/p,jn.uRes.value.set(f/2,p/2),jn.uPx.value=.62}}}var rh=(i,t,e)=>Math.max(t,Math.min(e,i)),ah=i=>Math.atan2(Math.sin(i),Math.cos(i)),Or=(i,t)=>1-Math.exp(-i/t),oh=(i,t,e)=>i+(t-i)*e,N1={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},ll=.17;function Gf(){let i={yaw:0,pitch:ll,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=ll,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=ah(i.yaw+t),i.pitch=rh(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-ll,a=Math.cos(r),o=[n*a*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*a*t.y+n*t.x],c=Math.hypot(...o);return c>1&&(o=o.map(l=>l/c)),{x:o[0],y:o[1],z:o[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=ah(i.yaw+rh(ah(t.yaw-i.yaw),-1.4,1.4)*Or(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(ll-i.pitch)*Or(n,1.6))),i.y=t.air||t.mode==="swim"?oh(i.y,t.y,Or(n,.08)):oh(i.y,t.y,Or(n,.12))},i.place=(t,e,n,s,r)=>{let a=e.b,o=t.aspect<1,c=N1[a.mode],l=rh((a.v-6)/10,0,1),u=i.yaw,d=i.pitch,h=(o?c[1]:c[0])+l*1.2;s&&(u=a.yaw+2.5+Math.sin(r*.13)*.35,d=.06,h=o?5.6:5);let f=[a.x,i.y+c[2],a.z],p=Math.cos(d),v=[f[0]-Math.sin(u)*p*h,f[1]+.3+Math.sin(d)*h,f[2]-Math.cos(u)*p*h],m=Math.min(e.w.P.clear(f,v),e.space.sight(f,v));i.k=Math.min(m,i.k+(m-i.k)*Or(n,.35));let g=f.map((S,w)=>oh(S,v[w],i.k));g[1]=Math.max(g[1],e.w.P.at(g[0],g[2])+.3),e.w.water!=null&&(g[1]=Math.max(g[1],e.w.water+.35)),t.position.set(...g);let _=[f[0]+Math.sin(u)*1.6,f[1]+.1,f[2]+Math.cos(u)*1.6];s&&(_=o?[f[0],f[1]-1.35,f[2]]:[f[0]+Math.cos(u)*1.55,f[1]-.1,f[2]-Math.sin(u)*1.55]),t.lookAt(..._),t.fov=(o?62:52)+l*8,t.updateProjectionMatrix()},i}var Hf={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function Wf(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,a=u=>{n.delete(u.pointerId),s===u.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},o=i.canvas,c=i.stick.firstElementChild;o.addEventListener("pointerdown",u=>{if(i.on()){try{o.setPointerCapture(u.pointerId)}catch{}n.set(u.pointerId,[u.clientX,u.clientY]),u.pointerType!=="mouse"&&s===null&&u.clientX<innerWidth/2&&(s=u.pointerId,e.o=[u.clientX,u.clientY],i.stick.style.left=u.clientX+"px",i.stick.style.top=u.clientY+"px",c.style.transform="",i.stick.hidden=!1)}}),o.addEventListener("pointermove",u=>{let d=n.get(u.pointerId);if(d){if(u.pointerId===s){let h=(u.clientX-e.o[0])/52,f=(u.clientY-e.o[1])/52,p=Math.hypot(h,f);p>1&&(h/=p,f/=p),e.x=h,e.y=-f,c.style.transform=`translate(${h*40}px,${f*40}px)`}else{let h=3.4/Math.min(innerWidth,800);i.look(-(u.clientX-d[0])*h,(u.clientY-d[1])*h*.7)}n.set(u.pointerId,[u.clientX,u.clientY])}});for(let u of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(u,a);for(let[u,d]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(u,h=>{r=d,h.preventDefault()});i.button.addEventListener("contextmenu",u=>u.preventDefault()),addEventListener("keydown",u=>{if(!i.on()||u.ctrlKey||u.metaKey||u.altKey)return;let d=Hf[u.code];!d||d==="act"&&u.target.closest&&u.target.closest("button")||(t[d]=1,u.preventDefault())}),addEventListener("keyup",u=>{let d=Hf[u.code];d&&(t[d]=0)});let l=()=>{for(let u in t)t[u]=0;r=0;for(let u of[...n.keys()])a({pointerId:u})};return addEventListener("blur",l),document.addEventListener("visibilitychange",l),{calm:l,key:t,st:e,read(){let u=e.x+(t.d?1:0)-(t.a?1:0),d=e.y+(t.w?1:0)-(t.s?1:0),h=Math.hypot(u,d);h>1&&(u/=h,d/=h,h=1),h<.12&&(u=d=0);let f=t.slow?.3:1;return{x:u*f,y:d*f,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var PS=Kr(lh()),IS=Kr(Xf()),LS=Kr(qf()),DS=Kr(Yf());var dl=i=>new tt(i[0],i[1],i[2]),Mn=(i,t,e,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new ve().makeBasis(o,c,new tt().crossVectors(o,c))};return new cn().setFromRotationMatrix(s(dl(e),dl(n)).multiply(s(dl(i),dl(t)).transpose()))};function Zf(i){let t=i.humanoid,e=_=>t.getNormalizedBoneNode(_),n=_=>t.getRawBoneNode(_),s=_=>_.getWorldPosition(new tt);i.scene.updateMatrixWorld(!0);let r={};for(let _ of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[_]=s(n(_));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=e("hips").position.clone(),c={},l=(_,S,w)=>{c[_]=S;let R=e(_);R&&R.quaternion.copy(w?c[w].clone().invert().multiply(S):S)},u=[1,0,0],d=[0,1,0],h=[0,0,1],f=_=>_.map(S=>-S),p=(_,S,w)=>_.map((R,M)=>R+(S[M]-R)*w),v=(_,S)=>_.map((w,R)=>w-S[R]),m=(_,S)=>[_[1]*S[2]-_[2]*S[1],_[2]*S[0]-_[0]*S[2],_[0]*S[1]-_[1]*S[0]];function g(_,S){l("hips",Mn(d,u,_.up,_.left)),l("spine",Mn(d,u,p(_.up,_.cu,.4),p(_.left,_.cl,.35)),"hips"),l("chest",Mn(d,u,p(_.up,_.cu,.8),p(_.left,_.cl,.7)),"spine"),l("upperChest",Mn(d,u,_.cu,_.cl),"chest");let w=m(_.hu,_.hf);l("neck",Mn(d,u,p(_.cu,_.hu,.5),p(_.cl,w,.5)),"upperChest"),l("head",Mn(d,u,_.hu,w),"neck");for(let[M,x,y]of[["left","L",1],["right","R",-1]]){let N=v(_["kn"+x],_["hi"+x]),L=v(_["an"+x],_["kn"+x]),b=_.left,P=f(d);l(M+"UpperLeg",Mn(P,u,N,b),"hips"),l(M+"LowerLeg",Mn(P,u,L,b),M+"UpperLeg"),l(M+"Foot",Mn(h,d,_["fw"+x],f(_["so"+x])),M+"LowerLeg"),l(M+"Toes",Mn(h,d,_["tw"+x],p(f(_["so"+x]),d,.2)),M+"Foot");let I=v(_["el"+x],_["sh"+x]),U=_["fd"+x],G=[y,0,0],O=[0,-y,0],V=m(I,U);Math.hypot(...V)<.04&&(V=m(I,_.cf));let W=Math.max(0,I[1]/.25+.2)*.45,q=v(_["sh"+x],_.che),D=q[0]*_.cf[0]+q[1]*_.cf[1]+q[2]*_.cf[2],Y=p(p(_.cl.map(F=>F*y),_.cu,W-.06+(S.br||0)*.1),_.cf,D*3.2);l(M+"Shoulder",Mn(G,h,Y,_.cf),"upperChest"),l(M+"UpperArm",Mn(G,O,I,V),M+"Shoulder"),l(M+"LowerArm",Mn(G,O,U,V),M+"UpperArm"),l(M+"Hand",c[M+"LowerArm"].clone(),M+"LowerArm");let E=S.open?.12:1;for(let F of["Index","Middle","Ring","Little"])for(let[k,X]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let Z=e(M+F+k);Z&&Z.rotation.set(0,0,-y*X*E)}let T=e(M+"ThumbMetacarpal"),C=e(M+"ThumbProximal"),A=e(M+"ThumbDistal");T&&T.rotation.set(0,y*.35*E,-y*.25*E),C&&C.rotation.set(0,y*.55*E,0),A&&A.rotation.set(0,y*.6*E,0)}let R=((_.hiL[1]+_.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(o.x+_.pel[0]*a,o.y+R-r.leftUpperLeg.y,o.z+_.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:g}}var $f=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var U1=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],F1=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,z1=(i,t)=>{let e=0;for(let[n,s,r,a,o,c]of U1){let l=Math.abs(t-n);l>180&&(l=360-l),e+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return e};var Kf=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=z1(t,Math.atan2(Math.abs(i)-.077,e-F1(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*$f(.16,.26,t)*(1-$f(.56,.63,t))};var ch=Math.PI/2,Bn=(i,t,e)=>Math.max(t,Math.min(e,i)),rs=(i,t,e)=>(e=Bn((e-i)/(t-i),0,1),e*e*(3-2*e)),ml=(i,t)=>Math.exp(-i*i/(2*t*t)),fi=(i,t,e,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],u=Math.hypot(c,l)||1e-9,d=t[0]-i[0],h=t[1]-i[1],f=Math.hypot(d,h),p=Math.acos(Bn((c*d+l*h)/(u*f),-1,1))*57.3;if(p>=n||u>=f*s)return[0,0,0];let v=Math.cos(p/n*ch)**2,m=v*(u<f?Math.sin(u/f*ch)**1.5:Math.cos((u-f)/(f*(s-1))*ch)**1.2)*e*.001;return[-c/u*m,-l/u*m,u<f?r*.001*v*Math.sin(u/f*Math.PI):0]},un=(i,t,e,n)=>(s,r)=>{let a=ml(s-i[0],t)*ml(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},Ui=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},O1={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},pi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],pl=pi.length,di=Object.fromEntries(pi.map((i,t)=>[i,t])),hh=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],B1=([i,t,e,n,s,r,a,o,c,l])=>{let u=Math.min(12.5,s*1e3),d=p=>1+s*1.6/Math.hypot(s-p[0],r-p[1]),h=[.06,t-.016],f=[.058,r+.002];return{frontM:fi([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:fi([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:Ui(fi([.002,o-.02],[a+.01,o],5.2,42,1.55),un([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:Ui(fi([.002,t-.012],[a*.55,o-.006],3.2,34,1.5),un([.004,t+.006],.006,.006,[0,0,.8])),palp:Ui(un([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),un([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:Ui(un([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),un([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),un([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),un([c,l],.014,.008,[-.4,-1,0])),lev:un([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:Ui(fi(h,[s,r],u*.62,40,d(h),1.2),un([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Ui(fi([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),un([.01,1.409],.006,.007,[1,1.6,.3])),ris:fi(f,[s,r],u*.42,30,d([.058,r])),dep:fi([s+.012,r-.034],[s,r],u*.36,24,1.25),depL:fi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Ui(un([0,r-.02],.012,.008,[0,3.4,1]),un([0,r-.004],.01,.004,[0,1.3,.6])),oris:(p,v)=>{let m=1-rs(.012,.03,Math.hypot(p,(v-r)*1.6));return[-p*.3*m,-(v-r)*.18*m,1.6*.001*m*ml(p,.012)]},mass:Ui(un([.052,r+.004],.01,.014,[1.3,.2,.6]),(p,v)=>{let m=(1-rs(.01,.022,Math.abs(p)))*ml(v-r,.007);return[0,-(v-r)*.38*m,-.4*.001*m]}),jaw:(p,v)=>{let m=rs(r-.002,r-.03,v)*(1-rs(.045,.07,Math.abs(p)));return[0,-6*.001*m,-1.2*.001*m]}}},k1={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function V1(i,t){let e=1-Bn(i.mouth*1.6,0,1),n=Math.max(rs(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,o)=>{t[di[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",Bn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Br=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function Jf(i,t,e){let n=O1[i.id],s=k1[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,o=t.attributes.normal.array,c=t.attributes.shade.array,l=t.attributes.si.array,u=t.attributes.mb.array,d=t.attributes.ma.array,h=t.attributes.sway.array,f=[],p=[];for(let k=0;k<r;k++){if(l[k*4]!==5||h[k])continue;let X=Br(c,k,255,210,200)?0:Br(c,k,220,211,220)?1:Br(c,k,255,255,255)?2:Br(c,k,200,154,154)?3:Br(c,k,240,232,232)?4:-1;X>=0&&(f.push(k),p.push(X))}let v=f.length;if(!v)return null;let m=(k,X)=>i.lo[X]+a[k*3+X]/65535*(i.hi[X]-i.lo[X]),g=f.map(k=>m(k,0)),_=f.map(k=>m(k,1)),S=f.map(k=>m(k,2)),w=[];for(let k=0;k<v;k++)!p[k]&&S[k]>-.02&&o[f[k]*3+2]>20&&w.push(k);let R=(k,X)=>{let Z=0,j=0;for(let Q of w){let at=(g[Q]-k)**2+(_[Q]-X)**2+4e-6,ft=1/(at*at);Z+=ft*S[Q],j+=ft}return Z/j},M=.004,x=B1(n),y=pi.map(()=>[]);for(let k=0;k<v;k++){let X=g[k],Z=_[k],j=S[k];if(j<-.045||p[k]===4)continue;let Q=rs(-.045,-.01,j),at=null,ft=0;pi.forEach((pt,rt)=>{if(!(p[k]===1&&pt!=="palp"&&pt!=="orb"&&pt!=="lev"))for(let ct of[1,-1]){let _t=rs(-.004,.004,ct*X)*Q;if(!_t)continue;let yt=x[pt](ct*X,Z),kt=yt[0]*ct*_t*hh[rt],Dt=yt[1]*_t*hh[rt];Math.abs(kt)+Math.abs(Dt)+Math.abs(yt[2])<2e-5||(at===null&&(at=j>0?(R(X+M,Z)-R(X-M,Z))/(2*M):0,ft=j>0?(R(X,Z+M)-R(X,Z-M))/(2*M):0),y[rt].push(k,ct>0?0:1,kt,Dt,yt[2]*_t*hh[rt]+Bn(at,-1.5,1.5)*kt+Bn(ft,-1.5,1.5)*Dt))}})}let N=y.map(k=>Float32Array.from(k)),L=new Float32Array(v*3),b=new Float32Array(v*3);f.forEach((k,X)=>{for(let Z=0;Z<3;Z++)L[X*3+Z]=u[k*3+Z]/127*i.mo,b[X*3+Z]=d[k*3+Z]/127*i.mo});let P=new e(new Float32Array(r*3),3);P.setUsage(35048),t.setAttribute("mb",P);let I=[];{let k=f[0],X=k;for(let Z of f)Z>X+40&&(I.push([k*3,(X-k+1)*3]),k=Z),X=Z;I.push([k*3,(X-k+1)*3])}let U=new Float32Array(pl),G=new Float32Array(pl),O=new Float32Array(v*3),V={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},W=Math.min(1,(n[3]/.014)**1.5),q=pi.map(k=>(s.g[k]||1)*(k==="palp"?W:1)),D=pi.map(k=>s.r[k]||0),Y=pi.map(k=>s.lr&&s.lr[k]||[1,1]),E=s.r.close||0,T=pi.map(k=>s.e&&s.e[k]||0),C=r*7%10,A=0,F=(k,X)=>{O.fill(0);let Z=[0,0],j=1-A;for(let ft=0;ft<2;ft++)Z[ft]=Bn(E*j+k[di.orb]*.42+k[di.palp]*.22-k[di.lev]*.15,-.12,1)*(1-X)+X;let Q=k[di.jaw]*.84;for(let ft=0;ft<v;ft++){let pt=g[ft]>0?Z[0]:Z[1];for(let rt=0;rt<3;rt++)O[ft*3+rt]=L[ft*3+rt]*pt+b[ft*3+rt]*Q;p[ft]===4&&(O[ft*3+2]=-.0024-.0016*Math.max(0,pt))}for(let ft=0;ft<pl;ft++){let pt=k[ft];if(pt<.004)continue;let rt=N[ft],ct=Math.min(1.5,pt*Y[ft][0]),_t=Math.min(1.5,pt*Y[ft][1]);for(let yt=0;yt<rt.length;yt+=5){let kt=rt[yt]*3,Dt=rt[yt+1]?_t:ct;O[kt]+=rt[yt+2]*Dt,O[kt+1]+=rt[yt+3]*Dt,O[kt+2]+=rt[yt+4]*Dt}}let at=P.array;for(let ft=0;ft<v;ft++){let pt=f[ft]*3;at[pt]=O[ft*3],at[pt+1]=O[ft*3+1],at[pt+2]=O[ft*3+2]}P.clearUpdateRanges();for(let[ft,pt]of I)P.addUpdateRange(ft,pt);P.needsUpdate=!0};return{now:G,count:v,names:pi,write:F,drive(k,X){for(let j in V)V[j]=Bn(k[j]||0,0,1);V1(V,U),C+=X,A+=(Bn(V.ef*1.3+V.joy+V.grit+V.wow,0,1)-A)*(X>0?Math.min(1,X*4):1);let Z=1+.07*Math.sin(C*31)*V.ef;for(let j=0;j<pl;j++){let Q=Bn((U[j]*q[j]+T[j]*V.ef)*1.2*(j===di.mass||j===di.palp?Z:1)+D[j]*(1-.6*A)*(j===di.zyg?1-V.ef:1),0,1.4),at=Q>G[j];G[j]+=(Q-G[j])*(X>0?Math.min(1,X*(j===di.jaw?22:at?12:4)):1)}F(G,Bn(k.blink||0,0,1))}}}var zi=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])zi.push(i+t);var gl=zi.length,Fi={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Fi[i+"Shoulder"]="upperChest",Fi[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Fi[i+t]=i+e}function G1(i){let t={},e=new hn;for(let s of zi){let r=t[s]=new hn,a=i[s],o=Fi[s]?i[Fi[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(Fi[s]?t[Fi[s]]:e).add(r)}let n=Zf({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),zi.forEach((o,c)=>{let l=t[o].matrixWorld.elements,u=i[o],d=c*12;for(let h=0;h<3;h++){let f=l[h],p=l[4+h],v=l[8+h];a[d+h*4]=f,a[d+h*4+1]=p,a[d+h*4+2]=v,a[d+h*4+3]=l[12+h]-(f*u[0]+p*u[1]+v*u[2])}})}}var fh=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${gl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,jf=fh+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,H1=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Qf=H1+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,W1=fh+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",X1="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",q1={uKey:{value:new tt(-.38,.66,.65)},uKeyC:{value:new tt(.86,.8,.8)},uAmb:{value:new tt(.2,.2,.27)},uRim:{value:new tt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new tt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new ve},uSd:{value:null},uSdM:{value:new ve}},Y1=["haru","mio","tou"];function Z1(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,u=f=>(f=Math.max(0,Math.min(1,f)),f*f*(3-2*f)),d=(f,p,v,m)=>u(1-Math.abs(f-p)/(f<p?v:m)),h=t.joints;for(let f=0;f<e;f++){if(c[f]||l[f]>50)continue;let p=t.lo[1]+s[f*3+1]/65535*(t.hi[1]-t.lo[1]),v=r[f*3+2]/127;["left","right"].forEach((m,g)=>{let _=zi.indexOf(m+"UpperLeg"),S=_+1,w=0;for(let b=0;b<4;b++)(a[f*4+b]===_||a[f*4+b]===S)&&(w+=o[f*4+b]/255);if(w<.3)return;let R=t.lo[0]+s[f*3]/65535*(t.hi[0]-t.lo[0]),M=t.lo[2]+s[f*3+2]/65535*(t.hi[2]-t.lo[2]);n[f*4+3]=Math.round(Y1.includes(t.id)?0:Kf(R,p,M)*127);let x=h[m+"UpperLeg"][1],y=h[m+"LowerLeg"][1],N=h[m+"Foot"][1];[b=>d((x-b)/(x-y),.52,.42,.4)*u(v*.9+.45),b=>d((x-b)/(x-y),.6,.28,.34)*u(-v*.9+.35),b=>d((y-b)/(y-N),.27,.22,.42)*u(-v*.8+.5)].forEach((b,P)=>{let I=b(p)*w;I>n[f*4+1]/127&&(n[f*4]=g*4+P,n[f*4+1]=Math.round(Math.min(1,I)*127),n[f*4+2]=Math.round(Math.max(-1,Math.min(1,(b(p+.01)-b(p-.01))/.02*w/20))*127))})})}return n}function $1(i,t){let e=t.n,n=new Int8Array(e*2),s=M=>i.attributes[M].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),u=s("sway"),d=s("glow"),h=M=>(M=Math.max(0,Math.min(1,M)),M*M*(3-2*M)),f=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!f)return n;let p=(M,x)=>t.lo[x]+r[M*3+x]/65535*(t.hi[x]-t.lo[x]),v=M=>l[M*3]<<16|l[M*3+1]<<8|l[M*3+2],m=new Uint8Array(e),g=new Map;for(let M=0;M<e;M++){let x=0;for(let P=1;P<4;P++)c[M*4+P]>c[M*4+x]&&(x=P);let y=m[M]=o[M*4+x],N=p(M,1);if(u[M]||d[M]||l[M*3]>250&&l[M*3+1]<216)continue;let L=v(M),b=g.get(L)||{chest:0,y1:0,y0:9,shin:0,x1:0};g.set(L,b),y===3&&b.chest++,b.y1=Math.max(b.y1,N),N>.3&&N<.5&&b.shin++,N>.3&&(b.y0=Math.min(b.y0,N)),y>5&&y<9&&(b.x1=Math.max(b.x1,Math.abs(p(M,0))))}let _=[...g.entries()].sort((M,x)=>x[1].chest-M[1].chest)[0];if(!_)return n;let S=_[1],w=M=>M>5&&M<9||M>13&&M<17,R=M=>M===10||M===11||M===18||M===19;for(let M=0;M<e;M++){let x=g.get(v(M)),y=m[M];if(!x||u[M]||d[M])continue;let N=p(M,0),L=p(M,1),b=a[M*3+2]/127,P=v(M)===_[0],I=0,U=0;if(w(y)){let G=Math.max(0,Math.min(1,(Math.abs(N)-.17)/(S.x1-.17)));I=(S.x1>.42?Math.sin(Math.PI*G):G)*f.top,U=N>0?1:-1}else if(P&&y<4)I=(.3+.7*h((1.15-L)/.32))*h((1.34-L)/.1)*(1-h(b*2)*h((L-.95)/.08))*f.top;else if(x.y1>.8&&(!P||S.shin>9)&&(R(y)||y===0)&&L>.03){let G=x.shin>9?.1:x.y0;I=(x.shin>9?.55:.25+.75*h((.8-L)/Math.max(.05,.8-G)))*h((.74-L)/.14)*h((L-.08)/.1)*f.leg,U=.5}n[M*2]=Math.round(Math.min(1,I)*127),n[M*2+1]=Math.round(U*127)}return n}var uh={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function td(i,t){let e={},n=null;async function s(c,l,u){let d=await fetch(c);if(!d.ok)throw new Error("lite.bin "+d.status);let h=new Uint8Array(await d.arrayBuffer());h[0]===31&&h[1]===139&&(h=new Uint8Array(await new Response(new Blob([h]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let f=new DataView(h.buffer),p=f.getUint32(0,!0),v=JSON.parse(new TextDecoder().decode(h.subarray(4,4+p))),m=4+p;for(let g of v){let _=h.slice(m+g.at,m+g.at+g.bin).buffer,S=0,w=(I,U)=>{let G=new I(_,S,U);return S+=G.byteLength,G},R=new Ye,M=g.n,x=(I,U,G,O)=>R.setAttribute(I,new Ge(U,G,O)),y=w(Uint16Array,g.ni);R.setIndex(new Ge(y,1)),x("position",w(Uint16Array,M*3),3,!0),x("uv",w(Uint16Array,M*2),2,!0),x("normal",w(Int8Array,M*3),3,!0);let N=w(Int8Array,M*12);["mb","ma","mh","ms"].forEach((I,U)=>{let G=new Int8Array(M*3);for(let O=0;O<M;O++)for(let V=0;V<3;V++)G[O*3+V]=N[O*12+U*3+V];x(I,G,3,!0)}),x("sway",w(Uint8Array,M),1,!0),x("shade",w(Uint8Array,M*3),3,!0),x("line",w(Uint8Array,M*3),3,!0),x("glow",w(Uint8Array,M),1,!0),x("si",w(Uint8Array,M*4),4,!1),x("sw",w(Uint8Array,M*4),4,!0),R.setAttribute("mu",new Ge(Z1(R,g),4,!0)),R.setAttribute("fl",new Ge($1(R,g),2,!0));let L=Jf(g,R,Ge),b=await createImageBitmap(new Blob([h.slice(m+g.at+g.bin,m+g.at+g.bin+g.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),P=new tn(b);P.flipY=!1,P.colorSpace=On,P.anisotropy=4,P.generateMipmaps=!0,P.minFilter=ui,P.needsUpdate=!0,e[l||g.id]={h:g,g:R,t:P,face:L},n=n||G1(g.joints),u&&u(Object.keys(e).length/v.length)}return v}let r=await s(i,"",t),a=fh+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,u){let d=Object.assign({},c.U,{uK:{value:l},uLn:{value:u}});return new He({uniforms:d,vertexShader:a,fragmentShader:o,side:u?ze:Re})},has:c=>!!e[c],add:(c,l)=>s(c,l),drop(c){let l=e[c];l&&(l.g.dispose(),l.t.dispose(),delete e[c])},make(c){let{h:l,g:u,t:d,face:h}=e[c],f=l.id,p=globalThis.LightPeople?globalThis.LightPeople.shaper(f,zi,Fi,l.joints,l.h):null,v=Array.from({length:gl*3},()=>new ue),m=new Float32Array(gl*12),g=Array.from({length:4},()=>new ue(0,0,0,.112)),_=[new ue,new ue],S=(O,V)=>{let W=zi.indexOf(O)*12,q=l.joints[O],D=m,Y=E=>D[W+E*4]*q[0]+D[W+E*4+1]*q[1]+D[W+E*4+2]*q[2]+D[W+E*4+3];V.x=Y(0),V.y=Y(1),V.z=Y(2)},w=Object.assign({map:{value:d},uB:{value:v},uLo:{value:new tt(...l.lo)},uSz:{value:new tt(...l.hi.map((O,V)=>O-l.lo[V]))},uSw:{value:new tt},uAt:{value:new tt},uGr:{value:0},uWf:{value:0},uLm:{value:new tt},uMo:{value:new ue},uSm:{value:new tt},uCm:{value:new tt},uCt:{value:new tt},uMu:{value:Array.from({length:8},()=>new ue(0,0,0,0))},uTeam:{value:new tt(1,1,1)},uFlu:{value:new ue(...uh[f]||uh.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new ue},uSoft:{value:l.soft||0},uMir:{value:new tt},uLg:{value:g},uFw:{value:new ue(0,1,0,0)},uFa:{value:new tt},uTo:{value:_}},q1),R=O=>new He(Object.assign({uniforms:w},O)),M=new Ze,x=new Ye;for(let O in u.attributes)x.setAttribute(O,u.attributes[O]);x.setIndex(u.index),x.setDrawRange(0,l.nl);let y=new Ne(u,R({vertexShader:jf,fragmentShader:Qf,side:Re})),N=new Ne(x,R({vertexShader:W1,fragmentShader:X1,side:ze}));for(let O of[y,N])O.frustumCulled=!1,M.add(O);y.renderOrder=1,N.renderOrder=2;let L=new Ne(u,R({vertexShader:jf,fragmentShader:Qf,side:Re,defines:{MIR:1},depthWrite:!1,depthFunc:Rs,blending:oo,blendSrc:uo,blendDst:ho,blendSrcAlpha:lo,blendDstAlpha:co}));L.frustumCulled=!1,L.renderOrder=.5,L.visible=!1,M.add(L);let b=new tt,P=new tt,I=new tt,U=null,G=0;return{id:f,G:M,body:y,mir:L,face:h,h:l.h*(p?globalThis.LightPeople.legs(f,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:N,U:w,bone:(O,V)=>{let W=zi.indexOf(O)*12,q=l.joints[O],D=m,Y=E=>(D[W+E*4]*q[0]+D[W+E*4+1]*q[1]+D[W+E*4+2]*q[2]+D[W+E*4+3])*l.h;return(V||new tt).set(Y(0),Y(1),Y(2)).add(w.uAt.value)},set(O,V,W){let q=W.weight;{let A=uh[f];if(A){let F=Math.min(1,.45*(W.ef||0)+.7*(W.tire||0))*A[4];w.uFlk.value+=(F-w.uFlk.value)*Math.min(1,(W.dt||0)/A[5])}}n(O,{open:!1,br:(W.br||0)-.3+(q&&q.br||0)},m),p&&p(m);for(let A=0;A<gl*3;A++)v[A].fromArray(m,A*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((A,F)=>S(A,g[F])),S("spine",_[0]),S("upperChest",_[1]),w.uAt.value.set(V[0],V[1],V[2]);{let A=W.bb||0,F=W.ex||0;w.uBr.value.set(.009*A,.02*A,.0042*A-.003*F,.0035*A)}if(h?(w.uMo.value.set(1,0,0,0),W.near===!1?h.skip=1:(h.drive({ef:W.ef||0,tire:W.tire||0,mouth:W.mouth,joy:W.smile,grit:W.grit||0,wow:W.wow||0,blink:W.lid===void 0?W.blink:W.lid},h.skip?0:Math.min(.05,W.dt||0)),h.skip=0)):w.uMo.value.set((W.blink||0)*l.mo,(W.mouth||0)*l.mo,(W.smile||0)*l.mo,(W.fight||0)*l.mo),q){w.uSm.value.fromArray(q.hair.out[0]),w.uSw.value.fromArray(q.hair.out[1]),w.uCm.value.fromArray(q.cloth.out[0]),w.uCt.value.fromArray(q.cloth.out[1]),q.mu.forEach((A,F)=>w.uMu.value[F].fromArray(A)),w.uFw.value.fromArray(q.flow),w.uFa.value.fromArray(q.flap);return}let D=Math.min(.05,W.dt||0),Y=O.pel[1];if(U!=null&&D){let A=(Y-U)/D;I.set(0,-(A-G)*.012,0),G+=(A-G)*Math.min(1,D*20)}else I.set(0,0,0);U=Y,I.y=Math.max(-.12,Math.min(.12,I.y-G*.05));let E=W.wind||[0,0,0];I.x+=E[0],I.y+=E[1],I.z+=E[2],P.addScaledVector(I.sub(b).multiplyScalar(130).addScaledVector(P,-12),D),b.addScaledVector(P,D),b.length()>.6&&b.setLength(.6),w.uSw.value.copy(b),w.uSm.value.copy(b).multiplyScalar(.39),w.uSm.value.y-=.03*Math.hypot(b.x,b.z),w.uSw.value.y-=.12*Math.hypot(b.x,b.z),w.uCm.value.copy(w.uSm.value),w.uCt.value.copy(w.uSw.value)}}}}}var Oi=Math.PI/180,K1=.39,J1=.395,RS=Math.PI*2,sd=(i,t,e)=>Math.max(t,Math.min(e,i)),Ie=(i,t,e)=>i+(t-i)*e,kr=i=>(i=sd(i,0,1),i*i*(3-2*i)),Le=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},ed=(i,t)=>i.map((e,n)=>e-t[n]),j1=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];function nd(i,t,e,n,s){let r=ed(t,i),a=sd(Math.hypot(...r),Math.abs(e-n)+.02,(e+n)*.998),o=Le(r),c=j1(s,o),l=Le(s.map((p,v)=>p-o[v]*c)),u=(e*e+a*a-n*n)/(2*e*a),d=Math.sqrt(Math.max(0,1-u*u)),h=o.map((p,v)=>p*u+l[v]*d),f=i.map((p,v)=>p+h[v]*e);return[h,Le(ed(i.map((p,v)=>p+o[v]*a),f))]}var Xs=i=>[0,Math.cos(i*Oi),Math.sin(i*Oi)],Oe={seat:.93,bb:[0,.265,.13],crank:.165,bar:[.2,.96,.53],wheel:.325,axle:.5};function rd(i,t,e,n){let s=kr(t)*.09+e*.13,r=Math.sin(i)*.035*t,a=30+12*t-6*e,o=38+14*t-8*e,c=Math.sin(n*2.4)*.8,l=Oe.seat+s,u=s*.9,d={w:-1,hy:0,amp:1,roll:0,pt:Math.sin(i)*.05,tw:-Math.sin(i)*.06,pdrop:Math.cos(i)*.03,sp:Le([r,...Xs(a).slice(1)]),ch:Le([r*.6,...Xs(o+c).slice(1)]),hd:Xs(8+8*t),br:.2,lo:-l,px:u},h=[r*1.5,0,0],f=h.map((p,v)=>p+d.sp[v]*.15+d.ch[v]*.225);for(let[p,v,m]of[["L",1,0],["R",-1,Math.PI]]){let g=e>.5?v>0?.25:Math.PI+.25:i+m,_=[.085*v,Oe.bb[1]+Math.cos(g)*Oe.crank-l,Oe.bb[2]+Math.sin(g)*Oe.crank-u],S=(14-16*Math.cos(g-.6))*Oi,w=[.05*v,-Math.sin(S),Math.cos(S)],R=[_[0],_[1]+.085*Math.cos(S)+.075*Math.sin(S)+.012,_[2]-.085*Math.cos(S)+.075*Math.sin(S)],M=[.078*v,-.03*d.sp[1],-.03*d.sp[2]],[x,y]=nd(M,R,K1,J1,[.12*v,.4,1]);d["t"+p]=x,d["s"+p]=y,d["d"+p]=Le(w),d["e"+p]=Le(w),d["p"+p]=0,d["y"+p]=0;let N=[f[0]+.15*v,f[1]-.034*d.ch[1],f[2]-.034*d.ch[2]],L=[Oe.bar[0]*v,Oe.bar[1]+.035-l,Oe.bar[2]-u-.02],[b,P]=nd(N,L,.25,.285,[.55*v,-.7,-.3]);d["a"+p]=b,d["f"+p]=P,d["g"+p]=.01}return d}var xl=[[0,[.18,.96,.18],[.02,.99,.1]],[.3,[.2,.95,.2],[.04,.99,.12]],[.46,[.86,.42,.28],[.72,.5,.46]],[.62,[.8,-.45,.4],[.1,-.5,.86]],[.76,[.36,-.72,.6],[-.35,.55,.76]],[.9,[.24,.35,.9],[-.16,.95,.28]],[1,[.18,.96,.18],[.02,.99,.1]]],id=[[.62,-.7,.35],[.36,-.1,.92]];function ad(i,t,e,n){let s=(i%1+1)%1,r=t*Oi,a=n*Ie(3.2,11,e),o=[0,Math.cos(r),Math.sin(r)],c=[0,-Math.sin(r),Math.cos(r)],l=(_,S)=>[_[0]*S,o[1]*_[1]+c[1]*_[2],o[2]*_[1]+c[2]*_[2]],u=Math.sin(a)*.03,d=-.1*e-.12*kr(1-Math.abs(s-.62)/.2)*e,h={w:-1,hy:0,amp:1,roll:0,pt:u,tw:-u,pdrop:0,sp:Le(l([0,1,-.05+d*.3],1)),ch:Le(l([0,1,d],1)),hd:Le(l([0,1,-.55*kr(r/1.2)],1)),br:.3*Math.sin(n*1.3),lo:-.9},f=0;for(;f<xl.length-2&&xl[f+1][0]<=s;)f++;let p=xl[f],v=xl[f+1],m=kr((s-p[0])/(v[0]-p[0])),g=Math.sin(n*2.1)*.22;for(let[_,S]of[["L",1],["R",-1]]){let w=P=>p[P].map((I,U)=>Ie(I,v[P][U],m)),R=w(1).map((P,I)=>Ie(id[0][I]+(I===0?g*.3:I===2?g:0),P,e)),M=w(2).map((P,I)=>Ie(id[1][I]+(I===0?-g:0),P,e));h["a"+_]=Le(l(Le(R),S)),h["f"+_]=Le(l(Le(M),S)),h["g"+_]=0;let x=Math.sin(a+(S>0?0:Math.PI)),y=(Ie(16,11,e)*x+5)*Oi,N=(Ie(26,14,e)+Ie(16,13,e)*Math.sin(a+(S>0?0:Math.PI)-1.1))*Oi,L=P=>l([.04*S,-Math.cos(P),Math.sin(P)],1);h["t"+_]=Le(L(y)),h["s"+_]=Le(L(y-N));let b=Le(L(y-N+Ie(.7,.28,e)));h["d"+_]=b,h["e"+_]=b,h["p"+_]=0,h["y"+_]=0}return h}function od(i,t){let e=kr((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Xs(Ie(3,9,e)),ch:Xs(Ie(1,7,e)),hd:Xs(Ie(10,-3,e)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*Oi),Math.sin(o*Oi)],r={L:[Ie(24,74,e),Ie(30,86,e)],R:[Ie(6,-24,e),Ie(26,40,e)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],u=s(o,c-l+72-20*e);n["t"+a]=Le(s(o,c)),n["s"+a]=Le(s(o,c-l)),n["d"+a]=n["e"+a]=Le(u),n["p"+a]=0,n["y"+a]=0;let d=Math.sin(t*9+o)*.06*(1-e);n["a"+a]=Le([o*Ie(.85,.42,e),Ie(.12,-.75,e)+d,o>0?Ie(0,-.5,e):Ie(.1,.6,e)]),n["f"+a]=Le([o*Ie(.7,.05,e),Ie(.3,-.05,e),Ie(.35,.9,e)]),n["g"+a]=0}return n}var Q1=window.LightJoints,dh=window.LightGait,Vr=window.LightStride,t_=window.LightStand,_l=1.06,gh=(i,t,e)=>Math.max(t,Math.min(e,i)),yl=(i,t,e)=>i+(t-i)*e,ph=i=>(i=gh(i,0,1),i*i*(3-2*i)),mh=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?yl(r,a,e):a.map((o,c)=>yl(r[c],o,e))}return n};async function ld(i){window.LightPeople||(window.LightPeople={get:()=>({top:.9,leg:.9,topW:.8,legW:.8}),shaper:()=>null,legs:()=>1});let t=await td(i);return{ids:t.ids,make:e=>e_(t,e)}}function e_(i,t){let e=i.make(t),n=new Ze,s={uInk:{value:new ne},uBg:{value:new ne},uTint:{value:1},uW:{value:1.1}},r=e.body.geometry.toNonIndexed(),a=r.attributes.position.count,o=new Uint8Array(a*3);for(let A=0;A<a;A++)o[A*3+A%3]=255;r.setAttribute("bc",new Ge(o,3,!0));let c=e.body.material,l=new He({uniforms:Object.assign({},c.uniforms,s),side:Re,vertexShader:"attribute vec3 bc;varying vec3 vB;varying float vSash,vEye;"+c.vertexShader.replace(/void main\(\)\{/,"void main(){vB=bc;vSash=step(.2,glow)*step(glow,.3);{vec3 q=uLo+position*uSz;vEye=step(sway,.01)*step(.055,q.z)*step(1.41,q.y)*step(q.y,1.476)*step(abs(q.x),.08);}"),fragmentShader:`uniform sampler2D map;uniform vec3 uInk,uBg;uniform float uTint,uW;varying vec3 vB,vS;varying vec2 vU;varying float vSash,vEye;
      void main(){if(vSash>.5)discard;vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=1.-min(e.x,min(e.y,e.z));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045)){gl_FragColor=vec4(t.rgb,1.);return;}float v=max(t.r,max(t.g,t.b));vec3 c=mix(uInk,t.rgb/max(v,.25),uTint*.75);c=mix(c,uInk,.18);gl_FragColor=vec4(mix(mix(uBg,t.rgb,.16),c,l),1.);}`}),u=new Ne(r,l);u.frustumCulled=!1,n.add(u);let d=[],h=_l,f=Oe.bb,p=Oe.wheel,v=Oe.axle,m=Oe.bar,g=(A,F,k)=>{for(let X of k?[k,-k]:[0])d.push([A[0]+X,A[1],A[2]],[F[0]+X,F[1],F[2]])},_=[0,Oe.seat-.1,-.03],S=[0,.8,.42],w=[0,p,v],R=[0,p,f[2]-.44];g(_,f,.012),g(_,S,.012),g(S,f,.014),g(_,R,.03),g(f,R,.03),g(S,w,.035),g([0,.8,.42],[0,.96,.4],.01),g([-.2,.96,.4],[.2,.96,.4]),g([.2,.96,.4],[.2,.96,m[2]]),g([-.2,.96,.4],[-.2,.96,m[2]]),g([0,_[1],-.03],[0,_[1]+.05,-.04]);{let A=_[1]+.055,F=[[0,A,.12],[.07,A,-.1],[-.07,A,-.1]];F.forEach((k,X)=>g(k,F[(X+1)%3]))}let M=(A,F,k)=>{let X=[];for(let Z of[k,-k])for(let j=0;j<28;j++){let Q=j/28*6.2832,at=(j+1)/28*6.2832;X.push([Z,Math.cos(Q)*A,Math.sin(Q)*A],[Z,Math.cos(at)*A,Math.sin(at)*A])}for(let Z=0;Z<F;Z++){let j=Z/F*6.2832;X.push([0,0,0],[0,Math.cos(j)*A,Math.sin(j)*A])}return X},x=new Ze,y=new Ls({color:16777215}),N=A=>new gr(new Ye().setFromPoints(A.map(F=>new tt(...F))),y),L=[w,R].map(A=>{let F=N(M(p,10,.014));return F.position.set(...A),x.add(F),F}),b=N([].concat(M(.085,5,.008),[[.03,0,0],[.03,Oe.crank,0],[.03,Oe.crank,0],[.13,Oe.crank,0],[-.03,0,0],[-.03,-Oe.crank,0],[-.03,-Oe.crank,0],[-.13,-Oe.crank,0]]));b.position.set(...f),x.add(N(d),b),x.scale.setScalar(h);let P=new Ze;P.add(x),P.visible=!1,n.add(P);let I=dh.create({},_l),U=Vr.create({},_l);Vr.stand(U,0),Vr.go(U);let G=0,O=2,V=0,W=0,q=0,D=0,Y=40,E="",T=0,C=(A,F,k)=>Q1.joints({q:A,yaw:F,lo:A.lo,bank:k||0},[0,0,0]);return{root:n,look:s,bikeMat:y,body:u,get hit(){return E},get stroke(){return W},head:()=>e.bone("head"),set(A,F,k){let X;E="";let Z=A.yaw;G+=((A.air?1:0)-G)*(1-Math.exp(-k/.07)),(O-=k)<-.14&&(O=2+Math.random()*3);let j=[0,0,0];P.visible=A.mode==="bike";let Q=Math.sin(Z),at=Math.cos(Z);if(A.mode==="bike")V+=(A.air||A.v<.3||A.coast?0:A.v/3.4)*k*2.1,q+=((A.dash?1:0)-q)*(1-Math.exp(-k/.25)),X=C(rd(V,q,ph(G),F),Z,A.bank),j=[-Q*A.v*.035,.012*A.v,-at*A.v*.035],T+=A.v*k/(p*h),L[0].rotation.x=L[1].rotation.x=T,b.rotation.x=V,P.position.set(A.x,A.y,A.z),P.rotation.set(0,Z,0),x.rotation.set(-(A.tilt||0),0,A.bank||0,"ZXY");else if(A.mode==="swim"){let pt=gh(A.v/2.4,0,1);D+=(pt-D)*(1-Math.exp(-k/.35)),W+=k*(A.dash?1.15:yl(.25,.62,pt));let rt=yl(18,86,D)-(A.pitch||0)*57.3*D;Y+=(rt-Y)*(1-Math.exp(-k/.22)),X=C(ad(W,Y,D,F),Z,A.bank);let ct=Math.sin(F*1.7)*.05;j=[-Q*A.v*.05+at*ct,.07*(1-D)-(A.vy||0)*.05,-at*A.v*.05-Q*ct]}else{let pt=A.v,rt=ph((pt-1.9)/.9);if(dh.step(I,Math.min(pt,2.4),k,A.slope||0),U.slope=A.slope||0,Vr.step(U,{v:Math.max(pt,2.2),a:A.acc||0},k),!A.air&&pt>.4&&(E=pt>2.2?U.hit:I.hit),X=rt<1?C(dh.pose(I,Math.sin(F*1.7)*.4),Z):null,rt>0){let _t=C(Vr.pose(U,{}),Z,A.bank);X=X?mh(X,_t,rt):_t}let ct=gh(1-pt/.5,0,1);ct>0&&(X=mh(X,t_.joints(t==="asa"?"rina":t,Z,Math.sin(F*1.7)),ct)),G>.01&&(X=mh(X,C(od(A.vy||0,F),Z),ph(G))),j=[-Q*pt*.05,.012*pt,-at*pt*.05]}let ft=A.mode==="swim"?A.y-.9*_l:A.mode==="bike"?A.y+Math.sin(A.tilt||0)*0:A.y;e.set(X,[A.x,ft,A.z],{dt:k,wind:j,blink:O<0?1:0,lid:O<0?1:0,smile:A.joy?.7:.15,mouth:0,ef:0})}}}var Bi=(i,t,e)=>Math.max(t,Math.min(e,i));function qs(i,t,e,n,s,r){let a=Math.round((e-i)/s)+1,o=Math.round((n-t)/s)+1,c=new Float32Array(a*o);for(let d=0;d<o;d++)for(let h=0;h<a;h++)c[d*a+h]=r(i+h*s,t+d*s);let l=(d,h)=>{let f=Bi((d-i)/s,0,a-1.001),p=Bi((h-t)/s,0,o-1.001),v=f|0,m=p|0,g=f-v,_=p-m,S=m*a+v,w=c[S],R=c[S+1],M=c[S+a],x=c[S+a+1];return g+_<1?w+(R-w)*g+(M-w)*_:x+(M-x)*(1-g)+(R-x)*(1-_)},u={x0:i,z0:t,step:s,nx:a,nz:o,h:c,at:l};return l.field=u,u}function Ys(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(a,o,c,l)=>{let u=t.seen=(t.seen||0)+1;for(let d=Math.floor((a-c)/8);d<=Math.floor((a+c)/8);d++)for(let h=Math.floor((o-c)/8);h<=Math.floor((o+c)/8);h++)for(let f of t.grid.get(d+","+h)||[])f.seen!==u&&(f.seen=u,l(f))};t.solid=a=>{a.c=Math.cos(a.yaw||0),a.s=Math.sin(a.yaw||0);let o=a.r||Math.hypot(a.hx,a.hz);for(let c=Math.floor((a.x-o)/8);c<=Math.floor((a.x+o)/8);c++)for(let l=Math.floor((a.z-o)/8);l<=Math.floor((a.z+o)/8);l++){let u=c+","+l;t.grid.has(u)||t.grid.set(u,[]),t.grid.get(u).push(a)}return t.solids.push(a),a};let n=(a,o,c)=>{let l=o-a.x,u=c-a.z;return[l*a.c-u*a.s,l*a.s+u*a.c]},s=(a,o,c)=>[a.x+o*a.c+c*a.s,a.z-o*a.s+c*a.c],r=(a,o)=>a.y1+(a.slope?a.slope*Bi((o+a.hz)/(2*a.hz),0,1):0);return t.floor=(a,o,c,l)=>{let u=t.at(a,o),d=null;return e(a,o,.1,h=>{let f;if(h.r){if(Math.hypot(a-h.x,o-h.z)>h.r)return;f=h.y1}else{let[p,v]=n(h,a,o);if(Math.abs(p)>h.hx||Math.abs(v)>h.hz)return;f=r(h,v)}f>u&&f<=c+(l??.42)&&(u=f,d=h)}),t.on=d,u},t.push=(a,o,c,l)=>{let u=null,d=a.y+(l??.42),h=a.y+c;for(let f=0;f<2;f++)e(a.x,a.z,o+.1,p=>{if(p.r){if(p.y1<=d||p.y0>=h)return;let y=a.x-p.x,N=a.z-p.z,L=Math.hypot(y,N)||1e-4,b=p.r+o-L;b>0&&(a.x+=y/L*b,a.z+=N/L*b,u=[y/L,N/L]);return}let[v,m]=n(p,a.x,a.z);if(r(p,m)<=d||p.y0>=h)return;let g=Bi(v,-p.hx,p.hx),_=Bi(m,-p.hz,p.hz),S=v-g,w=m-_,R=Math.hypot(S,w);if(R>=o)return;if(R<1e-5){let y=p.hx-Math.abs(v),N=p.hz-Math.abs(m);y<N?(S=Math.sign(v)||1,w=0,R=-y):(S=0,w=Math.sign(m)||1,R=-N)}else S/=R,w/=R;let[M,x]=s(p,v+S*(o-R),m+w*(o-R));a.x=M,a.z=x,u=[S*p.c+w*p.s,-S*p.s+w*p.c]});return u},t.clear=(a,o)=>{for(let l=2;l<=18;l++){let u=l/18,d=a[0]+(o[0]-a[0])*u,h=a[1]+(o[1]-a[1])*u,f=a[2]+(o[2]-a[2])*u,p=h<t.at(d,f)+.2;if(p||e(d,f,.25,v=>{if(!(v.thin||p)&&!(h<v.y0||h>v.y1+Math.max(0,v.slope||0)))if(v.r)Math.hypot(d-v.x,f-v.z)<v.r+.2&&(p=!0);else{let[m,g]=n(v,d,f);Math.abs(m)<v.hx+.2&&Math.abs(g)<v.hz+.2&&(p=!0)}}),p)return Math.max(.12,(l-1.4)/18)}return 1},t.box=(a,o,c,l,u,d,h,f)=>{let p=(h||0)/2,v=Object.assign({hx:l,hy:u,hz:d,c:[a,o+u,c],rot:[0,Math.sin(p),0,Math.cos(p)],fric:.5,bounce:.1,R:Math.hypot(l,u,d)},f);return v.mass==null&&(v.mass=v.cone?3.2*l*l*u/.0144:l*u*d*8*24),v.home={c:v.c.slice(),rot:v.rot.slice()},t.props.push(v),v},t.ball=(a,o,c,l,u)=>{let d=Object.assign({r:l,c:[a,o+l,c],rot:[0,0,0,1],fric:.7,bounce:.6,R:l},u);return d.mass==null&&(d.mass=4*Math.PI*l*l*1.2),d.home={c:d.c.slice(),rot:d.rot.slice()},t.props.push(d),d},t.movers=[],t.mover=a=>(t.movers.push(a),a),t.basis=a=>{let[o,c,l,u]=a.rot;return[[1-2*(c*c+l*l),2*(o*c+l*u),2*(o*l-c*u)],[2*(o*c-l*u),1-2*(o*o+l*l),2*(c*l+o*u)],[2*(o*l+c*u),2*(c*l-o*u),1-2*(o*o+c*c)],a.c]},t}function cd(i,t){let e=i.length,n=i[0].length,s=[],r=(u,d,h,f,p)=>.5*(2*d+(h-u)*p+(2*u-5*d+4*h-f)*p*p+(3*d-u-3*h+f)*p*p*p),a=u=>t?i[(u+e)%e]:i[Bi(u,0,e-1)],o=0;for(let u=0;u<(t?e:e-1);u++)for(let d=0;d<16;d++){let h=[];for(let f=0;f<n;f++)h.push(r(a(u-1)[f],a(u)[f],a(u+1)[f],a(u+2)[f],d/16));s.push(h)}return s.push(a(t?0:e-1).slice()),s.forEach((u,d)=>{d&&(o+=Math.hypot(u[0]-s[d-1][0],u[1]-s[d-1][1])),u.s=o}),{S:s,L:o,at:u=>{u=Bi(u,0,o);let d=0,h=s.length-1;for(;h-d>1;){let v=d+h>>1;s[v].s<=u?d=v:h=v}let f=(u-s[d].s)/(s[h].s-s[d].s||1),p=s[d].map((v,m)=>v+(s[h][m]-v)*f);return p.yaw=Math.atan2(s[h][0]-s[d][0],s[h][1]-s[d][1]),p},near:(u,d)=>{let h=1e9,f=0,p=null;for(let v=1;v<s.length;v++){let m=s[v-1],g=s[v],_=g[0]-m[0],S=g[1]-m[1],w=_*_+S*S||1,R=Bi(((u-m[0])*_+(d-m[1])*S)/w,0,1),M=(u-m[0]-_*R)**2+(d-m[1]-S*R)**2;M<h&&(h=M,f=m.s+(g.s-m.s)*R,p=m.map((x,y)=>x+(g[y]-x)*R))}return{d:Math.sqrt(h),s:f,p}}}}var xh=8,Gr=26,fn=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function vl(i,t,e){e=e||[];let n=new Map;i.forEach((h,f)=>{h.P=cd(h.pts),h.P.S.forEach(p=>{p[2]=h.h?h.h(p[0],p[1]):t(p[0],p[1])});for(let p=1;p<h.P.S.length;p++){let v=h.P.S[p-1],m=h.P.S[p],g=_=>Math.floor(_/xh);for(let _=g(Math.min(v[0],m[0])-Gr);_<=g(Math.max(v[0],m[0])+Gr);_++)for(let S=g(Math.min(v[1],m[1])-Gr);S<=g(Math.max(v[1],m[1])+Gr);S++){let w=_*4096+S;n.has(w)||n.set(w,[]),n.get(w).push(f,p)}}});for(let h of e)h.h==null&&(h.h=t(h.x,h.z));let s=(h,f,p)=>h.r?Math.max(0,Math.hypot(f-h.x,p-h.z)-h.r):Math.hypot(Math.max(0,Math.abs(f-h.x)-h.hx),Math.max(0,Math.abs(p-h.z)-h.hz));function r(h,f){let p=n.get(Math.floor(h/xh)*4096+Math.floor(f/xh)),v=new Map;if(!p)return[];for(let m=0;m<p.length;m+=2){let g=i[p[m]].P.S,_=g[p[m+1]-1],S=g[p[m+1]],w=S[0]-_[0],R=S[1]-_[1],M=w*w+R*R||1,x=Math.max(0,Math.min(1,((h-_[0])*w+(f-_[1])*R)/M)),y=Math.hypot(h-_[0]-w*x,f-_[1]-R*x),N=v.get(p[m]);(!N||y<N.d)&&v.set(p[m],{r:i[p[m]],d:y,s:_.s+(S.s-_.s)*x,h:_[2]+(S[2]-_[2])*x})}return[...v.values()]}function a(h,f){let p={d:99,r:null};for(let v of r(h,f))v.d-v.r.w<p.d&&(p={d:v.d-v.r.w,r:v.r,s:v.s,h:v.h});return p}function o(h,f,p,v,m){let g=0,_=0,S=99,w=(R,M)=>{let x=1/(R+.5)**3;g+=x,_+=x*M,S=Math.min(S,R)};for(let R of r(h,f))w(Math.max(0,R.d-R.r.w),R.h);for(let R of e){let M=s(R,h,f);M<Gr&&w(M,R.h)}return g?_/g+(p-_/g)*fn((S-v)/m):p}let c=(h,f)=>e.reduce((p,v)=>Math.min(p,s(v,h,f)),99),l=null;function u(){l=[],i.forEach((h,f)=>{if(h.rail)return;let p=Math.max(1,Math.round(h.P.L/7)),v=null;for(let m=0;m<=p;m++){let g=h.P.at(h.P.L*m/p),_={x:g[0],y:g[2],z:g[1],n:f,e:[]};v&&(_.e.push(v),v.e.push(_)),l.push(_),v=_}});for(let h=0;h<l.length;h++)for(let f=h+1;f<l.length;f++)l[h].n!==l[f].n&&Math.hypot(l[h].x-l[f].x,l[h].z-l[f].z)<5&&(l[h].e.push(l[f]),l[f].e.push(l[h]))}function d(h,f){l||u();let p=R=>l.reduce((M,x)=>Math.hypot(x.x-R[0],x.z-R[1])<Math.hypot(M.x-R[0],M.z-R[1])?x:M),v=p(h),m=p(f),g=new Map([[v,0]]),_=new Map,S=new Set([v]);for(;S.size;){let R=null;for(let M of S)(!R||g.get(M)<g.get(R))&&(R=M);if(S.delete(R),R===m)break;for(let M of R.e){let x=g.get(R)+Math.hypot(M.x-R.x,M.z-R.z);(!g.has(M)||x<g.get(M)-1e-6)&&(g.set(M,x),_.set(M,R),S.add(M))}}let w=[];for(let R=m;R;R=_.get(R))w.unshift([R.x,R.y,R.z]);return g.has(m)?w:null}return{roads:i,pads:e,around:r,near:a,ground:o,pad:c,way:d,by:h=>i.find(f=>f.id===h).P}}var Ml=(i,t,e)=>{let n=i.at(t);return{x:n[0]+Math.cos(n.yaw)*e,z:n[1]-Math.sin(n.yaw)*e,y:n[2],yaw:n.yaw}};function Zs(){let i=[],t=(n,s)=>{let r=[],a=Math.cos(n.yaw),o=Math.sin(n.yaw);for(let c of[-1,-.33,.33,1])for(let l of[-1,-.33,.33,1]){let u=c*(n.hx+s),d=l*(n.hz+s);r.push([n.x+u*a+d*o,n.z-u*o+d*a])}return r},e=(n,[s,r],a)=>{let o=s-n.x,c=r-n.z,l=Math.cos(n.yaw),u=Math.sin(n.yaw);return Math.abs(o*l-c*u)<n.hx+a&&Math.abs(o*u+c*l)<n.hz+a};return{L:i,pts:t,take:n=>(n.yaw=n.yaw||0,i.push(n),n),free:(n,s)=>{n.yaw=n.yaw||0;let r=Math.hypot(n.hx,n.hz),a=t(n,0);return!i.some(o=>Math.hypot(o.x-n.x,o.z-n.z)<r+Math.hypot(o.hx,o.hz)+s&&(a.some(c=>e(o,c,s))||t(o,0).some(c=>e(n,c,s))))},at:(n,s,r)=>i.some(a=>e(a,[n,s],r||0))}}function Hr(i,t,e,n,s,r,a){a=a||{};let[o,c,l,u]=e,d=t.at,h=a.up==null?.03:a.up,f=(p,v)=>{let m=0;for(;m<p;){let g=a.max||3;for(;g>1;g--){if(m+g>p)continue;let M=v(m),x=v(m+g),y=!0;for(let N=1;N<g*2&&y;N++){let L=N/(g*2),b=M[0]+(x[0]-M[0])*L,P=M[1]+(x[1]-M[1])*L;(Math.abs(d(b,P)-(d(...M)+(d(...x)-d(...M))*L))>.05||!r(b,P,d(b,P)))&&(y=!1)}if(y)break}let _=v(m),S=v(m+g),w=[(_[0]+S[0])/2,(_[1]+S[1])/2],R=r(w[0],w[1],d(w[0],w[1]));R&&(g>1||r(..._,d(..._))&&r(...S,d(...S)))&&i.line([_[0],d(..._)+h,_[1]],[S[0],d(...S)+h,S[1]],R,a.g,a.w),m+=g}};if(!a.only||a.only==="x")for(let p=c;p<=u+.01;p+=n)f(Math.round((l-o)/s),v=>[o+v*s,p]);if(!a.only||a.only==="z")for(let p=o;p<=l+.01;p+=a.gapZ||n)f(Math.round((u-c)/s),v=>[p,c+v*s])}function $s(i,t,e){let n=(s,r)=>[t.x0+s*t.step,t.h[r*t.nx+s],t.z0+r*t.step];for(let s=0;s<t.nz-1;s++)for(let r=0;r<t.nx-1;r++)e&&!e(t.x0+(r+.5)*t.step,t.z0+(s+.5)*t.step)||i.tri(n(r,s),n(r,s+1),n(r+1,s)).tri(n(r+1,s),n(r,s+1),n(r+1,s+1))}function hd(i,t,e,n,s){let{nx:r,nz:a,h:o}=t;for(let c=0;c<a-1;c++)for(let l=0;l<r-1;l++){let u=t.x0+l*t.step,d=t.z0+c*t.step,h=o[c*r+l],f=o[c*r+l+1],p=o[(c+1)*r+l],v=o[(c+1)*r+l+1],m=[[[u,h,d],[u,p,d+t.step],[u+t.step,f,d]],[[u+t.step,f,d],[u,p,d+t.step],[u+t.step,v,d+t.step]]];for(let g of m){let _=Math.min(g[0][1],g[1][1],g[2][1]),S=Math.max(g[0][1],g[1][1],g[2][1]);for(let w=Math.ceil(_/e);w*e<S;w++){let R=w*e+1e-4,M=[];for(let x=0;x<3;x++){let y=g[x],N=g[(x+1)%3];if(y[1]<R!=N[1]<R){let L=(R-y[1])/(N[1]-y[1]);M.push([y[0]+(N[0]-y[0])*L,R+.05,y[2]+(N[2]-y[2])*L])}}if(M.length===2){let x=n(M[0][0],M[0][2],R,w);x&&i.line(M[0],M[1],x,0,w%5===0?s||1.3:.8)}}}}}var mi=Math.PI*2,Zt=(i,t,e,n)=>{let s=Math.cos(n||0),r=Math.sin(n||0);return(a,o,c)=>[i+a*s+c*r,t+o,e-a*r+c*s]},ki=(i,t,e,n,s,r)=>{let a=Zt(i,t,e,n),o=Math.cos(s),c=Math.sin(s),l=Math.cos(r||0),u=Math.sin(r||0);return(d,h,f)=>{let p=d*o-h*c,v=d*c+h*o;return a(p,v*l-f*u,v*u+f*l)}},gi=(i,t,e,n,s)=>{let r=Zt(t,e,n,s);return(a,o,c)=>i(...r(a,o,c))};function xe(i,t,e,n,s,r,a,o,c,l,u){let d=r/2,h=o/2,f=[[-d,0,-h],[d,0,-h],[d,0,h],[-d,0,h],[-d,a,-h],[d,a,-h],[d,a,h],[-d,a,h]].map(([v,m,g])=>t(e+v,n+m,s+g)),p=i.fc;c&&!p&&(i.fc=c);for(let v of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])i.quad(f[v[0]],f[v[1]],f[v[2]],f[v[3]],l);if(i.fc=p,c)for(let[v,m]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])i.line(f[v],f[m],c,l,u);return f}function fe(i,t,e,n,s,r,a,o,c,l,u){u=u||{};let d=(f,p,v)=>{let m=(v/c+(u.turn||0))*mi;return t(e+Math.sin(m)*f,n+p,s+Math.cos(m)*f)},h=i.fc;l&&!h&&(i.fc=l);for(let f=0;f<c;f++){let p=d(r,0,f),v=d(r,0,f+1),m=d(a,o,f+1),g=d(a,o,f);u.open||i.quad(p,v,m,g,u.g),l&&(r>.05&&!u.nobase&&i.line(p,v,l,u.g,u.w),a>.05&&i.line(g,m,l,u.g,u.w),f%(u.skip||1)||i.line(p,g,l,u.g,u.w))}i.fc=h}var xi=(i,t,e,n,s,r,a)=>i.poly(Array.from({length:n},(o,c)=>t(Math.cos(c/n*mi)*e,Math.sin(c/n*mi)*e)),s,!0,r,a),Ks=(i,t,e,n,s)=>(r,a)=>i.poly(r.map(o=>t(...o)),e,a,n,s);function _i(i,t,e,n,s,r){let{w:a,d:o,fl:c,kind:l,g:u}=n,d=n.lift||0,h=c*2.7+.5+d,f=Ks(i,e,s.ink),p=n.pane||(()=>r()<.3?0:u);xe(i,e,0,0,0,a,h,o,s.ink);let v=(m,g,_)=>{let S=Math.max(1,Math.round(g/(l===3?2.3:2.7)));for(let w=0;w<c;w++)if(!(_&&l===1&&!w))for(let R=0;R<S;R++){if(r()<(l>1?.06:.22))continue;let M=-g/2+(R+.5)*g/S,x=d+1.05+w*2.7,y=l===3?.8:.5,N=l===3?1.25:1.05,L=p(),b=L==="off"?s.dim:s.lamp,P=L==="off"?0:L;i.poly([m(M-y,x),m(M+y,x),m(M+y,x+N),m(M-y,x+N)],b,!0,P,1.05),t.line(m(M,x),m(M,x+N),b,P,.8),l!==3&&t.line(m(M-y,x+N*.5),m(M+y,x+N*.5),b,P,.6)}};if(v((m,g)=>e(m,g,o/2+.03),a,1),v((m,g)=>e(m,g,-o/2-.03),a),v((m,g)=>e(a/2+.03,g,m),o),v((m,g)=>e(-a/2-.03,g,m),o),l<2){let g=h+1.4+(n.rise==null?r():n.rise),_=[[-a/2-.5,h,-o/2-.5],[a/2+.5,h,-o/2-.5],[a/2+.5,h,o/2+.5],[-a/2-.5,h,o/2+.5],[-a/2-.5,g,0],[a/2+.5,g,0]].map(w=>e(...w));i.quad(_[0],_[1],_[5],_[4]).quad(_[3],_[2],_[5],_[4]).tri(_[0],_[3],_[4]).tri(_[1],_[2],_[5]),i.poly([_[0],_[1],_[2],_[3]],s.ink,!0).line(_[4],_[5],s.ink,0,1.3);for(let[w,R]of[[0,4],[3,4],[1,5],[2,5]])i.line(_[w],_[R],s.ink);let S=Math.round(a/1.1);for(let[w,R]of[[3,2],[0,1]])for(let M=1;M<S;M++)t.line(_[w].map((x,y)=>x+(_[R][y]-x)*M/S),_[4].map((x,y)=>x+(_[5][y]-x)*M/S),s.dim,0,.8)}else if(xe(i,e,0,h,0,a+.3,.6,o+.3,s.ink),l===2){fe(i,e,a*.2,h+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let m=1;m<c;m++){let g=d+m*2.7+.35,_=o/2,S=o/2+.9;i.quad(e(-a/2,g,_),e(a/2,g,_),e(a/2,g,S),e(-a/2,g,S)),f([[-a/2,g,_],[-a/2,g,S],[a/2,g,S],[a/2,g,_]]),f([[-a/2,g,S],[-a/2,g+.95,S],[a/2,g+.95,S],[a/2,g,S]]);let w=Math.round(a/.5);for(let R=1;R<w;R++)t.line(e(-a/2+R*a/w,g,S),e(-a/2+R*a/w,g+.95,S),s.dim,0,.7)}}else xe(i,e,-a*.2,h+.6,0,a*.3,2.2,o*.4,s.dim),f([[a*.3,h+.6,0],[a*.3,h+6,0]]);if(l===1){let m=d+2.6,g=[-a/2,m,o/2],_=[a/2,m,o/2],S=[a/2,m-.5,o/2+1.3],w=[-a/2,m-.5,o/2+1.3];i.quad(e(...g),e(..._),e(...S),e(...w)),Ks(i,e,s.warm,u,1.2)([g,_,S,w],!0);for(let R=1;R<9;R++)t.line(e(-a/2+a*R/9,m,o/2),e(-a/2+a*R/9,m-.5,o/2+1.3),s.warm,u);Ks(i,e,s.lamp,u,1.3)([[-a*.34,m+.2,o/2+.1],[a*.34,m+.2,o/2+.1],[a*.34,m+.95,o/2+.1],[-a*.34,m+.95,o/2+.1]],!0),Ks(i,e,s.lamp,u)([[-a*.42,d+.5,o/2+.04],[a*.18,d+.5,o/2+.04],[a*.18,d+2,o/2+.04],[-a*.42,d+2,o/2+.04]],!0)}return f([[a*.3-.45,d,o/2+.04],[a*.3-.45,d+2,o/2+.04],[a*.3+.45,d+2,o/2+.04],[a*.3+.45,d,o/2+.04]]),h}function Sl(i,t,e,n,s){for(let r of[-1.7,1.7])fe(i,t,r*e,0,0,.17*e,.14*e,3.2*e,6,n,{g:s});xe(i,t,0,3.2*e,0,4.7*e,.28*e,.36*e,n,s,1.3),xe(i,t,0,2.55*e,0,3.7*e,.18*e,.24*e,n,s),i.line(t(0,2.73*e,0),t(0,3.2*e,0),n,s,1.6)}function bl(i,t,e,n,s,r){Ks(i,e,n.ink)([[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]]),xe(i,e,-1.6,4.72,0,.7,.16,.3,n.lamp,s,1.5);for(let a of[-.35,.35])i.line(e(-1.6+a,4.7,0),e(-1.6+a*5.4,.1,0),n.lamp,s,.6);if(r)for(let[a,o]of[[2.1,i],[1.1,t]])o.poly(Array.from({length:14},(c,l)=>r(e(-1.6+Math.cos(l/14*mi)*a,0,Math.sin(l/14*mi)*a))),n.lamp,!0,s,.9)}function ud(i,t,e,n,s){fe(i,t,0,0,0,.18,.1,e*.4,4,s||n,{nobase:1}),fe(i,t,0,e*.32,0,e*.24,e*.34,e*.24,6,n),fe(i,t,0,e*.56,0,e*.34,e*.08,e*.36,6,n,{nobase:1})}function _h(i,t,e,n){fe(i,t,0,0,0,.22,.16,e*.25,4,n,{nobase:1});for(let s=0;s<3;s++)fe(i,t,0,e*(.18+s*.24),0,e*(.27-s*.065),.04,e*.36,6,n,{turn:s*.08})}function fd(i,t,e,n,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],a=l=>r.map(([u,d])=>e(l*(d>1.2?.7:.85),d,u)),o=a(1),c=a(-1);for(let l=0;l<r.length;l++){let u=(l+1)%r.length;i.quad(o[l],o[u],c[u],c[l]),i.line(o[l],c[l],n)}for(let l of[o,c]){i.poly(l,n,!0);for(let u=1;u<7;u++)i.tri(l[0],l[u],l[u+1])}for(let l of[.87,-.87])for(let u of[-1.3,1.3])xi(t,(d,h)=>e(l,.34+h,u+d),.34,10,s.ink)}function yh(i,t,e){xe(i,t,0,.4,0,1.7,.06,.45,e),xe(i,t,0,.55,-.24,1.7,.4,.05,e);for(let n of[-.7,.7])i.line(t(n,0,.15),t(n,.4,.15),e).line(t(n,0,-.2),t(n,.6,-.24),e)}function dd(i,t,e,n){xe(i,e,0,0,0,1,1.85,.7,n.ink),Ks(i,e,n.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),n.lamp,0,1.6)}function pd(i,t,e,n){let s=l=>2.6*(1-l/e)**.8+.35,a=l=>e*.86*(1-(1-l/7)**1.25),o=(l,u)=>{let d=s(a(l));return t([-d,d,d,-d][u],a(l),[-d,-d,d,d][u])};for(let l=0;l<7;l++)for(let u=0;u<4;u++){let d=o(l,u),h=o(l+1,u),f=o(l,(u+1)%4),p=o(l+1,(u+1)%4);i.line(d,h,n,0,1.2).line(h,p,n).line(d,p,n,0,.7).line(f,h,n,0,.7)}for(let l=0;l<4;l++)i.line(o(7,l),t(0,e,0),n);let c=[];for(let[l,u]of[[.7,4.2],[.82,3.4]])for(let d of[1,-1]){let h=t(d*u,e*l,0);i.line(t(d*.4,e*l+.7,0),h,n).line(t(d*.6,e*l-.1,0),h,n),c.push(t(d*u,e*l-.6,0)),i.line(h,c[c.length-1],n)}return c}function as(i,t,e,n,s,r,a,o){let c=t;for(let l=1;l<=s;l++){let u=l/s,d=[t[0]+(e[0]-t[0])*u,t[1]+(e[1]-t[1])*u-n*4*u*(1-u),t[2]+(e[2]-t[2])*u];i.line(c,d,r,a,o),c=d}}function wl(i,t,e,n,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],a=u=>r.map(([d,h,f])=>t(u*h*e,f*e,d*e)),o=a(1),c=a(-1),l=r.map(([u,d])=>t(0,(.05+(u>2.5?.5:0))*e,u*e*.92));for(let u=0;u<4;u++)i.quad(o[u],o[u+1],l[u+1],l[u],s).quad(c[u],c[u+1],l[u+1],l[u],s).quad(o[u],o[u+1],c[u+1],c[u],s);for(let u of[o,c,l])i.poly(u,n.ink,!1,s,1.1);for(let u=0;u<4;u++)i.line(o[u],l[u],n.ink,s).line(c[u],l[u],n.ink,s);i.line(o[0],c[0],n.ink,s),xe(i,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,n.ink,s),i.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),n.ink,s).line(t(0,4.6*e,.9*e),l[4],n.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),n.dim,s)}function md(i,t,e,n,s){for(let r=0;r<=e;r++)for(let a=0;a<=e;a++)i.line(t((r-e/2)*n,0,(a-e/2)*n),t((r-e/2)*n,e*n,(a-e/2)*n),s,0,1.2),a&&(i.line(t(-e/2*n,a*n,(r-e/2)*n),t(e/2*n,a*n,(r-e/2)*n),s,0,1.2),i.line(t((r-e/2)*n,a*n,-e/2*n),t((r-e/2)*n,a*n,e/2*n),s,0,1.2))}function gd(i,t,e,n){for(let s of[-2.2,2.2])for(let r of[-1,1])i.line(t(s,0,r),t(s,2.6,0),e,0,1.3);i.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])i.line(t(s+r,2.6,0),t(s+r,.5,0),n);xe(i,t,s,.46,0,.5,.05,.2,e)}}function xd(i,t,e){for(let n of[-.35,.35])i.line(t(n,0,-1.4),t(n,2.1,-.6),e).line(t(n,2.1,-.6),t(n,2.1,0),e).line(t(n,2.1,0),t(n,.3,3),e,0,1.3).line(t(n,.3,3),t(n,.25,3.6),e,0,1.3).line(t(n,0,0),t(n,2.1,0),e).line(t(n,2.8,-.6),t(n,2.8,0),e).line(t(n,2.1,-.6),t(n,2.8,-.6),e).line(t(n,2.8,0),t(n,2.1,0),e);for(let n=1;n<7;n++)i.line(t(-.35,n*.3,-1.4+n*.114),t(.35,n*.3,-1.4+n*.114),e);i.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3))}function Tl(i,t,e,n,s){let c=(l,u)=>[[-8.4,l,u],[8.4,l,u]];for(let l of[-1.35,1.35]){for(let u of[.6,1.5,2.5,3.1])i(t(...c(u,l)[0]),t(...c(u,l)[1]),e,u===3.1||u===.6?1.5:.9,0);for(let u=0;u<=8;u++){let d=-8.4+u*8.4/4;i(t(d,u%8?1.5:.6,l),t(d,u%8?2.5:3.1,l),u%8?n:e,1.2,u%8?s:0)}for(let u of[-4.2,4.2])i(t(u-.6,.6,l),t(u-.6,2.6,l),e,1,0),i(t(u+.6,.6,l),t(u+.6,2.6,l),e,1,0);for(let u of[-6,6])for(let d=0;d<10;d++)i(t(u+Math.cos(d/10*mi)*.42,.42+Math.sin(d/10*mi)*.42,l),t(u+Math.cos((d+1)/10*mi)*.42,.42+Math.sin((d+1)/10*mi)*.42,l),e,.9,0)}for(let l of[-8.4,8.4])for(let u of[.6,1.4,2.6,3.1])i(t(l,u,-1.35),t(l,u,1.35),e,1.2,0)}var n_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#5d8f8a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#5a9a6c",hero:"#3a3550",fog:.007,day:1}},Vi=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],_d=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),i_=i=>{if(i<=Vi[0][0])return Vi[0][1];for(let t=1;t<Vi.length;t++)if(i<Vi[t][0]){let[e,n]=Vi[t-1],[s,r]=Vi[t];return n+(r-n)*(i-e)/(s-e)}return Vi[Vi.length-1][1]},yd=(i,t)=>{let e=0;for(let n=-2;n<=2;n++)e+=i_(t+n*7)/5;return e+_d(i,t,-150,18,15,44)+_d(i,t,246,268,6,24)},Sn=[-176,-76,276],Al=i=>240+52*Math.exp(-(((i-246)/32)**2)),dn=222,nn=2.2,s_=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function Mh(i){let t=Object.fromEntries(Object.entries(n_[i?"dawn":"night"]).map(([E,T])=>[E,typeof T=="string"?Hs(T):T])),e=Ws(11),n=new $e,s=new $e,r=!!i,a=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],o=vl([...s_.map(([E,T,C])=>({id:E,w:T,pts:C})),{id:"rail",rail:1,w:2.4,pts:[[-184,dn],[50,dn],[284,dn]],h:()=>nn}],yd,a),c=o.by("main"),l=E=>a.find(T=>T.id===E),u=(E,T)=>Math.sin(E*.07+1.3)*Math.cos(T*.055)*1.1+Math.sin(E*.023-T*.031)*1.6,d=(E,T)=>15*fn((Math.max(-150-E,E-252,-48-T)-4)/44),h=qs(-200,-100,300,305,2.5,(E,T)=>{let C=Al(E),A=fn((T-C+12)/18),F=o.ground(E,T,yd(E,T)+u(E,T)*(1-A)+d(E,T),2.6,15);return F+(-1.4-F)*(T>C-12?A:0)}),f=h.at,p=Ys({g:9.8,drag:.02,at:f}),v=Zs(),m=(E,T,C,A)=>p.solid(Object.assign({yaw:0,y0:T,y1:C},E,A?{thin:1}:{})),g=(E,T)=>T>196?3:E>70?2:1,_=(E,T,C)=>[E,T??f(E,C),C],S=(E,T,C,A)=>Zt(E,f(E,T)+(A||0),T,C),w=(E,T,C)=>{let A=Ml(E,T,C);return A.y=f(A.x,A.z),A};$s(n,h,(E,T)=>f(E,T)>-1.3||T<Al(E)+14),Hr(n,h,[-200,-100,300,300],10,5,(E,T,C)=>C<-.6||o.near(E,T).d<1.6||o.pad(E,T)<.5?null:t.dim,{max:2});for(let E=0;E<40;E++)for(let T=0;T<14;T++){let C=-260+E*16,A=236+T*16;A<Al(C)-4||(n.line([C,0,A],[C+16,0,A],t.sea,7,.8),T<13&&n.line([C,0,A],[C,0,A+16],t.sea,7,.6))}let R=(E,T,C)=>o.around(E,T).every(A=>A.r===C||A.d>A.r.w-.1);for(let E of o.roads){if(E.rail)continue;let T=E.P.L,C=3;for(let A of[1,-1])for(let F=0;F<T-.1;F+=C){let k=w(E.P,F,E.w*A),X=w(E.P,Math.min(T,F+C),E.w*A);R((k.x+X.x)/2,(k.z+X.z)/2,E)&&n.line([k.x,k.y+.05,k.z],[X.x,X.y+.05,X.z],t.road,0,1.2)}if(E.w>=2.6)for(let A=1;A<T-2;A+=5){let F=w(E.P,A,0),k=w(E.P,A+2.4,0);R(F.x,F.z,E)&&R(k.x,k.z,E)&&n.line([F.x,F.y+.05,F.z],[k.x,k.y+.05,k.z],t.road,0,1)}}let M=(E,T)=>{for(let C=0;C<6;C++){let A=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([F,k])=>{let X=w(o.by(E),T+F,-2.7+C*.98+k);return[X.x,X.y+.06,X.z]});n.poly(A,t.road,!0,0,.9)}};for(let[E,T]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])M(E,T);for(let E of[dn-.55,dn+.55])for(let T=-184;T<284;T+=9)n.line([T,nn+.12,E],[T+9,nn+.12,E],t.ink,0,1.3);for(let E=-183;E<284;E+=1.5)s.line([E,nn+.05,dn-1],[E,nn+.05,dn+1],t.dim,0,1.1);for(let[E,T]of[[-184,1],[284,-1]]){let C=Zt(E,nn,dn,0);xe(n,C,-T*5,0,0,9,7.4,9,t.ink);let A=[];for(let F=0;F<=12;F++){let k=Math.PI*F/12;A.push(C(-T*.45,2.6+Math.sin(k)*2.6,-Math.cos(k)*2.6))}n.poly([C(-T*.45,0,-2.6),...A,C(-T*.45,0,2.6)],t.lamp,!1,0,1.4),m({x:E-T*5,z:dn,hx:4.5,hz:4.5},0,nn+7.4)}let x=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[E,T]of x)for(let C of[1,-1]){let A=E+C*(T+.7),F=dn-C*3.6,k=Zt(A,f(A,F),F,0);fe(n,k,0,0,0,.09,.09,3.2,5,t.ink);for(let X of[1,-1])n.line(k(-.55,2.6-X*.35,-C*.12),k(.55,2.6+X*.35,-C*.12),t.lamp,0,1.8);m({x:A,z:F,r:.14},f(A,F)-1,f(A,F)+3.2,1)}let y=52,N=E=>{let T=Math.floor(E/y),C=E-T*y,A=T%2?-1:1,F=ft=>1-(1-ft)**2,k=146,X=A>0?-206:306,Z=A>0?306:-206,j=Math.abs(k-X)/13.5,Q=Math.abs(Z-k)/13.5,at;if(C<j)at=X+(k-X)*(C/j<.8?C/j*.8/.72:.8/.9+(1-.8/.9)*F((C/j-.8)/.2));else if(C<j+8)at=k;else if(C<j+8+Q){let ft=(C-j-8)/Q;at=k+(Z-k)*(ft<.2?ft*ft/.36:(.04+.4*(ft-.2))/.36)}else return null;return{x:at,dir:A}};p.mover&&p.mover(E=>{let T=N(E);return T&&{x:T.x,y:nn,z:dn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let E=l("station").h,T=Zt(146,E,214.6,Math.PI),C={x:146,z:226.6,hx:26,hz:1.7};_i(n,s,T,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),m({x:146,z:214.6,hx:7.5,hz:2.5},E-1,E+3.2),v.take({x:146,z:213.5,hx:9,hz:4.5}),xi(n,(F,k)=>T(F,4.1+k,2.7),.55,16,t.lamp,0,1.5),n.line(T(0,4.1,2.7),T(0,4.5,2.7),t.lamp).line(T(0,4.1,2.7),T(.28,4.1,2.7),t.lamp);let A=Zt(C.x,nn-1,C.z,0);xe(n,A,0,0,0,52,1.35,3.4,t.road),n.line(A(-26,1.37,-1.2),A(26,1.37,-1.2),t.lamp,0,1.4),m(C,nn-1.5,nn+.35);for(let F of[-20,-7,7,20])fe(n,A,F,1.35,1.1,.1,.1,3,5,t.ink),m({x:146+F,z:C.z+1.1,r:.14},nn,nn+3.4,1);xe(n,A,0,4.35,.3,44,.2,3.4,t.ink);for(let F of[-13,0,13])yh(n,gi(A,F,1.35,1,Math.PI),t.ink),m({x:146+F,z:C.z+1,hx:.85,hz:.3},nn+.3,nn+.8)}{let E=l("school"),T=E.h,C=Zt(E.x-8,T,E.z,Math.PI/2);_i(n,s,C,{w:42,d:8,fl:3,kind:3,g:1},t,e),m({x:E.x-8,z:E.z,hx:21,hz:4,yaw:Math.PI/2},T-1,T+9.2),xe(n,C,0,9.2,0,5,3.4,5,t.ink),xi(n,(A,F)=>C(A,11+F,2.55),1.1,20,t.lamp,0,1.5),n.line(C(0,11,2.55),C(0,11.8,2.55),t.lamp,0,1.5).line(C(0,11,2.55),C(-.5,10.8,2.55),t.lamp,0,1.5);for(let A of[0,1]){let F=[];for(let k=0;k<40;k++){let X=k/40*6.2832,Z=Math.cos(X),j=Math.sin(X);F.push([E.x+6.5+Z*(5+A),T+.06,E.z+j*(5+A)+Math.sign(j)*12])}n.poly(F,t.road,!0)}for(let A of[1,-1]){let F=Zt(E.x+6.5,T,E.z+A*10,0);for(let k of[-1.6,1.6])n.line(F(k,0,0),F(k,2,0),t.ink,0,1.4).line(F(k,2,0),F(k,0,A),t.dim),m({x:E.x+6.5+k,z:E.z+A*10,r:.08},T,T+2,1);n.line(F(-1.6,2,0),F(1.6,2,0),t.ink,0,1.4)}v.take({x:E.x,z:E.z,hx:16,hz:28})}{let E=l("park"),T=Zt(E.x,E.h,E.z,.5),C=(A,F,k,X,Z,j)=>{let Q=T(A,0,F);m({x:Q[0],z:Q[2],hx:k,hz:X,yaw:.5+(j||0)},E.h-.5,E.h+Z)};md(n,gi(T,-4.5,0,-2,.2),3,.8,t.warm),C(-4.5,-2,1.2,1.2,2.4,.2),gd(n,gi(T,3.5,0,-5,0),t.ink,t.dim);for(let A of[1.3,5.7])for(let F of[-6,-4]){let k=T(A,0,F);m({x:k[0],z:k[2],r:.08},E.h,E.h+2,1)}xd(n,gi(T,4,0,2,0),t.lamp),C(4,1.7,.4,.4,2.1);{let A=T(4,0,3.5);p.solid({x:A[0],z:A[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:E.h-.5,y1:E.h+.3,slope:1.7})}xi(n,(A,F)=>T(-3+A,.12,4.5+F),2,18,t.dim);for(let[A,F,k]of[[-8,3,1.9],[0,8,3.1]])yh(n,gi(T,A,0,F,k),t.ink),C(A,F,.85,.3,.46,k);v.take({x:E.x,z:E.z,hx:9.5,hz:9.5})}let L=l("shrine"),b=(()=>{let E=[-119,56],T=[L.x+6,L.z+9],C=[];for(let A=0;A<=10;A++){let F=A/10;C.push([E[0]+(T[0]-E[0])*F,E[1]+(T[1]-E[1])*F])}return C})();{let[E,T]=[b[0],b[10]],C=Math.atan2(T[0]-E[0],T[1]-E[1]),A=Math.hypot(T[0]-E[0],T[1]-E[1]),F=Math.cos(C),k=Math.sin(C),X=(j,Q)=>{let at=E[0]+k*j+F*Q,ft=E[1]+F*j-k*Q;return[at,f(at,ft)+.06,ft]};for(let j=3;j<A;j+=1.1)(Math.round(j/1.1)%2?s:n).line(X(j,-1.6),X(j,1.6),t.road,0,.9);for(let j of[-1.6,1.6])for(let Q=3;Q<A;Q+=2.5)n.line(X(Q,j),X(Math.min(A,Q+2.5),j),t.road);for(let j=0;j<5;j++){let Q=X(5+j*(A-7)/4,0),at=Zt(Q[0],Q[1]-.2,Q[2],C);Sl(n,at,1.25,t.warm,1);for(let ft of[-2.12,2.12]){let pt=at(ft,0,0);m({x:pt[0],z:pt[2],r:.22},pt[1]-1,pt[1]+4,1)}}v.take({x:(E[0]+T[0])/2,z:(E[1]+T[1])/2,hx:3.4,hz:A/2,yaw:C});let Z=Zt(L.x-2,L.h,L.z-4,C+Math.PI);xe(n,Z,0,0,0,7,.35,5.4,t.ink),m({x:L.x-2,z:L.z-4,hx:3.5,hz:2.7,yaw:C+Math.PI},L.h-1,L.h+.35),_i(n,s,gi(Z,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let j=Z(0,0,-.6);m({x:j[0],z:j[2],hx:2.5,hz:1.5,yaw:C+Math.PI},L.h,L.h+3.5)}v.take({x:L.x,z:L.z,hx:9,hz:9})}{let E=l("cape"),T=249,C=270,A=f(T,C),F=Zt(T,A-.3,C,0);fe(n,F,0,0,0,2.4,1.5,13,12,t.ink);for(let k=1;k<5;k++)xi(n,(X,Z)=>F(X,k*2.6,Z),2.4-.9*k/5,12,t.dim);fe(n,F,0,13,0,2.2,2.2,.3,12,t.ink),fe(n,F,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),fe(n,F,0,15.5,0,1.5,.05,1.3,8,t.ink),m({x:T,z:C,r:2.4},A-2,A+17),v.take({x:T,z:C,hx:5,hz:5})}let P=l("fair"),I={x:P.x,y:P.h+17,z:P.z,r:14.5};{let E=Zt(P.x,P.h,P.z,0);for(let T of[-2.4,2.4])for(let C of[1,-1])n.line(E(C*6,0,T),E(0,17,T),t.ink,0,1.6),m({x:P.x+C*6,z:P.z+T,r:.3},P.h-1,P.h+3,1);n.line(E(0,17,-2.4),E(0,17,2.4),t.lamp,0,2),xe(n,E,0,0,0,5,.35,4,t.road),m({x:P.x,z:P.z,hx:2.5,hz:2},P.h-1,P.h+.35),v.take({x:P.x,z:P.z,hx:15,hz:12})}{let E={x:-92,z:239.5,hx:42,hz:10.5},T=Zt(E.x,0,243,0);xe(n,T,0,-2.5,-3.5,84,4.2,21,t.road),m(E,-3,1.7);for(let A=-36;A<=36;A+=12)fe(n,T,A,1.7,6.2,.22,.3,.5,6,t.ink),m({x:E.x+A,z:249.2,r:.3},1.6,2.2,1);for(let[A,F]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])wl(n,Zt(E.x+A,0,254.4+F,Math.PI/2),F,t,7);let C=Zt(-134,0,262,0);xe(n,C,0,-2.5,0,4.4,4.2,38,t.ink),m({x:-134,z:262,hx:2.2,hz:19},-3,1.7),fe(n,C,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),m({x:-134,z:278.5,r:.7},1,5.1),v.take({x:-92,z:240,hx:46,hz:12})}let U=312;{let T=U-229,C=Zt(60,0,229+T/2,0);xe(n,C,0,1.1,0,6.4,.3,T,t.road),m({x:60,z:229+T/2,hx:3.2,hz:T/2},.9,1.4);for(let F=231;F<U;F+=2)s.line([56.8,1.42,F],[63.2,1.42,F],t.dim);for(let F=237;F<U;F+=8)for(let k of[57.2,62.8])fe(n,Zt(k,-3,F,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let A=(F,k,X)=>{n.line([F,2.3,k],[F,2.3,X],t.ink).line([F,1.85,k],[F,1.85,X],t.dim);for(let Z=k;Z<=X;Z+=4)n.line([F,1.4,Z],[F,2.3,Z],t.ink);m({x:F,z:(k+X)/2,hx:.06,hz:(X-k)/2},1.3,2.3,1)};A(56.9,256,U),A(63.1,256,276),A(63.1,282,U),n.line([56.9,2.3,U],[63.1,2.3,U],t.ink).line([56.9,1.85,U],[63.1,1.85,U],t.dim),m({x:60,z:U,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([F,k],X)=>{let Z=1.15+X%2*.25,j=X===3?2.1:1.15;fe(n,Zt(F,-1.6,k,0),0,0,0,j*1.05,j,1.6+Z,8,t.ink),m({x:F,z:k,r:j},-2,Z)})}let G=[];{let E=L.h,T=L.x+2,C=L.z+3;G.push({x:T,y:E,z:C,from:[...o.way([0,42],b[0]),...b.map(([A,F])=>[A,f(A,F),F])]})}{let E=o.by("mise"),T=E.near(166,161).s,C=w(E,T,15),A=C.yaw-Math.PI/2,F=C.y,k=Zt(C.x,F,C.z,A);for(let Q of[-3.4,3.4]){xe(n,k,Q,-1.5,1.5,.4,4.2,10,t.ink);let at=k(Q,0,1.5);m({x:at[0],z:at[2],hx:.2,hz:5,yaw:A},F-1.5,F+2.7)}{xe(n,k,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let Q=k(0,0,-3.6);m({x:Q[0],z:Q[2],hx:3.6,hz:.2,yaw:A},F-1.5,F+2.7)}let X=k(0,0,-1.2),Z=k(0,0,11),j=k(0,0,14.5);G.push({x:X[0],y:f(X[0],X[2]),z:X[2],from:[...o.way([100,172],[j[0],j[2]]),[j[0],f(j[0],j[2]),j[2]],[Z[0],f(Z[0],Z[2]),Z[2]],k(0,0,5)]});for(let Q=0;Q<3;Q++)for(let at=0;at<6;at++){let ft=k(-2.65+at*1.06+Q%2*.1,0,4.4);p.box(ft[0],f(ft[0],ft[2])+Q*.92,ft[2],.46,.45,.46,A,{col:t.warm})}v.take({x:C.x,z:C.z,hx:5,hz:8,yaw:A})}G.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});let O=(E,T,C,A)=>{let F=A===3?12+e()*4:A===2?11:7+e()*2.4,k=A===3?10:A===2?8:6.6+e()*1.6,X=T+F/2,Z=w(E.P,X,C*(E.w+1.9+k/2+e()*(A===1?.2:1.6))),j=Z.yaw-C*Math.PI/2,Q={x:Z.x,z:Z.z,hx:F/2,hz:k/2,yaw:j};if(X+F/2>E.P.L+2||Z.z>Al(Z.x)-26||Z.z>214&&Z.z<230)return 0;let at=v.pts(Q,.4);if(at.some(([yt,kt])=>o.near(yt,kt).d<1.3)||o.pad(Z.x,Z.z)<1||!v.free(Q,1))return 0;let ft=at.map(([yt,kt])=>f(yt,kt)),pt=Math.min(...ft)-.3,rt=Math.max(...ft)-pt;if(rt>4)return 0;let ct=A===3?4+(e()*4|0):A===2?3+(e()*2|0):e()<.15?1:2,_t=_i(n,s,Zt(Z.x,pt,Z.z,j),{w:F,d:k,fl:ct,kind:A,lift:rt,g:g(Z.x,Z.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:g(Z.x,Z.z)},t,e);return m({x:Z.x,z:Z.z,hx:F/2,hz:k/2,yaw:j},pt-1,pt+_t+(A<2?.8:.6)),v.take(Q),F};for(let E of o.roads){if(E.rail)continue;let T=E.id==="mise"?.85:E.id==="ekimae"||E.id==="main"?.3:.08,C=E.id==="eki"||E.id==="ekimae"?.4:0;for(let A of[1,-1]){let F=5;for(;F<E.P.L-6;){let k=e(),X=k<T?1:k<T+C?3:k<T+C+.12?2:0,Z=O(E,F,A,X);F+=Z?Z+1.4+e()*3.2:2.5}}}let V=(E,T,C)=>!v.at(E,T,C)&&o.near(E,T).d>.35&&o.pad(E,T)>0;for(let E of o.roads)if(!E.rail)for(let T=9;T<E.P.L-4;T+=25){let C=E.id==="main"||Math.round(T/25)%2?1:-1,A=w(E.P,T,C*(E.w+.8));if(!V(A.x,A.z,.3)||A.y<1)continue;let F=Zt(A.x,A.y,A.z,C>0?A.yaw:A.yaw+Math.PI);bl(n,s,F,t,e()<.35?0:g(A.x,A.z),k=>[k[0],f(k[0],k[2])+.06,k[2]]),m({x:A.x,z:A.z,r:.1},A.y-1,A.y+5,1)}for(let E of["main","eki","umi","ue","kita"]){let T=o.roads.find(A=>A.id===E),C=null;for(let A=14;A<T.P.L-6;A+=28){let F=w(T.P,A,-(T.w+1));if(!V(F.x,F.z,.3)||F.y<1.2){C=null;continue}let k=Zt(F.x,F.y,F.z,F.yaw);fe(n,k,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),n.line(k(-.9,7.4,0),k(.9,7.4,0),t.ink).line(k(-.7,6.8,0),k(.7,6.8,0),t.ink),m({x:F.x,z:F.z,r:.16},F.y-1,F.y+8,1);let X=[-.8,0,.8].map(Z=>k(Z,7.45,0));C&&X.forEach((Z,j)=>as(n,C[j],Z,.8,6,t.dim,0,.8)),C=X}}let W=0;for(let E=0;E<260&&W<16;E++){let T=o.roads[e()*(o.roads.length-1)|0],C=e()<.5?1:-1,A=w(T.P,e()*T.P.L,C*(T.w+1.25)),F={x:A.x,z:A.z,hx:.95,hz:2.2,yaw:A.yaw};T.rail||A.z>214||v.pts(F,.2).some(([k,X])=>o.near(k,X).d<.15)||!v.free(F,.5)||Math.abs(f(A.x+Math.sin(A.yaw)*2,A.z+Math.cos(A.yaw)*2)-f(A.x-Math.sin(A.yaw)*2,A.z-Math.cos(A.yaw)*2))>.5||(fd(n,s,Zt(A.x,A.y,A.z,A.yaw),[t.ink,t.warm,t.sea][W%3],t),m(F,A.y-.5,A.y+1.45),v.take(F),W++)}let q=0;for(let E=0;E<200&&q<9;E++){let T=o.roads[e()*(o.roads.length-1)|0],C=e()<.5?1:-1,A=w(T.P,e()*T.P.L,C*(T.w+.9)),F={x:A.x,z:A.z,hx:.5,hz:.35,yaw:A.yaw-C*Math.PI/2};T.rail||A.z>214||v.pts(F,.1).some(([k,X])=>o.near(k,X).d<.3)||!v.free(F,.4)||(dd(n,s,Zt(A.x,A.y,A.z,F.yaw),t),m(F,A.y-.5,A.y+1.85),v.take(F),q++)}{let E=null;for(let[T,C]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let A=f(T,C),F=pd(n,Zt(T,A-.3,C,Math.atan2(1,.2)),27,t.ink);m({x:T,z:C,r:2.6},A-2,A+24),v.take({x:T,z:C,hx:3.5,hz:3.5}),E&&F.forEach((k,X)=>as(n,E[X],k,5,10,t.dim,5,.8)),E=F}}for(let E=0,T=0;E<1500&&T<330;E++){let C=-190+e()*480,A=-92+e()*320,F=o.near(C,A).d,k=f(C,A),X=Math.max(-154-C,C-256,-40-A)>0;if(F<3||k<1.6||v.at(C,A,1.6)||o.pad(C,A)<1.5||A>212&&A<232||!X&&e()<.35)continue;let Z=4+e()*3.4;ud(n,Zt(C,k-.15,A,e()*6),Z,t.leaf),m({x:C,z:A,r:.24},k-1,k+Z*.9,1),v.take({x:C,z:A,hx:.5,hz:.5}),T++}{let E=(T,C)=>{let A=Math.hypot(C[0]-T[0],C[1]-T[1]),F=Math.round(A/6),k=Math.atan2(C[0]-T[0],C[1]-T[1]),X=null;for(let Z=0;Z<=F;Z++){let j=T[0]+(C[0]-T[0])*Z/F,Q=T[1]+(C[1]-T[1])*Z/F,at=f(j,Q);if(at<.6||Math.abs(Q-dn)<5){X=null;continue}if(n.line([j,at,Q],[j,at+1.15,Q],t.ink,0,1.3),X){for(let ft of[.5,1])n.line([X[0],X[1]+ft,X[2]],[j,at+ft,Q],t.ink);m({x:(X[0]+j)/2,z:(X[2]+Q)/2,hx:.08,hz:A/F/2+.05,yaw:k},Math.min(X[1],at)-1,Math.max(X[1],at)+1.15,1)}X=[j,at,Q]}};E([Sn[0],236],[Sn[0],Sn[1]]),E([Sn[0],Sn[1]],[Sn[2],Sn[1]]),E([Sn[2],Sn[1]],[Sn[2],286])}for(let[E,T]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let C=w(c,E,T);p.box(C.x,C.y,C.z,.2,.36,.2,C.yaw,{cone:1,col:t.warm,kick:.9})}for(let[E,T,C]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])p.ball(E,f(E,T),T,C,{col:t.lamp,bounce:.62,kick:1.1});for(let[E,T,C]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let A=0;A<C;A++){let F=E+A%3*1,k=T+A%3*.1,X=p.floor(F,k,9e3,0);p.box(F,X+(A/3|0)*.72,k,.38,.35,.38,.1*(A%3),{col:t.ink})}if(r){let E=(T,C)=>[60+T,40+C,520];n.ring(E,32,48,t.warm,5,2.4),n.ring(E,26,48,t.lamp,5,1.4);for(let T=0;T<24;T++){let C=T/24*6.283,A=T%2?43:51;n.line(E(Math.cos(C)*37,Math.sin(C)*37),E(Math.cos(C)*A,Math.sin(C)*A),t.lamp,5,1.6)}}else{for(let C=0;C<300;C++){let A=e()*6.283,F=.1+e()*1.3,k=420,X=Math.sin(A)*Math.cos(F)*k+50,Z=Math.sin(F)*k,j=Math.cos(A)*Math.cos(F)*k+100,Q=.5+e()*1.1;n.line([X-Q,Z,j],[X+Q,Z,j],t.road,5,1).line([X,Z-Q,j],[X,Z+Q,j],t.road,5,1)}let E=(C,A)=>[-90+C,150+A,480],T=[];for(let C=0;C<=20;C++){let A=-1.57+C/20*Math.PI;T.push(E(Math.cos(A)*20,Math.sin(A)*20))}for(let C=20;C>=0;C--){let A=-1.57+C/20*Math.PI;T.push(E(Math.cos(A)*11,Math.sin(A)*20))}n.poly(T,t.lamp,!0,5,1.6)}let D=w(c,c.near(100,172).s,0),Y=i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:f(0,3),z:3,yaw:0};return{mode:"run",P:p,pal:t,W:c,frame:n,fine:s,land:h,net:o,lights:i?[]:G,props:p.props,start:Y,gate:i?{x:D.x,y:D.y,z:D.z,yaw:D.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:i?"home":"real",center:[46,6,104],span:165,bound:E=>{E.x=Math.max(Sn[0]+.4,Math.min(Sn[2]-.4,E.x)),E.z=Math.max(Sn[1]+.4,Math.min(U-.4,E.z))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([E,T,C,A,F])=>({name:E,x:T,z:C,at:[A,F],r:E==="\u685F\u6A4B"?26:E==="\u6E2F"?32:20,h:E==="\u89B3\u89A7\u8ECA"?34:E==="\u706F\u53F0"?20:E==="\u9244\u5854"?28:12})),draw(E,T,C,A){let F=(rt,ct,_t,yt)=>E.line(rt,ct,_t,yt),k=N(T),X=1e9;if(k){for(let rt of[-8.7,8.7]){let ct=k.x+rt;ct>-190&&ct<290&&Tl(F,Zt(ct,nn,dn,0),t.ink,t.lamp)}X=k.x}for(let[rt,ct]of x){let _t=k?(X-rt)*k.dir:99,yt=_t>-75&&_t<22,kt=yt?.02:1.25;for(let Dt of[1,-1]){let se=rt+Dt*(ct+.7),$t=dn-Dt*3.6,ce=f(se,$t)+.9;if(F([se,ce,$t],[se-Dt*Math.cos(kt)*(ct*2+.4),ce+Math.sin(kt)*(ct*2+.4),$t],t.warm,1.8),yt)for(let K of[0,1])Math.floor(T*2.4)%2===K&&A.ring((ae,Yt)=>[se+(K?.4:-.4)+ae,ce+1.1+Yt,$t-Dt*.15],.16,8,t.warm,2.4)}}let{x:Z,y:j,z:Q,r:at}=I,ft=T*.06,pt=12;for(let rt of[-1.4,1.4])A.ring((ct,_t)=>[Z+ct,j+_t,Q+rt],at,36,t.lamp,1.4),A.ring((ct,_t)=>[Z+ct,j+_t,Q+rt],at*.62,24,t.ink,.9);for(let rt=0;rt<pt;rt++){let ct=ft+rt/pt*6.2832,_t=Math.cos(ct),yt=Math.sin(ct),kt=$t=>[Z+_t*at,j+yt*at,Q+$t];F(kt(-1.4),kt(1.4),t.lamp,1.2);for(let $t of[-1.4,1.4])F([Z,j,Q+$t],kt($t),t.ink,.9);let Dt=Z+_t*at,se=j+yt*at-.4;for(let $t of[-.8,.8])E.poly([[Dt-.8,se,Q+$t],[Dt+.8,se,Q+$t],[Dt+1,se-1.7,Q+$t],[Dt-1,se-1.7,Q+$t]],rt%2?t.warm:t.road,1,1);for(let[$t,ce]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])F([Dt+$t,se+ce,Q-.8],[Dt+$t,se+ce,Q+.8],rt%2?t.warm:t.road,1)}if(!r){let rt=T*.5,ct=249,_t=270,yt=f(249,270)+14.2;for(let kt of[0,Math.PI])for(let Dt of[-.05,0,.05])F([ct,yt,_t],[ct+Math.sin(rt+kt+Dt)*90,yt+1+Dt*40,_t+Math.cos(rt+kt+Dt)*90],A.mix(t.bg,t.lamp,.4),1)}},route:(E,T)=>{let C=[],A=Math.sign(T-E)||1;for(let F=E+4*A;(T-F)*A>0;F+=5*A){let k=c.at(F);C.push([k[0],k[2],k[1]])}return C}}}var wt=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f7f63",dim:"#a3cfb3",road:"#c07f2c",lamp:"#f26a12",warm:"#d9482f",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",hero:"#23324a"}).map(([i,t])=>[i,Hs(t)]));Object.assign(wt,{fog:.0034,day:1});var Wr=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),Sh=224,vd=(i,t)=>{let e=Math.max(0,Math.min(1,(i+300)/158)),n=-8+Math.sin(e*3)*6,s=Math.max(0,i+142);return Math.hypot(s,Math.abs(t-n))},Md=(i,t)=>{let e=Math.hypot(i,t);return fn(1-(e-182)/56)*(6.5+Wr(i,t,0,8,24,56)+Wr(i,t,-104,-72,17,46)+Wr(i,t,70,-122,11,48)+Wr(i,t,142,62,8,36)+Wr(i,t,-120,84,8,34)+Math.sin(i*.045)*Math.cos(t*.05+1)*2+Math.sin(i*.02+t*.027)*1.8)-2.6},Ue=9,r_=[["loop",2.7,[[0,186],[44,158],[98,124],[136,62],[130,-8],[100,-62],[56,-112],[0,-140],[-62,-126],[-104,-88],[-98,-34],[-118,34],[-94,92],[-40,100],[-14,66],[0,26]]],["hama",2.4,[[0,186],[-62,184],[-128,152],[-172,96],[-186,52],[-186,28]]],["kita",2.4,[[-186,-44],[-184,-72],[-160,-118],[-110,-164],[-40,-190],[40,-192],[110,-168],[158,-118]]],["higashi",2.4,[[158,-118],[186,-58],[194,8],[180,74],[136,132],[76,170],[0,186]]],["yama",2.2,[[0,26],[22,2],[6,-24],[-20,-52],[-8,-96],[0,-140]]],["tani",2.2,[[136,62],[92,44],[56,36],[22,2]]],["mori",2.2,[[56,-112],[84,-146],[110,-168]]],["nishi",2.2,[[-118,34],[-152,34],[-186,40]]],["oka",2.2,[[-104,-88],[-146,-84],[-184,-72]]],["mise",2.2,[[-94,92],[-112,124],[-128,152]]],["toge",2.2,[[-98,-34],[-56,-36],[-20,-52]]],["hana",2.2,[[130,-8],[160,2],[194,8]]]];function Sd(){let i=[{id:"top",x:-14,z:14,r:9},{id:"camp",x:-56,z:142,r:13},{id:"big",x:36,z:-158,r:11},{id:"farm",x:72,z:84,hx:15,hz:12},{id:"red",x:-78,z:-62,r:8},{id:"blue",x:166,z:38,r:8},{id:"hs",x:-186,z:31,r:3.5,h:Ue},{id:"hn",x:-186,z:-47,r:3.5,h:Ue}],t=(b,P)=>{let I=0;for(let[O,V]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])I+=Md(b+O,P+V)/5;let U=Math.max(1.6,I),G=fn(1-(Math.min(Math.hypot(b+186,P-34),Math.hypot(b+186,P+50))-4)/40);return U+(Ue-U)*G},e=vl(r_.map(([b,P,I])=>({id:b,w:P,pts:I})),t,i),n=e.by("loop"),s=n.L,r=Ws(5),a=new $e,o=new $e,c=b=>i.find(P=>P.id===b),l=Zs(),u=qs(-268,-268,268,268,4,(b,P)=>{let I=Math.max(-2.6,e.ground(b,P,Md(b,P),1.6,17)),U=vd(b,P),G=fn((U-13)/12);return b>-132?I:-3+(I+3)*G}),d=u.at,h=Ys({g:5.2,drag:.01,at:d}),f=(b,P,I)=>{let U=Ml(b,P,I);return U.y=d(U.x,U.z),U},p=(b,P,I,U)=>h.solid(Object.assign({yaw:0,y0:P,y1:I},b,U?{thin:1}:{})),v=(b,P,I,U)=>Zt(b,d(b,P)+(U||0),P,I||0),m=(b,P)=>{let I=Math.hypot(b+104,P+72),U=Math.hypot(b-46,P+128),G=Math.hypot(b-152,P-40),O=Math.min(I,U,G);return O>78?null:O===I?wt.red:O===U?wt.green:wt.blue},g=(b,P,I)=>b.map((U,G)=>U+(P[G]-U)*I);$s(a,u,(b,P)=>d(b,P)>-2.55||Math.hypot(b,P)<240);{let b=(P,I,U)=>{if(U<-.3||e.near(P,I).d<.4)return null;let G=m(P,I);return G?g(wt.dim,G,.34):wt.dim};Hr(a,u,[-240,-240,240,240],6,6,b,{only:"x",max:3,up:.05}),Hr(a,u,[-240,-240,240,240],24,6,b,{only:"z",max:3,up:.05})}for(let P=-16;P<16;P++)for(let I=-16;I<16;I++){let U=P*28,G=I*28;d(U,G)>.5&&d(U+28,G)>.5&&d(U,G+28)>.5||a.line([U,0,G],[U+28,0,G],wt.sea,7,.8).line([U,0,G],[U,0,G+28],wt.sea,7,.6)}let _=(b,P,I)=>e.around(b,P).every(U=>U.r===I||U.d>U.r.w-.1);for(let b of e.roads){let P=b.P.L,I=b.id==="loop";for(let U of[1,-1])for(let G=0;G<P-.1;G+=4){let O=f(b.P,G,b.w*U),V=f(b.P,Math.min(P,G+4),b.w*U);_((O.x+V.x)/2,(O.z+V.z)/2,b)&&a.line([O.x,O.y+.08,O.z],[V.x,V.y+.08,V.z],wt.road,0,I?1.6:1.2)}for(let U=2;U<P-3;U+=I?8:12){let G=f(b.P,U,0),O=f(b.P,U+2.4,0);_(G.x,G.z,b)&&a.line([G.x,G.y+.08,G.z],[O.x,O.y+.08,O.z],wt.road,0,1)}}{let G=Zt(-186,0,-8,0),O=2.6;xe(a,G,0,Ue-.4,0,O*2,.4,81,wt.road),p({x:-186,z:-8,hx:O,hz:78/2+1.5},Ue-.5,Ue);for(let V=-78/2;V<78/2;V+=2)o.line(G(-O,Ue+.02,V),G(O,Ue+.02,V),wt.road,0,.7);for(let V of[1,-1]){p({x:-186+V*(O+.05),z:-8,hx:.08,hz:78/2+1},Ue-.5,Ue+1.1,1),a.line(G(V*O,Ue+1.1,-78/2-1),G(V*O,Ue+1.1,78/2+1),wt.lamp,0,1.3);let W=[-78/2+13,78/2-13];for(let Y of W)xe(a,G,V*(O+.45),-4,Y,.7,Ue+15,.9,wt.lamp,0,1.3),p({x:-186+V*(O+.45),z:-8+Y,hx:.35,hz:.45},-5,Ue+11,1);let q=Y=>G(V*(O+.1),Ue+10.6,Y),D=Y=>G(V*(O+.1),Ue+.6,Y);as(a,q(W[0]),q(W[1]),8.6,16,wt.lamp,0,1.6),as(a,D(-78/2-4),q(W[0]),.6,4,wt.lamp,0,1.6),as(a,q(W[1]),D(78/2+4),.6,4,wt.lamp,0,1.6);for(let Y=1;Y<16;Y++){let E=Y/16,T=W[0]+(W[1]-W[0])*E,C=Ue+10.6-8.6*4*E*(1-E);a.line(G(V*(O+.1),C,T),G(V*O,Ue,T),wt.ink,0,.8)}}for(let V of[-78/2+13,78/2-13])for(let W of[Ue+5.2,Ue+10.4])xe(a,G,0,W,V,O*2+1.4,.4,.5,wt.lamp)}let S=[],w=(b,P)=>{let I=f(b,P,0);S.push({x:I.x,y:I.y+1.5,z:I.z,yaw:I.yaw,r:2.5})};for(let[b,P]of[["loop",118],["loop",330],["loop",520],["loop",742],["higashi",150],["kita",200],["hama",100]]){let I=e.by(b),U=f(I,P,0),G=Zt(U.x,0,U.z,U.yaw),O=G(0,0,-3.6),V=G(0,0,3.6),W=d(O[0],O[2])+.03,q=d(V[0],V[2])+.03,D=Math.max(W,q,U.y)+1.45,Y=2.1;for(let[E,T]of[[-1,W],[1,q]]){let C=[[-Y,T,E*3.6],[Y,T,E*3.6],[Y,D,0],[-Y,D,0]].map(k=>G(...k)),A=[[-Y,T-1,0],[Y,T-1,0],[-Y,T-1,E*3.6],[Y,T-1,E*3.6]].map(k=>G(...k));a.fc=wt.lamp,a.quad(C[0],C[1],C[2],C[3]).quad(C[0],C[3],A[0],A[2]).quad(C[1],C[2],A[1],A[3]),a.fc=null,a.poly(C,wt.lamp,!0,0,1.6);let F=G(0,0,E*1.8);h.solid({x:F[0],z:F[2],hx:Y,hz:1.8,yaw:U.yaw+(E>0?Math.PI:0),y0:T-1.5,y1:T,slope:D-T});for(let k=1;k<3;k++){let X=j=>T+(D-T)*(1-j/3.6)+.05,Z=k*1.2;a.poly([G(-1.1,X(Z+.7),E*(Z+.7)),G(0,X(Z),E*Z),G(1.1,X(Z+.7),E*(Z+.7))],wt.lamp,!1,0,1.6)}}w(I,P-24),l.take({x:U.x,z:U.z,hx:2.5,hz:4,yaw:U.yaw})}for(let[b,P]of[["loop",215],["loop",640],["loop",900],["higashi",260],["kita",330],["yama",60]])w(e.by(b),P);let R=[[-14,14,1.35],[-46,128,1],[114,100,1],[-140,6,1],[100,-124,1],[34,52,.9],[166,-96,1],[-150,116,.9]].map(([b,P,I])=>{let U=d(b,P),G=15*I,O=Zt(b,U-.3,P,0);fe(a,O,0,0,0,1.6*I,.8*I,G,8,wt.ink),fe(a,O,0,G,0,1*I,.1,1.5*I,8,wt.ink),a.poly([O(-.5,.3,1.6*I),O(-.5,2.4,1.5*I),O(.5,2.4,1.5*I),O(.5,.3,1.6*I)],wt.lamp),p({x:b,z:P,r:1.65*I},U-2,U+G+1),l.take({x:b,z:P,hx:2.5*I,hz:2.5*I});let V=new $e;for(let W=0;W<4;W++){let q=W*Math.PI/2,D=Math.cos(q),Y=Math.sin(q),E=(T,C)=>[(T*D-C*Y)*I,(T*Y+C*D)*I,0];V.line(E(0,0),E(0,8),wt.lamp,0,1.4).poly([E(0,1.5),E(1.7,1.5),E(1.7,8),E(0,8)],wt.lamp);for(let T=1;T<6;T++)V.line(E(0,1.5+T*1.08),E(1.7,1.5+T*1.08),wt.lamp,0,.7)}return{frame:V,x:b,y:U+G-.4,z:P+1.6*I,yaw:0,v:.35+.05*I*(b%5)}});{let b=c("big"),P=Zt(b.x,b.h,b.z,0);fe(a,P,0,-.5,0,2,1.1,9,9,wt.rock);for(let I=0;I<6;I++){let U=I/6*6.283;a.line(P(Math.cos(U)*1.8,.2,Math.sin(U)*1.8),P(Math.cos(U)*4,0,Math.sin(U)*4),wt.rock,0,1.5)}for(let[I,U,G,O]of[[7,4,9,4],[11,9,7.6,4.4],[15.4,7.6,3,4],[19.4,3,.1,1.6]])fe(a,P,0,I,0,U,G,O,12,wt.green,{nobase:I>7});p({x:b.x,z:b.z,r:1.9},b.h-1,b.h+9),l.take({x:b.x,z:b.z,hx:9,hz:9})}{let b=c("camp");for(let[P,I,U]of[[-6,4,2.2],[6,5,3.9],[0,-8,.1]]){let G=Zt(b.x+P,b.h,b.z+I,U),O=[[-1.8,0,2],[1.8,0,2],[0,2.1,2],[-1.8,0,-2],[1.8,0,-2],[0,2.1,-2]].map(V=>G(...V));a.fc=wt.lamp,a.quad(O[0],O[2],O[5],O[3]).quad(O[1],O[4],O[5],O[2]).tri(O[3],O[5],O[4]).tri(O[0],O[1],O[2]),a.fc=null,a.poly([O[0],O[1],O[2]],wt.lamp,!0).poly([O[3],O[4],O[5]],wt.lamp,!0).line(O[0],O[3],wt.lamp).line(O[1],O[4],wt.lamp).line(O[2],O[5],wt.lamp,0,1.4).line(O[2],G(0,0,2),wt.lamp),p({x:b.x+P,z:b.z+I,hx:1.3,hz:2,yaw:U},b.h-1,b.h+1.8)}for(let P=0;P<8;P++){let I=P/8*6.283;xe(a,Zt(b.x+Math.cos(I)*1.1,b.h,b.z+Math.sin(I)*1.1,I),0,-.1,0,.35,.35,.35,wt.rock)}p({x:b.x,z:b.z,r:1.2},b.h-1,b.h+.25);for(let P=0;P<5;P++){let I=P/5*6.283;a.line([b.x+Math.cos(I)*.7,b.h,b.z+Math.sin(I)*.7],[b.x,b.h+1.3,b.z],wt.lamp,0,1.6)}l.take({x:b.x,z:b.z,hx:12,hz:12})}{let b=c("farm"),P=Zt(b.x,b.h,b.z,0),I=_i(a,o,gi(P,-9,0,0,Math.PI/2),{w:9,d:7,fl:1,kind:0,g:0,rise:1.8},Object.assign({},wt,{ink:wt.red}),r);p({x:b.x-9,z:b.z,hx:4.5,hz:3.5,yaw:Math.PI/2},b.h-1,b.h+I+1);for(let U=0;U<9;U++){let G=-2+U*1.8;a.poly([P(G,.08,-10),P(G,.08,10)],wt.ink);for(let O=-9;O<=9;O+=2){let V=.5+r()*.3;o.line(P(G,0,O),P(G-.25,V,O+.1),wt.green).line(P(G,0,O),P(G+.25,V,O-.1),wt.green)}}l.take({x:b.x,z:b.z,hx:16,hz:13})}for(let[b,P,I,U]of[[20,214,1.4,1],[214,40,.2,1.1],[-60,-212,1.7,1.2]]){let G=Math.max(-.5,d(b,P)),O=Zt(b,G-1,P,I),V=[];for(let W=0;W<=10;W++){let q=W/10*Math.PI,D=6*U,Y=2.1*U*(1+.25*Math.sin(W*2.7));V.push([[Math.cos(q)*(D-Y*.5),Math.sin(q)*(D-Y*.5)*1.15,-1.3*U],[Math.cos(q)*(D+Y*.5),Math.sin(q)*(D+Y*.5)*1.15,-1.3*U],[Math.cos(q)*(D+Y*.5),Math.sin(q)*(D+Y*.5)*1.15,1.3*U],[Math.cos(q)*(D-Y*.5),Math.sin(q)*(D-Y*.5)*1.15,1.3*U]].map(E=>O(...E)))}a.fc=wt.rock;for(let W=0;W<10;W++)for(let q=0;q<4;q++){let D=(q+1)%4;a.quad(V[W][q],V[W][D],V[W+1][D],V[W+1][q]),a.line(V[W][q],V[W+1][q],wt.rock)}a.fc=null;for(let W of V)a.poly(W,wt.rock,!0);for(let W of[1,-1]){let q=O(W*6*U,0,0);p({x:q[0],z:q[2],hx:1.4*U,hz:1.3*U,yaw:I},G-4,G+5*U,1)}}for(let b=0;b<9;b++){let P=-40+b*9.5+r()*3,I=197+r()*5-Math.abs(b-4)*1.3,U=d(P,I);if(U<.4||e.near(P,I).d<3)continue;let G=Zt(P,U,I,r()*6);fe(a,G,0,1.7,0,1.6,.05,.6,8,[wt.red,wt.blue,wt.lamp][b%3]),a.line(G(0,0,0),G(0,1.8,0),wt.ink,0,1.4),p({x:P,z:I,r:.08},U-1,U+1.7,1)}let M=[["blue",wt.blue],["big",wt.green],["red",wt.red]].map(([b,P],I)=>{let U=c(b),G=b==="big"?5:0,O=U.x,V=U.z+G,W=d(O,V),q=n.near(O,V),D=e.way([q.p[0],q.p[1]],[O,V]),Y=[...D];for(let T=0;T<8;T++){let C=T/8*6.283,A=O+Math.cos(C)*6.4,F=V+Math.sin(C)*6.4;if(e.near(A,F).d<1.4||Math.hypot(A-U.x,F-U.z)<3||l.at(A,F,0)&&b!=="big")continue;let k=d(A,F),X=2.4+T%2*.9;xe(a,Zt(A,k-.5,F,-C),0,0,0,.8,X,.6,wt.rock,I+1),p({x:A,z:F,hx:.4,hz:.3,yaw:-C},k-1,k+X-.5,1)}b!=="big"&&l.take({x:O,z:V,hx:8,hz:8});for(let T=0;T<D.length-1;T++)T>D.length-4&&a.line([D[T][0],d(D[T][0],D[T][2])+.12,D[T][2]],[D[T+1][0],d(D[T+1][0],D[T+1][2])+.12,D[T+1][2]],P,0,2);let E=D[D.length-1];return a.line([E[0],d(E[0],E[2])+.12,E[2]],[O+(E[0]-O)*.4,d(O+(E[0]-O)*.4,V+(E[2]-V)*.4)+.12,V+(E[2]-V)*.4],P,0,2),{x:O,y:W,z:V,s:q.s,col:P,from:Y}}),x=(b,P,I)=>{fe(a,b,0,0,0,.24,.14,P*.42,4,wt.rock,{nobase:1}),fe(a,b,0,P*.34,0,P*.16,P*.33,P*.2,7,I),fe(a,b,0,P*.54,0,P*.33,P*.27,P*.22,7,I,{nobase:1}),fe(a,b,0,P*.76,0,P*.27,.05,P*.2,7,I,{nobase:1})},y=(b,P,I,U)=>{let G=.5+r()*.4,O=r()*3;o.line([b,P,I],[b,P+G,I],wt.ink,0,.8);for(let V=0;V<3;V++){let W=Math.cos(O+V*1.05)*.2,q=Math.sin(O+V*1.05)*.2;o.line([b-W,P+G+.05,I-q],[b+W,P+G+.05,I+q],U,0,1.2)}};for(let b=0;b<1e3;b++){let P=r()*6.283,I=Math.sqrt(r())*208,U=Math.cos(P)*I,G=Math.sin(P)*I,O=e.near(U,G).d,V=d(U,G);if(O<3||V<1.2||l.at(U,G,2)||vd(U,G)<20&&U<-120)continue;let W=m(U,G),q=5+r()*5;if(W===wt.blue||!W&&r()<.7){for(let Y=0;Y<5;Y++){let E=U+r()*6-3,T=G+r()*6-3;e.near(E,T).d>.6&&y(E,d(E,T),T,W||[wt.lamp,wt.red,wt.blue][r()*3|0])}if(r()<.93)continue}let D=Zt(U,V-.15,G,r()*6);W===wt.red||W===wt.blue?x(D,q,W):_h(a,D,q*1.2,wt.green),p({x:U,z:G,r:.34},V-1,V+q,1),l.take({x:U,z:G,hx:.5,hz:.5})}for(let b of e.roads)for(let P=0;P<b.P.L*.9;P++){let I=f(b.P,r()*b.P.L,(b.w+.4+r()*5)*(r()<.5?1:-1));I.y<.8||e.near(I.x,I.z).d<.2||o.line([I.x,I.y,I.z],[I.x+r()*.3-.15,I.y+.25+r()*.35,I.z+r()*.3-.15],wt.ink,0,.8)}for(let b=0,P=0;b<300&&P<34;b++){let I=r()*6.283,U=60+r()*150,G=Math.cos(I)*U,O=Math.sin(I)*U,V=d(G,O),W=.7+r()*1.3;e.near(G,O).d<3+W||V<.8||l.at(G,O,W+1)||(fe(a,Zt(G,V-.6,O,r()*6),0,0,0,W,W*.55,.6+W*.8,6,wt.rock),p({x:G,z:O,r:W*.85},V-1,V+W*.8),l.take({x:G,z:O,hx:W,hz:W}),P++)}for(let[b,P,I,U]of[[76,64,30,15],[-60,78,90,20],[-40,62,-70,12],[150,74,-100,18],[-176,70,-20,16]]){let G=[];for(let W=0;W<12;W++){let q=W/12*6.283,D=U*(.8+r()*.35);G.push([b+Math.cos(q)*D,P+r()*1.5,I+Math.sin(q)*D])}let O=[b+2,P-U*1.1,I],V=G.map(W=>[b+(W[0]-b)*.62,P-U*.42-r()*2,I+(W[2]-I)*.62]);a.fc=wt.rock,G.forEach((W,q)=>{let D=G[(q+1)%12],Y=V[q],E=V[(q+1)%12];a.tri([b,P+1,I],W,D,5).quad(W,D,E,Y,5).tri(Y,E,O,5),a.line(W,D,wt.ink,5,1.3).line(Y,E,wt.rock,5).line(W,Y,wt.rock,5).line(Y,O,wt.rock,5)}),a.fc=null;for(let W=0;W<4;W++)_h(a,Zt(b+r()*U-U/2,P+.6,I+r()*U-U/2,0),6,wt.green)}for(let b=0;b<22;b++){let P=r()*6.283,I=150+r()*190,U=Math.cos(P)*I,G=Math.sin(P)*I,O=70+r()*50,V=16+r()*18,W=[Math.cos(P+1.57),Math.sin(P+1.57)],q=[];for(let D=0;D<=24;D++){let Y=D/24*Math.PI,E=.32+.2*Math.abs(Math.sin(Y*3.5+b));q.push([U+W[0]*Math.cos(Y)*V,O+Math.sin(Y)*V*E,G+W[1]*Math.cos(Y)*V])}a.poly(q,wt.cloud,!0,5,1.3)}for(let b=0;b<26;b++){let P=e.roads[b%3===0?0:1+b%(e.roads.length-1)],I=f(P.P,20+r()*(P.P.L-40),(r()<.5?-1:1)*(.8+r()*1.4));l.at(I.x,I.z,1)||Math.abs(I.z+8)<48&&I.x<-170||h.ball(I.x,I.y,I.z,.45+r()*.25,{col:[wt.red,wt.green,wt.blue][b%3],bounce:.75,kick:1.3,drag:.35,mass:.6})}{let b=c("farm");for(let P=0;P<7;P++)h.box(b.x-3+P%4*.98,b.h+(P>>2)*.86,b.z+9,.46,.42,.46,0,{col:wt.road})}let N=f(n,s-1,0),L=n.at(2);return{mode:"bike",P:h,pal:wt,W:n,frame:a,fine:o,land:u,net:e,lights:M,props:h.props,rings:S,mills:R,start:{x:0,y:d(0,184),z:184,yaw:L.yaw},gate:{x:N.x,y:N.y,z:N.z,yaw:N.yaw,r:3.4},water:0,sound:"tria",center:[0,8,0],span:200,bound:b=>{let P=Math.hypot(b.x,b.z);P>Sh&&(b.x*=Sh/P,b.z*=Sh/P)},places:[["\u7802\u6D5C",0,196,0,184],["\u30AD\u30E3\u30F3\u30D7\u5834",-56,142,-62,150],["\u98A8\u8ECA\u306E\u4E18",-14,14,0,26],["\u3064\u308A\u6A4B",-186,-8,-186,24],["\u7D05\u8449\u306E\u4E18",-78,-62,-82,-56],["\u5927\u304D\u306A\u6728",36,-158,46,-150],["\u7551",72,84,72,98],["\u82B1\u306E\u5CAC",166,38,162,34]].map(([b,P,I,U,G])=>({name:b,x:P,z:I,at:[U,G],y:b==="\u3064\u308A\u6A4B"?Ue:void 0,r:b==="\u3064\u308A\u6A4B"?40:22,h:b==="\u5927\u304D\u306A\u6728"?24:b==="\u3064\u308A\u6A4B"?22:b==="\u98A8\u8ECA\u306E\u4E18"?30:10})),draw(b,P,I,U){for(let[G,O,V,W,q]of[[40,118,40,wt.red,0],[-120,-150,46,wt.blue,2],[120,-30,52,wt.lamp,4]]){let D=V+Math.sin(P*.25+q)*4,Y=G+Math.sin(P*.07+q)*10,E=6,T=(C,A)=>[Y+Math.cos(C)*Math.sin(A)*E,D-Math.cos(A)*E*1.15,O+Math.sin(C)*Math.sin(A)*E];for(let C=0;C<12;C++){let A=C/12*6.2832,F=[];for(let k=0;k<=8;k++)F.push(T(A,.42+k/8*2.72));b.poly(F,W,0,1.2),C%3===0&&b.line(F[0],[Y+Math.cos(A)*.9,D-9.6,O+Math.sin(A)*.9],wt.ink,.9)}for(let C of[.42,1,1.57,2.2]){let A=Math.sin(C)*E;U.ring((F,k)=>[Y+F,D-Math.cos(C)*E*1.15,O+k],A,16,W,1)}for(let C of[-9.6,-10.8])b.poly([[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([A,F])=>[Y+A,D+C,O+F]),wt.road,1,1.2);for(let[C,A]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])b.line([Y+C,D-9.6,O+A],[Y+C,D-10.8,O+A],wt.road,1.2)}},route:(b,P)=>{let I=[],U=Math.sign(P-b)||1;for(let G=b+8*U;(P-G)*U>0;G+=8*U){let O=n.at(G);I.push([O[0],O[2],O[1]])}return I}}}var ee=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#6fcdf0",dim:"#2a7099",road:"#8fe6ff",lamp:"#ffe08a",warm:"#ff9f6b",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#4a90be",coral:"#ff9db0",leaf:"#2fae98",sea:"#8fe6ff",hero:"#eafcff"}).map(([i,t])=>[i,Hs(t)]));Object.assign(ee,{fog:.0125,day:0});var bh=132,a_=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(i,t),s=Math.abs(i*.96-t*.28-74+Math.sin(t*.06)*7)-5;return-44+40*fn((e-100)/52)+Math.sin(i*.055)*Math.cos(t*.05)*3.4+Math.sin(i*.027+t*.036)*4+Math.sin(n*5)*2.5*fn((e-60)/50)-21*fn(1-s/15)*fn((112-e)/26)};function bd(){let i=Ws(23),t=new $e,e=new $e,n=new $e,s=Zs(),r=(_,S)=>{let w=_+66,R=S+6;return Math.hypot(Math.max(0,Math.abs(w)-30),Math.max(0,Math.abs(R)-34))},a=-43,o=qs(-172,-172,172,172,4,(_,S)=>{let w=a_(_,S),R=fn(r(_,S)/18);return a+(w-a)*R}),c=o.at,l=Ys({g:-.25,drag:1.6,at:c}),u=(_,S,w,R)=>l.solid(Object.assign({yaw:0,y0:S,y1:w},_,R?{thin:1}:{}));$s(t,o),hd(t,o,2,(_,S,w,R)=>R%5===0?ee.rock:ee.dim,1.2);{for(let S=-15;S<15;S++)for(let w=-15;w<15;w++){let R=S*12,M=w*12,x=Math.sin(S*3.1+w*1.7)*4;Math.hypot(R,M)>176||t.line([R+x,0,M],[R+12,0,M+x],ee.road,7,.9).line([R+x,0,M],[R,0,M+12],ee.ink,7,.7)}for(let S=0;S<70;S++){let w=i()*6.283,R=i()*110,M=Math.cos(w)*R,x=Math.sin(w)*R,y=10+i()*16,N=4;for(let L=0;L<N;L++){let b=ee.road.map((P,I)=>ee.bg[I]+(P-ee.bg[I])*(.42-L*.1));t.line([M+L*y*.05,-L*y/N,x],[M+(L+1)*y*.05,-(L+1)*y/N,x],b,0,.8)}}}let d=(_,S,w,R,M)=>{let x=c(_,S)-(M.sink||1),y=ki(_,x,S,w,R,M.b),N=_i(t,e,y,Object.assign({g:1,kind:0,fl:2,pane:()=>i()<.55?"off":i()<.5?1:0},M),ee,i),L=Math.sin(Math.abs(R))*N*.5;u({x:_-Math.cos(w)*Math.sin(R)*N*.4,z:S+Math.sin(w)*Math.sin(R)*N*.4,hx:M.w/2+L*.5,hz:M.d/2,yaw:w},x-2,x+N*Math.cos(R)*.98),s.take({x:_,z:S,hx:M.w/2+1,hz:M.d/2+1,yaw:w})},h=-66;for(let _ of[1,-1]){let S=-40;for(;S<26;){let w=i()<.3,R=w?11:7+i()*2,M=w?9:7,x=h+_*(5+M/2+i());_>0&&S>-14&&S<2||d(x,S+R/2,-_*Math.PI/2,(i()-.5)*.24,{w:R,d:M,fl:w?4:2,kind:w?3:i()<.4?1:0,b:(i()-.5)*.12,sink:.6+i()*1.2}),S+=R+1.6+i()*2}}for(let _ of[1,-1])for(let S=-40;S<30;S+=3)t.line([h+_*3,a+.08,S],[h+_*3,a+.08,S+3],ee.road,0,1.2);for(let _=-40;_<30;_+=5)t.line([h,a+.08,_],[h,a+.08,_+2.4],ee.road);for(let[_,S,w,R,M]of[[h-3.8,-30,0,.16,1],[h+3.8,-8,3.1,-.2,0],[h-3.8,12,.3,.26,1],[-30,-30,1.2,.3,0],[22,30,2,-.26,2],[-6,-20,4,.18,0]]){let x=c(_,S)-.4,y=ki(_,x,S,w,R);bl(t,e,y,ee,M);let N=y(0,2.4,0);u({x:N[0],z:N[2],r:.3},x-1,x+5,1)}{let _=h+1,S=44,w=c(_,S)-.3,R=ki(_,w,S,1.2,.1,.12),M=ki(_+16.5,c(_+15,S-7)-.2,S-8.5,1,-.06,.05);for(let[x,y,N,L]of[[R,_,S,1.2],[M,_+16.5,S-8.5,1]])xe(t,x,0,.6,0,16.8,2.5,2.7,ee.ink),Tl((b,P,I,U,G)=>t.line(b,P,I,G,U),x,ee.ink,ee.lamp,1),u({x:y,z:N,hx:8.4,hz:1.5,yaw:L},w-2,w+3.6),s.take({x:y,z:N,hx:9,hz:2.5,yaw:L})}for(let _=0;_<4;_++){let S=-34+_*7,w=-58-_*3,R=c(S,w)-.5,M=ki(S,R,w,1.95,_%2?.09:-.07,0);Sl(t,M,1.9,ee.warm,1);for(let x of[-3.2,3.2]){let y=M(x,2,0);u({x:y[0],z:y[2],r:.36},R-1,R+6,1)}}{let w=c(6,-84)-1,R=ki(6,w,-84,.5,.22,.1);fe(t,R,0,0,0,1.9,.95,17,9,ee.ink),fe(t,R,0,17,0,1.2,.1,1.8,9,ee.ink);for(let M=0;M<4;M++){let x=M*Math.PI/2+.3,y=Math.cos(x),N=Math.sin(x),L=(b,P)=>R(b*y-P*N,16.6+b*N+P*y,1.9);t.line(L(0,0),L(0,9),ee.lamp,2,1.4).poly([L(0,1.6),L(1.9,1.6),L(1.9,9),L(0,9)],ee.lamp,!1,2);for(let b=1;b<6;b++)t.line(L(0,1.6+b*1.2),L(1.9,1.6+b*1.2),ee.lamp,2,.7)}for(let M=0;M<4;M++){let x=R(0,2+M*4.2,0);u({x:x[0],z:x[2],r:1.8-M*.2},x[1]-2.4,x[1]+2.4)}s.take({x:6,z:-84,hx:5,hz:5})}{let w=c(40,78)-.8,R=ki(40,w,78,2.2,.32,.05);wl(t,R,4.2,ee),u({x:40-Math.cos(2.2)*1.2,z:78+Math.sin(2.2)*1.2,hx:3.8,hz:12.5,yaw:2.2},w-2,w+5.2),s.take({x:40,z:78,hx:6,hz:14,yaw:2.2})}let f=[{x:-27,y:a+6,z:8},{x:46,y:c(46,-34)+3,z:-34},{x:-12,y:-15,z:82}];{let _=f[0];for(let S=0;S<4;S++){let w=5+S*.3,R=_.x+4+S*5;for(let M of[0,.8])xi(t,(x,y)=>[R+M,_.y+y,_.z+x],w,14,ee.ink,S<2?1:0,1.3);for(let[M,x]of[[w,ee.ink],[w+.9,ee.dim]])for(let y=0;y<14;y++){let N=y/14*6.283,L=Math.cos(N)*M,b=Math.sin(N)*M;t.line([R,_.y+b,_.z+L],[R+.8,_.y+b,_.z+L],x)}xi(t,(M,x)=>[R+.4,_.y+x,_.z+M],w+.9,14,ee.dim),t.fc=ee.rock;for(let M=0;M<14;M++){let x=(L,b)=>[R+.4,_.y+Math.sin(L)*b,_.z+Math.cos(L)*b],y=M/14*6.283,N=(M+1)/14*6.283;t.quad(x(y,w),x(N,w),x(N,w+.9),x(y,w+.9))}t.fc=null;for(let M of[1,-1])u({x:R+.4,z:_.z+M*(w+.45),hx:.45,hz:.5},_.y-3.2,_.y+3.2,1);u({x:R+.4,z:_.z,hx:.45,hz:3.6},_.y+w,_.y+w+.9,1),s.take({x:R,z:_.z,hx:2,hz:7})}}for(let _=0;_<90;_++){let S=i()*6.283,w=16+i()*118,R=Math.cos(S)*w,M=Math.sin(S)*w,x=2+i()*8,y=1.4+i()*3.4;if(r(R,M)<3||s.at(R,M,y+1.5)||f.some(b=>Math.hypot(b.x-R,b.z-M)<8+y))continue;let N=c(R,M)-1.5,L=Zt(R,N,M,i()*6);fe(t,L,0,0,0,y,y*.62,x,6,ee.rock,{nobase:1}),fe(t,L,0,x,0,y*.62,.1,x*.25,6,ee.rock,{nobase:1}),u({x:R,z:M,r:y*.86},N-6,N+x*1.08),s.take({x:R,z:M,hx:y,hz:y})}let p=(_,S,w,R)=>{let M=c(_,S),x=(y,N,L,b,P)=>{let I=[y[0]+Math.cos(N)*Math.cos(L)*b,y[1]+Math.sin(L)*b,y[2]+Math.sin(N)*Math.cos(L)*b];if((P>1?t:e).line(y,I,R,0,.8+P*.35),P)for(let U of[-.6,.55])x(I,N+U*(1+i()),L+(i()-.4)*.5,b*.72,P-1)};for(let y=0;y<3;y++)x([_,M,S],i()*6.283,1+i()*.4,w,3)},v=(_,S,w,R)=>{let M=c(_,S),x=i()*3.14,y=(N,L)=>[_+Math.cos(x)*N*w,M+L*w,S+Math.sin(x)*N*w];for(let N=0;N<=8;N++){let L=Math.PI*(.12+.76*N/8);t.line(y(0,0),y(Math.cos(L),.25+Math.sin(L)),R,0,.9)}for(let N of[.5,.75,1])t.poly(Array.from({length:9},(L,b)=>{let P=Math.PI*(.12+.76*b/8);return y(Math.cos(P)*N,(.25+Math.sin(P))*N)}),R,!1,0,N===1?1.2:.7)};for(let _=0;_<90;_++){let S=i()*6.283,w=i()*26,R=4+Math.cos(S)*w*1.3,M=34+Math.sin(S)*w;if(s.at(R,M,1))continue;let x=[ee.coral,ee.warm,ee.jelly][i()*3|0];i()<.6?p(R,M,.8+i()*.9,x):v(R,M,1+i()*1.6,x)}let m=(_,S,w)=>{let R=c(_,S),M=[_,R,S],x=Math.ceil(w/1.7);for(let y=1;y<=x;y++){let N=[_+Math.sin(y*.9+_)*.25,R+y*w/x,S+Math.cos(y*.7+S)*.25];if(n.line(M,N,ee.weed,6,1.1),y<x){let L=y%2?1:-1,b=[N[0]+.75*L,N[1]+.65,N[2]+.3*L];n.line(N,b,ee.weed,6,1).line(b,[N[0]+.1,N[1]+.9,N[2]],ee.weed,6,.8)}M=N}};for(let _=0;_<330;_++){let S=_<220,w=i()*6.283,R=S?5+Math.sqrt(i())*34:10+i()*105,M=(S?f[1].x:0)+Math.cos(w)*R,x=(S?f[1].z:0)+Math.sin(w)*R;Math.hypot(M,x)>124||r(M,x)<1||s.at(M,x,.6)||m(M,x,S?9+i()*13:4+i()*9)}for(let _=0;_<40;_++){let S=i()*6.283,w=8+i()*90,R=Math.cos(S)*w,M=Math.sin(S)*w,x=Math.max(c(R,M)+4,-36+i()*30),y=.25+i()*.3;s.at(R,M,1.5)||r(R,M)<1||l.box(R,x,M,y,y*1.2,y,i()*3,{col:_%3?ee.lamp:ee.ink,g:0,never:1,drag:.4,kick:.6,mass:4})}let g=f.map((_,S)=>Object.assign({col:[ee.road,ee.weed,ee.jelly][S],float:1,from:S?[[_.x*.55,Math.max(_.y+10,-26),_.z*.55]]:[[2,-28,4],[-6,_.y,8]],back:S===0?[[-6,_.y,8],[2,-28,4]]:[[_.x*.7,_.y+12,_.z*.7]]},_));return{mode:"swim",P:l,pal:ee,frame:t,fine:e,weed:n,land:o,lights:g,props:l.props,jelly:Array.from({length:30},(_,S)=>{let w=S<20,R=i()*6.283,M=w?4+i()*17:24+i()*70,x=(w?f[2].x:0)+Math.cos(R)*M,y=(w?f[2].z:0)+Math.sin(R)*M;return{x,y:Math.max(c(x,y)+5,(w?f[2].y:-20)-7+i()*14),z:y,r:.7+i()*1.4,p:i()*6}}),whale:{r:66,y:-17},fish:Array.from({length:8},(_,S)=>({n:22,r:13+S*9,y:-12-S*2.4,a:S*1.4,v:(S%2?-1:1)*(.1+.016*(8-S))})),start:{x:0,y:-7,z:-44,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,center:[0,-34,0],span:120,places:[["\u6C88\u3093\u3060\u753A",-66,-6,-66,-44,-38,0],["\u77F3\u306E\u8F2A",-18,8,2,8,-36,-1.57],["\u6D77\u8349\u306E\u68EE",46,-34,24,-30,-34,1.6],["\u304F\u3089\u3052\u306E\u5E83\u9593",-12,82,-10,56,-15,0],["\u6DF1\u3044\u8C37",76,8,70,-4,-50,0],["\u30B5\u30F3\u30B4\u306E\u5EAD",4,34,2,14,-36,0],["\u6C88\u3093\u3060\u8239",40,78,26,66,-34,.8],["\u6C88\u3093\u3060\u98A8\u8ECA",6,-84,0,-66,-32,3.1]].map(([_,S,w,R,M,x,y])=>({name:_,x:S,z:w,at:[R,M],y:Math.max(x,c(R,M)+1.5),yaw:y,r:_==="\u6C88\u3093\u3060\u753A"?34:24,h:8})),bound:_=>{let S=Math.hypot(_.x,_.z);S>bh&&(_.x*=bh/S,_.z*=bh/S),_.y=Math.min(-.9,Math.max(c(_.x,_.z)+.9,_.y))}}}var wd=["real","tria","athlon","home"],Td={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},o_=()=>({i:0,lit:[],times:{},t:0,done:!1}),Ad=i=>wd[i.i],wh=i=>i.lit.length>=Td[Ad(i)].lights;function Ed(i,t){return i.done||i.lit.includes(t)||t<0||t>=Td[Ad(i)].lights?!1:(i.lit.push(t),!0)}var Rd=i=>Object.assign(o_(),{i:Math.max(0,wd.indexOf(i))});var El=(i,t,e)=>Math.max(t,Math.min(e,i));var Cd=.008333333333333333,Pd={x:0,y:0,z:0,w:1},Js=(i,t)=>i<<16|t,Id=Js(1,15),Ld=Js(2,15),l_=Js(4,1),c_=Js(8,2),h_=Js(4,3),u_={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function Dd(i,t,e,n,s){let r=u_[e],a=new i.World({x:0,y:-t.g,z:0}),o=i.CoefficientCombineRule.Min,c=new Map,l=e==="swim";a.timestep=Cd;let u=(D,Y,E)=>D.setFriction(Y).setRestitution(E).setFrictionCombineRule(o).setRestitutionCombineRule(o),d=D=>a.createCollider(u(D,1,1).setCollisionGroups(Id)),h=D=>({x:0,y:Math.sin(D/2),z:0,w:Math.cos(D/2)}),f=t.at.field;if(f){let D=new Float32Array(f.nx*f.nz);for(let T=0;T<f.nz;T++)for(let C=0;C<f.nx;C++)D[C*f.nz+T]=f.h[T*f.nx+C];let Y=(f.nx-1)*f.step,E=(f.nz-1)*f.step;d(i.ColliderDesc.heightfield(f.nz-1,f.nx-1,D,{x:Y,y:1,z:E}).setTranslation(f.x0+Y/2,0,f.z0+E/2))}for(let D of t.solids){let Y=(D.y1-D.y0)/2;if(!(Y<=0))if(D.r)d(i.ColliderDesc.cylinder(Y,D.r).setTranslation(D.x,D.y0+Y,D.z));else if(D.slope){let E=[];for(let C of[-D.hx,D.hx])for(let A of[-D.hz,D.hz])E.push(C,D.y0,A,C,D.y1+(A>0?D.slope:0),A);let T=i.ColliderDesc.convexHull(new Float32Array(E));T&&d(T.setTranslation(D.x,0,D.z).setRotation(h(D.yaw||0)))}else d(i.ColliderDesc.cuboid(D.hx,Y,D.hz).setTranslation(D.x,D.y0+Y,D.z).setRotation(h(D.yaw||0)))}l&&s!==null&&d(i.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let p=t.g>0?t.g:1;for(let D of t.props){D.c=D.home.c.slice(),D.rot=D.home.rot.slice();let[Y,E,T]=D.c,C=D.rot,A=i.RigidBodyDesc.dynamic().setTranslation(Y,E,T).setRotation({x:C[0],y:C[1],z:C[2],w:C[3]}).setLinearDamping((t.drag||0)+(D.drag||0)).setAngularDamping((t.drag||0)+(D.drag||0)+.15).setCcdEnabled(!!D.r).setGravityScale(D.g==null||!t.g?1:D.g/t.g),F=D.body=a.createRigidBody(A),k=X=>a.createCollider(u(X,D.fric,D.bounce).setCollisionGroups(Ld),F);if(D.r){let X=.6666666666666666*D.mass*D.r*D.r;k(i.ColliderDesc.ball(D.r).setMassProperties(D.mass,{x:0,y:0,z:0},{x:X,y:X,z:X},Pd))}else D.cone?(k(i.ColliderDesc.cuboid(D.hx,.02,D.hz).setTranslation(0,.02-D.hy,0).setMass(D.mass*.65)),k(i.ColliderDesc.cone(D.hy-.02,D.hx*.72).setTranslation(0,.02,0).setMass(D.mass*.35))):k(i.ColliderDesc.cuboid(D.hx,D.hy,D.hz).setMass(D.mass));c.set(F.handle,D),D.vol=D.r?4.19*D.r**3:D.cone?D.hx*D.hz*D.hy*2:D.hx*D.hy*D.hz*8,D.half=D.r||D.hy,D.was={x:0,y:0,z:0},F.sleep()}let v=D=>{let Y=a.createRigidBody(i.RigidBodyDesc.kinematicPositionBased().setTranslation(D.x,D.y+D.hy,D.z).setRotation(h(D.yaw||0)));return a.createCollider(u(i.ColliderDesc.cuboid(D.hx,D.hy,D.hz),1,.2).setCollisionGroups(Id),Y),Y},m=t.movers.map(D=>{let Y=D(0);return[D,Y&&v(Y)]}),g=l?0:(r.tall-r.low-2*r.r)/2,_=l?0:r.low+r.r+g,S=a.createRigidBody(i.RigidBodyDesc.dynamic().setTranslation(n.x,n.y+_,n.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),w=a.createCollider(u(l?i.ColliderDesc.ball(r.r):i.ColliderDesc.capsule(g,r.r),0,0).setMass(r.mass).setCollisionGroups(l?h_:l_),S),R=l?w:a.createCollider(u(i.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-_,0).setCollisionGroups(c_),S),M=l?null:new i.Ball(r.foot),x=new i.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),y={x:0,y:-1,z:0},N={R:i,W:a,me:S,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0},L=D=>{let Y=D.parent()&&c.get(D.parent().handle);return!Y||!U.has(Y)};function b(D,Y){let E=a.castShape(D,Pd,y,M,0,_-r.foot+Y,!0,void 0,void 0,void 0,S,L);if(!E)return null;let T=D.y-E.time_of_impact-r.foot,C=E.normal1;x.origin=D;let A=a.castRayAndGetNormal(x,_+Y+.3,!0,void 0,void 0,void 0,S,L);if(A){let k=D.y-A.timeOfImpact;Math.abs(k-T)<.14&&(T=k,C=A.normal)}let F=(A&&Math.abs(D.y-A.timeOfImpact-T)<1e-6?A:E).collider.parent();return{y:T,n:C,b:F&&c.get(F.handle)||null,o:F}}let P=()=>{let D=!1;return a.contactPairsWith(w,()=>{D=!0}),D};function I(D,Y){let E=null;return a.contactPairsWith(R,T=>{let C=T.parent(),A=C&&c.get(C.handle);if(!A||E)return;let F=!1;if(a.contactPair(R,T,Z=>{Z.numContacts()>0&&(F=!0)}),!F)return;let k=S.translation(),X=C.translation();(X.x-k.x)*D+(X.z-k.z)*Y>0&&(E=A)}),E}let U=new Set,G=(D,Y)=>{for(let E=0;E<D.body.numColliders();E++)D.body.collider(E).setCollisionGroups(Y)};function O(D,Y,E,T,C){if(D.mass>6||D.half>.45)return;let A=(Y.x*E.x+Y.z*E.z)/T;N.time-D.seen<.05||(D.v0=A,D.jam=0),D.seen=N.time,!((D.jam+=C)<.1)&&(A<T*.8&&A-D.v0<.1&&(D.over=.7,U.add(D),G(D,Js(2,7))),D.v0=A,D.jam=0)}let V=D=>{let Y=D.parent()&&c.get(D.parent().handle);return!!Y&&Y.half>.38};N.sight=(D,Y)=>{let E={x:Y[0]-D[0],y:Y[1]-D[1],z:Y[2]-D[2]},T=a.castRay(new i.Ray({x:D[0],y:D[1],z:D[2]},E),1,!0,void 0,void 0,void 0,S,V);return T?Math.max(.12,T.timeOfImpact-.08):1};function W(D,Y){let E=D.body,T=E.translation(),[C,A,F]=t.basis({rot:Object.values(E.rotation())}),k=(D.r||D.hx)/2,X=(D.r||D.hy)/2,Z=(D.r||D.hz)/2,j=Math.abs(C[1])*k+Math.abs(A[1])*X+Math.abs(F[1])*Z;for(let Q=0;Q<8;Q++){let at=Q&1?k:-k,ft=Q&2?X:-X,pt=Q&4?Z:-Z,rt={x:T.x+C[0]*at+A[0]*ft+F[0]*pt,y:T.y+C[1]*at+A[1]*ft+F[1]*pt,z:T.z+C[2]*at+A[2]*ft+F[2]*pt},ct=El((s-rt.y+j)/(2*j),0,1);if(!ct)continue;let _t=E.velocityAtPoint(rt),yt=D.mass/8,kt=ct*D.vol/8*1e3*t.g,Dt=Math.min(.12,9*Y*Math.sqrt(ct));E.applyImpulseAtPoint({x:-_t.x*yt*Dt*.2,y:Math.min(kt,yt*t.g*8)*Y-_t.y*yt*Dt,z:-_t.z*yt*Dt*.2},rt,!0)}}N.go=(D,Y,E)=>{let T=Math.max(1,Math.round(E/Cd)),C=E/T,A={land:0,hit:0};a.timestep=C,N.push=0;for(let F=0;F<T;F++){let k=S.translation(),X=S.linvel(),Z=X.x,j=X.y,Q=X.z,at=Math.hypot(Y.x,Y.z),ft=at>.1?I(Y.x/at,Y.z/at):null;N.touch=ft,ft&&!l&&O(ft,X,Y,at,C);for(let rt of U)(rt.over-=C)<=0&&(U.delete(rt),G(rt,Ld));let pt=r.push/r.mass*C;if(l){Y.kick&&!F&&(Z+=Y.kick[0],j+=Y.kick[1],Q+=Y.kick[2]);let rt=1-Math.exp(-C*Y.soft),ct=(Y.x-Z)*rt,_t=(Y.y-j)*rt,yt=(Y.z-Q)*rt;if(ft){let kt=Math.hypot(ct,_t,yt),Dt=kt>pt?pt/kt:1;ct*=Dt,_t*=Dt,yt*=Dt,N.push=Math.min(kt,pt)/C*r.mass}Z+=ct,j+=_t,Q+=yt}else{N.off-=C,Y.up&&!F&&(N.on&&N.on.body.applyImpulseAtPoint({x:0,y:-r.mass*Y.up,z:0},{x:k.x,y:k.y-_,z:k.z},!0),j=Y.up+Math.max(0,j*.6),N.ground=!1,N.on=null,N.off=.12);let rt=k.y-_,ct=b(k,N.ground?r.stick:.03);N.off>0&&ct&&ct.y<rt+.08&&(ct=null);let _t=0,yt=0;if(ct&&(N.ground||j<=.5+Math.max(0,-(ct.n.x*Z+ct.n.z*Q)/ct.n.y))&&ct.n.y>.35){N.ground||(A.land=Math.max(A.land,-j),ct.b&&ct.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,j),z:0},{x:k.x,y:ct.y,z:k.z},!0),N.ground=!0,j=0),N.n=ct.n,N.on=ct.b;let K=0;if(ct.o&&!ct.o.isFixed()){let Jt=ct.o.velocityAtPoint({x:k.x,y:ct.y,z:k.z});_t=Jt.x,K=Jt.y,yt=Jt.z}let ae=El(-(ct.n.x*(Z-_t)+ct.n.z*(Q-yt))/ct.n.y,-12,12),Yt=El((ct.y-rt)*900+(ae+K-j)*60,e==="bike"?-t.g:-90,160);j+=Yt*C,ct.b&&ct.o.applyImpulseAtPoint({x:0,y:-r.mass*El(Yt+t.g,0,30)*C,z:0},{x:k.x,y:ct.y,z:k.z},!0)}else N.ground=!1,N.on=null,N.n={x:0,y:1,z:0},j-=t.g*C,Y.cut&&j>1.6&&(j-=14*C);let kt=Y.x+_t-Z,Dt=Y.z+yt-Q,se=Math.hypot(kt,Dt),$t=ft?Math.min(pt,Y.acc*C):(N.ground?Y.acc:Y.air)*C,ce=se>$t?$t/se:1;ft&&(N.push=Math.min(se,$t)/C*r.mass),Z+=kt*ce,Q+=Dt*ce}S.setLinvel({x:Z,y:j,z:Q},!0),N.on&&N.on.body&&N.on.body.wakeUp();for(let rt of m){let ct=rt[0](N.time+C),_t=rt[1];if(!ct||!_t){_t&&a.removeRigidBody(_t),rt[1]=ct?v(ct):null;continue}_t.setNextKinematicTranslation({x:ct.x,y:ct.y+ct.hy,z:ct.z}),_t.setNextKinematicRotation(h(ct.yaw||0))}for(let rt of t.props){let ct=rt.body;ct.isSleeping()||(!l&&s!=null&&ct.translation().y-rt.R<s&&W(rt,C),rt.was=ct.linvel())}if(a.step(),N.time+=C,ft&&!l&&ft.mass<=6){let rt=S.linvel(),ct=Y.x/at,_t=Y.z/at,yt=Z*ct+Q*_t,kt=yt*r.mass/(r.mass+ft.mass)-pt,Dt=rt.x*ct+rt.z*_t;yt>0&&Dt<kt&&!P()&&S.setLinvel({x:rt.x+ct*(kt-Dt),y:Math.min(rt.y,Math.max(j,0)),z:rt.z+_t*(kt-Dt)},!0)}for(let rt of t.props){let ct=rt.body;if(ct.isSleeping())continue;let _t=ct.translation(),yt=ct.rotation(),kt=ct.linvel();rt.c[0]=_t.x,rt.c[1]=_t.y,rt.c[2]=_t.z,rt.rot=[yt.x,yt.y,yt.z,yt.w];let Dt=Math.hypot(kt.x-rt.was.x,kt.y-rt.was.y+t.g*C,kt.z-rt.was.z);Dt>.5&&Math.hypot(_t.x-D.x,_t.z-D.z)<14&&(A.hit=Math.max(A.hit,Dt)),(_t.y<-90||!Number.isFinite(_t.y))&&N.back(rt)}}return q(D),A};let q=D=>{let Y=S.translation(),E=S.linvel();D.x=Y.x,D.y=Y.y-_,D.z=Y.z,D.vx=E.x,D.vy=E.y,D.vz=E.z,D.air=!l&&!N.ground};return N.move=(D,Y)=>{S.setTranslation({x:D.x,y:D.y+_,z:D.z},!0),Y&&(S.setLinvel({x:0,y:0,z:0},!0),N.ground=!1,N.off=0,N.on=null)},N.back=D=>{let{c:Y,rot:E}=D.home;D.c=Y.slice(),D.rot=E.slice(),D.body.setTranslation({x:Y[0],y:Y[1],z:Y[2]},!0),D.body.setRotation({x:E[0],y:E[1],z:E[2],w:E[3]},!0),D.body.setLinvel({x:0,y:0,z:0},!0),D.body.setAngvel({x:0,y:0,z:0},!0)},N.free=()=>{for(let D of t.props)D.body=null;a.free()},N}var Gi=(i,t,e)=>Math.max(t,Math.min(e,i)),Xr=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},f_={real:()=>Mh(!1),tria:Sd,athlon:bd,home:()=>Mh(!0)},d_={run:1.9,bike:3.4,swim:3};function Nd(i,t){let e=f_[i](),n=e.start,s={mode:e.mode,x:n.x,y:n.y,z:n.z,yaw:n.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[n.x,n.y,n.z],safeT:0};return{k:i,w:e,ev:[],t:0,over:!1,b:s,space:Dd(t,e.P,e.mode,n,e.water)}}var Rn=(i,t,e)=>i.ev.push({type:t,v:e});function Th(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function Ah(i,t){let e=i.b,n=i.w,s=e.x,r=e.y,a=e.z;if(n.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3||e.y<-60)){Rn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,i.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==a)&&i.space.move(e)}var Eh=(i,t)=>{t.land>.8&&Rn(i,"land",t.land),t.hit>0&&Rn(i,"bump",t.hit)};function p_(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));Th(n,t,e),n.warm=Gi(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let a=5.4+1.3*n.warm;n.coy=n.air?n.coy-e:.12;let o=0;n.buf>0&&n.coy>0&&(o=4.8,n.buf=n.coy=0,Rn(i,"jump")),Eh(i,i.space.go(n,{x:t.x*a,z:t.z*a,acc:22,air:7,up:o,cut:!t.hold},e));let c=Math.hypot(n.vx,n.vz),l=n.yaw;n.acc+=((c-n.v)/e-n.acc)*Math.min(1,e*8),n.v=c;let u=r>.1&&c<1?Math.atan2(t.x,t.z):c>.3?Math.atan2(n.vx,n.vz):n.yaw;n.yaw+=Xr(n.yaw,u)*Math.min(1,e*12),n.bank+=(Gi(Xr(l,n.yaw)/e*c*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let d=Math.sin(n.yaw),h=Math.cos(n.yaw);n.slope+=((s.at(n.x+d,n.z+h)-s.at(n.x-d,n.z-h))/2-n.slope)*Math.min(1,e*6),Ah(i,e)}function m_(i,t,e){let n=i.b,s=i.w,r=s.P,a=Math.min(1,Math.hypot(t.x,t.z));Th(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let o=0,c=0;if(a>.1){o=Xr(n.yaw,Math.atan2(t.x,t.z));let _=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),S=Gi(o*5,-_,_)*e;n.yaw+=S,c=S/e*n.v*.055}n.bank+=(Gi(c,-.55,.55)-n.bank)*Math.min(1,e*7);let l=n.boost>0?15:10.5,u=a*l*(Math.abs(o)>1.2?.35:1);n.coast=a<.1,n.air||(n.v+=Gi(u-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5)*e)-n.slope*r.g*.32*e,n.v=Gi(n.v,0,18));let d=0;n.buf>0&&!n.air&&(d=3.6,n.buf=0,Rn(i,"jump"));let h=Math.sin(n.yaw),f=Math.cos(n.yaw),p=n.v;Eh(i,i.space.go(n,{x:h*n.v,z:f*n.v,acc:45,air:3,up:d},e));let v=n.vx*h+n.vz*f;v<n.v*.6&&(p>5&&Rn(i,"bump",p),n.v=Math.max(a>.1?1.2:0,v));let m=(r.floor(n.x+h*.6,n.z+f*.6,n.y)-r.floor(n.x-h*.6,n.z-f*.6,n.y))/1.2;n.slope+=((n.air?0:Gi(m,-1,1))-n.slope)*Math.min(1,e*9);let g=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(g-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(_=>{n.boost<1&&Math.hypot(_.x-n.x,_.z-n.z)<_.r+.6&&Math.abs(n.y+.8-_.y)<_.r&&(n.boost=1.6,_.hit=i.t,Rn(i,"ring",_))}),Ah(i,e)}function g_(i,t,e){let n=i.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));Th(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let r=null;if(n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let c=Math.cos(n.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(n.yaw)*c,Math.sin(n.pitch),Math.cos(n.yaw)*c]).map(u=>u*4.2),Rn(i,"swish")}let a=3.7;Eh(i,i.space.go(n,{x:t.x*a,y:(t.y||0)*a+(s>.1?0:.12),z:t.z*a,soft:s>.1?1.9:.9,kick:r},e)),Ah(i,e);let o=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(o,n.vy),o>.25){let c=n.yaw;n.yaw+=Xr(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=(Gi(Xr(c,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,o)):0)-n.pitch)*Math.min(1,e*4)}var x_={run:p_,bike:m_,swim:g_};function Ud(i,t,e,n){if(i.over)return;let s=i.b,r=i.w;i.t+=n,x_[s.mode](i,e,n),s.joy=Math.max(0,s.joy-n),r.lights.forEach((c,l)=>{if(t.lit.includes(l))return;(c.float?Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z):Math.abs(c.y-s.y)<2.5?Math.hypot(c.x-s.x,c.z-s.z):99)<d_[s.mode]&&Ed(t,l)&&(s.joy=2.5,Rn(i,"light",l),wh(t)&&Rn(i,"open"))});let a=r.gate,o=Math.hypot(a.x-s.x,a.up?a.y-s.y:0,a.z-s.z);o<a.r*.9&&Math.abs(a.y-s.y)<4?wh(t)?(i.over=!0,Rn(i,"gate")):i.near||(i.near=!0,Rn(i,"shut",r.lights.length-t.lit.length)):o>a.r+3&&(i.near=!1)}function Fd(i,t){let e=null,n=1e9;i.w.lights.forEach((r,a)=>{if(t.lit.includes(a))return;let o=Math.hypot(r.x-i.b.x,r.z-i.b.z);o<n&&(n=o,e={x:r.x,y:r.y+(r.float?0:1.2),z:r.z,n:a})});let s=i.w.gate;return e||{x:s.x,y:s.y+(s.up?0:1.6),z:s.z,n:-1}}var Rh=127.27272727272727,Od="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",ab=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([i,t])=>({name:i,bar:t,at:t*4*60/132})),zd=.1;function Bd(i,t,e={}){let n=(e.dir||"")+(e.file||"main.mp3"),s=i.createGain();s.gain.value=.5,s.connect(t||i.destination);let r=null,a=null,o=0,c=null,l=0,u=()=>r||(r=fetch(n).then(h=>{if(!h.ok)throw new Error(n+" "+h.status);return h.arrayBuffer()}).then(h=>new Promise((f,p)=>i.decodeAudioData(h,f,p))).then(h=>{let f=h.getChannelData(0),p=0,v=0;for(let m=0;m<h.sampleRate*.25;m++){let g=Math.abs(f[m]);g>v&&(v=g,p=m)}o=p/h.sampleRate+.45-5e-4,a=h}).catch(h=>{throw r=null,h})),d=(h,f)=>{let p=i.currentTime;h.g.gain.cancelScheduledValues(p),h.g.gain.setTargetAtTime(0,p,f/3),h.s.stop(p+f*2)};return{load:u,async play(h=0,f=.05){let p=++l;if(await u(),p!==l)return;c&&d(c,.15);let v=i.createBufferSource(),m=i.createGain(),g=i.currentTime+.02;h=Math.max(0,h)%Rh,v.buffer=a,v.loop=!0,v.loopStart=o+zd,v.loopEnd=o+zd+Rh,v.connect(m),m.connect(s),m.gain.setValueAtTime(0,g),m.gain.linearRampToValueAtTime(1,g+f),v.start(g,o+h),c={s:v,g:m,t:g,at:h}},stop(h=.8){l++,c&&(d(c,h),c=null)},volume(h,f=.3){s.gain.setTargetAtTime(h,i.currentTime,f/3)},get now(){return c?(c.at+Math.max(0,i.currentTime-c.t))%Rh:null}}}var __={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},Ch={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function kd(){let i=null,t,e,n=null,s=!0,r="",a=null,o=!1,c=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let v=i.createDynamicsCompressor();t.connect(v),v.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let m=e.getChannelData(0),g=0;for(let _=0;_<m.length;_++)g=g*.6+(Math.random()*2-1)*.4,m[_]=g}i.resume()}catch{i=null}},l=()=>{a||(a=Bd(i,t,{dir:"music/"})),o=!0,a.play(0,1.2).then(()=>{o?n&&n.ch.gain.setTargetAtTime(0,i.currentTime,.6):a.stop(.1)}).catch(()=>{})},u=()=>{if(o=!1,a&&a.stop(),n){let v=n;n=null,v.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>v.all.forEach(m=>{try{m.stop()}catch{}}),2500)}},d=v=>{if(r=v,!i||!s)return;u();let m=i.createGain(),g=i.currentTime,_=[];m.gain.value=0,m.gain.setTargetAtTime(1,g,1.6),m.connect(t);let S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=v==="athlon"?520:1300;let w=i.createGain();S.connect(w),w.connect(m),__[v].forEach((y,N)=>{for(let L of[-3,4]){let b=i.createOscillator(),P=i.createGain(),I=i.createOscillator(),U=i.createGain();b.type=N?"triangle":"sine",b.frequency.value=y/(N?1:2),b.detune.value=L,P.gain.value=.017,I.frequency.value=.05+N*.023+(L>0?.011:0),U.gain.value=.013,I.connect(U),U.connect(P.gain),b.connect(P),P.connect(S),b.start(),I.start(),_.push(b,I)}});let R=i.createBufferSource(),M=i.createBiquadFilter(),x=i.createGain();R.buffer=e,R.loop=!0,M.type="lowpass",M.frequency.value=Ch[v][0],x.gain.value=Ch[v][1],R.connect(M),M.connect(x),x.connect(m),R.start(),_.push(R),n={g:m,all:_,n:x,f:M,k:v,ch:w},l()},h=(v,m,g,_,S)=>{let w=i.currentTime+m,R=i.createOscillator(),M=i.createGain();R.type=S||"sine",R.frequency.value=v,M.gain.setValueAtTime(0,w),M.gain.linearRampToValueAtTime(_,w+.012),M.gain.exponentialRampToValueAtTime(1e-4,w+g),R.connect(M),M.connect(t),R.start(w),R.stop(w+g+.05)},f=(v,m,g,_)=>{let S=i.currentTime,w=i.createBufferSource(),R=i.createBiquadFilter(),M=i.createGain();w.buffer=e,w.playbackRate.value=.8+Math.random()*.4,R.type="bandpass",R.frequency.value=v,R.Q.value=_||.8,M.gain.setValueAtTime(g,S),M.gain.exponentialRampToValueAtTime(1e-4,S+m),w.connect(R),R.connect(M),M.connect(t),w.start(S,Math.random()),w.stop(S+m)},p=()=>i&&s&&i.state==="running";return{start:c,world:d,stop:u,get tune(){return a&&a.now},get on(){return s},set(v){s=v,v?(c(),r&&d(r)):i&&(u(),i.suspend())},hide(v){i&&(v?i.suspend():s&&i.resume())},speed(v){p()&&n&&n.n.gain.setTargetAtTime(Ch[n.k][1]*(1+v*.32),i.currentTime,.2)},step(v){p()&&f(170+Math.random()*60,.09,.1+v*.025,1.1)},jump(){p()&&f(520,.22,.1)},land(v){p()&&f(110,.2,Math.min(.5,.12+v*.04),.9)},bump(v){p()&&f(260+Math.random()*200,.12,Math.min(.4,.1+v*.04),2)},swish(){p()&&f(380,.7,.22,.5)},ring(){p()&&(f(1400,.7,.2,.6),h(587,0,.6,.06),h(880,.07,.7,.06))},lamp(v){if(!p())return;let m=[523.3,659.3,784,1046.5,1318.5];for(let g=0;g<=v+1;g++)h(m[g],g*.11,1.5,.12),h(m[g]*2,g*.11,.7,.03)},gate(){p()&&[261.6,392,523.3,659.3,784,1046.5].forEach((v,m)=>h(v,m*.09,2.2,.08,"triangle"))}}}var y_="vendor/rapier.js",Lh=null,de=i=>document.getElementById(i),Hd="triathlon-worlds-v1",Ph=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,v_=i=>Math.atan2(Math.sin(i),Math.cos(i)),Bh={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B","\u3068\u3076"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050","\u3068\u3076"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050","\u5F37\u304F\u304B\u304F"]},Wd={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF"},M_={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},Dh=new URLSearchParams(location.search),yi=Gf(),Be=kd(),Pe={world:"real",who:"rina",sound:!0};try{Object.assign(Pe,JSON.parse(localStorage.getItem(Hd))||{})}catch{}Dh.get("world")&&(Pe.world=Dh.get("world"));Bh[Pe.world]||(Pe.world="real");Wd[Pe.who]||(Pe.who="rina");var Xd=()=>{try{localStorage.setItem(Hd,JSON.stringify(Pe))}catch{}},Hi=null,qd=null,Ce=null,Qn=null,Cl=null,bn="load",Pl=0,Nh=0,Uh=0,Vd={},qr=(i,t)=>{de("say").textContent=i,de("say").style.opacity=1,Uh=t||3},kh=()=>{for(let[i,t]of[["worlds","world"],["who","who"]])for(let e of de(i).children)e.setAttribute("aria-pressed",e.dataset.v===Pe[t]);de("snd").textContent=Pe.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057"};function S_(i){let t=document.documentElement;t.style.setProperty("--bg",Ph(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",Ph(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=Ph(i.bg)}function Vh(){Ce&&Ce.space.free(),Qn=Rd(Pe.world),Ce=Nd(Pe.world,Lh),Hi.world(Ce),S_(Ce.w.pal),yi.reset(Ce.b),de("dots").innerHTML=Ce.w.lights.map(()=>"<i></i>").join(""),Zd()}function Yd(){Cl=Vd[Pe.who]||(Vd[Pe.who]=qd.make(Pe.who)),Hi.setHero(Cl)}var Zd=()=>{[...de("dots").children].forEach((i,t)=>{i.className=t<Qn.lit.length?"on":""}),de("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${Qn.lit.length} / ${Ce.w.lights.length}`)},Gh=Wf({canvas:de("cv"),stick:de("stick"),button:de("act"),on:()=>bn==="play",look:(i,t)=>yi.look(i,t)});function $d(){Pe.sound&&(Be.start(),Be.world(Ce.w.sound)),bn="play",document.body.className="play",de("top").hidden=!0;for(let i of["bar","near","act"])de(i).hidden=!1;de("act").textContent=Bh[Pe.world][2],document.activeElement.blur(),yi.reset(Ce.b),qr(M_[Ce.b.mode][matchMedia("(pointer:coarse)").matches?1:0],7)}function Il(i){bn="top",Gh.calm(),document.body.className="",de("top").hidden=!1;for(let t of["bar","near","act"])de(t).hidden=!0;de("say").style.opacity=0,de("lead").textContent=i||de("lead").dataset.v,Be.stop&&Be.on&&b_(),Vh(),de("go").focus({preventScroll:!0})}var b_=()=>{try{Be.stop()}catch{}},Gd={light:i=>{Zd(),Be.lamp(Qn.lit.length),Qn.lit.length<Ce.w.lights.length&&qr(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u3042\u3068${Ce.w.lights.length-Qn.lit.length}\u3064`)},open:()=>qr("\u706F\u304C3\u3064\u3068\u3082\u3063\u305F\u3002\u9580\u304C\u958B\u3044\u305F",5),shut:i=>qr(`\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u304C\u3042\u3068${i}\u3064`),splash:()=>{Be.swish(),qr("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},jump:()=>Be.jump(),land:i=>Be.land(i),bump:i=>Be.bump(i),swish:()=>Be.swish(),ring:()=>Be.ring(),gate:()=>{Be.gate(),bn="end",setTimeout(()=>Il("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}};function Fh(i){Pl+=i;let t=Ce.b;if(bn==="play"){let e=Gh.read();t.mode!=="swim"&&e.qe&&yi.look(-e.qe*1.9*i,0),Ud(Ce,Qn,yi.steer(e,t.mode),i),yi.step(t,e,i);for(let n of Ce.ev.splice(0))Gd[n.type]&&Gd[n.type](n.v);Be.speed(t.v)}Cl.set({...t,joy:t.joy>0},Pl,i),bn==="play"&&Cl.hit&&t.mode==="run"&&!t.air&&Be.step(t.v),Uh>0&&(Uh-=i)<=0&&(de("say").style.opacity=0)}function zh(i){if(yi.place(Hi.cam,Ce,i,bn==="top",Pl),Hi.draw(Ce,Qn,Pl,i),bn!=="play")return;let t=Fd(Ce,Qn),e=Ce.b,n=Math.hypot(t.x-e.x,t.z-e.z,e.mode==="swim"?t.y-e.y:0),s=e.mode==="swim"&&Math.abs(t.y-e.y)>4?t.y>e.y?"\uFF08\u4E0A\u306E\u307B\u3046\uFF09":"\uFF08\u4E0B\u306E\u307B\u3046\uFF09":"";de("dist").textContent=`${t.n<0?"\u9580":"\u706F"}\u307E\u3067 ${Math.round(n)}m${s}`,de("arw").setAttribute("transform",`rotate(${(-v_(Math.atan2(t.x-e.x,t.z-e.z)-yi.yaw)*57.2958).toFixed(1)})`)}var Oh=2,Rl=0,Ih=0,Hh=()=>Hi.size(innerWidth,innerHeight,Oh);function Kd(i){requestAnimationFrame(Kd);let t=i-Nh,e=Math.min(.05,t/1e3);Nh=i,!(document.hidden||!Ce)&&(++Ih>40&&t<300&&(Rl+=(t-Rl)*.04,Rl>30&&Oh>.8&&Ih>100&&(Oh-=.4,Ih=0,Rl=0,Hh())),Fh(e),zh(e))}de("worlds").innerHTML=Object.entries(Bh).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");de("who").innerHTML=Object.entries(Wd).map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");de("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||bn!=="top")return;let e=t.parentNode.id==="who"?"who":"world";Pe[e]!==t.dataset.v&&(Pe[e]=t.dataset.v,Xd(),kh(),e==="who"?Yd():Vh())});de("go").addEventListener("click",()=>{bn==="top"&&$d()});de("back").addEventListener("click",()=>Il());de("snd").addEventListener("click",()=>{Pe.sound=!Pe.sound,Xd(),kh(),Be.set(Pe.sound),Pe.sound&&Be.world(Ce.w.sound),de("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&bn==="play"&&Il()});addEventListener("resize",()=>Hi&&Hh());document.addEventListener("visibilitychange",()=>Be.hide(document.hidden));de("piano").textContent=Od;(async()=>{kh();try{Hi=Vf(de("cv"))}catch{de("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[i,t]=await Promise.all([ld("frame.bin?v=1"),import(new URL(y_,location.href).href)]);qd=i,Lh=t.default,await Lh.init()}catch(i){de("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}Pe.sound||Be.set(!1),Hh(),Vh(),Yd(),bn="top",de("go").disabled=!1,de("go").textContent="\u3053\u306E\u4E16\u754C\u3078\u5165\u308B",window.__tri={V:Hi,C:yi,inp:Gh,tick:Fh,draw:zh,play:$d,title:Il,snd:Be,get G(){return Ce},get S(){return Qn},get mode(){return bn}},Dh.has("still")?(Fh(1/60),zh(1/60)):requestAnimationFrame(i=>{Nh=i,Kd(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
