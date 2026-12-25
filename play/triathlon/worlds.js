(()=>{var kp=Object.create;var Qu=Object.defineProperty;var Hp=Object.getOwnPropertyDescriptor;var Gp=Object.getOwnPropertyNames;var Vp=Object.getPrototypeOf,Xp=Object.prototype.hasOwnProperty;var ju=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var In=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Wp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Gp(t))!Xp.call(i,s)&&s!==e&&Qu(i,s,{get:()=>t[s],enumerable:!(n=Hp(t,s))||n.enumerable});return i};var Pn=(i,t,e)=>(e=i!=null?kp(Vp(i)):{},Wp(t||!i||!i.__esModule?Qu(e,"default",{value:i,enumerable:!0}):e,i));var Rl=In((Lw,Cl)=>{(function(i){"use strict";let t=(h,d,g)=>h.map((A,v)=>A+d[v]*(g??1)),e=(h,d)=>h.map((g,A)=>g-d[A]),n=(h,d)=>h[0]*d[0]+h[1]*d[1]+h[2]*d[2],s=h=>{let d=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/d,h[1]/d,h[2]/d]},r=(h,d)=>[h[1]*d[2]-h[2]*d[1],h[2]*d[0]-h[0]*d[2],h[0]*d[1]-h[1]*d[0]],o=(h,d,g)=>h.map((A,v)=>A+(d[v]-A)*g),a=(h,d,g)=>h+(d-h)*g,c=(h,d,g)=>Math.max(d,Math.min(g,h)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function u(h,d,g){let A=s(o(d,s(t(h,d,.42)),g)),v=n(A,h),f=c(v,-.342,.588),x=s(r(h,[1,0,0])),S=e(A,h.map(T=>T*v)),w=n(S,x)>.02?s(S):x;return s(t(w.map(T=>T*Math.sqrt(1-f*f)),h,f))}function p(h,d){let g=h.q,A=s(g.sp),v=(y,M,E)=>{let R=[Math.cos(M),E||0,-Math.sin(M)],D=n(y,R);return s(e(R,[y[0]*D,y[1]*D,y[2]*D]))},f=s([Math.cos(g.pt||0),g.pdrop||0,-Math.sin(g.pt||0)]),x=v(A,g.pt||0,(g.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=t(S.pel,A,l.lo);let w=s(g.ch),T=v(w,g.tw||0,-(g.pdrop||0)*.5),_=r(T,w),m=s(g.hd);S.che=t(S.wai,w,l.up),S.nec=t(t(S.che,s(o(w,m,.4)),l.neck),_,.008),S.hea=t(t(S.nec,m,l.head*.92),[0,0,1],.012);for(let[y,M]of[["L",1],["R",-1]]){let E=g["g"+y]||0,R=s(g["a"+y]),D=Math.max(0,R[1]+.25);S["sh"+y]=t(t(t(S.che,T,(l.sh-D*.022)*M),w,-.034+D*.05+(g.br||0)*.02),_,E),S["el"+y]=t(S["sh"+y],R,l.ua);let k=s(g["f"+y]);S["wr"+y]=t(S["el"+y],k,l.fa),S["fd"+y]=k,S["ha"+y]=t(S["wr"+y],k,.075),S["hi"+y]=t(t(S.pel,f,l.hip*M),A,-.03);let Y=s(g["t"+y]),q=s(g["s"+y]);S["kn"+y]=t(S["hi"+y],Y,l.thigh),S["an"+y]=t(S["kn"+y],q,l.shin);let K=g["p"+y],$=g["y"+y]||0,j=[Math.sin($),0,Math.cos($)],nt=s(e(j,[q[0]*n(j,q)*.3,q[1]*n(j,q)*.3,q[2]*n(j,q)*.3])),J=g["d"+y]?s(g["d"+y]):u(q,j,c(K,0,1)),tt=s(r([1,0,0],J));!g["d"+y]&&tt[1]>0&&Math.abs(tt[1])>.02&&K<.2&&tt.forEach((ht,ot)=>tt[ot]=-ht);let st=n(tt,q)<0?tt.map(ht=>-ht):tt;S["fw"+y]=J,S["so"+y]=st,S["tw"+y]=g["e"+y]?s(g["e"+y]):s(t(J,st,-.62*c(K,0,1)*(q[2]<-.1&&q[1]<-.5?1:.25))),S["he"+y]=t(t(S["an"+y],J,-.052),st,l.ank),S["ba"+y]=t(t(S["an"+y],J,.098),st,l.ank),S["to"+y]=t(S["ba"+y],S["tw"+y],.062),S["b0"+y]=S["he"+y],S["b1"+y]=t(S["ba"+y],st,.004),S["b2"+y]=S["to"+y]}let C=9;for(let y of["b0L","b1L","b2L","b0R","b1R","b2R"])C=Math.min(C,S[y][1]);h.lo!=null&&(C=h.lo);let U=g.w>=0?a(S.anL[2],S.anR[2],g.w):0,z=Math.cos(h.yaw),P=Math.sin(h.yaw),b=Math.cos(h.bank||0),I=Math.sin(h.bank||0),N=y=>{let M=y[1]-C,E=y[0]*b-M*I,R=y[0]*I+M*b,D=y[2]-U;return[E*z+D*P+d[0],R,-E*P+D*z+d[2]]},B=N([0,0,0]),F=y=>e(N(y),B),O={},H=/^(so|fw|tw|fd)[LR]$/;for(let y in S)O[y]=H.test(y)?F(S[y]):N(S[y]);O.low=C,O.up=F(A),O.left=F(x),O.cu=F(w),O.cl=F(T),O.cf=F(_),O.pf=F(r(x,A)),O.hu=F(m);let W=g.hy||0,L=[Math.sin(W),0,Math.cos(W)],V=n(m,L);return O.hf=F(s(e(L,m.map(y=>y*V)))),O.bodyL=F([1,0,0]),O.ground=[d[0],0,d[2]],O}i.LightJoints={L:l,joints:p},typeof Cl<"u"&&Cl.exports&&(Cl.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var Wd=In((Dw,Il)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof ju<"u"&&Rl();function s(r,o,a,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,u=a||0,p=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*u],br:.25*u});return n.joints({q:p,yaw:o||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Il<"u"&&Il.exports&&(Il.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var Yd=In((Nw,Pl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,c=9.8,l=.052,u=.062,p=(M,E,R)=>Math.max(E,Math.min(R,M)),h=(M,E,R)=>M+(E-M)*R,d=M=>(M=p(M,0,1),M*M*(3-2*M)),g=M=>(M%1+1)%1,A=M=>{let E=Math.hypot(...M)||1;return M.map(R=>R/E)},v=(M,E,R)=>A(M.map((D,k)=>h(D,E[k],R)));function f(M,E){let R=0;for(;R<M.length-2&&M[R+1][0]<=E;)R++;let D=M[R],k=M[R+1],Y=M[R-1]||[2*D[0]-k[0],D[1]],q=M[R+2]||[2*k[0]-D[0],k[1]],K=k[0]-D[0],$=p((E-D[0])/K,0,1),j=(k[1]-Y[1])/(k[0]-Y[0])*K,nt=(q[1]-D[1])/(q[0]-D[0])*K,J=$*$,tt=J*$;return(2*tt-3*J+1)*D[1]+(tt-2*J+$)*j+(-2*tt+3*J)*k[1]+(tt-J)*nt}let x={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=M=>Math.min(.62+.205*M,1.6+.051*M),w=M=>Math.min(.95,.59+.055*M),T=5.4,_=(n+s)*.997,m=64,C=.17,U=-.27,z=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function P(M,E){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},x,M),size:E||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:C,b:2,g:!0},R:{z:U,b:22,g:!0}}}}function b(M,E){let R=z[0],D=z[1],k=d(E),Y=h(R.px,D.px,k);M.on=!1,M.set=k,M.f.L.z=C-Y,M.f.R.z=U-Y,M.slope=0,M.load=1,M.f.L.b=h(R.bL,D.bL,k),M.f.R.b=h(R.bR,D.bR,k),M.px=Y*M.size}function I(M){M.on=!0,M.t=0,M.ph=.5,M.acc=.9,M.f.L.g=!0,M.f.R.g=!1,M.f.L.len=M.f.L.z+.5,M.f.L.z0=M.f.L.z,M.f.R.u0=.5,M.f.L.b0=null}let N=(M,E,R,D)=>4+1.55*Math.max(0,M-5.5)+Math.atan(E/c)/t+Math.atan(.0049*R*Math.abs(R)/c)/t+D*(D>0?26:17),B=M=>-.05-.27*Math.max(0,M.acc)+.16*Math.max(0,-M.acc)+(M.CL||w(M.v))*.47,F=M=>d(Math.max(0,M.acc)/.5),O=3.9;function H(M,E,R){let D=Math.max(0,E.v)/M.size;M.t+=R,M.v=D,M.acc+=(p((E.a||0)/T,-.6,1)-M.acc)*(1-Math.exp(-R/.1)),M.slope+=((E.slope||0)-M.slope)*(1-Math.exp(-R/.15)),M.tired=E.tired||0;let k=M.slope;M.SL=h(S(D),Math.min(S(D),Math.max(.6,D/O)),M.on?F(M):0)*M.st.len*(1-.6*k)*(1-.22*p((Math.abs(E.bend||0)-.35)/.65,0,1)),M.CL=w(D)*(1+1.2*k)*(1+.1*M.tired),M.sd=p(M.CL/(2*M.SL),.12,.42);let Y=D*R,q=M.ph;M.hit="";let K=E.hop;if(M.pre=0,M.leap){let $=M.leap;M.sd=$.c2/2,M.ph+=R*(1-$.c2)/2/$.tf,Math.floor(M.ph*2)>$.n&&(M.leap=null,M.abs=1,M.absT=$.tf)}else{let $=p(M.sd*2,.05,.98),j=g(M.ph*2);if(M.abs&&j>$&&(M.abs=0),K&&K.id!==M.did&&M.on){let J=K.d/M.size,tt=g($-j),st=Math.max(0,Math.round(J/M.SL-tt)),ht=(tt+st)*M.SL;ht>.12&&(M.SL*=p(J/ht,.84,1.18)),st===0&&j<$&&(M.pre=1,M.preT=K.tf)}M.ph+=Y/(2*M.SL);let nt=g(M.ph*2);M.pre&&nt>=$&&(M.leap={tf:K.tf,c2:$,n:Math.floor(M.ph*2)},M.did=K.id,M.pre=0)}for(let $ of["R","L"]){let j=$==="R"?0:.5,nt=g(M.ph+j),J=g(q+j),tt=M.f[$];nt<J&&(tt.g=!0,tt.out=!1,tt.z=B(M),tt.z0=tt.z,tt.len=M.CL,M.hit=$==="R"?"right":"left",M.n++),tt.g&&(tt.z-=Y,tt.s=p((tt.z0-tt.z)/tt.len,0,1),(tt.out||tt.z<=tt.z0-tt.len||nt>=Math.max(M.sd,.44))&&(tt.g=!1,tt.u0=Math.min(nt,.6)))}}let W=(M,E)=>(E*15+4*(1-d(M/.25)))*(1-d((M-.3)/.2))+(58+8*E)*Math.pow(d((M-.34)/.86),1.05);function L(M,E,R,D,k){let Y=Math.atan(k||0);D-=M*(k||0);let q,K,$,j;do q=E*t-Y,K=M-a*Math.cos(q)+o*Math.sin(q)-R,$=D-(a*Math.sin(q)+o*Math.cos(q)+.004),j=Math.hypot(K,$),E+=.4;while(j>_&&K<0&&E<m);let nt=j>_;return j=p(j,.3,_),{th:(Math.atan2(K,$)+Math.acos(p((n*n+j*j-s*s)/(2*n*j),-1,1)))/t,out:nt,kn:180-Math.acos(p((n*n+s*s-j*j)/(2*n*s),-1,1))/t,b:q}}function V(M,E){E=E||{};let R=M.st,D=M.v,k=Math.max(0,M.acc),Y=Math.max(0,-M.acc),q=E.tired||0,K=M.on&&E.dig||0,$=K*(1-q*.28),j=F(M),nt=M.on?d((K-.62)/.34)*(1-q*.25)*(1-.6*j):0,J=E.br||0,tt=M.slope,st=M.sd,ht=p(D/6.5,0,1.1),ot=g(M.ph),xt=z[0],pt=z[1],yt=R.rd||{},Pt=Gt=>h(xt[Gt],pt[Gt]+(yt[Gt]||0),M.set),Ot=M.on?d(M.t/.42):0,Z=Math.cos(e*2*ot),Dt=M.on?p(.35+D/4,0,1):0,Wt=N(D*M.size,M.acc*T*M.size,E.wind==null?D*M.size:E.wind,tt)+R.lean+15*j+2.2*Z*ht,Jt=Wt*.93-3*Z*ht+q*4+$*1.5-J*2.2,At=Math.min(Wt*.42,22)-4+q*2.5*(1+Math.sin(e*2*ot)*.8)-J*1.5*(K+q)+R.head,ve=.17*Dt*R.twist*Math.cos(e*(ot-.8))*(1+k*.5+$*.2),jt=-ve*(1.75+.95*$+.45*nt+.4*q),kt=M.SL/Math.max(1.2,D),Q=g(ot*2),G=p(st*2,.05,.98),at=kt*G,Mt=M.leap?M.leap.tf:kt-at,gt=M.leap?Math.sin(Math.PI*p((Q-G)/(1-G),0,1)):0,Tt=c*Mt/2,St=.835-.085*k-.012*q,ft=(Q-G)/(1-G)*Mt,mt=Gt=>Math.min(.1,c*Gt/2*at/Math.PI*1.1),bt=Math.min(.05,Tt*at/Math.PI*1.25+.006)*R.bounce*(1+q*.3),zt=d(Q/G),et=M.pre?h(bt,Math.max(bt,mt(M.preT)),zt):M.abs?h(Math.max(bt,mt(M.absT)),bt,zt):bt,dt=Math.sin(Math.PI*p(Q/G,0,1));M.load=M.on?Q<G?1+et*Math.pow(Math.PI/at,2)/c*dt:0:1;let _t=Q<G?St-et*dt:St+(Tt*ft-c*ft*ft/2)*(M.leap?1:R.bounce);Wt+=3*gt,Jt-=2*gt,Ot<1&&(Wt=h(Pt("sp"),Wt,Ot),Jt=h(Pt("ch"),Jt,Ot),At=h(Pt("hd"),At,Ot),ve=h(Pt("pt"),ve,Ot),jt=h(Pt("tw"),jt,Ot),_t=h(Pt("Y"),_t,Ot));let wt=Q<G?Math.sin(Math.PI*Q/G):0,Lt=ot<.5?-1:1,Bt=Lt*(.022*wt*ht+.03*q*Math.sin(Math.PI*Q))*Ot,Zt=Lt*.07*wt*ht*Ot,vt={w:-1,hy:0,ph:ot,amp:1,roll:0,pt:ve,tw:jt,pdrop:Zt,px:M.on?0:M.px||0},se=(Gt,me)=>[Gt,-Math.cos(me),Math.sin(me)],Yt=(25+5.6*Math.min(D,7.6))*R.knee*(1-q*.13)+k*6+$*(19-15*j)+nt*9+tt*90,Nt=(52+10*Math.min(D,7.4))*R.kick*(1-q*.07)-k*24+$*8+nt*6;for(let[Gt,me,hn]of[["R",-1,0],["L",1,.5]]){let ye=M.f[Gt],ns=g(ot+hn),bs=[Math.sin(me*.05),0,Math.cos(.05)],Ss=-.03*Math.sin(Wt*t)-Math.sin(ve)*r*me,Ts=_t-.03*Math.cos(Wt*t),Oe,vn,yn;vt["y"+Gt]=me*.05;let Es=Le=>[bs[0]*Math.cos(Le),-Math.sin(Le),Math.cos(Le)];if(ye.g){M.on&&(ye.b=M.n<1&&Gt==="L"?h(ye.b0=ye.b0==null?ye.b:ye.b0,62,d((ye.s||0)/.95)):W(ye.s||0,k)+60*tt*(1-d((ye.s||0)/.3)));let Le=L(ye.z,ye.b,Ss,Ts,tt);Oe=Le.th,vn=Le.kn,yn=Es(Le.b),ye.th=Oe,ye.kn=vn,ye.ba=Le.b,ye.out=Le.out&&M.on&&ye.z<0,vt["e"+Gt]=[bs[0],tt-.02,1],vt["p"+Gt]=p(Le.b/1.1,0,1)}else{let Le=ye.u=p((ns-(ye.u0||0))/(1-(ye.u0||0)),0,1),X=.17*Dt*R.twist*Math.cos(e*(hn-.8+(me<0,0)))*(1+k*.5),it=L(B(M),W(0,k)+60*tt,-.03*Math.sin(Wt*t)-Math.sin(X)*r*me,St-.03,tt),ut={th:ye.th,kn:ye.kn};if(ut.th==null){let oe=L(ye.z,ye.b,Ss,Ts,tt);ut.th=ye.th=oe.th,ut.kn=ye.kn=oe.kn}let lt=Math.max(Yt,it.th+8),ct=Math.max(Nt,ut.kn+10);Oe=f([[-.1,ut.th+7],[0,ut.th],[.1,ut.th+1-6*nt],[.3,h(ut.th,lt,.36-.05*nt)],[.55,lt*.94],[.68,lt],[.84,h(lt,it.th,.45)],[1,it.th],[1.1,it.th-9]],Le),vn=f([[-.1,ut.kn-4],[0,ut.kn],[.14,h(ut.kn,ct,.6-.12*nt)],[.36,ct],[.56,ct*.9],[.76,h(ct,it.kn,.55)],[.92,Math.max(9,h(ct,it.kn,.97))],[1,it.kn],[1.1,it.kn+6]],Le),gt&&(ns>.5?(Oe+=20*gt,vn=Math.max(8,vn-6*gt)):(Oe-=9*gt,vn+=16*gt));let Rt=ye.ba==null?ye.b*t:ye.ba,Ht=it.b,It=.045*Math.sin(Math.PI*p(Le,0,1)),Ft=0,qt,Kt;do{let oe=(Oe-vn)*t,Vt=oe+(88-36*Math.exp(-Le*9))*t;yn=v(v([bs[0]*.8,-Math.cos(Vt),Math.sin(Vt)],Es(Rt),1-d(Le/.22)),Es(Ht),d((Le-.66)/.34)),Kt=v([bs[0],tt-.02,1],yn,d(Le/.16));let ae=Ts-n*Math.cos(Oe*t)-s*Math.cos(oe),Ce=Math.hypot(yn[0],yn[2]),Ae=-o*Ce*(yn[2]<0?-1:1);qt=Math.min(ae+Ae-l*yn[1],ae+Ae+a*yn[1],ae+Ae+a*yn[1]+u*Kt[1])-It-tt*(Ss+n*Math.sin(Oe*t)+s*Math.sin(oe)),qt<0&&(Oe+=Math.min(3,-qt*90),vn+=Math.min(6,-qt*180))}while(qt<-.001&&++Ft<14);vt["p"+Gt]=.2,vt["e"+Gt]=Kt}vt["d"+Gt]=yn,vt["t"+Gt]=se(-me*.05+me*.03*q,Oe*t),vt["s"+Gt]=se(-me*.015,(Oe-vn)*t);let Pi=Math.cos(e*(ns-.29)),Rn=Pi*(1+.3*$*(1-Pi*Pi)),is=-me*(E.bend||0),ss=(14+26*ht+k*15+$*25+nt*12)*R.arm*(1-q*.16)*(is>0?1+.22*is:1+.32*is),Ar=y(M,Gt),hi=-13-27*j+ss*(1-.24*j)*Rn+(Rn>0?3:0)-4*$,Cs=93+R.elbow+(11+24*$)*Math.max(0,Rn)+11*Math.min(0,Rn)-14*Math.exp(-Math.pow((Rn+.1)/.35,2))-q*6-$*10*Math.max(0,-Rn),wr=.16+.12*Math.max(0,-Rn)+q*.16+R.out+.12*Math.max(0,is)+.2*gt,Rs=M.on?d(M.t/.3):0;hi=h(Ar[0],hi,Rs),wr=h(Ar[1],wr,Rs),Cs=h(Ar[2],Cs,Rs);let wo=(hi+Cs)*t;hi*=t,vt["a"+Gt]=[me*wr,-Math.cos(hi),Math.sin(hi)],vt["f"+Gt]=[-me*h(.05,.42,p(.5+Rn*.5,0,1))*h(.3,1,Rs),-Math.cos(wo),Math.sin(wo)],vt["g"+Gt]=Rn*.03*ht}return vt.br=J*.9+q*.7+K*.25,vt.lo=-_t,vt.sp=[Bt,Math.cos(Wt*t),Math.sin(Wt*t)],vt.ch=[-Bt*.7+(E.turn||0),Math.cos(Jt*t),Math.sin(Jt*t)],vt.hd=[Bt*.3+Math.sin(e*ot)*(.03*q+.05*q*K),Math.cos(At*t),Math.sin(At*t)],vt}let y=(M,E)=>z[0].arm["a"+E].map((R,D)=>h(R,z[1].arm["a"+E][D]+(M.st.rd&&D!==1?D?M.st.rd.el||0:(E==="L"?-1:1)*(M.st.rd.arm||0):0),M.set));i.LightStride={create:P,stand:b,go:I,step:H,pose:V,STYLE:x,AMAX:T,stepLen:S,contact:w,lean:N},typeof Pl<"u"&&Pl.exports&&(Pl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var qd=In((Fw,Ll)=>{(function(i){"use strict";let t={wait:[142,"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",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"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",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},o=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(t[c][1]):Buffer.from(t[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function a(c,l){let u=o(c),p=t[c][0],h=Math.max(0,Math.min(p-1.001,l*t[c][2])),d=Math.floor(h),g=h-d,A=f=>(u[d*s+f]+(u[(d+1)*s+f]-u[d*s+f])*g)/126,v={pL:0,pR:0};return e.forEach((f,x)=>{v[f]=[A(x*3),A(x*3+1),A(x*3+2)]}),n.forEach((f,x)=>{v[f]=A(e.length*3+x)*2}),v}i.LightActs={at:a,secs:c=>t[c][0]/t[c][2]},typeof Ll<"u"&&Ll.exports&&(Ll.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var Qd=In((Uw,Dl)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(f,x)=>Object.assign({},x==="body"?t:x==="wear"?n:e,(s[f]||{})[x]);function o(f,x){let S=Math.pow(f.H/159,.35),w=x.leftUpperLeg[1],T=x.leftFoot[1],_=x.leftLowerLeg[1],m=x.neck[1],C=x.head[1],U=(f.H/100-S*(1.59-C)-T*S)/((_-T)*f.leg*f.shin+(w-_)*f.leg+(m-w)*f.tor+(C-m)*f.nk),z=(S+U)/2,P={hips:[U*f.hi*1.045,U*f.tor,U*(1+(f.hi-1)*.8)],spine:[U*f.wa*1.03,U*f.tor,U*(1+(f.wa-1)*.9)],chest:[U*(f.wa+f.ch)/2*1.05,U*f.tor,U*f.ch*1.05],upperChest:[U*f.ch*1.05,U*f.tor,U*f.ch*1.05],neck:[U*(1+(f.ch-1)*.4),U*f.nk,U],head:[S,S,S]};for(let b of["left","right"])P[b+"Shoulder"]=[U*(1+(f.sh-f.ch)*2.2+(f.ch-1)),U,U],P[b+"UpperArm"]=[U*f.arm,U*f.gA,U*f.gA],P[b+"LowerArm"]=[U*f.arm,U*f.gF,U*f.gF],P[b+"Hand"]=[z,z,z],P[b+"UpperLeg"]=[U*f.gT,U*f.leg,U*f.gT],P[b+"LowerLeg"]=[U*f.gC,U*f.leg*f.shin,U*f.gC],P[b+"Foot"]=P[b+"Toes"]=[S,S,S];return P}let a=(f,x,S)=>{let w=o(r(f,"body"),x),T=x.leftUpperLeg[1],_=x.leftLowerLeg[1],m=x.leftFoot[1];return((T-_)*w.leftUpperLeg[1]+(_-m)*w.leftLowerLeg[1]+m*w.leftFoot[1])/T/S};function c(f,x,S,w,T){let _=o(r(f,"body"),w),m=a(f,w,T),C=x.length,U={},z=[],P=[];x.forEach((V,y)=>{U[V]=y,z[y]=S[V]==null?-1:U[S[V]],P[y]=_[V].map(M=>M/T)});let b=x.map(V=>w[V]),I=x.map(()=>[0,0,0]),N=["left","right"].map(V=>({u:U[V+"UpperLeg"],l:U[V+"LowerLeg"],f:U[V+"Foot"],t:U[V+"Toes"],b:[w[V+"Toes"][0],0,w[V+"Toes"][2]]})),B=(V,y,M)=>{let E=y*12,R=[0,0,0];for(let D=0;D<3;D++)R[D]=V[E+D*4]*M[0]+V[E+D*4+1]*M[1]+V[E+D*4+2]*M[2]+V[E+D*4+3];return R},F=(V,y,M)=>{let E=y*12,R=b[y];for(let D=0;D<3;D++)V[E+D*4+3]=M[D]-(V[E+D*4]*R[0]+V[E+D*4+1]*R[1]+V[E+D*4+2]*R[2])},O=(V,y,M,E)=>{let R=y*12,D=M[1]*E[2]-M[2]*E[1],k=M[2]*E[0]-M[0]*E[2],Y=M[0]*E[1]-M[1]*E[0],q=M[0]*E[0]+M[1]*E[1]+M[2]*E[2],K=1/(1+q),$=[q+D*D*K,D*k*K-Y,D*Y*K+k,D*k*K+Y,q+k*k*K,k*Y*K-D,D*Y*K-k,k*Y*K+D,q+Y*Y*K];for(let j=0;j<3;j++){let nt=V[R+j],J=V[R+4+j],tt=V[R+8+j];for(let st=0;st<3;st++)V[R+st*4+j]=$[st*3]*nt+$[st*3+1]*J+$[st*3+2]*tt}},H=(V,y)=>[V[0]-y[0],V[1]-y[1],V[2]-y[2]],W=V=>Math.hypot(V[0],V[1],V[2]),L=V=>{let y=W(V)||1;return[V[0]/y,V[1]/y,V[2]/y]};return V=>{let y=N.map(R=>B(V,R.u,b[R.u])),M=N.map(R=>B(V,R.f,R.b));for(let R=0;R<C;R++){let D=R*12,k=z[R],Y=b[R],q=I[R];if(k<0){let K=B(V,R,Y);q[0]=K[0],q[1]=K[1],q[2]=K[2]}else{let K=k*12,$=b[k];for(let j=0;j<3;j++)q[j]=I[k][j]+V[K+j*4]*(Y[0]-$[0])+V[K+j*4+1]*(Y[1]-$[1])+V[K+j*4+2]*(Y[2]-$[2])}for(let K=0;K<3;K++)for(let $=0;$<3;$++)V[D+K*4+$]*=P[R][$];F(V,R,q)}let E=[0,1,2].map(R=>(m*(y[0][R]+y[1][R])-I[N[0].u][R]-I[N[1].u][R])/2);for(let R=0;R<C;R++)for(let D=0;D<3;D++)I[R][D]+=E[D],V[R*12+D*4+3]+=E[D];return N.forEach((R,D)=>{let k=I[R.u],Y=I[R.l],q=I[R.f],K=B(V,R.f,R.b),$=W(H(Y,k)),j=W(H(q,Y)),nt=[0,1,2].map(Z=>m*M[D][Z]+q[Z]-K[Z]),J=H(nt,k),tt=Math.min(W(J),($+j)*.9998),st=L(J),ht=H(Y,k),ot=ht[0]*st[0]+ht[1]*st[1]+ht[2]*st[2],xt=L(ht.map((Z,Dt)=>Z-st[Dt]*ot)),pt=($*$+tt*tt-j*j)/(2*tt),yt=Math.sqrt(Math.max(0,$*$-pt*pt)),Pt=k.map((Z,Dt)=>Z+st[Dt]*pt+xt[Dt]*yt),Ot=k.map((Z,Dt)=>Z+st[Dt]*tt);O(V,R.u,L(H(Y,k)),L(H(Pt,k))),O(V,R.l,L(H(q,Y)),L(H(Ot,Pt))),F(V,R.u,k),F(V,R.l,Pt);for(let Z of[R.f,R.t])for(let Dt=0;Dt<3;Dt++)V[Z*12+Dt*4+3]+=Ot[Dt]-q[Dt]}),V}}let l=f=>{let x=Math.hypot(f[0],f[1],f[2])||1;return[f[0]/x,f[1]/x,f[2]/x]},u=(f,x,S)=>l(f.map((w,T)=>w+(x[T]-w)*S));function p(f,x){let S=r(x,"move"),w=Object.assign({},f),T=Math.PI/180;for(let[C,U]of[["L",1],["R",-1]])w["a"+C]=u([U*.2,-.97,.05],f["a"+C],S.arm),w["f"+C]=u([U*.05,-.96,.27],f["f"+C],S.arm);w.sp=u([0,1,0],f.sp,S.body),w.ch=u([0,1,0],f.ch,S.body),w.hy=(f.tw||0)+((f.hy||0)-(f.tw||0))*S.turn;let _=S.head*T,m=w.hy;w.hd=l(f.hd.map((C,U)=>C+[Math.sin(m),0,Math.cos(m)][U]*Math.tan(_)));{let C=Math.hypot(w.hd[0],w.hd[2]),U=Math.atan2(C,w.hd[1]),z=26*T,P=z*Math.tanh(U/z),b=C>1e-4?Math.sin(P)/C:0;w.hd=[w.hd[0]*b,Math.cos(P),w.hd[2]*b]}return w}let h=f=>Math.atan2(Math.sin(f),Math.cos(f)),d=(f,x,S)=>{let w=Object.assign({},f);for(let T in x){let _=x[T],m=f[T];w[T]=Array.isArray(_)?Array.isArray(m)?l(m.map((C,U)=>C+(_[U]-C)*S)):_:typeof m=="number"||m==null?(m||0)+(T==="hy"||T==="pt"||T==="tw"?h(_-(m||0)):_-(m||0))*S:_}return w},g={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},A=null;function v(f,x,S){let w=i.LightActs,T=r(x,"move"),_=w.secs("wait"),m=1.6,C=(S*T.tempo+40-T.late)%(_+m),U=Math.min(1,C/1.2,Math.max(0,_-C)/1.2);if(U<=0)return f;let z=U*U*(3-2*U),P=w.at("wait",C),b=Object.assign({},f);A=A||w.at("wait",0);for(let I in g){let N=z*g[I]*(I==="sp"||I==="ch"?T.body:I==="hd"?1:T.arm);b[I]=l(f[I].map((B,F)=>B+(P[I][F]-A[I][F])*N))}return b.hy=(f.hy||0)+.5*Math.tanh(h(P.hy-A.hy)*T.turn/.5)*z,b.tw=(f.tw||0)+h(P.tw-A.tw)*z*T.body*.6,b}i.LightPeople={TABLE:s,get:r,scales:o,legs:a,shaper:c,move:p,blend:d,sway:v},typeof Dl<"u"&&Dl.exports&&(Dl.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var jd=In((zw,Bl)=>{(function(i){"use strict";let e=Math.PI*2,n=(f,x,S)=>Math.max(x,Math.min(S,f)),s=f=>(f=n(f,0,1),f*f*(3-2*f)),r=["L","R"],o={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},a=f=>({o:f,x:[[0,-f.l,0],[0,-2*f.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(f,x)=>({wear:x||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:a(Object.assign({},o.hair,{l:o.hair.l*(f||1)})),cloth:a(o.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(f,x)=>{let S=Math.cos(x),w=Math.sin(x),T=f[1]*S-f[2]*w;f[2]=f[1]*w+f[2]*S,f[1]=T};function u(f,x,S,w){let T=Math.max(1,Math.ceil(w/.006)),_=w/T,m=e*o.f,C=x.on&&x.v>.8?n(x.load,0,4)-1:0,U=x.tired||0;for(let N=0;N<T;N++)f.sv+=(C*9.8-m*m*f.s-2*o.z*(1-U*.3)*m*f.sv)*_,f.s+=f.sv*_,f.h+=(f.s-f.h)*(1-Math.exp(-_/.045));let z=Math.PI/180,P=n(f.s,-.035,.045),b=n(f.h,-.035,.045),I=1+U*.4;l(S.ch,P*o.chest*I*z),l(S.hd,b*o.nod*I*z);for(let N of r)S["f"+N][1]-=P*o.arm;return f.br=-P*o.sh,S}function p(f,x,S,w,T){let _=f.o,m=_.l;f.a||(f.a=x.slice());let C=Math.max(1,Math.ceil(T/.008)),U=T/C,z=f.a,P=0;for(let b=0;b<3;b++)P=Math.max(P,Math.abs(x[b]-z[b]));if(P>.5){f.a=x.slice();return}f.w||(f.w=f.x.map(b=>b.map((I,N)=>I+z[N])));for(let b=1;b<=C;b++){let I=x.map((B,F)=>z[F]+(B-z[F])*b/C),N=I;for(let B=0;B<2;B++){let F=f.w[B],O=f.v[B],H=F.slice();for(let L=0;L<3;L++){let V=I[L]-(L===1?m*(B+1):0),y=(L===1?-9.8:0)+S[L]*_.drag*(1+B*.35)-w[L]-_.c*O[L]-_.k*(F[L]-V);O[L]+=y*U,F[L]+=O[L]*U}let W=Math.hypot(F[0]-N[0],F[1]-N[1],F[2]-N[2])||1;if(W>m)for(let L=0;L<3;L++)F[L]=N[L]+(F[L]-N[L])*m/W;for(let L=0;L<3;L++)O[L]=n((F[L]-H[L])/U,-9,9);N=F}}f.a=x.slice();for(let b=0;b<2;b++)for(let I=0;I<3;I++)f.out[b][I]=f.w[b][I]-x[I]+(I===1?m*(b+1):0)}let h=(f,x)=>f>0?x*Math.tanh(f/x):f;function d(f,x,S){f.out.forEach((w,T)=>{let _=f.o.l/.17*(T+1),m=w[0]*x+w[2]*S,C=w[0]*S-w[2]*x,U=h(m,.022*_),z=Math.sign(C)*h(Math.abs(C),.055*_);w[0]=U*x+z*S,w[2]=U*S-z*x,w[1]=h(w[1],.03*_+.6*Math.max(0,-U))})}let g={max:.075,half:45,idle:1.1,wave:[3,3.2]};function A(f,x,S,w){let T=Math.max(S,g.idle),_=Math.hypot(x[0],x[2]),m=Math.min(1,w*6),C=f.flow;if(_>.05){C[0]+=(x[0]/_-C[0])*m,C[1]+=(x[2]/_-C[1])*m;let z=Math.hypot(C[0],C[1])||1;C[0]/=z,C[1]/=z}C[2]=(C[2]+w*(g.wave[0]+g.wave[1]*T)/Math.sqrt(f.wear.topW))%(e*100);let U=z=>g.max*T*T/(T*T+g.half*z);f.flap[0]+=(U(f.wear.topW)-f.flap[0])*m,f.flap[1]+=(U(f.wear.legW)*.8-f.flap[1])*m,f.flap[2]=n(f.cloth.out[1][1]*.4,-.02,.025)/f.wear.topW}function v(f,x,S,w,T,_){if(!T)return f;let m=x.v*(x.size||1),C=Math.sin(w),U=Math.cos(w),z=x.wf==null?m:x.wf,P=x.ws||0,b=Math.hypot(z,P),I=b*z,N=b*P,B=[-C*I+U*N,.1*I,-U*I-C*N],F=(x.acc||0)*5.4,O=x.al||0,H=[C*F+U*O,0,U*F-C*O],W=f.tm=(f.tm||Math.random()*9)+T,L=b*b*.055*(Math.sin(W*31)+.6*Math.sin(W*47+1));if(B[1]+=L,B[0]+=U*L*.6,B[2]-=C*L*.6,p(f.hair,S.hea,B,H,T),d(f.hair,C,U),p(f.cloth,S.pel,B,H,T),A(f,B,b,T),_===0)return f;let V=x.tired||0,y=x.slope||0,M=n(x.load||0,0,4)/3.4,E=x.on&&m>.5?1:0;return r.forEach((R,D)=>{let k=x.f[R],Y=k.g&&E,q=k.s||0,K=k.u||0,$=f.act[R],j=f.sh[R],nt=(xt,pt,yt)=>s((yt-xt)/(pt-xt)),J=1+.3*Math.max(0,x.acc),tt=E?Y?[M*(1.05-nt(.4,.95,q))*J+Math.max(0,-y)*2.5,.6*(1-nt(.1,.6,q)),M*(.35+.75*nt(.15,.55,q))*J+Math.max(0,y)*2.5]:[.3*nt(.6,.85,K)+.2*(1-nt(.1,.4,K)),.85*nt(.6,.85,K),.35*nt(.8,1,K)]:[x.set*.6,x.set*.3,x.set*.6];for(let xt=0;xt<3;xt++){let pt=n(tt[xt],0,1.15);$[xt]+=(pt-$[xt])*(1-Math.exp(-T/(pt>$[xt]?.022:.05)))}if(Y&&!f.was[R]){let xt=o.shake[2]*n(m/6.5,0,1.2)*(1+V*.25-y*2);j[1]-=xt,j[3]-=xt*.8}f.was[R]=Y;let st=Math.max(1,Math.ceil(T/.004)),ht=T/st;for(let xt=0;xt<st;xt++)for(let pt of[0,2]){let yt=pt?$[2]:Math.max($[0],$[1]),Pt=e*(o.shake[0]+4*yt);j[pt+1]+=(-Pt*Pt*j[pt]-2*(o.shake[1]+.2*yt)*Pt*j[pt+1])*ht,j[pt]+=j[pt+1]*ht}let ot=_??1;for(let xt=0;xt<3;xt++){let pt=f.mu[D*4+xt],yt=j[xt===2?2:0]*ot;pt[0]=o.bulge[xt]*$[xt]*ot,pt[1]=C*yt*-.35,pt[2]=yt,pt[3]=U*yt*-.35}}),f}i.LightWeight={create:c,body:u,soft:v,P:o,F:g},typeof Bl<"u"&&Bl.exports&&(Bl.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var Jd=In((Ow,Nl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,c=.052,l=(n+s)*.999,u=.62,p=(C,U,z)=>Math.max(U,Math.min(z,C)),h=(C,U,z)=>C+(U-C)*z,d=C=>(C=p(C,0,1),C*C*(3-2*C)),g=C=>(C%1+1)%1;function A(C,U){let z=0;for(;z<C.length-2&&C[z+1][0]<=U;)z++;let P=C[z],b=C[z+1],I=C[z-1]||[2*P[0]-b[0],P[1]],N=C[z+2]||[2*b[0]-P[0],b[1]],B=b[0]-P[0],F=p((U-P[0])/B,0,1),O=(b[1]-I[1])/(b[0]-I[0])*B,H=(N[1]-P[1])/(N[0]-P[0])*B,W=F*F,L=W*F;return(2*L-3*W+1)*P[1]+(L-2*W+F)*O+(-2*L+3*W)*b[1]+(L-W)*H}let v={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},f=C=>.36+.24*C,x=(C,U)=>({ph:.1,k:0,v:0,SL:.6,size:U||1,st:Object.assign({},v,C),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(C,U,z,P){U=Math.max(0,U)/C.size,C.v=U,C.k+=((U>.12?1:0)-C.k)*(1-Math.exp(-z/.22)),C.slope+=((P||0)-C.slope)*(1-Math.exp(-z/.3)),C.SL=f(U)*C.st.len*(1-.5*Math.abs(C.slope));let b=C.ph;C.ph+=U*z/(2*C.SL),C.hit="";for(let[I,N]of[["right",0],["left",.5]])g(C.ph+N)<g(b+N)&&(C.hit=I)}let w=C=>C<.09?-17*(1-d(C/.09)):C<.36?0:52*Math.pow(d((C-.36)/.36),1.15);function T(C,U){let z=U*t;return z<0?[C-c+c*Math.cos(z)+o*Math.sin(z),o*Math.cos(z)-c*Math.sin(z)]:[C+a-a*Math.cos(z)+o*Math.sin(z),a*Math.sin(z)+o*Math.cos(z)]}function _(C,U,z,P){let b=C-z,I=P-U,N=Math.hypot(b,I);return N=p(N,.3,l),{th:(Math.atan2(b,I)+Math.acos(p((n*n+N*N-s*s)/(2*n*N),-1,1)))/t,kn:180-Math.acos(p((n*n+s*s-N*N)/(2*n*s),-1,1))/t}}function m(C,U){let z=C.st,P=C.k,b=g(C.ph),I=2*C.SL,N=C.slope,B=Math.cos(e*b),F=U||0,O=h(.862,.853+.021*z.bounce*Math.cos(e*2*(b-.31))-Math.max(0,N)*.05,P),H=.085*z.twist*P*Math.cos(e*(b-.98)),W=-H*.9,L=z.sp+2.2*P+N*40,V=L*.6-1.2*F,y=-.017*P*Math.sin(e*(b+0)),M=.05*P*Math.sin(e*(b-.04)),E={w:-1,hy:0,ph:b,amp:1,roll:0,pt:H,tw:W,pdrop:-M,px:0},R=(q,K)=>[q,-Math.cos(K),Math.sin(K)],D=O-.03,k=.5*u*I*.98;C.load=1;for(let[q,K,$]of[["R",-1,0],["L",1,.5]]){let j=g(b+$),nt=-Math.sin(H)*r*K-.03*Math.sin(L*t),J=C.f[q],tt,st,ht,ot=Z=>{let Dt=w(Z),Wt=T(k-Z*I-.035,Dt),Jt=N*Wt[0];return Object.assign(_(Wt[0],Wt[1]+Jt,nt,D),{b:Dt})};if(J.g=j<u,j<u){let Z=ot(j);tt=Z.th,st=Z.kn,ht=Z.b,J.s=j/u}else{let Z=(j-u)/(1-u),Dt=ot(u),Wt=ot(u-.03),Jt=ot(0),At=T(k-.035,-17),ve=(Dt.kn-Wt.kn)/.03*(1-u),jt=(Dt.th-Wt.th)/.03*(1-u),kt=Math.max(60,Dt.kn+14)+Math.max(0,N)*90;st=A([[-.12,Dt.kn-ve*.12],[0,Dt.kn],[.32,kt],[.55,kt*.78],[.8,h(kt,Jt.kn,.72)],[1,Jt.kn],[1.1,Jt.kn+2]],Z),tt=A([[-.12,Dt.th-jt*.12],[0,Dt.th],[.32,h(Dt.th,Jt.th+6,.62)],[.62,Jt.th+6+Math.max(0,N)*60],[.85,Jt.th+3],[1,Jt.th],[1.1,Jt.th-2]],Z),ht=h(h(Dt.b,4,d(Z/.5)),-17,d((Z-.45)/.5)),J.s=1,J.u=Z}let xt=_(-.02+K*.012,o,nt,D);tt=h(xt.th,tt,P),st=h(xt.kn,st,P),ht=h(0,ht,P);let pt=ht*t-Math.atan(N)*(j<u?1:.5);E["t"+q]=R(K*h(.03,-.045,P)-y*.4,tt*t),E["s"+q]=R(K*-.012*P-y*.4,(tt-st)*t),E["d"+q]=[Math.sin(K*.09)*Math.cos(pt),-Math.sin(pt),Math.cos(pt)];{let Z=j<u?1-d((ht-2)/-6):1-d((j-u)/.12),Dt=E["d"+q];E["e"+q]=[h(Dt[0],K*.09,Z),h(Dt[1],N,Z),h(Dt[2],1,Z)]}E["p"+q]=0,E["y"+q]=K*.09;let yt=Math.cos(e*(j-.52)),Pt=(yt>0?17:21)*yt*z.arm*P-3,Ot=14+z.elbow+(yt>0?17:5)*yt*P*z.arm+3;E["a"+q]=[K*(.15+z.out),-Math.cos(Pt*t),Math.sin(Pt*t)],E["f"+q]=[K*-.02,-Math.cos((Pt+Ot)*t),Math.sin((Pt+Ot)*t)],E["g"+q]=.01*yt*P}E.br=F*.35,E.lo=-O,E.sp=[y,Math.cos(L*t),Math.sin(L*t)],E.ch=[-y*.9,Math.cos(V*t),Math.sin(V*t)];let Y=z.hd+1.2*P*Math.cos(e*2*(b-.1));return E.hd=[y*.3,Math.cos(Y*t),Math.sin(Y*t)],E}i.LightGait={create:x,step:S,pose:m,stepLen:f,SD:u},typeof Nl<"u"&&Nl.exports&&(Nl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var lo=In((qw,kl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof kl<"u"&&kl.exports,s=n?Rl():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function o(B,F){let O=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(B,F)}finally{Object.assign(s.L,O)}}let a=(B,F,O)=>Math.max(F,Math.min(O,B)),c=(B,F,O)=>B+(F-B)*O,l=B=>(B=a(B,0,1),B*B*(3-2*B)),u=B=>(B%1+1)%1,p=(B,F)=>1-Math.exp(-B/F);function h(B,F,O,H,W){let L=2/H,V=L*W,y=1/(1+V+.48*V*V+.235*V*V*V),M="~"+F,E=B[F]-O,R=((B[M]||0)+L*E)*W;B[M]=((B[M]||0)-L*R)*y,B[F]=O+(E+R)*y}let d=(B,F,O)=>B.map((H,W)=>H+F[W]*(O??1)),g=(B,F)=>B.map((O,H)=>O-F[H]),A=(B,F)=>B[0]*F[0]+B[1]*F[1]+B[2]*F[2],v=B=>Math.hypot(B[0],B[1],B[2]),f=B=>{let F=v(B)||1;return B.map(O=>O/F)},x=(B,F)=>[B[1]*F[2]-B[2]*F[1],B[2]*F[0]-B[0]*F[2],B[0]*F[1]-B[1]*F[0]],S=(B,F,O)=>B.map((H,W)=>H+(F[W]-H)*O);function w(B,F){F=u(F);let O=B.length,H=O-1;for(let J=0;J<O;J++)B[J][0]<=F&&(H=J);F<B[0][0]&&(H=O-1);let W=J=>{let tt=Math.floor(J/O),st=B[(J%O+O)%O];return[st,st[0]+tt]},[L,V]=W(H),[y,M]=W(H+1),[E,R]=W(H-1),[D,k]=W(H+2),Y=F<V?F+1:F,q=M-V,K=(Y-V)/q,$=K*K,j=$*K,nt=[];for(let J=1;J<L.length;J++){let tt=(L[J]-E[J])/(V-R),st=(y[J]-L[J])/q,ht=(D[J]-y[J])/(k-M),ot=(yt,Pt,Ot,Z)=>yt*Pt<=0?0:(Ot+Z)*3/((2*Z+Ot)/yt+(Z+2*Ot)/Pt),xt=ot(tt,st,V-R,q)*q,pt=ot(st,ht,q,k-M)*q;nt.push((2*j-3*$+1)*L[J]+(j-2*$+K)*xt+(-2*j+3*$)*y[J]+(j-$)*pt)}return nt}function T(B,F,O,H,W){let L=g(F,B),V=f(L),y=a(v(L),Math.abs(O-H)+.02,(O+H)*.9995),M=(O*O+y*y-H*H)/(2*O*y),E=Math.sqrt(Math.max(0,1-M*M)),R=f(g(W,V.map(q=>q*A(W,V)))),D=d(V.map(q=>q*M),R,E),k=D.map(q=>q*O),Y=V.map(q=>q*y);return[D,f(g(Y,k))]}let _=(B,F,O)=>{let H=[Math.cos(F),O||0,-Math.sin(F)];return f(g(H,B.map(W=>W*A(B,H))))};function m(B,F,O){let H=f(B.sp),W=f(B.ch),L=_(W,B.tw||0,-(B.pdrop||0)*.5),V=x(L,W),y=Math.max(0,O[1]+.25);return d(d(d(d(H.map(M=>M*r.lo),W,r.up),L,(r.sh-y*.022)*F),W,-.034+y*.05+(B.br||0)*.02),V,B[F>0?"gL":"gR"]||0)}function C(B,F){let O=f([Math.cos(B.pt||0),B.pdrop||0,-Math.sin(B.pt||0)]);return d(O.map(H=>H*r.hip*F),f(B.sp),-.03)}function U(B,F,O,H){let W=f(g(O,[F*.15,.35,0])),L=W;for(let V=0;V<4;V++)[W,L]=T(m(B,F,W),O,r.ua,r.fa,H);return[W,L]}function z(B,F,O){if(O<=0)return B;if(O>=1)return F;let H=Object.assign({},B);for(let W in F){let L=B[W],V=F[W];H[W]=Array.isArray(V)?Array.isArray(L)?f(S(L,V,O)):V:typeof V=="number"?c(typeof L=="number"?L:V,V,O):V}return H}let P=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,b=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function I(B){let F=B.size||1,O=B.off||[0,0,0],H=B.tip||0,W=B.bank||0,L=Math.atan(B.slope||0),V=B.yaw||0,y=B.at||[0,0,0],M=Math.cos(H),E=Math.sin(H),R=Math.cos(W),D=Math.sin(W),k=Math.cos(L),Y=Math.sin(L),q=Math.cos(V),K=Math.sin(V),$=j=>{let[nt,J,tt]=j;return[J,tt]=[J*M-tt*E,J*E+tt*M],[nt,J]=[nt*R+J*D,J*R-nt*D],[J,tt]=[J*k+tt*Y,tt*k-J*Y],[nt*q+tt*K,J,tt*q-nt*K]};return{dir:$,pt:j=>d($([(j[0]+O[0])*F,(j[1]+O[1])*F,(j[2]+O[2])*F]),y)}}function N(B,F){let O=o({q:B,yaw:0,lo:0,bank:0},[0,0,0]),H={};for(let W in O)H[W]=b.test(W)?F.pt(O[W]):P.test(W)?F.dir(O[W]):O[W];return H}i.TriCore={D:t,TAU:e,L:r,clamp:a,mix:c,ss:l,cyc:u,ease:p,soft:h,add:d,sub:g,dot:A,len:v,norm:f,cross:x,lerp:S,loop:w,reach:T,arm:U,hip:C,shoulder:m,blend:z,frame:I,place:N,joints:o},n&&(kl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var s0=In((Qw,Hl)=>{(function(i){"use strict";let t=typeof Hl<"u"&&Hl.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},o={frame:1,muU:1,muL:1,fat:1,low:0},a=51.5,c=159,l=(T,_)=>{let m=n[_],C=T.frame*T.frame,U=r[_]?T.muU:T.muL,z=Math.max(.25,T.fat*(1+T.low*s[_]));return[m[0]*C,m[1]*U,m[2]*z,m[3]*(.75+.25*C)]},u=T=>T.reduce((_,m)=>_+m,0),p=T=>T[0]*e.bone+T[1]*e.mus+T[2]*e.fat+T[3]*e.org,h=T=>{T=Object.assign({},o,T);let _={};for(let m in n)_[m]=Math.sqrt(u(l(T,m))/u(n[m]))*(m==="hi"&&T.pel||1);return _},d={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},g={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},A={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},v=[.4151,.5754,.4559,.3612,.4416];function f(T){T=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},o,T);let _=T.H/c,m={nk:1,tor:T.tor,arm:T.arm,leg:T.leg,shin:T.leg*T.shin},C={},U=[0,0,0,0],z=0,P=0,b=g[T.sex],I=A[T.sex]||v;for(let E in d){let[R,D,k]=d[E],Y=b?b[E]:R,q=D?D.split(" "):null,K=q?q.map(tt=>l(T,tt)):[[.15,.25,.12,.48]],$=q?q.map(tt=>n[tt]):K,j=u($.map(p)),nt=(E==="head"?Math.pow(_,1.05):_*_*_)*m[k]*(E==="trunk"?.6+.4*T.sh:1),J=a*Y/100*nt*u(K.map(p))/j;C[E]=J,z+=J,[e.bone,e.mus,e.fat,e.org].forEach((tt,st)=>{let ht=a*Y/100*nt*u(K.map(ot=>ot[st]))*tt/j;U[st]+=ht,st===1&&(E==="thigh"||E==="shank")&&(P+=ht)})}let N=.353*T.leg,B=.415*T.leg*T.shin,F=.101,O=.47*T.tor,H=T.H/100/(1.59+(N+B-.768)+(O-.47)),W=(F+B+N)*H,L=W+O*H,V={head:L+.17*H,trunk:L-I[0]*(O+.03)*H,upperArm:L-(.05+I[1]*.22*T.arm)*H,foreArm:L-(.05+.22*T.arm+I[2]*.215*T.arm)*H,hand:L-(.05+.435*T.arm+.05)*H,thigh:W-I[3]*N*H,shank:(F+B*(1-I[4]))*H,foot:.04},y=0;for(let E in C)y+=C[E]*V[E];let M=P/(.55*_);return{mass:z,height:T.H/100,bmi:z/Math.pow(T.H/100,2),com:y/z,leg:W,radius:.19*_*T.sh,fat:U[2]/z,muscle:U[1]/z,power:M/z,parts:C,tissue:{bone:U[0],muscle:U[1],fat:U[2],other:U[3]}}}let x=f({}).power,S=T=>{let _=f(T);return _.power/=x,_},w={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:o,girths:h,body:S,MADE:w,DEN:e},t&&(Hl.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var r0=In((jw,Gl)=>{(function(i){"use strict";let t=typeof Gl<"u"&&Gl.exports,e=t?lo():i.TriCore,{clamp:n,cyc:s,loop:r,ss:o}=e,a=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=a.length,l=.37,u={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},p=3.2,h=(S,w)=>S<w?S/w*l:l+(S-w)/(1-w)*(1-l),d=(S,w,T)=>r(u[S],h(s(w),T))[0]/p,g=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function A(S,w,T,_){_=_||{};let m=w.v*(w.size||1),C=w.on&&m>.5?o((m-.5)/1.8):0,U=n(.62+.13*m,.6,1.5)*.92,z=n((_.acc||0)/4,-1,1),P=_.slope||0;for(let[b,I]of[["R",0],["L",.5]]){let N=s(w.ph+I),B=w.sd||.3,F=N>.8||N<.2?U:.55+.45*U,O=S.act[b],H=M=>d(M,N,B)*F,W=Math.cos(e.TAU*(N-.29)),L=-Math.sin(e.TAU*(N-.29)),V=N<B?Math.sin(Math.PI*N/B):0,y=[H("glut")*(1+.4*Math.max(0,z)+2.5*Math.max(0,P)),H("quad")*(1+.35*Math.max(0,-z)+1.5*Math.abs(P)),H("ham")*(1+.3*Math.max(0,z)),H("calf")*(1+.35*Math.max(0,z)+1.8*Math.max(0,P)),H("shin"),H("psoas")*(1+.3*Math.max(0,z)),.12+.38*U*Math.max(0,L-.3*W),.12+.45*U*Math.max(0,-L+.3*W),.28+.18*U*Math.max(0,W),.1+.25*U*Math.max(0,-L),.18+.4*U*V,.15+.35*U*Math.max(0,Math.sin(e.TAU*N))];for(let M=0;M<c;M++){let E=n(y[M],0,1)*C+.04*(1-C);O[M]+=(E-O[M])*(1-Math.exp(-T/(E>O[M]?.02:.045)))}}return S}let v=(S,w)=>{for(let T of["L","R"])for(let _=0;_<c;_++)S.act[T][_]+=(.04-S.act[T][_])*(1-Math.exp(-w/.15))},f=(S,w,T)=>{let _=n(1-Math.abs(S-w)/T,0,1);return _*_*(3-2*_)};function x(S,w,T,_,m,C){let U=Math.abs(S),z=o(_*1.1+.4),P=o(-_*1.1+.4);if(/UpperLeg$/.test(C)&&w<.8){let b=(.868-w)/.353,I=f(b,.55,.52);return z>P?[1,I*z]:[2,I*P]}if(/LowerLeg$/.test(C)){let b=(.515-w)/.415;return P>z*.9?[3,f(b,.3,.42)*P]:[4,f(b,.36,.4)*z]}if(/^hips$|UpperLeg$/.test(C))return _<0?[0,f(w,.865,.11)*P]:[5,f(w,.86,.09)*z*(U>.03?1:.3)];if(/UpperArm$/.test(C)){let b=(U-.109)/.22;return b<.32?[_>0?6:7,f(b,.1,.34)]:m>-.1&&_>-.3?[8,f(b,.62,.38)]:[9,f(b,.58,.42)]}return/Shoulder$/.test(C)?[_>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(C)?_<-.25?[10,f(w,1.12,.2)*P*(U<.11?1:.5)]:U>.055?[11,f(w,1.05,.12)]:[11,.35*f(w,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:a,N:c,EMG:u,at:d,create:g,step:A,rest:v,where:x},t&&(Gl.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var o0=In((Jw,Vl)=>{(function(i){"use strict";let t=typeof Vl<"u"&&Vl.exports,e=t?lo():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:c,cyc:l,ease:u,soft:p,add:h,sub:d,norm:g,lerp:A,reach:v,arm:f}=e,x={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,w=78*n,T=.012,_=.105,m=.336,C=.268,U=.405,z=.575,P=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([j,nt])=>j/nt),b=j=>j,I=(j,nt)=>15+18*Math.cos(s*(j-.75))+(nt?nt.heel:0),N=(j,nt)=>[0,S*Math.cos(s*j),S*Math.sin(s*j)].map((J,tt)=>J+nt[tt]),B=(j,nt,J)=>{let tt=nt*n,st=[Math.sin(J)*Math.cos(tt),-Math.sin(tt),Math.cos(J)*Math.cos(tt)],ht=[0,-Math.cos(tt),-Math.sin(tt)];return[h(h(j,st,-.098),ht,-(r.ank+T)),st]},F=(j,nt)=>180-Math.acos(o((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(j[1]-nt[1],j[2]-nt[2]),2))/(2*r.thigh*r.shin),-1,1))/n,O={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},H=(j,nt)=>{let J=tt=>[0,Math.cos(tt*n),Math.sin(tt*n)];j.sp=J(nt[0]),j.ch=J(nt[1]),j.hd=J(nt[2])},W=(()=>{let j={pt:0,tw:0,pdrop:0};H(j,O.lo);let nt=e.hip(j,1),J=.5,tt=1,st=xt=>{let pt=180;for(let yt=0;yt<60;yt++)pt=Math.min(pt,F([0,xt*Math.sin(w)+nt[1],-xt*Math.cos(w)+nt[2]],B(N(yt/60,[0,0,0]),I(yt/60),0)[0]));return pt};for(let xt=0;xt<40;xt++){let pt=(J+tt)/2;st(pt)>37?J=pt:tt=pt}let ht=[0,J*Math.sin(w),-J*Math.cos(w)],ot=Object.assign({},j);return H(ot,O.aero),{pel:ht,lo:h(ht,e.shoulder(j,1,[0,-.6,.8])),aero:h(ht,e.shoulder(ot,1,[0,-.9,.3]))}})();function L(j,nt,J,tt){let st=(J+tt)/(r.ua+r.fa),ht=.422*st,ot=-.3*st,xt=[.17,j[1]+ot,j[2]+Math.sqrt(ht*ht-ot*ot-.03*.03)],pt=h(nt,[-.03,-J*Math.cos(20*n),J*Math.sin(20*n)]);return{hood:xt,pad:pt,bar:h(pt,[-.03,.035,tt*.98])}}let V=Object.assign({crank:S,seat:h(W.pel,[0,-.098,-.015]),foot:_,wheel:m,bb:C},L(W.lo,W.aero,r.ua,r.fa)),y=(j,nt,J,tt,st)=>{j.G=Object.assign({},V,L(nt,J,tt,st))},M=(j,nt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},x,j),up:0,hover:0,stop:1,on:0,G:V,size:nt||1});function E(j,nt,J){let tt=Math.max(0,nt.v||0),st=(Ot,Z,Dt)=>p(j,Ot,Z,Dt*1.6,J);j.v=tt,j.w+=tt*J/m,j.gt-=J;let ht=Ot=>tt/(s*m*P[Ot])*60,ot=78*j.st.cad*(nt.stand>.5?.82:1),xt=96*j.st.cad;j.gt<=0&&(ht(j.g)>xt&&j.g<P.length-1?(j.g++,j.gt=.45):ht(j.g)<ot&&j.g>0&&(j.g--,j.gt=.45));let pt=tt<.35;st("stop",pt?1:0,.22);let yt=nt.coast||nt.air||pt,Pt=yt?0:ht(j.g)/60;if(yt){let Ot=pt?0:.25,Z=pt?1:.5,Dt=l((Ot-j.ph)/Z)*Z;j.cad=Math.min(j.cad+J*2,Dt<.004?0:Math.max(.12,Math.min(1.6,Dt*5))),j.ph+=Math.min(Dt,j.cad*J),Dt<.004&&(j.cad=0)}else st("cad",Pt,.12),j.ph+=j.cad*J;st("lean",o(nt.lean||0,0,1),.3),st("hover",nt.air?1:0,.1),st("up",o(Math.max(nt.stand||0,nt.air?.55:0),0,1),.22),st("on",yt?0:1,.2)}let R=j=>.07*j.st.sway*c(j.up)*j.on*Math.sin(s*j.ph)+.07*c(j.stop),D=j=>C/j.size;function k(j){let nt=R(j),J=Math.cos(nt),tt=Math.sin(nt),st=D(j);return ht=>{let ot=ht[0],xt=ht[1]+st;return[ot*J+xt*tt,xt*J-ot*tt,ht[2]]}}function Y(j){let nt=j.G,J=c(j.up),tt=c(j.lean)*(1-J),st=c(j.stop),ht=c(j.hover),ot={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(j.w*.05),pt:0,tw:0,gL:0,gR:0},xt=j.ph,pt=Math.sin(s*xt),yt=j.on,Pt=j.st,Ot=kt=>a(a(a(O.lo[kt],O.aero[kt],tt),O.up[kt],J),[16,24,4][kt],st)+(kt===2?Pt.head:0)+(kt<2?6*ht:0);H(ot,[Ot(0)+J*yt*2*Math.cos(s*2*xt),Ot(1),Ot(2)]),ot.pt=.035*yt*(1+J)*Math.cos(s*xt),ot.tw=-.03*yt*(1+1.6*J)*Math.cos(s*xt),ot.pdrop=.03*yt*pt*(1+J);let Z=D(j),Dt=h(W.pel,[0,Z,0]),Wt=[0,Z+W.pel[1]+.02+.022*Math.cos(s*2*(xt-.14))*yt-.05*ht,a(-.06,-.12,ht)],Jt=[.03,.845,.03],At=A(A(Dt,Wt,J),Jt,st);At[0]+=-.028*J*yt*pt,j.pel=At;let ve=k(j),jt=kt=>d(ve(kt),At);for(let[kt,Q,G]of[["R",-1,0],["L",1,.5]]){let at=l(xt+G),Mt=Q*.06,gt=a(I(at,Pt),14,1-yt)+7*J*yt+ht*4,Tt=jt(h(N(at,[0,0,0]),[Q*_,0,0])),[St,ft]=B(Tt,gt,Mt);if(Q>0&&st>0){let[_t,wt]=B([.2-At[0],T*0-At[1],.1-At[2]],2,.16);St=A(St,_t,st),St[1]+=.1*Math.sin(Math.PI*st),ft=g(A(ft,wt,st))}let[mt,bt]=v(e.hip(ot,Q),St,r.thigh,r.shin,[Q*(.05+Pt.knee)+Q*.03*J,.35,1]);ot["t"+kt]=mt,ot["s"+kt]=bt,ot["d"+kt]=ft,ot["e"+kt]=ft,ot["p"+kt]=0,ot["y"+kt]=Mt;let zt=A(nt.hood,nt.bar,tt);zt[1]+=.05*Math.sin(Math.PI*tt),j.hand=zt;let et=jt([Q*zt[0],zt[1],zt[2]]),dt=A([Q*.75,-1,-.3],[Q*.35,-1,.1],tt);[ot["a"+kt],ot["f"+kt]]=f(ot,Q,et,dt)}return ot.lo=-At[1],ot}let q=(j,nt,J)=>e.frame({size:nt.unit?1:j.size,off:J,bank:nt.bank,slope:nt.slope,yaw:nt.yaw,at:nt.at}),K=(j,nt,J)=>e.place(nt,q(j,J,j.pel||h(W.pel,[0,D(j),0])));function $(j,nt){let J=j.G,tt=k(j),st=q(j,nt),ht=j.size,ot=(Z,Dt,Wt)=>st.pt(tt([Z,Dt,Wt])),xt=m/ht,pt=xt-C/ht,yt={size:ht,radius:m,spin:j.w},Pt=J.hood[2]-.115,Ot=J.hood[1]-.045;yt.bb=ot(0,0,0),yt.rear=ot(0,pt,-U),yt.front=ot(0,pt,Math.max(z,(m+.27)/ht)),yt.seat=ot(0,J.seat[1],J.seat[2]),yt.nose=ot(0,J.seat[1]-.005,J.seat[2]+.16),yt.tail=ot(0,J.seat[1]+.012,J.seat[2]-.1),yt.tailL=ot(.068,J.seat[1]+.01,J.seat[2]-.085),yt.tailR=ot(-.068,J.seat[1]+.01,J.seat[2]-.085),yt.seatTop=ot(0,J.seat[1]*.8,J.seat[2]*.8),yt.headTop=ot(0,Ot-.05,Pt-.075),yt.headLow=ot(0,Ot-.17,Pt-.035),yt.stem=ot(0,Ot,Pt);for(let[Z,Dt]of[["L",1],["R",-1]]){let Wt=j.hand||J.hood;yt["wrist"+Z]=ot(Dt*Wt[0],Wt[1],Wt[2]),yt["bar"+Z]=ot(Dt*J.hood[0],Ot,Pt),yt["hood"+Z]=ot(Dt*J.hood[0],J.hood[1]-.02,J.hood[2]+.02),yt["lever"+Z]=ot(Dt*J.hood[0],J.hood[1]+.045,J.hood[2]+.075),yt["drop1"+Z]=ot(Dt*J.hood[0],J.hood[1]-.12,J.hood[2]-.005),yt["drop2"+Z]=ot(Dt*J.hood[0],J.hood[1]-.145,J.hood[2]-.12),yt["pad"+Z]=ot(Dt*J.pad[0],J.pad[1]-.035,J.pad[2]),yt["aero"+Z]=ot(Dt*J.bar[0],J.bar[1]-.03,J.bar[2]+.03),yt["tip"+Z]=ot(Dt*J.bar[0],J.bar[1]+.03,J.bar[2]+.1);let Jt=j.ph+(Dt>0?.5:0),At=N(Jt,[0,0,0]);yt["arm"+Z]=ot(Dt*.055,At[1],At[2]),yt["ped"+Z]=ot(Dt*_,At[1],At[2]),yt["pedal"+Z]=ot(Dt*(_+.045),At[1],At[2]),yt["bb"+Z]=ot(Dt*.055,0,0)}return yt.dir=Z=>st.dir(((Dt,Wt,Jt)=>[Z[0]*Wt+Z[1]*Jt,Z[1]*Wt-Z[0]*Jt,Z[2]])(0,Math.cos(R(j)),Math.sin(R(j)))),yt}i.TriBike={create:M,step:E,pose:Y,body:K,parts:$,GEOM:V,tune:y,TRUNK:O,STYLE:x,GEAR:P,pitch:I,bend:F,tilt:R},t&&(Vl.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var a0=In((Kw,Xl)=>{(function(i){"use strict";let t=typeof Xl<"u"&&Xl.exports,e=t?lo():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:c,cyc:l,ease:u,soft:p,add:h,norm:d,loop:g,arm:A,blend:v}=e,f={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},x=.13,S=y=>y<1.3?a(.4,.61,o((y-.7)/.6,0,1)):.61+(y-1.3)*.596,w=(y,M)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:M||1,st:Object.assign({},f,y)}),T=y=>{y.one||(y.one=1)};function _(y,M,E){let R=Math.max(0,M.v||0)/y.size,D=y.ph;p(y,"v",R,.6,E),p(y,"un",o(M.under||0,0,1),.6,E),p(y,"sp",y.v>.25||M.push>.05||y.one?1:0,.75,E),y.hit="",p(y,"push",M.push==null?o(y.v/1.3,0,1):o(M.push,0,1),.45,E),y.ph+=S(y.v)*y.st.rate*E,y.fp+=E*.55,Math.floor(y.ph)!==Math.floor(D)&&(y.hit="left",y.n++),Math.floor(y.ph+.5)!==Math.floor(D+.5)&&(y.hit="right",y.n++);let k=y.push>.08||y.one,Y=y.up;if((k||l(y.up)>.22)&&(y.up+=E*a(.42,.72,y.push)),Math.floor(y.up)!==Math.floor(Y)&&(y.one=0,k||(y.up=Math.floor(y.up))),y.kp+=y.un<.5?(y.ph-D)*3:E*a(1.1,2.1,y.push),y.un<.5){let q=y.ph*3-y.kp;y.kp+=(q-Math.round(q))*u(E,.4)}}let m=(r.ua+r.fa)/.475,C=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],U=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],z=[.785,1],P=.875,b=(y,M)=>y<M?y/M*.43:.43+(y-M)/(1-M)*.57,I=(y,M)=>y<.43?y/.43*M:M+(y-.43)/.57*(1-M),N=y=>o(.43-o((y.v-1.3)/.52,0,1)*.13+y.st.glide,.25,.55);function B(y,M,E,R,D,k){for(let[Y,q,K]of[["L",1,0],["R",-1,.5]]){let $=s*(M+K),j=(k||0)+E*Math.sin($),nt=Math.pow(.5+.5*Math.cos($+.35),1.4),J=4+R*nt,tt=j-J,st=24+11*Math.cos($),ht=D*.6,ot=(xt,pt)=>[q*xt+Math.sin(ht)*Math.sin(pt*n),-Math.cos(pt*n),Math.cos(ht)*Math.sin(pt*n)];y["t"+Y]=d(ot(-.045,j)),y["s"+Y]=d(ot(-.03,tt)),y["d"+Y]=d(ot(-.1,tt+st)),y["e"+Y]=d(ot(-.1,tt+st-6)),y["p"+Y]=0,y["y"+Y]=0}}let F=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function O(y,M){let E=y.st,R=F(),D=N(y),k=I(P,D),Y=o((y.v-.7)/1.1,0,1),q=l(y.ph),K=0,$=Math.floor(y.ph);if(E.breath)for(let[ht,ot]of[[1,0],[-1,.5]]){let xt=y.ph+ot,pt=Math.floor(xt-k+.5),yt=pt*2+(ht<0?-1:0),Pt=E.breath===2?ht===E.side:(yt%E.breath+E.breath)%E.breath===0,Ot=xt-pt-k+.085;Pt&&(K+=ht*(1-c((Math.abs(Ot)-.055)/.135)))}y.br=Math.abs(K);let j=(52+9*Math.abs(K))*E.roll,nt=Math.cos(s*(q-k));R.tw=j*n*nt,R.pt=25*n*E.roll*Math.cos(s*(q-k-.03)),R.hy=K*88*n,R.br=y.br*.6;let J=M.sight||0,tt=-12-E.head-48*J,st=-4-10*J;R.sp=[0,1,0],R.ch=[0,Math.cos(st*n),Math.sin(st*n)],R.hd=d([K*.03,Math.cos(tt*n*(1-.6*y.br)),Math.sin(tt*n*(1-.6*y.br))]);for(let[ht,ot,xt]of[["L",1,0],["R",-1,.5]]){let pt=b(l(q+xt),D),[yt,Pt,Ot,Z,Dt,Wt]=g(C,pt),Jt=e.shoulder(R,ot,[0,a(-.9,.7,c((Pt+.45)/.9)),0]),At=pt>.4&&pt<.7?1-Math.abs(pt-.55)/.15:0;R["g"+ht]=0,[R["a"+ht],R["f"+ht]]=A(R,ot,h(Jt,[ot*yt,Pt,Ot].map(ve=>ve*m)),[ot*Z*a(1,E.elbow,At),Dt,Wt])}return B(R,y.kp+.12,a(6,10,Y)*E.kick,a(17,30,Y)*E.kick,R.pt,11),R}function H(y){let M=F(),E=l(y.up),R=Math.sin(s*(E-.42))*a(2,5,y.push),D=-6-16*c((E-.45)/.2)*(1-c((E-.8)/.18));M.sp=[0,Math.cos(R*.6*n),Math.sin(R*.6*n)],M.ch=[0,Math.cos(-R*n),Math.sin(-R*n)],M.hd=[0,Math.cos(D*n),Math.sin(D*n)],M.pt=.05*Math.sin(s*y.kp);for(let[k,Y]of[["L",1],["R",-1]]){let[q,K,$,j,nt,J]=g(U,E),tt=e.shoulder(M,Y,[0,a(-.9,.9,c((K+.45)/.9)),0]);M["g"+k]=0,[M["a"+k],M["f"+k]]=A(M,Y,h(tt,[Y*q,K,$].map(st=>st*m)),[Y*j,nt,J])}return B(M,y.kp,a(7,14,y.push)*y.st.kick,a(22,46,y.push)*y.st.kick,0,1),M}function W(y){let M=F(),E=y.fp,R=Math.sin(s*E*.4);M.sp=[0,Math.cos(5*n),Math.sin(5*n)],M.ch=[.02*R,Math.cos(3*n),Math.sin(3*n)],M.hd=[0,1,-.03],M.br=.3*R,M.tw=.05*R;for(let[D,k,Y]of[["L",1,0],["R",-1,.08]]){let q=s*(E+Y),K=e.shoulder(M,k,[0,-.5,0]);M["g"+D]=0,[M["a"+D],M["f"+D]]=A(M,k,h(K,[k*(.19+.11*Math.sin(q)),-.2+.035*Math.cos(q),.27-.06*Math.sin(q)]),[k*.8,-.6,-.4])}for(let[D,k,Y]of[["L",1,0],["R",-1,.5]]){let q=s*(E*.9+Y),K=34+17*Math.sin(q),$=50+24*Math.cos(q-.3),j=(nt,J)=>d([k*nt,-Math.cos(J*n),Math.sin(J*n)]);M["t"+D]=j(.14,K),M["s"+D]=j(.02,K-$),M["d"+D]=j(.05,K-$+42+10*Math.sin(q)),M["e"+D]=M["d"+D],M["p"+D]=0,M["y"+D]=0}return M}function L(y,M){M=M||{};let E=c(y.sp),R=c(y.un),D=null;if(E>0&&R<1&&(D=O(y,M)),E>0&&R>0){let k=H(y);D=D?v(D,k,R):k}if(E<1){let k=W(y);D=D?v(k,D,E):k}return D.lay=E,D}function V(y,M,E){let R=M.lay==null?1:M.lay,D=c(y.un),k=a(82*n,a(6.5*n,0,D)+(E.pitch||0),R),Y=E.at||[0,0,0],q=E.unit?1:y.size,K=.008*Math.sin(s*2*y.ph)*R*(1-D),$=(a(-.62,-x,R)+K)*q*(1-D)+.015*Math.sin(s*y.fp*.4)*(1-R);return e.place(M,e.frame({size:q,tip:Math.PI/2-k,yaw:E.yaw,bank:E.bank,at:[Y[0],Y[1]+$,Y[2]]}))}i.TriSwim={create:w,step:_,pose:L,body:V,pull:T,rate:S,glide:N,crawl:O,STYLE:f,DEEP:x,REC:z,warp:b,unwarp:I},t&&(Xl.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var Mf=0,Qc=1,Af=2;var Wr=1,wf=2,tr=3,Vi=0,ze=1,Re=2,ps=0,er=1,jc=2,Jc=3,Kc=4,Ra=5;var ms=100,bf=101,Sf=102,Tf=103,Ef=104,Ia=200,Pa=201,Cf=202,Rf=203,Zc=204,$c=205,La=206,Da=207,If=208,Pf=209,Lf=210,Df=211,Bf=212,Nf=213,Ff=214,Zo=0,$o=1,ta=2,Xs=3,ea=4,na=5,Ws=6,ia=7,th=0,Uf=1,zf=2,ii=0,eh=1,nh=2,ih=3,sh=4,rh=5,oh=6,ah=7;var lh=300,vi=301,Xi=302,Yr=303,qr=304,sa=1e3,Zn=1001,ra=1002,Pe=1003,Ba=1004;var ch=1005;var on=1006,Of=1007;var yi=1008;var bn=1009,hh=1010,uh=1011,nr=1012,Na=1013,Sn=1014,Bn=1015,Xn=1016,Fa=1017,Ua=1018,gs=1020,fh=35902,dh=35899,ph=1021,mh=1022,Wn=1023,ti=1026,si=1027,gh=1028,za=1029,Wi=1030,Oa=1031;var ka=1033,Qr=33776,jr=33777,Jr=33778,Kr=33779,Ha=35840,Ga=35841,Va=35842,Xa=35843,Wa=36196,Ya=37492,qa=37496,Qa=37488,ja=37489,Zr=37490,Ja=37491,Ka=37808,Za=37809,$a=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,ll=37819,cl=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,$r=36285,gl=36286;var Cr=2300,oa=2301,Jo=2302,Gc=2303,Vc=2400,Xc=2401,Wc=2402;var kf=3200;var xh=0,Hf=1,Yn="",qe="srgb",Ui="srgb-linear",Rr="linear",we="srgb";var Ko=7680;var Gf=519,Vf=512,Xf=513,Wf=514,vh=515,Yf=516,qf=517,yh=518,_h=519,Qf=35044,Mh=35048;var Ah="300 es",Dn=2e3,Ir=2001;function Yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var qp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qp.Float16Array=Float16Array);function Qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){let i=Pr("canvas");return i.style.display="block",i}var Ju={},Ys=null;function wh(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function Jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=Jf(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Jf(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in Ju||(Ju[t]=!0,te(...i))}function Kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zf={[Zo]:Zo,[ta]:Ws,[ea]:ea,[Xs]:na,[$o]:$o,[Ws]:ta,[ia]:ia,[na]:Xs},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,aa=180/Math.PI;function to(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function jp(i,t){return(i%t+t)%t}function _c(i,t,e){return(1-e)*i+e*t}function xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Rh=class Rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var he=Rh,un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],p=n[s+3],h=r[o+0],d=r[o+1],g=r[o+2],A=r[o+3];if(p!==A||c!==h||l!==d||u!==g){let v=c*h+l*d+u*g+p*A;v<0&&(h=-h,d=-d,g=-g,A=-A,v=-v);let f=1-a;if(v<.9995){let x=Math.acos(v),S=Math.sin(x);f=Math.sin(f*x)/S,a=Math.sin(a*x)/S,c=c*f+h*a,l=l*f+d*a,u=u*f+g*a,p=p*f+A*a}else{c=c*f+h*a,l=l*f+d*a,u=u*f+g*a,p=p*f+A*a;let x=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=x,l*=x,u*=x,p*=x}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],p=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*p+c*d-l*h,t[e+1]=c*g+u*h+l*p-a*d,t[e+2]=l*g+u*d+a*h-c*p,t[e+3]=u*g-a*p-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),p=a(r/2),h=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*p+l*d*g,this._y=l*d*p-h*u*g,this._z=l*u*g+h*d*p,this._w=l*u*p-h*d*g;break;case"YXZ":this._x=h*u*p+l*d*g,this._y=l*d*p-h*u*g,this._z=l*u*g-h*d*p,this._w=l*u*p+h*d*g;break;case"ZXY":this._x=h*u*p-l*d*g,this._y=l*d*p+h*u*g,this._z=l*u*g+h*d*p,this._w=l*u*p-h*d*g;break;case"ZYX":this._x=h*u*p-l*d*g,this._y=l*d*p+h*u*g,this._z=l*u*g-h*d*p,this._w=l*u*p+h*d*g;break;case"YZX":this._x=h*u*p+l*d*g,this._y=l*d*p+h*u*g,this._z=l*u*g-h*d*p,this._w=l*u*p-h*d*g;break;case"XZY":this._x=h*u*p-l*d*g,this._y=l*d*p-h*u*g,this._z=l*u*g+h*d*p,this._w=l*u*p+h*d*g;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],p=e[10],h=n+a+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>p){let d=2*Math.sqrt(1+n-a-p);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-n-p);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+p-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*u,this.y=n+c*u+a*l-r*p,this.z=s+c*p+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mc.copy(this).projectOnVector(t),this.sub(Mc)}reflect(t){return this.sub(Mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;var rt=Ih,Mc=new rt,Ku=new un,Ph=class Ph{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],p=n[7],h=n[2],d=n[5],g=n[8],A=s[0],v=s[3],f=s[6],x=s[1],S=s[4],w=s[7],T=s[2],_=s[5],m=s[8];return r[0]=o*A+a*x+c*T,r[3]=o*v+a*S+c*_,r[6]=o*f+a*w+c*m,r[1]=l*A+u*x+p*T,r[4]=l*v+u*S+p*_,r[7]=l*f+u*w+p*m,r[2]=h*A+d*x+g*T,r[5]=h*v+d*S+g*_,r[8]=h*f+d*w+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],p=u*o-a*l,h=a*c-u*r,d=l*r-o*c,g=e*p+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return t[0]=p*A,t[1]=(s*l-u*n)*A,t[2]=(a*n-s*o)*A,t[3]=h*A,t[4]=(u*e-s*c)*A,t[5]=(s*r-a*e)*A,t[6]=d*A,t[7]=(n*c-l*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var ne=Ph,Ac=new ne,Zu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ui]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:Zu,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Zu,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var de=Zp();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Pr("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$p=0,qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=to(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wc(s[o].image)):r.push(wc(s[o]))}else r=wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var tm=0,bc=new rt,Ze=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=on,o=yi,a=Wn,c=bn,l=i.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=to(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=lh;Ze.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],p=c[8],h=c[1],d=c[5],g=c[9],A=c[2],v=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-A)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+A)<.1&&Math.abs(g+v)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,w=(d+1)/2,T=(f+1)/2,_=(u+h)/4,m=(p+A)/4,C=(g+v)/4;return S>w&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=m/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=_/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((v-g)*(v-g)+(p-A)*(p-A)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(v-g)/x,this.y=(p-A)/x,this.z=(h-u)/x,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var ue=Lh,ca=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ca=class Ca{constructor(t,e,n,s,r,o,a,c,l,u,p,h,d,g,A,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,p,h,d,g,A,v)}set(t,e,n,s,r,o,a,c,l,u,p,h,d,g,A,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=p,f[14]=h,f[3]=d,f[7]=g,f[11]=A,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*p,g=a*u,A=a*p;e[0]=c*u,e[4]=-c*p,e[8]=l,e[1]=d+g*l,e[5]=h-A*l,e[9]=-a*c,e[2]=A-h*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,d=c*p,g=l*u,A=l*p;e[0]=h+A*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=A+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,d=c*p,g=l*u,A=l*p;e[0]=h-A*a,e[4]=-o*p,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=A-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,d=o*p,g=a*u,A=a*p;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+A,e[1]=c*p,e[5]=A*l+h,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*l,g=a*c,A=a*l;e[0]=c*u,e[4]=A-h*p,e[8]=g*p+d,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*p+g,e[10]=h-A*p}else if(t.order==="XZY"){let h=o*c,d=o*l,g=a*c,A=a*l;e[0]=c*u,e[4]=-p,e[8]=l*u,e[1]=h*p+A,e[5]=o*u,e[9]=d*p-g,e[2]=g*p-d,e[6]=a*u,e[10]=A*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Di.crossVectors(n,_n),Di.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Di.crossVectors(n,_n)),Di.normalize(),So.crossVectors(_n,Di),s[0]=Di.x,s[4]=So.x,s[8]=_n.x,s[1]=Di.y,s[5]=So.y,s[9]=_n.y,s[2]=Di.z,s[6]=So.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],p=n[5],h=n[9],d=n[13],g=n[2],A=n[6],v=n[10],f=n[14],x=n[3],S=n[7],w=n[11],T=n[15],_=s[0],m=s[4],C=s[8],U=s[12],z=s[1],P=s[5],b=s[9],I=s[13],N=s[2],B=s[6],F=s[10],O=s[14],H=s[3],W=s[7],L=s[11],V=s[15];return r[0]=o*_+a*z+c*N+l*H,r[4]=o*m+a*P+c*B+l*W,r[8]=o*C+a*b+c*F+l*L,r[12]=o*U+a*I+c*O+l*V,r[1]=u*_+p*z+h*N+d*H,r[5]=u*m+p*P+h*B+d*W,r[9]=u*C+p*b+h*F+d*L,r[13]=u*U+p*I+h*O+d*V,r[2]=g*_+A*z+v*N+f*H,r[6]=g*m+A*P+v*B+f*W,r[10]=g*C+A*b+v*F+f*L,r[14]=g*U+A*I+v*O+f*V,r[3]=x*_+S*z+w*N+T*H,r[7]=x*m+S*P+w*B+T*W,r[11]=x*C+S*b+w*F+T*L,r[15]=x*U+S*I+w*O+T*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],p=t[6],h=t[10],d=t[14],g=t[3],A=t[7],v=t[11],f=t[15],x=c*d-l*h,S=a*d-l*p,w=a*h-c*p,T=o*d-l*u,_=o*h-c*u,m=o*p-a*u;return e*(A*x-v*S+f*w)-n*(g*x-v*T+f*_)+s*(g*S-A*T+f*m)-r*(g*w-A*_+v*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],p=t[9],h=t[10],d=t[11],g=t[12],A=t[13],v=t[14],f=t[15],x=e*a-n*o,S=e*c-s*o,w=e*l-r*o,T=n*c-s*a,_=n*l-r*a,m=s*l-r*c,C=u*A-p*g,U=u*v-h*g,z=u*f-d*g,P=p*v-h*A,b=p*f-d*A,I=h*f-d*v,N=x*I-S*b+w*P+T*z-_*U+m*C;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=(a*I-c*b+l*P)*B,t[1]=(s*b-n*I-r*P)*B,t[2]=(A*m-v*_+f*T)*B,t[3]=(h*_-p*m-d*T)*B,t[4]=(c*z-o*I-l*U)*B,t[5]=(e*I-s*z+r*U)*B,t[6]=(v*w-g*m-f*S)*B,t[7]=(u*m-h*w+d*S)*B,t[8]=(o*b-a*z+l*C)*B,t[9]=(n*z-e*b-r*C)*B,t[10]=(g*_-A*w+f*x)*B,t[11]=(p*w-u*_-d*x)*B,t[12]=(a*U-o*P-c*C)*B,t[13]=(e*P-n*U+s*C)*B,t[14]=(A*S-g*T-v*x)*B,t[15]=(u*T-p*S+h*x)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,p=a+a,h=r*l,d=r*u,g=r*p,A=o*u,v=o*p,f=a*p,x=c*l,S=c*u,w=c*p,T=n.x,_=n.y,m=n.z;return s[0]=(1-(A+f))*T,s[1]=(d+w)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(d-w)*_,s[5]=(1-(h+f))*_,s[6]=(v+x)*_,s[7]=0,s[8]=(g+S)*m,s[9]=(v-x)*m,s[10]=(1-(h+A))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ps.set(s[0],s[1],s[2]).length(),a=Ps.set(s[4],s[5],s[6]).length(),c=Ps.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zn.copy(this);let l=1/o,u=1/a,p=1/c;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=p,zn.elements[9]*=p,zn.elements[10]*=p,e.setFromRotationMatrix(zn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Dn,c=!1){let l=this.elements,u=2*r/(e-t),p=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),g,A;if(c)g=r/(o-r),A=o*r/(o-r);else if(a===Dn)g=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Ir)g=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn,c=!1){let l=this.elements,u=2/(e-t),p=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),g,A;if(c)g=1/(o-r),A=o/(o-r);else if(a===Dn)g=-2/(o-r),A=-(o+r)/(o-r);else if(a===Ir)g=-1/(o-r),A=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ca.prototype.isMatrix4=!0;var be=Ca,Ps=new rt,zn=new be,em=new rt(0,0,0),nm=new rt(1,1,1),Di=new rt,So=new rt,_n=new rt,tf=new be,ef=new un,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],p=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,nf=new rt,Ls=new un,ui=new be,To=new rt,br=new rt,sm=new rt,rm=new un,sf=new rt(1,0,0),rf=new rt(0,1,0),of=new rt(0,0,1),af={type:"added"},om={type:"removed"},Ds={type:"childadded",child:null},Sc={type:"childremoved",child:null},Tc=!0,Ec=!0,An=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new zi,n=new un,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ne}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Tc,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?To.copy(t):To.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(br,To,this.up):ui.lookAt(To,br,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(ui),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),p=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=t}};An.DEFAULT_UP=new rt(0,1,0);var rn=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let A of t.hand.values()){let v=e.getJointPose(A,n),f=this._getHandJoint(l,A);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(am)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},as={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=jp(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Cc(o,r,t+1/3),this.g=Cc(o,r,t),this.b=Cc(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=$f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return de.workingToColorSpace(Ke.copy(this),t),Math.round(pe(Ke.r*255,0,255))*65536+Math.round(pe(Ke.g*255,0,255))*256+Math.round(pe(Ke.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=qe){de.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(as),On.s===0&&(On.h=as.h),as.s===0&&(as.h=On.h);let n=_c(On.h,as.h,e),s=_c(On.s,as.s,e),r=_c(On.l,as.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new le;le.NAMES=$f;var Br=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new rt,fi=new rt,Rc=new rt,di=new rt,Bs=new rt,Ns=new rt,lf=new rt,Ic=new rt,Pc=new rt,Lc=new rt,Dc=new ue,Bc=new ue,Nc=new ue,Nr=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),fi.subVectors(n,e),Rc.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(fi),c=kn.dot(Rc),l=fi.dot(fi),u=fi.dot(Rc),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let h=1/p,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Dc.setScalar(0),Bc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),Nc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dc,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(Nc,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),fi.subVectors(t,e),kn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),kn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),Ns.subVectors(r,n),Ic.subVectors(t,n);let c=Bs.dot(Ic),l=Ns.dot(Ic);if(c<=0&&l<=0)return e.copy(n);Pc.subVectors(t,s);let u=Bs.dot(Pc),p=Ns.dot(Pc);if(u>=0&&p<=u)return e.copy(s);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(Bs,o);Lc.subVectors(t,r);let d=Bs.dot(Lc),g=Ns.dot(Lc);if(g>=0&&d<=g)return e.copy(r);let A=d*l-c*g;if(A<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ns,a);let v=u*g-d*p;if(v<=0&&p-u>=0&&d-g>=0)return lf.subVectors(r,s),a=(p-u)/(p-u+(d-g)),e.copy(s).addScaledVector(lf,a);let f=1/(v+A+h);return o=A*f,a=h*f,e.copy(n).addScaledVector(Bs,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sr),Co.subVectors(this.max,Sr),Fs.subVectors(t.a,Sr),Us.subVectors(t.b,Sr),zs.subVectors(t.c,Sr),!Fc(lm,Fs,Us,zs,Co)))return!1;Bi.subVectors(Us,Fs),Ni.subVectors(zs,Us),ls.subVectors(Fs,zs);let e=[0,-Bi.z,Bi.y,0,-Ni.z,Ni.y,0,-ls.z,ls.y,Bi.z,0,-Bi.x,Ni.z,0,-Ni.x,ls.z,0,-ls.x,-Bi.y,Bi.x,0,-Ni.y,Ni.x,0,-ls.y,ls.x,0];return Fc(e,Fs,Us,zs,Co)?(Ro.crossVectors(Bi,Ni),e=[Ro.x,Ro.y,Ro.z],Fc(e,Fs,Us,zs,Co)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Hn=new rt,Eo=new ni,Fs=new rt,Us=new rt,zs=new rt,Bi=new rt,Ni=new rt,ls=new rt,Sr=new rt,Co=new rt,Ro=new rt,cs=new rt,lm=[1,0,0,0,1,0,0,0,1];function Fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),l=e.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Ue=new rt,Io=new he,cm=0,He=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kp(t,this.array)}};var Fr=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=new ni,Tr=new rt,Uc=new rt,Oi=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Uc)),this.expandByPoint(Tr.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},um=0,Ln=new be,zc=new An,Os=new rt,Mn=new ni,Er=new ni,Jn=new rt,Po=new rt,Lo=new rt,ln=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yp(t)?Ur:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,Mn.min),Lo.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Po.addVectors(Mn.min,Er.min),Lo.addVectors(Mn.max,Er.max),Mn.expandByPoint(Po),Mn.expandByPoint(Lo)):(Mn.expandByPoint(Er.min),Mn.expandByPoint(Er.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Jn.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),Jn.add(Os)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new rt,c[U]=new rt;let u=new rt,p=new rt,h=new rt,d=new he,g=new he,A=new he,v=new rt,f=new rt;function x(U,z,P){l[U]=l[z]=l[P]=1,u.fromBufferAttribute(n,U),p.fromBufferAttribute(n,z),h.fromBufferAttribute(n,P),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,z),A.fromBufferAttribute(r,P),p.sub(u),h.sub(u),g.sub(d),A.sub(d);let b=1/(g.x*A.y-A.x*g.y);isFinite(b)&&(v.copy(p).multiplyScalar(A.y).addScaledVector(h,-g.y).multiplyScalar(b),f.copy(h).multiplyScalar(g.x).addScaledVector(p,-A.x).multiplyScalar(b),a[U].add(v),a[z].add(v),a[P].add(v),c[U].add(f),c[z].add(f),c[P].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let U=0,z=S.length;U<z;++U){let P=S[U],b=P.start,I=P.count;for(let N=b,B=Math.min(t.count,b+I);N<B;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let w=new rt,T=new rt,_=new rt,m=new rt;function C(U){_.fromBufferAttribute(s,U),m.copy(_);let z=a[U];w.copy(z),w.sub(_.multiplyScalar(_.dot(z))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),T.crossVectors(m,z);let b=T.dot(c[U])<0?-1:1;o.setXYZW(U,w.x,w.y,w.z,b)}for(let U=0,z=n.count;U<z;++U)l[U]&&C(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,c=new rt,l=new rt,u=new rt,p=new rt;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),A=t.getX(h+1),v=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,v),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,v),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,p=a.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let A=0,v=c.length;A<v;A++){a.isInterleavedBufferAttribute?d=c[A]*a.data.stride+a.offset:d=c[A]*u;for(let f=0;f<u;f++)h[g++]=l[d++]}return new He(h,u,p)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,p=l.length;u<p;u++){let h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let d=l[p];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],p=r[l];for(let h=0,d=p.length;h<d;h++)u.push(p[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new rt,fm=new rt,dm=new ne,Gn=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oc.subVectors(n,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dm.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pm=0,fs=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=to(),this.name="",this.type="Material",this.blending=er,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=$c,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mi=new rt,kc=new rt,Do=new rt,Bo=new rt,ua=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Bo.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=Bo.dot(this.direction),c=-Bo.dot(Do),l=Bo.lengthSq(),u=Math.abs(1-o*o),p,h,d,g;if(u>0)if(p=o*c-a,h=o*a-c,g=r*u,p>=0)if(h>=-g)if(h<=g){let A=1/u;p*=A,h*=A,d=p*(p+o*h+2*a)+h*(o*p+h+2*c)+l}else h=r,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;else h=-r,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;else h<=-g?(p=Math.max(0,-(-o*r+a)),h=p>0?-r:Math.min(Math.max(-r,-c),r),d=-p*p+h*(h+2*c)+l):h<=g?(p=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(p=Math.max(0,-(o*r+a)),h=p>0?r:Math.min(Math.max(-r,-c),r),d=-p*p+h*(h+2*c)+l);else h=o>0?-r:r,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(kc).addScaledVector(Do,h),d}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-h.z)*p,c=(t.max.z-h.z)*p):(a=(t.max.z-h.z)*p,c=(t.min.z-h.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,p=t.x-o.x,h=t.y-o.y,d=t.z-o.z,g=e.x-o.x,A=e.y-o.y,v=e.z-o.z,f=n.x-o.x,x=n.y-o.y,S=n.z-o.z,w=Math.abs(c),T=Math.abs(l),_=Math.abs(u),m,C,U,z,P,b,I,N,B,F,O,H;if(w>=T&&w>=_?(U=c,b=p,B=g,H=f,c>=0?(m=l,C=u,z=h,P=d,I=A,N=v,F=x,O=S):(m=u,C=l,z=d,P=h,I=v,N=A,F=S,O=x)):T>=_?(U=l,b=h,B=A,H=x,l>=0?(m=u,C=c,z=d,P=p,I=v,N=g,F=S,O=f):(m=c,C=u,z=p,P=d,I=g,N=v,F=f,O=S)):(U=u,b=d,B=v,H=S,u>=0?(m=c,C=l,z=p,P=h,I=g,N=A,F=f,O=x):(m=l,C=c,z=h,P=p,I=A,N=g,F=x,O=f)),U===0)return null;let W=m/U,L=C/U,V=1/U,y=z-W*b,M=P-L*b,E=I-W*B,R=N-L*B,D=F-W*H,k=O-L*H,Y=D*R-k*E,q=y*k-M*D,K=E*M-R*y;if(s){if(Y<0||q<0||K<0)return null}else if((Y<0||q<0||K<0)&&(Y>0||q>0||K>0))return null;let $=Y+q+K;if($===0)return null;let j=V*(Y*b+q*B+K*H);return($>0?j<0:j>0)?null:this.at(j/$,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fa=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cf=new be,hs=new ua,No=new Oi,hf=new rt,Fo=new rt,Uo=new rt,zo=new rt,uf=new rt,ff=new rt,df=new rt,Oo=new he,ko=new he,Ho=new he,Hc=new ue,Go=new ue,pf=new rt,Vo=new rt,Be=class extends An{constructor(t=new ln,e=new fa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){Go.setScalar(0);for(let l=0,u=o.length;l<u;l++){let p=c[l];p!==0&&(Hc.fromBufferAttribute(o[l],e),a?Go.addScaledVector(Hc,p):Go.addScaledVector(Hc.sub(n),p))}n.add(Go)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(No.containsPoint(hs.origin)===!1&&(hs.intersectSphere(No,hf)===null||hs.origin.distanceToSquared(hf)>(t.far-t.near)**2))&&(cf.copy(r).invert(),hs.copy(t.ray).applyMatrix4(cf),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=h.length;g<A;g++){let v=h[g],f=o[v.materialIndex],x=Math.max(v.start,d.start),S=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let w=x,T=S;w<T;w+=3){let _=a.getX(w),m=a.getX(w+1),C=a.getX(w+2);s=Xo(this,f,t,n,l,u,p,_,m,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let v=g,f=A;v<f;v+=3){let x=a.getX(v),S=a.getX(v+1),w=a.getX(v+2);s=Xo(this,o,t,n,l,u,p,x,S,w),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,A=h.length;g<A;g++){let v=h[g],f=o[v.materialIndex],x=Math.max(v.start,d.start),S=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let w=x,T=S;w<T;w+=3){let _=w,m=w+1,C=w+2;s=Xo(this,f,t,n,l,u,p,_,m,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let v=g,f=A;v<f;v+=3){let x=v,S=v+1,w=v+2;s=Xo(this,o,t,n,l,u,p,x,S,w),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function mm(i,t,e,n,s,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Vi,a),c===null)return null;Vo.copy(a),Vo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Vo);return l<e.near||l>e.far?null:{distance:l,point:Vo.clone(),object:i}}function Xo(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Fo),i.getVertexAttribute("position",c,Uo),i.getVertexAttribute("position",l,zo);let u=mm(i,t,e,n,Fo,Uo,zo,pf);if(u){let p=new rt;Nr.getBarycoord(pf,Fo,Uo,zo,p),s&&(i.getVertexAttribute("uv",a,Oo),i.getVertexAttribute("uv",c,ko),i.getVertexAttribute("uv",l,Ho),u.uv=new he().addScaledVector(Oo,p.x).addScaledVector(ko,p.y).addScaledVector(Ho,p.z)),r&&(i.getVertexAttribute("uv1",a,Oo),i.getVertexAttribute("uv1",c,ko),i.getVertexAttribute("uv1",l,Ho),u.uv1=new he().addScaledVector(Oo,p.x).addScaledVector(ko,p.y).addScaledVector(Ho,p.z)),o&&(i.getVertexAttribute("normal",a,uf),i.getVertexAttribute("normal",c,ff),i.getVertexAttribute("normal",l,df),u.normal=new rt().addScaledVector(uf,p.x).addScaledVector(ff,p.y).addScaledVector(df,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new rt,materialIndex:0};Nr.getNormal(Fo,Uo,zo,h.normal),u.face=h,u.barycoord=p}return u}var js=class extends Ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Pe,u=Pe,p,h){super(null,o,a,c,l,u,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var us=new Oi,gm=new he(.5,.5),Wo=new rt,ds=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],p=r[5],h=r[6],d=r[7],g=r[8],A=r[9],v=r[10],f=r[11],x=r[12],S=r[13],w=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,f-g,T-x).normalize(),s[1].setComponents(l+o,d+u,f+g,T+x).normalize(),s[2].setComponents(l+a,d+p,f+A,T+S).normalize(),s[3].setComponents(l-a,d-p,f-A,T-S).normalize(),n)s[4].setComponents(c,h,v,w).normalize(),s[5].setComponents(l-c,d-h,f-v,T-w).normalize();else if(s[4].setComponents(l-c,d-h,f-v,T-w).normalize(),e===Dn)s[5].setComponents(l+c,d+h,f+v,T+w).normalize();else if(e===Ir)s[5].setComponents(c,h,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=gm.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new be,da=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zr=class extends Ze{constructor(t=[],e=vi,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Vn=class extends Ze{constructor(t,e,n=Sn,s,r,o,a=Pe,c=Pe,l,u=ti,p=1){if(u!==ti&&u!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Or=class extends Vn{constructor(t,e=Sn,n=vi,s,r,o=Pe,a=Pe,c,l=ti){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Js=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],p=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(p,2));function g(A,v,f,x,S,w,T,_,m,C,U){let z=w/m,P=T/C,b=w/2,I=T/2,N=_/2,B=m+1,F=C+1,O=0,H=0,W=new rt;for(let L=0;L<F;L++){let V=L*P-I;for(let y=0;y<B;y++){let M=y*z-b;W[A]=M*x,W[v]=V*S,W[f]=N,l.push(W.x,W.y,W.z),W[A]=0,W[v]=0,W[f]=_>0?1:-1,u.push(W.x,W.y,W.z),p.push(y/m),p.push(1-L/C),O+=1}}for(let L=0;L<C;L++)for(let V=0;V<m;V++){let y=h+V+B*L,M=h+V+B*(L+1),E=h+(V+1)+B*(L+1),R=h+(V+1)+B*L;c.push(y,M,R),c.push(M,E,R),H+=6}a.addGroup(d,H,U),d+=H,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hr=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,p=t/a,h=e/c,d=[],g=[],A=[],v=[];for(let f=0;f<u;f++){let x=f*h-o;for(let S=0;S<l;S++){let w=S*p-r;g.push(w,-x,0),A.push(0,0,1),v.push(S/a),v.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<a;x++){let S=x+l*f,w=x+l*(f+1),T=x+1+l*(f+1),_=x+1+l*f;d.push(S,w,_),d.push(w,T,_)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(A,3)),this.setAttribute("uv",new De(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gr=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],p=new rt,h=new rt,d=[],g=[],A=[],v=[];for(let f=0;f<=n;f++){let x=[],S=f/n,w=o+S*a,T=t*Math.cos(w),_=Math.sqrt(t*t-T*T),m=0;f===0&&o===0?m=.5/e:f===n&&c===Math.PI&&(m=-.5/e);for(let C=0;C<=e;C++){let U=C/e,z=s+U*r;p.x=-_*Math.cos(z),p.y=T,p.z=_*Math.sin(z),g.push(p.x,p.y,p.z),h.copy(p).normalize(),A.push(h.x,h.y,h.z),v.push(U+m,1-S),x.push(l++)}u.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){let S=u[f][x+1],w=u[f][x],T=u[f+1][x],_=u[f+1][x+1];(f!==0||o>0)&&d.push(S,w,_),(f!==n-1||c<Math.PI)&&d.push(w,T,_)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(A,3)),this.setAttribute("uv",new De(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gf(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var td={clone:xs,merge:$e},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pa=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ma=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ga=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,a=2*e-n;break;case Wc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xc:o=t,c=2*n-e;break;case Wc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),A=g*g,v=A*g,f=-h*v+2*h*A-h*g,x=(1+h)*v+(-1.5-2*h)*A+(-.5+h)*g+1,S=(-1-d)*v+(1.5+d)*A+.5*g,w=d*v-d*A;for(let T=0;T!==a;++T)r[T]=f*o[u+T]+x*o[l+T]+S*o[c+T]+w*o[p+T];return r}},va=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),p=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*p+o[c+h]*u;return r}},ya=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_a=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let g=(n-e)/(s-e),A=1-g;for(let v=0;v!==a;++v)r[v]=o[l+v]*A+o[c+v]*g;return r}let h=a*2,d=t-1;for(let g=0;g!==a;++g){let A=o[l+g],v=o[c+g],f=d*h+g*2,x=p[f],S=p[f+1],w=t*h+g*2,T=u[w],_=u[w+1],m=Mm(n,e,x,T,s);r[g]=ed(m,A,S,_,v)}return r}};function ed(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _m(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ed(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=_m(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Yo(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case oa:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Yo(this.settings)&&(xf(this.settings.inTangents,t),xf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Yo(this.settings)&&(vf(this.settings.inTangents,t),vf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){$t("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){$t("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Qp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let p=a*n,h=p-n,d=p+n;for(let g=0;g!==n;++g){let A=e[p+g];if(A!==e[h+g]||A!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let p=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[p+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=oa;var Hi=class extends wn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Cr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="color";var Aa=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="number";var wa=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)un.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends wn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Cr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let d=l[p],g=l[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nd=new Sa,Ta=class{constructor(t){this.manager=t!==void 0?t:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=new rt,Qo=new un,Kn=new rt,Xr=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qo,Qo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Qo,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qo,Qo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Qo,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new rt,yf=new he,_f=new he,sn=class extends Xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,yf,_f),e.subVectors(_f,yf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ks=class extends Xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Zs=class extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hs=-90,Gs=1,$s=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Hs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new sn(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let o=new sn(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let a=new sn(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let c=new sn(Hs,Gs,t,e);c.layers=this.layers,this.add(c);let l=new sn(Hs,Gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ea=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",Am=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",wm="[^"+Th.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Sm=/(WCOD+)?/.source.replace("WCOD",wm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Cm=new RegExp("^"+bm+Sm+Tm+Em+"$"),Rm=["material","materials","bones","map"],jo=["__proto__","constructor","prototype"],Yc=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(t){let e=Cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(jo.includes(n)||jo.includes(e.objectIndex)||jo.includes(s)||jo.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Yc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z_=new Float32Array(1);var Dh=class Dh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Dh.prototype.isMatrix2=!0;var qc=Dh;function Ch(i,t,e,n){let s=Im(n);switch(e){case ph:return i*t;case gh:return i*t/s.components*s.byteLength;case za:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Oa:return i*t*2/s.components*s.byteLength;case mh:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case ka:return i*t*4/s.components*s.byteLength;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case Ya:case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case Zr:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $r:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Im(i){switch(i){case bn:case hh:return{byteLength:1,components:1};case nr:case uh:case Xn:return{byteLength:2,components:1};case Fa:case Ua:return{byteLength:2,components:4};case Sn:case Na:case Bn:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lm(i){let t=new WeakMap;function e(c,l){let u=c.array,p=c.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,p),c.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let p=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,p);else{h.sort(s);let d=0;for(let g=1;g<h.length;g++){let A=h[d],v=h[g];v.start<=A.start+A.count+1?A.count=Math.max(A.count,v.start+v.count-A.start):(++d,h[d]=v)}h.length=d+1;for(let g=0,A=h.length;g<A;g++){let v=h[g];i.bufferSubData(u,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bg=`#ifdef USE_ANISOTROPY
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,_1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform float backgroundBlurriness;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,J1=`#define MATCAP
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
}`,K1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,$1=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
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
}`,ox=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,hx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Dm,alphahash_pars_fragment:Bm,alphamap_fragment:Nm,alphamap_pars_fragment:Fm,alphatest_fragment:Um,alphatest_pars_fragment:zm,aomap_fragment:Om,aomap_pars_fragment:km,batching_pars_vertex:Hm,batching_vertex:Gm,begin_vertex:Vm,beginnormal_vertex:Xm,bsdfs:Wm,iridescence_fragment:Ym,bumpmap_pars_fragment:qm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Km,color_fragment:Zm,color_pars_fragment:$m,color_pars_vertex:tg,color_vertex:eg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:bg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:xg,fog_pars_fragment:vg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:_g,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Ag,lights_pars_begin:wg,lights_toon_fragment:Sg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:zg,map_fragment:Og,map_pars_fragment:kg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:Wg,morphcolor_vertex:Yg,morphnormal_vertex:qg,morphtarget_pars_vertex:Qg,morphtarget_vertex:jg,normal_fragment_begin:Jg,normal_fragment_maps:Kg,normal_pars_fragment:Zg,normal_pars_vertex:$g,normal_vertex:t1,normalmap_pars_fragment:e1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:o1,packing:a1,premultiplied_alpha_fragment:l1,project_vertex:c1,dithering_fragment:h1,dithering_pars_fragment:u1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:g1,shadowmask_pars_fragment:x1,skinbase_vertex:v1,skinning_pars_vertex:y1,skinning_vertex:_1,skinnormal_vertex:M1,specularmap_fragment:A1,specularmap_pars_fragment:w1,tonemapping_fragment:b1,tonemapping_pars_fragment:S1,transmission_fragment:T1,transmission_pars_fragment:E1,uv_pars_fragment:C1,uv_pars_vertex:R1,uv_vertex:I1,worldpos_vertex:P1,background_vert:L1,background_frag:D1,backgroundCube_vert:B1,backgroundCube_frag:N1,cube_vert:F1,cube_frag:U1,depth_vert:z1,depth_frag:O1,distance_vert:k1,distance_frag:H1,equirect_vert:G1,equirect_frag:V1,linedashed_vert:X1,linedashed_frag:W1,meshbasic_vert:Y1,meshbasic_frag:q1,meshlambert_vert:Q1,meshlambert_frag:j1,meshmatcap_vert:J1,meshmatcap_frag:K1,meshnormal_vert:Z1,meshnormal_frag:$1,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ox,points_frag:ax,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},io=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:ps});r.uniforms.tEquirect.value=e;let o=new Be(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=on),new $s(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_l=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Be(new Js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ml(i,t,e){return new io(i,{minFilter:yi,generateMipmaps:t,type:Xn,colorSpace:Ui,depthBuffer:e})}function sr(i,t,e){return new Ge({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:ze,blending:ps,depthTest:!1,depthWrite:!1})}function id(i){return sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(i){return sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fx=256,rd=256,dx=512,Fh=class{constructor(t){this._cubeMapGenerator=new _l(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xl(6/r),16),fx),a=Math.min(2*o,rd),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ml(o,!1,!1),n.texture.minFilter=on);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=px());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===Xi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xl(s),rd),dx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function px(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},oi={basic:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:$e([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:$e([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:$e([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new le(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:$e([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:$e([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:$e([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:$e([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:$e([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:$e([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:$e([Ut.common,Ut.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:$e([Ut.lights,Ut.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};oi.physical={uniforms:$e([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var vl={r:0,b:0,g:0},mx=new be,Sd=new ne;Sd.set(-1,0,0,0,1,0,0,0,1);function gx(i,t,e,n,s,r){let o=new le(0),a=s===!0?0:1,c,l,u=null,p=0,h=null,d=new WeakMap,g=null;function A(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let m=_.mapping;(m===vi||m===Xi||m===Yr||m===qr)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=v(T):_=t.get(_)}return _}function v(T){let _=T.background,m=d.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(T,m));let C=T.backgroundBlurriness;if(m.texture!==_||m.version!==_.pmremVersion||m.blurriness!==C){let U=_.image;if(!(U&&(_.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;g===null&&(g=new Fh(i)),m.renderTarget=g.fromTexture(_,C,m.renderTarget),m.texture!==_&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),_.addEventListener("dispose",m.onTextureDispose),m.texture=_),m.version=_.pmremVersion,m.blurriness=C}return m.renderTarget.texture}function f(T){let _=!1,m=A(T);m===null?S(o,a):m&&m.isColor&&(S(m,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,_){let m=A(_);m&&m.isCubeTexture?(l===void 0&&(l=new Be(new Js(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:xs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,U,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(_.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sd),l.material.toneMapped=de.getTransfer(m.colorSpace)!==we,(u!==m||p!==m.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,p=m.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Be(new Hr(2,2),new Ge({name:"BackgroundMaterial",uniforms:xs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=de.getTransfer(m.colorSpace)!==we,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||p!==m.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,p=m.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function S(T,_){T.getRGB(vl,Sh(i)),e.buffers.color.setClear(vl.r,vl.g,vl.b,_,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),a=_,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,S(o,a)},render:f,addToRenderList:x,dispose:w}}function xx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(P,b,I,N,B){let F=!1,O=p(P,N,I,b);r!==O&&(r=O,l(r.object)),F=d(P,N,I,B),F&&g(P,N,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,w(P,b,I,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function p(P,b,I,N){let B=N.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let O=P.isInstancedMesh===!0?P.id:0,H=F[O];H===void 0&&(H={},F[O]=H);let W=H[I.id];W===void 0&&(W={},H[I.id]=W);let L=W[B];return L===void 0&&(L=h(c()),W[B]=L),L}function h(P){let b=[],I=[],N=[];for(let B=0;B<e;B++)b[B]=0,I[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,b,I,N){let B=r.attributes,F=b.attributes,O=0,H=I.getAttributes();for(let W in H)if(H[W].location>=0){let V=B[W],y=F[W];if(y===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(y=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(y=P.instanceColor)),V===void 0||V.attribute!==y||y&&V.data!==y.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function g(P,b,I,N){let B={},F=b.attributes,O=0,H=I.getAttributes();for(let W in H)if(H[W].location>=0){let V=F[W];V===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(V=P.instanceColor));let y={};y.attribute=V,V&&V.data&&(y.data=V.data),B[W]=y,O++}r.attributes=B,r.attributesNum=O,r.index=N}function A(){let P=r.newAttributes;for(let b=0,I=P.length;b<I;b++)P[b]=0}function v(P){f(P,0)}function f(P,b){let I=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;I[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),B[P]!==b&&(i.vertexAttribDivisor(P,b),B[P]=b)}function x(){let P=r.newAttributes,b=r.enabledAttributes;for(let I=0,N=b.length;I<N;I++)b[I]!==P[I]&&(i.disableVertexAttribArray(I),b[I]=0)}function S(P,b,I,N,B,F,O){O===!0?i.vertexAttribIPointer(P,b,I,B,F):i.vertexAttribPointer(P,b,I,N,B,F)}function w(P,b,I,N){A();let B=N.attributes,F=I.getAttributes(),O=b.defaultAttributeValues;for(let H in F){let W=F[H];if(W.location>=0){let L=B[H];if(L===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(L=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(L=P.instanceColor)),L!==void 0){let V=L.normalized,y=L.itemSize,M=t.get(L);if(M===void 0)continue;let E=M.buffer,R=M.type,D=M.bytesPerElement,k=R===i.INT||R===i.UNSIGNED_INT||L.gpuType===Na;if(L.isInterleavedBufferAttribute){let Y=L.data,q=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,K=L.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let $=0;$<W.locationSize;$++)f(W.location+$,Y.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let $=0;$<W.locationSize;$++)v(W.location+$);i.bindBuffer(i.ARRAY_BUFFER,E);for(let $=0;$<W.locationSize;$++)S(W.location+$,y/W.locationSize,R,V,q*D,(K+y/W.locationSize*$)*D,k)}else{if(L.isInstancedBufferAttribute){for(let Y=0;Y<W.locationSize;Y++)f(W.location+Y,L.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Y=0;Y<W.locationSize;Y++)v(W.location+Y);i.bindBuffer(i.ARRAY_BUFFER,E);for(let Y=0;Y<W.locationSize;Y++)S(W.location+Y,y/W.locationSize,R,V,y*D,y/W.locationSize*Y*D,k)}}else if(O!==void 0){let V=O[H];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(W.location,V);break;case 3:i.vertexAttrib3fv(W.location,V);break;case 4:i.vertexAttrib4fv(W.location,V);break;default:i.vertexAttrib1fv(W.location,V)}}}}x()}function T(){U();for(let P in n){let b=n[P];for(let I in b){let N=b[I];for(let B in N){let F=N[B];for(let O in F)u(F[O].object),delete F[O];delete N[B]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let b=n[P.id];for(let I in b){let N=b[I];for(let B in N){let F=N[B];for(let O in F)u(F[O].object),delete F[O];delete N[B]}}delete n[P.id]}function m(P){for(let b in n){let I=n[b];for(let N in I){let B=I[N];if(B[P.id]===void 0)continue;let F=B[P.id];for(let O in F)u(F[O].object),delete F[O];delete B[P.id]}}}function C(P){for(let b in n){let I=n[b],N=P.isInstancedMesh===!0?P.id:0,B=I[N];if(B!==void 0){for(let F in B){let O=B[F];for(let H in O)u(O[H].object),delete O[H];delete B[F]}delete I[N],Object.keys(I).length===0&&delete n[b]}}}function U(){z(),o=!0,r!==s&&(r=s,l(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:C,releaseStatesOfProgram:m,initAttributes:A,enableAttribute:v,disableUnusedAttributes:x}}function vx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Wn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let C=m===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==bn&&m!==Bn&&!C&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(te("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:w,maxSamples:T,samples:_}}function _x(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gn,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||n!==0||s;return s=h,n=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=u(p,h,0)},this.setState=function(p,h,d){let g=p.clippingPlanes,A=p.clipIntersection,v=p.clipShadows,f=i.get(p);if(!s||g===null||g.length===0||r&&!v)r?u(null):l();else{let x=r?0:n,S=x*4,w=f.clippingState||null;c.value=w,w=u(g,h,S,d);for(let T=0;T!==S;++T)w[T]=e[T];f.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,h,d,g){let A=p!==null?p.length:0,v=null;if(A!==0){if(v=c.value,g!==!0||v===null){let f=d+A*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(v===null||v.length<f)&&(v=new Float32Array(f));for(let S=0,w=d;S!==A;++S,w+=4)o.copy(p[S]).applyMatrix4(x,a),o.normal.toArray(v,w),v[w+3]=o.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,v}}var od=256,Mx=3,Ax=20,Td=256,Ed=16,wx=3,bx=new rt,Sx=new le,Al=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _l(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=bx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(Sx));let v=new $s(n,s,u);return v.position.copy(a),v.update(c,t),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=g,t.background=A,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(od,xl(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Xi?this._setSize(t.image.length===0?od:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ml(t,!1,!1),n=Math.log2(t)-Mx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ml(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=Ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ed);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-wx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Tx(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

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
	`)}function Ex(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function Cx(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ax}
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
	`)}function Rx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Yr||d===qr)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let A=new io(g.height);return A.fromEquirectangularTexture(i,h),t.set(h,A),h.addEventListener("dispose",l),a(A.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===Yr||d===qr,A=d===vi||d===Xi;if(g||A){let v=e.get(h),f=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new Al(i)),v=g?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{let x=h.image;return g&&x&&x.height>0||A&&x&&c(x)?(n===null&&(n=new Al(i)),v=g?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function a(h,d){return d===Yr?h.mapping=vi:d===qr&&(h.mapping=Xi),h}function c(h){let d=0,g=6;for(let A=0;A<g;A++)h[A]!==void 0&&d++;return d===g}function l(h){let d=h.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Ix(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function Px(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let v in g.attributes)t.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let A=r.get(g);A&&(t.remove(A),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,A){return s[A.id]!==void 0||(A.addEventListener("dispose",a),s[A.id]=new WeakRef(A),o.register(A,A.id,A),e.memory.geometries++),A}function u(g){let A=g.attributes;for(let v in A)t.update(A[v],i.ARRAY_BUFFER)}function p(g){let A=g.index,v=g.attributes.position,f=0;if(v===void 0)return;let x=A!==null?A.count:v.count-1,S=v.count>=65535?Ur:Fr,w=new S(Math.ceil(x/3)*6,1),T=w.array;if(A!==null){let m=A.array;f=A.version;for(let C=0,U=0;C<x;C+=3){let z=m[C+0],P=m[C+1],b=m[C+2];T[U++]=z,T[U++]=P,T[U++]=P,T[U++]=b,T[U++]=b,T[U++]=z}}else{f=v.version;for(let m=0,C=0;m<x;m+=3){let U=m+0,z=m+1,P=m+2;T[C++]=U,T[C++]=z,T[C++]=z,T[C++]=P,T[C++]=P,T[C++]=U}}w.version=f;let _=r.get(g);_&&t.remove(_),r.set(g,w)}function h(g){let A=r.get(g);if(A){let v=g.index;v!==null&&A.version<v.version&&p(g)}else p(g);return r.get(g)}function d(){for(let g in s){let A=s[g].deref();A!==void 0&&c(A)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function Lx(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,h){i.drawElements(n,h,r,p*o),e.update(h,n,1)}function l(p,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,p*o,d),e.update(h,n,d))}function u(p,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,d);let A=0;for(let v=0;v<d;v++)A+=h[v];e.update(A,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bx(i,t,e){let n=new WeakMap,s=new ue;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==p){let U=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),A===!0&&(S=3);let w=a.attributes.position.count*S,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let _=new Float32Array(w*T*4*p),m=new Lr(_,w,T,p);m.type=Bn,m.needsUpdate=!0;let C=S*4;for(let z=0;z<p;z++){let P=v[z],b=f[z],I=x[z],N=w*T*4*z;for(let B=0;B<P.count;B++){let F=B*C;d===!0&&(s.fromBufferAttribute(P,B),_[N+F+0]=s.x,_[N+F+1]=s.y,_[N+F+2]=s.z,_[N+F+3]=0),g===!0&&(s.fromBufferAttribute(b,B),_[N+F+4]=s.x,_[N+F+5]=s.y,_[N+F+6]=s.z,_[N+F+7]=0),A===!0&&(s.fromBufferAttribute(I,B),_[N+F+8]=s.x,_[N+F+9]=s.y,_[N+F+10]=s.z,_[N+F+11]=I.itemSize===4?s.w:1)}}h={count:p,texture:m,size:new he(w,T)},n.set(a,h),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let A=0;A<l.length;A++)d+=l[A];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Nx(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,p=l.geometry,h=t.get(l,p);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Fx={[eh]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function Ux(i,t,e,n,s,r){let o=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ln;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let p=new pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Be(u,p),d=new Ks(-1,1,1,-1,0,1),g=null,A=null,v=!1,f,x=null,S=[],w=!1,T=performance.now();this.setSize=function(_,m){o.setSize(_,m),a!==null&&a.setSize(_,m),c!==null&&c.setSize(_,m);for(let C=0;C<S.length;C++){let U=S[C];U.setSize&&U.setSize(_,m)}},this.setEffects=function(_){S=_,w=S.length>0&&S[0].isRenderPass===!0;let m=o.width,C=o.height;S.length>0&&a===null&&(a=new an(m,C,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),c=new an(m,C,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&S.some(z=>z.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&l===null&&(l=new Vn(m,C),r===!0&&(l.format=si,l.type=gs)),o.dispose(),o.depthTexture=U?l:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let z=0;z<S.length;z++){let P=S[z];P.setSize&&P.setSize(m,C),U&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(_,m){if(v||_.toneMapping===ii&&S.length===0)return!1;if(x=m,m!==null){let C=m.width,U=m.height;(o.width!==C||o.height!==U)&&this.setSize(C,U)}return w===!1&&_.setRenderTarget(o),f=_.toneMapping,_.toneMapping=ii,!0},this.hasRenderPass=function(){return w},this.end=function(_){_.toneMapping=f,v=!0;let m=performance.now(),C=(m-T)/1e3;T=m;let U=o,z=a;for(let P=0;P<S.length;P++){let b=S[P];b.enabled!==!1&&(b.render(_,z,U,C),b.needsSwap!==!1&&(U=z,z=z===a?c:a))}if(g!==_.outputColorSpace||A!==_.toneMapping){g=_.outputColorSpace,A=_.toneMapping,p.defines={},de.getTransfer(g)===we&&(p.defines.SRGB_TRANSFER="");let P=Fx[A];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=U.texture,_.setRenderTarget(x),_.render(h,d),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var Cd=new Ze,Rd=new Vn(1,1),Id=new Or(1),Pd=new Lr,Ld=new ha,Dd=new zr,ad=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bl(i,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(Ve(e,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),Xe(e,n)}}function Vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(Ve(e,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),Xe(e,n)}}function Xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(Ve(e,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),Xe(e,n)}}function Wx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Sl(i){return i.version===0&&(i.compareFunction=_h,i.needsUpdate=!0),i}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sl(Rd):r=Cd,e.setTexture2D(t||r,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ld,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sl(Id):r=Dd,e.setTextureCube(t||r,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pd,s)}function iv(i){switch(i){case 5126:return zx;case 35664:return Ox;case 35665:return kx;case 35666:return Hx;case 35674:return Gx;case 35675:return Vx;case 35676:return Xx;case 5124:case 35670:return Wx;case 35667:case 35671:return Yx;case 35668:case 35672:return qx;case 35669:case 35673:return Qx;case 5125:return jx;case 36294:return Jx;case 36295:return Kx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(i,t){i.uniform1fv(this.addr,t)}function rv(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function ov(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function av(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function lv(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cv(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hv(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uv(i,t){i.uniform1iv(this.addr,t)}function fv(i,t){i.uniform2iv(this.addr,t)}function dv(i,t){i.uniform3iv(this.addr,t)}function pv(i,t){i.uniform4iv(this.addr,t)}function mv(i,t){i.uniform1uiv(this.addr,t)}function gv(i,t){i.uniform2uiv(this.addr,t)}function xv(i,t){i.uniform3uiv(this.addr,t)}function vv(i,t){i.uniform4uiv(this.addr,t)}function yv(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sl(Rd):o=Cd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function _v(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ld,r[o])}function Mv(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sl(Id):o=Dd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Av(i,t,e){let n=this.cache,s=t.length,r=bl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pd,r[o])}function wv(i){switch(i){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Av}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iv(e.type)}},zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function fd(i,t){i.seq.push(t),i.map[t.id]=t}function bv(i,t,e){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fd(e,l===void 0?new Uh(a,i,t):new zh(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Oh(a),fd(e,p)),e=p}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);bv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sv=37297,Tv=0;function Ev(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pd=new ne;function Cv(i){de._getMatrix(pd,de.workingColorSpace,i);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Rr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function md(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ev(i.getShaderSource(t),a)}else return r}function Rv(i,t){let e=Cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iv={[eh]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function Pv(i,t){let e=Iv[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yl=new rt;function Lv(){de.getLuminanceCoefficients(yl);let i=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Bv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(Fv,Uv)}function Uv(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kh(e)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(zv,Ov)}function Ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kv={[Wr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function Hv(i){return kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gv={[Xi]:"ENVMAP_MODE_REFRACTION"};function Vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xv={[th]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function Wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xv[i.combine]||"ENVMAP_BLENDING_NONE"}function Yv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Hv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Vv(e),p=Wv(e),h=Dv(e),d=Bv(r),g=s.createProgram(),A,v,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(no).join(`
`),A.length>0&&(A+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(no).join(`
`),v.length>0&&(v+=`
`)):(A=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),v=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ce.tonemapping_pars_fragment:"",e.toneMapping!==ii?Pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Rv("linearToOutputTexel",e.outputColorSpace),Lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=kh(o),o=gd(o,e),o=xd(o,e),a=kh(a),a=gd(a,e),a=xd(a,e),o=vd(o),a=vd(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,A=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,v=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=f+A+o,S=f+v+a,w=dd(s,s.VERTEX_SHADER,x),T=dd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,w),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(z){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",b=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(T)||"",N=P.trim(),B=b.trim(),F=I.trim(),O=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,T);else{let W=md(s,w,"vertex"),L=md(s,T,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+W+`
`+L)}else N!==""?te("WebGLProgram: Program Info Log:",N):(B===""||F==="")&&(H=!1);H&&(z.diagnostics={runnable:O,programLog:N,vertexShader:{log:B,prefix:A},fragmentShader:{log:F,prefix:v}})}s.deleteShader(w),s.deleteShader(T),m=new ir(s,g),C=Nv(s,g)}let m;this.getUniforms=function(){return m===void 0&&_(this),m};let C;this.getAttributes=function(){return C===void 0&&_(this),C};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,Sv)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=T,this}var qv=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=qv++,this.code=t,this.usedTimes=0}};function Qv(i){return i===Wi||i===Zr||i===$r}function jv(i,t,e,n,s,r){let o=new Dr,a=new Hh,c=new Set,l=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function g(m,C,U,z,P,b){let I=z.fog,N=P.geometry,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?z.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||B,F),H=h[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&te("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let L=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,V=L!==void 0?L.length:0,y=0;N.morphAttributes.position!==void 0&&(y=1),N.morphAttributes.normal!==void 0&&(y=2),N.morphAttributes.color!==void 0&&(y=3);let M,E,R,D;if(H){let Nt=oi[H];M=Nt.vertexShader,E=Nt.fragmentShader}else{M=m.vertexShader,E=m.fragmentShader;let Nt=a.getVertexShaderStage(m),Gt=a.getFragmentShaderStage(m);a.update(m,Nt,Gt),R=Nt.id,D=Gt.id}let k=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),q=P.isInstancedMesh===!0,K=P.isBatchedMesh===!0,$=!!m.map,j=!!m.matcap,nt=!!O,J=nt&&O.isPMREMTexture===!0,tt=!!m.aoMap,st=!!m.lightMap,ht=!!m.bumpMap&&m.wireframe===!1,ot=!!m.normalMap,xt=!!m.displacementMap,pt=!!m.emissiveMap,yt=!!m.metalnessMap,Pt=!!m.roughnessMap,Ot=m.anisotropy>0,Z=m.clearcoat>0,Dt=m.diffuseRoughness>0,Wt=m.dispersion>0,Jt=m.retroreflectivity>0,At=m.iridescence>0,ve=m.sheen>0,jt=m.transmission>0,kt=Ot&&!!m.anisotropyMap,Q=Z&&!!m.clearcoatMap,G=Z&&!!m.clearcoatNormalMap,at=Z&&!!m.clearcoatRoughnessMap,Mt=Dt&&!!m.diffuseRoughnessMap,gt=At&&!!m.iridescenceMap,Tt=At&&!!m.iridescenceThicknessMap,St=ve&&!!m.sheenColorMap,ft=ve&&!!m.sheenRoughnessMap,mt=!!m.specularMap,bt=!!m.specularColorMap,zt=!!m.specularIntensityMap,et=jt&&!!m.transmissionMap,dt=jt&&!!m.thicknessMap,_t=!!m.gradientMap,wt=!!m.alphaMap,Lt=m.alphaTest>0,Bt=!!m.alphaHash,Zt=!!m.extensions,vt=ii;m.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=i.toneMapping);let se=J?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Yt={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:M,fragmentShader:E,defines:m.defines,customVertexShaderID:R,customFragmentShaderID:D,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:K,batchingColor:K&&P._colorsTexture!==null,instancing:q,instancingColor:q&&P.instanceColor!==null,instancingMorph:q&&P.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:$,matcap:j,envMap:nt,envMapMode:nt&&O.mapping,envMapPMREM:J,envMapMaxLod:J?se.length-1:null,envMapSize:J?se[0].width:null,aoMap:tt,lightMap:st,bumpMap:ht,normalMap:ot,displacementMap:xt,emissiveMap:pt,normalMapObjectSpace:ot&&m.normalMapType===Hf,normalMapTangentSpace:ot&&m.normalMapType===xh,packedNormalMap:ot&&m.normalMapType===xh&&Qv(m.normalMap.format),metalnessMap:yt,roughnessMap:Pt,anisotropy:Ot,anisotropyMap:kt,clearcoat:Z,clearcoatMap:Q,clearcoatNormalMap:G,clearcoatRoughnessMap:at,diffuseRoughness:Dt,diffuseRoughnessMap:Mt,dispersion:Wt,retroreflection:Jt,iridescence:At,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:ve,sheenColorMap:St,sheenRoughnessMap:ft,specularMap:mt,specularColorMap:bt,specularIntensityMap:zt,transmission:jt,transmissionMap:et,thicknessMap:dt,gradientMap:_t,opaque:m.transparent===!1&&m.blending===er&&m.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Bt,combine:m.combine,mapUv:$&&d(m.map.channel),aoMapUv:tt&&d(m.aoMap.channel),lightMapUv:st&&d(m.lightMap.channel),bumpMapUv:ht&&d(m.bumpMap.channel),normalMapUv:ot&&d(m.normalMap.channel),displacementMapUv:xt&&d(m.displacementMap.channel),emissiveMapUv:pt&&d(m.emissiveMap.channel),metalnessMapUv:yt&&d(m.metalnessMap.channel),roughnessMapUv:Pt&&d(m.roughnessMap.channel),anisotropyMapUv:kt&&d(m.anisotropyMap.channel),clearcoatMapUv:Q&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:G&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:ft&&d(m.sheenRoughnessMap.channel),specularMapUv:mt&&d(m.specularMap.channel),specularColorMapUv:bt&&d(m.specularColorMap.channel),specularIntensityMapUv:zt&&d(m.specularIntensityMap.channel),transmissionMapUv:et&&d(m.transmissionMap.channel),thicknessMapUv:dt&&d(m.thicknessMap.channel),alphaMapUv:wt&&d(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ot||Ot),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&($||wt),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Y,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:y,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&de.getTransfer(m.map.colorSpace)===we,decodeVideoTextureEmissive:pt&&m.emissiveMap.isVideoTexture===!0&&de.getTransfer(m.emissiveMap.colorSpace)===we,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Re,flipSided:m.side===ze,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Zt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&m.extensions.multiDraw===!0||K)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function A(m){let C=[];if(m.shaderID?C.push(m.shaderID):(C.push(m.customVertexShaderID),C.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)C.push(U),C.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(v(C,m),f(C,m)),C.push(m.customProgramCacheKey),C.join()}function v(m,C){m.push(C.precision),m.push(C.outputColorSpace),m.push(C.envMapMode),m.push(C.envMapPMREM),m.push(C.envMapMaxLod),m.push(C.envMapSize),m.push(C.mapUv),m.push(C.alphaMapUv),m.push(C.lightMapUv),m.push(C.aoMapUv),m.push(C.bumpMapUv),m.push(C.normalMapUv),m.push(C.displacementMapUv),m.push(C.emissiveMapUv),m.push(C.metalnessMapUv),m.push(C.roughnessMapUv),m.push(C.anisotropyMapUv),m.push(C.clearcoatMapUv),m.push(C.clearcoatNormalMapUv),m.push(C.clearcoatRoughnessMapUv),m.push(C.diffuseRoughnessMapUv),m.push(C.iridescenceMapUv),m.push(C.iridescenceThicknessMapUv),m.push(C.sheenColorMapUv),m.push(C.sheenRoughnessMapUv),m.push(C.specularMapUv),m.push(C.specularColorMapUv),m.push(C.specularIntensityMapUv),m.push(C.transmissionMapUv),m.push(C.thicknessMapUv),m.push(C.combine),m.push(C.fogExp2),m.push(C.sizeAttenuation),m.push(C.morphTargetsCount),m.push(C.numSunLights),m.push(C.numDirLights),m.push(C.numPointLights),m.push(C.numSpotLights),m.push(C.numSpotLightMaps),m.push(C.numHemiLights),m.push(C.numRectAreaLights),m.push(C.numSunLightShadows),m.push(C.numDirLightShadows),m.push(C.numPointLightShadows),m.push(C.numSpotLightShadows),m.push(C.numSpotLightShadowsWithMaps),m.push(C.numLightProbeGrids),m.push(C.shadowMapType),m.push(C.toneMapping),m.push(C.numClippingPlanes),m.push(C.numClipIntersection),m.push(C.depthPacking)}function f(m,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){let C=h[m.type],U;if(C){let z=oi[C];U=td.clone(z.uniforms)}else U=m.uniforms;return U}function S(m,C){let U=u.get(C);return U!==void 0?++U.usedTimes:(U=new Yv(i,C,m,s),l.push(U),u.set(C,U)),U}function w(m){if(--m.usedTimes===0){let C=l.indexOf(m);l[C]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function T(m){a.remove(m)}function _(){a.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:x,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:l,dispose:_}}function Jv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,A,v,f){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:A,renderOrder:h.renderOrder,z:v,group:f},i[t]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=g,x.materialVariant=o(h),x.groupOrder=A,x.renderOrder=h.renderOrder,x.z=v,x.group=f),t++,x}function c(h,d,g,A,v,f,x){x.reversedDepth===!0&&(v=-v);let S=a(h,d,g,A,v,f);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function l(h,d,g,A,v,f){let x=a(h,d,g,A,v,f);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,d){e.length>1&&e.sort(h||Kv),n.length>1&&n.sort(d||_d),s.length>1&&s.sort(d||_d)}function p(){for(let h=t,d=i.length;h<d;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:u}}function Zv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Md,i.set(n,[o])):s>=r.length?(o=new Md,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new le};break;case"SpotLight":e={position:new rt,direction:new rt,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ey=0;function ny(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iy(i){let t=new $v,e=ty(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new be,o=new be;function a(l){let u=0,p=0,h=0,d=0,g=0,A=0,v=0,f=0,x=0,S=0,w=0,T=0,_=0,m=0,C=0,U=0;l.sort(ny);for(let P=0,b=l.length;P<b;P++){let I=l[P],N=I.color,B=I.intensity,F=I.distance,O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Wi?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=N.r*B,p+=N.g*B,h+=N.b*B;else if(I.isSunLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,L=e.get(I);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=L,n.sunShadowMap[g]=O;let V=W.getViewportCount();for(let y=0;y<V;y++)n.sunShadowMatrix[A+y]=W.getMatrix(y),n.sunShadowCascade[A+y]=W._cascadeData[y];A+=V,g++}n.sun[d]=H,d++}else if(I.isDirectionalLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,L=e.get(I);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,n.directionalShadow[v]=L,n.directionalShadowMap[v]=O,n.directionalShadowMatrix[v]=I.shadow.matrix,T++}n.directional[v]=H,v++}else if(I.isSpotLight){let H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(N).multiplyScalar(B),H.distance=F,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let W=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,W.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[x]=W.matrix,I.castShadow){let L=e.get(I);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,n.spotShadow[x]=L,n.spotShadowMap[x]=O,m++}x++}else if(I.isRectAreaLight){let H=t.get(I);H.color.copy(N).multiplyScalar(B),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=H,S++}else if(I.isPointLight){let H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let W=I.shadow,L=e.get(I);L.shadowIntensity=W.intensity,L.shadowBias=W.bias,L.shadowNormalBias=W.normalBias,L.shadowRadius=W.radius,L.shadowMapSize=W.mapSize,L.shadowCameraNear=W.camera.near,L.shadowCameraFar=W.camera.far,n.pointShadow[f]=L,n.pointShadowMap[f]=O,n.pointShadowMatrix[f]=I.shadow.matrix,_++}n.point[f]=H,f++}else if(I.isHemisphereLight){let H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(B),H.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[w]=H,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let z=n.hash;(z.sunLength!==d||z.directionalLength!==v||z.pointLength!==f||z.spotLength!==x||z.rectAreaLength!==S||z.hemiLength!==w||z.numSunShadows!==g||z.numDirectionalShadows!==T||z.numPointShadows!==_||z.numSpotShadows!==m||z.numSpotMaps!==C)&&(n.sun.length=d,n.directional.length=v,n.spot.length=x,n.rectArea.length=S,n.point.length=f,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+C-U,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=U,z.sunLength=d,z.directionalLength=v,z.pointLength=f,z.spotLength=x,z.rectAreaLength=S,z.hemiLength=w,z.numSunShadows=g,z.numDirectionalShadows=T,z.numPointShadows=_,z.numSpotShadows=m,z.numSpotMaps=C,n.version=ey++)}function c(l,u){let p=0,h=0,d=0,g=0,A=0,v=0,f=u.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let w=l[x];if(w.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(f),p++}else if(w.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),h++}else if(w.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),g++}else if(w.isRectAreaLight){let T=n.rectArea[A];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(f),o.identity(),r.copy(w.matrixWorld),r.premultiply(f),o.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),A++}else if(w.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(f),d++}else if(w.isHemisphereLight){let T=n.hemi[v];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(f),v++}}}return{setup:a,setupView:c,state:n}}function Ad(i){let t=new iy(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function c(){t.setup(e),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function sy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ad(i),t.set(s,[a])):r>=o.length?(a=new Ad(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`,ay=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],ly=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],wd=new be,eo=new rt,Nh=new rt;function cy(i,t,e){let n=new ds,s=new he,r=new he,o=new ue,a=new ma,c=new ga,l={},u=e.maxTextureSize,p={[Vi]:ze,[ze]:Vi,[Re]:Re},h=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new ln;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Be(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let f=this.type;this.render=function(_,m,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||_.length===0)return;this.type===wf&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let U=i.getRenderTarget(),z=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),b=i.state;b.setBlending(ps),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let I=f!==this.type;I&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=_.length;N<B;N++){let F=_[N],O=F.shadow;if(O===void 0){te("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();s.multiply(H),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===tr){if(F.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new an(s.x,s.y,{format:Wi,type:Xn,minFilter:on,magFilter:on,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new Vn(s.x,s.y,Bn),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=ti,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pe,O.map.depthTexture.magFilter=Pe}else F.isPointLight?(O.map=new io(s.x),O.map.depthTexture=new Or(s.x,Sn)):(O.map=new an(s.x,s.y),O.map.depthTexture=new Vn(s.x,s.y,Sn)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=ti,this.type===Wr?(O.map.depthTexture.compareFunction=W?yh:vh,O.map.depthTexture.minFilter=on,O.map.depthTexture.magFilter=on):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pe,O.map.depthTexture.magFilter=Pe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let L=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,C);let V=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:C.layers;for(let y=0;y<L;y++){let M=O.getCamera(y);if(F.isPointLight){let E=O.camera,R=O.matrix,D=F.distance||E.far;D!==E.far&&(E.far=D,E.updateProjectionMatrix()),eo.setFromMatrixPosition(F.matrixWorld),E.position.copy(eo),Nh.copy(E.position),Nh.add(ay[y]),E.up.copy(ly[y]),E.lookAt(Nh),E.updateMatrixWorld(),R.makeTranslation(-eo.x,-eo.y,-eo.z),wd.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),O._frustum.setFromProjectionMatrix(wd,E.coordinateSystem,E.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,y),i.clear();else{y===0&&(i.setRenderTarget(O.map),i.clear());let E=O.getViewport(y);o.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),b.viewport(o)}n=O.getFrustum(y),w(m,C,M,F,V,this.type)}O.isPointLightShadow!==!0&&this.type===tr&&x(O,C),O.needsUpdate=!1}f=this.type,v.needsUpdate=!1,i.setRenderTarget(U,z,P)};function x(_,m){let C=t.update(A);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new an(s.x,s.y,{format:Wi,type:Xn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(m,null,C,h,A,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(m,null,C,d,A,null)}function S(_,m,C,U){let z=null,P=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)z=P;else if(z=C.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let b=z.uuid,I=m.uuid,N=l[b];N===void 0&&(N={},l[b]=N);let B=N[I];B===void 0&&(B=z.clone(),N[I]=B,m.addEventListener("dispose",T)),z=B}if(z.visible=m.visible,z.wireframe=m.wireframe,U===tr?z.side=m.shadowSide!==null?m.shadowSide:m.side:z.side=m.shadowSide!==null?m.shadowSide:p[m.side],z.alphaMap=m.alphaMap,z.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,z.map=m.map,z.clipShadows=m.clipShadows,z.clippingPlanes=m.clippingPlanes,z.clipIntersection=m.clipIntersection,z.displacementMap=m.displacementMap,z.displacementScale=m.displacementScale,z.displacementBias=m.displacementBias,z.wireframeLinewidth=m.wireframeLinewidth,z.linewidth=m.linewidth,C.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let b=i.properties.get(z);b.light=C}return z}function w(_,m,C,U,z,P){if(_.visible===!1)return;if(_.layers.test(z)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===tr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let N=t.update(_),B=_.material;if(Array.isArray(B)){let F=N.groups;for(let O=0,H=F.length;O<H;O++){let W=F[O],L=B[W.materialIndex];if(L&&L.visible){let V=S(_,L,U,P);_.onBeforeShadow(i,_,m,C,N,V,W),i.renderBufferDirect(C,null,N,V,_,W),_.onAfterShadow(i,_,m,C,N,V,W)}}}else if(B.visible){let F=S(_,B,U,P);_.onBeforeShadow(i,_,m,C,N,F,null),i.renderBufferDirect(C,null,N,F,_,null),_.onAfterShadow(i,_,m,C,N,F,null)}}let I=_.children;for(let N=0,B=I.length;N<B;N++)w(I[N],m,C,U,z,P)}function T(_){_.target.removeEventListener("dispose",T);for(let C in l){let U=l[C],z=_.target.uuid;z in U&&(U[z].dispose(),delete U[z])}}}function hy(i,t){function e(){let et=!1,dt=new ue,_t=null,wt=new ue(0,0,0,0);return{setMask:function(Lt){_t!==Lt&&!et&&(i.colorMask(Lt,Lt,Lt,Lt),_t=Lt)},setLocked:function(Lt){et=Lt},setClear:function(Lt,Bt,Zt,vt,se){se===!0&&(Lt*=vt,Bt*=vt,Zt*=vt),dt.set(Lt,Bt,Zt,vt),wt.equals(dt)===!1&&(i.clearColor(Lt,Bt,Zt,vt),wt.copy(dt))},reset:function(){et=!1,_t=null,wt.set(-1,0,0,0)}}}function n(){let et=!1,dt=!1,_t=null,wt=null,Lt=null;return{setReversed:function(Bt){if(dt!==Bt){let Zt=t.get("EXT_clip_control");Bt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),dt=Bt;let vt=Lt;Lt=null,this.setClear(vt)}},getReversed:function(){return dt},setTest:function(Bt){Bt?Y(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Bt){_t!==Bt&&!et&&(i.depthMask(Bt),_t=Bt)},setFunc:function(Bt){if(dt&&(Bt=Zf[Bt]),wt!==Bt){switch(Bt){case Zo:i.depthFunc(i.NEVER);break;case $o:i.depthFunc(i.ALWAYS);break;case ta:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case na:i.depthFunc(i.GEQUAL);break;case Ws:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Bt}},setLocked:function(Bt){et=Bt},setClear:function(Bt){Lt!==Bt&&(Lt=Bt,dt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){et=!1,_t=null,wt=null,Lt=null,dt=!1}}}function s(){let et=!1,dt=null,_t=null,wt=null,Lt=null,Bt=null,Zt=null,vt=null,se=null;return{setTest:function(Yt){et||(Yt?Y(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Yt){dt!==Yt&&!et&&(i.stencilMask(Yt),dt=Yt)},setFunc:function(Yt,Nt,Gt){(_t!==Yt||wt!==Nt||Lt!==Gt)&&(i.stencilFunc(Yt,Nt,Gt),_t=Yt,wt=Nt,Lt=Gt)},setOp:function(Yt,Nt,Gt){(Bt!==Yt||Zt!==Nt||vt!==Gt)&&(i.stencilOp(Yt,Nt,Gt),Bt=Yt,Zt=Nt,vt=Gt)},setLocked:function(Yt){et=Yt},setClear:function(Yt){se!==Yt&&(i.clearStencil(Yt),se=Yt)},reset:function(){et=!1,dt=null,_t=null,wt=null,Lt=null,Bt=null,Zt=null,vt=null,se=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,u={},p={},h={},d=new WeakMap,g=[],A=null,v=!1,f=null,x=null,S=null,w=null,T=null,_=null,m=null,C=new le(0,0,0),U=0,z=!1,P=null,b=null,I=null,N=null,B=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=H>=1):W.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=H>=2);let L=null,V={},y=i.getParameter(i.SCISSOR_BOX),M=i.getParameter(i.VIEWPORT),E=new ue().fromArray(y),R=new ue().fromArray(M);function D(et,dt,_t,wt){let Lt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(et,Bt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<_t;Zt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(dt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Bt}let k={};k[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Xs),ot(!1),xt(Qc),Y(i.CULL_FACE),st(ps);function Y(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function q(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function K(et,dt){return et===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===dt&&h[i.READ_FRAMEBUFFER]===dt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,dt),h[i.DRAW_FRAMEBUFFER]=dt,h[i.READ_FRAMEBUFFER]=dt,!0):h[et]===dt?!1:(i.bindFramebuffer(et,dt),h[et]=dt,!0)}function $(et){return et===i.FRAMEBUFFER&&(et=i.DRAW_FRAMEBUFFER),h[et]||null}function j(et,dt){let _t=g,wt=!1;if(et){_t=d.get(dt),_t===void 0&&(_t=[],d.set(dt,_t));let Lt=et.textures;if(_t.length!==Lt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Zt=Lt.length;Bt<Zt;Bt++)_t[Bt]=i.COLOR_ATTACHMENT0+Bt;_t.length=Lt.length,wt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,wt=!0);wt&&i.drawBuffers(_t)}function nt(et){return A!==et?(i.useProgram(et),A=et,!0):!1}let J={[ms]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};J[Tf]=i.MIN,J[Ef]=i.MAX;let tt={[Ia]:i.ZERO,[Pa]:i.ONE,[Cf]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Lf]:i.SRC_ALPHA_SATURATE,[If]:i.DST_COLOR,[La]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[Pf]:i.ONE_MINUS_DST_COLOR,[Da]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Ff]:i.ONE_MINUS_CONSTANT_ALPHA};function st(et,dt,_t,wt,Lt,Bt,Zt,vt,se,Yt){if(et===ps){v===!0&&(q(i.BLEND),v=!1);return}if(v===!1&&(Y(i.BLEND),v=!0),et!==Ra){if(et!==f||Yt!==z){if((x!==ms||T!==ms)&&(i.blendEquation(i.FUNC_ADD),x=ms,T=ms),Yt)switch(et){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",et);break}else switch(et){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",et);break}S=null,w=null,_=null,m=null,C.set(0,0,0),U=0,f=et,z=Yt}return}Lt=Lt||dt,Bt=Bt||_t,Zt=Zt||wt,(dt!==x||Lt!==T)&&(i.blendEquationSeparate(J[dt],J[Lt]),x=dt,T=Lt),(_t!==S||wt!==w||Bt!==_||Zt!==m)&&(i.blendFuncSeparate(tt[_t],tt[wt],tt[Bt],tt[Zt]),S=_t,w=wt,_=Bt,m=Zt),(vt.equals(C)===!1||se!==U)&&(i.blendColor(vt.r,vt.g,vt.b,se),C.copy(vt),U=se),f=et,z=!1}function ht(et,dt){et.side===Re?q(i.CULL_FACE):Y(i.CULL_FACE);let _t=et.side===ze;dt&&(_t=!_t),ot(_t),et.blending===er&&et.transparent===!1?st(ps):st(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let wt=et.stencilWrite;a.setTest(wt),wt&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),yt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(et){P!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),P=et)}function xt(et){et!==Mf?(Y(i.CULL_FACE),et!==b&&(et===Qc?i.cullFace(i.BACK):et===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),b=et}function pt(et){et!==I&&(O&&i.lineWidth(et),I=et)}function yt(et,dt,_t){et?(Y(i.POLYGON_OFFSET_FILL),(N!==dt||B!==_t)&&(N=dt,B=_t,o.getReversed()&&(dt=-dt,_t=-_t),i.polygonOffset(dt,_t))):q(i.POLYGON_OFFSET_FILL)}function Pt(et){et?Y(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function Ot(et){et===void 0&&(et=i.TEXTURE0+F-1),L!==et&&(i.activeTexture(et),L=et)}function Z(et,dt,_t){_t===void 0&&(L===null?_t=i.TEXTURE0+F-1:_t=L);let wt=V[_t];wt===void 0&&(wt={type:void 0,texture:void 0},V[_t]=wt),(wt.type!==et||wt.texture!==dt)&&(L!==_t&&(i.activeTexture(_t),L=_t),i.bindTexture(et,dt||k[et]),wt.type=et,wt.texture=dt)}function Dt(){let et=V[L];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(et){$t("WebGLState:",et)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(et){$t("WebGLState:",et)}}function At(){try{i.texSubImage2D(...arguments)}catch(et){$t("WebGLState:",et)}}function ve(){try{i.texSubImage3D(...arguments)}catch(et){$t("WebGLState:",et)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(et){$t("WebGLState:",et)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(et){$t("WebGLState:",et)}}function Q(){try{i.texStorage2D(...arguments)}catch(et){$t("WebGLState:",et)}}function G(){try{i.texStorage3D(...arguments)}catch(et){$t("WebGLState:",et)}}function at(){try{i.texImage2D(...arguments)}catch(et){$t("WebGLState:",et)}}function Mt(){try{i.texImage3D(...arguments)}catch(et){$t("WebGLState:",et)}}function gt(et){return p[et]!==void 0?p[et]:i.getParameter(et)}function Tt(et,dt){p[et]!==dt&&(i.pixelStorei(et,dt),p[et]=dt)}function St(et){E.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),E.copy(et))}function ft(et){R.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),R.copy(et))}function mt(et,dt){let _t=l.get(dt);_t===void 0&&(_t=new WeakMap,l.set(dt,_t));let wt=_t.get(et);wt===void 0&&(wt=i.getUniformBlockIndex(dt,et.name),i.uniformBlockBinding(dt,wt,wt),_t.set(et,wt))}function bt(et,dt,_t){let Lt=l.get(dt).get(et);c[Lt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,_t),c[Lt]=_t)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},L=null,V={},h={},c={},d=new WeakMap,g=[],A=null,v=!1,f=null,x=null,S=null,w=null,T=null,_=null,m=null,C=new le(0,0,0),U=0,z=!1,P=null,b=null,I=null,N=null,B=null,E.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:q,bindFramebuffer:K,getBoundFramebuffer:$,drawBuffers:j,useProgram:nt,setBlending:st,setMaterial:ht,setFlipSided:ot,setCullFace:xt,setLineWidth:pt,setPolygonOffset:yt,setScissorTest:Pt,activeTexture:Ot,bindTexture:Z,unbindTexture:Dt,compressedTexImage2D:Wt,compressedTexImage3D:Jt,texImage2D:at,texImage3D:Mt,pixelStorei:Tt,getParameter:gt,updateUBOMapping:mt,uniformBlockBinding:bt,texStorage2D:Q,texStorage3D:G,texSubImage2D:At,texSubImage3D:ve,compressedTexSubImage2D:jt,compressedTexSubImage3D:kt,scissor:St,viewport:ft,reset:zt}}function uy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap,p=new Set,h,d=new WeakMap,g=new Set,A=new FinalizationRegistry(Q=>g.delete(Q)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(Q,G){return v?new OffscreenCanvas(Q,G):Pr("canvas")}function x(Q,G,at){let Mt=1,gt=kt(Q);if((gt.width>at||gt.height>at)&&(Mt=at/Math.max(gt.width,gt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Q instanceof ImageBitmap||typeof VideoFrame<"u"&&Q instanceof VideoFrame){let Tt=Math.floor(Mt*gt.width),St=Math.floor(Mt*gt.height);h===void 0&&(h=f(Tt,St));let ft=G?f(Tt,St):h;return ft.width=Tt,ft.height=St,ft.getContext("2d").drawImage(Q,0,0,Tt,St),te("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Tt+"x"+St+")."),ft}else return"data"in Q&&te("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),Q;return Q}function S(Q){return Q.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:Q.generateMipmaps}function w(Q){i.generateMipmap(Q)}function T(Q){return Q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Q.isWebGL3DRenderTarget?i.TEXTURE_3D:Q.isWebGLArrayRenderTarget||Q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(Q,G,at,Mt,gt,Tt=!1){if(Q!==null){if(i[Q]!==void 0)return i[Q];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Q+"'")}let St;Mt&&(St=t.get("EXT_texture_norm16"),St||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=G;if(G===i.RED&&(at===i.FLOAT&&(ft=i.R32F),at===i.HALF_FLOAT&&(ft=i.R16F),at===i.UNSIGNED_BYTE&&(ft=i.R8),at===i.UNSIGNED_SHORT&&St&&(ft=St.R16_EXT),at===i.SHORT&&St&&(ft=St.R16_SNORM_EXT)),G===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(ft=i.R8UI),at===i.UNSIGNED_SHORT&&(ft=i.R16UI),at===i.UNSIGNED_INT&&(ft=i.R32UI),at===i.BYTE&&(ft=i.R8I),at===i.SHORT&&(ft=i.R16I),at===i.INT&&(ft=i.R32I)),G===i.RG&&(at===i.FLOAT&&(ft=i.RG32F),at===i.HALF_FLOAT&&(ft=i.RG16F),at===i.UNSIGNED_BYTE&&(ft=i.RG8),at===i.UNSIGNED_SHORT&&St&&(ft=St.RG16_EXT),at===i.SHORT&&St&&(ft=St.RG16_SNORM_EXT)),G===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(ft=i.RG8UI),at===i.UNSIGNED_SHORT&&(ft=i.RG16UI),at===i.UNSIGNED_INT&&(ft=i.RG32UI),at===i.BYTE&&(ft=i.RG8I),at===i.SHORT&&(ft=i.RG16I),at===i.INT&&(ft=i.RG32I)),G===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),at===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),at===i.UNSIGNED_INT&&(ft=i.RGB32UI),at===i.BYTE&&(ft=i.RGB8I),at===i.SHORT&&(ft=i.RGB16I),at===i.INT&&(ft=i.RGB32I)),G===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),at===i.UNSIGNED_INT&&(ft=i.RGBA32UI),at===i.BYTE&&(ft=i.RGBA8I),at===i.SHORT&&(ft=i.RGBA16I),at===i.INT&&(ft=i.RGBA32I)),G===i.RGB&&(at===i.UNSIGNED_SHORT&&St&&(ft=St.RGB16_EXT),at===i.SHORT&&St&&(ft=St.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),G===i.RGBA){let mt=Tt?Rr:de.getTransfer(gt);at===i.FLOAT&&(ft=i.RGBA32F),at===i.HALF_FLOAT&&(ft=i.RGBA16F),at===i.UNSIGNED_BYTE&&(ft=mt===we?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&St&&(ft=St.RGBA16_EXT),at===i.SHORT&&St&&(ft=St.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function m(Q,G){let at;return Q?G===null||G===Sn||G===gs?at=i.DEPTH24_STENCIL8:G===Bn?at=i.DEPTH32F_STENCIL8:G===nr&&(at=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===Sn||G===gs?at=i.DEPTH_COMPONENT24:G===Bn?at=i.DEPTH_COMPONENT32F:G===nr&&(at=i.DEPTH_COMPONENT16),at}function C(Q,G){return S(Q)===!0||Q.isFramebufferTexture&&Q.minFilter!==Pe&&Q.minFilter!==on?Math.log2(Math.max(G.width,G.height))+1:Q.mipmaps.length>0?Q.mipmaps.length:Q.isCompressedTexture&&Array.isArray(Q.image)?G.mipmaps.length:1}function U(Q){let G=new WeakRef(Q);n.get(Q).__ref=G,g.add(G),A.register(Q,G,G)}function z(Q){let G=n.get(Q).__ref;G!==void 0&&(g.delete(G),A.unregister(G))}function P(Q){I(Q.target)}function b(Q){N(Q.target)}function I(Q){Q.removeEventListener("dispose",P),z(Q),F(Q),Q.isVideoTexture&&u.delete(Q),Q.isHTMLTexture&&p.delete(Q)}function N(Q){Q.removeEventListener("dispose",b),z(Q),H(Q)}function B(){for(let Q of g){let G=Q.deref();G!==void 0&&(G.isRenderTarget===!0?N(G):I(G))}g.clear(),p.clear()}function F(Q){let G=n.get(Q);if(G.__webglInit===void 0)return;let at=Q.source,Mt=d.get(at);if(Mt){let gt=Mt[G.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&O(Q),Object.keys(Mt).length===0&&d.delete(at)}n.remove(Q)}function O(Q){let G=n.get(Q);i.deleteTexture(G.__webglTexture);let at=Q.source,Mt=d.get(at);delete Mt[G.__cacheKey],o.memory.textures--}function H(Q){let G=n.get(Q);G.__depthDisposeCallback&&G.__depthDisposeCallback();let at=Q.depthTexture;if(at&&at.renderTarget===Q&&I(at),Q.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(G.__webglFramebuffer[gt]))for(let Tt=0;Tt<G.__webglFramebuffer[gt].length;Tt++)i.deleteFramebuffer(G.__webglFramebuffer[gt][Tt]);else i.deleteFramebuffer(G.__webglFramebuffer[gt]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[gt])}else{if(Array.isArray(G.__webglFramebuffer))for(let gt=0;gt<G.__webglFramebuffer.length;gt++)i.deleteFramebuffer(G.__webglFramebuffer[gt]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let gt=0;gt<G.__webglColorRenderbuffer.length;gt++)G.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[gt]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let Mt=Q.textures;for(let gt=0,Tt=Mt.length;gt<Tt;gt++){let St=n.get(Mt[gt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(Mt[gt])}n.remove(Q)}let W=0;function L(){W=0}function V(){return W}function y(Q){W=Q}function M(){let Q=W;return Q>=s.maxTextures&&te("WebGLTextures: Trying to use "+(Q+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,Q}function E(Q){let G=[];return G.push(Q.wrapS),G.push(Q.wrapT),G.push(Q.wrapR||0),G.push(Q.magFilter),G.push(Q.minFilter),G.push(Q.anisotropy),G.push(Q.internalFormat),G.push(Q.format),G.push(Q.type),G.push(Q.generateMipmaps),G.push(Q.mipmapsAutoUpdate),G.push(Q.premultiplyAlpha),G.push(Q.flipY),G.push(Q.unpackAlignment),G.push(Q.colorSpace),G.join()}function R(Q,G){let at=n.get(Q);if(Q.isVideoTexture&&ve(Q),Q.isRenderTargetTexture===!1&&Q.isExternalTexture!==!0&&Q.version>0&&at.__version!==Q.version){let Mt=Q.image;if(Mt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{st(at,Q,G);return}}else Q.isExternalTexture&&(at.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+G)}function D(Q,G){let at=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&at.__version!==Q.version){st(at,Q,G);return}else Q.isExternalTexture&&(at.__webglTexture=Q.sourceTexture?Q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+G)}function k(Q,G){let at=n.get(Q);if(Q.isRenderTargetTexture===!1&&Q.version>0&&at.__version!==Q.version){st(at,Q,G);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+G)}function Y(Q,G){let at=n.get(Q);if(Q.version>0&&at.__version!==Q.version){ht(at,Q,G);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+G)}let q={[sa]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},K={[Pe]:i.NEAREST,[Ba]:i.NEAREST_MIPMAP_NEAREST,[ch]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Of]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},$={[Vf]:i.NEVER,[_h]:i.ALWAYS,[Xf]:i.LESS,[vh]:i.LEQUAL,[Wf]:i.EQUAL,[yh]:i.GEQUAL,[Yf]:i.GREATER,[qf]:i.NOTEQUAL};function j(Q,G){let at=G.magFilter,Mt=G.minFilter;if(G.type===Bn&&G.format!==ti&&G.format!==si&&t.has("OES_texture_float_linear")===!1&&((at!==Pe||Mt!==Pe&&Mt!==Ba)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=Pe,Mt=Mt!==Pe&&Mt!==on&&G.mipmaps.length>0?Ba:Pe),i.texParameteri(Q,i.TEXTURE_WRAP_S,q[G.wrapS]),i.texParameteri(Q,i.TEXTURE_WRAP_T,q[G.wrapT]),(Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Q,i.TEXTURE_WRAP_R,q[G.wrapR]),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,K[at]),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,K[Mt]),G.compareFunction&&(i.texParameteri(Q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Q,i.TEXTURE_COMPARE_FUNC,$[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===Pe||G.minFilter!==ch&&G.minFilter!==yi||G.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||n.get(G).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Q,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),n.get(G).__currentAnisotropy=G.anisotropy}}}function nt(Q,G){let at=!1;Q.__webglInit===void 0&&(Q.__webglInit=!0,G.addEventListener("dispose",P),U(G));let Mt=G.source,gt=d.get(Mt);gt===void 0&&(gt={},d.set(Mt,gt));let Tt=E(G);if(Tt!==Q.__cacheKey){gt[Tt]===void 0&&(gt[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),gt[Tt].usedTimes++;let St=gt[Q.__cacheKey];St!==void 0&&(gt[Q.__cacheKey].usedTimes--,St.usedTimes===0&&O(G)),Q.__cacheKey=Tt,Q.__webglTexture=gt[Tt].texture}return at}function J(Q,G,at){return Math.floor(Math.floor(Q/at)/G)}function tt(Q,G,at,Mt){let Tt=Q.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,G.width,G.height,at,Mt,G.data);else{Tt.sort((zt,et)=>zt.start-et.start);let St=0;for(let zt=1;zt<Tt.length;zt++){let et=Tt[St],dt=Tt[zt],_t=et.start+et.count,wt=J(dt.start,G.width,4),Lt=J(et.start,G.width,4);dt.start<=_t+1&&wt===Lt&&J(dt.start+dt.count-1,G.width,4)===wt?et.count=Math.max(et.count,dt.start+dt.count-et.start):(++St,Tt[St]=dt)}Tt.length=St+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,G.width);for(let zt=0,et=Tt.length;zt<et;zt++){let dt=Tt[zt],_t=Math.floor(dt.start/4),wt=Math.ceil(dt.count/4),Lt=_t%G.width,Bt=Math.floor(_t/G.width),Zt=wt,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Bt,Zt,vt,at,Mt,G.data)}Q.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function st(Q,G,at){let Mt=i.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),G.isData3DTexture&&(Mt=i.TEXTURE_3D);let gt=nt(Q,G),Tt=G.source;e.bindTexture(Mt,Q.__webglTexture,i.TEXTURE0+at);let St=n.get(Tt);if(Tt.version!==St.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&G.image instanceof ImageBitmap)===!1){let vt=de.getPrimaries(de.workingColorSpace),se=G.colorSpace===Yn?null:de.getPrimaries(G.colorSpace),Yt=G.colorSpace===Yn||vt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment);let mt=x(G.image,!1,s.maxTextureSize);mt=jt(G,mt);let bt=r.convert(G.format,G.colorSpace),zt=r.convert(G.type),et=_(G.internalFormat,bt,zt,G.normalized,G.colorSpace,G.isVideoTexture);j(Mt,G);let dt,_t=G.mipmaps,wt=G.isVideoTexture!==!0,Lt=St.__version===void 0||gt===!0,Bt=Tt.dataReady,Zt=C(G,mt);if(G.isDepthTexture)et=m(G.format===si,G.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,et,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,et,mt.width,mt.height,0,bt,zt,null));else if(G.isDataTexture)if(_t.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Zt,et,_t[0].width,_t[0].height);for(let vt=0,se=_t.length;vt<se;vt++)dt=_t[vt],wt?Bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,dt.width,dt.height,bt,zt,dt.data):e.texImage2D(i.TEXTURE_2D,vt,et,dt.width,dt.height,0,bt,zt,dt.data);G.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,Zt,et,mt.width,mt.height),Bt&&tt(G,mt,bt,zt)):e.texImage2D(i.TEXTURE_2D,0,et,mt.width,mt.height,0,bt,zt,mt.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,et,_t[0].width,_t[0].height,mt.depth);for(let vt=0,se=_t.length;vt<se;vt++)if(dt=_t[vt],G.format!==Wn)if(bt!==null)if(wt){if(Bt)if(G.layerUpdates.size>0){let Yt=Ch(dt.width,dt.height,G.format,G.type);for(let Nt of G.layerUpdates){let Gt=dt.data.subarray(Nt*Yt/dt.data.BYTES_PER_ELEMENT,(Nt+1)*Yt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Nt,dt.width,dt.height,1,bt,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,dt.width,dt.height,mt.depth,bt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,et,dt.width,dt.height,mt.depth,0,dt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,dt.width,dt.height,mt.depth,bt,zt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,et,dt.width,dt.height,mt.depth,0,bt,zt,dt.data);G.layerUpdates.size>0&&G.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Zt,et,_t[0].width,_t[0].height);for(let vt=0,se=_t.length;vt<se;vt++)dt=_t[vt],G.format!==Wn?bt!==null?wt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,dt.width,dt.height,bt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,et,dt.width,dt.height,0,dt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,dt.width,dt.height,bt,zt,dt.data):e.texImage2D(i.TEXTURE_2D,vt,et,dt.width,dt.height,0,bt,zt,dt.data)}else if(G.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,et,mt.width,mt.height,mt.depth),Bt)if(G.layerUpdates.size>0){let vt=Ch(mt.width,mt.height,G.format,G.type);for(let se of G.layerUpdates){let Yt=mt.data.subarray(se*vt/mt.data.BYTES_PER_ELEMENT,(se+1)*vt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,mt.width,mt.height,1,bt,zt,Yt)}G.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,bt,zt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,mt.width,mt.height,mt.depth,0,bt,zt,mt.data);else if(G.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,Zt,et,mt.width,mt.height,mt.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,bt,zt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,et,mt.width,mt.height,mt.depth,0,bt,zt,mt.data);else if(G.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,Zt,et,mt.width,mt.height);else{let vt=mt.width,se=mt.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,et,vt,se,0,bt,zt,null),vt>>=1,se>>=1}}else if(G.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==vt){vt.appendChild(mt),p.add(G),vt.onpaint=Gt=>{let me=Gt.changedElements;for(let hn of p)me.includes(hn.image)&&(hn.needsUpdate=!0)},vt.requestPaint();return}let se;try{se=vt.getElementImageDefaultSize(mt)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;vt.requestPaint();return}let Yt=Math.ceil(se.width),Nt=Math.ceil(se.height);if(Yt===0||Nt===0)return;(Lt||Q.__width!==Yt||Q.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),Q.__width=Yt,Q.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,mt,{width:Yt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(wt&&Lt){let vt=kt(_t[0]);e.texStorage2D(i.TEXTURE_2D,Zt,et,vt.width,vt.height)}for(let vt=0,se=_t.length;vt<se;vt++)dt=_t[vt],wt?Bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,bt,zt,dt):e.texImage2D(i.TEXTURE_2D,vt,et,bt,zt,dt);G.generateMipmaps=!1}else if(wt){if(Lt){let vt=kt(mt);e.texStorage2D(i.TEXTURE_2D,Zt,et,vt.width,vt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,zt,mt)}else e.texImage2D(i.TEXTURE_2D,0,et,bt,zt,mt);S(G)&&G.mipmapsAutoUpdate===!0&&w(Mt),St.__version=Tt.version,G.onUpdate&&G.onUpdate(G)}Q.__version=G.version}function ht(Q,G,at){if(G.image.length!==6)return;let Mt=nt(Q,G),gt=G.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+at);let Tt=n.get(gt);if(gt.version!==Tt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+at);let St=de.getPrimaries(de.workingColorSpace),ft=G.colorSpace===Yn?null:de.getPrimaries(G.colorSpace),mt=G.colorSpace===Yn||St===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let bt=G.isCompressedTexture||G.image[0].isCompressedTexture,zt=G.image[0]&&G.image[0].isDataTexture,et=[];for(let Nt=0;Nt<6;Nt++)!bt&&!zt?et[Nt]=x(G.image[Nt],!0,s.maxCubemapSize):et[Nt]=zt?G.image[Nt].image:G.image[Nt],et[Nt]=jt(G,et[Nt]);let dt=et[0],_t=r.convert(G.format,G.colorSpace),wt=r.convert(G.type),Lt=_(G.internalFormat,_t,wt,G.normalized,G.colorSpace),Bt=G.isVideoTexture!==!0,Zt=Tt.__version===void 0||Mt===!0,vt=gt.dataReady,se=C(G,dt);j(i.TEXTURE_CUBE_MAP,G);let Yt;if(G.isDepthTexture){if(Lt=m(G.format===si,G.type),Zt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,dt.width,dt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,dt.width,dt.height,0,_t,wt,null)}else if(bt){Bt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Lt,dt.width,dt.height);for(let Nt=0;Nt<6;Nt++){Yt=et[Nt].mipmaps;for(let Gt=0;Gt<Yt.length;Gt++){let me=Yt[Gt];G.format!==Wn?_t!==null?Bt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Gt,0,0,me.width,me.height,_t,me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Gt,Lt,me.width,me.height,0,me.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Gt,0,0,me.width,me.height,_t,wt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Gt,Lt,me.width,me.height,0,_t,wt,me.data)}}}else{if(Yt=G.mipmaps,Bt&&Zt){Yt.length>0&&se++;let Nt=kt(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Lt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(zt){Bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,et[Nt].width,et[Nt].height,_t,wt,et[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,et[Nt].width,et[Nt].height,0,_t,wt,et[Nt].data);for(let Gt=0;Gt<Yt.length;Gt++){let hn=Yt[Gt].image[Nt].image;Bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Gt+1,0,0,hn.width,hn.height,_t,wt,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Gt+1,Lt,hn.width,hn.height,0,_t,wt,hn.data)}}else{Bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,_t,wt,et[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,_t,wt,et[Nt]);for(let Gt=0;Gt<Yt.length;Gt++){let me=Yt[Gt];Bt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Gt+1,0,0,_t,wt,me.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Gt+1,Lt,_t,wt,me.image[Nt])}}}S(G)&&G.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Tt.__version=gt.version,G.onUpdate&&G.onUpdate(G)}Q.__version=G.version}function ot(Q,G,at,Mt,gt,Tt){let St=r.convert(at.format,at.colorSpace),ft=r.convert(at.type),mt=_(at.internalFormat,St,ft,at.normalized,at.colorSpace),bt=n.get(G),zt=n.get(at);if(zt.__renderTarget=G,!bt.__hasExternalTextures){let et=Math.max(1,G.width>>Tt),dt=Math.max(1,G.height>>Tt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Tt,mt,et,dt,G.depth,0,St,ft,null):e.texImage2D(gt,Tt,mt,et,dt,0,St,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,Q),At(G)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,gt,zt.__webglTexture,0,Jt(G)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,gt,zt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(Q,G,at){if(i.bindRenderbuffer(i.RENDERBUFFER,Q),G.depthBuffer){let Mt=G.depthTexture,gt=Mt&&Mt.isDepthTexture?Mt.type:null,Tt=m(G.stencilBuffer,gt),St=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(G)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(G),Tt,G.width,G.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(G),Tt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Q)}else{let Mt=G.textures;for(let gt=0;gt<Mt.length;gt++){let Tt=Mt[gt],St=r.convert(Tt.format,Tt.colorSpace),ft=r.convert(Tt.type),mt=_(Tt.internalFormat,St,ft,Tt.normalized,Tt.colorSpace);At(G)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(G),mt,G.width,G.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(G),mt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,mt,G.width,G.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(Q,G,at){let Mt=G.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,Q),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(G.depthTexture);gt.__renderTarget=G;let Tt=Mt?G.depthTexture.image[0]:G.depthTexture.image;(!gt.__webglTexture||Tt.width!==G.width||Tt.height!==G.height)&&(Tt.width=G.width,Tt.height=G.height,G.depthTexture.needsUpdate=!0),Mt?Y(G.depthTexture,0):R(G.depthTexture,0);let St=gt.__webglTexture,ft=Jt(G),mt=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,bt=G.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(G.depthTexture.format===ti)At(G)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,mt,St,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,bt,mt,St,0);else if(G.depthTexture.format===si)At(G)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,mt,St,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,bt,mt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(Q){let G=n.get(Q),at=Q.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==Q.depthTexture){let Mt=Q.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),Mt){let gt=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,Mt.removeEventListener("dispose",gt)};Mt.addEventListener("dispose",gt),G.__depthDisposeCallback=gt}G.__boundDepthTexture=Mt}if(Q.depthTexture&&!G.__autoAllocateDepthBuffer)if(at)for(let Mt=0;Mt<6;Mt++)pt(G.__webglFramebuffer[Mt],Q,Mt);else Q.texture.mipmaps.length>0?pt(G.__webglFramebuffer[0],Q,0):pt(G.__webglFramebuffer,Q,0);else if(at){G.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[Mt]),G.__webglDepthbuffer[Mt]===void 0)G.__webglDepthbuffer[Mt]=i.createRenderbuffer(),xt(G.__webglDepthbuffer[Mt],Q,!1);else{let gt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=G.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Tt)}}else if(Q.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=i.createRenderbuffer(),xt(G.__webglDepthbuffer,Q,!1);else{let gt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=G.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(Q,G,at){let Mt=n.get(Q);G!==void 0&&ot(Mt.__webglFramebuffer,Q,Q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&yt(Q)}function Ot(Q){let G=Q.texture,at=n.get(Q),Mt=n.get(G);Q.addEventListener("dispose",b),U(Q);let gt=Q.textures,Tt=Q.isWebGLCubeRenderTarget===!0,St=gt.length>1;if(St||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=G.version,o.memory.textures++),Tt){at.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(G.mipmaps.length>0){at.__webglFramebuffer[ft]=[];for(let mt=0;mt<G.mipmaps.length;mt++)at.__webglFramebuffer[ft][mt]=i.createFramebuffer()}else at.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(G.mipmaps.length>0){at.__webglFramebuffer=[];for(let ft=0;ft<G.mipmaps.length;ft++)at.__webglFramebuffer[ft]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(St)for(let ft=0,mt=gt.length;ft<mt;ft++){let bt=n.get(gt[ft]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(Q.samples>0&&At(Q)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let ft=0;ft<gt.length;ft++){let mt=gt[ft];at.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[ft]);let bt=r.convert(mt.format,mt.colorSpace),zt=r.convert(mt.type),et=_(mt.internalFormat,bt,zt,mt.normalized,mt.colorSpace,Q.isXRRenderTarget===!0),dt=Jt(Q);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,et,Q.width,Q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,at.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),Q.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(at.__webglDepthRenderbuffer,Q,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),j(i.TEXTURE_CUBE_MAP,G);for(let ft=0;ft<6;ft++)if(G.mipmaps.length>0)for(let mt=0;mt<G.mipmaps.length;mt++)ot(at.__webglFramebuffer[ft][mt],Q,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else ot(at.__webglFramebuffer[ft],Q,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);S(G)?w(i.TEXTURE_CUBE_MAP):G.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}else if(St){for(let ft=0,mt=gt.length;ft<mt;ft++){let bt=gt[ft],zt=n.get(bt),et=i.TEXTURE_2D;(Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(et=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,zt.__webglTexture),j(et,bt),ot(at.__webglFramebuffer,Q,bt,i.COLOR_ATTACHMENT0+ft,et,0),S(bt)&&w(et)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((Q.isWebGL3DRenderTarget||Q.isWebGLArrayRenderTarget)&&(ft=Q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Mt.__webglTexture),j(ft,G),G.mipmaps.length>0)for(let mt=0;mt<G.mipmaps.length;mt++)ot(at.__webglFramebuffer[mt],Q,G,i.COLOR_ATTACHMENT0,ft,mt);else ot(at.__webglFramebuffer,Q,G,i.COLOR_ATTACHMENT0,ft,0);S(G)?w(ft):G.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}Q.depthBuffer&&yt(Q)}function Z(Q){let G=Q.textures;for(let at=0,Mt=G.length;at<Mt;at++){let gt=G[at];if(S(gt)&&gt.mipmapsAutoUpdate===!0){let Tt=T(Q),St=n.get(gt).__webglTexture;e.bindTexture(Tt,St),w(Tt),e.unbindTexture()}}}let Dt=[];function Wt(Q){if(Q.samples>0){if(At(Q)===!1){let G=Q.textures,at=Q.width,Mt=Q.height,gt=i.COLOR_BUFFER_BIT,Tt=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(Q),ft=G.length>1;if(ft)for(let bt=0;bt<G.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),Q.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<G.length;bt++){if(Q.resolveDepthBuffer&&(Q.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),Q.stencilBuffer&&Q.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let zt=n.get(G[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,at,Mt,0,0,at,Mt,gt,i.NEAREST),c===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+bt),Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&Dt.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let bt=0;bt<G.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let zt=n.get(G[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(Q.depthBuffer&&Q.storeMultisampledDepthBuffer===!1&&c){let G=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[G])}}}function Jt(Q){return Math.min(s.maxSamples,Q.samples)}function At(Q){let G=n.get(Q);return Q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function ve(Q){let G=o.render.frame;u.get(Q)!==G&&(u.set(Q,G),Q.update())}function jt(Q,G){let at=Q.colorSpace,Mt=Q.format,gt=Q.type;return Q.isCompressedTexture===!0||Q.isVideoTexture===!0||at!==Ui&&at!==Yn&&(de.getTransfer(at)===we?(Mt!==Wn||gt!==bn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",at)),G}function kt(Q){return typeof HTMLImageElement<"u"&&Q instanceof HTMLImageElement?(l.width=Q.naturalWidth||Q.width,l.height=Q.naturalHeight||Q.height):typeof VideoFrame<"u"&&Q instanceof VideoFrame?(l.width=Q.displayWidth,l.height=Q.displayHeight):(l.width=Q.width,l.height=Q.height),l}this.allocateTextureUnit=M,this.resetTextureUnits=L,this.getTextureUnits=V,this.setTextureUnits=y,this.setTexture2D=R,this.setTexture2DArray=D,this.setTexture3D=k,this.setTextureCube=Y,this.rebindTextures=Pt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=At,this.dispose=B}function fy(i,t){function e(n,s=Yn){let r,o=de.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===Wn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===za)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===Qr||n===jr||n===Jr||n===Kr)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Va||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Ya||n===qa||n===Qa||n===ja||n===Zr||n===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Ya)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===Za||n===$a||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===fl||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===$r||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new Hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,p=null,h=null,d=null,g=null,A=typeof XRWebGLBinding<"u",v=new Vh,f={},x=e.getContextAttributes(),S=null,w=null,T=[],_=[],m=new he,C=null,U=null,z=new sn;z.viewport=new ue;let P=new sn;P.viewport=new ue;let b=[z,P],I=new Ea,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let R=T[E];return R===void 0&&(R=new Qs,T[E]=R),R.getTargetRaySpace()},this.getControllerGrip=function(E){let R=T[E];return R===void 0&&(R=new Qs,T[E]=R),R.getGripSpace()},this.getHand=function(E){let R=T[E];return R===void 0&&(R=new Qs,T[E]=R),R.getHandSpace()};function F(E){let R=_.indexOf(E.inputSource);if(R===-1)return;let D=T[R];D!==void 0&&(D.update(E.inputSource,E.frame,l||o),D.dispatchEvent({type:E.type,data:E.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let E=0;E<T.length;E++){let R=_[E];R!==null&&(_[E]=null,T[E].disconnect(R))}N=null,B=null,v.reset();for(let E in f)delete f[E];if(t.setRenderTarget(S),d=null,h=null,p=null,s=null,w=null,M.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(m.width,m.height,!1),U!==null){let E=U.camera;E.fov=U.fov,E.zoom=U.zoom,E.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(m),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,k=null,Y=null;x.depth&&(Y=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,D=x.stencil?si:ti,k=x.stencil?gs:Sn);let q={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(q),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new an(h.textureWidth,h.textureHeight,{format:Wn,type:bn,depthTexture:new Vn(h.textureWidth,h.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let D={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,D),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new an(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),M.setContext(s),M.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(E){for(let R=0;R<E.removed.length;R++){let D=E.removed[R],k=_.indexOf(D);k>=0&&(_[k]=null,T[k].disconnect(D))}for(let R=0;R<E.added.length;R++){let D=E.added[R],k=_.indexOf(D);if(k===-1){for(let q=0;q<T.length;q++)if(q>=_.length){_.push(D),k=q;break}else if(_[q]===null){_[q]=D,k=q;break}if(k===-1)break}let Y=T[k];Y&&Y.connect(D)}}function W(E,R){R===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(R.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let R=E.near,D=E.far;v.texture!==null&&(v.depthNear>0&&(R=v.depthNear),v.depthFar>0&&(D=v.depthFar)),I.near=P.near=z.near=R,I.far=P.far=z.far=D,(N!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,B=I.far),I.layers.mask=E.layers.mask|6,z.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let k=E.parent,Y=I.cameras;W(I,k);for(let q=0;q<Y.length;q++)W(Y[q],k);I.projectionMatrix.copy(z.projectionMatrix),I.projectionMatrixInverse.copy(z.projectionMatrixInverse),U===null&&E.isPerspectiveCamera&&(U={camera:E,fov:E.fov,zoom:E.zoom}),L(E,I,k)};function L(E,R,D){D===null?E.matrix.copy(R.matrixWorld):(E.matrix.copy(D.matrixWorld),E.matrix.invert(),E.matrix.multiply(R.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=aa*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(E){c=E,h!==null&&(h.fixedFoveation=E),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=E)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(E){return f[E]};let V=null;function y(E,R){if(u=R.getViewerPose(l||o),g=R,u!==null){let D=u.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let k=!1;D.length!==I.cameras.length&&(I.cameras.length=0,k=!0);for(let $=0;$<D.length;$++){let j=D[$],nt=null;if(d!==null)nt=d.getViewport(j);else{let tt=p.getViewSubImage(h,j);nt=tt.viewport,$===0&&(t.setRenderTargetTextures(w,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(w))}let J=b[$];J===void 0&&(J=new sn,J.layers.enable($),J.viewport=new ue,b[$]=J),J.matrix.fromArray(j.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(j.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(nt.x,nt.y,nt.width,nt.height),$===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),k===!0&&I.cameras.push(J)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){p=n.getBinding();let $=p.getDepthInformation(D[0]);$&&$.isValid&&$.texture&&v.init($,s.renderState)}if(Y&&Y.includes("camera-access")&&A){t.state.unbindTexture(),p=n.getBinding();for(let $=0;$<D.length;$++){let j=D[$].camera;if(j){let nt=f[j];nt||(nt=new kr,f[j]=nt);let J=p.getCameraImage(j);nt.sourceTexture=J}}}}for(let D=0;D<T.length;D++){let k=_[D],Y=T[D];k!==null&&Y!==void 0&&Y.update(k,R,l||o)}V&&V(E,R),R.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:R}),g=null}let M=new bd;M.setAnimationLoop(y),this.setAnimationLoop=function(E){V=E},this.dispose=function(){}}},my=new be,Bd=new ne;Bd.set(-1,0,0,0,1,0,0,0,1);function gy(i,t){function e(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function n(v,f){f.color.getRGB(v.fogColor.value,Sh(i)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function s(v,f,x,S,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(v,f):f.isMeshLambertMaterial?(r(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(v,f),p(v,f)):f.isMeshPhongMaterial?(r(v,f),u(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(v,f),h(v,f),f.isMeshPhysicalMaterial&&d(v,f,w)):f.isMeshMatcapMaterial?(r(v,f),g(v,f)):f.isMeshDepthMaterial?r(v,f):f.isMeshDistanceMaterial?(r(v,f),A(v,f)):f.isMeshNormalMaterial?r(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?c(v,f,x,S):f.isSpriteMaterial?l(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,e(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,e(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===ze&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,e(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===ze&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,e(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,e(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);let x=t.get(f),S=x.envMap,w=x.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Bd),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,e(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function c(v,f,x,S){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*x,v.scale.value=S*.5,f.map&&(v.map.value=f.map,e(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function l(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,e(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function p(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function h(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function d(v,f,x){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,f){f.matcap&&(v.matcap.value=f.matcap)}function A(v,f){let x=t.get(f).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,t,e,n){let s={},r={};function o(x,S){let w=S.program;n.uniformBlockBinding(x,w,s[x.id])}function a(x,S){let w=s[x.id];w===void 0&&(g(x),w=c(x),s[x.id]=w,x.addEventListener("dispose",v));let T=S.program;n.updateUBOMapping(x,T);let _=t.render.frame;r[x.id]!==_&&(l(x),r[x.id]=_)}function c(x){let S=i.createBuffer(),w=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],w=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,m=w.length;_<m;_++){let C=w[_];if(Array.isArray(C))for(let U=0,z=C.length;U<z;U++)u(C[U],_,U,T);else u(C,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,w,T){if(h(x,S,w,T)===!0){let _=x.__offset,m=x.value;if(Array.isArray(m)){let C=0;for(let U=0;U<m.length;U++){let z=m[U],P=A(z,!0);p(z,x.__data,C),C+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function p(x,S,w){typeof x=="number"||typeof x=="boolean"?S[w]=x:x.isMatrix3?(S[w]=x.elements[0],S[w+1]=x.elements[1],S[w+2]=x.elements[2],S[w+3]=0,S[w+4]=x.elements[3],S[w+5]=x.elements[4],S[w+6]=x.elements[5],S[w+7]=0,S[w+8]=x.elements[6],S[w+9]=x.elements[7],S[w+10]=x.elements[8],S[w+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-w),w):x.toArray(S,w)}function h(x,S,w,T){let _=x.value,m=S+"_"+w;if(Array.isArray(_)){T[m]===void 0&&(T[m]=[]);let C=T[m],U=!1;for(let z=0;z<_.length;z++)d(_[z],C,z)===!0&&(U=!0);return U}return d(_,T,m)}function d(x,S,w){if(S[w]===void 0)return typeof x=="number"||typeof x=="boolean"?S[w]=x:ArrayBuffer.isView(x)?S[w]=x.slice():S[w]=x.clone(),!0;{let T=S[w];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let S=x.uniforms,w=0,T=16;for(let m=0,C=S.length;m<C;m++){let U=Array.isArray(S[m])?S[m]:[S[m]];for(let z=0,P=U.length;z<P;z++){let b=U[z],I=Array.isArray(b.value)?b.value:[b.value],N=Array.isArray(S[m])||Array.isArray(b.value),B=w;for(let O=0,H=I.length;O<H;O++){let W=I[O],L=A(W,N),V=w%T,y=V%L.boundary,M=V+y;w+=y,M!==0&&T-M<L.storage&&(w+=T-M),O===0&&(B=w),w+=L.storage}let F=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new F((w-B)/Float32Array.BYTES_PER_ELEMENT),b.__offset=B}}let _=w%T;return _>0&&(w+=T-_),x.__size=w,x.__cache={},this}function A(x,S){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):te("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(x){let S=x.target;S.removeEventListener("dispose",v),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:f}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function yy(){return ri===null&&(ri=new js(vy,16,16,Wi,Xn),ri.name="DFG_LUT",ri.minFilter=on,ri.magFilter=on,ri.wrapS=Zn,ri.wrapT=Zn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var wl=class{constructor(t={}){let{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let A=d,v=new Set([ka,Oa,za]),f=new Set([bn,Sn,nr,gs,Fa,Ua]),x=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,m=[],C=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,P=!1,b=null,I=null,N=null,B=null;this._outputColorSpace=qe;let F=0,O=0,H=null,W=-1,L=null,V=new ue,y=new ue,M=null,E=new le(0),R=0,D=e.width,k=e.height,Y=1,q=null,K=null,$=new ue(0,0,D,k),j=new ue(0,0,D,k),nt=!1,J=new ds,tt=new da,st=!1,ht=!1,ot=new be,xt=new rt,pt=new ue,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Ot(){return H===null?Y:1}let Z=n;function Dt(X,it){return e.getContext(X,it)}let Wt,Jt,At,ve,jt,kt,Q,G,at,Mt,gt,Tt,St,ft,mt,bt,zt,et,dt,_t,wt,Lt,Bt;try{let X={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),Z===null){let it="webgl2";if(Z=Dt(it,X),Z===null)throw Dt(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(X){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),$t("WebGLRenderer: "+X.message),X}function Zt(){Wt=new Ix(Z),Wt.init(),wt=new fy(Z,Wt),Jt=new yx(Z,Wt,t,wt),At=new hy(Z,Wt),Jt.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),I=Z.createFramebuffer(),N=Z.createFramebuffer(),B=Z.createFramebuffer(),ve=new Dx(Z),jt=new Jv,kt=new uy(Z,Wt,At,jt,Jt,wt,ve),Q=new Rx(z),G=new Lm(Z),Lt=new xx(Z,G),at=new Px(Z,G,ve,Lt),Mt=new Nx(Z,at,G,Lt,ve),et=new Bx(Z,Jt,kt),mt=new _x(jt),gt=new jv(z,Q,Wt,Jt,Lt,mt),Tt=new gy(z,jt),St=new Zv,ft=new sy(Wt),zt=new gx(z,Q,At,Mt,g,c),bt=new cy(z,Mt,Jt),Bt=new xy(Z,ve,Jt,At),dt=new vx(Z,Wt,ve),_t=new Lx(Z,Wt,ve),ve.programs=gt.programs,z.capabilities=Jt,z.extensions=Wt,z.properties=jt,z.renderLists=St,z.shadowMap=bt,z.state=At,z.info=ve}A!==bn&&(U=new Ux(A,e.width,e.height,a,s,r));let vt=new Xh(z,Z);this.xr=vt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let X=Wt.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){let X=Wt.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(X){X===void 0||X===Y||(Y=X,this.setSize(D,k,!1))},this.getSize=function(X){return X.set(D,k)},this.setSize=function(X,it,ut=!0){if(vt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}D=X,k=it,e.width=Math.floor(X*Y),e.height=Math.floor(it*Y),ut===!0&&(e.style.width=X+"px",e.style.height=it+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,X,it)},this.getDrawingBufferSize=function(X){return X.set(D*Y,k*Y).floor()},this.setDrawingBufferSize=function(X,it,ut){D=X,k=it,Y=ut,e.width=Math.floor(X*ut),e.height=Math.floor(it*ut),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,X,it)},this.setEffects=function(X){if(A===bn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(X){for(let it=0;it<X.length;it++)if(X[it].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(X||[])},this.getCurrentViewport=function(X){return X.copy(V)},this.getViewport=function(X){return X.copy($)},this.setViewport=function(X,it,ut,lt){X.isVector4?$.set(X.x,X.y,X.z,X.w):$.set(X,it,ut,lt),At.viewport(V.copy($).multiplyScalar(Ot()).round())},this.getScissor=function(X){return X.copy(j)},this.setScissor=function(X,it,ut,lt){X.isVector4?j.set(X.x,X.y,X.z,X.w):j.set(X,it,ut,lt),At.scissor(y.copy(j).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(X){At.setScissorTest(nt=X)},this.setOpaqueSort=function(X){q=X},this.setTransparentSort=function(X){K=X},this.getClearColor=function(X){return X.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(X=!0,it=!0,ut=!0){let lt=0;if(X){let ct=!1;if(H!==null){let Rt=H.texture.format;ct=v.has(Rt)}if(ct){let Rt=H.texture.type,Ht=f.has(Rt),It=zt.getClearColor(),Ft=zt.getClearAlpha(),qt=It.r,Kt=It.g,oe=It.b;Ht?(x[0]=qt,x[1]=Kt,x[2]=oe,x[3]=Ft,Z.clearBufferuiv(Z.COLOR,0,x)):(S[0]=qt,S[1]=Kt,S[2]=oe,S[3]=Ft,Z.clearBufferiv(Z.COLOR,0,S))}else lt|=Z.COLOR_BUFFER_BIT}it&&(lt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(lt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&Z.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(X){X.setRenderer(this),b=X},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),U!==null&&U.dispose(),zt.dispose(),St.dispose(),ft.dispose(),kt.dispose(),jt.dispose(),Q.dispose(),Mt.dispose(),at.dispose(),Lt.dispose(),Bt.dispose(),gt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Ss),vt.removeEventListener("sessionend",Ts),Oe.stop()};function se(X){X.preventDefault(),wh("WebGLRenderer: Context Lost."),P=!0}function Yt(){wh("WebGLRenderer: Context Restored."),P=!1;let X=ve.autoReset,it=bt.enabled,ut=bt.autoUpdate,lt=bt.needsUpdate,ct=bt.type;Zt(),ve.autoReset=X,bt.enabled=it,bt.autoUpdate=ut,bt.needsUpdate=lt,bt.type=ct}function Nt(X){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function Gt(X){let it=X.target;it.removeEventListener("dispose",Gt),me(it)}function me(X){hn(X),jt.remove(X)}function hn(X){let it=jt.get(X).programs;it!==void 0&&(it.forEach(function(ut){gt.releaseProgram(ut)}),(X.isShaderMaterial||X.isNodeMaterial)&&gt.releaseShaderCache(X))}this.renderBufferDirect=function(X,it,ut,lt,ct,Rt){it===null&&(it=yt);let Ht=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,It=wr(X,it,ut,lt,ct);At.setMaterial(lt,Ht);let Ft=ut.index,qt=1;if(lt.wireframe===!0){if(Ft=at.getWireframeAttribute(ut),Ft===void 0)return;qt=2}let Kt=ut.drawRange,oe=ut.attributes.position,Vt=Kt.start*qt,ae=(Kt.start+Kt.count)*qt;Rt!==null&&(Vt=Math.max(Vt,Rt.start*qt),ae=Math.min(ae,(Rt.start+Rt.count)*qt)),Ft!==null?(Vt=Math.max(Vt,0),ae=Math.min(ae,Ft.count)):oe!=null&&(Vt=Math.max(Vt,0),ae=Math.min(ae,oe.count));let Ce=ae-Vt;if(Ce<0||Ce===1/0)return;Lt.setup(ct,lt,It,ut,Ft);let Ae,Se=dt;if(Ft!==null&&(Ae=G.get(Ft),Se=_t,Se.setIndex(Ae)),ct.isMesh)lt.wireframe===!0?(At.setLineWidth(lt.wireframeLinewidth*Ot()),Se.setMode(Z.LINES)):Se.setMode(Z.TRIANGLES);else if(ct.isLine){let Qe=lt.linewidth;Qe===void 0&&(Qe=1),At.setLineWidth(Qe*Ot()),ct.isLineSegments?Se.setMode(Z.LINES):ct.isLineLoop?Se.setMode(Z.LINE_LOOP):Se.setMode(Z.LINE_STRIP)}else ct.isPoints?Se.setMode(Z.POINTS):ct.isSprite&&Se.setMode(Z.TRIANGLES);if(ct.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))Se.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let Qe=ct._multiDrawStarts,Xt=ct._multiDrawCounts,nn=ct._multiDrawCount,_e=Ft?G.get(Ft).bytesPerElement:1,rs=jt.get(lt).currentProgram.getUniforms();for(let je=0;je<nn;je++)rs.setValue(Z,"_gl_DrawID",je),Se.render(Qe[je]/_e,Xt[je])}else if(ct.isInstancedMesh)Se.renderInstances(Vt,Ce,ct.count);else if(ut.isInstancedBufferGeometry){let Qe=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Xt=Math.min(ut.instanceCount,Qe);Se.renderInstances(Vt,Ce,Xt)}else Se.render(Vt,Ce)};function ye(X,it,ut,lt){b!==null&&X.isNodeMaterial&&b.setObject(lt,X),st===!0&&mt.setState(X,ut,!1),X.transparent===!0&&X.side===Re&&X.forceSinglePass===!1?(X.side=ze,X.needsUpdate=!0,ss(X,it,lt),X.side=Vi,X.needsUpdate=!0,ss(X,it,lt),X.side=Re):ss(X,it,lt)}this.compile=function(X,it,ut=null){ut===null&&(ut=X),b!==null&&b.renderStart(X,it,ut),_=ft.get(ut),_.init(it),C.push(_),ut.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(_.pushLight(ct),ct.castShadow&&_.pushShadow(ct))}),X!==ut&&X.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(_.pushLight(ct),ct.castShadow&&_.pushShadow(ct))}),_.setupLights(),b!==null&&b.updateLights(_.state.lightsArray),ht=this.localClippingEnabled,st=mt.init(this.clippingPlanes,ht),st===!0&&mt.setGlobalState(this.clippingPlanes,it),b!==null&&bt.render(_.state.shadowsArray,ut,it);let lt=new Set;return X.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Rt=ct.material;if(Rt)if(Array.isArray(Rt))for(let Ht=0;Ht<Rt.length;Ht++){let It=Rt[Ht];ye(It,ut,it,ct),lt.add(It)}else ye(Rt,ut,it,ct),lt.add(Rt)}),_=C.pop(),b!==null&&b.renderEnd(),lt},this.compileAsync=function(X,it,ut=null){let lt=this.compile(X,it,ut);return new Promise(ct=>{function Rt(){if(lt.forEach(function(Ht){let Ft=jt.get(Ht).currentProgram;(Ft===void 0||Ft.isReady())&&lt.delete(Ht)}),lt.size===0){ct(X);return}setTimeout(Rt,10)}Wt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ns=null;function bs(X){ns&&ns(X)}function Ss(){Oe.stop()}function Ts(){Oe.start()}let Oe=new bd;Oe.setAnimationLoop(bs),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(X){ns=X,vt.setAnimationLoop(X),X===null?Oe.stop():Oe.start()},vt.addEventListener("sessionstart",Ss),vt.addEventListener("sessionend",Ts),this.render=function(X,it){if(it!==void 0&&it.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;b!==null&&b.renderStart(X,it);let ut=vt.enabled===!0&&vt.isPresenting===!0,lt=U!==null&&(H===null||ut)&&U.begin(z,H);if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(it),it=vt.getCamera()),X.isScene===!0&&X.onBeforeRender(z,X,it,H),_=ft.get(X,C.length),_.init(it),_.state.textureUnits=kt.getTextureUnits(),C.push(_),ot.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?tt.setFromArrayCamera(it):J.setFromProjectionMatrix(ot,Dn,it.reversedDepth),ht=this.localClippingEnabled,st=mt.init(this.clippingPlanes,ht),T=St.get(X,m.length),T.init(),m.push(T),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Ht=z.xr.getDepthSensingMesh();Ht!==null&&vn(Ht,it,-1/0,z.sortObjects)}vn(X,it,0,z.sortObjects),T.finish(),b!==null&&b.updateLights(_.state.lightsArray),z.sortObjects===!0&&T.sort(q,K),Pt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Pt&&zt.addToRenderList(T,X),this.info.autoReset===!0&&this.info.reset(),st===!0&&mt.beginShadows();let ct=_.state.shadowsArray;if(bt.render(ct,X,it),st===!0&&mt.endShadows(),(lt&&U.hasRenderPass())===!1){let Ht=T.opaque,It=T.transmissive;if(_.setupLights(),it.isArrayCamera){let Ft=it.cameras;if(It.length>0)for(let qt=0,Kt=Ft.length;qt<Kt;qt++){let oe=Ft[qt];Es(Ht,It,X,oe)}Pt&&zt.render(X);for(let qt=0,Kt=Ft.length;qt<Kt;qt++){let oe=Ft[qt];yn(T,X,oe,oe.viewport)}}else It.length>0&&Es(Ht,It,X,it),Pt&&zt.render(X),yn(T,X,it)}H!==null&&O===0&&(kt.updateMultisampleRenderTarget(H),kt.updateRenderTargetMipmap(H)),lt&&U.end(z),X.isScene===!0&&X.onAfterRender(z,X,it),Lt.resetDefaultState(),W=-1,L=null,C.pop(),C.length>0?(_=C[C.length-1],kt.setTextureUnits(_.state.textureUnits),st===!0&&mt.setGlobalState(z.clippingPlanes,_.state.camera)):_=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,b!==null&&b.renderEnd()};function vn(X,it,ut,lt){if(X.visible===!1)return;if(X.layers.test(it.layers)){if(X.isGroup)ut=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(it);else if(X.isLight)_.pushLight(X),X.castShadow&&_.pushShadow(X);else if(X.isSprite){let Ht=it.isArrayCamera?tt:J;if(!X.frustumCulled||X.intersectsFrustum(Ht)){lt&&pt.setFromMatrixPosition(X.matrixWorld).applyMatrix4(ot);let It=Mt.update(X),Ft=X.material;Ft.visible&&T.push(X,It,Ft,ut,pt.z,null,it)}}else if(X.isMesh||X.isLine||X.isPoints){let Ht=it.isArrayCamera?tt:J;if(!X.frustumCulled||X.intersectsFrustum(Ht)){let It=Mt.update(X),Ft=X.material;if(lt&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),pt.copy(X.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),pt.copy(It.boundingSphere.center)),pt.applyMatrix4(X.matrixWorld).applyMatrix4(ot)),Array.isArray(Ft)){let qt=It.groups;for(let Kt=0,oe=qt.length;Kt<oe;Kt++){let Vt=qt[Kt],ae=Ft[Vt.materialIndex];ae&&ae.visible&&T.push(X,It,ae,ut,pt.z,Vt,it)}}else Ft.visible&&T.push(X,It,Ft,ut,pt.z,null,it)}}}let Rt=X.children;for(let Ht=0,It=Rt.length;Ht<It;Ht++)vn(Rt[Ht],it,ut,lt)}function yn(X,it,ut,lt){let{opaque:ct,transmissive:Rt,transparent:Ht}=X;_.setupLightsView(ut),st===!0&&mt.setGlobalState(z.clippingPlanes,ut),lt&&At.viewport(V.copy(lt)),ct.length>0&&Pi(ct,it,ut),Rt.length>0&&Pi(Rt,it,ut),Ht.length>0&&Pi(Ht,it,ut),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Es(X,it,ut,lt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[lt.id]===void 0){let Vt=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[lt.id]=new an(1,1,{generateMipmaps:!0,type:Vt?Xn:bn,minFilter:yi,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Rt=_.state.transmissionRenderTarget[lt.id],Ht=lt.viewport||V;Rt.setSize(Ht.z*z.transmissionResolutionScale,Ht.w*z.transmissionResolutionScale);let It=z.getRenderTarget(),Ft=z.getActiveCubeFace(),qt=z.getActiveMipmapLevel();z.setRenderTarget(Rt),z.getClearColor(E),R=z.getClearAlpha(),R<1&&z.setClearColor(16777215,.5),z.clear(),Pt&&zt.render(ut);let Kt=z.toneMapping;z.toneMapping=ii;let oe=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),_.setupLightsView(lt),st===!0&&mt.setGlobalState(z.clippingPlanes,lt),Pi(X,ut,lt),kt.updateMultisampleRenderTarget(Rt),kt.updateRenderTargetMipmap(Rt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ae=0,Ce=it.length;ae<Ce;ae++){let Ae=it[ae],{object:Se,geometry:Qe,material:Xt,group:nn}=Ae;if(Xt.side===Re&&Se.layers.test(lt.layers)){let _e=Xt.side;Xt.side=ze,Xt.needsUpdate=!0,Rn(Se,ut,lt,Qe,Xt,nn),Xt.side=_e,Xt.needsUpdate=!0,Vt=!0}}Vt===!0&&(kt.updateMultisampleRenderTarget(Rt),kt.updateRenderTargetMipmap(Rt))}z.setRenderTarget(It,Ft,qt),z.setClearColor(E,R),oe!==void 0&&(lt.viewport=oe),z.toneMapping=Kt}function Pi(X,it,ut){let lt=it.isScene===!0?it.overrideMaterial:null;for(let ct=0,Rt=X.length;ct<Rt;ct++){let Ht=X[ct],{object:It,geometry:Ft,group:qt}=Ht,Kt=Ht.material;Kt.allowOverride===!0&&lt!==null&&(Kt=lt),It.layers.test(ut.layers)&&Rn(It,it,ut,Ft,Kt,qt)}}function Rn(X,it,ut,lt,ct,Rt){b!==null&&ct.isNodeMaterial&&b.setObject(X,ct),X.onBeforeRender(z,it,ut,lt,ct,Rt),X.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),ct.onBeforeRender(z,it,ut,lt,X,Rt),ct.transparent===!0&&ct.side===Re&&ct.forceSinglePass===!1?(ct.side=ze,ct.needsUpdate=!0,z.renderBufferDirect(ut,it,lt,ct,X,Rt),ct.side=Vi,ct.needsUpdate=!0,z.renderBufferDirect(ut,it,lt,ct,X,Rt),ct.side=Re):z.renderBufferDirect(ut,it,lt,ct,X,Rt),X.onAfterRender(z,it,ut,lt,ct,Rt)}function is(X){let it=0;for(let ut of X)ut.texture!==null&&it++;return it}function ss(X,it,ut){it.isScene!==!0&&(it=yt);let lt=jt.get(X),ct=_.state.lights,Rt=_.state.shadowsArray,Ht=ct.state.version,It=gt.getParameters(X,ct.state,Rt,it,ut,_.state.lightProbeGridArray),Ft=gt.getProgramCacheKey(It),qt=lt.programs;lt.environment=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?it.environment:null,lt.fog=it.fog;let Kt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap;lt.envMap=Q.get(X.envMap||lt.environment,Kt),lt.envMapRotation=lt.environment!==null&&X.envMap===null?it.environmentRotation:X.envMapRotation,qt===void 0&&(X.addEventListener("dispose",Gt),qt=new Map,lt.programs=qt,lt.programVariants=new Map);let oe=qt.get(Ft);if(oe!==void 0){if(lt.currentProgram===oe&&lt.lightsStateVersion===Ht)return Cs(X,It),oe}else It.uniforms=gt.getUniforms(X),b!==null&&X.isNodeMaterial&&b.build(X,ut,It),X.onBeforeCompile(It,z),oe=gt.acquireProgram(It,Ft),qt.set(Ft,oe),lt.uniforms=It.uniforms;let Vt=lt.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(Vt.clippingPlanes=mt.uniform),Cs(X,It),lt.needsLights=wo(X),lt.lightsStateVersion=Ht,lt.needsLights&&(Vt.ambientLightColor.value=ct.state.ambient,Vt.sunLights.value=ct.state.sun,Vt.sunLightShadows.value=ct.state.sunShadow,Vt.directionalLights.value=ct.state.directional,Vt.directionalLightShadows.value=ct.state.directionalShadow,Vt.spotLights.value=ct.state.spot,Vt.spotLightShadows.value=ct.state.spotShadow,Vt.rectAreaLights.value=ct.state.rectArea,Vt.ltc_1.value=ct.state.rectAreaLTC1,Vt.ltc_2.value=ct.state.rectAreaLTC2,Vt.pointLights.value=ct.state.point,Vt.pointLightShadows.value=ct.state.pointShadow,Vt.hemisphereLights.value=ct.state.hemi,Vt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Vt.sunShadowCascade.value=ct.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ct.state.spotLightMatrix,Vt.spotLightMap.value=ct.state.spotLightMap,Vt.pointShadowMatrix.value=ct.state.pointShadowMatrix),lt.numLightProbeGrids=is(_.state.lightProbeGridArray),lt.currentProgram=oe,lt.uniformsList=null,oe}function Ar(X,it,ut,lt,ct){let Rt=jt.get(X),Ht=Rt.currentProgram.id+","+lt+","+ct,It=Rt.programVariants.get(Ht);return It===void 0?(It=ss(X,it,ut),Rt.programVariants.set(Ht,It)):(Rt.currentProgram=It,Rt.uniformsList=null,Rt.outputColorSpace=lt,Rt.toneMapping=ct),It}function hi(X){if(X.uniformsList===null){let it=X.currentProgram.getUniforms();X.uniformsList=ir.seqWithValue(it.seq,X.uniforms)}return X.uniformsList}function Cs(X,it){let ut=jt.get(X);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function wr(X,it,ut,lt,ct){it.isScene!==!0&&(it=yt),kt.resetTextureUnits();let Rt=it.fog,Ht=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?it.environment:null,It=H===null?z.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:de.workingColorSpace,Ft=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,qt=Q.get(lt.envMap||Ht,Ft),Kt=lt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,oe=!!ut.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Vt=!!ut.morphAttributes.position,ae=!!ut.morphAttributes.normal,Ce=!!ut.morphAttributes.color,Ae=ii;lt.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ae=z.toneMapping);let Se=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Qe=Se!==void 0?Se.length:0,Xt=jt.get(lt),nn=_.state.lights;if(st===!0&&(ht===!0||X!==L)){let Te=X===L&&lt.id===W;mt.setState(lt,X,Te)}let _e=!1,rs=!1;lt.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==nn.state.version||ct.isBatchedMesh&&Xt.batching===!1||!ct.isBatchedMesh&&Xt.batching===!0||ct.isBatchedMesh&&Xt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Xt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Xt.instancing===!1||!ct.isInstancedMesh&&Xt.instancing===!0||ct.isSkinnedMesh&&Xt.skinning===!1||!ct.isSkinnedMesh&&Xt.skinning===!0||ct.isInstancedMesh&&Xt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Xt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Xt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Xt.instancingMorph===!1&&ct.morphTexture!==null||Xt.envMap!==qt||lt.fog===!0&&Xt.fog!==Rt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==mt.numPlanes||Xt.numIntersection!==mt.numIntersection)||Xt.vertexAlphas!==Kt||Xt.vertexTangents!==oe||Xt.morphTargets!==Vt||Xt.morphNormals!==ae||Xt.morphColors!==Ce||Xt.morphTargetsCount!==Qe||Xt.numLightProbeGrids!==is(_.state.lightProbeGridArray)?_e=!0:(Xt.outputColorSpace!==It||Xt.toneMapping!==Ae)&&(rs=!0):(_e=!0,Xt.__version=lt.version);let je=Xt.currentProgram;(_e===!0||rs===!0)&&(je=rs===!0?Ar(lt,it,ct,It,Ae):ss(lt,it,ct),b&&lt.isNodeMaterial&&b.onUpdateProgram(lt,je,Xt));let bo=!1,Li=!1,os=!1,xe=je.getUniforms(),Ye=Xt.uniforms;if(At.useProgram(je.program)&&(bo=!0,Li=!0,os=!0),lt.id!==W&&(W=lt.id,Li=!0),bo||L!==X){At.buffers.depth.getReversed()&&X.reversedDepth!==!0&&(X._reversedDepth=!0,X.updateProjectionMatrix()),xe.setValue(Z,"projectionMatrix",X.projectionMatrix),xe.setValue(Z,"viewMatrix",X.matrixWorldInverse);let ke=xe.map.cameraPosition;ke!==void 0&&ke.setValue(Z,xt.setFromMatrixPosition(X.matrixWorld)),Jt.logarithmicDepthBuffer&&xe.setValue(Z,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&xe.setValue(Z,"isOrthographic",X.isOrthographicCamera===!0),L!==X&&(L=X,Li=!0,os=!0)}if(Xt.needsLights&&(nn.state.sunShadowMap.length>0&&xe.setValue(Z,"sunShadowMap",nn.state.sunShadowMap,kt),nn.state.directionalShadowMap.length>0&&xe.setValue(Z,"directionalShadowMap",nn.state.directionalShadowMap,kt),nn.state.spotShadowMap.length>0&&xe.setValue(Z,"spotShadowMap",nn.state.spotShadowMap,kt),nn.state.pointShadowMap.length>0&&xe.setValue(Z,"pointShadowMap",nn.state.pointShadowMap,kt)),ct.isSkinnedMesh){xe.setOptional(Z,ct,"bindMatrix"),xe.setOptional(Z,ct,"bindMatrixInverse");let Te=ct.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),xe.setValue(Z,"boneTexture",Te.boneTexture,kt))}ct.isBatchedMesh&&(xe.setOptional(Z,ct,"batchingTexture"),xe.setValue(Z,"batchingTexture",ct._matricesTexture,kt),xe.setOptional(Z,ct,"batchingIdTexture"),xe.setValue(Z,"batchingIdTexture",ct._indirectTexture,kt),xe.setOptional(Z,ct,"batchingColorTexture"),ct._colorsTexture!==null&&xe.setValue(Z,"batchingColorTexture",ct._colorsTexture,kt));let Un=ut.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&et.update(ct,ut,je),(Li||Xt.receiveShadow!==ct.receiveShadow)&&(Xt.receiveShadow=ct.receiveShadow,xe.setValue(Z,"receiveShadow",ct.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&it.environment!==null&&(Ye.envMapIntensity.value=it.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=yy()),Li){if(xe.setValue(Z,"toneMappingExposure",z.toneMappingExposure),Xt.needsLights&&Rs(Ye,os),Rt&&lt.fog===!0&&Tt.refreshFogUniforms(Ye,Rt),Tt.refreshMaterialUniforms(Ye,lt,Y,k,_.state.transmissionRenderTarget[X.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Te=w,ke=0;for(let jn of _.state.lightProbeGridArray)jn.texture!==null&&(Te.textures[ke]=jn.texture,Te.min[ke]=jn.boundingBox.min,Te.max[ke]=jn.boundingBox.max,Te.resolution[ke]=jn.resolution,Te.intensity[ke]=jn.intensity,ke++);for(let jn in Te)Te[jn].length=ke;Ye.probesSH.value=Te.textures,Ye.probesMin.value=Te.min,Ye.probesMax.value=Te.max,Ye.probesResolution.value=Te.resolution,Ye.probesIntensity.value=Te.intensity}ir.upload(Z,hi(Xt),Ye,kt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ir.upload(Z,hi(Xt),Ye,kt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&xe.setValue(Z,"center",ct.center),xe.setValue(Z,"modelViewMatrix",ct.modelViewMatrix),xe.setValue(Z,"normalMatrix",ct.normalMatrix),xe.setValue(Z,"modelMatrix",ct.matrixWorld),lt.uniformsGroups!==void 0){let Te=lt.uniformsGroups;for(let ke=0,jn=Te.length;ke<jn;ke++){let qu=Te[ke];Bt.update(qu,je),Bt.bind(qu,je)}}return je}function Rs(X,it){X.ambientLightColor.needsUpdate=it,X.sunLights.needsUpdate=it,X.sunLightShadows.needsUpdate=it,X.directionalLights.needsUpdate=it,X.directionalLightShadows.needsUpdate=it,X.pointLights.needsUpdate=it,X.pointLightShadows.needsUpdate=it,X.spotLights.needsUpdate=it,X.spotLightShadows.needsUpdate=it,X.rectAreaLights.needsUpdate=it,X.hemisphereLights.needsUpdate=it}function wo(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(X,it,ut){let lt=jt.get(X);lt.__autoAllocateDepthBuffer=X.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),jt.get(X.texture).__webglTexture=it,jt.get(X.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ut,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(X,it){let ut=jt.get(X);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(X,it=0,ut=0){H=X,F=it,O=ut;let lt=null,ct=!1,Rt=!1;if(X){let It=jt.get(X);if(It.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(Z.FRAMEBUFFER,It.__webglFramebuffer),V.copy(X.viewport),y.copy(X.scissor),M=X.scissorTest,At.viewport(V),At.scissor(y),At.setScissorTest(M),W=-1;return}else if(It.__webglFramebuffer===void 0)kt.setupRenderTarget(X);else if(It.__hasExternalTextures)kt.rebindTextures(X,jt.get(X.texture).__webglTexture,jt.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){let Kt=X.depthTexture;if(It.__boundDepthTexture!==Kt){if(Kt!==null&&jt.has(Kt)&&(X.width!==Kt.image.width||X.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(X)}}let Ft=X.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Rt=!0);let qt=jt.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(qt[it])?lt=qt[it][ut]:lt=qt[it],ct=!0):X.samples>0&&kt.useMultisampledRTT(X)===!1?lt=jt.get(X).__webglMultisampledFramebuffer:Array.isArray(qt)?lt=qt[ut]:lt=qt,V.copy(X.viewport),y.copy(X.scissor),M=X.scissorTest}else V.copy($).multiplyScalar(Y).round(),y.copy(j).multiplyScalar(Y).round(),M=nt;if(ut!==0&&(lt=I),At.bindFramebuffer(Z.FRAMEBUFFER,lt)&&At.drawBuffers(X,lt),At.viewport(V),At.scissor(y),At.setScissorTest(M),ct){let It=jt.get(X.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+it,It.__webglTexture,ut)}else if(Rt){let It=it;for(let Ft=0;Ft<X.textures.length;Ft++){let qt=jt.get(X.textures[Ft]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ft,qt.__webglTexture,ut,It)}}else if(X!==null&&ut!==0){let It=jt.get(X.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,It.__webglTexture,ut)}W=-1};function Le(X){let it=jt.get(X);return(it.__readFormat!==X.format||it.__readType!==X.type)&&(it.__readFormat=X.format,it.__readType=X.type,it.__formatReadable=Jt.textureFormatReadable(X.format),it.__typeReadable=Jt.textureTypeReadable(X.type)),it}this.readRenderTargetPixels=function(X,it,ut,lt,ct,Rt,Ht,It=0){if(!(X&&X.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=jt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let qt=At.getBoundFramebuffer(Z.READ_FRAMEBUFFER);At.bindFramebuffer(Z.READ_FRAMEBUFFER,Ft);try{let Kt=X.textures[It],oe=Kt.format,Vt=Kt.type;X.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+It);let ae=Le(Kt);if(ae.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=X.width-lt&&ut>=0&&ut<=X.height-ct&&Z.readPixels(it,ut,lt,ct,wt.convert(oe),wt.convert(Vt),Rt)}finally{At.bindFramebuffer(Z.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(X,it,ut,lt,ct,Rt,Ht,It=0){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=jt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(it>=0&&it<=X.width-lt&&ut>=0&&ut<=X.height-ct){let qt=At.getBoundFramebuffer(Z.READ_FRAMEBUFFER);At.bindFramebuffer(Z.READ_FRAMEBUFFER,Ft);let Kt=X.textures[It],oe=Kt.format,Vt=Kt.type;X.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+It);let ae=Le(Kt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ce),Z.bufferData(Z.PIXEL_PACK_BUFFER,Rt.byteLength,Z.STREAM_READ),Z.readPixels(it,ut,lt,ct,wt.convert(oe),wt.convert(Vt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(Z.READ_FRAMEBUFFER,qt);let Ae=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Kf(Z,Ae,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ce),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Rt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ce),Z.deleteSync(Ae),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(X,it=null,ut=0){let lt=Math.pow(2,-ut),ct=Math.floor(X.image.width*lt),Rt=Math.floor(X.image.height*lt),Ht=it!==null?it.x:0,It=it!==null?it.y:0;kt.setTexture2D(X,0),At.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ut,0,0,Ht,It,ct,Rt),At.unbindTexture()},this.copyTextureToTexture=function(X,it,ut=null,lt=null,ct=0,Rt=0){let Ht,It,Ft,qt,Kt,oe,Vt,ae,Ce,Ae=X.isCompressedTexture?X.mipmaps[Rt]:X.image;if(ut!==null)Ht=ut.max.x-ut.min.x,It=ut.max.y-ut.min.y,Ft=ut.isBox3?ut.max.z-ut.min.z:1,qt=ut.min.x,Kt=ut.min.y,oe=ut.isBox3?ut.min.z:0;else{let xe=Math.pow(2,-ct);Ht=Math.floor(X.width*xe),It=Math.floor(X.height*xe),X.isDataArrayTexture?Ft=Ae.depth:X.isData3DTexture?Ft=Math.floor(Ae.depth*xe):Ft=1,qt=0,Kt=0,oe=0}lt!==null?(Vt=lt.x,ae=lt.y,Ce=lt.z):(Vt=0,ae=0,Ce=0);let Se=wt.convert(it.format),Qe=wt.convert(it.type),Xt;it.isData3DTexture?(kt.setTexture3D(it,0),Xt=Z.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(kt.setTexture2DArray(it,0),Xt=Z.TEXTURE_2D_ARRAY):(kt.setTexture2D(it,0),Xt=Z.TEXTURE_2D),At.activeTexture(Z.TEXTURE0),At.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,it.flipY),At.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),At.pixelStorei(Z.UNPACK_ALIGNMENT,it.unpackAlignment);let nn=At.getParameter(Z.UNPACK_ROW_LENGTH),_e=At.getParameter(Z.UNPACK_IMAGE_HEIGHT),rs=At.getParameter(Z.UNPACK_SKIP_PIXELS),je=At.getParameter(Z.UNPACK_SKIP_ROWS),bo=At.getParameter(Z.UNPACK_SKIP_IMAGES);At.pixelStorei(Z.UNPACK_ROW_LENGTH,Ae.width),At.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ae.height),At.pixelStorei(Z.UNPACK_SKIP_PIXELS,qt),At.pixelStorei(Z.UNPACK_SKIP_ROWS,Kt),At.pixelStorei(Z.UNPACK_SKIP_IMAGES,oe);let Li=X.isDataArrayTexture||X.isData3DTexture,os=it.isDataArrayTexture||it.isData3DTexture;if(X.isDepthTexture){let xe=jt.get(X),Ye=jt.get(it),Un=jt.get(xe.__renderTarget),Te=jt.get(Ye.__renderTarget);At.bindFramebuffer(Z.READ_FRAMEBUFFER,Un.__webglFramebuffer),At.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ke=0;ke<Ft;ke++)Li&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,jt.get(X).__webglTexture,ct,oe+ke),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,jt.get(it).__webglTexture,Rt,Ce+ke)),Z.blitFramebuffer(qt,Kt,qt+Ht,Kt+It,Vt,ae,Vt+Ht,ae+It,Z.DEPTH_BUFFER_BIT,Z.NEAREST);At.bindFramebuffer(Z.READ_FRAMEBUFFER,null),At.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ct!==0||X.isRenderTargetTexture||jt.has(X)){let xe=jt.get(X),Ye=jt.get(it);At.bindFramebuffer(Z.READ_FRAMEBUFFER,N),At.bindFramebuffer(Z.DRAW_FRAMEBUFFER,B);for(let Un=0;Un<Ft;Un++)Li?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,xe.__webglTexture,ct,oe+Un):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,xe.__webglTexture,ct),os?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ye.__webglTexture,Rt,Ce+Un):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ye.__webglTexture,Rt),ct!==0?Z.blitFramebuffer(qt,Kt,qt+Ht,Kt+It,Vt,ae,Vt+Ht,ae+It,Z.COLOR_BUFFER_BIT,Z.NEAREST):os?Z.copyTexSubImage3D(Xt,Rt,Vt,ae,Ce+Un,qt,Kt,Ht,It):Z.copyTexSubImage2D(Xt,Rt,Vt,ae,qt,Kt,Ht,It);At.bindFramebuffer(Z.READ_FRAMEBUFFER,null),At.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else os?X.isDataTexture||X.isData3DTexture?Z.texSubImage3D(Xt,Rt,Vt,ae,Ce,Ht,It,Ft,Se,Qe,Ae.data):it.isCompressedArrayTexture?Z.compressedTexSubImage3D(Xt,Rt,Vt,ae,Ce,Ae.width,Ae.height,Ft,Se,Ae.data):Z.texSubImage3D(Xt,Rt,Vt,ae,Ce,Ht,It,Ft,Se,Qe,Ae):X.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Rt,Vt,ae,Ht,It,Se,Qe,Ae.data):X.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Rt,Vt,ae,Ae.width,Ae.height,Se,Ae.data):Z.texSubImage2D(Z.TEXTURE_2D,Rt,Vt,ae,Ht,It,Se,Qe,Ae);At.pixelStorei(Z.UNPACK_ROW_LENGTH,nn),At.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,_e),At.pixelStorei(Z.UNPACK_SKIP_PIXELS,rs),At.pixelStorei(Z.UNPACK_SKIP_ROWS,je),At.pixelStorei(Z.UNPACK_SKIP_IMAGES,bo),Rt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&Z.generateMipmap(Xt),At.unbindTexture()},this.initRenderTarget=function(X){jt.get(X).__webglFramebuffer===void 0&&kt.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?kt.setTextureCube(X,0):X.isData3DTexture?kt.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?kt.setTexture2DArray(X,0):kt.setTexture2D(X,0),At.unbindTexture()},this.resetState=function(){F=0,O=0,H=null,At.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var _i=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),so=(i,t,e)=>({value:new rt(i,t,e)}),Wh=new js(new Uint8Array([255,255,255,255]),1,1);Wh.needsUpdate=!0;var Tl={uT:{value:0},uRes:{value:new he(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new le},uTop:{value:new le},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:so(.4,.8,.45),uSunC:so(.6,.6,.6),uSkyC:so(.5,.5,.5),uGndC:so(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new ue(0,-999,0,0))},uLampC:so(1,.72,.4),uSh:{value:Wh},uShM:{value:new be},uShOn:{value:0}},Yh=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,Nd=Wh,Ie=Tl,lr=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Fd="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",_y=_i?.3:.8,Ud=()=>new Ge({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Tl),side:Re,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Fd}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${_i?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),My=()=>new Ge({uniforms:Object.assign({uSway:{value:0}},Tl),side:Re,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${Fd}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${Yh}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${_y});
    ${_i?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),tn=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(a,c)=>Math.round(a[c]*50)+","+Math.round(a[c+1]*50)+","+Math.round(a[c+2]*50),e=new Set,{p:n,a:s,b:r,g:o}=this;for(let a=0;a<n.length;a+=9){let c=[t(n,a),t(n,a+3),t(n,a+6)];for(let l=0;l<3;l++){let u=c[l],p=c[(l+1)%3];e.add(u<p?u+p:p+u)}}for(let a=0;a<s.length;a+=3){let c=t(s,a),l=t(r,a),u=a/3*2+1;o[u]>0&&e.has(c<l?c+l:l+c)&&(o[u]=-o[u])}return this}poly(t,e,n,s,r){for(let o=0;o<t.length-(n?0:1);o++)this.line(t[o],t[(o+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(a=>a+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let o=s??this.grp;return this.pg.push(o,o,o),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),o=Math.sin(s||0);return(a,c,l)=>[t+a*r+l*o,e+c,n-a*o+l*r]}box(t,e,n,s,r,o,a,c,l){l=l||{};let u=this.put(t,e,n,a),p=s/2,h=o/2,d=l.slope||0,g=this.fc,A=[u(-p,0,-h),u(p,0,-h),u(p,0,h),u(-p,0,h),u(-p,r,-h),u(p,r,-h),u(p,r+d,h),u(-p,r+d,h)];c&&(this.fc=c);for(let v of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...v.map(f=>A[f]),l.g);if(this.fc=g,c)for(let[v,f]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!l.flat||v>3||f>3)&&this.line(A[v],A[f],c,l.g,l.w);return u}tube(t,e,n,s,r,o,a,c,l){l=l||{};let u=this.fc;c&&(this.fc=c);let p=(h,d,g)=>{let A=(g/a+(l.turn||0))*Math.PI*2;return[t+Math.sin(A)*h,e+d,n+Math.cos(A)*h]};for(let h=0;h<a;h++){let d=p(s,0,h),g=p(s,0,h+1),A=p(r,o,h+1),v=p(r,o,h);l.open||this.quad(d,g,A,v,l.g),c&&(s&&this.line(d,g,c,l.g,l.w),r&&this.line(v,A,c,l.g,l.w),l.skip&&h%l.skip||this.line(d,v,c,l.g,l.w))}return this.fc=u,this}ring(t,e,n,s,r,o){let a=Array.from({length:n},(c,l)=>{let u=l/n*Math.PI*2;return t(Math.cos(u)*e,Math.sin(u)*e)});return this.poly(a,s,!0,r,o)}land(t,e,n,s){let r=(a,c)=>[t.x0+a*t.step,t.h[c*t.nx+a],t.z0+c*t.step],o=this.fc;for(let a=0;a<t.nz-1;a++)for(let c=0;c<t.nx-1;c++)this.fc=n(t.x0+(c+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+c])||o,this.tri(r(c,a),r(c,a+1),r(c+1,a),s).tri(r(c+1,a),r(c,a+1),r(c+1,a+1),s);this.fc=o;for(let a=0;a<t.nz;a++)for(let c=0;c<t.nx;c++){if(c<t.nx-1&&a%e===0){let l=n(t.x0+(c+.5)*t.step,t.z0+a*t.step,t.h[a*t.nx+c]);l&&this.line(r(c,a),r(c+1,a),l,s)}if(a<t.nz-1&&c%e===0){let l=n(t.x0+c*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+c]);l&&this.line(r(c,a),r(c,a+1),l,s)}}return this}mesh(t){t=t||{};let e=new rn;if(this.p.length){let l=new ln;l.setAttribute("position",new De(this.p,3)),l.setAttribute("fc",new De(this.pc,3)),l.setAttribute("g",new De(this.pg,1));let u=new Be(l,My());u.material.uniforms.uSway.value=t.sway||0,u.frustumCulled=!!t.cull,u.matrixAutoUpdate=!t.still,e.add(u)}let{a:n,b:s,c:r,g:o}=this;if(_i)o=o.map((l,u)=>u%2?Math.abs(l):l);else{let l=[];for(let p=0;p<n.length/3;p++)o[p*2+1]>0&&l.push(p);let u=(p,h)=>{let d=new Float32Array(l.length*h);return l.forEach((g,A)=>{for(let v=0;v<h;v++)d[A*h+v]=p[g*h+v]}),d};[n,s,r,o]=[u(n,3),u(s,3),u(r,3),u(o,2)]}let a=new Zs;a.setAttribute("position",new De([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iA",new xi(new Float32Array(n),3)),a.setAttribute("iB",new xi(new Float32Array(s),3)),a.setAttribute("iC",new xi(new Float32Array(r),3)),a.setAttribute("iG",new xi(new Float32Array(o),2)),a.instanceCount=n.length/3;let c=new Be(a,Ud());return c.material.uniforms.uSway.value=t.sway||0,c.frustumCulled=!1,c.renderOrder=1,c.layers.set(1),e.add(c),e.lines=c,e.count=a.instanceCount,e}},ar=class{constructor(t){this.max=t;let e=this.geo=new Zs;e.setAttribute("position",new De([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new xi(new Float32Array(t*s),s);r.setUsage(Mh),e.setAttribute(n,r)}this.mesh=new Be(e,Ud()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let o=this.geo.attributes;o.iA.array.set(t,r*3),o.iB.array.set(e,r*3),o.iC.array.set(n,r*3),o.iG.array[r*2]=0,o.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function zd(){let i=new Be(new Gr(1,24,16),new Ge({uniforms:Tl,side:ze,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i.layers.set(1),i}var cr=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var hr=Math.PI*2,Od=56,ro=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Ay(i){let t=new Map,e=(p,h,d)=>{let g=p===5||p===7?"all"+p:Math.floor(h/Od)+","+Math.floor(d/Od),A=t.get(g);return A||(A=new tn,A.box3=new ni,A.all=g[0]==="a",t.set(g,A)),A},n=new rt,{p:s,pg:r,a:o,b:a,c,g:l}=i,u=Object.keys(i).filter(p=>p!=="p"&&!["a","b","c"].includes(p)&&Array.isArray(i[p])&&s.length&&i[p].length===s.length);for(let p=0;p<r.length;p+=3){let h=p*3,d=e(r[p],(s[h]+s[h+3]+s[h+6])/3,(s[h+2]+s[h+5]+s[h+8])/3);for(let g=0;g<9;g++)d.p.push(s[h+g]);for(let g of u)for(let A=0;A<9;A++)d[g].push(i[g][h+A]);d.pg.push(r[p],r[p],r[p]);for(let g=0;g<9;g+=3)d.box3.expandByPoint(n.set(s[h+g],s[h+g+1],s[h+g+2]))}for(let p=0;p<o.length;p+=3){let h=p/3*2,d=e(l[h],(o[p]+a[p])/2,(o[p+2]+a[p+2])/2);d.a.push(o[p],o[p+1],o[p+2]),d.b.push(a[p],a[p+1],a[p+2]),d.c.push(c[p],c[p+1],c[p+2]),d.g.push(l[h],l[h+1]),d.box3.expandByPoint(n.set(o[p],o[p+1],o[p+2])).expandByPoint(n.set(a[p],a[p+1],a[p+2]))}return[...t.values()]}function kd(i,t={}){let e=i.pal,n=new rn,s=[],r=[],o=new ar(14e3),a=[0,0,0,0,0,7,1,1],c=()=>{Ie.uBg.value.setRGB(...e.bg,Ui),Ie.uTop.value.setRGB(...e.top,Ui),Ie.uFog.value=e.fog,Ie.uDay.value=e.day};c(),n.add(zd());let l=(b,I,N)=>{for(let B of Ay(b.sort())){let F=B.mesh(Object.assign({still:1},N)),O=B.box3.getBoundingSphere(new Oi);O.radius+=3;for(let H of F.children)H.material.side=Re,!B.all&&(H.geometry.boundingSphere=O,H.frustumCulled=!0);n.add(F),B.all?i.water==null&&r.push(F):s.push({G:F,s:O,far:I})}},u=e.reach||3.6/e.fog;l(i.frame,u),i.fine&&l(i.fine,e.fine||90),i.weed&&l(i.weed,u,{sway:i.weedBase});let p=(i.mills||[]).map(b=>{let I=b.frame.sort().mesh();return I.lines.material.side=Re,I.position.set(b.x,b.y,b.z),I.rotation.order="YXZ",I.rotation.y=b.yaw||0,n.add(I),{G:I,m:b}});o.mesh.material.side=Re,n.add(o.mesh);let h=(b,I,N,B)=>o.line(b,I,N,B),d=(b,I,N,B,F)=>{let O=b(I,0);for(let H=1;H<=N;H++){let W=H/N*hr,L=b(Math.cos(W)*I,Math.sin(W)*I);h(O,L,B,F),O=L}},g=(b,I,N)=>(B,F)=>[b+B,I,N+F],A=(b,I,N,B)=>{let F=Math.cos(B),O=Math.sin(B);return(H,W)=>[b+H*F,I+W,N-H*O]};function v(b,I,N,B){let F=b.wake==null?1:b.wake,O=ro(e.bg,b.col||e.lamp,.2+.8*F),H=b.y+(b.float?0:1.2),W=.42+.06*Math.sin(B*2+I),L=y=>(M,E)=>[b.x+M*Math.cos(y),H+E,b.z+M*Math.sin(y)];for(let y=0;y<3;y++)d(L(B*.5+y*hr/6),W,14,O,1.8);d(g(b.x,b.y+(b.float?-1:.1),b.z),1.3+.5*(B*.5%1),20,O,1);let V=5*F+N*34;for(let[y,M]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])h([b.x+y,H+.6,b.z+M],[b.x+y,H+V,b.z+M],ro(e.bg,O,.35+.65*N),1+N)}function f(b,I,N){let B=ro(e.ink,e.lamp,I),F=b.up?g(b.x,b.y,b.z):A(b.x,b.y+b.r*.96,b.z,b.yaw);for(let O=0;O<3;O++)d(F,b.r*(1-O*.07),40,B,1.6-O*.3);for(let O=0;O<12;O++){let H=O/12*hr+N*(.1+I*.5),W=Math.cos(H),L=Math.sin(H);h(F(W*b.r,L*b.r),F(W*b.r*1.12,L*b.r*1.12),B,1.6)}if(I>.05)for(let O=0;O<5;O++)d(F,b.r*((O/5+N*.12)%1),30,ro(e.bg,B,I),.9)}let x=t.props===!1?[]:i.props.map(b=>{let I=new tn,N=b.col||e.lamp;if(b.r){let F=(O,H)=>{let W=Math.PI*O/6,L=hr*H/10;return[Math.sin(W)*Math.cos(L)*b.r,Math.cos(W)*b.r,Math.sin(W)*Math.sin(L)*b.r]};I.fc=N;for(let O=0;O<6;O++)for(let H=0;H<10;H++)I.quad(F(O,H),F(O,H+1),F(O+1,H+1),F(O+1,H));for(let O of[(H,W)=>[H,W,0],(H,W)=>[0,H,W],(H,W)=>[H,0,W]])I.ring(O,b.r*1.005,16,N,0,1.2)}else if(b.cone)I.tube(0,-b.hy,0,b.hx*1.2,.03,b.hy*2,8,N,{w:1.1}).ring((F,O)=>[F,-b.hy*.1,O],b.hx*.7,8,N,0,1.4);else if(I.fc=N,I.box(0,-b.hy,0,b.hx*2,b.hy*2,b.hz*2,0,N,{w:1.2}),b.hx>.3)for(let F of[b.hz,-b.hz])I.line([-b.hx,-b.hy,F],[b.hx,b.hy,F],N);let B=I.mesh();return B.lines.material.side=Re,B.matrixAutoUpdate=!1,n.add(B),B}),S=new un,w=new rt,T=new rt(1,1,1);function _(b,I){if(b.r)I.matrix.compose(w.set(...b.c),S.set(...b.rot),T);else{let[N,B,F,O]=i.P.basis(b);I.matrix.set(N[0],B[0],F[0],O[0],N[1],B[1],F[1],O[1],N[2],B[2],F[2],O[2],0,0,0,1)}I.matrixWorldNeedsUpdate=!0}let m=(b,I,N)=>Math.abs(b-C.x)+Math.abs(I-C.z)<N,C=new rt;function U(b,I){let N=I*(b.v||.06),B=(b.x||0)+Math.cos(N)*b.r,F=(b.z||0)+Math.sin(N)*b.r,O=b.y+Math.sin(I*.2)*3,H=b.k||1,W=Math.cos(-N),L=Math.sin(-N),V=(K,$,j)=>[B+K*W+j*L,O+$,F-K*L+j*W],y=16,M=K=>H*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+K*.94)),.75)*(1-K*.45),E=K=>H*Math.sin(I*.9-K*3)*1.2*K*K,R=19*H,D=null;for(let K=0;K<=y;K++){let $=K/y,j=R*(.45-$),nt=Math.max(.12,M($)),J=[];for(let tt=0;tt<12;tt++){let st=tt/12*hr;J.push(V(Math.cos(st)*nt,Math.sin(st)*nt*.86+E($),j))}for(let tt=0;tt<12;tt++)h(J[tt],J[(tt+1)%12],e.whale,.8),D&&tt%2===0&&h(D[tt],J[tt],e.whale,1);D=J}let k=E(1),Y=k+Math.sin(I*.9-3.4)*1.3*H,q=-R*.55;for(let K of[1,-1]){o.poly([V(0,k,q),V(K*3.4*H,Y,q-2.6*H),V(K*2.6*H,Y,q-1.6*H),V(0,Y*.6+k*.4,q-1.2*H)],e.whale,0,1.2);let $=Math.sin(I*.7)*.8;o.poly([V(K*2.2*H,-1*H,R*.2),V(K*5.6*H,(-2+$)*H,R*.05),V(K*4.6*H,(-2+$)*H,-R*.03),V(K*2.2*H,-1*H,R*.1)],e.whale,0,1.2)}}function z(b,I){let N=.5+.5*Math.sin(I*1.3+b.p),B=b.y+Math.sin(I*.4+b.p)*1.2,F=b.r*(.86+.2*N),O=b.r*(.95-.25*N),H=e.jelly;for(let[W,L]of[[1,0],[.82,.5],[.45,.85]])d(g(b.x,B+O*L,b.z),F*W,14,H,1);for(let W=0;W<7;W++){let L=W/7*hr,V=Math.cos(L),y=Math.sin(L);o.poly([[b.x,B+O,b.z],[b.x+V*F*.45,B+O*.85,b.z+y*F*.45],[b.x+V*F*.82,B+O*.5,b.z+y*F*.82],[b.x+V*F,B,b.z+y*F]],H,0,.8);let M=[];for(let E=0;E<=5;E++)M.push([b.x+V*F*(1-E*.1)+Math.sin(I*1.1+E+W)*.12*E,B-E*b.r*.5,b.z+y*F*(1-E*.1)+Math.cos(I*.9+E+W)*.12*E]);o.poly(M,H,0,.6)}}function P(b,I){for(let N=0;N<b.n;N++){let B=b.a+I*b.v+N*.09+Math.sin(N*7)*.05,F=b.r+Math.sin(N*3.7)*1.8,O=(b.x||0)+Math.cos(B)*F,H=(b.z||0)+Math.sin(B)*F,W=b.y+Math.sin(N*5.1)*1.4+Math.sin(I+N)*.2,L=-Math.sin(B),V=Math.cos(B),y=.38,M=Math.sin(I*9+N)*.12,E=(R,D,k)=>[O+L*R+Math.cos(B)*k,W+D,H+V*R+Math.sin(B)*k];o.poly([E(y,0,0),E(0,.16,0),E(-y*.7,0,M),E(-y*1.2,.15,M*2),E(-y*1.2,-.15,M*2),E(-y*.7,0,M),E(0,-.16,0),E(y,0,0)],e.fish,0,1)}}return{root:n,live:o,parts:s,lit:a,tick(b,I,N,B,F,O=b){c(),Ie.uT.value=b,C.copy(N.position);let H=Math.min(1,I*1.6);for(let L=0;L<3;L++)a[L+1]+=((B.includes(L)?1:0)-a[L+1])*H;let W=B.length>0;a[4]+=((W||!i.lights.length?1:0)-a[4])*H,Ie.uLit.value=a;for(let L of s)L.G.visible=F?L.far>95:C.distanceTo(L.s.center)-L.s.radius<L.far;for(let L of r)L.visible=!F;for(let{G:L,m:V}of p)L.rotation.z=b*(V.v||.5);i.tick&&i.tick(b,I),o.begin(),i.lights.forEach((L,V)=>v(L,V,a[V+1],b)),i.gate&&!i.gate.hide&&f(i.gate,a[4],b);for(let L of i.rings||[])if(m(L.x,L.z,160)){let V=A(L.x,L.y,L.z,L.yaw);for(let y=0;y<3;y++)d(V,L.r*(1-.12*((b*.8+y/3)%1)),26,e.lamp,1.4)}if(x.forEach((L,V)=>{let y=i.props[V];L.visible=m(y.c[0],y.c[2],110),L.visible&&_(y,L)}),i.whale)for(let L of[].concat(i.whale))U(L,b);for(let L of i.jelly||[])m(L.x,L.z,110)&&z(L,b);for(let L of i.fish||[])P(L,b);i.draw&&i.draw(o,O,e,{ring:d,flat:g,face:A,near:m,mix:ro}),o.end()},dispose(){n.traverse(b=>{b.geometry&&b.geometry.dispose(),b.material&&b.material.dispose()}),n.removeFromParent()}}}function Hd(i){let t=new wl({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new Br,n=new sn(55,1,.08,900);t.autoClear=!0,n.layers.enable(1);let s=42,r=2048,o=new an(r,r,{depthTexture:new Vn(r,r,Sn)}),a=new Ks(-s,s,s,-s,1,260),c=new rt,l=new rt,u=new rt,p=new rt(0,1,0),h=Ie.uLamp.value,d={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}},g=I=>Object.assign({},d[I.mode==="swim"?"sea":I.pal.day?"day":"night"],I.pal.light);function A(I){Ie.uSun.value.set(...I.sun).normalize(),Ie.uSunC.value.set(...I.c),Ie.uSkyC.value.set(...I.sky),Ie.uGndC.value.set(...I.gnd)}function v(I){let N=Ie.uSun.value,B=s*2/r;l.crossVectors(p,N).normalize(),u.crossVectors(N,l),c.set(I.x,I.y,I.z);let F=Math.round(c.dot(l)/B)*B,O=Math.round(c.dot(u)/B)*B,H=c.dot(N);c.set(0,0,0).addScaledVector(l,F).addScaledVector(u,O).addScaledVector(N,H),a.position.copy(c).addScaledVector(N,130),a.up.set(0,1,0),a.lookAt(c),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),Ie.uShOn.value=0,Ie.uSh.value=Nd,t.setRenderTarget(o),t.clear(),t.render(e,a),t.setRenderTarget(null),Ie.uShM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Ie.uSh.value=o.depthTexture,Ie.uShOn.value=1}function f(I,N){let B=(I.lamps||[]).map(F=>[Math.hypot(F[0]-N.x,F[2]-N.z),F]).sort((F,O)=>F[0]-O[0]);for(let F=0;F<6;F++){let O=B[F];O?h[F].set(...O[1],1.1*Math.min(1,Math.max(0,(70-O[0])/15))):h[F].set(0,-999,0,0)}}let x=null,S=null,w=null,T=null,_=1.5;function m(I){x&&x.dispose(),x=kd(I.w),e.add(x.root),S=I.w.pal,A(g(I.w)),T&&z(null),w&&C(w,S)}let C=(I,N)=>{I.look.uInk.value.setRGB(...N.hero),I.look.uBg.value.setRGB(...N.bg),I.look.uFace?I.look.uFace.value=.32:I.look.uTint.value=N.day?.25:1,I.bikeMat.color.setRGB(...N.lamp,qe)};function U(I){w&&e.remove(w.root),w=I,e.add(I.root),S&&C(I,S)}function z(I){T&&e.remove(T.root),T=I,I&&(e.add(I.root),C(I,S))}function P(I,N,B,F){x.tick(B,F,n,N.lit,!1,I.space.time),_i||(f(I.w,I.b),v(I.b)),t.render(e,n)}return{gl:t,cam:n,world:m,base:g,light:A,meet:z,setHero:U,draw:P,size:(I,N,B)=>{_=Math.min(B,window.devicePixelRatio||1),t.setPixelRatio(_),t.setSize(I,N,!1),n.aspect=I/N,Ie.uRes.value.set(I/2,N/2),Ie.uPx.value=.62}}}var qh=(i,t,e)=>Math.max(t,Math.min(e,i)),Qh=i=>Math.atan2(Math.sin(i),Math.cos(i)),oo=(i,t)=>1-Math.exp(-i/t),jh=(i,t,e)=>i+(t-i)*e,wy={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},El=.17;function Gd(){let i={yaw:0,pitch:El,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=El,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=Qh(i.yaw+t),i.pitch=qh(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-El,o=Math.cos(r),a=[n*o*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*o*t.y+n*t.x],c=Math.hypot(...a);return c>1&&(a=a.map(l=>l/c)),{x:a[0],y:a[1],z:a[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=Qh(i.yaw+qh(Qh(t.yaw-i.yaw),-1.4,1.4)*oo(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(El-i.pitch)*oo(n,1.6))),i.y=t.air||t.mode==="swim"?jh(i.y,t.y,oo(n,.08)):jh(i.y,t.y,oo(n,.12))},i.place=(t,e,n,s,r)=>{let o=e.b,a=t.aspect<1,c=wy[o.mode],l=qh((o.v-6)/10,0,1),u=i.yaw,p=i.pitch,h=(a?c[1]:c[0])+l*1.2;s&&(u=o.yaw+2.5+Math.sin(r*.13)*.35,p=.06,h=a?5.6:5);let d=[o.x,i.y+c[2],o.z],g=Math.cos(p),A=[d[0]-Math.sin(u)*g*h,d[1]+.3+Math.sin(p)*h,d[2]-Math.cos(u)*g*h],v=Math.min(e.w.P.clear(d,A),e.space.sight(d,A));i.k=Math.min(v,i.k+(v-i.k)*oo(n,.35));let f=d.map((S,w)=>jh(S,A[w],i.k));f[1]=Math.max(f[1],e.w.P.at(f[0],f[2])+.3),e.w.water!=null&&(f[1]=Math.max(f[1],e.w.water+.35)),t.position.set(...f);let x=[d[0]+Math.sin(u)*1.6,d[1]+.1,d[2]+Math.cos(u)*1.6];s&&(x=a?[d[0],d[1]-1.35,d[2]]:[d[0]+Math.cos(u)*1.55,d[1]-.1,d[2]-Math.sin(u)*1.55]),t.lookAt(...x),t.fov=(a?62:52)+l*8,t.updateProjectionMatrix()},i}var Vd={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function Xd(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,o=u=>{n.delete(u.pointerId),s===u.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},a=i.canvas,c=i.stick.firstElementChild;a.addEventListener("pointerdown",u=>{if(i.on()){try{a.setPointerCapture(u.pointerId)}catch{}n.set(u.pointerId,[u.clientX,u.clientY]),u.pointerType!=="mouse"&&s===null&&u.clientX<innerWidth/2&&(s=u.pointerId,e.o=[u.clientX,u.clientY],i.stick.style.left=u.clientX+"px",i.stick.style.top=u.clientY+"px",c.style.transform="",i.stick.hidden=!1)}}),a.addEventListener("pointermove",u=>{let p=n.get(u.pointerId);if(p){if(u.pointerId===s){let h=(u.clientX-e.o[0])/52,d=(u.clientY-e.o[1])/52,g=Math.hypot(h,d);g>1&&(h/=g,d/=g),e.x=h,e.y=-d,c.style.transform=`translate(${h*40}px,${d*40}px)`}else{let h=3.4/Math.min(innerWidth,800);i.look(-(u.clientX-p[0])*h,(u.clientY-p[1])*h*.7)}n.set(u.pointerId,[u.clientX,u.clientY])}});for(let u of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(u,o);for(let[u,p]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(u,h=>{r=p,h.preventDefault()});i.button.addEventListener("contextmenu",u=>u.preventDefault());for(let u of["touchstart","touchmove"])a.addEventListener(u,p=>{i.on()&&p.preventDefault()},{passive:!1});addEventListener("keydown",u=>{if(!i.on()||u.ctrlKey||u.metaKey||u.altKey)return;let p=Vd[u.code];!p||p==="act"&&u.target.closest&&u.target.closest("button")||(t[p]=1,u.preventDefault())}),addEventListener("keyup",u=>{let p=Vd[u.code];p&&(t[p]=0)});let l=()=>{for(let u in t)t[u]=0;r=0;for(let u of[...n.keys()])o({pointerId:u})};return addEventListener("blur",l),document.addEventListener("visibilitychange",l),{calm:l,key:t,st:e,read(){let u=e.x+(t.d?1:0)-(t.a?1:0),p=e.y+(t.w?1:0)-(t.s?1:0),h=Math.hypot(u,p);h>1&&(u/=h,p/=h,h=1),h<.12&&(u=p=0);let d=t.slow?.3:1;return{x:u*d,y:p*d,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var sb=Pn(Rl()),rb=Pn(Wd()),ob=Pn(Yd()),ab=Pn(qd()),lb=Pn(Qd()),cb=Pn(jd()),hb=Pn(Jd());var Fl=i=>new rt(i[0],i[1],i[2]),Tn=(i,t,e,n)=>{let s=(r,o)=>{let a=r.clone().normalize(),c=o.clone().addScaledVector(a,-o.dot(a)).normalize();return new be().makeBasis(a,c,new rt().crossVectors(a,c))};return new un().setFromRotationMatrix(s(Fl(e),Fl(n)).multiply(s(Fl(i),Fl(t)).transpose()))};function Kd(i){let t=i.humanoid,e=x=>t.getNormalizedBoneNode(x),n=x=>t.getRawBoneNode(x),s=x=>x.getWorldPosition(new rt);i.scene.updateMatrixWorld(!0);let r={};for(let x of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[x]=s(n(x));let o=(r.leftUpperLeg.y-r.leftFoot.y)/.785,a=e("hips").position.clone(),c={},l=(x,S,w)=>{c[x]=S;let T=e(x);T&&T.quaternion.copy(w?c[w].clone().invert().multiply(S):S)},u=[1,0,0],p=[0,1,0],h=[0,0,1],d=x=>x.map(S=>-S),g=(x,S,w)=>x.map((T,_)=>T+(S[_]-T)*w),A=(x,S)=>x.map((w,T)=>w-S[T]),v=(x,S)=>[x[1]*S[2]-x[2]*S[1],x[2]*S[0]-x[0]*S[2],x[0]*S[1]-x[1]*S[0]];function f(x,S){l("hips",Tn(p,u,x.up,x.left)),l("spine",Tn(p,u,g(x.up,x.cu,.4),g(x.left,x.cl,.35)),"hips"),l("chest",Tn(p,u,g(x.up,x.cu,.8),g(x.left,x.cl,.7)),"spine"),l("upperChest",Tn(p,u,x.cu,x.cl),"chest");let w=v(x.hu,x.hf);l("neck",Tn(p,u,g(x.cu,x.hu,.5),g(x.cl,w,.5)),"upperChest"),l("head",Tn(p,u,x.hu,w),"neck");for(let[_,m,C]of[["left","L",1],["right","R",-1]]){let U=A(x["kn"+m],x["hi"+m]),z=A(x["an"+m],x["kn"+m]),P=x.left,b=d(p);l(_+"UpperLeg",Tn(b,u,U,P),"hips"),l(_+"LowerLeg",Tn(b,u,z,P),_+"UpperLeg"),l(_+"Foot",Tn(h,p,x["fw"+m],d(x["so"+m])),_+"LowerLeg"),l(_+"Toes",Tn(h,p,x["tw"+m],g(d(x["so"+m]),p,.2)),_+"Foot");let I=A(x["el"+m],x["sh"+m]),N=x["fd"+m],B=[C,0,0],F=[0,-C,0],O=v(I,N);Math.hypot(...O)<.04&&(O=v(I,x.cf));let H=Math.max(0,I[1]/.25+.2)*.45,W=A(x["sh"+m],x.che),L=W[0]*x.cf[0]+W[1]*x.cf[1]+W[2]*x.cf[2],V=g(g(x.cl.map(D=>D*C),x.cu,H-.06+(S.br||0)*.1),x.cf,L*3.2);l(_+"Shoulder",Tn(B,h,V,x.cf),"upperChest"),l(_+"UpperArm",Tn(B,F,I,O),_+"Shoulder"),l(_+"LowerArm",Tn(B,F,N,O),_+"UpperArm"),l(_+"Hand",c[_+"LowerArm"].clone(),_+"LowerArm");let y=S.open?.12:1;for(let D of["Index","Middle","Ring","Little"])for(let[k,Y]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let q=e(_+D+k);q&&q.rotation.set(0,0,-C*Y*y)}let M=e(_+"ThumbMetacarpal"),E=e(_+"ThumbProximal"),R=e(_+"ThumbDistal");M&&M.rotation.set(0,C*.35*y,-C*.25*y),E&&E.rotation.set(0,C*.55*y,0),R&&R.rotation.set(0,C*.6*y,0)}let T=((x.hiL[1]+x.hiR[1])/2-.07)*o+r.leftFoot.y;e("hips").position.set(a.x+x.pel[0]*o,a.y+T-r.leftUpperLeg.y,a.z+x.pel[2]*o)}return{N:e,RAW:n,wp:s,rest:r,legS:o,pose:f}}var Zd=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var by=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Sy=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Ty=(i,t)=>{let e=0;for(let[n,s,r,o,a,c]of by){let l=Math.abs(t-n);l>180&&(l=360-l),e+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?o:a),2))}return e};var $d=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=Ty(t,Math.atan2(Math.abs(i)-.077,e-Sy(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*Zd(.16,.26,t)*(1-Zd(.56,.63,t))};var Jh=Math.PI/2,qn=(i,t,e)=>Math.max(t,Math.min(e,i)),vs=(i,t,e)=>(e=qn((e-i)/(t-i),0,1),e*e*(3-2*e)),zl=(i,t)=>Math.exp(-i*i/(2*t*t)),Mi=(i,t,e,n,s=1.4,r=0)=>(o,a)=>{let c=o-i[0],l=a-i[1],u=Math.hypot(c,l)||1e-9,p=t[0]-i[0],h=t[1]-i[1],d=Math.hypot(p,h),g=Math.acos(qn((c*p+l*h)/(u*d),-1,1))*57.3;if(g>=n||u>=d*s)return[0,0,0];let A=Math.cos(g/n*Jh)**2,v=A*(u<d?Math.sin(u/d*Jh)**1.5:Math.cos((u-d)/(d*(s-1))*Jh)**1.2)*e*.001;return[-c/u*v,-l/u*v,u<d?r*.001*A*Math.sin(u/d*Math.PI):0]},fn=(i,t,e,n)=>(s,r)=>{let o=zl(s-i[0],t)*zl(r-i[1],e)*.001;return[n[0]*o,n[1]*o,(n[2]||0)*o]},Yi=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},Ey={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},wi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Ul=wi.length,Ai=Object.fromEntries(wi.map((i,t)=>[i,t])),Kh=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Cy=([i,t,e,n,s,r,o,a,c,l])=>{let u=Math.min(12.5,s*1e3),p=g=>1+s*1.6/Math.hypot(s-g[0],r-g[1]),h=[.06,t-.016],d=[.058,r+.002];return{frontM:Mi([o*.8,a+.062],[o+.002,a],5.5,30,1.35),frontL:Mi([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:Yi(Mi([.002,a-.02],[o+.01,a],5.2,42,1.55),fn([o*.5,a-.004],.008,.01,[0,-1.2,1])),proc:Yi(Mi([.002,t-.012],[o*.55,a-.006],3.2,34,1.5),fn([.004,t+.006],.006,.006,[0,0,.8])),palp:Yi(fn([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),fn([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:Yi(fn([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),fn([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),fn([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),fn([c,l],.014,.008,[-.4,-1,0])),lev:fn([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:Yi(Mi(h,[s,r],u*.62,40,p(h),1.2),fn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Yi(Mi([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),fn([.01,1.409],.006,.007,[1,1.6,.3])),ris:Mi(d,[s,r],u*.42,30,p([.058,r])),dep:Mi([s+.012,r-.034],[s,r],u*.36,24,1.25),depL:Mi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Yi(fn([0,r-.02],.012,.008,[0,3.4,1]),fn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(g,A)=>{let v=1-vs(.012,.03,Math.hypot(g,(A-r)*1.6));return[-g*.3*v,-(A-r)*.18*v,1.6*.001*v*zl(g,.012)]},mass:Yi(fn([.052,r+.004],.01,.014,[1.3,.2,.6]),(g,A)=>{let v=(1-vs(.01,.022,Math.abs(g)))*zl(A-r,.007);return[0,-(A-r)*.38*v,-.4*.001*v]}),jaw:(g,A)=>{let v=vs(r-.002,r-.03,A)*(1-vs(.045,.07,Math.abs(g)));return[0,-6*.001*v,-1.2*.001*v]}}},Ry={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Iy(i,t){let e=1-qn(i.mouth*1.6,0,1),n=Math.max(vs(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(o,a)=>{t[Ai[o]]=a};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",qn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var ao=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function t0(i,t,e){let n=Ey[i.id],s=Ry[i.id];if(!n)return null;let r=i.n,o=t.attributes.position.array,a=t.attributes.normal.array,c=t.attributes.shade.array,l=t.attributes.si.array,u=t.attributes.mb.array,p=t.attributes.ma.array,h=t.attributes.sway.array,d=[],g=[];for(let k=0;k<r;k++){if(l[k*4]!==5||h[k])continue;let Y=ao(c,k,255,210,200)?0:ao(c,k,220,211,220)?1:ao(c,k,255,255,255)?2:ao(c,k,200,154,154)?3:ao(c,k,240,232,232)?4:-1;Y>=0&&(d.push(k),g.push(Y))}let A=d.length;if(!A)return null;let v=(k,Y)=>i.lo[Y]+o[k*3+Y]/65535*(i.hi[Y]-i.lo[Y]),f=d.map(k=>v(k,0)),x=d.map(k=>v(k,1)),S=d.map(k=>v(k,2)),w=[];for(let k=0;k<A;k++)!g[k]&&S[k]>-.02&&a[d[k]*3+2]>20&&w.push(k);let T=(k,Y)=>{let q=0,K=0;for(let $ of w){let j=(f[$]-k)**2+(x[$]-Y)**2+4e-6,nt=1/(j*j);q+=nt*S[$],K+=nt}return q/K},_=.004,m=Cy(n),C=wi.map(()=>[]);for(let k=0;k<A;k++){let Y=f[k],q=x[k],K=S[k];if(K<-.045||g[k]===4)continue;let $=vs(-.045,-.01,K),j=null,nt=0;wi.forEach((J,tt)=>{if(!(g[k]===1&&J!=="palp"&&J!=="orb"&&J!=="lev"))for(let st of[1,-1]){let ht=vs(-.004,.004,st*Y)*$;if(!ht)continue;let ot=m[J](st*Y,q),xt=ot[0]*st*ht*Kh[tt],pt=ot[1]*ht*Kh[tt];Math.abs(xt)+Math.abs(pt)+Math.abs(ot[2])<2e-5||(j===null&&(j=K>0?(T(Y+_,q)-T(Y-_,q))/(2*_):0,nt=K>0?(T(Y,q+_)-T(Y,q-_))/(2*_):0),C[tt].push(k,st>0?0:1,xt,pt,ot[2]*ht*Kh[tt]+qn(j,-1.5,1.5)*xt+qn(nt,-1.5,1.5)*pt))}})}let U=C.map(k=>Float32Array.from(k)),z=new Float32Array(A*3),P=new Float32Array(A*3);d.forEach((k,Y)=>{for(let q=0;q<3;q++)z[Y*3+q]=u[k*3+q]/127*i.mo,P[Y*3+q]=p[k*3+q]/127*i.mo});let b=new e(new Float32Array(r*3),3);b.setUsage(35048),t.setAttribute("mb",b);let I=[];{let k=d[0],Y=k;for(let q of d)q>Y+40&&(I.push([k*3,(Y-k+1)*3]),k=q),Y=q;I.push([k*3,(Y-k+1)*3])}let N=new Float32Array(Ul),B=new Float32Array(Ul),F=new Float32Array(A*3),O={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},H=Math.min(1,(n[3]/.014)**1.5),W=wi.map(k=>(s.g[k]||1)*(k==="palp"?H:1)),L=wi.map(k=>s.r[k]||0),V=wi.map(k=>s.lr&&s.lr[k]||[1,1]),y=s.r.close||0,M=wi.map(k=>s.e&&s.e[k]||0),E=r*7%10,R=0,D=(k,Y)=>{F.fill(0);let q=[0,0],K=1-R;for(let nt=0;nt<2;nt++)q[nt]=qn(y*K+k[Ai.orb]*.42+k[Ai.palp]*.22-k[Ai.lev]*.15,-.12,1)*(1-Y)+Y;let $=k[Ai.jaw]*.84;for(let nt=0;nt<A;nt++){let J=f[nt]>0?q[0]:q[1];for(let tt=0;tt<3;tt++)F[nt*3+tt]=z[nt*3+tt]*J+P[nt*3+tt]*$;g[nt]===4&&(F[nt*3+2]=-.0024-.0016*Math.max(0,J))}for(let nt=0;nt<Ul;nt++){let J=k[nt];if(J<.004)continue;let tt=U[nt],st=Math.min(1.5,J*V[nt][0]),ht=Math.min(1.5,J*V[nt][1]);for(let ot=0;ot<tt.length;ot+=5){let xt=tt[ot]*3,pt=tt[ot+1]?ht:st;F[xt]+=tt[ot+2]*pt,F[xt+1]+=tt[ot+3]*pt,F[xt+2]+=tt[ot+4]*pt}}let j=b.array;for(let nt=0;nt<A;nt++){let J=d[nt]*3;j[J]=F[nt*3],j[J+1]=F[nt*3+1],j[J+2]=F[nt*3+2]}b.clearUpdateRanges();for(let[nt,J]of I)b.addUpdateRange(nt,J);b.needsUpdate=!0};return{now:B,count:A,names:wi,write:D,drive(k,Y){for(let K in O)O[K]=qn(k[K]||0,0,1);Iy(O,N),E+=Y,R+=(qn(O.ef*1.3+O.joy+O.grit+O.wow,0,1)-R)*(Y>0?Math.min(1,Y*4):1);let q=1+.07*Math.sin(E*31)*O.ef;for(let K=0;K<Ul;K++){let $=qn((N[K]*W[K]+M[K]*O.ef)*1.2*(K===Ai.mass||K===Ai.palp?q:1)+L[K]*(1-.6*R)*(K===Ai.zyg?1-O.ef:1),0,1.4),j=$>B[K];B[K]+=($-B[K])*(Y>0?Math.min(1,Y*(K===Ai.jaw?22:j?12:4)):1)}D(B,qn(k.blink||0,0,1))}}}var ai=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])ai.push(i+t);var Ol=ai.length,qi={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){qi[i+"Shoulder"]="upperChest",qi[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])qi[i+t]=i+e}function Py(i){let t={},e=new An;for(let s of ai){let r=t[s]=new An,o=i[s],a=qi[s]?i[qi[s]]:[0,0,0];r.position.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]),(qi[s]?t[qi[s]]:e).add(r)}let n=Kd({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,o)=>{n.pose(s,r),e.updateMatrixWorld(!0),ai.forEach((a,c)=>{let l=t[a].matrixWorld.elements,u=i[a],p=c*12;for(let h=0;h<3;h++){let d=l[h],g=l[4+h],A=l[8+h];o[p+h*4]=d,o[p+h*4+1]=g,o[p+h*4+2]=A,o[p+h*4+3]=l[12+h]-(d*u[0]+g*u[1]+A*u[2])}})}}var $h=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${Ol*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,e0=$h+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Ly=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,n0=Ly+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Dy=$h+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",By="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Ny={uKey:{value:new rt(-.38,.66,.65)},uKeyC:{value:new rt(.86,.8,.8)},uAmb:{value:new rt(.2,.2,.27)},uRim:{value:new rt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new rt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new be},uSd:{value:null},uSdM:{value:new be}},Fy=["haru","mio","tou"];function Uy(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,o=i.attributes.si.array,a=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,u=d=>(d=Math.max(0,Math.min(1,d)),d*d*(3-2*d)),p=(d,g,A,v)=>u(1-Math.abs(d-g)/(d<g?A:v)),h=t.joints;for(let d=0;d<e;d++){if(c[d]||l[d]>50)continue;let g=t.lo[1]+s[d*3+1]/65535*(t.hi[1]-t.lo[1]),A=r[d*3+2]/127;["left","right"].forEach((v,f)=>{let x=ai.indexOf(v+"UpperLeg"),S=x+1,w=0;for(let P=0;P<4;P++)(o[d*4+P]===x||o[d*4+P]===S)&&(w+=a[d*4+P]/255);if(w<.3)return;let T=t.lo[0]+s[d*3]/65535*(t.hi[0]-t.lo[0]),_=t.lo[2]+s[d*3+2]/65535*(t.hi[2]-t.lo[2]);n[d*4+3]=Math.round(Fy.includes(t.id)?0:$d(T,g,_)*127);let m=h[v+"UpperLeg"][1],C=h[v+"LowerLeg"][1],U=h[v+"Foot"][1];[P=>p((m-P)/(m-C),.52,.42,.4)*u(A*.9+.45),P=>p((m-P)/(m-C),.6,.28,.34)*u(-A*.9+.35),P=>p((C-P)/(C-U),.27,.22,.42)*u(-A*.8+.5)].forEach((P,b)=>{let I=P(g)*w;I>n[d*4+1]/127&&(n[d*4]=f*4+b,n[d*4+1]=Math.round(Math.min(1,I)*127),n[d*4+2]=Math.round(Math.max(-1,Math.min(1,(P(g+.01)-P(g-.01))/.02*w/20))*127))})})}return n}function zy(i,t){let e=t.n,n=new Int8Array(e*2),s=_=>i.attributes[_].array,r=s("position"),o=s("normal"),a=s("si"),c=s("sw"),l=s("shade"),u=s("sway"),p=s("glow"),h=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),d=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!d)return n;let g=(_,m)=>t.lo[m]+r[_*3+m]/65535*(t.hi[m]-t.lo[m]),A=_=>l[_*3]<<16|l[_*3+1]<<8|l[_*3+2],v=new Uint8Array(e),f=new Map;for(let _=0;_<e;_++){let m=0;for(let b=1;b<4;b++)c[_*4+b]>c[_*4+m]&&(m=b);let C=v[_]=a[_*4+m],U=g(_,1);if(u[_]||p[_]||l[_*3]>250&&l[_*3+1]<216)continue;let z=A(_),P=f.get(z)||{chest:0,y1:0,y0:9,shin:0,x1:0};f.set(z,P),C===3&&P.chest++,P.y1=Math.max(P.y1,U),U>.3&&U<.5&&P.shin++,U>.3&&(P.y0=Math.min(P.y0,U)),C>5&&C<9&&(P.x1=Math.max(P.x1,Math.abs(g(_,0))))}let x=[...f.entries()].sort((_,m)=>m[1].chest-_[1].chest)[0];if(!x)return n;let S=x[1],w=_=>_>5&&_<9||_>13&&_<17,T=_=>_===10||_===11||_===18||_===19;for(let _=0;_<e;_++){let m=f.get(A(_)),C=v[_];if(!m||u[_]||p[_])continue;let U=g(_,0),z=g(_,1),P=o[_*3+2]/127,b=A(_)===x[0],I=0,N=0;if(w(C)){let B=Math.max(0,Math.min(1,(Math.abs(U)-.17)/(S.x1-.17)));I=(S.x1>.42?Math.sin(Math.PI*B):B)*d.top,N=U>0?1:-1}else if(b&&C<4)I=(.3+.7*h((1.15-z)/.32))*h((1.34-z)/.1)*(1-h(P*2)*h((z-.95)/.08))*d.top;else if(m.y1>.8&&(!b||S.shin>9)&&(T(C)||C===0)&&z>.03){let B=m.shin>9?.1:m.y0;I=(m.shin>9?.55:.25+.75*h((.8-z)/Math.max(.05,.8-B)))*h((.74-z)/.14)*h((z-.08)/.1)*d.leg,N=.5}n[_*2]=Math.round(Math.min(1,I)*127),n[_*2+1]=Math.round(N*127)}return n}var Zh={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function i0(i,t){let e={},n=null;async function s(c,l,u){let p=await fetch(c);if(!p.ok)throw new Error("lite.bin "+p.status);let h=new Uint8Array(await p.arrayBuffer());h[0]===31&&h[1]===139&&(h=new Uint8Array(await new Response(new Blob([h]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let d=new DataView(h.buffer),g=d.getUint32(0,!0),A=JSON.parse(new TextDecoder().decode(h.subarray(4,4+g))),v=4+g;for(let f of A){let x=h.slice(v+f.at,v+f.at+f.bin).buffer,S=0,w=(I,N)=>{let B=new I(x,S,N);return S+=B.byteLength,B},T=new ln,_=f.n,m=(I,N,B,F)=>T.setAttribute(I,new He(N,B,F)),C=w(Uint16Array,f.ni);T.setIndex(new He(C,1)),m("position",w(Uint16Array,_*3),3,!0),m("uv",w(Uint16Array,_*2),2,!0),m("normal",w(Int8Array,_*3),3,!0);let U=w(Int8Array,_*12);["mb","ma","mh","ms"].forEach((I,N)=>{let B=new Int8Array(_*3);for(let F=0;F<_;F++)for(let O=0;O<3;O++)B[F*3+O]=U[F*12+N*3+O];m(I,B,3,!0)}),m("sway",w(Uint8Array,_),1,!0),m("shade",w(Uint8Array,_*3),3,!0),m("line",w(Uint8Array,_*3),3,!0),m("glow",w(Uint8Array,_),1,!0),m("si",w(Uint8Array,_*4),4,!1),m("sw",w(Uint8Array,_*4),4,!0),T.setAttribute("mu",new He(Uy(T,f),4,!0)),T.setAttribute("fl",new He(zy(T,f),2,!0));let z=t0(f,T,He),P=await createImageBitmap(new Blob([h.slice(v+f.at+f.bin,v+f.at+f.bin+f.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),b=new Ze(P);b.flipY=!1,b.colorSpace=Yn,b.anisotropy=4,b.generateMipmaps=!0,b.minFilter=yi,b.needsUpdate=!0,e[l||f.id]={h:f,g:T,t:b,face:z},n=n||Py(f.joints),u&&u(Object.keys(e).length/A.length)}return A}let r=await s(i,"",t),o=$h+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,a="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,u){let p=Object.assign({},c.U,{uK:{value:l},uLn:{value:u}});return new Ge({uniforms:p,vertexShader:o,fragmentShader:a,side:u?ze:Re})},has:c=>!!e[c],add:(c,l)=>s(c,l),drop(c){let l=e[c];l&&(l.g.dispose(),l.t.dispose(),delete e[c])},make(c){let{h:l,g:u,t:p,face:h}=e[c],d=l.id,g=globalThis.LightPeople?globalThis.LightPeople.shaper(d,ai,qi,l.joints,l.h):null,A=Array.from({length:Ol*3},()=>new ue),v=new Float32Array(Ol*12),f=Array.from({length:4},()=>new ue(0,0,0,.112)),x=[new ue,new ue],S=(F,O)=>{let H=ai.indexOf(F)*12,W=l.joints[F],L=v,V=y=>L[H+y*4]*W[0]+L[H+y*4+1]*W[1]+L[H+y*4+2]*W[2]+L[H+y*4+3];O.x=V(0),O.y=V(1),O.z=V(2)},w=Object.assign({map:{value:p},uB:{value:A},uLo:{value:new rt(...l.lo)},uSz:{value:new rt(...l.hi.map((F,O)=>F-l.lo[O]))},uSw:{value:new rt},uAt:{value:new rt},uGr:{value:0},uWf:{value:0},uLm:{value:new rt},uMo:{value:new ue},uSm:{value:new rt},uCm:{value:new rt},uCt:{value:new rt},uMu:{value:Array.from({length:8},()=>new ue(0,0,0,0))},uTeam:{value:new rt(1,1,1)},uFlu:{value:new ue(...Zh[d]||Zh.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new ue},uSoft:{value:l.soft||0},uMir:{value:new rt},uLg:{value:f},uFw:{value:new ue(0,1,0,0)},uFa:{value:new rt},uTo:{value:x}},Ny),T=F=>new Ge(Object.assign({uniforms:w},F)),_=new rn,m=new ln;for(let F in u.attributes)m.setAttribute(F,u.attributes[F]);m.setIndex(u.index),m.setDrawRange(0,l.nl);let C=new Be(u,T({vertexShader:e0,fragmentShader:n0,side:Re})),U=new Be(m,T({vertexShader:Dy,fragmentShader:By,side:ze}));for(let F of[C,U])F.frustumCulled=!1,_.add(F);C.renderOrder=1,U.renderOrder=2;let z=new Be(u,T({vertexShader:e0,fragmentShader:n0,side:Re,defines:{MIR:1},depthWrite:!1,depthFunc:Ws,blending:Ra,blendSrc:Da,blendDst:La,blendSrcAlpha:Ia,blendDstAlpha:Pa}));z.frustumCulled=!1,z.renderOrder=.5,z.visible=!1,_.add(z);let P=new rt,b=new rt,I=new rt,N=null,B=0;return{id:d,G:_,body:C,mir:z,face:h,h:l.h*(g?globalThis.LightPeople.legs(d,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:U,U:w,bone:(F,O)=>{let H=ai.indexOf(F)*12,W=l.joints[F],L=v,V=y=>(L[H+y*4]*W[0]+L[H+y*4+1]*W[1]+L[H+y*4+2]*W[2]+L[H+y*4+3])*l.h;return(O||new rt).set(V(0),V(1),V(2)).add(w.uAt.value)},set(F,O,H){let W=H.weight;{let R=Zh[d];if(R){let D=Math.min(1,.45*(H.ef||0)+.7*(H.tire||0))*R[4];w.uFlk.value+=(D-w.uFlk.value)*Math.min(1,(H.dt||0)/R[5])}}n(F,{open:!1,br:(H.br||0)-.3+(W&&W.br||0)},v),g&&g(v);for(let R=0;R<Ol*3;R++)A[R].fromArray(v,R*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((R,D)=>S(R,f[D])),S("spine",x[0]),S("upperChest",x[1]),w.uAt.value.set(O[0],O[1],O[2]);{let R=H.bb||0,D=H.ex||0;w.uBr.value.set(.009*R,.02*R,.0042*R-.003*D,.0035*R)}if(h?(w.uMo.value.set(1,0,0,0),H.near===!1?h.skip=1:(h.drive({ef:H.ef||0,tire:H.tire||0,mouth:H.mouth,joy:H.smile,grit:H.grit||0,wow:H.wow||0,blink:H.lid===void 0?H.blink:H.lid},h.skip?0:Math.min(.05,H.dt||0)),h.skip=0)):w.uMo.value.set((H.blink||0)*l.mo,(H.mouth||0)*l.mo,(H.smile||0)*l.mo,(H.fight||0)*l.mo),W){w.uSm.value.fromArray(W.hair.out[0]),w.uSw.value.fromArray(W.hair.out[1]),w.uCm.value.fromArray(W.cloth.out[0]),w.uCt.value.fromArray(W.cloth.out[1]),W.mu.forEach((R,D)=>w.uMu.value[D].fromArray(R)),w.uFw.value.fromArray(W.flow),w.uFa.value.fromArray(W.flap);return}let L=Math.min(.05,H.dt||0),V=F.pel[1];if(N!=null&&L){let R=(V-N)/L;I.set(0,-(R-B)*.012,0),B+=(R-B)*Math.min(1,L*20)}else I.set(0,0,0);N=V,I.y=Math.max(-.12,Math.min(.12,I.y-B*.05));let y=H.wind||[0,0,0];I.x+=y[0],I.y+=y[1],I.z+=y[2],b.addScaledVector(I.sub(P).multiplyScalar(130).addScaledVector(b,-12),L),P.addScaledVector(b,L),P.length()>.6&&P.setLength(.6),w.uSw.value.copy(P),w.uSm.value.copy(P).multiplyScalar(.39),w.uSm.value.y-=.03*Math.hypot(P.x,P.z),w.uSw.value.y-=.12*Math.hypot(P.x,P.z),w.uCm.value.copy(w.uSm.value),w.uCt.value.copy(w.uSw.value)}}}}}var fb=Pn(lo()),db=Pn(s0()),pb=Pn(r0()),mb=Pn(o0()),gb=Pn(a0());var l0={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},c0={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},h0={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var u0={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},f0=(i,t)=>{let e={H:t.H};for(let n in u0[i])e[n]=+(u0[i][n]*(t[n]||1)).toFixed(4);return e};var Oy=["taku","sou","kai"],ky=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki"],Hy=i=>Oy.includes(i)?"m":ky.includes(i)?"f":"";var d0={taku:{H:173,tor:1.01,sh:1.05},sou:{H:171,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},kai:{H:181,leg:.985,tor:1.025,arm:1.03,sh:1.12},nagi:{H:166,leg:.985,tor:1.02,arm:1.03,sh:1.13},ren:{H:155,leg:.985,shin:.985},kaya:{H:161,leg:1.025,shin:1.025,tor:.985,sh:.96,nk:1.03},chika:{H:163,leg:1.01,shin:.99},aki:{H:158},mio:{H:160,leg:1.015,shin:1.015},saki:{H:171,tor:1.01,arm:1.02,sh:1.12},tomo:{H:152,tor:.99,sh:.98},shino:{H:157,leg:.985,shin:.99,tor:1.01},ritsu:{H:163,leg:1.005,tor:1.01,arm:1.025,sh:1.09},maki:{H:164,leg:1.005,sh:1.07}},Wl=Object.fromEntries(Object.keys(d0).map(i=>[i,f0(Hy(i),d0[i])])),p0={taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.45,fat:.62,low:-.3},sou:{sex:"m",pel:.91,frame:1.02,muU:.96,muL:1.04,fat:.38,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.38,muL:1.04,fat:.52,low:-.3},nagi:{sex:"f",frame:1.01,muU:1.32,muL:1,fat:.95,low:-.1},ren:{sex:"f",frame:1,muU:.96,muL:1.45,fat:.9,low:.2},kaya:{sex:"f",frame:.98,muU:.84,muL:.98,fat:.55,low:.1},chika:{sex:"f",frame:1,muU:1.04,muL:1.36,fat:.72,low:.15},aki:{sex:"f",frame:1,muU:1,muL:1.1,fat:.85,low:.05},mio:{sex:"f",frame:.98,muU:.94,muL:1.28,fat:.7,low:.05},saki:{sex:"f",frame:1.03,muU:1.2,muL:1.12,fat:.95,low:-.1},tomo:{sex:"f",frame:.97,muU:.84,muL:1.16,fat:.62,low:0},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.42,low:.25},ritsu:{sex:"f",frame:1,muU:1.2,muL:.96,fat:.72,low:-.05},maki:{sex:"f",frame:1.01,muU:1.15,muL:1.35,fat:.85,low:.05}},m0={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},g0={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},x0={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},v0={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},y0={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},dn={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},li=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),tu={taku:{...dn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...li(.13,.1,.26)},sou:{...dn,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...li(.09,.06,.2)},kai:{...dn,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...li(.13,.1,.24)},nagi:{...dn,sp:[0,1,0],ch:[0,.999,-.045],hd:[.03,.998,.03],tw:.04,hy:.1,aL:[.34,-.93,-.1],fL:[.12,-.95,.28],aR:[-.34,-.93,-.1],fR:[-.12,-.95,.28],tL:[.13,-.99,.01],sL:[.1,-.99,-.06],dL:[.24,0,.97],eL:[.24,0,.97],tR:[-.13,-.99,.01],sR:[-.1,-.99,-.06],dR:[-.24,0,.97],eR:[-.24,0,.97]},ren:{...dn,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...dn,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...dn,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...dn,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...li(.09,.06,.2)},mio:{...dn,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...li(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...dn,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...li(.1,.07,.2)},tomo:{...dn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...li(.08,.05,.22)},shino:{...dn,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...li(.05,.03,.16)},ritsu:{...dn,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...li(.08,.05,.16)},maki:{...dn,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...li(.14,.11,.26)}},Yl={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.875,ren:.88,kaya:.87,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var ur=Math.PI*2;var _0=(i,t)=>i.map((e,n)=>e-t[n]),Gy=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],eu=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},M0=240,ql=44,Vy=[.13,.14,.17],Xy=[.62,.65,.7];function A0(i,t,e,n,s,r){r&&(s=n,n=Vy);let o=r?.64:1,a=r?Xy:n,c=r?.16:.55,l=(h,d,g,A)=>i.line(h,d,A||n,(g||1)*o),u=t.dir([1,0,0]),p=(h,d)=>h.map((g,A)=>g+u[A]*d);for(let h of[t.rear,t.front]){let d=t.dir([0,1,0]),g=t.dir([0,0,1]),A=(v,f,x)=>h.map((S,w)=>S+(d[w]*Math.cos(v)+g[w]*Math.sin(v))*f+u[w]*x);for(let v=0;v<ql;v++){let f=v/ql*ur,x=(v+1)/ql*ur;l(A(f,t.radius,0),A(x,t.radius,0),1.7),v%2===0&&l(A(f,t.radius-.045,0),A(x+ur/ql,t.radius-.045,0),.7,a)}for(let v=0;v<10;v++){let f=t.spin+v/10*ur,x=v%2?.03:-.03;l(A(f,.02,x),A(f,t.radius-.045,0),c,a)}}for(let[h,d]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])l(h,d,2.4,s);l(t.seatTop,t.tail.map((h,d)=>(h+t.nose[d])/2),1.6);for(let h of[.045,-.045])l(p(t.bb,h*.7),p(t.rear,h),1.2,s),l(p(t.seatTop,h*.4),p(t.rear,h),1.2,s),l(p(t.headLow,h*.8),p(t.front,h),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),l(t.headTop,t.stem,1.8),l(t.barL,t.barR,1.7);for(let h of["L","R"])l(t["bar"+h],t["hood"+h],1.9),l(t["hood"+h],t["lever"+h],1.9),l(t["lever"+h],t["drop1"+h],1.2),l(t["drop1"+h],t["drop2"+h],1.7),l(t.stem,t["pad"+h],.9),l(t["pad"+h],t["aero"+h],1.3),l(t["aero"+h],t["tip"+h],1.3);{let h=eu(_0(t.armL,t.armR)),d=eu(Gy(u,h)),g=.082,A=p(t.bb,-.05);for(let v=0;v<16;v++){let f=x=>A.map((S,w)=>{let T=eu(_0(h,u.map(_=>_*h.reduce((m,C,U)=>m+C*u[U],0))));return S+(T[w]*Math.cos(x)+d[w]*Math.sin(x))*g});l(f(v/16*ur),f((v+1)/16*ur),1)}l(A,p(t.rear,-.05),.6)}for(let h of["L","R"])l(t["bb"+h],t["arm"+h],2),l(t["arm"+h],t["pedal"+h],2.2);l(t.bbL,t.bbR,1.6)}var Ql=Math.PI/180,Wy=(i,t,e)=>Math.max(t,Math.min(e,i)),pn=(i,t,e)=>i+(t-i)*e,Yy=i=>(i=Wy(i,0,1),i*i*(3-2*i)),co=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},nu=i=>[0,Math.cos(i*Ql),Math.sin(i*Ql)];function w0(i,t){let e=Yy((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:nu(pn(3,9,e)),ch:nu(pn(1,7,e)),hd:nu(pn(10,-3,e)),br:.2,lo:-.9},s=(o,a)=>[.05*o,-Math.cos(a*Ql),Math.sin(a*Ql)],r={L:[pn(24,74,e),pn(30,86,e)],R:[pn(6,-24,e),pn(26,40,e)]};for(let[o,a]of[["L",1],["R",-1]]){let[c,l]=r[o],u=s(a,c-l+72-20*e);n["t"+o]=co(s(a,c)),n["s"+o]=co(s(a,c-l)),n["d"+o]=n["e"+o]=co(u),n["p"+o]=0,n["y"+o]=0;let p=Math.sin(t*9+a)*.06*(1-e);n["a"+o]=co([a*pn(.85,.42,e),pn(.12,-.75,e)+p,a>0?pn(0,-.5,e):pn(.1,.6,e)]),n["f"+o]=co([a*pn(.7,.05,e),pn(.3,-.05,e),pn(.35,.9,e)]),n["g"+o]=0}return n}var T0=window.LightJoints,iu=window.LightGait,fr=window.LightStride,qy=window.LightStand,jl=window.LightWeight,ys=window.LightPeople,Qy=window.TriCore,Qn=window.TriBike,ho=window.TriSwim,fo=window.TriBody,ci=window.TriMuscle,jy={...l0,...x0},Jy={...c0,...v0},Ky={...h0,...y0},{clamp:dr,mix:Zl,ss:su,soft:Ab,sub:uo,add:ru,len:Jl,reach:Zy}=Qy,$y={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...g0},b0=[["L","left",1],["R","right",-1]],ou=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],o=t[s];n[s]=r==null?o:typeof o=="number"?Zl(r,o,e):o.map((a,c)=>Zl(r[c],a,e))}return n};ys.TABLE.asa=ys.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Wl)ys.TABLE[i]={body:{...Wl[i]},...m0[i]},fo.MADE[i]=p0[i];var au=i=>Object.assign({},ys.get(i,"body"),fo.BASE,fo.MADE[i]);function S0(i,t){let e=Object.assign(au(i),t||{});return Object.assign(ys.TABLE[i].body,e,fo.girths(e)),fo.body(e)}async function E0(i){let t=await i0(i),e={};for(let n of t.ids)e[n]=S0(n);return{ids:t.ids,body:n=>e[n],flesh:au,shape:(n,s)=>e[n]=S0(n,s),make:n=>s_(t,n,e[n])}}var t_=(i,t,e,n)=>{if(!tu[i])return qy.joints(i==="asa"?"rina":i,t,e,n);let s=ys.sway(tu[i],i,n),r=Object.assign({},s,{ch:[s.ch[0],s.ch[1],s.ch[2]-.012*e],br:.25*e});return T0.joints({q:r,yaw:t,bank:0},[0,0,0])},e_=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,n_=`${Yh}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${_i?"":`{${e_}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,Kl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],i_=i=>{i=dr(i,2,6.5);let t=0;for(;t<Kl.length-2&&i>Kl[t+1][0];)t++;let[e,n]=Kl[t],[s,r]=Kl[t+1];return Math.min(1,Zl(n,r,(i-e)/(s-e))/fr.stepLen(i))};function s_(i,t,e){let n=i.make(t),s=n.h,r=new rn,o=new Float32Array(ci.N*2),a={uInk:{value:new le(1,1,1)},uBg:Ie.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new le(1,.36,.12)},uAct:{value:o}},c=au(t),l=n.body.geometry.toNonIndexed(),u=l.attributes.position,p=u.count,h=l.attributes.si.array,d=l.attributes.sw.array,g=l.attributes.normal.array,A=l.attributes.mu.array,v=n.U.uLo.value,f=n.U.uSz.value,x=new Float32Array(p*3);for(let D=0;D<p;D++){let k=0;for(let J=1;J<4;J++)d[D*4+J]>d[D*4+k]&&(k=J);let Y=v.x+u.getX(D)*f.x,q=v.y+u.getY(D)*f.y,K=v.z+u.getZ(D)*f.z,$=l.attributes.sway.array[D]>0,[j,nt]=$?[0,0]:ci.where(Y,q,K,g[D*3+2]/127,g[D*3+1]/127,ai[h[D*4+k]]);x[D*3]=D%3,x[D*3+1]=j+(Y<0?ci.N:0),x[D*3+2]=nt,j===8&&nt>0&&(A[D*4]=(Y>0?0:4)+3,A[D*4+1]=Math.round(nt*127))}l.setAttribute("cm",new He(x,3)),l.deleteAttribute("line");let S=n.body.material,w=new Ge({uniforms:Object.assign({},S.uniforms,Ie,a),side:Re,fragmentShader:n_,vertexShader:`attribute vec3 cm;uniform float uAct[${ci.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Yl[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Yl[t]?".036":".055")+",q.z)*step("+(Yl[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),T=new Be(l,w);T.frustumCulled=!1,r.add(T);let _={color:new le(1,1,1)},m=new ar(M0);r.add(m.mesh),m.mesh.visible=!1;let C=new le,U=iu.create({},s),z=fr.create(jy[t]||{},s),P=jl.create($y[t],ys.get(t,"wear")),b=ci.create(),I=Qn.create(Jy[t],s),N=ho.create(Ky[t],s),B=z.st.len||1;fr.stand(z,0),fr.go(z);let F=0,O=2,H="",W=0,L={k:0},V=new rt,y=D=>n.bone(D,V).toArray(),M=(D,k,Y)=>T0.joints({q:D,yaw:k,lo:D.lo,bank:-(Y||0)},[0,0,0]),E=Wl[t]?3:2;function R(D,k,Y,q){let K=ru(k,D.hiL.map((nt,J)=>(nt+D.hiR[J])/2*s)),$={dt:0,wind:Y.wind,lid:Y.lid,blink:Y.blink,smile:Y.smile},j=k;for(let nt=0,J=q?E:1;nt<J;nt++){n.set(D,j,$);let tt=y("leftUpperLeg"),st=y("rightUpperLeg");if(j=j.map((ht,ot)=>ht+K[ot]-(tt[ot]+st[ot])/2),q)for(let[ht,ot]of b0){let xt=y(ot+"UpperArm"),pt=y(ot+"LowerArm"),yt=y(ot+"Hand"),Pt=K.map((Jt,At)=>Jt-(tt[At]+st[At])/2),Ot=ru(xt,Pt),Z=uo(D["el"+ht],D["sh"+ht]),[Dt,Wt]=Zy(Ot,q[ht],Jl(uo(pt,xt)),Jl(uo(yt,pt)),Z);D["el"+ht]=ru(D["sh"+ht],Dt,.25),D["fd"+ht]=Wt}}return n.set(D,j,Y),j}{let D=[0,1].map(k=>{let Y=Qn.create({},s);for(let J=0;J<90;J++)Qn.step(Y,{v:9,lean:k},.05);let q=Qn.body(Y,Qn.pose(Y),{unit:1,at:[0,0,0]});R(q,[0,0,0],{dt:0});let K=y("leftUpperArm"),$=y("rightUpperArm"),j=y("leftLowerArm"),nt=y("leftHand");return{sh:[(K[0]-$[0])/2/s,((K[1]+$[1])/2-Qn.GEOM.bb)/s,(K[2]+$[2])/2/s],ua:Jl(uo(j,K))/s,fa:Jl(uo(nt,j))/s}});Qn.tune(I,D[0].sh,D[1].sh,D[0].ua,D[0].fa)}return{id:t,root:r,look:a,bikeMat:_,body:e,act:b.act,bike:I,run:z,get hit(){return H},get stroke(){return N.ph},head:()=>n.bone("head"),bone:D=>n.bone(D),set(D,k,Y){H="";let q=D.yaw,K=Math.sin(q),$=Math.cos(q),j=[D.x,D.y,D.z];F+=((D.air?1:0)-F)*(1-Math.exp(-Y/.07)),(O-=Y)<-.14&&(O=2+Math.random()*3);let nt={dt:Y,wind:[0,0,0],blink:O<0?1:0,lid:O<0?1:0,smile:D.joy?.7:.15,mouth:0,ef:0};if(m.mesh.visible=D.mode==="bike",D.mode==="bike"){let J=Math.tan(dr(D.tilt||0,-1,1)),tt=!D.coast&&!D.air&&!D.dash&&J>(L.k>.5?.04:.08)&&D.v<9&&D.v>.8?1:0;L.k=tt,Qn.step(I,{v:D.v,lean:D.dash?1:0,stand:tt,coast:D.coast,air:D.air},Y);let st=Qn.pose(I),ht={yaw:q,bank:D.bank||0,slope:J},ot=Qn.body(I,st,{unit:1,at:[0,0,0],...ht}),xt=Qn.parts(I,{at:j,...ht});nt.wind=[-K*D.v*.035,.012*D.v,-$*D.v*.035],R(ot,j,nt,{L:xt.wristL,R:xt.wristR}),ci.rest(b,Y);let pt=_.color.getRGB(C,qe).toArray(),yt=a.uInk.value.toArray();m.begin(),A0(m,xt,0,pt,yt.map((Pt,Ot)=>Zl(Pt,pt[Ot],.45)),!_i),m.end()}else if(D.mode==="swim"){let J=Math.sin(k*1.7)*.05;D.dash&&!N.one&&N.push<.6&&ho.pull(N),ho.step(N,{v:D.v,under:D.surf?0:1,push:D.dash?1:dr(D.v/3.4,0,.85)},Y);let tt=su(N.sp),st=ho.body(N,ho.pose(N,{}),{unit:1,at:[0,0,0],yaw:q,pitch:D.pitch||0,bank:D.bank||0});N.hit&&D.surf&&(H=N.hit),nt.wind=[-K*D.v*.05+$*J,.07*(1-tt)-(D.vy||0)*.05,-$*D.v*.05-K*J],R(st,j,nt),ci.rest(b,Y)}else{let J=D.v,tt=su((J-1.9)/.9),st=Y?(J-W)/Y:0;W=J,iu.step(U,Math.min(J,2.4),Y,D.slope||0),z.st.len=B*i_(Math.max(J,2.2)),fr.step(z,{v:Math.max(J,2.2),a:dr(D.acc==null?st:D.acc,-5,5),slope:D.slope||0},Y),!D.air&&J>.4&&(H=J>2.2?z.hit:U.hit);let ht=tt<1?M(iu.pose(U,Math.sin(k*1.7)*.4),q):null;if(tt>0){let pt=fr.pose(z,{dig:dr((J-4.5)/3.5,0,.55)});D.air&&(z.load=0),jl.body(P,z,pt,Y);let yt=M(pt,q,D.bank);ht=ht?ou(ht,yt,tt):yt}let ot=dr(1-J/.5,0,1);ot>0&&(ht=ou(ht,t_(t,q,Math.sin(k*1.7),k),ot)),F>.01&&(ht=ou(ht,M(w0(D.vy||0,k),q),su(F))),D.air||tt<=0?ci.rest(b,Y):ci.step(b,z,Y,{acc:D.acc||0,slope:D.slope||0});let xt=z.v;z.v=J/s,jl.soft(P,z,ht,q,Y),z.v=xt,b0.forEach(([pt],yt)=>{let Pt=b.act[pt],Ot=P.mu,Z=jl.P.bulge;Ot[yt*4][0]=Z[0]*Pt[1]*c.muL,Ot[yt*4+1][0]=Z[1]*Pt[2]*c.muL,Ot[yt*4+2][0]=Z[2]*Pt[3]*c.muL,Ot[yt*4+3][0]=.006*Pt[8]*c.muU}),nt.weight=P,n.set(ht,j,nt)}o.set(b.act.L,0),o.set(b.act.R,ci.N)}}}var Qi=(i,t,e)=>Math.max(t,Math.min(e,i));function pr(i,t,e,n,s,r){let o=Math.round((e-i)/s)+1,a=Math.round((n-t)/s)+1,c=new Float32Array(o*a);for(let p=0;p<a;p++)for(let h=0;h<o;h++)c[p*o+h]=r(i+h*s,t+p*s);let l=(p,h)=>{let d=Qi((p-i)/s,0,o-1.001),g=Qi((h-t)/s,0,a-1.001),A=d|0,v=g|0,f=d-A,x=g-v,S=v*o+A,w=c[S],T=c[S+1],_=c[S+o],m=c[S+o+1];return f+x<1?w+(T-w)*f+(_-w)*x:m+(_-m)*(1-f)+(T-m)*(1-x)},u={x0:i,z0:t,step:s,nx:o,nz:a,h:c,at:l};return l.field=u,u}function mr(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(o,a,c,l)=>{let u=t.seen=(t.seen||0)+1;for(let p=Math.floor((o-c)/8);p<=Math.floor((o+c)/8);p++)for(let h=Math.floor((a-c)/8);h<=Math.floor((a+c)/8);h++)for(let d of t.grid.get(p+","+h)||[])d.seen!==u&&(d.seen=u,l(d))};t.solid=o=>{o.c=Math.cos(o.yaw||0),o.s=Math.sin(o.yaw||0);let a=o.r||Math.hypot(o.hx,o.hz);for(let c=Math.floor((o.x-a)/8);c<=Math.floor((o.x+a)/8);c++)for(let l=Math.floor((o.z-a)/8);l<=Math.floor((o.z+a)/8);l++){let u=c+","+l;t.grid.has(u)||t.grid.set(u,[]),t.grid.get(u).push(o)}return t.solids.push(o),o};let n=(o,a,c)=>{let l=a-o.x,u=c-o.z;return[l*o.c-u*o.s,l*o.s+u*o.c]},s=(o,a,c)=>[o.x+a*o.c+c*o.s,o.z-a*o.s+c*o.c],r=(o,a)=>o.y1+(o.slope?o.slope*Qi((a+o.hz)/(2*o.hz),0,1):0);return t.floor=(o,a,c,l)=>{let u=t.at(o,a),p=null;return e(o,a,.1,h=>{let d;if(h.r){if(Math.hypot(o-h.x,a-h.z)>h.r)return;d=h.y1}else{let[g,A]=n(h,o,a);if(Math.abs(g)>h.hx||Math.abs(A)>h.hz)return;d=r(h,A)}d>u&&d<=c+(l??.42)&&(u=d,p=h)}),t.on=p,u},t.push=(o,a,c,l)=>{let u=null,p=o.y+(l??.42),h=o.y+c;for(let d=0;d<2;d++)e(o.x,o.z,a+.1,g=>{if(g.r){if(g.y1<=p||g.y0>=h)return;let C=o.x-g.x,U=o.z-g.z,z=Math.hypot(C,U)||1e-4,P=g.r+a-z;P>0&&(o.x+=C/z*P,o.z+=U/z*P,u=[C/z,U/z]);return}let[A,v]=n(g,o.x,o.z);if(r(g,v)<=p||g.y0>=h)return;let f=Qi(A,-g.hx,g.hx),x=Qi(v,-g.hz,g.hz),S=A-f,w=v-x,T=Math.hypot(S,w);if(T>=a)return;if(T<1e-5){let C=g.hx-Math.abs(A),U=g.hz-Math.abs(v);C<U?(S=Math.sign(A)||1,w=0,T=-C):(S=0,w=Math.sign(v)||1,T=-U)}else S/=T,w/=T;let[_,m]=s(g,A+S*(a-T),v+w*(a-T));o.x=_,o.z=m,u=[S*g.c+w*g.s,-S*g.s+w*g.c]});return u},t.clear=(o,a)=>{for(let l=2;l<=18;l++){let u=l/18,p=o[0]+(a[0]-o[0])*u,h=o[1]+(a[1]-o[1])*u,d=o[2]+(a[2]-o[2])*u,g=h<t.at(p,d)+.2;if(g||e(p,d,.25,A=>{if(!(A.thin||g)&&!(h<A.y0||h>A.y1+Math.max(0,A.slope||0)))if(A.r)Math.hypot(p-A.x,d-A.z)<A.r+.2&&(g=!0);else{let[v,f]=n(A,p,d);Math.abs(v)<A.hx+.2&&Math.abs(f)<A.hz+.2&&(g=!0)}}),g)return Math.max(.12,(l-1.4)/18)}return 1},t.box=(o,a,c,l,u,p,h,d)=>{let g=(h||0)/2,A=Object.assign({hx:l,hy:u,hz:p,c:[o,a+u,c],rot:[0,Math.sin(g),0,Math.cos(g)],fric:.5,bounce:.1,R:Math.hypot(l,u,p)},d);return A.mass==null&&(A.mass=A.cone?3.2*l*l*u/.0144:l*u*p*8*24),A.home={c:A.c.slice(),rot:A.rot.slice()},t.props.push(A),A},t.ball=(o,a,c,l,u)=>{let p=Object.assign({r:l,c:[o,a+l,c],rot:[0,0,0,1],fric:.7,bounce:.6,R:l},u);return p.mass==null&&(p.mass=4*Math.PI*l*l*1.2),p.home={c:p.c.slice(),rot:p.rot.slice()},t.props.push(p),p},t.movers=[],t.mover=o=>(t.movers.push(o),o),t.basis=o=>{let[a,c,l,u]=o.rot;return[[1-2*(c*c+l*l),2*(a*c+l*u),2*(a*l-c*u)],[2*(a*c-l*u),1-2*(a*a+l*l),2*(c*l+a*u)],[2*(a*l+c*u),2*(c*l-a*u),1-2*(a*a+c*c)],o.c]},t}function C0(i,t){let e=i.length,n=i[0].length,s=[],r=(u,p,h,d,g)=>.5*(2*p+(h-u)*g+(2*u-5*p+4*h-d)*g*g+(3*p-u-3*h+d)*g*g*g),o=u=>t?i[(u+e)%e]:i[Qi(u,0,e-1)],a=0;for(let u=0;u<(t?e:e-1);u++)for(let p=0;p<16;p++){let h=[];for(let d=0;d<n;d++)h.push(r(o(u-1)[d],o(u)[d],o(u+1)[d],o(u+2)[d],p/16));s.push(h)}return s.push(o(t?0:e-1).slice()),s.forEach((u,p)=>{p&&(a+=Math.hypot(u[0]-s[p-1][0],u[1]-s[p-1][1])),u.s=a}),{S:s,L:a,at:u=>{u=Qi(u,0,a);let p=0,h=s.length-1;for(;h-p>1;){let A=p+h>>1;s[A].s<=u?p=A:h=A}let d=(u-s[p].s)/(s[h].s-s[p].s||1),g=s[p].map((A,v)=>A+(s[h][v]-A)*d);return g.yaw=Math.atan2(s[h][0]-s[p][0],s[h][1]-s[p][1]),g},near:(u,p)=>{let h=1e9,d=0,g=null;for(let A=1;A<s.length;A++){let v=s[A-1],f=s[A],x=f[0]-v[0],S=f[1]-v[1],w=x*x+S*S||1,T=Qi(((u-v[0])*x+(p-v[1])*S)/w,0,1),_=(u-v[0]-x*T)**2+(p-v[1]-S*T)**2;_<h&&(h=_,d=v.s+(f.s-v.s)*T,g=v.map((m,C)=>m+(f[C]-m)*T))}return{d:Math.sqrt(h),s:d,p:g}}}}var lu=8,po=26,mn=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function $l(i,t,e){e=e||[];let n=new Map;i.forEach((h,d)=>{h.P=C0(h.pts),h.P.S.forEach(g=>{g[2]=h.h?h.h(g[0],g[1]):t(g[0],g[1])});for(let g=1;g<h.P.S.length;g++){let A=h.P.S[g-1],v=h.P.S[g],f=x=>Math.floor(x/lu);for(let x=f(Math.min(A[0],v[0])-po);x<=f(Math.max(A[0],v[0])+po);x++)for(let S=f(Math.min(A[1],v[1])-po);S<=f(Math.max(A[1],v[1])+po);S++){let w=x*4096+S;n.has(w)||n.set(w,[]),n.get(w).push(d,g)}}});for(let h of e)h.h==null&&(h.h=t(h.x,h.z));let s=(h,d,g)=>h.r?Math.max(0,Math.hypot(d-h.x,g-h.z)-h.r):Math.hypot(Math.max(0,Math.abs(d-h.x)-h.hx),Math.max(0,Math.abs(g-h.z)-h.hz));function r(h,d){let g=n.get(Math.floor(h/lu)*4096+Math.floor(d/lu)),A=new Map;if(!g)return[];for(let v=0;v<g.length;v+=2){let f=i[g[v]].P.S,x=f[g[v+1]-1],S=f[g[v+1]],w=S[0]-x[0],T=S[1]-x[1],_=w*w+T*T||1,m=Math.max(0,Math.min(1,((h-x[0])*w+(d-x[1])*T)/_)),C=Math.hypot(h-x[0]-w*m,d-x[1]-T*m),U=A.get(g[v]);(!U||C<U.d)&&A.set(g[v],{r:i[g[v]],d:C,s:x.s+(S.s-x.s)*m,h:x[2]+(S[2]-x[2])*m})}return[...A.values()]}function o(h,d){let g={d:99,r:null};for(let A of r(h,d))A.d-A.r.w<g.d&&(g={d:A.d-A.r.w,r:A.r,s:A.s,h:A.h});return g}function a(h,d,g,A,v){let f=0,x=0,S=99,w=(T,_)=>{let m=1/(T+.5)**3;f+=m,x+=m*_,S=Math.min(S,T)};for(let T of r(h,d))w(Math.max(0,T.d-T.r.w),T.h);for(let T of e){let _=s(T,h,d);_<po&&w(_,T.h)}return f?x/f+(g-x/f)*mn((S-A)/v):g}let c=(h,d)=>e.reduce((g,A)=>Math.min(g,s(A,h,d)),99),l=null;function u(){l=[],i.forEach((h,d)=>{if(h.rail)return;let g=Math.max(1,Math.round(h.P.L/7)),A=null;for(let v=0;v<=g;v++){let f=h.P.at(h.P.L*v/g),x={x:f[0],y:f[2],z:f[1],n:d,e:[]};A&&(x.e.push(A),A.e.push(x)),l.push(x),A=x}});for(let h=0;h<l.length;h++)for(let d=h+1;d<l.length;d++)l[h].n!==l[d].n&&Math.hypot(l[h].x-l[d].x,l[h].z-l[d].z)<5&&(l[h].e.push(l[d]),l[d].e.push(l[h]))}function p(h,d){l||u();let g=T=>l.reduce((_,m)=>Math.hypot(m.x-T[0],m.z-T[1])<Math.hypot(_.x-T[0],_.z-T[1])?m:_),A=g(h),v=g(d),f=new Map([[A,0]]),x=new Map,S=new Set([A]);for(;S.size;){let T=null;for(let _ of S)(!T||f.get(_)<f.get(T))&&(T=_);if(S.delete(T),T===v)break;for(let _ of T.e){let m=f.get(T)+Math.hypot(_.x-T.x,_.z-T.z);(!f.has(_)||m<f.get(_)-1e-6)&&(f.set(_,m),x.set(_,T),S.add(_))}}let w=[];for(let T=v;T;T=x.get(T))w.unshift([T.x,T.y,T.z]);return f.has(v)?w:null}return{roads:i,pads:e,around:r,near:o,ground:a,pad:c,way:p,by:h=>i.find(d=>d.id===h).P}}var mo=(i,t,e)=>{let n=i.at(t);return{x:n[0]+Math.cos(n.yaw)*e,z:n[1]-Math.sin(n.yaw)*e,y:n[2],yaw:n.yaw}};function gr(){let i=[],t=(n,s)=>{let r=[],o=Math.cos(n.yaw),a=Math.sin(n.yaw);for(let c of[-1,-.33,.33,1])for(let l of[-1,-.33,.33,1]){let u=c*(n.hx+s),p=l*(n.hz+s);r.push([n.x+u*o+p*a,n.z-u*a+p*o])}return r},e=(n,[s,r],o)=>{let a=s-n.x,c=r-n.z,l=Math.cos(n.yaw),u=Math.sin(n.yaw);return Math.abs(a*l-c*u)<n.hx+o&&Math.abs(a*u+c*l)<n.hz+o};return{L:i,pts:t,take:n=>(n.yaw=n.yaw||0,i.push(n),n),free:(n,s)=>{n.yaw=n.yaw||0;let r=Math.hypot(n.hx,n.hz),o=t(n,0);return!i.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r+Math.hypot(a.hx,a.hz)+s&&(o.some(c=>e(a,c,s))||t(a,0).some(c=>e(n,c,s))))},at:(n,s,r)=>i.some(o=>e(o,[n,s],r||0))}}function go(i,t,e,n,s,r,o){o=o||{};let[a,c,l,u]=e,p=t.at,h=o.up==null?.03:o.up,d=(g,A)=>{let v=0;for(;v<g;){let f=o.max||3;for(;f>1;f--){if(v+f>g)continue;let _=A(v),m=A(v+f),C=!0;for(let U=1;U<f*2&&C;U++){let z=U/(f*2),P=_[0]+(m[0]-_[0])*z,b=_[1]+(m[1]-_[1])*z;(Math.abs(p(P,b)-(p(..._)+(p(...m)-p(..._))*z))>.05||!r(P,b,p(P,b)))&&(C=!1)}if(C)break}let x=A(v),S=A(v+f),w=[(x[0]+S[0])/2,(x[1]+S[1])/2],T=r(w[0],w[1],p(w[0],w[1]));T&&(f>1||r(...x,p(...x))&&r(...S,p(...S)))&&i.line([x[0],p(...x)+h,x[1]],[S[0],p(...S)+h,S[1]],T,o.g,o.w),v+=f}};if(!o.only||o.only==="x")for(let g=c;g<=u+.01;g+=n)d(Math.round((l-a)/s),A=>[a+A*s,g]);if(!o.only||o.only==="z")for(let g=a;g<=l+.01;g+=o.gapZ||n)d(Math.round((u-c)/s),A=>[g,c+A*s])}function xr(i,t,e,n){let s=i.fc,r=(o,a)=>[t.x0+o*t.step,t.h[a*t.nx+o],t.z0+a*t.step];for(let o=0;o<t.nz-1;o++)for(let a=0;a<t.nx-1;a++)e&&!e(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step)||(n&&(i.fc=n(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+a])),i.tri(r(a,o),r(a,o+1),r(a+1,o)).tri(r(a+1,o),r(a,o+1),r(a+1,o+1)));i.fc=s}function tc(i,t,e,n,s){let r=t.P.L,o=Math.ceil(r/n),a=4,c=(u,p)=>{let h=mo(t.P,r*u/o,t.w*(p/a*2-1));return[h.x,e(h.x,h.z)+s,h.z]},l=Array.from({length:a+1},(u,p)=>c(0,p));for(let u=1;u<=o;u++){let p=Array.from({length:a+1},(h,d)=>c(u,d));for(let h=0;h<a;h++)i.quad(l[h],p[h],p[h+1],l[h+1]);l=p}for(let u of t.P.close?[]:[0,r]){let p=t.P.at(u),h=Math.max(2,Math.ceil(t.w/n)),d=(g,A)=>{let v=t.w*g/h,f=A*Math.PI/8,x=p[0]+Math.cos(f)*v,S=p[1]+Math.sin(f)*v;return[x,e(x,S)+s,S]};for(let g=0;g<h;g++)for(let A=0;A<16;A++)i.quad(d(g,A),d(g,A+1),d(g+1,A+1),d(g+1,A))}}function R0(i,t,e,n,s){let{nx:r,nz:o,h:a}=t;for(let c=0;c<o-1;c++)for(let l=0;l<r-1;l++){let u=t.x0+l*t.step,p=t.z0+c*t.step,h=a[c*r+l],d=a[c*r+l+1],g=a[(c+1)*r+l],A=a[(c+1)*r+l+1],v=[[[u,h,p],[u,g,p+t.step],[u+t.step,d,p]],[[u+t.step,d,p],[u,g,p+t.step],[u+t.step,A,p+t.step]]];for(let f of v){let x=Math.min(f[0][1],f[1][1],f[2][1]),S=Math.max(f[0][1],f[1][1],f[2][1]);for(let w=Math.ceil(x/e);w*e<S;w++){let T=w*e+1e-4,_=[];for(let m=0;m<3;m++){let C=f[m],U=f[(m+1)%3];if(C[1]<T!=U[1]<T){let z=(T-C[1])/(U[1]-C[1]);_.push([C[0]+(U[0]-C[0])*z,T+.05,C[2]+(U[2]-C[2])*z])}}if(_.length===2){let m=n(_[0][0],_[0][2],T,w);m&&i.line(_[0],_[1],m,0,w%5===0?s||1.3:.8)}}}}}var bi=Math.PI*2,ee=(i,t,e,n)=>{let s=Math.cos(n||0),r=Math.sin(n||0);return(o,a,c)=>[i+o*s+c*r,t+a,e-o*r+c*s]},ji=(i,t,e,n,s,r)=>{let o=ee(i,t,e,n),a=Math.cos(s),c=Math.sin(s),l=Math.cos(r||0),u=Math.sin(r||0);return(p,h,d)=>{let g=p*a-h*c,A=p*c+h*a;return o(g,A*l-d*u,A*u+d*l)}},Si=(i,t,e,n,s)=>{let r=ee(t,e,n,s);return(o,a,c)=>i(...r(o,a,c))};function Me(i,t,e,n,s,r,o,a,c,l,u){let p=r/2,h=a/2,d=[[-p,0,-h],[p,0,-h],[p,0,h],[-p,0,h],[-p,o,-h],[p,o,-h],[p,o,h],[-p,o,h]].map(([A,v,f])=>t(e+A,n+v,s+f)),g=i.fc;c&&!g&&(i.fc=c);for(let A of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])i.quad(d[A[0]],d[A[1]],d[A[2]],d[A[3]],l);if(i.fc=g,c)for(let[A,v]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])i.line(d[A],d[v],c,l,u);return d}function ge(i,t,e,n,s,r,o,a,c,l,u){u=u||{};let p=(d,g,A)=>{let v=(A/c+(u.turn||0))*bi;return t(e+Math.sin(v)*d,n+g,s+Math.cos(v)*d)},h=i.fc;l&&!h&&(i.fc=l);for(let d=0;d<c;d++){let g=p(r,0,d),A=p(r,0,d+1),v=p(o,a,d+1),f=p(o,a,d);u.open||i.quad(g,A,v,f,u.g),l&&(r>.05&&!u.nobase&&i.line(g,A,l,u.g,u.w),o>.05&&i.line(f,v,l,u.g,u.w),d%(u.skip||1)||i.line(g,f,l,u.g,u.w))}i.fc=h}var Ti=(i,t,e,n,s,r,o)=>i.poly(Array.from({length:n},(a,c)=>t(Math.cos(c/n*bi)*e,Math.sin(c/n*bi)*e)),s,!0,r,o),vr=(i,t,e,n,s)=>(r,o)=>i.poly(r.map(a=>t(...a)),e,o,n,s);function Ei(i,t,e,n,s,r){let{w:o,d:a,fl:c,kind:l,g:u}=n,p=n.lift||0,h=c*2.7+.5+p,d=vr(i,e,s.ink),g=n.pane||(()=>r()<.3?0:u);Me(i,e,0,0,0,o,h,a,s.ink);let A=(v,f,x)=>{let S=Math.max(1,Math.round(f/(l===3?2.3:2.7)));for(let w=0;w<c;w++)if(!(x&&l===1&&!w))for(let T=0;T<S;T++){if(r()<(l>1?.06:.22))continue;let _=-f/2+(T+.5)*f/S,m=p+1.05+w*2.7,C=l===3?.8:.5,U=l===3?1.25:1.05,z=g(),P=z==="off"?s.dim:s.lamp,b=z==="off"?0:z;i.poly([v(_-C,m),v(_+C,m),v(_+C,m+U),v(_-C,m+U)],P,!0,b,1.05),t.line(v(_,m),v(_,m+U),P,b,.8),l!==3&&t.line(v(_-C,m+U*.5),v(_+C,m+U*.5),P,b,.6)}};if(A((v,f)=>e(v,f,a/2+.03),o,1),A((v,f)=>e(v,f,-a/2-.03),o),A((v,f)=>e(o/2+.03,f,v),a),A((v,f)=>e(-o/2-.03,f,v),a),l<2){let f=h+1.4+(n.rise==null?r():n.rise),x=[[-o/2-.5,h,-a/2-.5],[o/2+.5,h,-a/2-.5],[o/2+.5,h,a/2+.5],[-o/2-.5,h,a/2+.5],[-o/2-.5,f,0],[o/2+.5,f,0]].map(w=>e(...w));i.fc=n.roof||s.dim,i.quad(x[0],x[1],x[5],x[4]).quad(x[3],x[2],x[5],x[4]).tri(x[0],x[3],x[4]).tri(x[1],x[2],x[5]),i.fc=null,i.poly([x[0],x[1],x[2],x[3]],s.ink,!0).line(x[4],x[5],s.ink,0,1.3);for(let[w,T]of[[0,4],[3,4],[1,5],[2,5]])i.line(x[w],x[T],s.ink);let S=Math.round(o/1.1);for(let[w,T]of[[3,2],[0,1]])for(let _=1;_<S;_++)t.line(x[w].map((m,C)=>m+(x[T][C]-m)*_/S),x[4].map((m,C)=>m+(x[5][C]-m)*_/S),s.dim,0,.8)}else if(Me(i,e,0,h,0,o+.3,.6,a+.3,s.ink),l===2){ge(i,e,o*.2,h+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let v=1;v<c;v++){let f=p+v*2.7+.35,x=a/2,S=a/2+.9;i.fc=s.ink,i.quad(e(-o/2,f,x),e(o/2,f,x),e(o/2,f,S),e(-o/2,f,S)),i.fc=null,d([[-o/2,f,x],[-o/2,f,S],[o/2,f,S],[o/2,f,x]]),d([[-o/2,f,S],[-o/2,f+.95,S],[o/2,f+.95,S],[o/2,f,S]]);let w=Math.round(o/.5);for(let T=1;T<w;T++)t.line(e(-o/2+T*o/w,f,S),e(-o/2+T*o/w,f+.95,S),s.dim,0,.7)}}else Me(i,e,-o*.2,h+.6,0,o*.3,2.2,a*.4,s.dim),d([[o*.3,h+.6,0],[o*.3,h+6,0]]);if(l===1){let v=p+2.6,f=[-o/2,v,a/2],x=[o/2,v,a/2],S=[o/2,v-.5,a/2+1.3],w=[-o/2,v-.5,a/2+1.3];i.fc=s.warm,i.quad(e(...f),e(...x),e(...S),e(...w)),i.fc=null,vr(i,e,s.warm,u,1.2)([f,x,S,w],!0);for(let T=1;T<9;T++)t.line(e(-o/2+o*T/9,v,a/2),e(-o/2+o*T/9,v-.5,a/2+1.3),s.warm,u);vr(i,e,s.lamp,u,1.3)([[-o*.34,v+.2,a/2+.1],[o*.34,v+.2,a/2+.1],[o*.34,v+.95,a/2+.1],[-o*.34,v+.95,a/2+.1]],!0),vr(i,e,s.lamp,u)([[-o*.42,p+.5,a/2+.04],[o*.18,p+.5,a/2+.04],[o*.18,p+2,a/2+.04],[-o*.42,p+2,a/2+.04]],!0)}return d([[o*.3-.45,p,a/2+.04],[o*.3-.45,p+2,a/2+.04],[o*.3+.45,p+2,a/2+.04],[o*.3+.45,p,a/2+.04]]),h}function ec(i,t,e,n,s){for(let r of[-1.7,1.7])ge(i,t,r*e,0,0,.17*e,.14*e,3.2*e,6,n,{g:s});Me(i,t,0,3.2*e,0,4.7*e,.28*e,.36*e,n,s,1.3),Me(i,t,0,2.55*e,0,3.7*e,.18*e,.24*e,n,s),i.line(t(0,2.73*e,0),t(0,3.2*e,0),n,s,1.6)}function nc(i,t,e,n,s,r){vr(i,e,n.ink)([[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]]),Me(i,e,-1.6,4.72,0,.7,.16,.3,n.lamp,s,1.5);for(let o of[-.35,.35])i.line(e(-1.6+o,4.7,0),e(-1.6+o*5.4,.1,0),n.lamp,s,.6);if(r)for(let[o,a]of[[2.1,i],[1.1,t]])a.poly(Array.from({length:14},(c,l)=>r(e(-1.6+Math.cos(l/14*bi)*o,0,Math.sin(l/14*bi)*o))),n.lamp,!0,s,.9)}function I0(i,t,e,n,s){ge(i,t,0,0,0,.18,.1,e*.4,4,s||n,{nobase:1}),ge(i,t,0,e*.32,0,e*.24,e*.34,e*.24,6,n),ge(i,t,0,e*.56,0,e*.34,e*.08,e*.36,6,n,{nobase:1})}function cu(i,t,e,n){ge(i,t,0,0,0,.22,.16,e*.25,4,n,{nobase:1});for(let s=0;s<3;s++)ge(i,t,0,e*(.18+s*.24),0,e*(.27-s*.065),.04,e*.36,6,n,{turn:s*.08})}function P0(i,t,e,n,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],o=l=>r.map(([u,p])=>e(l*(p>1.2?.7:.85),p,u)),a=o(1),c=o(-1);i.fc=n;for(let l=0;l<r.length;l++){let u=(l+1)%r.length;i.quad(a[l],a[u],c[u],c[l]),i.line(a[l],c[l],n)}for(let l of[a,c]){i.poly(l,n,!0);for(let u=1;u<7;u++)i.tri(l[0],l[u],l[u+1])}i.fc=null;for(let l of[.87,-.87])for(let u of[-1.3,1.3])Ti(t,(p,h)=>e(l,.34+h,u+p),.34,10,s.ink)}function hu(i,t,e){Me(i,t,0,.4,0,1.7,.06,.45,e),Me(i,t,0,.55,-.24,1.7,.4,.05,e);for(let n of[-.7,.7])i.line(t(n,0,.15),t(n,.4,.15),e).line(t(n,0,-.2),t(n,.6,-.24),e)}function L0(i,t,e,n){Me(i,e,0,0,0,1,1.85,.7,n.ink),vr(i,e,n.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),n.lamp,0,1.6)}function D0(i,t,e,n){let s=l=>2.6*(1-l/e)**.8+.35,o=l=>e*.86*(1-(1-l/7)**1.25),a=(l,u)=>{let p=s(o(l));return t([-p,p,p,-p][u],o(l),[-p,-p,p,p][u])};for(let l=0;l<7;l++)for(let u=0;u<4;u++){let p=a(l,u),h=a(l+1,u),d=a(l,(u+1)%4),g=a(l+1,(u+1)%4);i.line(p,h,n,0,1.2).line(h,g,n).line(p,g,n,0,.7).line(d,h,n,0,.7)}for(let l=0;l<4;l++)i.line(a(7,l),t(0,e,0),n);let c=[];for(let[l,u]of[[.7,4.2],[.82,3.4]])for(let p of[1,-1]){let h=t(p*u,e*l,0);i.line(t(p*.4,e*l+.7,0),h,n).line(t(p*.6,e*l-.1,0),h,n),c.push(t(p*u,e*l-.6,0)),i.line(h,c[c.length-1],n)}return c}function _s(i,t,e,n,s,r,o,a){let c=t;for(let l=1;l<=s;l++){let u=l/s,p=[t[0]+(e[0]-t[0])*u,t[1]+(e[1]-t[1])*u-n*4*u*(1-u),t[2]+(e[2]-t[2])*u];i.line(c,p,r,o,a),c=p}}function ic(i,t,e,n,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],o=u=>r.map(([p,h,d])=>t(u*h*e,d*e,p*e)),a=o(1),c=o(-1),l=r.map(([u,p])=>t(0,(.05+(u>2.5?.5:0))*e,u*e*.92));i.fc=n.ink;for(let u=0;u<4;u++)i.quad(a[u],a[u+1],l[u+1],l[u],s).quad(c[u],c[u+1],l[u+1],l[u],s).quad(a[u],a[u+1],c[u+1],c[u],s);i.fc=null;for(let u of[a,c,l])i.poly(u,n.ink,!1,s,1.1);for(let u=0;u<4;u++)i.line(a[u],l[u],n.ink,s).line(c[u],l[u],n.ink,s);i.line(a[0],c[0],n.ink,s),Me(i,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,n.ink,s),i.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),n.ink,s).line(t(0,4.6*e,.9*e),l[4],n.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),n.dim,s)}function B0(i,t,e,n,s){for(let r=0;r<=e;r++)for(let o=0;o<=e;o++)i.line(t((r-e/2)*n,0,(o-e/2)*n),t((r-e/2)*n,e*n,(o-e/2)*n),s,0,1.2),o&&(i.line(t(-e/2*n,o*n,(r-e/2)*n),t(e/2*n,o*n,(r-e/2)*n),s,0,1.2),i.line(t((r-e/2)*n,o*n,-e/2*n),t((r-e/2)*n,o*n,e/2*n),s,0,1.2))}function N0(i,t,e,n){for(let s of[-2.2,2.2])for(let r of[-1,1])i.line(t(s,0,r),t(s,2.6,0),e,0,1.3);i.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])i.line(t(s+r,2.6,0),t(s+r,.5,0),n);Me(i,t,s,.46,0,.5,.05,.2,e)}}function F0(i,t,e){for(let n of[-.35,.35])i.line(t(n,0,-1.4),t(n,2.1,-.6),e).line(t(n,2.1,-.6),t(n,2.1,0),e).line(t(n,2.1,0),t(n,.3,3),e,0,1.3).line(t(n,.3,3),t(n,.25,3.6),e,0,1.3).line(t(n,0,0),t(n,2.1,0),e).line(t(n,2.8,-.6),t(n,2.8,0),e).line(t(n,2.1,-.6),t(n,2.8,-.6),e).line(t(n,2.8,0),t(n,2.1,0),e);for(let n=1;n<7;n++)i.line(t(-.35,n*.3,-1.4+n*.114),t(.35,n*.3,-1.4+n*.114),e);i.fc=e,i.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),i.fc=null}function sc(i,t,e,n,s){let c=(l,u)=>[[-8.4,l,u],[8.4,l,u]];for(let l of[-1.35,1.35]){for(let u of[.6,1.5,2.5,3.1])i(t(...c(u,l)[0]),t(...c(u,l)[1]),e,u===3.1||u===.6?1.5:.9,0);for(let u=0;u<=8;u++){let p=-8.4+u*8.4/4;i(t(p,u%8?1.5:.6,l),t(p,u%8?2.5:3.1,l),u%8?n:e,1.2,u%8?s:0)}for(let u of[-4.2,4.2])i(t(u-.6,.6,l),t(u-.6,2.6,l),e,1,0),i(t(u+.6,.6,l),t(u+.6,2.6,l),e,1,0);for(let u of[-6,6])for(let p=0;p<10;p++)i(t(u+Math.cos(p/10*bi)*.42,.42+Math.sin(p/10*bi)*.42,l),t(u+Math.cos((p+1)/10*bi)*.42,.42+Math.sin((p+1)/10*bi)*.42,l),e,.9,0)}for(let l of[-8.4,8.4])for(let u of[.6,1.4,2.6,3.1])i(t(l,u,-1.35),t(l,u,1.35),e,1.2,0)}var r_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},Ji=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],U0=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),o_=i=>{if(i<=Ji[0][0])return Ji[0][1];for(let t=1;t<Ji.length;t++)if(i<Ji[t][0]){let[e,n]=Ji[t-1],[s,r]=Ji[t];return n+(r-n)*(i-e)/(s-e)}return Ji[Ji.length-1][1]},z0=(i,t)=>{let e=0;for(let n=-2;n<=2;n++)e+=o_(t+n*7)/5;return e+U0(i,t,-150,18,15,44)+U0(i,t,246,268,6,24)},En=[-176,-76,276],rc=i=>240+52*Math.exp(-(((i-246)/32)**2)),gn=222,en=2.2,a_=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function fu(i){let t=Object.fromEntries(Object.entries(r_[i?"dawn":"night"]).map(([y,M])=>[y,typeof M=="string"?lr(M):M])),e=cr(11),n=new tn,s=new tn,r=!!i,o=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],a=$l([...a_.map(([y,M,E])=>({id:y,w:M,pts:E})),{id:"rail",rail:1,w:2.4,pts:[[-184,gn],[50,gn],[284,gn]],h:()=>en}],z0,o),c=a.by("main"),l=y=>o.find(M=>M.id===y),u=(y,M)=>Math.sin(y*.07+1.3)*Math.cos(M*.055)*1.1+Math.sin(y*.023-M*.031)*1.6,p=(y,M)=>15*mn((Math.max(-150-y,y-252,-48-M)-4)/44),h=pr(-200,-100,300,305,2.5,(y,M)=>{let E=rc(y),R=mn((M-E+12)/18),D=a.ground(y,M,z0(y,M)+u(y,M)*(1-R)+p(y,M),2.6,15);return D+(-1.4-D)*(M>E-12?R:0)}),d=h.at,g=mr({g:9.8,drag:.02,at:d}),A=gr(),v=(y,M,E,R)=>g.solid(Object.assign({yaw:0,y0:M,y1:E},y,R?{thin:1}:{})),f=(y,M)=>M>196?3:y>70?2:1,x=(y,M,E)=>[y,M??d(y,E),E],S=(y,M,E,R)=>ee(y,d(y,M)+(R||0),M,E),w=(y,M,E)=>{let R=mo(y,M,E);return R.y=d(R.x,R.z),R};xr(n,h,(y,M)=>d(y,M)>-1.3||M<rc(y)+14,(y,M,E)=>a.near(y,M).d<-1?t.road:E<1.5?t.sand:a.pad(y,M)<1?t.dim:t.leaf),go(n,h,[-200,-100,300,300],10,5,(y,M,E)=>E<-.6||a.near(y,M).d<1.6||a.pad(y,M)<.5?null:t.dim,{max:2});for(let y=0;y<40;y++)for(let M=0;M<14;M++){let E=-260+y*16,R=236+M*16;R<rc(E)-4||(n.line([E,0,R],[E+16,0,R],t.sea,7,.8),M<13&&n.line([E,0,R],[E,0,R+16],t.sea,7,.6))}let T=(y,M,E)=>a.around(y,M).every(R=>R.r===E||R.d>R.r.w-.1);n.fc=t.road;for(let y of a.roads)y.rail||tc(n,y,d,2,.03);n.fc=null;for(let y of a.roads){if(y.rail)continue;let M=y.P.L,E=3;for(let R of[1,-1])for(let D=0;D<M-.1;D+=E){let k=w(y.P,D,y.w*R),Y=w(y.P,Math.min(M,D+E),y.w*R);T((k.x+Y.x)/2,(k.z+Y.z)/2,y)&&n.line([k.x,k.y+.05,k.z],[Y.x,Y.y+.05,Y.z],t.road,0,1.2)}if(y.w>=2.6)for(let R=1;R<M-2;R+=5){let D=w(y.P,R,0),k=w(y.P,R+2.4,0);T(D.x,D.z,y)&&T(k.x,k.z,y)&&n.line([D.x,D.y+.05,D.z],[k.x,k.y+.05,k.z],t.road,0,1)}}let _=(y,M)=>{for(let E=0;E<6;E++){let R=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([D,k])=>{let Y=w(a.by(y),M+D,-2.7+E*.98+k);return[Y.x,Y.y+.06,Y.z]});n.poly(R,t.road,!0,0,.9)}};for(let[y,M]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])_(y,M);for(let y of[gn-.55,gn+.55])for(let M=-184;M<284;M+=9)n.line([M,en+.12,y],[M+9,en+.12,y],t.ink,0,1.3);for(let y=-183;y<284;y+=1.5)s.line([y,en+.05,gn-1],[y,en+.05,gn+1],t.dim,0,1.1);for(let[y,M]of[[-184,1],[284,-1]]){let E=ee(y,en,gn,0);Me(n,E,-M*5,0,0,9,7.4,9,t.ink);let R=[];for(let D=0;D<=12;D++){let k=Math.PI*D/12;R.push(E(-M*.45,2.6+Math.sin(k)*2.6,-Math.cos(k)*2.6))}n.poly([E(-M*.45,0,-2.6),...R,E(-M*.45,0,2.6)],t.lamp,!1,0,1.4),v({x:y-M*5,z:gn,hx:4.5,hz:4.5},0,en+7.4)}let m=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[y,M]of m)for(let E of[1,-1]){let R=y+E*(M+.7),D=gn-E*3.6,k=ee(R,d(R,D),D,0);ge(n,k,0,0,0,.09,.09,3.2,5,t.ink);for(let Y of[1,-1])n.line(k(-.55,2.6-Y*.35,-E*.12),k(.55,2.6+Y*.35,-E*.12),t.lamp,0,1.8);v({x:R,z:D,r:.14},d(R,D)-1,d(R,D)+3.2,1)}let C=52,U=y=>{let M=Math.floor(y/C),E=y-M*C,R=M%2?-1:1,D=nt=>1-(1-nt)**2,k=146,Y=R>0?-206:306,q=R>0?306:-206,K=Math.abs(k-Y)/13.5,$=Math.abs(q-k)/13.5,j;if(E<K)j=Y+(k-Y)*(E/K<.8?E/K*.8/.72:.8/.9+(1-.8/.9)*D((E/K-.8)/.2));else if(E<K+8)j=k;else if(E<K+8+$){let nt=(E-K-8)/$;j=k+(q-k)*(nt<.2?nt*nt/.36:(.04+.4*(nt-.2))/.36)}else return null;return{x:j,dir:R}};g.mover&&g.mover(y=>{let M=U(y);return M&&{x:M.x,y:en,z:gn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let y=l("station").h,M=ee(146,y,214.6,Math.PI),E={x:146,z:226.6,hx:26,hz:1.7};Ei(n,s,M,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),v({x:146,z:214.6,hx:7.5,hz:2.5},y-1,y+3.2),A.take({x:146,z:213.5,hx:9,hz:4.5}),Ti(n,(D,k)=>M(D,4.1+k,2.7),.55,16,t.lamp,0,1.5),n.line(M(0,4.1,2.7),M(0,4.5,2.7),t.lamp).line(M(0,4.1,2.7),M(.28,4.1,2.7),t.lamp);let R=ee(E.x,en-1,E.z,0);Me(n,R,0,0,0,52,1.35,3.4,t.road),n.line(R(-26,1.37,-1.2),R(26,1.37,-1.2),t.lamp,0,1.4),v(E,en-1.5,en+.35);for(let D of[-20,-7,7,20])ge(n,R,D,1.35,1.1,.1,.1,3,5,t.ink),v({x:146+D,z:E.z+1.1,r:.14},en,en+3.4,1);Me(n,R,0,4.35,.3,44,.2,3.4,t.ink);for(let D of[-13,0,13])hu(n,Si(R,D,1.35,1,Math.PI),t.ink),v({x:146+D,z:E.z+1,hx:.85,hz:.3},en+.3,en+.8)}{let y=l("school"),M=y.h,E=ee(y.x-8,M,y.z,Math.PI/2);Ei(n,s,E,{w:42,d:8,fl:3,kind:3,g:1},t,e),v({x:y.x-8,z:y.z,hx:21,hz:4,yaw:Math.PI/2},M-1,M+9.2),Me(n,E,0,9.2,0,5,3.4,5,t.ink),Ti(n,(R,D)=>E(R,11+D,2.55),1.1,20,t.lamp,0,1.5),n.line(E(0,11,2.55),E(0,11.8,2.55),t.lamp,0,1.5).line(E(0,11,2.55),E(-.5,10.8,2.55),t.lamp,0,1.5);for(let R of[0,1]){let D=[];for(let k=0;k<40;k++){let Y=k/40*6.2832,q=Math.cos(Y),K=Math.sin(Y);D.push([y.x+6.5+q*(5+R),M+.06,y.z+K*(5+R)+Math.sign(K)*12])}n.poly(D,t.road,!0)}for(let R of[1,-1]){let D=ee(y.x+6.5,M,y.z+R*10,0);for(let k of[-1.6,1.6])n.line(D(k,0,0),D(k,2,0),t.ink,0,1.4).line(D(k,2,0),D(k,0,R),t.dim),v({x:y.x+6.5+k,z:y.z+R*10,r:.08},M,M+2,1);n.line(D(-1.6,2,0),D(1.6,2,0),t.ink,0,1.4)}A.take({x:y.x,z:y.z,hx:16,hz:28})}{let y=l("park"),M=ee(y.x,y.h,y.z,.5),E=(R,D,k,Y,q,K)=>{let $=M(R,0,D);v({x:$[0],z:$[2],hx:k,hz:Y,yaw:.5+(K||0)},y.h-.5,y.h+q)};B0(n,Si(M,-4.5,0,-2,.2),3,.8,t.warm),E(-4.5,-2,1.2,1.2,2.4,.2),N0(n,Si(M,3.5,0,-5,0),t.ink,t.dim);for(let R of[1.3,5.7])for(let D of[-6,-4]){let k=M(R,0,D);v({x:k[0],z:k[2],r:.08},y.h,y.h+2,1)}F0(n,Si(M,4,0,2,0),t.lamp),E(4,1.7,.4,.4,2.1);{let R=M(4,0,3.5);g.solid({x:R[0],z:R[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:y.h-.5,y1:y.h+.3,slope:1.7})}Ti(n,(R,D)=>M(-3+R,.12,4.5+D),2,18,t.dim);for(let[R,D,k]of[[-8,3,1.9],[0,8,3.1]])hu(n,Si(M,R,0,D,k),t.ink),E(R,D,.85,.3,.46,k);A.take({x:y.x,z:y.z,hx:9.5,hz:9.5})}let z=l("shrine"),P=(()=>{let y=[-119,56],M=[z.x+6,z.z+9],E=[];for(let R=0;R<=10;R++){let D=R/10;E.push([y[0]+(M[0]-y[0])*D,y[1]+(M[1]-y[1])*D])}return E})();{let[y,M]=[P[0],P[10]],E=Math.atan2(M[0]-y[0],M[1]-y[1]),R=Math.hypot(M[0]-y[0],M[1]-y[1]),D=Math.cos(E),k=Math.sin(E),Y=(K,$)=>{let j=y[0]+k*K+D*$,nt=y[1]+D*K-k*$;return[j,d(j,nt)+.06,nt]};for(let K=3;K<R;K+=1.1)(Math.round(K/1.1)%2?s:n).line(Y(K,-1.6),Y(K,1.6),t.road,0,.9);for(let K of[-1.6,1.6])for(let $=3;$<R;$+=2.5)n.line(Y($,K),Y(Math.min(R,$+2.5),K),t.road);for(let K=0;K<5;K++){let $=Y(5+K*(R-7)/4,0),j=ee($[0],$[1]-.2,$[2],E);ec(n,j,1.25,t.warm,1);for(let nt of[-2.12,2.12]){let J=j(nt,0,0);v({x:J[0],z:J[2],r:.22},J[1]-1,J[1]+4,1)}}A.take({x:(y[0]+M[0])/2,z:(y[1]+M[1])/2,hx:3.4,hz:R/2,yaw:E});let q=ee(z.x-2,z.h,z.z-4,E+Math.PI);Me(n,q,0,0,0,7,.35,5.4,t.ink),v({x:z.x-2,z:z.z-4,hx:3.5,hz:2.7,yaw:E+Math.PI},z.h-1,z.h+.35),Ei(n,s,Si(q,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let K=q(0,0,-.6);v({x:K[0],z:K[2],hx:2.5,hz:1.5,yaw:E+Math.PI},z.h,z.h+3.5)}A.take({x:z.x,z:z.z,hx:9,hz:9})}{let y=l("cape"),M=249,E=270,R=d(M,E),D=ee(M,R-.3,E,0);ge(n,D,0,0,0,2.4,1.5,13,12,t.ink);for(let k=1;k<5;k++)Ti(n,(Y,q)=>D(Y,k*2.6,q),2.4-.9*k/5,12,t.dim);ge(n,D,0,13,0,2.2,2.2,.3,12,t.ink),ge(n,D,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),ge(n,D,0,15.5,0,1.5,.05,1.3,8,t.ink),v({x:M,z:E,r:2.4},R-2,R+17),A.take({x:M,z:E,hx:5,hz:5})}let b=l("fair"),I={x:b.x,y:b.h+17,z:b.z,r:14.5};{let y=ee(b.x,b.h,b.z,0);for(let M of[-2.4,2.4])for(let E of[1,-1])n.line(y(E*6,0,M),y(0,17,M),t.ink,0,1.6),v({x:b.x+E*6,z:b.z+M,r:.3},b.h-1,b.h+3,1);n.line(y(0,17,-2.4),y(0,17,2.4),t.lamp,0,2),Me(n,y,0,0,0,5,.35,4,t.road),v({x:b.x,z:b.z,hx:2.5,hz:2},b.h-1,b.h+.35),A.take({x:b.x,z:b.z,hx:15,hz:12})}{let y={x:-92,z:239.5,hx:42,hz:10.5},M=ee(y.x,0,243,0);Me(n,M,0,-2.5,-3.5,84,4.2,21,t.road),v(y,-3,1.7);for(let R=-36;R<=36;R+=12)ge(n,M,R,1.7,6.2,.22,.3,.5,6,t.ink),v({x:y.x+R,z:249.2,r:.3},1.6,2.2,1);for(let[R,D]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])ic(n,ee(y.x+R,0,254.4+D,Math.PI/2),D,t,7);let E=ee(-134,0,262,0);Me(n,E,0,-2.5,0,4.4,4.2,38,t.ink),v({x:-134,z:262,hx:2.2,hz:19},-3,1.7),ge(n,E,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),v({x:-134,z:278.5,r:.7},1,5.1),A.take({x:-92,z:240,hx:46,hz:12})}let N=312;{let M=N-229,E=ee(60,0,229+M/2,0);Me(n,E,0,1.1,0,6.4,.3,M,t.road),v({x:60,z:229+M/2,hx:3.2,hz:M/2},.9,1.4);for(let D=231;D<N;D+=2)s.line([56.8,1.42,D],[63.2,1.42,D],t.dim);for(let D=237;D<N;D+=8)for(let k of[57.2,62.8])ge(n,ee(k,-3,D,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let R=(D,k,Y)=>{n.line([D,2.3,k],[D,2.3,Y],t.ink).line([D,1.85,k],[D,1.85,Y],t.dim);for(let q=k;q<=Y;q+=4)n.line([D,1.4,q],[D,2.3,q],t.ink);v({x:D,z:(k+Y)/2,hx:.06,hz:(Y-k)/2},1.3,2.3,1)};R(56.9,256,N),R(63.1,256,276),R(63.1,282,N),n.line([56.9,2.3,N],[63.1,2.3,N],t.ink).line([56.9,1.85,N],[63.1,1.85,N],t.dim),v({x:60,z:N,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([D,k],Y)=>{let q=1.15+Y%2*.25,K=Y===3?2.1:1.15;ge(n,ee(D,-1.6,k,0),0,0,0,K*1.05,K,1.6+q,8,t.ink),v({x:D,z:k,r:K},-2,q)})}let B=[];{let y=z.h,M=z.x+2,E=z.z+3;B.push({x:M,y,z:E,from:[...a.way([0,42],P[0]),...P.map(([R,D])=>[R,d(R,D),D])]})}{let y=a.by("mise"),M=y.near(166,161).s,E=w(y,M,15),R=E.yaw-Math.PI/2,D=E.y,k=ee(E.x,D,E.z,R);for(let $ of[-3.4,3.4]){Me(n,k,$,-1.5,1.5,.4,4.2,10,t.ink);let j=k($,0,1.5);v({x:j[0],z:j[2],hx:.2,hz:5,yaw:R},D-1.5,D+2.7)}{Me(n,k,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let $=k(0,0,-3.6);v({x:$[0],z:$[2],hx:3.6,hz:.2,yaw:R},D-1.5,D+2.7)}let Y=k(0,0,-1.2),q=k(0,0,11),K=k(0,0,14.5);B.push({x:Y[0],y:d(Y[0],Y[2]),z:Y[2],from:[...a.way([100,172],[K[0],K[2]]),[K[0],d(K[0],K[2]),K[2]],[q[0],d(q[0],q[2]),q[2]],k(0,0,5)]});for(let $=0;$<3;$++)for(let j=0;j<6;j++){let nt=k(-2.65+j*1.06+$%2*.1,0,4.4);g.box(nt[0],d(nt[0],nt[2])+$*.92,nt[2],.46,.45,.46,R,{col:t.warm})}A.take({x:E.x,z:E.z,hx:5,hz:8,yaw:R})}B.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});let F=(y,M,E,R)=>{let D=R===3?12+e()*4:R===2?11:7+e()*2.4,k=R===3?10:R===2?8:6.6+e()*1.6,Y=M+D/2,q=w(y.P,Y,E*(y.w+1.9+k/2+e()*(R===1?.2:1.6))),K=q.yaw-E*Math.PI/2,$={x:q.x,z:q.z,hx:D/2,hz:k/2,yaw:K};if(Y+D/2>y.P.L+2||q.z>rc(q.x)-26||q.z>214&&q.z<230)return 0;let j=A.pts($,.4);if(j.some(([ot,xt])=>a.near(ot,xt).d<1.3)||a.pad(q.x,q.z)<1||!A.free($,1))return 0;let nt=j.map(([ot,xt])=>d(ot,xt)),J=Math.min(...nt)-.3,tt=Math.max(...nt)-J;if(tt>4)return 0;let st=R===3?4+(e()*4|0):R===2?3+(e()*2|0):e()<.15?1:2,ht=Ei(n,s,ee(q.x,J,q.z,K),{w:D,d:k,fl:st,kind:R,lift:tt,g:f(q.x,q.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:f(q.x,q.z)},t,e);return v({x:q.x,z:q.z,hx:D/2,hz:k/2,yaw:K},J-1,J+ht+(R<2?.8:.6)),A.take($),D};for(let y of a.roads){if(y.rail)continue;let M=y.id==="mise"?.85:y.id==="ekimae"||y.id==="main"?.3:.08,E=y.id==="eki"||y.id==="ekimae"?.4:0;for(let R of[1,-1]){let D=5;for(;D<y.P.L-6;){let k=e(),Y=k<M?1:k<M+E?3:k<M+E+.12?2:0,q=F(y,D,R,Y);D+=q?q+1.4+e()*3.2:2.5}}}let O=(y,M,E)=>!A.at(y,M,E)&&a.near(y,M).d>.35&&a.pad(y,M)>0;for(let y of a.roads)if(!y.rail)for(let M=9;M<y.P.L-4;M+=25){let E=y.id==="main"||Math.round(M/25)%2?1:-1,R=w(y.P,M,E*(y.w+.8));if(!O(R.x,R.z,.3)||R.y<1)continue;let D=ee(R.x,R.y,R.z,E>0?R.yaw:R.yaw+Math.PI);nc(n,s,D,t,e()<.35?0:f(R.x,R.z),k=>[k[0],d(k[0],k[2])+.06,k[2]]),v({x:R.x,z:R.z,r:.1},R.y-1,R.y+5,1)}for(let y of["main","eki","umi","ue","kita"]){let M=a.roads.find(R=>R.id===y),E=null;for(let R=14;R<M.P.L-6;R+=28){let D=w(M.P,R,-(M.w+1));if(!O(D.x,D.z,.3)||D.y<1.2){E=null;continue}let k=ee(D.x,D.y,D.z,D.yaw);ge(n,k,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),n.line(k(-.9,7.4,0),k(.9,7.4,0),t.ink).line(k(-.7,6.8,0),k(.7,6.8,0),t.ink),v({x:D.x,z:D.z,r:.16},D.y-1,D.y+8,1);let Y=[-.8,0,.8].map(q=>k(q,7.45,0));E&&Y.forEach((q,K)=>_s(n,E[K],q,.8,6,t.dim,0,.8)),E=Y}}let H=0;for(let y=0;y<260&&H<16;y++){let M=a.roads[e()*(a.roads.length-1)|0],E=e()<.5?1:-1,R=w(M.P,e()*M.P.L,E*(M.w+1.25)),D={x:R.x,z:R.z,hx:.95,hz:2.2,yaw:R.yaw};M.rail||R.z>214||A.pts(D,.2).some(([k,Y])=>a.near(k,Y).d<.15)||!A.free(D,.5)||Math.abs(d(R.x+Math.sin(R.yaw)*2,R.z+Math.cos(R.yaw)*2)-d(R.x-Math.sin(R.yaw)*2,R.z-Math.cos(R.yaw)*2))>.5||(P0(n,s,ee(R.x,R.y,R.z,R.yaw),[t.ink,t.warm,t.sea][H%3],t),v(D,R.y-.5,R.y+1.45),A.take(D),H++)}let W=0;for(let y=0;y<200&&W<9;y++){let M=a.roads[e()*(a.roads.length-1)|0],E=e()<.5?1:-1,R=w(M.P,e()*M.P.L,E*(M.w+.9)),D={x:R.x,z:R.z,hx:.5,hz:.35,yaw:R.yaw-E*Math.PI/2};M.rail||R.z>214||A.pts(D,.1).some(([k,Y])=>a.near(k,Y).d<.3)||!A.free(D,.4)||(L0(n,s,ee(R.x,R.y,R.z,D.yaw),t),v(D,R.y-.5,R.y+1.85),A.take(D),W++)}{let y=null;for(let[M,E]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let R=d(M,E),D=D0(n,ee(M,R-.3,E,Math.atan2(1,.2)),27,t.ink);v({x:M,z:E,r:2.6},R-2,R+24),A.take({x:M,z:E,hx:3.5,hz:3.5}),y&&D.forEach((k,Y)=>_s(n,y[Y],k,5,10,t.dim,5,.8)),y=D}}for(let y=0,M=0;y<1500&&M<330;y++){let E=-190+e()*480,R=-92+e()*320,D=a.near(E,R).d,k=d(E,R),Y=Math.max(-154-E,E-256,-40-R)>0;if(D<3||k<1.6||A.at(E,R,1.6)||a.pad(E,R)<1.5||R>212&&R<232||!Y&&e()<.35)continue;let q=4+e()*3.4;I0(n,ee(E,k-.15,R,e()*6),q,t.leaf),v({x:E,z:R,r:.24},k-1,k+q*.9,1),A.take({x:E,z:R,hx:.5,hz:.5}),M++}{let y=(M,E)=>{let R=Math.hypot(E[0]-M[0],E[1]-M[1]),D=Math.round(R/6),k=Math.atan2(E[0]-M[0],E[1]-M[1]),Y=null;for(let q=0;q<=D;q++){let K=M[0]+(E[0]-M[0])*q/D,$=M[1]+(E[1]-M[1])*q/D,j=d(K,$);if(j<.6||Math.abs($-gn)<5){Y=null;continue}if(n.line([K,j,$],[K,j+1.15,$],t.ink,0,1.3),Y){for(let nt of[.5,1])n.line([Y[0],Y[1]+nt,Y[2]],[K,j+nt,$],t.ink);v({x:(Y[0]+K)/2,z:(Y[2]+$)/2,hx:.08,hz:R/D/2+.05,yaw:k},Math.min(Y[1],j)-1,Math.max(Y[1],j)+1.15,1)}Y=[K,j,$]}};y([En[0],236],[En[0],En[1]]),y([En[0],En[1]],[En[2],En[1]]),y([En[2],En[1]],[En[2],286])}for(let[y,M]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let E=w(c,y,M);g.box(E.x,E.y,E.z,.2,.36,.2,E.yaw,{cone:1,col:t.warm,kick:.9})}for(let[y,M,E]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])g.ball(y,d(y,M),M,E,{col:t.lamp,bounce:.62,kick:1.1});for(let[y,M,E]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let R=0;R<E;R++){let D=y+R%3*1,k=M+R%3*.1,Y=g.floor(D,k,9e3,0);g.box(D,Y+(R/3|0)*.72,k,.38,.35,.38,.1*(R%3),{col:t.ink})}if(r){let y=(M,E)=>[60+M,40+E,520];n.ring(y,32,48,t.warm,5,2.4),n.ring(y,26,48,t.lamp,5,1.4);for(let M=0;M<24;M++){let E=M/24*6.283,R=M%2?43:51;n.line(y(Math.cos(E)*37,Math.sin(E)*37),y(Math.cos(E)*R,Math.sin(E)*R),t.lamp,5,1.6)}}else{for(let E=0;E<300;E++){let R=e()*6.283,D=.1+e()*1.3,k=420,Y=Math.sin(R)*Math.cos(D)*k+50,q=Math.sin(D)*k,K=Math.cos(R)*Math.cos(D)*k+100,$=.5+e()*1.1;n.line([Y-$,q,K],[Y+$,q,K],t.road,5,1).line([Y,q-$,K],[Y,q+$,K],t.road,5,1)}let y=(E,R)=>[-90+E,150+R,480],M=[];for(let E=0;E<=20;E++){let R=-1.57+E/20*Math.PI;M.push(y(Math.cos(R)*20,Math.sin(R)*20))}for(let E=20;E>=0;E--){let R=-1.57+E/20*Math.PI;M.push(y(Math.cos(R)*11,Math.sin(R)*20))}n.poly(M,t.lamp,!0,5,1.6)}let L=w(c,c.near(100,172).s,0),V=i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:d(0,3),z:3,yaw:0};return{mode:"run",P:g,pal:t,W:c,frame:n,fine:s,land:h,net:a,lights:i?[]:B,props:g.props,start:V,gate:i?{x:L.x,y:L.y,z:L.z,yaw:L.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:i?"home":"real",center:[46,6,104],span:165,bound:y=>{y.x=Math.max(En[0]+.4,Math.min(En[2]-.4,y.x)),y.z=Math.max(En[1]+.4,Math.min(N-.4,y.z))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([y,M,E,R,D])=>({name:y,x:M,z:E,at:[R,D],r:y==="\u685F\u6A4B"?26:y==="\u6E2F"?32:20,h:y==="\u89B3\u89A7\u8ECA"?34:y==="\u706F\u53F0"?20:y==="\u9244\u5854"?28:12})),draw(y,M,E,R){let D=(tt,st,ht,ot)=>y.line(tt,st,ht,ot),k=U(M),Y=1e9;if(k){for(let tt of[-8.7,8.7]){let st=k.x+tt;st>-190&&st<290&&sc(D,ee(st,en,gn,0),t.ink,t.lamp)}Y=k.x}for(let[tt,st]of m){let ht=k?(Y-tt)*k.dir:99,ot=ht>-75&&ht<22,xt=ot?.02:1.25;for(let pt of[1,-1]){let yt=tt+pt*(st+.7),Pt=gn-pt*3.6,Ot=d(yt,Pt)+.9;if(D([yt,Ot,Pt],[yt-pt*Math.cos(xt)*(st*2+.4),Ot+Math.sin(xt)*(st*2+.4),Pt],t.warm,1.8),ot)for(let Z of[0,1])Math.floor(M*2.4)%2===Z&&R.ring((Dt,Wt)=>[yt+(Z?.4:-.4)+Dt,Ot+1.1+Wt,Pt-pt*.15],.16,8,t.warm,2.4)}}let{x:q,y:K,z:$,r:j}=I,nt=M*.06,J=12;for(let tt of[-1.4,1.4])R.ring((st,ht)=>[q+st,K+ht,$+tt],j,36,t.lamp,1.4),R.ring((st,ht)=>[q+st,K+ht,$+tt],j*.62,24,t.ink,.9);for(let tt=0;tt<J;tt++){let st=nt+tt/J*6.2832,ht=Math.cos(st),ot=Math.sin(st),xt=Pt=>[q+ht*j,K+ot*j,$+Pt];D(xt(-1.4),xt(1.4),t.lamp,1.2);for(let Pt of[-1.4,1.4])D([q,K,$+Pt],xt(Pt),t.ink,.9);let pt=q+ht*j,yt=K+ot*j-.4;for(let Pt of[-.8,.8])y.poly([[pt-.8,yt,$+Pt],[pt+.8,yt,$+Pt],[pt+1,yt-1.7,$+Pt],[pt-1,yt-1.7,$+Pt]],tt%2?t.warm:t.road,1,1);for(let[Pt,Ot]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])D([pt+Pt,yt+Ot,$-.8],[pt+Pt,yt+Ot,$+.8],tt%2?t.warm:t.road,1)}if(!r){let tt=M*.5,st=249,ht=270,ot=d(249,270)+14.2;for(let xt of[0,Math.PI])for(let pt of[-.05,0,.05])D([st,ot,ht],[st+Math.sin(tt+xt+pt)*90,ot+1+pt*40,ht+Math.cos(tt+xt+pt)*90],R.mix(t.bg,t.lamp,.4),1)}},route:(y,M)=>{let E=[],R=Math.sign(M-y)||1;for(let D=y+4*R;(M-D)*R>0;D+=5*R){let k=c.at(D);E.push([k[0],k[2],k[1]])}return E}}}var Et=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f7f63",dim:"#a3cfb3",road:"#c07f2c",lamp:"#f26a12",warm:"#d9482f",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",sand:"#e0b060",hero:"#23324a"}).map(([i,t])=>[i,lr(t)]));Object.assign(Et,{fog:.0034,day:1});var xo=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),du=224,O0=(i,t)=>{let e=Math.max(0,Math.min(1,(i+300)/158)),n=-8+Math.sin(e*3)*6,s=Math.max(0,i+142);return Math.hypot(s,Math.abs(t-n))},k0=(i,t)=>{let e=Math.hypot(i,t);return mn(1-(e-182)/56)*(6.5+xo(i,t,0,8,24,56)+xo(i,t,-104,-72,17,46)+xo(i,t,70,-122,11,48)+xo(i,t,142,62,8,36)+xo(i,t,-120,84,8,34)+Math.sin(i*.045)*Math.cos(t*.05+1)*2+Math.sin(i*.02+t*.027)*1.8)-2.6},Ne=9,l_=[["loop",2.7,[[0,186],[44,158],[98,124],[136,62],[130,-8],[100,-62],[56,-112],[0,-140],[-62,-126],[-104,-88],[-98,-34],[-118,34],[-94,92],[-40,100],[-14,66],[0,26]]],["hama",2.4,[[0,186],[-62,184],[-128,152],[-172,96],[-186,52],[-186,28]]],["kita",2.4,[[-186,-44],[-184,-72],[-160,-118],[-110,-164],[-40,-190],[40,-192],[110,-168],[158,-118]]],["higashi",2.4,[[158,-118],[186,-58],[194,8],[180,74],[136,132],[76,170],[0,186]]],["yama",2.2,[[0,26],[22,2],[6,-24],[-20,-52],[-8,-96],[0,-140]]],["tani",2.2,[[136,62],[92,44],[56,36],[22,2]]],["mori",2.2,[[56,-112],[84,-146],[110,-168]]],["nishi",2.2,[[-118,34],[-152,34],[-186,40]]],["oka",2.2,[[-104,-88],[-146,-84],[-184,-72]]],["mise",2.2,[[-94,92],[-112,124],[-128,152]]],["toge",2.2,[[-98,-34],[-56,-36],[-20,-52]]],["hana",2.2,[[130,-8],[160,2],[194,8]]]];function H0(){let i=[{id:"top",x:-14,z:14,r:9},{id:"camp",x:-56,z:142,r:13},{id:"big",x:36,z:-158,r:11},{id:"farm",x:72,z:84,hx:15,hz:12},{id:"red",x:-78,z:-62,r:8},{id:"blue",x:166,z:38,r:8},{id:"hs",x:-186,z:31,r:3.5,h:Ne},{id:"hn",x:-186,z:-47,r:3.5,h:Ne}],t=(P,b)=>{let I=0;for(let[F,O]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])I+=k0(P+F,b+O)/5;let N=Math.max(1.6,I),B=mn(1-(Math.min(Math.hypot(P+186,b-34),Math.hypot(P+186,b+50))-4)/40);return N+(Ne-N)*B},e=$l(l_.map(([P,b,I])=>({id:P,w:b,pts:I})),t,i),n=e.by("loop"),s=n.L,r=cr(5),o=new tn,a=new tn,c=P=>i.find(b=>b.id===P),l=gr(),u=pr(-268,-268,268,268,4,(P,b)=>{let I=Math.max(-2.6,e.ground(P,b,k0(P,b),1.6,17)),N=O0(P,b),B=mn((N-13)/12);return P>-132?I:-3+(I+3)*B}),p=u.at,h=mr({g:5.2,drag:.01,at:p}),d=(P,b,I)=>{let N=mo(P,b,I);return N.y=p(N.x,N.z),N},g=(P,b,I,N)=>h.solid(Object.assign({yaw:0,y0:b,y1:I},P,N?{thin:1}:{})),A=(P,b,I,N)=>ee(P,p(P,b)+(N||0),b,I||0),v=(P,b)=>{let I=Math.hypot(P+104,b+72),N=Math.hypot(P-46,b+128),B=Math.hypot(P-152,b-40),F=Math.min(I,N,B);return F>78?null:F===I?Et.red:F===N?Et.green:Et.blue},f=(P,b,I)=>P.map((N,B)=>N+(b[B]-N)*I);xr(o,u,(P,b)=>p(P,b)>-2.55||Math.hypot(P,b)<240,(P,b,I)=>e.near(P,b).d<-2.2?Et.road:I<1.1?Et.sand:v(P,b)||Et.green);{let P=(b,I,N)=>{if(N<-.3||e.near(b,I).d<.4)return null;let B=v(b,I);return B?f(Et.dim,B,.34):Et.dim};go(o,u,[-240,-240,240,240],6,6,P,{only:"x",max:3,up:.05}),go(o,u,[-240,-240,240,240],24,6,P,{only:"z",max:3,up:.05})}for(let b=-16;b<16;b++)for(let I=-16;I<16;I++){let N=b*28,B=I*28;p(N,B)>.5&&p(N+28,B)>.5&&p(N,B+28)>.5||o.line([N,0,B],[N+28,0,B],Et.sea,7,.8).line([N,0,B],[N,0,B+28],Et.sea,7,.6)}let x=(P,b,I)=>e.around(P,b).every(N=>N.r===I||N.d>N.r.w-.1);o.fc=Et.road;for(let P of e.roads)tc(o,P,p,1.6,.09);o.fc=null;for(let P of e.roads){let b=P.P.L,I=P.id==="loop";for(let N of[1,-1])for(let B=0;B<b-.1;B+=4){let F=d(P.P,B,P.w*N),O=d(P.P,Math.min(b,B+4),P.w*N);x((F.x+O.x)/2,(F.z+O.z)/2,P)&&o.line([F.x,F.y+.12,F.z],[O.x,O.y+.12,O.z],Et.road,0,I?1.6:1.2)}for(let N=2;N<b-3;N+=I?8:12){let B=d(P.P,N,0),F=d(P.P,N+2.4,0);x(B.x,B.z,P)&&o.line([B.x,B.y+.12,B.z],[F.x,F.y+.12,F.z],Et.road,0,1)}}{let B=ee(-186,0,-8,0),F=2.6;Me(o,B,0,Ne-.4,0,F*2,.4,81,Et.road),g({x:-186,z:-8,hx:F,hz:78/2+1.5},Ne-.5,Ne);for(let O=-78/2;O<78/2;O+=2)a.line(B(-F,Ne+.02,O),B(F,Ne+.02,O),Et.road,0,.7);for(let O of[1,-1]){g({x:-186+O*(F+.05),z:-8,hx:.08,hz:78/2+1},Ne-.5,Ne+1.1,1),o.line(B(O*F,Ne+1.1,-78/2-1),B(O*F,Ne+1.1,78/2+1),Et.lamp,0,1.3);let H=[-78/2+13,78/2-13];for(let V of H)Me(o,B,O*(F+.45),-4,V,.7,Ne+15,.9,Et.lamp,0,1.3),g({x:-186+O*(F+.45),z:-8+V,hx:.35,hz:.45},-5,Ne+11,1);let W=V=>B(O*(F+.1),Ne+10.6,V),L=V=>B(O*(F+.1),Ne+.6,V);_s(o,W(H[0]),W(H[1]),8.6,16,Et.lamp,0,1.6),_s(o,L(-78/2-4),W(H[0]),.6,4,Et.lamp,0,1.6),_s(o,W(H[1]),L(78/2+4),.6,4,Et.lamp,0,1.6);for(let V=1;V<16;V++){let y=V/16,M=H[0]+(H[1]-H[0])*y,E=Ne+10.6-8.6*4*y*(1-y);o.line(B(O*(F+.1),E,M),B(O*F,Ne,M),Et.ink,0,.8)}}for(let O of[-78/2+13,78/2-13])for(let H of[Ne+5.2,Ne+10.4])Me(o,B,0,H,O,F*2+1.4,.4,.5,Et.lamp)}let S=[],w=(P,b)=>{let I=d(P,b,0);S.push({x:I.x,y:I.y+1.5,z:I.z,yaw:I.yaw,r:2.5})};for(let[P,b]of[["loop",118],["loop",330],["loop",520],["loop",742],["higashi",150],["kita",200],["hama",100]]){let I=e.by(P),N=d(I,b,0),B=ee(N.x,0,N.z,N.yaw),F=B(0,0,-3.6),O=B(0,0,3.6),H=p(F[0],F[2])+.03,W=p(O[0],O[2])+.03,L=Math.max(H,W,N.y)+1.45,V=2.1;for(let[y,M]of[[-1,H],[1,W]]){let E=[[-V,M,y*3.6],[V,M,y*3.6],[V,L,0],[-V,L,0]].map(k=>B(...k)),R=[[-V,M-1,0],[V,M-1,0],[-V,M-1,y*3.6],[V,M-1,y*3.6]].map(k=>B(...k));o.fc=Et.lamp,o.quad(E[0],E[1],E[2],E[3]).quad(E[0],E[3],R[0],R[2]).quad(E[1],E[2],R[1],R[3]),o.fc=null,o.poly(E,Et.lamp,!0,0,1.6);let D=B(0,0,y*1.8);h.solid({x:D[0],z:D[2],hx:V,hz:1.8,yaw:N.yaw+(y>0?Math.PI:0),y0:M-1.5,y1:M,slope:L-M});for(let k=1;k<3;k++){let Y=K=>M+(L-M)*(1-K/3.6)+.05,q=k*1.2;o.poly([B(-1.1,Y(q+.7),y*(q+.7)),B(0,Y(q),y*q),B(1.1,Y(q+.7),y*(q+.7))],Et.lamp,!1,0,1.6)}}w(I,b-24),l.take({x:N.x,z:N.z,hx:2.5,hz:4,yaw:N.yaw})}for(let[P,b]of[["loop",215],["loop",640],["loop",900],["higashi",260],["kita",330],["yama",60]])w(e.by(P),b);let T=[[-14,14,1.35],[-46,128,1],[114,100,1],[-140,6,1],[100,-124,1],[34,52,.9],[166,-96,1],[-150,116,.9]].map(([P,b,I])=>{let N=p(P,b),B=15*I,F=ee(P,N-.3,b,0);ge(o,F,0,0,0,1.6*I,.8*I,B,8,Et.ink),ge(o,F,0,B,0,1*I,.1,1.5*I,8,Et.ink),o.poly([F(-.5,.3,1.6*I),F(-.5,2.4,1.5*I),F(.5,2.4,1.5*I),F(.5,.3,1.6*I)],Et.lamp),g({x:P,z:b,r:1.65*I},N-2,N+B+1),l.take({x:P,z:b,hx:2.5*I,hz:2.5*I});let O=new tn;for(let H=0;H<4;H++){let W=H*Math.PI/2,L=Math.cos(W),V=Math.sin(W),y=(M,E)=>[(M*L-E*V)*I,(M*V+E*L)*I,0];O.line(y(0,0),y(0,8),Et.lamp,0,1.4).poly([y(0,1.5),y(1.7,1.5),y(1.7,8),y(0,8)],Et.lamp);for(let M=1;M<6;M++)O.line(y(0,1.5+M*1.08),y(1.7,1.5+M*1.08),Et.lamp,0,.7)}return{frame:O,x:P,y:N+B-.4,z:b+1.6*I,yaw:0,v:.35+.05*I*(P%5)}});{let P=c("big"),b=ee(P.x,P.h,P.z,0);ge(o,b,0,-.5,0,2,1.1,9,9,Et.rock);for(let I=0;I<6;I++){let N=I/6*6.283;o.line(b(Math.cos(N)*1.8,.2,Math.sin(N)*1.8),b(Math.cos(N)*4,0,Math.sin(N)*4),Et.rock,0,1.5)}for(let[I,N,B,F]of[[7,4,9,4],[11,9,7.6,4.4],[15.4,7.6,3,4],[19.4,3,.1,1.6]])ge(o,b,0,I,0,N,B,F,12,Et.green,{nobase:I>7});g({x:P.x,z:P.z,r:1.9},P.h-1,P.h+9),l.take({x:P.x,z:P.z,hx:9,hz:9})}{let P=c("camp");for(let[b,I,N]of[[-6,4,2.2],[6,5,3.9],[0,-8,.1]]){let B=ee(P.x+b,P.h,P.z+I,N),F=[[-1.8,0,2],[1.8,0,2],[0,2.1,2],[-1.8,0,-2],[1.8,0,-2],[0,2.1,-2]].map(O=>B(...O));o.fc=Et.lamp,o.quad(F[0],F[2],F[5],F[3]).quad(F[1],F[4],F[5],F[2]).tri(F[3],F[5],F[4]).tri(F[0],F[1],F[2]),o.fc=null,o.poly([F[0],F[1],F[2]],Et.lamp,!0).poly([F[3],F[4],F[5]],Et.lamp,!0).line(F[0],F[3],Et.lamp).line(F[1],F[4],Et.lamp).line(F[2],F[5],Et.lamp,0,1.4).line(F[2],B(0,0,2),Et.lamp),g({x:P.x+b,z:P.z+I,hx:1.3,hz:2,yaw:N},P.h-1,P.h+1.8)}for(let b=0;b<8;b++){let I=b/8*6.283;Me(o,ee(P.x+Math.cos(I)*1.1,P.h,P.z+Math.sin(I)*1.1,I),0,-.1,0,.35,.35,.35,Et.rock)}g({x:P.x,z:P.z,r:1.2},P.h-1,P.h+.25);for(let b=0;b<5;b++){let I=b/5*6.283;o.line([P.x+Math.cos(I)*.7,P.h,P.z+Math.sin(I)*.7],[P.x,P.h+1.3,P.z],Et.lamp,0,1.6)}l.take({x:P.x,z:P.z,hx:12,hz:12})}{let P=c("farm"),b=ee(P.x,P.h,P.z,0),I=Ei(o,a,Si(b,-9,0,0,Math.PI/2),{w:9,d:7,fl:1,kind:0,g:0,rise:1.8},Object.assign({},Et,{ink:Et.red}),r);g({x:P.x-9,z:P.z,hx:4.5,hz:3.5,yaw:Math.PI/2},P.h-1,P.h+I+1);for(let N=0;N<9;N++){let B=-2+N*1.8;o.poly([b(B,.08,-10),b(B,.08,10)],Et.ink);for(let F=-9;F<=9;F+=2){let O=.5+r()*.3;a.line(b(B,0,F),b(B-.25,O,F+.1),Et.green).line(b(B,0,F),b(B+.25,O,F-.1),Et.green)}}l.take({x:P.x,z:P.z,hx:16,hz:13})}for(let[P,b,I,N]of[[20,214,1.4,1],[214,40,.2,1.1],[-60,-212,1.7,1.2]]){let B=Math.max(-.5,p(P,b)),F=ee(P,B-1,b,I),O=[];for(let H=0;H<=10;H++){let W=H/10*Math.PI,L=6*N,V=2.1*N*(1+.25*Math.sin(H*2.7));O.push([[Math.cos(W)*(L-V*.5),Math.sin(W)*(L-V*.5)*1.15,-1.3*N],[Math.cos(W)*(L+V*.5),Math.sin(W)*(L+V*.5)*1.15,-1.3*N],[Math.cos(W)*(L+V*.5),Math.sin(W)*(L+V*.5)*1.15,1.3*N],[Math.cos(W)*(L-V*.5),Math.sin(W)*(L-V*.5)*1.15,1.3*N]].map(y=>F(...y)))}o.fc=Et.rock;for(let H=0;H<10;H++)for(let W=0;W<4;W++){let L=(W+1)%4;o.quad(O[H][W],O[H][L],O[H+1][L],O[H+1][W]),o.line(O[H][W],O[H+1][W],Et.rock)}o.fc=null;for(let H of O)o.poly(H,Et.rock,!0);for(let H of[1,-1]){let W=F(H*6*N,0,0);g({x:W[0],z:W[2],hx:1.4*N,hz:1.3*N,yaw:I},B-4,B+5*N,1)}}for(let P=0;P<9;P++){let b=-40+P*9.5+r()*3,I=197+r()*5-Math.abs(P-4)*1.3,N=p(b,I);if(N<.4||e.near(b,I).d<3)continue;let B=ee(b,N,I,r()*6);ge(o,B,0,1.7,0,1.6,.05,.6,8,[Et.red,Et.blue,Et.lamp][P%3]),o.line(B(0,0,0),B(0,1.8,0),Et.ink,0,1.4),g({x:b,z:I,r:.08},N-1,N+1.7,1)}let _=[["blue",Et.blue],["big",Et.green],["red",Et.red]].map(([P,b],I)=>{let N=c(P),B=P==="big"?5:0,F=N.x,O=N.z+B,H=p(F,O),W=n.near(F,O),L=e.way([W.p[0],W.p[1]],[F,O]),V=[...L];for(let M=0;M<8;M++){let E=M/8*6.283,R=F+Math.cos(E)*6.4,D=O+Math.sin(E)*6.4;if(e.near(R,D).d<1.4||Math.hypot(R-N.x,D-N.z)<3||l.at(R,D,0)&&P!=="big")continue;let k=p(R,D),Y=2.4+M%2*.9;Me(o,ee(R,k-.5,D,-E),0,0,0,.8,Y,.6,Et.rock,I+1),g({x:R,z:D,hx:.4,hz:.3,yaw:-E},k-1,k+Y-.5,1)}P!=="big"&&l.take({x:F,z:O,hx:8,hz:8});for(let M=0;M<L.length-1;M++)M>L.length-4&&o.line([L[M][0],p(L[M][0],L[M][2])+.12,L[M][2]],[L[M+1][0],p(L[M+1][0],L[M+1][2])+.12,L[M+1][2]],b,0,2);let y=L[L.length-1];return o.line([y[0],p(y[0],y[2])+.12,y[2]],[F+(y[0]-F)*.4,p(F+(y[0]-F)*.4,O+(y[2]-O)*.4)+.12,O+(y[2]-O)*.4],b,0,2),{x:F,y:H,z:O,s:W.s,col:b,from:V}}),m=(P,b,I)=>{ge(o,P,0,0,0,.24,.14,b*.42,4,Et.rock,{nobase:1}),ge(o,P,0,b*.34,0,b*.16,b*.33,b*.2,7,I),ge(o,P,0,b*.54,0,b*.33,b*.27,b*.22,7,I,{nobase:1}),ge(o,P,0,b*.76,0,b*.27,.05,b*.2,7,I,{nobase:1})},C=(P,b,I,N)=>{let B=.5+r()*.4,F=r()*3;a.line([P,b,I],[P,b+B,I],Et.ink,0,.8);for(let O=0;O<3;O++){let H=Math.cos(F+O*1.05)*.2,W=Math.sin(F+O*1.05)*.2;a.line([P-H,b+B+.05,I-W],[P+H,b+B+.05,I+W],N,0,1.2)}};for(let P=0;P<1e3;P++){let b=r()*6.283,I=Math.sqrt(r())*208,N=Math.cos(b)*I,B=Math.sin(b)*I,F=e.near(N,B).d,O=p(N,B);if(F<3||O<1.2||l.at(N,B,2)||O0(N,B)<20&&N<-120)continue;let H=v(N,B),W=5+r()*5;if(H===Et.blue||!H&&r()<.7){for(let V=0;V<5;V++){let y=N+r()*6-3,M=B+r()*6-3;e.near(y,M).d>.6&&C(y,p(y,M),M,H||[Et.lamp,Et.red,Et.blue][r()*3|0])}if(r()<.93)continue}let L=ee(N,O-.15,B,r()*6);H===Et.red||H===Et.blue?m(L,W,H):cu(o,L,W*1.2,Et.green),g({x:N,z:B,r:.34},O-1,O+W,1),l.take({x:N,z:B,hx:.5,hz:.5})}for(let P of e.roads)for(let b=0;b<P.P.L*.9;b++){let I=d(P.P,r()*P.P.L,(P.w+.4+r()*5)*(r()<.5?1:-1));I.y<.8||e.near(I.x,I.z).d<.2||a.line([I.x,I.y,I.z],[I.x+r()*.3-.15,I.y+.25+r()*.35,I.z+r()*.3-.15],Et.ink,0,.8)}for(let P=0,b=0;P<300&&b<34;P++){let I=r()*6.283,N=60+r()*150,B=Math.cos(I)*N,F=Math.sin(I)*N,O=p(B,F),H=.7+r()*1.3;e.near(B,F).d<3+H||O<.8||l.at(B,F,H+1)||(ge(o,ee(B,O-.6,F,r()*6),0,0,0,H,H*.55,.6+H*.8,6,Et.rock),g({x:B,z:F,r:H*.85},O-1,O+H*.8),l.take({x:B,z:F,hx:H,hz:H}),b++)}for(let[P,b,I,N]of[[76,64,30,15],[-60,78,90,20],[-40,62,-70,12],[150,74,-100,18],[-176,70,-20,16]]){let B=[];for(let H=0;H<12;H++){let W=H/12*6.283,L=N*(.8+r()*.35);B.push([P+Math.cos(W)*L,b+r()*1.5,I+Math.sin(W)*L])}let F=[P+2,b-N*1.1,I],O=B.map(H=>[P+(H[0]-P)*.62,b-N*.42-r()*2,I+(H[2]-I)*.62]);o.fc=Et.rock,B.forEach((H,W)=>{let L=B[(W+1)%12],V=O[W],y=O[(W+1)%12];o.tri([P,b+1,I],H,L,5).quad(H,L,y,V,5).tri(V,y,F,5),o.line(H,L,Et.ink,5,1.3).line(V,y,Et.rock,5).line(H,V,Et.rock,5).line(V,F,Et.rock,5)}),o.fc=null;for(let H=0;H<4;H++)cu(o,ee(P+r()*N-N/2,b+.6,I+r()*N-N/2,0),6,Et.green)}for(let P=0;P<22;P++){let b=r()*6.283,I=150+r()*190,N=Math.cos(b)*I,B=Math.sin(b)*I,F=70+r()*50,O=16+r()*18,H=[Math.cos(b+1.57),Math.sin(b+1.57)],W=[];for(let L=0;L<=24;L++){let V=L/24*Math.PI,y=.32+.2*Math.abs(Math.sin(V*3.5+P));W.push([N+H[0]*Math.cos(V)*O,F+Math.sin(V)*O*y,B+H[1]*Math.cos(V)*O])}o.poly(W,Et.cloud,!0,5,1.3)}for(let P=0;P<26;P++){let b=e.roads[P%3===0?0:1+P%(e.roads.length-1)],I=d(b.P,20+r()*(b.P.L-40),(r()<.5?-1:1)*(.8+r()*1.4));l.at(I.x,I.z,1)||Math.abs(I.z+8)<48&&I.x<-170||h.ball(I.x,I.y,I.z,.45+r()*.25,{col:[Et.red,Et.green,Et.blue][P%3],bounce:.75,kick:1.3,drag:.35,mass:.6})}{let P=c("farm");for(let b=0;b<7;b++)h.box(P.x-3+b%4*.98,P.h+(b>>2)*.86,P.z+9,.46,.42,.46,0,{col:Et.road})}let U=d(n,s-1,0),z=n.at(2);return{mode:"bike",P:h,pal:Et,W:n,frame:o,fine:a,land:u,net:e,lights:_,props:h.props,rings:S,mills:T,start:{x:0,y:p(0,184),z:184,yaw:z.yaw},gate:{x:U.x,y:U.y,z:U.z,yaw:U.yaw,r:3.4},water:0,sound:"tria",center:[0,8,0],span:200,bound:P=>{let b=Math.hypot(P.x,P.z);b>du&&(P.x*=du/b,P.z*=du/b)},places:[["\u7802\u6D5C",0,196,0,184],["\u30AD\u30E3\u30F3\u30D7\u5834",-56,142,-62,150],["\u98A8\u8ECA\u306E\u4E18",-14,14,0,26],["\u3064\u308A\u6A4B",-186,-8,-186,24],["\u7D05\u8449\u306E\u4E18",-78,-62,-82,-56],["\u5927\u304D\u306A\u6728",36,-158,46,-150],["\u7551",72,84,72,98],["\u82B1\u306E\u5CAC",166,38,162,34]].map(([P,b,I,N,B])=>({name:P,x:b,z:I,at:[N,B],y:P==="\u3064\u308A\u6A4B"?Ne:void 0,r:P==="\u3064\u308A\u6A4B"?40:22,h:P==="\u5927\u304D\u306A\u6728"?24:P==="\u3064\u308A\u6A4B"?22:P==="\u98A8\u8ECA\u306E\u4E18"?30:10})),draw(P,b,I,N){for(let[B,F,O,H,W]of[[40,118,40,Et.red,0],[-120,-150,46,Et.blue,2],[120,-30,52,Et.lamp,4]]){let L=O+Math.sin(b*.25+W)*4,V=B+Math.sin(b*.07+W)*10,y=6,M=(E,R)=>[V+Math.cos(E)*Math.sin(R)*y,L-Math.cos(R)*y*1.15,F+Math.sin(E)*Math.sin(R)*y];for(let E=0;E<12;E++){let R=E/12*6.2832,D=[];for(let k=0;k<=8;k++)D.push(M(R,.42+k/8*2.72));P.poly(D,H,0,1.2),E%3===0&&P.line(D[0],[V+Math.cos(R)*.9,L-9.6,F+Math.sin(R)*.9],Et.ink,.9)}for(let E of[.42,1,1.57,2.2]){let R=Math.sin(E)*y;N.ring((D,k)=>[V+D,L-Math.cos(E)*y*1.15,F+k],R,16,H,1)}for(let E of[-9.6,-10.8])P.poly([[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([R,D])=>[V+R,L+E,F+D]),Et.road,1,1.2);for(let[E,R]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])P.line([V+E,L-9.6,F+R],[V+E,L-10.8,F+R],Et.road,1.2)}},route:(P,b)=>{let I=[],N=Math.sign(b-P)||1;for(let B=P+8*N;(b-B)*N>0;B+=8*N){let F=n.at(B);I.push([F[0],F[2],F[1]])}return I}}}var re=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#6fcdf0",dim:"#2a7099",road:"#8fe6ff",lamp:"#ffe08a",warm:"#ff9f6b",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#4a90be",coral:"#ff9db0",leaf:"#2fae98",sea:"#8fe6ff",hero:"#eafcff"}).map(([i,t])=>[i,lr(t)]));Object.assign(re,{fog:.0125,day:0});var pu=132,c_=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(i,t),s=Math.abs(i*.96-t*.28-74+Math.sin(t*.06)*7)-5;return-44+40*mn((e-100)/52)+Math.sin(i*.055)*Math.cos(t*.05)*3.4+Math.sin(i*.027+t*.036)*4+Math.sin(n*5)*2.5*mn((e-60)/50)-21*mn(1-s/15)*mn((112-e)/26)};function G0(){let i=cr(23),t=new tn,e=new tn,n=new tn,s=gr(),r=(x,S)=>{let w=x+66,T=S+6;return Math.hypot(Math.max(0,Math.abs(w)-30),Math.max(0,Math.abs(T)-34))},o=-43,a=pr(-172,-172,172,172,4,(x,S)=>{let w=c_(x,S),T=mn(r(x,S)/18);return o+(w-o)*T}),c=a.at,l=mr({g:-.25,drag:1.6,at:c}),u=(x,S,w,T)=>l.solid(Object.assign({yaw:0,y0:S,y1:w},x,T?{thin:1}:{}));xr(t,a,null,(x,S,w)=>w<-50?re.dim:r(x,S)<1?re.rock:re.ink),R0(t,a,2,(x,S,w,T)=>T%5===0?re.rock:re.dim,1.2);{for(let S=-15;S<15;S++)for(let w=-15;w<15;w++){let T=S*12,_=w*12,m=Math.sin(S*3.1+w*1.7)*4;Math.hypot(T,_)>176||t.line([T+m,0,_],[T+12,0,_+m],re.road,7,.9).line([T+m,0,_],[T,0,_+12],re.ink,7,.7)}for(let S=0;S<70;S++){let w=i()*6.283,T=i()*110,_=Math.cos(w)*T,m=Math.sin(w)*T,C=10+i()*16,U=4;for(let z=0;z<U;z++){let P=re.road.map((b,I)=>re.bg[I]+(b-re.bg[I])*(.42-z*.1));t.line([_+z*C*.05,-z*C/U,m],[_+(z+1)*C*.05,-(z+1)*C/U,m],P,0,.8)}}}let p=(x,S,w,T,_)=>{let m=c(x,S)-(_.sink||1),C=ji(x,m,S,w,T,_.b),U=Ei(t,e,C,Object.assign({g:1,kind:0,fl:2,pane:()=>i()<.55?"off":i()<.5?1:0},_),re,i),z=Math.sin(Math.abs(T))*U*.5;u({x:x-Math.cos(w)*Math.sin(T)*U*.4,z:S+Math.sin(w)*Math.sin(T)*U*.4,hx:_.w/2+z*.5,hz:_.d/2,yaw:w},m-2,m+U*Math.cos(T)*.98),s.take({x,z:S,hx:_.w/2+1,hz:_.d/2+1,yaw:w})},h=-66;for(let x of[1,-1]){let S=-40;for(;S<26;){let w=i()<.3,T=w?11:7+i()*2,_=w?9:7,m=h+x*(5+_/2+i());x>0&&S>-14&&S<2||p(m,S+T/2,-x*Math.PI/2,(i()-.5)*.24,{w:T,d:_,fl:w?4:2,kind:w?3:i()<.4?1:0,b:(i()-.5)*.12,sink:.6+i()*1.2}),S+=T+1.6+i()*2}}for(let x of[1,-1])for(let S=-40;S<30;S+=3)t.line([h+x*3,o+.08,S],[h+x*3,o+.08,S+3],re.road,0,1.2);for(let x=-40;x<30;x+=5)t.line([h,o+.08,x],[h,o+.08,x+2.4],re.road);for(let[x,S,w,T,_]of[[h-3.8,-30,0,.16,1],[h+3.8,-8,3.1,-.2,0],[h-3.8,12,.3,.26,1],[-30,-30,1.2,.3,0],[22,30,2,-.26,2],[-6,-20,4,.18,0]]){let m=c(x,S)-.4,C=ji(x,m,S,w,T);nc(t,e,C,re,_);let U=C(0,2.4,0);u({x:U[0],z:U[2],r:.3},m-1,m+5,1)}{let x=h+1,S=44,w=c(x,S)-.3,T=ji(x,w,S,1.2,.1,.12),_=ji(x+16.5,c(x+15,S-7)-.2,S-8.5,1,-.06,.05);for(let[m,C,U,z]of[[T,x,S,1.2],[_,x+16.5,S-8.5,1]])Me(t,m,0,.6,0,16.8,2.5,2.7,re.ink),sc((P,b,I,N,B)=>t.line(P,b,I,B,N),m,re.ink,re.lamp,1),u({x:C,z:U,hx:8.4,hz:1.5,yaw:z},w-2,w+3.6),s.take({x:C,z:U,hx:9,hz:2.5,yaw:z})}for(let x=0;x<4;x++){let S=-34+x*7,w=-58-x*3,T=c(S,w)-.5,_=ji(S,T,w,1.95,x%2?.09:-.07,0);ec(t,_,1.9,re.warm,1);for(let m of[-3.2,3.2]){let C=_(m,2,0);u({x:C[0],z:C[2],r:.36},T-1,T+6,1)}}{let w=c(6,-84)-1,T=ji(6,w,-84,.5,.22,.1);ge(t,T,0,0,0,1.9,.95,17,9,re.ink),ge(t,T,0,17,0,1.2,.1,1.8,9,re.ink);for(let _=0;_<4;_++){let m=_*Math.PI/2+.3,C=Math.cos(m),U=Math.sin(m),z=(P,b)=>T(P*C-b*U,16.6+P*U+b*C,1.9);t.line(z(0,0),z(0,9),re.lamp,2,1.4).poly([z(0,1.6),z(1.9,1.6),z(1.9,9),z(0,9)],re.lamp,!1,2);for(let P=1;P<6;P++)t.line(z(0,1.6+P*1.2),z(1.9,1.6+P*1.2),re.lamp,2,.7)}for(let _=0;_<4;_++){let m=T(0,2+_*4.2,0);u({x:m[0],z:m[2],r:1.8-_*.2},m[1]-2.4,m[1]+2.4)}s.take({x:6,z:-84,hx:5,hz:5})}{let w=c(40,78)-.8,T=ji(40,w,78,2.2,.32,.05);ic(t,T,4.2,re),u({x:40-Math.cos(2.2)*1.2,z:78+Math.sin(2.2)*1.2,hx:3.8,hz:12.5,yaw:2.2},w-2,w+5.2),s.take({x:40,z:78,hx:6,hz:14,yaw:2.2})}let d=[{x:-27,y:o+6,z:8},{x:46,y:c(46,-34)+3,z:-34},{x:-12,y:-15,z:82}];{let x=d[0];for(let S=0;S<4;S++){let w=5+S*.3,T=x.x+4+S*5;for(let _ of[0,.8])Ti(t,(m,C)=>[T+_,x.y+C,x.z+m],w,14,re.ink,S<2?1:0,1.3);for(let[_,m]of[[w,re.ink],[w+.9,re.dim]])for(let C=0;C<14;C++){let U=C/14*6.283,z=Math.cos(U)*_,P=Math.sin(U)*_;t.line([T,x.y+P,x.z+z],[T+.8,x.y+P,x.z+z],m)}Ti(t,(_,m)=>[T+.4,x.y+m,x.z+_],w+.9,14,re.dim),t.fc=re.rock;for(let _=0;_<14;_++){let m=(z,P)=>[T+.4,x.y+Math.sin(z)*P,x.z+Math.cos(z)*P],C=_/14*6.283,U=(_+1)/14*6.283;t.quad(m(C,w),m(U,w),m(U,w+.9),m(C,w+.9))}t.fc=null;for(let _ of[1,-1])u({x:T+.4,z:x.z+_*(w+.45),hx:.45,hz:.5},x.y-3.2,x.y+3.2,1);u({x:T+.4,z:x.z,hx:.45,hz:3.6},x.y+w,x.y+w+.9,1),s.take({x:T,z:x.z,hx:2,hz:7})}}for(let x=0;x<90;x++){let S=i()*6.283,w=16+i()*118,T=Math.cos(S)*w,_=Math.sin(S)*w,m=2+i()*8,C=1.4+i()*3.4;if(r(T,_)<3||s.at(T,_,C+1.5)||d.some(P=>Math.hypot(P.x-T,P.z-_)<8+C))continue;let U=c(T,_)-1.5,z=ee(T,U,_,i()*6);ge(t,z,0,0,0,C,C*.62,m,6,re.rock,{nobase:1}),ge(t,z,0,m,0,C*.62,.1,m*.25,6,re.rock,{nobase:1}),u({x:T,z:_,r:C*.86},U-6,U+m*1.08),s.take({x:T,z:_,hx:C,hz:C})}let g=(x,S,w,T)=>{let _=c(x,S),m=(C,U,z,P,b)=>{let I=[C[0]+Math.cos(U)*Math.cos(z)*P,C[1]+Math.sin(z)*P,C[2]+Math.sin(U)*Math.cos(z)*P];if((b>1?t:e).line(C,I,T,0,.8+b*.35),b)for(let N of[-.6,.55])m(I,U+N*(1+i()),z+(i()-.4)*.5,P*.72,b-1)};for(let C=0;C<3;C++)m([x,_,S],i()*6.283,1+i()*.4,w,3)},A=(x,S,w,T)=>{let _=c(x,S),m=i()*3.14,C=(U,z)=>[x+Math.cos(m)*U*w,_+z*w,S+Math.sin(m)*U*w];for(let U=0;U<=8;U++){let z=Math.PI*(.12+.76*U/8);t.line(C(0,0),C(Math.cos(z),.25+Math.sin(z)),T,0,.9)}for(let U of[.5,.75,1])t.poly(Array.from({length:9},(z,P)=>{let b=Math.PI*(.12+.76*P/8);return C(Math.cos(b)*U,(.25+Math.sin(b))*U)}),T,!1,0,U===1?1.2:.7)};for(let x=0;x<90;x++){let S=i()*6.283,w=i()*26,T=4+Math.cos(S)*w*1.3,_=34+Math.sin(S)*w;if(s.at(T,_,1))continue;let m=[re.coral,re.warm,re.jelly][i()*3|0];i()<.6?g(T,_,.8+i()*.9,m):A(T,_,1+i()*1.6,m)}let v=(x,S,w)=>{let T=c(x,S),_=[x,T,S],m=Math.ceil(w/1.7);for(let C=1;C<=m;C++){let U=[x+Math.sin(C*.9+x)*.25,T+C*w/m,S+Math.cos(C*.7+S)*.25];if(n.line(_,U,re.weed,6,1.1),C<m){let z=C%2?1:-1,P=[U[0]+.75*z,U[1]+.65,U[2]+.3*z];n.line(U,P,re.weed,6,1).line(P,[U[0]+.1,U[1]+.9,U[2]],re.weed,6,.8)}_=U}};for(let x=0;x<330;x++){let S=x<220,w=i()*6.283,T=S?5+Math.sqrt(i())*34:10+i()*105,_=(S?d[1].x:0)+Math.cos(w)*T,m=(S?d[1].z:0)+Math.sin(w)*T;Math.hypot(_,m)>124||r(_,m)<1||s.at(_,m,.6)||v(_,m,S?9+i()*13:4+i()*9)}for(let x=0;x<40;x++){let S=i()*6.283,w=8+i()*90,T=Math.cos(S)*w,_=Math.sin(S)*w,m=Math.max(c(T,_)+4,-36+i()*30),C=.25+i()*.3;s.at(T,_,1.5)||r(T,_)<1||l.box(T,m,_,C,C*1.2,C,i()*3,{col:x%3?re.lamp:re.ink,g:0,never:1,drag:.4,kick:.6,mass:4})}let f=d.map((x,S)=>Object.assign({col:[re.road,re.weed,re.jelly][S],float:1,from:S?[[x.x*.55,Math.max(x.y+10,-26),x.z*.55]]:[[2,-28,4],[-6,x.y,8]],back:S===0?[[-6,x.y,8],[2,-28,4]]:[[x.x*.7,x.y+12,x.z*.7]]},x));return{mode:"swim",P:l,pal:re,frame:t,fine:e,weed:n,land:a,lights:f,props:l.props,jelly:Array.from({length:30},(x,S)=>{let w=S<20,T=i()*6.283,_=w?4+i()*17:24+i()*70,m=(w?d[2].x:0)+Math.cos(T)*_,C=(w?d[2].z:0)+Math.sin(T)*_;return{x:m,y:Math.max(c(m,C)+5,(w?d[2].y:-20)-7+i()*14),z:C,r:.7+i()*1.4,p:i()*6}}),whale:{r:66,y:-17},fish:Array.from({length:8},(x,S)=>({n:22,r:13+S*9,y:-12-S*2.4,a:S*1.4,v:(S%2?-1:1)*(.1+.016*(8-S))})),start:{x:0,y:-7,z:-44,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,center:[0,-34,0],span:120,places:[["\u6C88\u3093\u3060\u753A",-66,-6,-66,-44,-38,0],["\u77F3\u306E\u8F2A",-18,8,2,8,-36,-1.57],["\u6D77\u8349\u306E\u68EE",46,-34,24,-30,-34,1.6],["\u304F\u3089\u3052\u306E\u5E83\u9593",-12,82,-10,56,-15,0],["\u6DF1\u3044\u8C37",76,8,70,-4,-50,0],["\u30B5\u30F3\u30B4\u306E\u5EAD",4,34,2,14,-36,0],["\u6C88\u3093\u3060\u8239",40,78,26,66,-34,.8],["\u6C88\u3093\u3060\u98A8\u8ECA",6,-84,0,-66,-32,3.1]].map(([x,S,w,T,_,m,C])=>({name:x,x:S,z:w,at:[T,_],y:Math.max(m,c(T,_)+1.5),yaw:C,r:x==="\u6C88\u3093\u3060\u753A"?34:24,h:8})),bound:x=>{let S=Math.hypot(x.x,x.z);S>pu&&(x.x*=pu/S,x.z*=pu/S),x.y=Math.min(-.9,Math.max(c(x.x,x.z)+.9,x.y))}}}var V0=["real","tria","athlon","home"],X0={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},h_=()=>({i:0,lit:[],times:{},t:0,done:!1}),W0=i=>V0[i.i],oc=i=>Math.min(1,X0[W0(i)].lights),ac=i=>i.lit.length>=oc(i);function Y0(i,t){return i.done||i.lit.includes(t)||t<0||t>=X0[W0(i)].lights?!1:(i.lit.push(t),!0)}var q0=i=>Object.assign(h_(),{i:Math.max(0,V0.indexOf(i))});var lc=(i,t,e)=>Math.max(t,Math.min(e,i));var Q0=.008333333333333333,j0={x:0,y:0,z:0,w:1},yr=(i,t)=>i<<16|t,J0=yr(1,15),K0=yr(2,15),u_=yr(4,1),f_=yr(8,2),d_=yr(4,3),Z0={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function $0(i,t,e,n,s){let r={...Z0[e]},o=new i.World({x:0,y:-t.g,z:0}),a=i.CoefficientCombineRule.Min,c=new Map,l=e==="swim";o.timestep=Q0;let u=(L,V,y)=>L.setFriction(V).setRestitution(y).setFrictionCombineRule(a).setRestitutionCombineRule(a),p=L=>o.createCollider(u(L,1,1).setCollisionGroups(J0)),h=L=>({x:0,y:Math.sin(L/2),z:0,w:Math.cos(L/2)}),d=t.at.field;if(d){let L=new Float32Array(d.nx*d.nz);for(let M=0;M<d.nz;M++)for(let E=0;E<d.nx;E++)L[E*d.nz+M]=d.h[M*d.nx+E];let V=(d.nx-1)*d.step,y=(d.nz-1)*d.step;p(i.ColliderDesc.heightfield(d.nz-1,d.nx-1,L,{x:V,y:1,z:y}).setTranslation(d.x0+V/2,0,d.z0+y/2))}for(let L of t.solids){let V=(L.y1-L.y0)/2;if(!(V<=0))if(L.r)p(i.ColliderDesc.cylinder(V,L.r).setTranslation(L.x,L.y0+V,L.z));else if(L.slope){let y=[];for(let E of[-L.hx,L.hx])for(let R of[-L.hz,L.hz])y.push(E,L.y0,R,E,L.y1+(R>0?L.slope:0),R);let M=i.ColliderDesc.convexHull(new Float32Array(y));M&&p(M.setTranslation(L.x,0,L.z).setRotation(h(L.yaw||0)))}else p(i.ColliderDesc.cuboid(L.hx,V,L.hz).setTranslation(L.x,L.y0+V,L.z).setRotation(h(L.yaw||0)))}l&&s!==null&&p(i.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let g=t.g>0?t.g:1;for(let L of t.props){L.c=L.home.c.slice(),L.rot=L.home.rot.slice();let[V,y,M]=L.c,E=L.rot,R=i.RigidBodyDesc.dynamic().setTranslation(V,y,M).setRotation({x:E[0],y:E[1],z:E[2],w:E[3]}).setLinearDamping((t.drag||0)+(L.drag||0)).setAngularDamping((t.drag||0)+(L.drag||0)+.15).setCcdEnabled(!!L.r).setGravityScale(L.g==null||!t.g?1:L.g/t.g),D=L.body=o.createRigidBody(R),k=Y=>o.createCollider(u(Y,L.fric,L.bounce).setCollisionGroups(K0),D);if(L.r){let Y=.6666666666666666*L.mass*L.r*L.r;k(i.ColliderDesc.ball(L.r).setMassProperties(L.mass,{x:0,y:0,z:0},{x:Y,y:Y,z:Y},j0))}else L.cone?(k(i.ColliderDesc.cuboid(L.hx,.02,L.hz).setTranslation(0,.02-L.hy,0).setMass(L.mass*.65)),k(i.ColliderDesc.cone(L.hy-.02,L.hx*.72).setTranslation(0,.02,0).setMass(L.mass*.35))):k(i.ColliderDesc.cuboid(L.hx,L.hy,L.hz).setMass(L.mass));c.set(D.handle,L),L.vol=L.r?4.19*L.r**3:L.cone?L.hx*L.hz*L.hy*2:L.hx*L.hy*L.hz*8,L.half=L.r||L.hy,L.was={x:0,y:0,z:0},D.sleep()}let A=L=>{let V=o.createRigidBody(i.RigidBodyDesc.kinematicPositionBased().setTranslation(L.x,L.y+L.hy,L.z).setRotation(h(L.yaw||0)));return o.createCollider(u(i.ColliderDesc.cuboid(L.hx,L.hy,L.hz),1,.2).setCollisionGroups(J0),V),V},v=t.movers.map(L=>{let V=L(0);return[L,V&&A(V)]}),f=l?0:(r.tall-r.low-2*r.r)/2,x=l?0:r.low+r.r+f,S=o.createRigidBody(i.RigidBodyDesc.dynamic().setTranslation(n.x,n.y+x,n.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),w=o.createCollider(u(l?i.ColliderDesc.ball(r.r):i.ColliderDesc.capsule(f,r.r),0,0).setMass(r.mass).setCollisionGroups(l?d_:u_),S),T=l?w:o.createCollider(u(i.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-x,0).setCollisionGroups(f_),S),_=l?null:new i.Ball(r.foot),m=new i.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),C={x:0,y:-1,z:0},U={R:i,W:o,me:S,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0},z=L=>{let V=L.parent()&&c.get(L.parent().handle);return!V||!N.has(V)};function P(L,V){let y=o.castShape(L,j0,C,_,0,x-r.foot+V,!0,void 0,void 0,void 0,S,z);if(!y)return null;let M=L.y-y.time_of_impact-r.foot,E=y.normal1;m.origin=L;let R=o.castRayAndGetNormal(m,x+V+.3,!0,void 0,void 0,void 0,S,z);if(R){let k=L.y-R.timeOfImpact;Math.abs(k-M)<.14&&(M=k,E=R.normal)}let D=(R&&Math.abs(L.y-R.timeOfImpact-M)<1e-6?R:y).collider.parent();return{y:M,n:E,b:D&&c.get(D.handle)||null,o:D}}let b=()=>{let L=!1;return o.contactPairsWith(w,()=>{L=!0}),L};function I(L,V){let y=null;return o.contactPairsWith(T,M=>{let E=M.parent(),R=E&&c.get(E.handle);if(!R||y)return;let D=!1;if(o.contactPair(T,M,q=>{q.numContacts()>0&&(D=!0)}),!D)return;let k=S.translation(),Y=E.translation();(Y.x-k.x)*L+(Y.z-k.z)*V>0&&(y=R)}),y}let N=new Set,B=(L,V)=>{for(let y=0;y<L.body.numColliders();y++)L.body.collider(y).setCollisionGroups(V)};function F(L,V,y,M,E){if(L.mass>6||L.half>.45)return;let R=(V.x*y.x+V.z*y.z)/M;U.time-L.seen<.05||(L.v0=R,L.jam=0),L.seen=U.time,!((L.jam+=E)<.1)&&(R<M*.8&&R-L.v0<.1&&(L.over=.7,N.add(L),B(L,yr(2,7))),L.v0=R,L.jam=0)}let O=L=>{let V=L.parent()&&c.get(L.parent().handle);return!!V&&V.half>.38};U.sight=(L,V)=>{let y={x:V[0]-L[0],y:V[1]-L[1],z:V[2]-L[2]},M=o.castRay(new i.Ray({x:L[0],y:L[1],z:L[2]},y),1,!0,void 0,void 0,void 0,S,O);return M?Math.max(.12,M.timeOfImpact-.08):1};function H(L,V){let y=L.body,M=y.translation(),[E,R,D]=t.basis({rot:Object.values(y.rotation())}),k=(L.r||L.hx)/2,Y=(L.r||L.hy)/2,q=(L.r||L.hz)/2,K=Math.abs(E[1])*k+Math.abs(R[1])*Y+Math.abs(D[1])*q;for(let $=0;$<8;$++){let j=$&1?k:-k,nt=$&2?Y:-Y,J=$&4?q:-q,tt={x:M.x+E[0]*j+R[0]*nt+D[0]*J,y:M.y+E[1]*j+R[1]*nt+D[1]*J,z:M.z+E[2]*j+R[2]*nt+D[2]*J},st=lc((s-tt.y+K)/(2*K),0,1);if(!st)continue;let ht=y.velocityAtPoint(tt),ot=L.mass/8,xt=st*L.vol/8*1e3*t.g,pt=Math.min(.12,9*V*Math.sqrt(st));y.applyImpulseAtPoint({x:-ht.x*ot*pt*.2,y:Math.min(xt,ot*t.g*8)*V-ht.y*ot*pt,z:-ht.z*ot*pt*.2},tt,!0)}}U.go=(L,V,y)=>{let M=Math.max(1,Math.round(y/Q0)),E=y/M,R={land:0,hit:0};o.timestep=E,U.push=0;for(let D=0;D<M;D++){let k=S.translation(),Y=S.linvel(),q=Y.x,K=Y.y,$=Y.z,j=Math.hypot(V.x,V.z),nt=j>.1?I(V.x/j,V.z/j):null;U.touch=nt,nt&&!l&&F(nt,Y,V,j,E);for(let tt of N)(tt.over-=E)<=0&&(N.delete(tt),B(tt,K0));let J=r.push/r.mass*E;if(l){V.kick&&!D&&(q+=V.kick[0],K+=V.kick[1],$+=V.kick[2]);let tt=1-Math.exp(-E*V.soft),st=(V.x-q)*tt,ht=(V.y-K)*tt,ot=(V.z-$)*tt;if(nt){let xt=Math.hypot(st,ht,ot),pt=xt>J?J/xt:1;st*=pt,ht*=pt,ot*=pt,U.push=Math.min(xt,J)/E*r.mass}q+=st,K+=ht,$+=ot}else{U.off-=E,V.up&&!D&&(U.on&&U.on.body.applyImpulseAtPoint({x:0,y:-r.mass*V.up,z:0},{x:k.x,y:k.y-x,z:k.z},!0),K=V.up+Math.max(0,K*.6),U.ground=!1,U.on=null,U.off=.12);let tt=k.y-x,st=P(k,U.ground?r.stick:.03);U.off>0&&st&&st.y<tt+.08&&(st=null);let ht=0,ot=0;if(st&&(U.ground||K<=.5+Math.max(0,-(st.n.x*q+st.n.z*$)/st.n.y))&&st.n.y>.35){U.ground||(R.land=Math.max(R.land,-K),st.b&&st.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,K),z:0},{x:k.x,y:st.y,z:k.z},!0),U.ground=!0,K=0),U.n=st.n,U.on=st.b;let Z=0;if(st.o&&!st.o.isFixed()){let Jt=st.o.velocityAtPoint({x:k.x,y:st.y,z:k.z});ht=Jt.x,Z=Jt.y,ot=Jt.z}let Dt=lc(-(st.n.x*(q-ht)+st.n.z*($-ot))/st.n.y,-12,12),Wt=lc((st.y-tt)*900+(Dt+Z-K)*60,e==="bike"?-t.g:-90,160);K+=Wt*E,st.b&&st.o.applyImpulseAtPoint({x:0,y:-r.mass*lc(Wt+t.g,0,30)*E,z:0},{x:k.x,y:st.y,z:k.z},!0)}else U.ground=!1,U.on=null,U.n={x:0,y:1,z:0},K-=t.g*E,V.cut&&K>1.6&&(K-=14*E);let xt=V.x+ht-q,pt=V.z+ot-$,yt=Math.hypot(xt,pt),Pt=nt?Math.min(J,V.acc*E):(U.ground?V.acc:V.air)*E,Ot=yt>Pt?Pt/yt:1;nt&&(U.push=Math.min(yt,Pt)/E*r.mass),q+=xt*Ot,$+=pt*Ot}S.setLinvel({x:q,y:K,z:$},!0),U.on&&U.on.body&&U.on.body.wakeUp();for(let tt of v){let st=tt[0](U.time+E),ht=tt[1];if(!st||!ht){ht&&o.removeRigidBody(ht),tt[1]=st?A(st):null;continue}ht.setNextKinematicTranslation({x:st.x,y:st.y+st.hy,z:st.z}),ht.setNextKinematicRotation(h(st.yaw||0))}for(let tt of t.props){let st=tt.body;st.isSleeping()||(!l&&s!=null&&st.translation().y-tt.R<s&&H(tt,E),tt.was=st.linvel())}if(o.step(),U.time+=E,nt&&!l&&nt.mass<=6){let tt=S.linvel(),st=V.x/j,ht=V.z/j,ot=q*st+$*ht,xt=ot*r.mass/(r.mass+nt.mass)-J,pt=tt.x*st+tt.z*ht;ot>0&&pt<xt&&!b()&&S.setLinvel({x:tt.x+st*(xt-pt),y:Math.min(tt.y,Math.max(K,0)),z:tt.z+ht*(xt-pt)},!0)}for(let tt of t.props){let st=tt.body;if(st.isSleeping())continue;let ht=st.translation(),ot=st.rotation(),xt=st.linvel();tt.c[0]=ht.x,tt.c[1]=ht.y,tt.c[2]=ht.z,tt.rot=[ot.x,ot.y,ot.z,ot.w];let pt=Math.hypot(xt.x-tt.was.x,xt.y-tt.was.y+t.g*E,xt.z-tt.was.z);pt>.5&&Math.hypot(ht.x-L.x,ht.z-L.z)<14&&(R.hit=Math.max(R.hit,pt)),(ht.y<-90||!Number.isFinite(ht.y))&&U.back(tt)}}return W(L),R};let W=L=>{let V=S.translation(),y=S.linvel();L.x=V.x,L.y=V.y-x,L.z=V.z,L.vx=y.x,L.vy=y.y,L.vz=y.z,L.air=!l&&!U.ground};return U.move=(L,V)=>{S.setTranslation({x:L.x,y:L.y+x,z:L.z},!0),V&&(S.setLinvel({x:0,y:0,z:0},!0),U.ground=!1,U.off=0,U.on=null)},U.back=L=>{let{c:V,rot:y}=L.home;L.c=V.slice(),L.rot=y.slice(),L.body.setTranslation({x:V[0],y:V[1],z:V[2]},!0),L.body.setRotation({x:y[0],y:y[1],z:y[2],w:y[3]},!0),L.body.setLinvel({x:0,y:0,z:0},!0),L.body.setAngvel({x:0,y:0,z:0},!0)},U.body=L=>{r.mass=L.mass+(e==="bike"?10:0),r.push=Z0[e].push*L.mass*L.power/55,w.setMass(r.mass)},U.free=()=>{for(let L of t.props)L.body=null;o.free()},U}var Ci=(i,t,e)=>Math.max(t,Math.min(e,i)),vo=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},p_={real:()=>fu(!1),tria:H0,athlon:G0,home:()=>fu(!0)},m_={run:1.9,bike:3.4,swim:3};function tp(i,t){let e=p_[i](),n=e.start,s={mode:e.mode,x:n.x,y:n.y,z:n.z,yaw:n.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[n.x,n.y,n.z],safeT:0};return{k:i,w:e,ev:[],t:0,over:!1,b:s,man:{acc:1,top:1,jump:1},space:$0(t,e.P,e.mode,n,e.water)}}function mu(i,t){i.space.body(t);let e=Ci(t.power,.7,1.4);i.man={acc:e,top:e**.3,jump:e**.2}}var Nn=(i,t,e)=>i.ev.push({type:t,v:e});function gu(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function xu(i,t){let e=i.b,n=i.w,s=e.x,r=e.y,o=e.z;if(n.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3||e.y<-60)){Nn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,i.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==o)&&i.space.move(e)}var vu=(i,t)=>{t.land>.8&&Nn(i,"land",t.land),t.hit>0&&Nn(i,"bump",t.hit)};function g_(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));gu(n,t,e),n.warm=Ci(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let o=(5.4+1.3*n.warm)*i.man.top;n.coy=n.air?n.coy-e:.12;let a=0;n.buf>0&&n.coy>0&&(a=4.8*i.man.jump,n.buf=n.coy=0,Nn(i,"jump")),vu(i,i.space.go(n,{x:t.x*o,z:t.z*o,acc:22*i.man.acc,air:7,up:a,cut:!t.hold},e));let c=Math.hypot(n.vx,n.vz),l=n.yaw;n.acc+=((c-n.v)/e-n.acc)*Math.min(1,e*8),n.v=c;let u=r>.1&&c<1?Math.atan2(t.x,t.z):c>.3?Math.atan2(n.vx,n.vz):n.yaw;n.yaw+=vo(n.yaw,u)*Math.min(1,e*12),n.bank+=(Ci(vo(l,n.yaw)/e*c*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let p=Math.sin(n.yaw),h=Math.cos(n.yaw);n.slope+=((s.at(n.x+p,n.z+h)-s.at(n.x-p,n.z-h))/2-n.slope)*Math.min(1,e*6),xu(i,e)}function x_(i,t,e){let n=i.b,s=i.w,r=s.P,o=Math.min(1,Math.hypot(t.x,t.z));gu(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let a=0,c=0;if(o>.1){a=vo(n.yaw,Math.atan2(t.x,t.z));let x=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),S=Ci(a*5,-x,x)*e;n.yaw+=S,c=S/e*n.v*.055}n.bank+=(Ci(c,-.55,.55)-n.bank)*Math.min(1,e*7);let l=(n.boost>0?15:10.5)*i.man.top,u=o*l*(Math.abs(a)>1.2?.35:1);n.coast=o<.1,n.air||(n.v+=Ci(u-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5*i.man.acc)*e)-n.slope*r.g*.32*e,n.v=Ci(n.v,0,18));let p=0;n.buf>0&&!n.air&&(p=3.6*i.man.jump,n.buf=0,Nn(i,"jump"));let h=Math.sin(n.yaw),d=Math.cos(n.yaw),g=n.v;vu(i,i.space.go(n,{x:h*n.v,z:d*n.v,acc:45,air:3,up:p},e));let A=n.vx*h+n.vz*d;A<n.v*.6&&(g>5&&Nn(i,"bump",g),n.v=Math.max(o>.1?1.2:0,A));let v=(r.floor(n.x+h*.6,n.z+d*.6,n.y)-r.floor(n.x-h*.6,n.z-d*.6,n.y))/1.2;n.slope+=((n.air?0:Ci(v,-1,1))-n.slope)*Math.min(1,e*9);let f=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(f-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(x=>{n.boost<1&&Math.hypot(x.x-n.x,x.z-n.z)<x.r+.6&&Math.abs(n.y+.8-x.y)<x.r&&(n.boost=1.6,x.hit=i.t,Nn(i,"ring",x))}),xu(i,e)}function v_(i,t,e){let n=i.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));gu(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let r=null;if(n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let c=Math.cos(n.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(n.yaw)*c,Math.sin(n.pitch),Math.cos(n.yaw)*c]).map(u=>u*4.2),Nn(i,"swish")}let o=3.7*i.man.top;vu(i,i.space.go(n,{x:t.x*o,y:(t.y||0)*o+(s>.1?0:.12),z:t.z*o,soft:s>.1?1.9:.9,kick:r},e)),xu(i,e);let a=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(a,n.vy),a>.25){let c=n.yaw;n.yaw+=vo(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=(Ci(vo(c,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,a)):0)-n.pitch)*Math.min(1,e*4)}var y_={run:g_,bike:x_,swim:v_};function yu(i,t,e,n){let s=i.b,r=i.w;if(i.t+=n,y_[s.mode](i,e,n),s.joy=Math.max(0,s.joy-n),i.over)return;r.lights.forEach((c,l)=>{if(t.lit.includes(l)||c.awake===!1)return;(c.float?Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z):Math.abs(c.y-s.y)<2.5?Math.hypot(c.x-s.x,c.z-s.z):99)<m_[s.mode]&&Y0(t,l)&&(s.joy=2.5,Nn(i,"light",l),t.lit.length===oc(t)&&Nn(i,"open"))});let o=r.gate,a=Math.hypot(o.x-s.x,o.up?o.y-s.y:0,o.z-s.z);a<o.r*.9&&Math.abs(o.y-s.y)<4?ac(t)?(i.over=!0,Nn(i,"gate")):i.near||(i.near=!0,Nn(i,"shut",oc(t)-t.lit.length)):a>o.r+3&&(i.near=!1)}function ep(i,t){let e=null,n=1e9;return i.w.lights.forEach((s,r)=>{if(t.lit.includes(r))return;let o=Math.hypot(s.x-i.b.x,s.z-i.b.z);o<n&&(n=o,e={x:s.x,y:s.y+(s.float?0:1.2),z:s.z,n:r})}),e||_u(i)}function _u(i){let t=i.w.gate;return{x:t.x,y:t.y+(t.up?0:1.6),z:t.z,n:-1}}var Ki=["real","tria","athlon","home"];var Mu=i=>({v:1,who:i,night:1,t:0,limit:!0,at:"real",open:["real"],lit:{real:[],tria:[],athlon:[]},met:!1,end:!1}),Au=i=>Ki[Ki.indexOf(i)+1]||null,Zi=i=>Ki.reduce((t,e)=>t+(i.lit[e]||[]).length,0);function wu(i){let t=null;for(let e of Ki){let n=Au(e);if(!i.open.includes(e)||!n)break;i.lit[e].length>=1&&!i.open.includes(n)&&(i.open.push(n),t=n)}return t}function np(i,t){return i.end||!i.open.includes(t)?!1:(i.at=t,!0)}function ip(i,t){return i.end||i.at==="home"?!1:(i.t+=t,i.limit&&i.t>=900)}function cc(i){i.night++,i.t=0,i.at="real",i.end=!1}function sp(i){i.end=!0,i.met=!0}var rp=i=>i.at==="home"?1:i.limit?Math.min(1,i.t/900):0;function op(i,t){let e=Mu(t);if(!i||i.v!==1)return e;let n=s=>Array.isArray(s)?[...new Set(s.filter(r=>Number.isInteger(r)&&r>=0&&r<3))]:[];for(let s in e.lit)e.lit[s]=n(i.lit&&i.lit[s]);wu(e);for(let s in e.lit)e.open.includes(s)||(e.lit[s]=[]);return i.night>0&&(e.night=Math.floor(i.night)),i.t>0&&i.t<900&&(e.t=i.t),e.limit=i.limit!==!1,e.open.includes(i.at)&&(e.at=i.at),e.met=!!i.met,e.end=!!i.end&&e.open.includes("home"),e}var ap={partner:"ren",start:[{who:"ren",text:"\u5F15\u3063\u8D8A\u305D\u3046\u304B\u306A\u3068\u601D\u3063\u3066\u3066\u3002\u4ED5\u4E8B\u5834\u306E\u8FD1\u304F\u306B"},{who:"nagi",text:"\u3044\u3044\u3068\u601D\u3046"},{who:"ren",text:"\u2026\u2026\u3060\u3088\u306D\u3002\u901A\u3046\u306E\u3001\u9060\u3044\u3082\u3093\u306D"},{who:"ren",text:"\u3058\u3083\u3001\u5E30\u308B\u306D\u3002\u3042\u3057\u305F\u3082\u59CB\u767A\u3060\u304B\u3089"},{who:"nagi",text:"\u3046\u3093\u3002\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u2026\u2026\u7720\u308C\u306A\u3044\u306A\u3002\u3061\u3087\u3063\u3068\u8D70\u3063\u3066\u3053\u3088\u3046"}],hint:"\u901A\u308A\u3059\u304E\u305F\u3089\u3001\u3046\u3057\u308D\u3092\u898B\u3066\u307F\u3088\u3046",real:{wake:["\u30EC\u30F3\u3068\u8A71\u3057\u305F\u306E\u3001\u3053\u306E\u30D9\u30F3\u30C1\u3060","\u72AC\u306E\u8A71\u3092\u805E\u3044\u305F\u306E\u3001\u3053\u3053\u3060\u3063\u305F\u306A","\u3053\u306E\u6821\u5EAD\u3001\u30EC\u30F3\u3068\u8D70\u3063\u305F\u3063\u3051"],lit:["\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3057\u304B\u3001\u8A00\u3063\u3066\u306A\u3044","\u30EC\u30F3\u3001\u7B11\u3063\u3066\u307B\u3057\u304B\u3063\u305F\u306E\u304B\u306A","\u304A\u305D\u3044\u79C1\u306B\u3001\u5408\u308F\u305B\u3066\u304F\u308C\u3066\u305F"],open:"\u307E\u3060\u3001\u4F55\u304B\u5FD8\u308C\u3066\u308B\u6C17\u304C\u3059\u308B"},tria:{wake:["\u3044\u3064\u5F15\u3063\u8D8A\u3059\u306E\u304B\u3001\u805E\u304B\u306A\u304B\u3063\u305F","\u7B11\u3044\u58F0\u304C\u3059\u308B\u3002\u2026\u2026\u79C1\u306E\u58F0\u3060","\u3068\u306A\u308A\u306B\u3001\u3060\u308C\u304B\u3044\u305F\u6C17\u304C\u3059\u308B"],lit:["\u3069\u3046\u3057\u3066\u306A\u306E\u304B\u3082\u3001\u805E\u3044\u3066\u306A\u3044","\u3042\u306E\u591C\u3001\u5E30\u3063\u3066\u304B\u3089\u4E00\u4EBA\u3067\u7B11\u3063\u305F","\u3042\u308A\u304C\u3068\u3046\u3063\u3066\u3001\u8A00\u3063\u3066\u306A\u3044\u306A"],open:"\u5148\u8F29\u304C\u3084\u3081\u305F\u6642\u3082\u3001\u4E09\u65E5\u3042\u3068\u306B\u6CE3\u3044\u305F"},athlon:{wake:["\u96FB\u8ECA\u306E\u97F3\u304C\u3059\u308B","\u30EC\u30F3\u306E\u58F0\u3060\u3002\u72AC\u306E\u8A71\u3001\u3057\u3066\u308B","\u8DB3\u97F3\u304C\u3001\u3075\u305F\u3064\u805E\u3053\u3048\u308B"],lit:["\u305D\u3063\u304B\u3002\u79C1\u3001\u3055\u307F\u3057\u304B\u3063\u305F\u3093\u3060","\u3042\u306E\u8A71\u3001\u3082\u3046\u4E00\u56DE\u805E\u304D\u305F\u3044\u306A","\u30EC\u30F3\u3068\u8D70\u308B\u306E\u3001\u597D\u304D\u3060\u3063\u305F\u306A"],open:"\u4ECA\u5EA6\u306F\u3001\u4E09\u65E5\u3082\u5F85\u3061\u305F\u304F\u306A\u3044"},meet:[{who:"ren",text:"\u3048\u3001\u30CA\u30AE\uFF1F\u3000\u3069\u3046\u3057\u305F\u306E\u3001\u3053\u3093\u306A\u65E9\u304F"},{who:"nagi",text:"\u5F15\u3063\u8D8A\u3057\u306E\u8A71\u3002\u307E\u3060\u3001\u8A00\u3063\u3066\u306A\u3044\u3053\u3068\u304C\u3042\u3063\u305F"}],words:{real:["\u3053\u306E\u524D\u306E\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u3088\u304F\u8003\u3048\u305A\u306B\u8A00\u3063\u305F","\u72AC\u306E\u8A71\u3001\u3042\u306E\u6642\u3061\u3083\u3093\u3068\u7B11\u3048\u306A\u304F\u3066\u3001\u3054\u3081\u3093","\u6821\u5EAD\u3067\u3001\u3044\u3064\u3082\u79C1\u306E\u901F\u3055\u306B\u5408\u308F\u305B\u3066\u304F\u308C\u3066\u305F\u3088\u306D"],tria:["\u3044\u3064\u5F15\u3063\u8D8A\u3059\u306E\u304B\u3001\u307B\u3093\u3068\u306F\u805E\u304D\u305F\u304B\u3063\u305F","\u72AC\u306E\u8A71\u306D\u3001\u5BB6\u306B\u5E30\u3063\u3066\u304B\u3089\u7B11\u3063\u305F\u3093\u3060\u3088\u3002\u4E00\u4EBA\u3067","\u3044\u3063\u3057\u3087\u306B\u8D70\u3063\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u8A00\u3063\u3066\u306A\u304B\u3063\u305F"],athlon:["\u5F15\u3063\u8D8A\u3059\u3063\u3066\u805E\u3044\u3066\u3001\u3055\u307F\u3057\u304B\u3063\u305F","\u72AC\u306E\u8A71\u3001\u3082\u3046\u4E00\u56DE\u805E\u304D\u305F\u3044","\u30EC\u30F3\u3068\u8D70\u308B\u306E\u3001\u597D\u304D\u306A\u3093\u3060\u3002\u307E\u305F\u8D70\u308A\u305F\u3044"]},reply:{few:[{who:"ren",text:"\u2026\u2026\u3044\u307E\u8A00\u3046\uFF1F\u3000\u3082\u3046\u96FB\u8ECA\u3001\u6765\u308B\u3088"},{who:"nagi",text:"\u3046\u3093\u3002\u3044\u307E\u3001\u308F\u304B\u3063\u305F\u304B\u3089"},{who:"ren",text:"\u305D\u3063\u304B\u3002\u6765\u3066\u304F\u308C\u3066\u3001\u3088\u304B\u3063\u305F"},{who:"ren",text:"\u5F15\u3063\u8D8A\u3057\u3001\u307E\u3060\u6C7A\u3081\u3066\u306A\u3044\u3093\u3060\u3002\u307E\u305F\u8A71\u305D"}],many:[{who:"ren",text:"\u3061\u3087\u3063\u3068\u5F85\u3063\u3066\u3002\u305D\u3093\u306A\u306B\u8003\u3048\u3066\u305F\u306E\uFF1F"},{who:"nagi",text:"\u305D\u306E\u6642\u306F\u3001\u51FA\u3066\u3053\u306A\u304B\u3063\u305F"},{who:"ren",text:"\u5E73\u6C17\u306A\u3093\u3060\u3068\u601D\u3063\u3066\u305F"},{who:"nagi",text:"\u3088\u304F\u8A00\u308F\u308C\u308B"},{who:"ren",text:"\u6B21\u306F\u5F85\u3064\u3088\u3002\u3042\u3068\u304B\u3089\u3067\u3082\u3001\u8A00\u3063\u3066"}],all:[{who:"ren",text:"\u2026\u2026\u96FB\u8ECA\u3001\u4E00\u672C\u3042\u3068\u306B\u3059\u308B"},{who:"nagi",text:"\u4ED5\u4E8B\u306F\uFF1F"},{who:"ren",text:"\u9593\u306B\u5408\u3046\u3002\u2026\u2026\u305F\u3076\u3093"},{who:"ren",text:"\u5E73\u6C17\u306A\u3093\u3060\u3068\u601D\u3063\u3066\u305F\u3088\u3002\u6B21\u306F\u3001\u5F85\u3064\u304B\u3089"},{who:"nagi",text:"\u3046\u3093"},{who:"ren",text:"\u72AC\u306E\u8A71\u3001\u3059\u308B\uFF1F\u3000\u524D\u3068\u540C\u3058\u3060\u3051\u3069"},{who:"nagi",text:"\u540C\u3058\u306E\u304C\u3044\u3044"},{who:"ren",text:"\u3048\u3063\u3068\u306D\u3001\u5DDD\u306E\u6A2A\u3092\u8D70\u3063\u3066\u305F\u3089\u3001\u72AC\u304C\u3044\u3066\u3055"}]},late:[{who:"ren",text:"\u3051\u3055\u3001\u99C5\u306B\u3044\u305F\uFF1F\u3000\u4F3C\u305F\u4EBA\u304C\u898B\u3048\u305F\u6C17\u304C\u3057\u305F"},{who:"ren",text:"\u90E8\u5C4B\u3001\u3072\u3068\u3064\u898B\u3066\u304D\u305F\u3088\u3002\u65E5\u5F53\u305F\u308A\u306F\u3088\u304B\u3063\u305F"},{who:"ren",text:"\u5F15\u3063\u8D8A\u3057\u306E\u8A71\u3001\u6C17\u306B\u3057\u306A\u3044\u3067\u3002\u307E\u3060\u6C7A\u3081\u3066\u306A\u3044\u3057"},{who:"ren",text:"\u6821\u5EAD\u3001\u3060\u308C\u3082\u3044\u306A\u304B\u3063\u305F\u3002\u4E00\u4EBA\u3060\u3068\u3001\u3059\u3050\u7D42\u308F\u308B\u306D"},{who:"ren",text:"\u3042\u3057\u305F\u3082\u59CB\u767A\u306B\u4E57\u308B\u3088\u3002\u3044\u3064\u3082\u306E\u30D9\u30F3\u30C1\u306B\u3044\u308B"}],end:"\u305D\u306E\u671D\u3001\u30CA\u30AE\u306F\u5C11\u3057\u6CE3\u3044\u305F\u3002\u4ECA\u5EA6\u306F\u3001\u4E09\u65E5\u3082\u304B\u304B\u3089\u306A\u304B\u3063\u305F\u3002"};var Cn={nagi:ap},uc=["nagi","ren","kaya"];function lp(i){let t=Cn[i.who],e=Zi(i),n=Ki.flatMap(s=>(i.lit[s]||[]).slice().sort().map(r=>({who:i.who,text:t.words[s][r]})));return[...t.meet,...n,...t.reply[e>=9?"all":e>3?"many":"few"]]}var cp=i=>{let t=Cn[i.who].late;return t[Math.min(i.night,t.length)-1]};var bu={run:13,bike:20,swim:13},hp={run:7,bike:10,swim:7},M_={run:3.5,bike:6,swim:3.5},Su=(i,t)=>i.float?Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z):Math.hypot(i.x-t.x,i.z-t.z,Math.max(0,Math.abs(i.y-t.y)-2)),A_={nagi:(i,t,e)=>{let n=t.mode;return e<bu[n]?i.min=Math.min(i.min,e):i.min>=hp[n]&&(i.min=1e9),i.min<hp[n]&&e>i.min+M_[n]}};function up(i,t){i.lights.forEach((e,n)=>{e.awake=t.includes(n),e.wake=e.awake?1:0,e.min=1e9})}function fp(i,t,e,n){let s=-1;return t.w.lights.forEach((r,o)=>{!r.awake&&(e.lit.includes(o)||A_[i](r,t.b,Su(r,t.b)))&&(r.awake=!0,e.lit.includes(o)||(s=o)),r.wake+=((r.awake?1:0)-r.wake)*Math.min(1,n*2.2)}),s}var dp=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),Tu=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),w_={real:{bg:"#c98f8a",top:"#5f86c4",light:{sun:[.8,.28,.4],c:[.6,.42,.3],sky:[.56,.54,.62],gnd:[.36,.33,.38]}},tria:{bg:"#ffd9b0",top:"#f0a070",light:{sun:[.85,.26,.35],c:[.62,.42,.24],sky:[.64,.58,.58],gnd:[.5,.44,.42]}},athlon:{bg:"#2f7f95",top:"#ffd9a0",light:{sun:[.3,.9,.3],c:[.62,.56,.42],sky:[.6,.72,.74],gnd:[.3,.38,.46]}}};function pp(i,t,e){let n=w_[i],s=t.bg.slice(),r=t.top.slice();return o=>{if(!n)return e;let a=Math.pow(o,1.7),c={};t.bg=Tu(s,dp(n.bg),a),t.top=Tu(r,dp(n.top),a);for(let l in n.light)c[l]=Tu(e[l],n.light[l],a);return c}}var Eu=127.27272727272727,gp="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",$b=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([i,t])=>({name:i,bar:t,at:t*4*60/132})),mp=.1;function xp(i,t,e={}){let n=(e.dir||"")+(e.file||"main.mp3"),s=i.createGain();s.gain.value=.5,s.connect(t||i.destination);let r=null,o=null,a=0,c=null,l=0,u=()=>r||(r=fetch(n).then(h=>{if(!h.ok)throw new Error(n+" "+h.status);return h.arrayBuffer()}).then(h=>new Promise((d,g)=>i.decodeAudioData(h,d,g))).then(h=>{let d=h.getChannelData(0),g=0,A=0;for(let v=0;v<h.sampleRate*.25;v++){let f=Math.abs(d[v]);f>A&&(A=f,g=v)}a=g/h.sampleRate+.45-5e-4,o=h}).catch(h=>{throw r=null,h})),p=(h,d)=>{let g=i.currentTime;h.g.gain.cancelScheduledValues(g),h.g.gain.setTargetAtTime(0,g,d/3),h.s.stop(g+d*2)};return{load:u,async play(h=0,d=.05){let g=++l;if(await u(),g!==l)return;c&&p(c,.15);let A=i.createBufferSource(),v=i.createGain(),f=i.currentTime+.02;h=Math.max(0,h)%Eu,A.buffer=o,A.loop=!0,A.loopStart=a+mp,A.loopEnd=a+mp+Eu,A.connect(v),v.connect(s),v.gain.setValueAtTime(0,f),v.gain.linearRampToValueAtTime(1,f+d),A.start(f,a+h),c={s:A,g:v,t:f,at:h}},stop(h=.8){l++,c&&(p(c,h),c=null)},volume(h,d=.3){s.gain.setTargetAtTime(h,i.currentTime,d/3)},get now(){return c?(c.at+Math.max(0,i.currentTime-c.t))%Eu:null}}}var b_={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},Cu={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function vp(){let i=null,t,e,n=null,s=!0,r="",o=null,a=!1,c=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let A=i.createDynamicsCompressor();t.connect(A),A.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let v=e.getChannelData(0),f=0;for(let x=0;x<v.length;x++)f=f*.6+(Math.random()*2-1)*.4,v[x]=f}i.resume()}catch{i=null}},l=()=>{o||(o=xp(i,t,{dir:"music/"})),a=!0,o.play(0,1.2).then(()=>{a?n&&n.ch.gain.setTargetAtTime(0,i.currentTime,.6):o.stop(.1)}).catch(()=>{})},u=()=>{if(a=!1,o&&o.stop(),n){let A=n;n=null,A.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>A.all.forEach(v=>{try{v.stop()}catch{}}),2500)}},p=A=>{if(r=A,!i||!s)return;u();let v=i.createGain(),f=i.currentTime,x=[];v.gain.value=0,v.gain.setTargetAtTime(1,f,1.6),v.connect(t);let S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=A==="athlon"?520:1300;let w=i.createGain();S.connect(w),w.connect(v),b_[A].forEach((C,U)=>{for(let z of[-3,4]){let P=i.createOscillator(),b=i.createGain(),I=i.createOscillator(),N=i.createGain();P.type=U?"triangle":"sine",P.frequency.value=C/(U?1:2),P.detune.value=z,b.gain.value=.017,I.frequency.value=.05+U*.023+(z>0?.011:0),N.gain.value=.013,I.connect(N),N.connect(b.gain),P.connect(b),b.connect(S),P.start(),I.start(),x.push(P,I)}});let T=i.createBufferSource(),_=i.createBiquadFilter(),m=i.createGain();T.buffer=e,T.loop=!0,_.type="lowpass",_.frequency.value=Cu[A][0],m.gain.value=Cu[A][1],T.connect(_),_.connect(m),m.connect(v),T.start(),x.push(T),n={g:v,all:x,n:m,f:_,k:A,ch:w},l()},h=(A,v,f,x,S)=>{let w=i.currentTime+v,T=i.createOscillator(),_=i.createGain();T.type=S||"sine",T.frequency.value=A,_.gain.setValueAtTime(0,w),_.gain.linearRampToValueAtTime(x,w+.012),_.gain.exponentialRampToValueAtTime(1e-4,w+f),T.connect(_),_.connect(t),T.start(w),T.stop(w+f+.05)},d=(A,v,f,x)=>{let S=i.currentTime,w=i.createBufferSource(),T=i.createBiquadFilter(),_=i.createGain();w.buffer=e,w.playbackRate.value=.8+Math.random()*.4,T.type="bandpass",T.frequency.value=A,T.Q.value=x||.8,_.gain.setValueAtTime(f,S),_.gain.exponentialRampToValueAtTime(1e-4,S+v),w.connect(T),T.connect(_),_.connect(t),w.start(S,Math.random()),w.stop(S+v)},g=()=>i&&s&&i.state==="running";return{start:c,world:p,stop:u,get tune(){return o&&o.now},get on(){return s},set(A){s=A,A?(c(),r&&p(r)):i&&(u(),i.suspend())},hide(A){i&&(A?i.suspend():s&&i.resume())},speed(A){g()&&n&&n.n.gain.setTargetAtTime(Cu[n.k][1]*(1+A*.32),i.currentTime,.2)},step(A){g()&&d(170+Math.random()*60,.09,.1+A*.025,1.1)},jump(){g()&&d(520,.22,.1)},land(A){g()&&d(110,.2,Math.min(.5,.12+A*.04),.9)},bump(A){g()&&d(260+Math.random()*200,.12,Math.min(.4,.1+A*.04),2)},swish(){g()&&d(380,.7,.22,.5)},ring(){g()&&(d(1400,.7,.2,.6),h(587,0,.6,.06),h(880,.07,.7,.06))},lamp(A){if(!g())return;let v=[523.3,659.3,784,1046.5,1318.5];for(let f=0;f<=A+1;f++)h(v[f],f*.11,1.5,.12),h(v[f]*2,f*.11,.7,.03)},gate(){g()&&[261.6,392,523.3,659.3,784,1046.5].forEach((A,v)=>h(A,v*.09,2.2,.08,"triangle"))}}}var E_="vendor/rapier.js",Pu=null,Qt=i=>document.getElementById(i),wp="triathlon-worlds-v1",Ru=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,C_=i=>Math.atan2(Math.sin(i),Math.cos(i)),mc={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B","\u3068\u3076"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050","\u3068\u3076"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050","\u5F37\u304F\u304B\u304F"]},ws={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",nagi:"\u30CA\u30AE",ren:"\u30EC\u30F3",kaya:"\u30AB\u30E4"},bp={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},Lu=new URLSearchParams(location.search),xn=Gd(),Fe=vp(),fe={tab:"night",world:"real",who:"rina",sound:!0,nights:{}};try{Object.assign(fe,JSON.parse(localStorage.getItem(wp))||{})}catch{}Lu.get("world")&&(fe.world=Lu.get("world"),fe.tab="free");fe.tab!=="free"&&(fe.tab="night");(!fe.nights||typeof fe.nights!="object")&&(fe.nights={});mc[fe.world]||(fe.world="real");ws[fe.who]||(fe.who="rina");var gc=()=>{try{localStorage.setItem(wp,JSON.stringify(fe))}catch{}},Fn=null,Sp=null,ie=null,cn=null,Ms=null,We="load",yo=0,Du=0,_o=0,yp={},Ct=null,Tp=null,Bu=0,Ri=null,Ao=[],Gu=(i,t)=>{Qt("say").textContent=i,Qt("say").style.opacity=1,_o=t||3},$i=(i,t)=>{Ao=[],Gu(i,t)},xc=(i,t)=>{_o>0?Ao.push([i,t]):Gu(i,t)},fc=(i,t)=>{for(let e of Qt(i).children)e.setAttribute("aria-pressed",e.dataset.v===t)},Vu={night:"\u7720\u308C\u306A\u3044\u591C\u306B\u30013\u3064\u306E\u4E16\u754C\u3092\u307E\u308F\u308B\u3002\u706F\u3092\u3068\u3082\u3057\u3066\u3001\u671D\u306E\u99C5\u3078\u3002",free:"\u7269\u306B\u3055\u308F\u308C\u308B3\u3064\u306E\u4E16\u754C\u3092\u3001\u81EA\u7531\u306B\u52D5\u304D\u307E\u308F\u308B\u3002"};function Ii(){fc("worlds",fe.world),fc("who",fe.who),fc("tabs",fe.tab),Qt("snd").textContent=fe.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057",Qt("pnight").hidden=!Ct,Qt("pfree").hidden=!!Ct,Qt("back").textContent=Ct?"\u884C\u304D\u5148":"\u4E16\u754C\u3092\u3048\u3089\u3076",We!=="load"&&(Qt("go").textContent=R_()),Ct&&(fc("cast",Ct.who),Qt("limit").textContent=Ct.limit?`\u671D\u306E\u671F\u9650\uFF1A\u3042\u308A\uFF08${900/60}\u5206\u3067\u671D\uFF09`:"\u671D\u306E\u671F\u9650\uFF1A\u306A\u3057\uFF08\u671D\u306F\u6765\u306A\u3044\uFF09",Qt("limit").setAttribute("aria-pressed",!Ct.limit),Qt("again").hidden=!Zi(Ct)&&Ct.night===1,Qt("again").textContent="\u306F\u3058\u3081\u304B\u3089")}var R_=()=>Ct?Ct.end?"\u6B21\u306E\u591C\u3078":Zi(Ct)||Ct.night>1||Ct.t>5?`${Ct.night}\u3064\u3081\u306E\u591C\u306E\u3064\u3065\u304D\u304B\u3089`:"\u591C\u3092\u306F\u3058\u3081\u308B":"\u3053\u306E\u4E16\u754C\u3078\u5165\u308B";function I_(i){let t=document.documentElement;t.style.setProperty("--bg",Ru(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",Ru(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=Ru(i.bg)}var Ep=i=>yp[i]||(yp[i]=Sp.make(i)),Cp=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z);function As(){ie&&ie.space.free();let i=Ct?Ct.at:fe.world;if(cn=q0(i),ie=tp(i,Pu),Ms&&mu(ie,Ms.body),Ri=null,Ct&&(cn.lit=Ct.lit[i]||[],up(ie.w,cn.lit),i==="home")){let t=ie.w.meet||{x:146,z:206,yaw:Math.PI},e=t.y==null?ie.w.P.at(t.x,t.z):t.y;ie.w.gate={x:t.x,y:e,z:t.z,yaw:t.yaw,r:2.8,hide:!0}}Fn.world(ie),I_(ie.w.pal),Ct&&(Tp=pp(i,ie.w.pal,Fn.base(ie.w)),Bu=0,i==="home"&&Rp(ie.w.gate,ie.w.gate.yaw)),xn.reset(ie.b),Qt("dots").innerHTML=ie.w.lights.map(()=>"<i></i>").join(""),Ip()}function Rp(i,t){Ri={h:Ep(Cn[Ct.who].partner),s:{mode:"run",x:i.x,y:i.y,z:i.z,yaw:t,v:0}},Fn.meet(Ri.h)}var Nu=()=>{Ri=null,Fn.meet(null)};function Fu(){Ms=Ep(Ct?Ct.who:fe.who),Fn.setHero(Ms),ie&&mu(ie,Ms.body)}var Ip=()=>{[...Qt("dots").children].forEach((i,t)=>{i.className=(Ct?cn.lit.includes(t):t<cn.lit.length)?"on":""}),Qt("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${cn.lit.length} / ${ie.w.lights.length}`)},es=()=>{Ct&&(fe.nights[Ct.who]=Ct),gc()};function Pp(i){fe.tab=i,Ct=i==="night"?op(fe.nights[uc[0]],uc[0]):null}var Uu=[],zu=null,pc=0,Lp=0;function Mo(i,t,e){We="talk",Mr.calm(),Uu=i,pc=-1,zu=t,Mo.each=e;for(let n of["bar","chips","act"])Qt(n).hidden=!0;Qt("say").style.opacity=0,Ao=[],_o=0,Qt("talk").hidden=!1,Dp()}function Dp(){if(++pc>=Uu.length){Qt("talk").hidden=!0;let t=zu;zu=null,t();return}let i=Uu[pc];Qt("talk").children[0].textContent=ws[i.who],Qt("talk").children[1].textContent=i.text,Lp=performance.now(),Mo.each&&Mo.each(pc,i),Qt("talk").focus({preventScroll:!0})}Qt("talk").addEventListener("click",()=>{performance.now()-Lp>200&&Dp()});function P_(i){We="cut",Mr.calm(),Qt("fade").className="on",setTimeout(()=>{i(),Qt("fade").className=""},480)}function Xu(i,t,e){We="card",Mr.calm();let n=Qt("card").firstElementChild;n.innerHTML=`<h2 id="ct">${i}</h2>${t}`+e.map((s,r)=>`<button class="${r?"":"main"}" ${s[3]===!1?"disabled":""}>${s[0]}${s[1]?`<span>${s[1]}</span>`:""}</button>`).join(""),[...n.querySelectorAll("button")].forEach((s,r)=>s.addEventListener("click",()=>{Qt("card").hidden=!0,e[r][2]()})),Qt("card").hidden=!1,n.querySelector("button:not(:disabled)").focus({preventScroll:!0})}var vc=i=>{np(Ct,i),es(),P_(()=>{As(),_r()})},Bp={real:"\u73FE\u5B9F\u306E\u753A",tria:"\u30C8\u30E9\u30A4\u30A2\u306E\u5CF6",athlon:"\u30A2\u30B9\u30ED\u30F3\u306E\u6D77",home:"\u671D\u306E\u99C5"};function Np(){Xu("\u884C\u304D\u5148","",[["\u3053\u3053\u306B\u3082\u3069\u308B","",_r],...Ki.filter(i=>i!==Ct.at).map(i=>{let t=Ct.open.includes(i),e=(Ct.lit[i]||[]).length;return[Bp[i],t?i==="home"?`${ws[Cn[Ct.who].partner]}\u306B\u4F1A\u3063\u3066\u3001\u3053\u306E\u591C\u3092\u7D42\u3048\u308B`:`\u706F ${e} / ${3}`:"\u307E\u3060\u958B\u3044\u3066\u3044\u306A\u3044",()=>vc(i),t]}),["\u984C\u306E\u753B\u9762\u3078","\u3053\u3053\u307E\u3067\u306E\u706F\u306F\u6B8B\u308B",()=>ts()]])}function L_(){if(Ct.end&&cc(Ct),es(),Zi(Ct)||Ct.night>1||Ct.t>5){As(),_r(),Ct.at!=="home"&&$i(`${Ct.night}\u3064\u3081\u306E\u591C`,3),xc(bp[ie.b.mode][zp()],6);return}let i=Cn[Ct.who],t=ie.b,e=i.start.map(s=>s.who).lastIndexOf(i.partner),n={x:t.x+Math.sin(t.yaw)*1.7,z:t.z+Math.cos(t.yaw)*1.7};n.y=ie.w.P.at(n.x,n.z),Up(),Fp(n,t.yaw+Math.PI),Mo(i.start,()=>{Nu(),_r(),xc(i.hint,6)},s=>{if(Ri&&s===e+2){let r=Qt("fade");r.className="on",setTimeout(()=>{Nu(),xn.yaw=t.yaw+2.4,r.className=""},480)}})}function Fp(i,t){Rp(i,t);let e=ie.b;e.yaw=Cp(e,i),xn.reset(e),xn.yaw=e.yaw+.95,xn.pitch=.08,Qt("top").hidden=!0,document.body.className="play"}var Up=()=>{fe.sound&&(Fe.start(),Fe.world(ie.w.sound))};function D_(){let i=Cn[Ct.who],t=ie.w.gate;Fp(t,Cp(t,ie.b)),Mo(lp(Ct),()=>{sp(Ct),es();let e=Zi(Ct),n=e>=9;Xu("\u671D\u306B\u306A\u3063\u305F",`<p>${i.end}</p><p>\u5C4A\u3051\u305F\u8A00\u8449 ${e} / ${9}</p>`,[n?["\u984C\u306E\u753B\u9762\u3078","",()=>ts()]:["\u6B21\u306E\u591C\u3078","\u306E\u3053\u308A\u306E\u706F\u3092\u3055\u304C\u3059\u3002\u3044\u307E\u306E\u706F\u306F\u6B8B\u308B",()=>{cc(Ct),vc("real")}],...n?[]:[["\u984C\u306E\u753B\u9762\u3078","",()=>ts()]]])})}function B_(){let i=cp(Ct),t=Zi(Ct);cc(Ct),es(),Wu(!1),Xu("\u671D\u306B\u306A\u3063\u305F",`<p>\u99C5\u306B\u306F\u3001\u9593\u306B\u5408\u308F\u306A\u304B\u3063\u305F\u3002</p><p class="mail"><b>${ws[i.who]}\u304B\u3089</b>${i.text}</p><p>${t?`\u3068\u3082\u3057\u305F\u706F${t}\u3064\u3068\u3001`:""}\u958B\u3044\u305F\u4E16\u754C\u306F\u3001\u305D\u306E\u307E\u307E\u6B8B\u3063\u3066\u3044\u308B\u3002</p>`,[[`${Ct.night}\u3064\u3081\u306E\u591C\u3078`,"",()=>vc("real")],["\u984C\u306E\u753B\u9762\u3078","",()=>ts()]])}var Mr=Xd({canvas:Qt("cv"),stick:Qt("stick"),button:Qt("act"),on:()=>We==="play",look:(i,t)=>xn.look(i,t)}),zp=()=>matchMedia("(pointer:coarse)").matches?1:0,Wu=i=>{for(let t of["bar","chips","act"])Qt(t).hidden=!i};function _r(){Up();let i=We==="card";We="play",document.body.className="play",Qt("top").hidden=!0,Wu(!0),Qt("act").textContent=mc[fe.world in mc&&!Ct?fe.world:Ct.at==="home"?"real":Ct.at][2],document.activeElement.blur(),!i&&(xn.reset(ie.b),$i(Ct&&Ct.at==="home"?`\u99C5\u3067\u3001${ws[Cn[Ct.who].partner]}\u304C\u5F85\u3063\u3066\u3044\u308B`:bp[ie.b.mode][zp()],7))}function ts(i){We="top",Mr.calm(),Nu(),document.body.className="",Qt("top").hidden=!1,Wu(!1),Qt("say").style.opacity=0,Ao=[],Qt("lead").textContent=i||Vu[fe.tab],Fe.stop&&Fe.on&&N_(),As(),Ii(),Qt("go").focus({preventScroll:!0})}var N_=()=>{try{Fe.stop()}catch{}},_p={light:i=>{if(Ip(),Fe.lamp(cn.lit.length),!Ct){$i(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u306E\u3053\u308A${ie.w.lights.length-cn.lit.length}\u3064`);return}$i(Cn[Ct.who][Ct.at].lit[i],4);let t=wu(Ct);es(),t&&(xc(Cn[Ct.who][Ct.at].open,4),xc(t==="home"?"\u671D\u306E\u99C5\u3078\u884C\u3051\u308B\u3088\u3046\u306B\u306A\u3063\u305F\u3002\u300C\u884C\u304D\u5148\u300D\u304B\u3089\u3082\u884C\u3051\u308B":`${Bp[t]}\u3078\u306E\u9580\u304C\u958B\u3044\u305F\u3002\u300C\u884C\u304D\u5148\u300D\u304B\u3089\u3082\u884C\u3051\u308B`,5))},open:()=>{Ct||$i("\u706F\u304C\u3068\u3082\u3063\u3066\u3001\u9580\u304C\u958B\u3044\u305F\u3002\u306E\u3053\u308A\u306E\u706F\u306F\u5BC4\u308A\u9053",5)},shut:()=>$i("\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u958B\u304F"),splash:()=>{Fe.swish(),$i("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},jump:()=>Fe.jump(),land:i=>Fe.land(i),bump:i=>Fe.bump(i),swish:()=>Fe.swish(),ring:()=>Fe.ring(),gate:()=>{if(Fe.gate(),Ct){Ct.at==="home"?D_():vc(Au(Ct.at));return}We="end",setTimeout(()=>ts("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}},Mp={x:0,y:0,z:0,hold:!1};function Ou(i){yo+=i;let t=ie.b;if(We==="play"){let e=Mr.read();t.mode!=="swim"&&e.qe&&xn.look(-e.qe*1.9*i,0),yu(ie,cn,xn.steer(e,t.mode),i),xn.step(t,e,i),Ct&&F_(i);for(let n of ie.ev.splice(0))_p[n.type]&&_p[n.type](n.v);Fe.speed(t.v)}else if(We==="talk"){let e=t.yaw;yu(ie,cn,Mp,i),t.yaw=e,xn.step(t,Mp,i),ie.ev.length=0}if(Ms.set({...t,joy:t.joy>0},yo,i),Ri&&Ri.h.set(Ri.s,yo,i),We==="play"&&Ms.hit&&t.mode==="run"&&!t.air&&Fe.step(t.v),_o>0&&(_o-=i)<=0){let e=Ao.shift();e?Gu(...e):Qt("say").style.opacity=0}}function F_(i){let t=fp(Ct.who,ie,cn,i);t>=0&&(Fe.ring(),$i(Cn[Ct.who][Ct.at].wake[t],4)),(Bu-=i)<0&&(Bu=.5,Fn.light(Tp(rp(Ct))),Math.floor(Ct.t/5)!==Math.floor((Ct.t-.5)/5)&&es()),ip(Ct,i)&&B_()}function Ap(i,t,e){let n=Qt(i);if(n.hidden=!t,!t)return;let s=ie.b;n.lastElementChild.textContent=e(Math.round(Math.hypot(t.x-s.x,t.z-s.z,s.mode==="swim"?t.y-s.y:0)))+(s.mode==="swim"&&Math.abs(t.y-s.y)>4?t.y>s.y?"\uFF08\u4E0A\uFF09":"\uFF08\u4E0B\uFF09":""),n.querySelector("path").setAttribute("transform",`rotate(${(-C_(Math.atan2(t.x-s.x,t.z-s.z)-xn.yaw)*57.2958).toFixed(1)})`)}function ku(i){if(xn.place(Fn.cam,ie,i,We==="top",yo),Fn.draw(ie,cn,yo,i),We!=="play")return;let t=ep(ie,cn),e=t.n>=0?ie.w.lights[t.n]:null,n=e&&e.awake===!1,s=n&&Su(e,ie.b)<bu[ie.b.mode];Ap("near",e&&t,r=>s?"\u706F\u306F\u3001\u3053\u306E\u8FD1\u304F":n?`${e.name||"\u706F"}\u306E\u307B\u3046\u3078 ${r}m`:`\u706F\u307E\u3067 ${r}m`),Qt("near").firstElementChild.style.display=s?"none":"",Ap("door",ac(cn)&&_u(ie),r=>`${Ct&&Ct.at==="home"?"\u99C5":"\u9580"}\u307E\u3067 ${r}m`)}var Hu=2,dc=0,Iu=0,Yu=()=>Fn.size(innerWidth,innerHeight,Hu);function Op(i){requestAnimationFrame(Op);let t=i-Du,e=Math.min(.05,t/1e3);Du=i,!(document.hidden||!ie)&&(++Iu>40&&t<300&&(dc+=(t-dc)*.04,dc>30&&Hu>.8&&Iu>100&&(Hu-=.4,Iu=0,dc=0,Yu())),Ou(e),ku(e))}Qt("cast").innerHTML=uc.map(i=>`<button data-v="${i}" ${Cn[i]?"":"disabled"}><b>${ws[i]}</b><span>${Cn[i]?"\u3053\u306E\u4EBA\u306E\u591C\u3092\u6B69\u304F":"\u6E96\u5099\u4E2D"}</span></button>`).join("");Qt("worlds").innerHTML=Object.entries(mc).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");Qt("who").innerHTML=Object.entries(ws).map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");Qt("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||We!=="top"||t.parentNode.id==="cast")return;if(t.parentNode.id==="tabs"){if(fe.tab===t.dataset.v)return;Pp(t.dataset.v),gc(),Qt("lead").textContent=Vu[fe.tab],As(),Fu(),Ii();return}let e=t.parentNode.id==="who"?"who":"world";fe[e]!==t.dataset.v&&(fe[e]=t.dataset.v,gc(),Ii(),e==="who"?Fu():As())});Qt("go").addEventListener("click",()=>{We==="top"&&(Ct?L_():_r())});Qt("back").addEventListener("click",()=>Ct?Np():ts());Qt("limit").addEventListener("click",()=>{Ct.limit=!Ct.limit,es(),Ii()});Qt("again").addEventListener("click",i=>{if(i.target.dataset.sure){delete i.target.dataset.sure;let t=Ct.limit;Ct=Mu(Ct.who),Ct.limit=t,es(),As(),Ii()}else Ii(),i.target.dataset.sure=1,i.target.textContent="\u706F\u3092\u5168\u90E8\u6D88\u3057\u3066\u3001\u306F\u3058\u3081\u304B\u3089\uFF1F"});Qt("snd").addEventListener("click",()=>{fe.sound=!fe.sound,gc(),Ii(),Fe.set(fe.sound),fe.sound&&Fe.world(ie.w.sound),Qt("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&We==="play"&&(Ct?Np():ts())});addEventListener("resize",()=>Fn&&Yu());document.addEventListener("visibilitychange",()=>Fe.hide(document.hidden));Qt("piano").textContent=gp;(async()=>{Pp(fe.tab),Qt("lead").textContent=Vu[fe.tab],Ii();try{Fn=Hd(Qt("cv"))}catch{Qt("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[i,t]=await Promise.all([E0("frame.bin?v=3"),import(new URL(E_,location.href).href)]);Sp=i,Pu=t.default,await Pu.init()}catch(i){Qt("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}fe.sound||Fe.set(!1),Yu(),As(),Fu(),We="top",Qt("go").disabled=!1,Ii(),window.__tri={V:Fn,C:xn,inp:Mr,tick:Ou,draw:ku,play:_r,title:ts,snd:Fe,get G(){return ie},get S(){return cn},get mode(){return We},get N(){return Ct},get friend(){return Ri}},Lu.has("still")?(Ou(1/60),ku(1/60)):requestAnimationFrame(i=>{Du=i,Op(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
