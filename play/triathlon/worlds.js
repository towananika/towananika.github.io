(()=>{var qm=Object.create;var Nf=Object.defineProperty;var Qm=Object.getOwnPropertyDescriptor;var jm=Object.getOwnPropertyNames;var Jm=Object.getPrototypeOf,Km=Object.prototype.hasOwnProperty;var zf=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Wn=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Zm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of jm(t))!Km.call(i,s)&&s!==e&&Nf(i,s,{get:()=>t[s],enumerable:!(n=Qm(t,s))||n.enumerable});return i};var Yn=(i,t,e)=>(e=i!=null?qm(Jm(i)):{},Zm(t||!i||!i.__esModule?Nf(e,"default",{value:i,enumerable:!0}):e,i));var pl=Wn((dS,dl)=>{(function(i){"use strict";let t=(u,p,m)=>u.map((_,v)=>_+p[v]*(m??1)),e=(u,p)=>u.map((m,_)=>m-p[_]),n=(u,p)=>u[0]*p[0]+u[1]*p[1]+u[2]*p[2],s=u=>{let p=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/p,u[1]/p,u[2]/p]},r=(u,p)=>[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],o=(u,p,m)=>u.map((_,v)=>_+(p[v]-_)*m),a=(u,p,m)=>u+(p-u)*m,l=(u,p,m)=>Math.max(p,Math.min(m,u)),c={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function h(u,p,m){let _=s(o(p,s(t(u,p,.42)),m)),v=n(_,u),d=l(v,-.342,.588),g=s(r(u,[1,0,0])),T=e(_,u.map(A=>A*v)),b=n(T,g)>.02?s(T):g;return s(t(b.map(A=>A*Math.sqrt(1-d*d)),u,d))}function f(u,p){let m=u.q,_=s(m.sp),v=(O,z,M)=>{let S=[Math.cos(z),M||0,-Math.sin(z)],E=n(O,S);return s(e(S,[O[0]*E,O[1]*E,O[2]*E]))},d=s([Math.cos(m.pt||0),m.pdrop||0,-Math.sin(m.pt||0)]),g=v(_,m.pt||0,(m.pdrop||0)*.6),T={};T.pel=[0,0,0],T.wai=t(T.pel,_,c.lo);let b=s(m.ch),A=v(b,m.tw||0,-(m.pdrop||0)*.5),y=r(A,b),x=s(m.hd);T.che=t(T.wai,b,c.up),T.nec=t(t(T.che,s(o(b,x,.4)),c.neck),y,.008),T.hea=t(t(T.nec,x,c.head*.92),[0,0,1],.012);for(let[O,z]of[["L",1],["R",-1]]){let M=m["g"+O]||0,S=s(m["a"+O]),E=Math.max(0,S[1]+.25);T["sh"+O]=t(t(t(T.che,A,(c.sh-E*.022)*z),b,-.034+E*.05+(m.br||0)*.02),y,M),T["el"+O]=t(T["sh"+O],S,c.ua);let R=s(m["f"+O]);T["wr"+O]=t(T["el"+O],R,c.fa),T["fd"+O]=R,T["ha"+O]=t(T["wr"+O],R,.075),T["hi"+O]=t(t(T.pel,d,c.hip*z),_,-.03);let F=s(m["t"+O]),G=s(m["s"+O]);T["kn"+O]=t(T["hi"+O],F,c.thigh),T["an"+O]=t(T["kn"+O],G,c.shin);let J=m["p"+O],Z=m["y"+O]||0,q=[Math.sin(Z),0,Math.cos(Z)],tt=s(e(q,[G[0]*n(q,G)*.3,G[1]*n(q,G)*.3,G[2]*n(q,G)*.3])),j=m["d"+O]?s(m["d"+O]):h(G,q,l(J,0,1)),$=s(r([1,0,0],j));!m["d"+O]&&$[1]>0&&Math.abs($[1])>.02&&J<.2&&$.forEach((at,ot)=>$[ot]=-at);let st=n($,G)<0?$.map(at=>-at):$;T["fw"+O]=j,T["so"+O]=st,T["tw"+O]=m["e"+O]?s(m["e"+O]):s(t(j,st,-.62*l(J,0,1)*(G[2]<-.1&&G[1]<-.5?1:.25))),T["he"+O]=t(t(T["an"+O],j,-.052),st,c.ank),T["ba"+O]=t(t(T["an"+O],j,.098),st,c.ank),T["to"+O]=t(T["ba"+O],T["tw"+O],.062),T["b0"+O]=T["he"+O],T["b1"+O]=t(T["ba"+O],st,.004),T["b2"+O]=T["to"+O]}let C=9;for(let O of["b0L","b1L","b2L","b0R","b1R","b2R"])C=Math.min(C,T[O][1]);u.lo!=null&&(C=u.lo);let D=m.w>=0?a(T.anL[2],T.anR[2],m.w):0,U=Math.cos(u.yaw),W=Math.sin(u.yaw),P=Math.cos(u.bank||0),I=Math.sin(u.bank||0),k=O=>{let z=O[1]-C,M=O[0]*P-z*I,S=O[0]*I+z*P,E=O[2]-D;return[M*U+E*W+p[0],S,-M*W+E*U+p[2]]},w=k([0,0,0]),L=O=>e(k(O),w),N={},V=/^(so|fw|tw|fd)[LR]$/;for(let O in T)N[O]=V.test(O)?L(T[O]):k(T[O]);N.low=C,N.up=L(_),N.left=L(g),N.cu=L(b),N.cl=L(A),N.cf=L(y),N.pf=L(r(g,_)),N.hu=L(x);let X=m.hy||0,B=[Math.sin(X),0,Math.cos(X)],H=n(x,B);return N.hf=L(s(e(B,x.map(O=>O*H)))),N.bodyL=L([1,0,0]),N.ground=[p[0],0,p[2]],N}i.LightJoints={L:c,joints:f},typeof dl<"u"&&dl.exports&&(dl.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var Z0=Wn((pS,ml)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof zf<"u"&&pl();function s(r,o,a,l){let c=l!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,l):t[r]||t.rina,h=a||0,f=Object.assign({},c,{ch:[c.ch[0],c.ch[1],c.ch[2]-.012*h],br:.25*h});return n.joints({q:f,yaw:o||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof ml<"u"&&ml.exports&&(ml.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var $0=Wn((gS,gl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,l=9.8,c=.052,h=.062,f=(z,M,S)=>Math.max(M,Math.min(S,z)),u=(z,M,S)=>z+(M-z)*S,p=z=>(z=f(z,0,1),z*z*(3-2*z)),m=z=>(z%1+1)%1,_=z=>{let M=Math.hypot(...z)||1;return z.map(S=>S/M)},v=(z,M,S)=>_(z.map((E,R)=>u(E,M[R],S)));function d(z,M){let S=0;for(;S<z.length-2&&z[S+1][0]<=M;)S++;let E=z[S],R=z[S+1],F=z[S-1]||[2*E[0]-R[0],E[1]],G=z[S+2]||[2*R[0]-E[0],R[1]],J=R[0]-E[0],Z=f((M-E[0])/J,0,1),q=(R[1]-F[1])/(R[0]-F[0])*J,tt=(G[1]-E[1])/(G[0]-E[0])*J,j=Z*Z,$=j*Z;return(2*$-3*j+1)*E[1]+($-2*j+Z)*q+(-2*$+3*j)*R[1]+($-j)*tt}let g={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},T=z=>Math.min(.62+.205*z,1.6+.051*z),b=z=>Math.min(.95,.59+.055*z),A=5.4,y=(n+s)*.997,x=64,C=.17,D=-.27,U=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function W(z,M){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},g,z),size:M||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:C,b:2,g:!0},R:{z:D,b:22,g:!0}}}}function P(z,M){let S=U[0],E=U[1],R=p(M),F=u(S.px,E.px,R);z.on=!1,z.set=R,z.f.L.z=C-F,z.f.R.z=D-F,z.slope=0,z.load=1,z.f.L.b=u(S.bL,E.bL,R),z.f.R.b=u(S.bR,E.bR,R),z.px=F*z.size}function I(z){z.on=!0,z.t=0,z.ph=.5,z.acc=.9,z.f.L.g=!0,z.f.R.g=!1,z.f.L.len=z.f.L.z+.5,z.f.L.z0=z.f.L.z,z.f.R.u0=.5,z.f.L.b0=null}let k=(z,M,S,E)=>4+1.55*Math.max(0,z-5.5)+Math.atan(M/l)/t+Math.atan(.0049*S*Math.abs(S)/l)/t+E*(E>0?26:17),w=z=>-.05-.27*Math.max(0,z.acc)+.16*Math.max(0,-z.acc)+(z.CL||b(z.v))*.47,L=z=>p(Math.max(0,z.acc)/.5),N=3.9;function V(z,M,S){let E=Math.max(0,M.v)/z.size;z.t+=S,z.v=E,z.acc+=(f((M.a||0)/A,-.6,1)-z.acc)*(1-Math.exp(-S/.1)),z.slope+=((M.slope||0)-z.slope)*(1-Math.exp(-S/.15)),z.tired=M.tired||0;let R=z.slope;z.SL=u(T(E),Math.min(T(E),Math.max(.6,E/N)),z.on?L(z):0)*z.st.len*(1-.6*R)*(1-.22*f((Math.abs(M.bend||0)-.35)/.65,0,1)),z.CL=b(E)*(1+1.2*R)*(1+.1*z.tired),z.sd=f(z.CL/(2*z.SL),.12,.42);let F=E*S,G=z.ph;z.hit="";let J=M.hop;if(z.pre=0,z.leap){let Z=z.leap;z.sd=Z.c2/2,z.ph+=S*(1-Z.c2)/2/Z.tf,Math.floor(z.ph*2)>Z.n&&(z.leap=null,z.abs=1,z.absT=Z.tf)}else{let Z=f(z.sd*2,.05,.98),q=m(z.ph*2);if(z.abs&&q>Z&&(z.abs=0),J&&J.id!==z.did&&z.on){let j=J.d/z.size,$=m(Z-q),st=Math.max(0,Math.round(j/z.SL-$)),at=($+st)*z.SL;at>.12&&(z.SL*=f(j/at,.84,1.18)),st===0&&q<Z&&(z.pre=1,z.preT=J.tf)}z.ph+=F/(2*z.SL);let tt=m(z.ph*2);z.pre&&tt>=Z&&(z.leap={tf:J.tf,c2:Z,n:Math.floor(z.ph*2)},z.did=J.id,z.pre=0)}for(let Z of["R","L"]){let q=Z==="R"?0:.5,tt=m(z.ph+q),j=m(G+q),$=z.f[Z];tt<j&&($.g=!0,$.out=!1,$.z=w(z),$.z0=$.z,$.len=z.CL,z.hit=Z==="R"?"right":"left",z.n++),$.g&&($.z-=F,$.s=f(($.z0-$.z)/$.len,0,1),($.out||$.z<=$.z0-$.len||tt>=Math.max(z.sd,.44))&&($.g=!1,$.u0=Math.min(tt,.6)))}}let X=(z,M)=>(M*15+4*(1-p(z/.25)))*(1-p((z-.3)/.2))+(58+8*M)*Math.pow(p((z-.34)/.86),1.05);function B(z,M,S,E,R){let F=Math.atan(R||0);E-=z*(R||0);let G,J,Z,q;do G=M*t-F,J=z-a*Math.cos(G)+o*Math.sin(G)-S,Z=E-(a*Math.sin(G)+o*Math.cos(G)+.004),q=Math.hypot(J,Z),M+=.4;while(q>y&&J<0&&M<x);let tt=q>y;return q=f(q,.3,y),{th:(Math.atan2(J,Z)+Math.acos(f((n*n+q*q-s*s)/(2*n*q),-1,1)))/t,out:tt,kn:180-Math.acos(f((n*n+s*s-q*q)/(2*n*s),-1,1))/t,b:G}}function H(z,M){M=M||{};let S=z.st,E=z.v,R=Math.max(0,z.acc),F=Math.max(0,-z.acc),G=M.tired||0,J=z.on&&M.dig||0,Z=J*(1-G*.28),q=L(z),tt=z.on?p((J-.62)/.34)*(1-G*.25)*(1-.6*q):0,j=M.br||0,$=z.slope,st=z.sd,at=f(E/6.5,0,1.1),ot=m(z.ph),mt=U[0],ft=U[1],vt=S.rd||{},Dt=Yt=>u(mt[Yt],ft[Yt]+(vt[Yt]||0),z.set),Ft=z.on?p(z.t/.42):0,et=Math.cos(e*2*ot),Ct=z.on?f(.35+E/4,0,1):0,Pt=k(E*z.size,z.acc*A*z.size,M.wind==null?E*z.size:M.wind,$)+S.lean+15*q+2.2*et*at,Gt=Pt*.93-3*et*at+G*4+Z*1.5-j*2.2,yt=Math.min(Pt*.42,22)-4+G*2.5*(1+Math.sin(e*2*ot)*.8)-j*1.5*(J+G)+S.head,me=.17*Ct*S.twist*Math.cos(e*(ot-.8))*(1+R*.5+Z*.2),Jt=-me*(1.75+.95*Z+.45*tt+.4*G),Ht=z.SL/Math.max(1.2,E),K=m(ot*2),Y=f(st*2,.05,.98),ct=Ht*Y,wt=z.leap?z.leap.tf:Ht-ct,xt=z.leap?Math.sin(Math.PI*f((K-Y)/(1-Y),0,1)):0,Rt=l*wt/2,Et=.835-.085*R-.012*G,dt=(K-Y)/(1-Y)*wt,gt=Yt=>Math.min(.1,l*Yt/2*ct/Math.PI*1.1),Tt=Math.min(.05,Rt*ct/Math.PI*1.25+.006)*S.bounce*(1+G*.3),kt=p(K/Y),nt=z.pre?u(Tt,Math.max(Tt,gt(z.preT)),kt):z.abs?u(Math.max(Tt,gt(z.absT)),Tt,kt):Tt,pt=Math.sin(Math.PI*f(K/Y,0,1));z.load=z.on?K<Y?1+nt*Math.pow(Math.PI/ct,2)/l*pt:0:1;let _t=K<Y?Et-nt*pt:Et+(Rt*dt-l*dt*dt/2)*(z.leap?1:S.bounce);Pt+=3*xt,Gt-=2*xt,Ft<1&&(Pt=u(Dt("sp"),Pt,Ft),Gt=u(Dt("ch"),Gt,Ft),yt=u(Dt("hd"),yt,Ft),me=u(Dt("pt"),me,Ft),Jt=u(Dt("tw"),Jt,Ft),_t=u(Dt("Y"),_t,Ft));let bt=K<Y?Math.sin(Math.PI*K/Y):0,Bt=ot<.5?-1:1,Nt=Bt*(.022*bt*at+.03*G*Math.sin(Math.PI*K))*Ft,$t=Bt*.07*bt*at*Ft,Mt={w:-1,hy:0,ph:ot,amp:1,roll:0,pt:me,tw:Jt,pdrop:$t,px:z.on?0:z.px||0},oe=(Yt,ve)=>[Yt,-Math.cos(ve),Math.sin(ve)],jt=(25+5.6*Math.min(E,7.6))*S.knee*(1-G*.13)+R*6+Z*(19-15*q)+tt*9+$*90,zt=(52+10*Math.min(E,7.4))*S.kick*(1-G*.07)-R*24+Z*8+tt*6;for(let[Yt,ve,wn]of[["R",-1,0],["L",1,.5]]){let we=z.f[Yt],Ss=m(ot+wn),Ks=[Math.sin(ve*.05),0,Math.cos(.05)],Zs=-.03*Math.sin(Pt*t)-Math.sin(me)*r*ve,$s=_t-.03*Math.cos(Pt*t),Ke,Cn,Pn;Mt["y"+Yt]=ve*.05;let tr=Ve=>[Ks[0]*Math.cos(Ve),-Math.sin(Ve),Math.cos(Ve)];if(we.g){z.on&&(we.b=z.n<1&&Yt==="L"?u(we.b0=we.b0==null?we.b:we.b0,62,p((we.s||0)/.95)):X(we.s||0,R)+60*$*(1-p((we.s||0)/.3)));let Ve=B(we.z,we.b,Zs,$s,$);Ke=Ve.th,Cn=Ve.kn,Pn=tr(Ve.b),we.th=Ke,we.kn=Cn,we.ba=Ve.b,we.out=Ve.out&&z.on&&we.z<0,Mt["e"+Yt]=[Ks[0],$-.02,1],Mt["p"+Yt]=f(Ve.b/1.1,0,1)}else{let Ve=we.u=f((Ss-(we.u0||0))/(1-(we.u0||0)),0,1),Q=.17*Ct*S.twist*Math.cos(e*(wn-.8+(ve<0,0)))*(1+R*.5),it=B(w(z),X(0,R)+60*$,-.03*Math.sin(Pt*t)-Math.sin(Q)*r*ve,Et-.03,$),ut={th:we.th,kn:we.kn};if(ut.th==null){let ae=B(we.z,we.b,Zs,$s,$);ut.th=we.th=ae.th,ut.kn=we.kn=ae.kn}let lt=Math.max(jt,it.th+8),ht=Math.max(zt,ut.kn+10);Ke=d([[-.1,ut.th+7],[0,ut.th],[.1,ut.th+1-6*tt],[.3,u(ut.th,lt,.36-.05*tt)],[.55,lt*.94],[.68,lt],[.84,u(lt,it.th,.45)],[1,it.th],[1.1,it.th-9]],Ve),Cn=d([[-.1,ut.kn-4],[0,ut.kn],[.14,u(ut.kn,ht,.6-.12*tt)],[.36,ht],[.56,ht*.9],[.76,u(ht,it.kn,.55)],[.92,Math.max(9,u(ht,it.kn,.97))],[1,it.kn],[1.1,it.kn+6]],Ve),xt&&(Ss>.5?(Ke+=20*xt,Cn=Math.max(8,Cn-6*xt)):(Ke-=9*xt,Cn+=16*xt));let It=we.ba==null?we.b*t:we.ba,Xt=it.b,Lt=.045*Math.sin(Math.PI*f(Ve,0,1)),Ut=0,Kt,Zt;do{let ae=(Ke-Cn)*t,qt=ae+(88-36*Math.exp(-Ve*9))*t;Pn=v(v([Ks[0]*.8,-Math.cos(qt),Math.sin(qt)],tr(It),1-p(Ve/.22)),tr(Xt),p((Ve-.66)/.34)),Zt=v([Ks[0],$-.02,1],Pn,p(Ve/.16));let ce=$s-n*Math.cos(Ke*t)-s*Math.cos(ae),Ne=Math.hypot(Pn[0],Pn[2]),Se=-o*Ne*(Pn[2]<0?-1:1);Kt=Math.min(ce+Se-c*Pn[1],ce+Se+a*Pn[1],ce+Se+a*Pn[1]+h*Zt[1])-Lt-$*(Zs+n*Math.sin(Ke*t)+s*Math.sin(ae)),Kt<0&&(Ke+=Math.min(3,-Kt*90),Cn+=Math.min(6,-Kt*180))}while(Kt<-.001&&++Ut<14);Mt["p"+Yt]=.2,Mt["e"+Yt]=Zt}Mt["d"+Yt]=Pn,Mt["t"+Yt]=oe(-ve*.05+ve*.03*G,Ke*t),Mt["s"+Yt]=oe(-ve*.015,(Ke-Cn)*t);let es=Math.cos(e*(Ss-.29)),Xn=es*(1+.3*Z*(1-es*es)),Ts=-ve*(M.bend||0),Es=(14+26*at+R*15+Z*25+tt*12)*S.arm*(1-G*.16)*(Ts>0?1+.22*Ts:1+.32*Ts),Kr=O(z,Yt),Ii=-13-27*q+Es*(1-.24*q)*Xn+(Xn>0?3:0)-4*Z,er=93+S.elbow+(11+24*Z)*Math.max(0,Xn)+11*Math.min(0,Xn)-14*Math.exp(-Math.pow((Xn+.1)/.35,2))-G*6-Z*10*Math.max(0,-Xn),Zr=.16+.12*Math.max(0,-Xn)+G*.16+S.out+.12*Math.max(0,Ts)+.2*xt,nr=z.on?p(z.t/.3):0;Ii=u(Kr[0],Ii,nr),Zr=u(Kr[1],Zr,nr),er=u(Kr[2],er,nr);let ia=(Ii+er)*t;Ii*=t,Mt["a"+Yt]=[ve*Zr,-Math.cos(Ii),Math.sin(Ii)],Mt["f"+Yt]=[-ve*u(.05,.42,f(.5+Xn*.5,0,1))*u(.3,1,nr),-Math.cos(ia),Math.sin(ia)],Mt["g"+Yt]=Xn*.03*at}return Mt.br=j*.9+G*.7+J*.25,Mt.lo=-_t,Mt.sp=[Nt,Math.cos(Pt*t),Math.sin(Pt*t)],Mt.ch=[-Nt*.7+(M.turn||0),Math.cos(Gt*t),Math.sin(Gt*t)],Mt.hd=[Nt*.3+Math.sin(e*ot)*(.03*G+.05*G*J),Math.cos(yt*t),Math.sin(yt*t)],Mt}let O=(z,M)=>U[0].arm["a"+M].map((S,E)=>u(S,U[1].arm["a"+M][E]+(z.st.rd&&E!==1?E?z.st.rd.el||0:(M==="L"?-1:1)*(z.st.rd.arm||0):0),z.set));i.LightStride={create:W,stand:P,go:I,step:V,pose:H,STYLE:g,AMAX:A,stepLen:T,contact:b,lean:k},typeof gl<"u"&&gl.exports&&(gl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var tp=Wn((xS,xl)=>{(function(i){"use strict";let t={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},o=l=>r[l]||(r[l]=Int8Array.from(typeof atob=="function"?atob(t[l][1]):Buffer.from(t[l][1],"base64").toString("binary"),c=>c.charCodeAt(0)));function a(l,c){let h=o(l),f=t[l][0],u=Math.max(0,Math.min(f-1.001,c*t[l][2])),p=Math.floor(u),m=u-p,_=d=>(h[p*s+d]+(h[(p+1)*s+d]-h[p*s+d])*m)/126,v={pL:0,pR:0};return e.forEach((d,g)=>{v[d]=[_(g*3),_(g*3+1),_(g*3+2)]}),n.forEach((d,g)=>{v[d]=_(e.length*3+g)*2}),v}i.LightActs={at:a,secs:l=>t[l][0]/t[l][2]},typeof xl<"u"&&xl.exports&&(xl.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var ep=Wn((yS,yl)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(d,g)=>Object.assign({},g==="body"?t:g==="wear"?n:e,(s[d]||{})[g]);function o(d,g){let T=Math.pow(d.H/159,.35),b=g.leftUpperLeg[1],A=g.leftFoot[1],y=g.leftLowerLeg[1],x=g.neck[1],C=g.head[1],D=(d.H/100-T*(1.59-C)-A*T)/((y-A)*d.leg*d.shin+(b-y)*d.leg+(x-b)*d.tor+(C-x)*d.nk),U=(T+D)/2,W={hips:[D*d.hi*1.045,D*d.tor,D*(1+(d.hi-1)*.8)],spine:[D*d.wa*1.03,D*d.tor,D*(1+(d.wa-1)*.9)],chest:[D*(d.wa+d.ch)/2*1.05,D*d.tor,D*d.ch*1.05],upperChest:[D*d.ch*1.05,D*d.tor,D*d.ch*1.05],neck:[D*(1+(d.ch-1)*.4),D*d.nk,D],head:[T,T,T]};for(let P of["left","right"])W[P+"Shoulder"]=[D*(1+(d.sh-d.ch)*2.2+(d.ch-1)),D,D],W[P+"UpperArm"]=[D*d.arm,D*d.gA,D*d.gA],W[P+"LowerArm"]=[D*d.arm,D*d.gF,D*d.gF],W[P+"Hand"]=[U,U,U],W[P+"UpperLeg"]=[D*d.gT,D*d.leg,D*d.gT],W[P+"LowerLeg"]=[D*d.gC,D*d.leg*d.shin,D*d.gC],W[P+"Foot"]=W[P+"Toes"]=[T,T,T];return W}let a=(d,g,T)=>{let b=o(r(d,"body"),g),A=g.leftUpperLeg[1],y=g.leftLowerLeg[1],x=g.leftFoot[1];return((A-y)*b.leftUpperLeg[1]+(y-x)*b.leftLowerLeg[1]+x*b.leftFoot[1])/A/T};function l(d,g,T,b,A){let y=o(r(d,"body"),b),x=a(d,b,A),C=g.length,D={},U=[],W=[];g.forEach((H,O)=>{D[H]=O,U[O]=T[H]==null?-1:D[T[H]],W[O]=y[H].map(z=>z/A)});let P=g.map(H=>b[H]),I=g.map(()=>[0,0,0]),k=["left","right"].map(H=>({u:D[H+"UpperLeg"],l:D[H+"LowerLeg"],f:D[H+"Foot"],t:D[H+"Toes"],b:[b[H+"Toes"][0],0,b[H+"Toes"][2]]})),w=(H,O,z)=>{let M=O*12,S=[0,0,0];for(let E=0;E<3;E++)S[E]=H[M+E*4]*z[0]+H[M+E*4+1]*z[1]+H[M+E*4+2]*z[2]+H[M+E*4+3];return S},L=(H,O,z)=>{let M=O*12,S=P[O];for(let E=0;E<3;E++)H[M+E*4+3]=z[E]-(H[M+E*4]*S[0]+H[M+E*4+1]*S[1]+H[M+E*4+2]*S[2])},N=(H,O,z,M)=>{let S=O*12,E=z[1]*M[2]-z[2]*M[1],R=z[2]*M[0]-z[0]*M[2],F=z[0]*M[1]-z[1]*M[0],G=z[0]*M[0]+z[1]*M[1]+z[2]*M[2],J=1/(1+G),Z=[G+E*E*J,E*R*J-F,E*F*J+R,E*R*J+F,G+R*R*J,R*F*J-E,E*F*J-R,R*F*J+E,G+F*F*J];for(let q=0;q<3;q++){let tt=H[S+q],j=H[S+4+q],$=H[S+8+q];for(let st=0;st<3;st++)H[S+st*4+q]=Z[st*3]*tt+Z[st*3+1]*j+Z[st*3+2]*$}},V=(H,O)=>[H[0]-O[0],H[1]-O[1],H[2]-O[2]],X=H=>Math.hypot(H[0],H[1],H[2]),B=H=>{let O=X(H)||1;return[H[0]/O,H[1]/O,H[2]/O]};return H=>{let O=k.map(S=>w(H,S.u,P[S.u])),z=k.map(S=>w(H,S.f,S.b));for(let S=0;S<C;S++){let E=S*12,R=U[S],F=P[S],G=I[S];if(R<0){let J=w(H,S,F);G[0]=J[0],G[1]=J[1],G[2]=J[2]}else{let J=R*12,Z=P[R];for(let q=0;q<3;q++)G[q]=I[R][q]+H[J+q*4]*(F[0]-Z[0])+H[J+q*4+1]*(F[1]-Z[1])+H[J+q*4+2]*(F[2]-Z[2])}for(let J=0;J<3;J++)for(let Z=0;Z<3;Z++)H[E+J*4+Z]*=W[S][Z];L(H,S,G)}let M=[0,1,2].map(S=>(x*(O[0][S]+O[1][S])-I[k[0].u][S]-I[k[1].u][S])/2);for(let S=0;S<C;S++)for(let E=0;E<3;E++)I[S][E]+=M[E],H[S*12+E*4+3]+=M[E];return k.forEach((S,E)=>{let R=I[S.u],F=I[S.l],G=I[S.f],J=w(H,S.f,S.b),Z=X(V(F,R)),q=X(V(G,F)),tt=[0,1,2].map(et=>x*z[E][et]+G[et]-J[et]),j=V(tt,R),$=Math.min(X(j),(Z+q)*.9998),st=B(j),at=V(F,R),ot=at[0]*st[0]+at[1]*st[1]+at[2]*st[2],mt=B(at.map((et,Ct)=>et-st[Ct]*ot)),ft=(Z*Z+$*$-q*q)/(2*$),vt=Math.sqrt(Math.max(0,Z*Z-ft*ft)),Dt=R.map((et,Ct)=>et+st[Ct]*ft+mt[Ct]*vt),Ft=R.map((et,Ct)=>et+st[Ct]*$);N(H,S.u,B(V(F,R)),B(V(Dt,R))),N(H,S.l,B(V(G,F)),B(V(Ft,Dt))),L(H,S.u,R),L(H,S.l,Dt);for(let et of[S.f,S.t])for(let Ct=0;Ct<3;Ct++)H[et*12+Ct*4+3]+=Ft[Ct]-G[Ct]}),H}}let c=d=>{let g=Math.hypot(d[0],d[1],d[2])||1;return[d[0]/g,d[1]/g,d[2]/g]},h=(d,g,T)=>c(d.map((b,A)=>b+(g[A]-b)*T));function f(d,g){let T=r(g,"move"),b=Object.assign({},d),A=Math.PI/180;for(let[C,D]of[["L",1],["R",-1]])b["a"+C]=h([D*.2,-.97,.05],d["a"+C],T.arm),b["f"+C]=h([D*.05,-.96,.27],d["f"+C],T.arm);b.sp=h([0,1,0],d.sp,T.body),b.ch=h([0,1,0],d.ch,T.body),b.hy=(d.tw||0)+((d.hy||0)-(d.tw||0))*T.turn;let y=T.head*A,x=b.hy;b.hd=c(d.hd.map((C,D)=>C+[Math.sin(x),0,Math.cos(x)][D]*Math.tan(y)));{let C=Math.hypot(b.hd[0],b.hd[2]),D=Math.atan2(C,b.hd[1]),U=26*A,W=U*Math.tanh(D/U),P=C>1e-4?Math.sin(W)/C:0;b.hd=[b.hd[0]*P,Math.cos(W),b.hd[2]*P]}return b}let u=d=>Math.atan2(Math.sin(d),Math.cos(d)),p=(d,g,T)=>{let b=Object.assign({},d);for(let A in g){let y=g[A],x=d[A];b[A]=Array.isArray(y)?Array.isArray(x)?c(x.map((C,D)=>C+(y[D]-C)*T)):y:typeof x=="number"||x==null?(x||0)+(A==="hy"||A==="pt"||A==="tw"?u(y-(x||0)):y-(x||0))*T:y}return b},m={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},_=null;function v(d,g,T){let b=i.LightActs,A=r(g,"move"),y=b.secs("wait"),x=1.6,C=(T*A.tempo+40-A.late)%(y+x),D=Math.min(1,C/1.2,Math.max(0,y-C)/1.2);if(D<=0)return d;let U=D*D*(3-2*D),W=b.at("wait",C),P=Object.assign({},d);_=_||b.at("wait",0);for(let I in m){let k=U*m[I]*(I==="sp"||I==="ch"?A.body:I==="hd"?1:A.arm);P[I]=c(d[I].map((w,L)=>w+(W[I][L]-_[I][L])*k))}return P.hy=(d.hy||0)+.5*Math.tanh(u(W.hy-_.hy)*A.turn/.5)*U,P.tw=(d.tw||0)+u(W.tw-_.tw)*U*A.body*.6,P}i.LightPeople={TABLE:s,get:r,scales:o,legs:a,shaper:l,move:f,blend:p,sway:v},typeof yl<"u"&&yl.exports&&(yl.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var np=Wn((vS,vl)=>{(function(i){"use strict";let e=Math.PI*2,n=(d,g,T)=>Math.max(g,Math.min(T,d)),s=d=>(d=n(d,0,1),d*d*(3-2*d)),r=["L","R"],o={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},a=d=>({o:d,x:[[0,-d.l,0],[0,-2*d.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),l=(d,g)=>({wear:g||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:a(Object.assign({},o.hair,{l:o.hair.l*(d||1)})),cloth:a(o.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),c=(d,g)=>{let T=Math.cos(g),b=Math.sin(g),A=d[1]*T-d[2]*b;d[2]=d[1]*b+d[2]*T,d[1]=A};function h(d,g,T,b){let A=Math.max(1,Math.ceil(b/.006)),y=b/A,x=e*o.f,C=g.on&&g.v>.8?n(g.load,0,4)-1:0,D=g.tired||0;for(let k=0;k<A;k++)d.sv+=(C*9.8-x*x*d.s-2*o.z*(1-D*.3)*x*d.sv)*y,d.s+=d.sv*y,d.h+=(d.s-d.h)*(1-Math.exp(-y/.045));let U=Math.PI/180,W=n(d.s,-.035,.045),P=n(d.h,-.035,.045),I=1+D*.4;c(T.ch,W*o.chest*I*U),c(T.hd,P*o.nod*I*U);for(let k of r)T["f"+k][1]-=W*o.arm;return d.br=-W*o.sh,T}function f(d,g,T,b,A){let y=d.o,x=y.l;d.a||(d.a=g.slice());let C=Math.max(1,Math.ceil(A/.008)),D=A/C,U=d.a,W=0;for(let P=0;P<3;P++)W=Math.max(W,Math.abs(g[P]-U[P]));if(W>.5){d.a=g.slice();return}d.w||(d.w=d.x.map(P=>P.map((I,k)=>I+U[k])));for(let P=1;P<=C;P++){let I=g.map((w,L)=>U[L]+(w-U[L])*P/C),k=I;for(let w=0;w<2;w++){let L=d.w[w],N=d.v[w],V=L.slice();for(let B=0;B<3;B++){let H=I[B]-(B===1?x*(w+1):0),O=(B===1?-9.8:0)+T[B]*y.drag*(1+w*.35)-b[B]-y.c*N[B]-y.k*(L[B]-H);N[B]+=O*D,L[B]+=N[B]*D}let X=Math.hypot(L[0]-k[0],L[1]-k[1],L[2]-k[2])||1;if(X>x)for(let B=0;B<3;B++)L[B]=k[B]+(L[B]-k[B])*x/X;for(let B=0;B<3;B++)N[B]=n((L[B]-V[B])/D,-9,9);k=L}}d.a=g.slice();for(let P=0;P<2;P++)for(let I=0;I<3;I++)d.out[P][I]=d.w[P][I]-g[I]+(I===1?x*(P+1):0)}let u=(d,g)=>d>0?g*Math.tanh(d/g):d;function p(d,g,T){d.out.forEach((b,A)=>{let y=d.o.l/.17*(A+1),x=b[0]*g+b[2]*T,C=b[0]*T-b[2]*g,D=u(x,.022*y),U=Math.sign(C)*u(Math.abs(C),.055*y);b[0]=D*g+U*T,b[2]=D*T-U*g,b[1]=u(b[1],.03*y+.6*Math.max(0,-D))})}let m={max:.075,half:45,idle:1.1,wave:[3,3.2]};function _(d,g,T,b){let A=Math.max(T,m.idle),y=Math.hypot(g[0],g[2]),x=Math.min(1,b*6),C=d.flow;if(y>.05){C[0]+=(g[0]/y-C[0])*x,C[1]+=(g[2]/y-C[1])*x;let U=Math.hypot(C[0],C[1])||1;C[0]/=U,C[1]/=U}C[2]=(C[2]+b*(m.wave[0]+m.wave[1]*A)/Math.sqrt(d.wear.topW))%(e*100);let D=U=>m.max*A*A/(A*A+m.half*U);d.flap[0]+=(D(d.wear.topW)-d.flap[0])*x,d.flap[1]+=(D(d.wear.legW)*.8-d.flap[1])*x,d.flap[2]=n(d.cloth.out[1][1]*.4,-.02,.025)/d.wear.topW}function v(d,g,T,b,A,y){if(!A)return d;let x=g.v*(g.size||1),C=Math.sin(b),D=Math.cos(b),U=g.wf==null?x:g.wf,W=g.ws||0,P=Math.hypot(U,W),I=P*U,k=P*W,w=[-C*I+D*k,.1*I,-D*I-C*k],L=(g.acc||0)*5.4,N=g.al||0,V=[C*L+D*N,0,D*L-C*N],X=d.tm=(d.tm||Math.random()*9)+A,B=P*P*.055*(Math.sin(X*31)+.6*Math.sin(X*47+1));if(w[1]+=B,w[0]+=D*B*.6,w[2]-=C*B*.6,f(d.hair,T.hea,w,V,A),p(d.hair,C,D),f(d.cloth,T.pel,w,V,A),_(d,w,P,A),y===0)return d;let H=g.tired||0,O=g.slope||0,z=n(g.load||0,0,4)/3.4,M=g.on&&x>.5?1:0;return r.forEach((S,E)=>{let R=g.f[S],F=R.g&&M,G=R.s||0,J=R.u||0,Z=d.act[S],q=d.sh[S],tt=(mt,ft,vt)=>s((vt-mt)/(ft-mt)),j=1+.3*Math.max(0,g.acc),$=M?F?[z*(1.05-tt(.4,.95,G))*j+Math.max(0,-O)*2.5,.6*(1-tt(.1,.6,G)),z*(.35+.75*tt(.15,.55,G))*j+Math.max(0,O)*2.5]:[.3*tt(.6,.85,J)+.2*(1-tt(.1,.4,J)),.85*tt(.6,.85,J),.35*tt(.8,1,J)]:[g.set*.6,g.set*.3,g.set*.6];for(let mt=0;mt<3;mt++){let ft=n($[mt],0,1.15);Z[mt]+=(ft-Z[mt])*(1-Math.exp(-A/(ft>Z[mt]?.022:.05)))}if(F&&!d.was[S]){let mt=o.shake[2]*n(x/6.5,0,1.2)*(1+H*.25-O*2);q[1]-=mt,q[3]-=mt*.8}d.was[S]=F;let st=Math.max(1,Math.ceil(A/.004)),at=A/st;for(let mt=0;mt<st;mt++)for(let ft of[0,2]){let vt=ft?Z[2]:Math.max(Z[0],Z[1]),Dt=e*(o.shake[0]+4*vt);q[ft+1]+=(-Dt*Dt*q[ft]-2*(o.shake[1]+.2*vt)*Dt*q[ft+1])*at,q[ft]+=q[ft+1]*at}let ot=y??1;for(let mt=0;mt<3;mt++){let ft=d.mu[E*4+mt],vt=q[mt===2?2:0]*ot;ft[0]=o.bulge[mt]*Z[mt]*ot,ft[1]=C*vt*-.35,ft[2]=vt,ft[3]=D*vt*-.35}}),d}i.LightWeight={create:l,body:h,soft:v,P:o,F:m},typeof vl<"u"&&vl.exports&&(vl.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var ip=Wn((MS,Ml)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,o=.07,a=.098,l=.052,c=(n+s)*.999,h=.62,f=(C,D,U)=>Math.max(D,Math.min(U,C)),u=(C,D,U)=>C+(D-C)*U,p=C=>(C=f(C,0,1),C*C*(3-2*C)),m=C=>(C%1+1)%1;function _(C,D){let U=0;for(;U<C.length-2&&C[U+1][0]<=D;)U++;let W=C[U],P=C[U+1],I=C[U-1]||[2*W[0]-P[0],W[1]],k=C[U+2]||[2*P[0]-W[0],P[1]],w=P[0]-W[0],L=f((D-W[0])/w,0,1),N=(P[1]-I[1])/(P[0]-I[0])*w,V=(k[1]-W[1])/(k[0]-W[0])*w,X=L*L,B=X*L;return(2*B-3*X+1)*W[1]+(B-2*X+L)*N+(-2*B+3*X)*P[1]+(B-X)*V}let v={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},d=C=>.36+.24*C,g=(C,D)=>({ph:.1,k:0,v:0,SL:.6,size:D||1,st:Object.assign({},v,C),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function T(C,D,U,W){D=Math.max(0,D)/C.size,C.v=D,C.k+=((D>.12?1:0)-C.k)*(1-Math.exp(-U/.22)),C.slope+=((W||0)-C.slope)*(1-Math.exp(-U/.3)),C.SL=d(D)*C.st.len*(1-.5*Math.abs(C.slope));let P=C.ph;C.ph+=D*U/(2*C.SL),C.hit="";for(let[I,k]of[["right",0],["left",.5]])m(C.ph+k)<m(P+k)&&(C.hit=I)}let b=C=>C<.09?-17*(1-p(C/.09)):C<.36?0:52*Math.pow(p((C-.36)/.36),1.15);function A(C,D){let U=D*t;return U<0?[C-l+l*Math.cos(U)+o*Math.sin(U),o*Math.cos(U)-l*Math.sin(U)]:[C+a-a*Math.cos(U)+o*Math.sin(U),a*Math.sin(U)+o*Math.cos(U)]}function y(C,D,U,W){let P=C-U,I=W-D,k=Math.hypot(P,I);return k=f(k,.3,c),{th:(Math.atan2(P,I)+Math.acos(f((n*n+k*k-s*s)/(2*n*k),-1,1)))/t,kn:180-Math.acos(f((n*n+s*s-k*k)/(2*n*s),-1,1))/t}}function x(C,D){let U=C.st,W=C.k,P=m(C.ph),I=2*C.SL,k=C.slope,w=Math.cos(e*P),L=D||0,N=u(.862,.853+.021*U.bounce*Math.cos(e*2*(P-.31))-Math.max(0,k)*.05,W),V=.085*U.twist*W*Math.cos(e*(P-.98)),X=-V*.9,B=U.sp+2.2*W+k*40,H=B*.6-1.2*L,O=-.017*W*Math.sin(e*(P+0)),z=.05*W*Math.sin(e*(P-.04)),M={w:-1,hy:0,ph:P,amp:1,roll:0,pt:V,tw:X,pdrop:-z,px:0},S=(G,J)=>[G,-Math.cos(J),Math.sin(J)],E=N-.03,R=.5*h*I*.98;C.load=1;for(let[G,J,Z]of[["R",-1,0],["L",1,.5]]){let q=m(P+Z),tt=-Math.sin(V)*r*J-.03*Math.sin(B*t),j=C.f[G],$,st,at,ot=et=>{let Ct=b(et),Pt=A(R-et*I-.035,Ct),Gt=k*Pt[0];return Object.assign(y(Pt[0],Pt[1]+Gt,tt,E),{b:Ct})};if(j.g=q<h,q<h){let et=ot(q);$=et.th,st=et.kn,at=et.b,j.s=q/h}else{let et=(q-h)/(1-h),Ct=ot(h),Pt=ot(h-.03),Gt=ot(0),yt=A(R-.035,-17),me=(Ct.kn-Pt.kn)/.03*(1-h),Jt=(Ct.th-Pt.th)/.03*(1-h),Ht=Math.max(60,Ct.kn+14)+Math.max(0,k)*90;st=_([[-.12,Ct.kn-me*.12],[0,Ct.kn],[.32,Ht],[.55,Ht*.78],[.8,u(Ht,Gt.kn,.72)],[1,Gt.kn],[1.1,Gt.kn+2]],et),$=_([[-.12,Ct.th-Jt*.12],[0,Ct.th],[.32,u(Ct.th,Gt.th+6,.62)],[.62,Gt.th+6+Math.max(0,k)*60],[.85,Gt.th+3],[1,Gt.th],[1.1,Gt.th-2]],et),at=u(u(Ct.b,4,p(et/.5)),-17,p((et-.45)/.5)),j.s=1,j.u=et}let mt=y(-.02+J*.012,o,tt,E);$=u(mt.th,$,W),st=u(mt.kn,st,W),at=u(0,at,W);let ft=at*t-Math.atan(k)*(q<h?1:.5);M["t"+G]=S(J*u(.03,-.045,W)-O*.4,$*t),M["s"+G]=S(J*-.012*W-O*.4,($-st)*t),M["d"+G]=[Math.sin(J*.09)*Math.cos(ft),-Math.sin(ft),Math.cos(ft)];{let et=q<h?1-p((at-2)/-6):1-p((q-h)/.12),Ct=M["d"+G];M["e"+G]=[u(Ct[0],J*.09,et),u(Ct[1],k,et),u(Ct[2],1,et)]}M["p"+G]=0,M["y"+G]=J*.09;let vt=Math.cos(e*(q-.52)),Dt=(vt>0?17:21)*vt*U.arm*W-3,Ft=14+U.elbow+(vt>0?17:5)*vt*W*U.arm+3;M["a"+G]=[J*(.15+U.out),-Math.cos(Dt*t),Math.sin(Dt*t)],M["f"+G]=[J*-.02,-Math.cos((Dt+Ft)*t),Math.sin((Dt+Ft)*t)],M["g"+G]=.01*vt*W}M.br=L*.35,M.lo=-N,M.sp=[O,Math.cos(B*t),Math.sin(B*t)],M.ch=[-O*.9,Math.cos(H*t),Math.sin(H*t)];let F=U.hd+1.2*W*Math.cos(e*2*(P-.1));return M.hd=[O*.3,Math.cos(F*t),Math.sin(F*t)],M}i.LightGait={create:g,step:T,pose:x,stepLen:d,SD:h},typeof Ml<"u"&&Ml.exports&&(Ml.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Go=Wn((RS,Sl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof Sl<"u"&&Sl.exports,s=n?pl():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function o(w,L){let N=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(w,L)}finally{Object.assign(s.L,N)}}let a=(w,L,N)=>Math.max(L,Math.min(N,w)),l=(w,L,N)=>w+(L-w)*N,c=w=>(w=a(w,0,1),w*w*(3-2*w)),h=w=>(w%1+1)%1,f=(w,L)=>1-Math.exp(-w/L);function u(w,L,N,V,X){let B=2/V,H=B*X,O=1/(1+H+.48*H*H+.235*H*H*H),z="~"+L,M=w[L]-N,S=((w[z]||0)+B*M)*X;w[z]=((w[z]||0)-B*S)*O,w[L]=N+(M+S)*O}let p=(w,L,N)=>w.map((V,X)=>V+L[X]*(N??1)),m=(w,L)=>w.map((N,V)=>N-L[V]),_=(w,L)=>w[0]*L[0]+w[1]*L[1]+w[2]*L[2],v=w=>Math.hypot(w[0],w[1],w[2]),d=w=>{let L=v(w)||1;return w.map(N=>N/L)},g=(w,L)=>[w[1]*L[2]-w[2]*L[1],w[2]*L[0]-w[0]*L[2],w[0]*L[1]-w[1]*L[0]],T=(w,L,N)=>w.map((V,X)=>V+(L[X]-V)*N);function b(w,L){L=h(L);let N=w.length,V=N-1;for(let j=0;j<N;j++)w[j][0]<=L&&(V=j);L<w[0][0]&&(V=N-1);let X=j=>{let $=Math.floor(j/N),st=w[(j%N+N)%N];return[st,st[0]+$]},[B,H]=X(V),[O,z]=X(V+1),[M,S]=X(V-1),[E,R]=X(V+2),F=L<H?L+1:L,G=z-H,J=(F-H)/G,Z=J*J,q=Z*J,tt=[];for(let j=1;j<B.length;j++){let $=(B[j]-M[j])/(H-S),st=(O[j]-B[j])/G,at=(E[j]-O[j])/(R-z),ot=(vt,Dt,Ft,et)=>vt*Dt<=0?0:(Ft+et)*3/((2*et+Ft)/vt+(et+2*Ft)/Dt),mt=ot($,st,H-S,G)*G,ft=ot(st,at,G,R-z)*G;tt.push((2*q-3*Z+1)*B[j]+(q-2*Z+J)*mt+(-2*q+3*Z)*O[j]+(q-Z)*ft)}return tt}function A(w,L,N,V,X){let B=m(L,w),H=d(B),O=a(v(B),Math.abs(N-V)+.02,(N+V)*.9995),z=(N*N+O*O-V*V)/(2*N*O),M=Math.sqrt(Math.max(0,1-z*z)),S=d(m(X,H.map(G=>G*_(X,H)))),E=p(H.map(G=>G*z),S,M),R=E.map(G=>G*N),F=H.map(G=>G*O);return[E,d(m(F,R))]}let y=(w,L,N)=>{let V=[Math.cos(L),N||0,-Math.sin(L)];return d(m(V,w.map(X=>X*_(w,V))))};function x(w,L,N){let V=d(w.sp),X=d(w.ch),B=y(X,w.tw||0,-(w.pdrop||0)*.5),H=g(B,X),O=Math.max(0,N[1]+.25);return p(p(p(p(V.map(z=>z*r.lo),X,r.up),B,(r.sh-O*.022)*L),X,-.034+O*.05+(w.br||0)*.02),H,w[L>0?"gL":"gR"]||0)}function C(w,L){let N=d([Math.cos(w.pt||0),w.pdrop||0,-Math.sin(w.pt||0)]);return p(N.map(V=>V*r.hip*L),d(w.sp),-.03)}function D(w,L,N,V){let X=d(m(N,[L*.15,.35,0])),B=X;for(let H=0;H<4;H++)[X,B]=A(x(w,L,X),N,r.ua,r.fa,V);return[X,B]}function U(w,L,N){if(N<=0)return w;if(N>=1)return L;let V=Object.assign({},w);for(let X in L){let B=w[X],H=L[X];V[X]=Array.isArray(H)?Array.isArray(B)?d(T(B,H,N)):H:typeof H=="number"?l(typeof B=="number"?B:H,H,N):H}return V}let W=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,P=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function I(w){let L=w.size||1,N=w.off||[0,0,0],V=w.tip||0,X=w.bank||0,B=Math.atan(w.slope||0),H=w.yaw||0,O=w.at||[0,0,0],z=Math.cos(V),M=Math.sin(V),S=Math.cos(X),E=Math.sin(X),R=Math.cos(B),F=Math.sin(B),G=Math.cos(H),J=Math.sin(H),Z=q=>{let[tt,j,$]=q;return[j,$]=[j*z-$*M,j*M+$*z],[tt,j]=[tt*S+j*E,j*S-tt*E],[j,$]=[j*R+$*F,$*R-j*F],[tt*G+$*J,j,$*G-tt*J]};return{dir:Z,pt:q=>p(Z([(q[0]+N[0])*L,(q[1]+N[1])*L,(q[2]+N[2])*L]),O)}}function k(w,L){let N=o({q:w,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let X in N)V[X]=P.test(X)?L.pt(N[X]):W.test(X)?L.dir(N[X]):N[X];return V}i.TriCore={D:t,TAU:e,L:r,clamp:a,mix:l,ss:c,cyc:h,ease:f,soft:u,add:p,sub:m,dot:_,len:v,norm:d,cross:g,lerp:T,loop:b,reach:A,arm:D,hip:C,shoulder:x,blend:U,frame:I,place:k,joints:o},n&&(Sl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var up=Wn((CS,Tl)=>{(function(i){"use strict";let t=typeof Tl<"u"&&Tl.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},o={frame:1,muU:1,muL:1,fat:1,low:0},a=51.5,l=159,c=(A,y)=>{let x=n[y],C=A.frame*A.frame,D=r[y]?A.muU:A.muL,U=Math.max(.25,A.fat*(1+A.low*s[y]));return[x[0]*C,x[1]*D,x[2]*U,x[3]*(.75+.25*C)]},h=A=>A.reduce((y,x)=>y+x,0),f=A=>A[0]*e.bone+A[1]*e.mus+A[2]*e.fat+A[3]*e.org,u=A=>{A=Object.assign({},o,A);let y={};for(let x in n)y[x]=Math.sqrt(h(c(A,x))/h(n[x]))*(x==="hi"&&A.pel||1);return y},p={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},m={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},_={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},v=[.4151,.5754,.4559,.3612,.4416];function d(A){A=Object.assign({H:l,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},o,A);let y=A.H/l,x={nk:1,tor:A.tor,arm:A.arm,leg:A.leg,shin:A.leg*A.shin},C={},D=[0,0,0,0],U=0,W=0,P=m[A.sex],I=_[A.sex]||v;for(let M in p){let[S,E,R]=p[M],F=P?P[M]:S,G=E?E.split(" "):null,J=G?G.map($=>c(A,$)):[[.15,.25,.12,.48]],Z=G?G.map($=>n[$]):J,q=h(Z.map(f)),tt=(M==="head"?Math.pow(y,1.05):y*y*y)*x[R]*(M==="trunk"?.6+.4*A.sh:1),j=a*F/100*tt*h(J.map(f))/q;C[M]=j,U+=j,[e.bone,e.mus,e.fat,e.org].forEach(($,st)=>{let at=a*F/100*tt*h(J.map(ot=>ot[st]))*$/q;D[st]+=at,st===1&&(M==="thigh"||M==="shank")&&(W+=at)})}let k=.353*A.leg,w=.415*A.leg*A.shin,L=.101,N=.47*A.tor,V=A.H/100/(1.59+(k+w-.768)+(N-.47)),X=(L+w+k)*V,B=X+N*V,H={head:B+.17*V,trunk:B-I[0]*(N+.03)*V,upperArm:B-(.05+I[1]*.22*A.arm)*V,foreArm:B-(.05+.22*A.arm+I[2]*.215*A.arm)*V,hand:B-(.05+.435*A.arm+.05)*V,thigh:X-I[3]*k*V,shank:(L+w*(1-I[4]))*V,foot:.04},O=0;for(let M in C)O+=C[M]*H[M];let z=W/(.55*y);return{mass:U,height:A.H/100,bmi:U/Math.pow(A.H/100,2),com:O/U,leg:X,radius:.19*y*A.sh,fat:D[2]/U,muscle:D[1]/U,power:z/U,parts:C,tissue:{bone:D[0],muscle:D[1],fat:D[2],other:D[3]}}}let g=d({}).power,T=A=>{let y=d(A);return y.power/=g,y},b={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:o,girths:u,body:T,MADE:b,DEN:e},t&&(Tl.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var fp=Wn((PS,El)=>{(function(i){"use strict";let t=typeof El<"u"&&El.exports,e=t?Go():i.TriCore,{clamp:n,cyc:s,loop:r,ss:o}=e,a=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],l=a.length,c=.37,h={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},f=3.2,u=(T,b)=>T<b?T/b*c:c+(T-b)/(1-b)*(1-c),p=(T,b,A)=>r(h[T],u(s(b),A))[0]/f,m=()=>({act:{L:new Float32Array(l),R:new Float32Array(l)},a0:{L:0,R:0}});function _(T,b,A,y){y=y||{};let x=b.v*(b.size||1),C=b.on&&x>.5?o((x-.5)/1.8):0,D=n(.62+.13*x,.6,1.5)*.92,U=n((y.acc||0)/4,-1,1),W=y.slope||0;for(let[P,I]of[["R",0],["L",.5]]){let k=s(b.ph+I),w=b.sd||.3,L=k>.8||k<.2?D:.55+.45*D,N=T.act[P],V=z=>p(z,k,w)*L,X=Math.cos(e.TAU*(k-.29)),B=-Math.sin(e.TAU*(k-.29)),H=k<w?Math.sin(Math.PI*k/w):0,O=[V("glut")*(1+.4*Math.max(0,U)+2.5*Math.max(0,W)),V("quad")*(1+.35*Math.max(0,-U)+1.5*Math.abs(W)),V("ham")*(1+.3*Math.max(0,U)),V("calf")*(1+.35*Math.max(0,U)+1.8*Math.max(0,W)),V("shin"),V("psoas")*(1+.3*Math.max(0,U)),.12+.38*D*Math.max(0,B-.3*X),.12+.45*D*Math.max(0,-B+.3*X),.28+.18*D*Math.max(0,X),.1+.25*D*Math.max(0,-B),.18+.4*D*H,.15+.35*D*Math.max(0,Math.sin(e.TAU*k))];for(let z=0;z<l;z++){let M=n(O[z],0,1)*C+.04*(1-C);N[z]+=(M-N[z])*(1-Math.exp(-A/(M>N[z]?.02:.045)))}}return T}let v=(T,b)=>{for(let A of["L","R"])for(let y=0;y<l;y++)T.act[A][y]+=(.04-T.act[A][y])*(1-Math.exp(-b/.15))},d=(T,b,A)=>{let y=n(1-Math.abs(T-b)/A,0,1);return y*y*(3-2*y)};function g(T,b,A,y,x,C){let D=Math.abs(T),U=o(y*1.1+.4),W=o(-y*1.1+.4);if(/UpperLeg$/.test(C)&&b<.8){let P=(.868-b)/.353,I=d(P,.55,.52);return U>W?[1,I*U]:[2,I*W]}if(/LowerLeg$/.test(C)){let P=(.515-b)/.415;return W>U*.9?[3,d(P,.3,.42)*W]:[4,d(P,.36,.4)*U]}if(/^hips$|UpperLeg$/.test(C))return y<0?[0,d(b,.865,.11)*W]:[5,d(b,.86,.09)*U*(D>.03?1:.3)];if(/UpperArm$/.test(C)){let P=(D-.109)/.22;return P<.32?[y>0?6:7,d(P,.1,.34)]:x>-.1&&y>-.3?[8,d(P,.62,.38)]:[9,d(P,.58,.42)]}return/Shoulder$/.test(C)?[y>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(C)?y<-.25?[10,d(b,1.12,.2)*W*(D<.11?1:.5)]:D>.055?[11,d(b,1.05,.12)]:[11,.35*d(b,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:a,N:l,EMG:h,at:p,create:m,step:_,rest:v,where:g},t&&(El.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var dp=Wn((IS,Rl)=>{(function(i){"use strict";let t=typeof Rl<"u"&&Rl.exports,e=t?Go():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:l,cyc:c,ease:h,soft:f,add:u,sub:p,norm:m,lerp:_,reach:v,arm:d}=e,g={cad:1,sway:1,heel:0,knee:0,head:0},T=.145,b=78*n,A=.012,y=.105,x=.336,C=.268,D=.405,U=.575,W=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([q,tt])=>q/tt),P=q=>q,I=(q,tt)=>15+18*Math.cos(s*(q-.75))+(tt?tt.heel:0),k=(q,tt)=>[0,T*Math.cos(s*q),T*Math.sin(s*q)].map((j,$)=>j+tt[$]),w=(q,tt,j)=>{let $=tt*n,st=[Math.sin(j)*Math.cos($),-Math.sin($),Math.cos(j)*Math.cos($)],at=[0,-Math.cos($),-Math.sin($)];return[u(u(q,st,-.098),at,-(r.ank+A)),st]},L=(q,tt)=>180-Math.acos(o((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(q[1]-tt[1],q[2]-tt[2]),2))/(2*r.thigh*r.shin),-1,1))/n,N={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(q,tt)=>{let j=$=>[0,Math.cos($*n),Math.sin($*n)];q.sp=j(tt[0]),q.ch=j(tt[1]),q.hd=j(tt[2])},X=(()=>{let q={pt:0,tw:0,pdrop:0};V(q,N.lo);let tt=e.hip(q,1),j=.5,$=1,st=mt=>{let ft=180;for(let vt=0;vt<60;vt++)ft=Math.min(ft,L([0,mt*Math.sin(b)+tt[1],-mt*Math.cos(b)+tt[2]],w(k(vt/60,[0,0,0]),I(vt/60),0)[0]));return ft};for(let mt=0;mt<40;mt++){let ft=(j+$)/2;st(ft)>37?j=ft:$=ft}let at=[0,j*Math.sin(b),-j*Math.cos(b)],ot=Object.assign({},q);return V(ot,N.aero),{pel:at,lo:u(at,e.shoulder(q,1,[0,-.6,.8])),aero:u(at,e.shoulder(ot,1,[0,-.9,.3]))}})();function B(q,tt,j,$){let st=(j+$)/(r.ua+r.fa),at=.422*st,ot=-.3*st,mt=[.17,q[1]+ot,q[2]+Math.sqrt(at*at-ot*ot-.03*.03)],ft=u(tt,[-.03,-j*Math.cos(20*n),j*Math.sin(20*n)]);return{hood:mt,pad:ft,bar:u(ft,[-.03,.035,$*.98])}}let H=Object.assign({crank:T,seat:u(X.pel,[0,-.098,-.015]),foot:y,wheel:x,bb:C},B(X.lo,X.aero,r.ua,r.fa)),O=(q,tt,j,$,st)=>{q.G=Object.assign({},H,B(tt,j,$,st))},z=(q,tt)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},g,q),up:0,hover:0,stop:1,on:0,G:H,size:tt||1});function M(q,tt,j){let $=Math.max(0,tt.v||0),st=(Ft,et,Ct)=>f(q,Ft,et,Ct*1.6,j);q.v=$,q.w+=$*j/x,q.gt-=j;let at=Ft=>$/(s*x*W[Ft])*60,ot=78*q.st.cad*(tt.stand>.5?.82:1),mt=96*q.st.cad;q.gt<=0&&(at(q.g)>mt&&q.g<W.length-1?(q.g++,q.gt=.45):at(q.g)<ot&&q.g>0&&(q.g--,q.gt=.45));let ft=$<.35;st("stop",ft?1:0,.22);let vt=tt.coast||tt.air||ft,Dt=vt?0:at(q.g)/60;if(vt){let Ft=ft?0:.25,et=ft?1:.5,Ct=c((Ft-q.ph)/et)*et;q.cad=Math.min(q.cad+j*2,Ct<.004?0:Math.max(.12,Math.min(1.6,Ct*5))),q.ph+=Math.min(Ct,q.cad*j),Ct<.004&&(q.cad=0)}else st("cad",Dt,.12),q.ph+=q.cad*j;st("lean",o(tt.lean||0,0,1),.3),st("hover",tt.air?1:0,.1),st("up",o(Math.max(tt.stand||0,tt.air?.55:0),0,1),.22),st("on",vt?0:1,.2)}let S=q=>.07*q.st.sway*l(q.up)*q.on*Math.sin(s*q.ph)+.07*l(q.stop),E=q=>C/q.size;function R(q){let tt=S(q),j=Math.cos(tt),$=Math.sin(tt),st=E(q);return at=>{let ot=at[0],mt=at[1]+st;return[ot*j+mt*$,mt*j-ot*$,at[2]]}}function F(q){let tt=q.G,j=l(q.up),$=l(q.lean)*(1-j),st=l(q.stop),at=l(q.hover),ot={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(q.w*.05),pt:0,tw:0,gL:0,gR:0},mt=q.ph,ft=Math.sin(s*mt),vt=q.on,Dt=q.st,Ft=Ht=>a(a(a(N.lo[Ht],N.aero[Ht],$),N.up[Ht],j),[16,24,4][Ht],st)+(Ht===2?Dt.head:0)+(Ht<2?6*at:0);V(ot,[Ft(0)+j*vt*2*Math.cos(s*2*mt),Ft(1),Ft(2)]),ot.pt=.035*vt*(1+j)*Math.cos(s*mt),ot.tw=-.03*vt*(1+1.6*j)*Math.cos(s*mt),ot.pdrop=.03*vt*ft*(1+j);let et=E(q),Ct=u(X.pel,[0,et,0]),Pt=[0,et+X.pel[1]+.02+.022*Math.cos(s*2*(mt-.14))*vt-.05*at,a(-.06,-.12,at)],Gt=[.03,.845,.03],yt=_(_(Ct,Pt,j),Gt,st);yt[0]+=-.028*j*vt*ft,q.pel=yt;let me=R(q),Jt=Ht=>p(me(Ht),yt);for(let[Ht,K,Y]of[["R",-1,0],["L",1,.5]]){let ct=c(mt+Y),wt=K*.06,xt=a(I(ct,Dt),14,1-vt)+7*j*vt+at*4,Rt=Jt(u(k(ct,[0,0,0]),[K*y,0,0])),[Et,dt]=w(Rt,xt,wt);if(K>0&&st>0){let[_t,bt]=w([.2-yt[0],A*0-yt[1],.1-yt[2]],2,.16);Et=_(Et,_t,st),Et[1]+=.1*Math.sin(Math.PI*st),dt=m(_(dt,bt,st))}let[gt,Tt]=v(e.hip(ot,K),Et,r.thigh,r.shin,[K*(.05+Dt.knee)+K*.03*j,.35,1]);ot["t"+Ht]=gt,ot["s"+Ht]=Tt,ot["d"+Ht]=dt,ot["e"+Ht]=dt,ot["p"+Ht]=0,ot["y"+Ht]=wt;let kt=_(tt.hood,tt.bar,$);kt[1]+=.05*Math.sin(Math.PI*$),q.hand=kt;let nt=Jt([K*kt[0],kt[1],kt[2]]),pt=_([K*.75,-1,-.3],[K*.35,-1,.1],$);[ot["a"+Ht],ot["f"+Ht]]=d(ot,K,nt,pt)}return ot.lo=-yt[1],ot}let G=(q,tt,j)=>e.frame({size:tt.unit?1:q.size,off:j,bank:tt.bank,slope:tt.slope,yaw:tt.yaw,at:tt.at}),J=(q,tt,j)=>e.place(tt,G(q,j,q.pel||u(X.pel,[0,E(q),0])));function Z(q,tt){let j=q.G,$=R(q),st=G(q,tt),at=q.size,ot=(et,Ct,Pt)=>st.pt($([et,Ct,Pt])),mt=x/at,ft=mt-C/at,vt={size:at,radius:x,spin:q.w},Dt=j.hood[2]-.115,Ft=j.hood[1]-.045;vt.bb=ot(0,0,0),vt.rear=ot(0,ft,-D),vt.front=ot(0,ft,Math.max(U,(x+.27)/at)),vt.seat=ot(0,j.seat[1],j.seat[2]),vt.nose=ot(0,j.seat[1]-.005,j.seat[2]+.16),vt.tail=ot(0,j.seat[1]+.012,j.seat[2]-.1),vt.tailL=ot(.068,j.seat[1]+.01,j.seat[2]-.085),vt.tailR=ot(-.068,j.seat[1]+.01,j.seat[2]-.085),vt.seatTop=ot(0,j.seat[1]*.8,j.seat[2]*.8),vt.headTop=ot(0,Ft-.05,Dt-.075),vt.headLow=ot(0,Ft-.17,Dt-.035),vt.stem=ot(0,Ft,Dt);for(let[et,Ct]of[["L",1],["R",-1]]){let Pt=q.hand||j.hood;vt["wrist"+et]=ot(Ct*Pt[0],Pt[1],Pt[2]),vt["bar"+et]=ot(Ct*j.hood[0],Ft,Dt),vt["hood"+et]=ot(Ct*j.hood[0],j.hood[1]-.02,j.hood[2]+.02),vt["lever"+et]=ot(Ct*j.hood[0],j.hood[1]+.045,j.hood[2]+.075),vt["drop1"+et]=ot(Ct*j.hood[0],j.hood[1]-.12,j.hood[2]-.005),vt["drop2"+et]=ot(Ct*j.hood[0],j.hood[1]-.145,j.hood[2]-.12),vt["pad"+et]=ot(Ct*j.pad[0],j.pad[1]-.035,j.pad[2]),vt["aero"+et]=ot(Ct*j.bar[0],j.bar[1]-.03,j.bar[2]+.03),vt["tip"+et]=ot(Ct*j.bar[0],j.bar[1]+.03,j.bar[2]+.1);let Gt=q.ph+(Ct>0?.5:0),yt=k(Gt,[0,0,0]);vt["arm"+et]=ot(Ct*.055,yt[1],yt[2]),vt["ped"+et]=ot(Ct*y,yt[1],yt[2]),vt["pedal"+et]=ot(Ct*(y+.045),yt[1],yt[2]),vt["bb"+et]=ot(Ct*.055,0,0)}return vt.dir=et=>st.dir(((Ct,Pt,Gt)=>[et[0]*Pt+et[1]*Gt,et[1]*Pt-et[0]*Gt,et[2]])(0,Math.cos(S(q)),Math.sin(S(q)))),vt}i.TriBike={create:z,step:M,pose:F,body:J,parts:Z,GEOM:H,tune:O,TRUNK:N,STYLE:g,GEAR:W,pitch:I,bend:L,tilt:S},t&&(Rl.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var pp=Wn((LS,Cl)=>{(function(i){"use strict";let t=typeof Cl<"u"&&Cl.exports,e=t?Go():i.TriCore,{D:n,TAU:s,L:r,clamp:o,mix:a,ss:l,cyc:c,ease:h,soft:f,add:u,norm:p,loop:m,arm:_,blend:v}=e,d={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},g=.13,T=O=>O<1.3?a(.4,.61,o((O-.7)/.6,0,1)):.61+(O-1.3)*.596,b=(O,z)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:z||1,st:Object.assign({},d,O)}),A=O=>{O.one||(O.one=1)};function y(O,z,M){let S=Math.max(0,z.v||0)/O.size,E=O.ph;f(O,"v",S,.6,M),f(O,"un",o(z.under||0,0,1),.6,M),f(O,"sp",O.v>.25||z.push>.05||O.one?1:0,.75,M),O.hit="",f(O,"push",z.push==null?o(O.v/1.3,0,1):o(z.push,0,1),.45,M),O.ph+=T(O.v)*O.st.rate*M,O.fp+=M*.55,Math.floor(O.ph)!==Math.floor(E)&&(O.hit="left",O.n++),Math.floor(O.ph+.5)!==Math.floor(E+.5)&&(O.hit="right",O.n++);let R=O.push>.08||O.one,F=O.up;if((R||c(O.up)>.22)&&(O.up+=M*a(.42,.72,O.push)),Math.floor(O.up)!==Math.floor(F)&&(O.one=0,R||(O.up=Math.floor(O.up))),O.kp+=O.un<.5?(O.ph-E)*3:M*a(1.1,2.1,O.push),O.un<.5){let G=O.ph*3-O.kp;O.kp+=(G-Math.round(G))*h(M,.4)}}let x=(r.ua+r.fa)/.475,C=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],D=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],U=[.785,1],W=.875,P=(O,z)=>O<z?O/z*.43:.43+(O-z)/(1-z)*.57,I=(O,z)=>O<.43?O/.43*z:z+(O-.43)/.57*(1-z),k=O=>o(.43-o((O.v-1.3)/.52,0,1)*.13+O.st.glide,.25,.55);function w(O,z,M,S,E,R){for(let[F,G,J]of[["L",1,0],["R",-1,.5]]){let Z=s*(z+J),q=(R||0)+M*Math.sin(Z),tt=Math.pow(.5+.5*Math.cos(Z+.35),1.4),j=4+S*tt,$=q-j,st=24+11*Math.cos(Z),at=E*.6,ot=(mt,ft)=>[G*mt+Math.sin(at)*Math.sin(ft*n),-Math.cos(ft*n),Math.cos(at)*Math.sin(ft*n)];O["t"+F]=p(ot(-.045,q)),O["s"+F]=p(ot(-.03,$)),O["d"+F]=p(ot(-.1,$+st)),O["e"+F]=p(ot(-.1,$+st-6)),O["p"+F]=0,O["y"+F]=0}}let L=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function N(O,z){let M=O.st,S=L(),E=k(O),R=I(W,E),F=o((O.v-.7)/1.1,0,1),G=c(O.ph),J=0,Z=Math.floor(O.ph);if(M.breath)for(let[at,ot]of[[1,0],[-1,.5]]){let mt=O.ph+ot,ft=Math.floor(mt-R+.5),vt=ft*2+(at<0?-1:0),Dt=M.breath===2?at===M.side:(vt%M.breath+M.breath)%M.breath===0,Ft=mt-ft-R+.085;Dt&&(J+=at*(1-l((Math.abs(Ft)-.055)/.135)))}O.br=Math.abs(J);let q=(52+9*Math.abs(J))*M.roll,tt=Math.cos(s*(G-R));S.tw=q*n*tt,S.pt=25*n*M.roll*Math.cos(s*(G-R-.03)),S.hy=J*88*n,S.br=O.br*.6;let j=z.sight||0,$=-12-M.head-48*j,st=-4-10*j;S.sp=[0,1,0],S.ch=[0,Math.cos(st*n),Math.sin(st*n)],S.hd=p([J*.03,Math.cos($*n*(1-.6*O.br)),Math.sin($*n*(1-.6*O.br))]);for(let[at,ot,mt]of[["L",1,0],["R",-1,.5]]){let ft=P(c(G+mt),E),[vt,Dt,Ft,et,Ct,Pt]=m(C,ft),Gt=e.shoulder(S,ot,[0,a(-.9,.7,l((Dt+.45)/.9)),0]),yt=ft>.4&&ft<.7?1-Math.abs(ft-.55)/.15:0;S["g"+at]=0,[S["a"+at],S["f"+at]]=_(S,ot,u(Gt,[ot*vt,Dt,Ft].map(me=>me*x)),[ot*et*a(1,M.elbow,yt),Ct,Pt])}return w(S,O.kp+.12,a(6,10,F)*M.kick,a(17,30,F)*M.kick,S.pt,11),S}function V(O){let z=L(),M=c(O.up),S=Math.sin(s*(M-.42))*a(2,5,O.push),E=-6-16*l((M-.45)/.2)*(1-l((M-.8)/.18));z.sp=[0,Math.cos(S*.6*n),Math.sin(S*.6*n)],z.ch=[0,Math.cos(-S*n),Math.sin(-S*n)],z.hd=[0,Math.cos(E*n),Math.sin(E*n)],z.pt=.05*Math.sin(s*O.kp);for(let[R,F]of[["L",1],["R",-1]]){let[G,J,Z,q,tt,j]=m(D,M),$=e.shoulder(z,F,[0,a(-.9,.9,l((J+.45)/.9)),0]);z["g"+R]=0,[z["a"+R],z["f"+R]]=_(z,F,u($,[F*G,J,Z].map(st=>st*x)),[F*q,tt,j])}return w(z,O.kp,a(7,14,O.push)*O.st.kick,a(22,46,O.push)*O.st.kick,0,1),z}function X(O){let z=L(),M=O.fp,S=Math.sin(s*M*.4);z.sp=[0,Math.cos(5*n),Math.sin(5*n)],z.ch=[.02*S,Math.cos(3*n),Math.sin(3*n)],z.hd=[0,1,-.03],z.br=.3*S,z.tw=.05*S;for(let[E,R,F]of[["L",1,0],["R",-1,.08]]){let G=s*(M+F),J=e.shoulder(z,R,[0,-.5,0]);z["g"+E]=0,[z["a"+E],z["f"+E]]=_(z,R,u(J,[R*(.19+.11*Math.sin(G)),-.2+.035*Math.cos(G),.27-.06*Math.sin(G)]),[R*.8,-.6,-.4])}for(let[E,R,F]of[["L",1,0],["R",-1,.5]]){let G=s*(M*.9+F),J=34+17*Math.sin(G),Z=50+24*Math.cos(G-.3),q=(tt,j)=>p([R*tt,-Math.cos(j*n),Math.sin(j*n)]);z["t"+E]=q(.14,J),z["s"+E]=q(.02,J-Z),z["d"+E]=q(.05,J-Z+42+10*Math.sin(G)),z["e"+E]=z["d"+E],z["p"+E]=0,z["y"+E]=0}return z}function B(O,z){z=z||{};let M=l(O.sp),S=l(O.un),E=null;if(M>0&&S<1&&(E=N(O,z)),M>0&&S>0){let R=V(O);E=E?v(E,R,S):R}if(M<1){let R=X(O);E=E?v(R,E,M):R}return E.lay=M,E}function H(O,z,M){let S=z.lay==null?1:z.lay,E=l(O.un),R=a(82*n,a(6.5*n,0,E)+(M.pitch||0),S),F=M.at||[0,0,0],G=M.unit?1:O.size,J=.008*Math.sin(s*2*O.ph)*S*(1-E),Z=(a(-.62,-g,S)+J)*G*(1-E)+.015*Math.sin(s*O.fp*.4)*(1-S);return e.place(z,e.frame({size:G,tip:Math.PI/2-R,yaw:M.yaw,bank:M.bank,at:[F[0],F[1]+Z,F[2]]}))}i.TriSwim={create:b,step:y,pose:B,body:H,pull:A,rate:T,glide:k,crawl:N,STYLE:d,DEEP:g,REC:U,warp:P,unwarp:I},t&&(Cl.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var ad=0,Rh=1,cd=2;var wo=1,ld=2,Rr=3,ds=0,Qe=1,Pe=2,Fs=0,Cr=1,Ch=2,Ph=3,Ih=4,cc=5;var Us=100,hd=101,ud=102,fd=103,dd=104,lc=200,hc=201,pd=202,md=203,Lh=204,Dh=205,uc=206,fc=207,gd=208,xd=209,yd=210,vd=211,Md=212,_d=213,wd=214,La=0,Da=1,Ba=2,xr=3,Na=4,za=5,yr=6,Fa=7,Bh=0,bd=1,Ad=2,Ai=0,Nh=1,zh=2,Fh=3,Uh=4,Oh=5,kh=6,Hh=7;var Gh=300,Oi=301,ps=302,bo=303,Ao=304,Ua=1e3,vi=1001,Oa=1002,ke=1003,dc=1004;var Vh=1005;var Mn=1006,Sd=1007;var ki=1008;var Nn=1009,Xh=1010,Wh=1011,Pr=1012,pc=1013,zn=1014,jn=1015,oi=1016,mc=1017,gc=1018,Os=1020,Yh=35902,qh=35899,Qh=1021,jh=1022,ai=1023,_i=1026,Si=1027,Jh=1028,xc=1029,ms=1030,yc=1031;var vc=1033,So=33776,To=33777,Eo=33778,Ro=33779,Mc=35840,_c=35841,wc=35842,bc=35843,Ac=36196,Sc=37492,Tc=37496,Ec=37488,Rc=37489,Co=37490,Cc=37491,Pc=37808,Ic=37809,Lc=37810,Dc=37811,Bc=37812,Nc=37813,zc=37814,Fc=37815,Uc=37816,Oc=37817,kc=37818,Hc=37819,Gc=37820,Vc=37821,Xc=36492,Wc=36494,Yc=36495,qc=36283,Qc=36284,Po=36285,jc=36286;var io=2300,ka=2301,Pa=2302,wh=2303,bh=2400,Ah=2401,Sh=2402;var Td=3200;var Kh=0,Ed=1,ci="",on="srgb",as="srgb-linear",so="linear",Te="srgb";var Ia=7680;var Rd=519,Cd=512,Pd=513,Id=514,Zh=515,Ld=516,Dd=517,$h=518,tu=519,Bd=35044,Io=35048;var eu="300 es",Qn=2e3,ro=2001;function $m(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tg.Float16Array=Float16Array);function eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){let i=oo("canvas");return i.style.display="block",i}var Ff={},vr=null;function nu(...i){let t="THREE."+i.shift();vr?vr("log",t,...i):console.log(t,...i)}function zd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=zd(i);let t="THREE."+i.shift();if(vr)vr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=zd(i);let t="THREE."+i.shift();if(vr)vr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mi(...i){let t=i.join(" ");t in Ff||(Ff[t]=!0,ie(...i))}function Fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ud={[La]:La,[Ba]:yr,[Na]:Na,[xr]:za,[Da]:Da,[yr]:Ba,[Fa]:Fa,[za]:xr},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $l=Math.PI/180,Ha=180/Math.PI;function Lo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function ng(i,t){return(i%t+t)%t}function th(i,t,e){return(1-e)*i+e*t}function Jc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ig(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function sg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var cu=class cu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cu.prototype.isVector2=!0;var ue=cu,bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==p||h!==m){let v=l*u+c*p+h*m+f*_;v<0&&(u=-u,p=-p,m=-m,_=-_,v=-v);let d=1-a;if(v<.9995){let g=Math.acos(v),T=Math.sin(g);d=Math.sin(d*g)/T,a=Math.sin(a*g)/T,l=l*d+u*a,c=c*d+p*a,h=h*d+m*a,f=f*d+_*a}else{l=l*d+u*a,c=c*d+p*a,h=h*d+m*a,f=f*d+_*a;let g=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=g,c*=g,h*=g,f*=g}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-a*p,t[e+2]=c*m+h*p+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var rt=lu,eh=new rt,Uf=new bn,hu=class hu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],_=s[0],v=s[3],d=s[6],g=s[1],T=s[4],b=s[7],A=s[2],y=s[5],x=s[8];return r[0]=o*_+a*g+l*A,r[3]=o*v+a*T+l*y,r[6]=o*d+a*b+l*x,r[1]=c*_+h*g+f*A,r[4]=c*v+h*T+f*y,r[7]=c*d+h*b+f*x,r[2]=u*_+p*g+m*A,r[5]=u*v+p*T+m*y,r[8]=u*d+p*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var se=hu,nh=new se,Of=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:so,toXYZ:Of,fromXYZ:kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Of,fromXYZ:kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var ge=rg();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,Ga=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ir===void 0&&(ir=oo("canvas")),ir.width=t.width,ir.height=t.height;let s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},og=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Lo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var ag=0,sh=new rt,un=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Mn,o=ki,a=ai,l=Nn,c=i.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Lo(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Gh;un.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],_=l[2],v=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(p+1)/2,A=(d+1)/2,y=(h+u)/4,x=(f+_)/4,C=(m+v)/4;return T>b&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=x/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=C/r),this.set(n,s,r,e),this}let g=Math.sqrt((v-m)*(v-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-_)/g,this.z=(u-h)/g,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var de=uu,Va=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ao=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ac=class ac{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,m,_,v){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=_,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ac().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u+_*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cg,t,lg)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),is.crossVectors(n,In),is.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),is.crossVectors(n,In)),is.normalize(),ra.crossVectors(In,is),s[0]=is.x,s[4]=ra.x,s[8]=In.x,s[1]=is.y,s[5]=ra.y,s[9]=In.y,s[2]=is.z,s[6]=ra.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],_=n[6],v=n[10],d=n[14],g=n[3],T=n[7],b=n[11],A=n[15],y=s[0],x=s[4],C=s[8],D=s[12],U=s[1],W=s[5],P=s[9],I=s[13],k=s[2],w=s[6],L=s[10],N=s[14],V=s[3],X=s[7],B=s[11],H=s[15];return r[0]=o*y+a*U+l*k+c*V,r[4]=o*x+a*W+l*w+c*X,r[8]=o*C+a*P+l*L+c*B,r[12]=o*D+a*I+l*N+c*H,r[1]=h*y+f*U+u*k+p*V,r[5]=h*x+f*W+u*w+p*X,r[9]=h*C+f*P+u*L+p*B,r[13]=h*D+f*I+u*N+p*H,r[2]=m*y+_*U+v*k+d*V,r[6]=m*x+_*W+v*w+d*X,r[10]=m*C+_*P+v*L+d*B,r[14]=m*D+_*I+v*N+d*H,r[3]=g*y+T*U+b*k+A*V,r[7]=g*x+T*W+b*w+A*X,r[11]=g*C+T*P+b*L+A*B,r[15]=g*D+T*I+b*N+A*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],_=t[7],v=t[11],d=t[15],g=l*p-c*u,T=a*p-c*f,b=a*u-l*f,A=o*p-c*h,y=o*u-l*h,x=o*f-a*h;return e*(_*g-v*T+d*b)-n*(m*g-v*A+d*y)+s*(m*T-_*A+d*x)-r*(m*b-_*y+v*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],_=t[13],v=t[14],d=t[15],g=e*a-n*o,T=e*l-s*o,b=e*c-r*o,A=n*l-s*a,y=n*c-r*a,x=s*c-r*l,C=h*_-f*m,D=h*v-u*m,U=h*d-p*m,W=f*v-u*_,P=f*d-p*_,I=u*d-p*v,k=g*I-T*P+b*W+A*U-y*D+x*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/k;return t[0]=(a*I-l*P+c*W)*w,t[1]=(s*P-n*I-r*W)*w,t[2]=(_*x-v*y+d*A)*w,t[3]=(u*y-f*x-p*A)*w,t[4]=(l*U-o*I-c*D)*w,t[5]=(e*I-s*U+r*D)*w,t[6]=(v*b-m*x-d*T)*w,t[7]=(h*x-u*b+p*T)*w,t[8]=(o*P-a*U+c*C)*w,t[9]=(n*U-e*P-r*C)*w,t[10]=(m*y-_*b+d*g)*w,t[11]=(f*b-h*y-p*g)*w,t[12]=(a*D-o*W-l*C)*w,t[13]=(e*W-n*D+s*C)*w,t[14]=(_*T-m*A-v*g)*w,t[15]=(h*A-f*T+u*g)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,m=r*f,_=o*h,v=o*f,d=a*f,g=l*c,T=l*h,b=l*f,A=n.x,y=n.y,x=n.z;return s[0]=(1-(_+d))*A,s[1]=(p+b)*A,s[2]=(m-T)*A,s[3]=0,s[4]=(p-b)*y,s[5]=(1-(u+d))*y,s[6]=(v+g)*y,s[7]=0,s[8]=(m+T)*x,s[9]=(v-g)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=sr.set(s[0],s[1],s[2]).length(),a=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,h=1/a,f=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Qn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Qn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ro)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Qn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ro)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ac.prototype.isMatrix4=!0;var Ae=ac,sr=new rt,ti=new Ae,cg=new rt(0,0,0),lg=new rt(1,1,1),is=new rt,ra=new rt,In=new rt,Hf=new Ae,Gf=new bn,cs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hg=0,Vf=new rt,rr=new bn,Li=new Ae,oa=new rt,$r=new rt,ug=new rt,fg=new bn,Xf=new rt(1,0,0),Wf=new rt(0,1,0),Yf=new rt(0,0,1),qf={type:"added"},dg={type:"removed"},or={type:"childadded",child:null},rh={type:"childremoved",child:null},oh=!0,ah=!0,Dn=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new cs,n=new bn,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new se}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=oh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(Wf,t)}rotateZ(t){return this.rotateOnAxis(Yf,t)}translateOnAxis(t,e){return Vf.copy(t).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(Wf,t)}translateZ(t){return this.translateOnAxis(Yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt($r,oa,this.up):Li.lookAt(oa,$r,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Li),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qf),or.child=t,this.dispatchEvent(or),or.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dg),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qf),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,ug),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,fg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=t}};Dn.DEFAULT_UP=new rt(0,1,0);var Xe=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pg={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let v=e.getJointPose(_,n),d=this._getHandJoint(c,_);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=ng(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ch(o,r,t+1/3),this.g=ch(o,r,t),this.b=ch(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=Od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ge.workingToColorSpace(hn.copy(this),t),Math.round(xe(hn.r*255,0,255))*65536+Math.round(xe(hn.g*255,0,255))*256+Math.round(xe(hn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=on){ge.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Ps),ei.s===0&&(ei.h=Ps.h),Ps.s===0&&(Ps.h=ei.h);let n=th(ei.h,Ps.h,e),s=th(ei.s,Ps.s,e),r=th(ei.l,Ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new le;le.NAMES=Od;var lo=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new rt,Di=new rt,lh=new rt,Bi=new rt,ar=new rt,cr=new rt,Qf=new rt,hh=new rt,uh=new rt,fh=new rt,dh=new de,ph=new de,mh=new de,ho=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Di.subVectors(n,e),lh.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Di),l=ni.dot(lh),c=Di.dot(Di),h=Di.dot(lh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Di.subVectors(t,e),ni.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),cr.subVectors(r,n),hh.subVectors(t,n);let l=ar.dot(hh),c=cr.dot(hh);if(l<=0&&c<=0)return e.copy(n);uh.subVectors(t,s);let h=ar.dot(uh),f=cr.dot(uh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ar,o);fh.subVectors(t,r);let p=ar.dot(fh),m=cr.dot(fh);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(cr,a);let v=h*m-p*f;if(v<=0&&f-h>=0&&p-m>=0)return Qf.subVectors(r,s),a=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Qf,a);let d=1/(v+_+u);return o=_*d,a=u*d,e.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(to),ca.subVectors(this.max,to),lr.subVectors(t.a,to),hr.subVectors(t.b,to),ur.subVectors(t.c,to),!gh(mg,lr,hr,ur,ca)))return!1;ss.subVectors(hr,lr),rs.subVectors(ur,hr),Is.subVectors(lr,ur);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Is.z,Is.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Is.z,0,-Is.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Is.y,Is.x,0];return gh(e,lr,hr,ur,ca)?(la.crossVectors(ss,rs),e=[la.x,la.y,la.z],gh(e,lr,hr,ur,ca)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],ii=new rt,aa=new bi,lr=new rt,hr=new rt,ur=new rt,ss=new rt,rs=new rt,Is=new rt,to=new rt,ca=new rt,la=new rt,Ls=new rt,mg=[1,0,0,0,1,0,0,0,1];function gh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qe=new rt,ha=new ue,gg=0,$e=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bd,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ig(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sg(t,this.array)}};var uo=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fo=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ze=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},xg=new bi,eo=new rt,xh=new rt,ls=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(xh)),this.expandByPoint(eo.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yg=0,qn=new Ae,yh=new Dn,fr=new rt,Ln=new bi,no=new bi,xi=new rt,ua=new rt,fa=new rt,fn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($m(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,Ln.min),fa.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(ua.addVectors(Ln.min,no.min),fa.addVectors(Ln.max,no.max),Ln.expandByPoint(ua),Ln.expandByPoint(fa)):(Ln.expandByPoint(no.min),Ln.expandByPoint(no.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xi.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(t,c),xi.add(fr)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new rt,l[D]=new rt;let h=new rt,f=new rt,u=new rt,p=new ue,m=new ue,_=new ue,v=new rt,d=new rt;function g(D,U,W){c[D]=c[U]=c[W]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,W),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,U),_.fromBufferAttribute(r,W),f.sub(h),u.sub(h),m.sub(p),_.sub(p);let P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(v.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(P),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(P),a[D].add(v),a[U].add(v),a[W].add(v),l[D].add(d),l[U].add(d),l[W].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,U=T.length;D<U;++D){let W=T[D],P=W.start,I=W.count;for(let k=P,w=Math.min(t.count,P+I);k<w;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new rt,A=new rt,y=new rt,x=new rt;function C(D){y.fromBufferAttribute(s,D),x.copy(y);let U=a[D];b.copy(U),b.sub(y.multiplyScalar(y.dot(U))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),A.crossVectors(x,U);let P=A.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,P)}for(let D=0,U=n.count;D<U;++D)c[D]&&C(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,l=new rt,c=new rt,h=new rt,f=new rt;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),v=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,v),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new $e(u,h,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vh=new rt,vg=new rt,Mg=new se,si=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vh.subVectors(n,e).cross(vg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mg.getNormalMatrix(t),s=this.coplanarPoint(vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_g=0,Ns=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Lo(),this.name="",this.type="Material",this.blending=Cr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Dh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new rt,Mh=new rt,da=new rt,pa=new rt,Wa=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(da),a=pa.dot(this.direction),l=-pa.dot(da),c=pa.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mh).addScaledVector(da,u),p}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,_=e.y-o.y,v=e.z-o.z,d=n.x-o.x,g=n.y-o.y,T=n.z-o.z,b=Math.abs(l),A=Math.abs(c),y=Math.abs(h),x,C,D,U,W,P,I,k,w,L,N,V;if(b>=A&&b>=y?(D=l,P=f,w=m,V=d,l>=0?(x=c,C=h,U=u,W=p,I=_,k=v,L=g,N=T):(x=h,C=c,U=p,W=u,I=v,k=_,L=T,N=g)):A>=y?(D=c,P=u,w=_,V=g,c>=0?(x=h,C=l,U=p,W=f,I=v,k=m,L=T,N=d):(x=l,C=h,U=f,W=p,I=m,k=v,L=d,N=T)):(D=h,P=p,w=v,V=T,h>=0?(x=l,C=c,U=f,W=u,I=m,k=_,L=d,N=g):(x=c,C=l,U=u,W=f,I=_,k=m,L=g,N=d)),D===0)return null;let X=x/D,B=C/D,H=1/D,O=U-X*P,z=W-B*P,M=I-X*w,S=k-B*w,E=L-X*V,R=N-B*V,F=E*S-R*M,G=O*R-z*E,J=M*z-S*O;if(s){if(F<0||G<0||J<0)return null}else if((F<0||G<0||J<0)&&(F>0||G>0||J>0))return null;let Z=F+G+J;if(Z===0)return null;let q=H*(F*P+G*w+J*V);return(Z>0?q<0:q>0)?null:this.at(q/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wr=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jf=new Ae,Ds=new Wa,ma=new ls,Jf=new rt,ga=new rt,xa=new rt,ya=new rt,Kf=new rt,Zf=new rt,$f=new rt,va=new ue,Ma=new ue,_a=new ue,_h=new de,wa=new de,td=new rt,ba=new rt,He=class extends Dn{constructor(t=new fn,e=new wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){wa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(_h.fromBufferAttribute(o[c],e),a?wa.addScaledVector(_h,f):wa.addScaledVector(_h.sub(n),f))}n.add(wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(ma.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(ma,Jf)===null||Ds.origin.distanceToSquared(Jf)>(t.far-t.near)**2))&&(jf.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(jf),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let v=u[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),T=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let b=g,A=T;b<A;b+=3){let y=a.getX(b),x=a.getX(b+1),C=a.getX(b+2);s=Aa(this,d,t,n,c,h,f,y,x,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let v=m,d=_;v<d;v+=3){let g=a.getX(v),T=a.getX(v+1),b=a.getX(v+2);s=Aa(this,o,t,n,c,h,f,g,T,b),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let v=u[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),T=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let b=g,A=T;b<A;b+=3){let y=b,x=b+1,C=b+2;s=Aa(this,d,t,n,c,h,f,y,x,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let v=m,d=_;v<d;v+=3){let g=v,T=v+1,b=v+2;s=Aa(this,o,t,n,c,h,f,g,T,b),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function wg(i,t,e,n,s,r,o,a){let l;if(t.side===Qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ds,a),l===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:i}}function Aa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ga),i.getVertexAttribute("position",l,xa),i.getVertexAttribute("position",c,ya);let h=wg(i,t,e,n,ga,xa,ya,td);if(h){let f=new rt;ho.getBarycoord(td,ga,xa,ya,f),s&&(i.getVertexAttribute("uv",a,va),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",c,_a),h.uv=new ue().addScaledVector(va,f.x).addScaledVector(Ma,f.y).addScaledVector(_a,f.z)),r&&(i.getVertexAttribute("uv1",a,va),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",c,_a),h.uv1=new ue().addScaledVector(va,f.x).addScaledVector(Ma,f.y).addScaledVector(_a,f.z)),o&&(i.getVertexAttribute("normal",a,Kf),i.getVertexAttribute("normal",l,Zf),i.getVertexAttribute("normal",c,$f),h.normal=new rt().addScaledVector(Kf,f.x).addScaledVector(Zf,f.y).addScaledVector($f,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new rt,materialIndex:0};ho.getNormal(ga,xa,ya,u.normal),h.face=u,h.barycoord=f}return h}var br=class extends un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ke,h=ke,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Bs=new ls,bg=new ue(.5,.5),Sa=new rt,zs=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],_=r[9],v=r[10],d=r[11],g=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,d-m,A-g).normalize(),s[1].setComponents(c+o,p+h,d+m,A+g).normalize(),s[2].setComponents(c+a,p+f,d+_,A+T).normalize(),s[3].setComponents(c-a,p-f,d-_,A-T).normalize(),n)s[4].setComponents(l,u,v,b).normalize(),s[5].setComponents(c-l,p-u,d-v,A-b).normalize();else if(s[4].setComponents(c-l,p-u,d-v,A-b).normalize(),e===Qn)s[5].setComponents(c+l,p+u,d+v,A+b).normalize();else if(e===ro)s[5].setComponents(l,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=bg.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new Ae,Ya=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(ed,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var po=class extends un{constructor(t=[],e=Oi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ri=class extends un{constructor(t,e,n=zn,s,r,o,a=ke,l=ke,c,h=_i,f=1){if(h!==_i&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends ri{constructor(t,e=zn,n=Oi,s,r,o=ke,a=ke,l,c=_i){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},go=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ar=class i extends fn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(f,2));function m(_,v,d,g,T,b,A,y,x,C,D){let U=b/x,W=A/C,P=b/2,I=A/2,k=y/2,w=x+1,L=C+1,N=0,V=0,X=new rt;for(let B=0;B<L;B++){let H=B*W-I;for(let O=0;O<w;O++){let z=O*U-P;X[_]=z*g,X[v]=H*T,X[d]=k,c.push(X.x,X.y,X.z),X[_]=0,X[v]=0,X[d]=y>0?1:-1,h.push(X.x,X.y,X.z),f.push(O/x),f.push(1-B/C),N+=1}}for(let B=0;B<C;B++)for(let H=0;H<x;H++){let O=u+H+w*B,z=u+H+w*(B+1),M=u+(H+1)+w*(B+1),S=u+(H+1)+w*B;l.push(O,z,S),l.push(z,M,S),V+=6}a.addGroup(p,V,D),p+=V,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xo=class i extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],m=[],_=[],v=[];for(let d=0;d<h;d++){let g=d*u-o;for(let T=0;T<c;T++){let b=T*f-r;m.push(b,-g,0),_.push(0,0,1),v.push(T/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){let T=g+c*d,b=g+c*(d+1),A=g+1+c*(d+1),y=g+1+c*d;p.push(T,b,y),p.push(b,A,y)}this.setIndex(p),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yo=class i extends fn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,p=new rt,m=new ue;for(let _=0;_<=s;_++){for(let v=0;v<=n;v++){let d=r+v/n*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let _=0;_<s;_++){let v=_*(n+1);for(let d=0;d<n;d++){let g=d+v,T=g,b=g+n+1,A=g+n+2,y=g+1;a.push(T,b,y),a.push(b,A,y)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var vo=class i extends fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new rt,u=new rt,p=[],m=[],_=[],v=[];for(let d=0;d<=n;d++){let g=[],T=d/n,b=o+T*a,A=t*Math.cos(b),y=Math.sqrt(t*t-A*A),x=0;d===0&&o===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let D=C/e,U=s+D*r;f.x=-y*Math.cos(U),f.y=A,f.z=y*Math.sin(U),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),v.push(D+x,1-T),g.push(c++)}h.push(g)}for(let d=0;d<n;d++)for(let g=0;g<e;g++){let T=h[d][g+1],b=h[d][g],A=h[d+1][g],y=h[d+1][g+1];(d!==0||o>0)&&p.push(T,b,y),(d!==n-1||l<Math.PI)&&p.push(b,A,y)}this.setIndex(p),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(nd(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var kd={clone:ks,merge:dn},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=Tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qa=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qa=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,a=2*e-n;break;case Sh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=t,l=2*n-e;break;case Sh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,v=_*m,d=-u*v+2*u*_-u*m,g=(1+u)*v+(-1.5-2*u)*_+(-.5+u)*m+1,T=(-1-p)*v+(1.5+p)*_+.5*m,b=p*v-p*_;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+g*o[c+A]+T*o[l+A]+b*o[f+A];return r}},Ka=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Za=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$a=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let v=0;v!==a;++v)r[v]=o[c+v]*_+o[l+v]*m;return r}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let _=o[c+m],v=o[l+m],d=p*u+m*2,g=f[d],T=f[d+1],b=t*u+m*2,A=h[b],y=h[b+1],x=Rg(n,e,g,A,s);r[m]=Hd(x,_,T,y,v)}return r}};function Hd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Eg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Hd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Eg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ta(t.settings)&&(n.settings={inTangents:dr(t.settings.inTangents,Array),outTangents:dr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ta(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ta(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&eg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function id(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ka;var us=class extends Bn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=io;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="color";var ec=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="number";var nc=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Bn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=io;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="vector";var sc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new sc,rc=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=new rt,Ra=new bn,yi=new rt,_o=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Ra,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ra,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ea,Ra,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ra,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new rt,rd=new ue,od=new ue,vn=class extends _o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,rd,od),e.subVectors(od,rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($l*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sr=class extends _o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Tr=class extends fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var pr=-90,mr=1,Er=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new vn(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new vn(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new vn(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new vn(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new vn(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},oc=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",Cg=new RegExp("["+ru+"]","g"),ou="[^"+ru+"]",Pg="[^"+ru.replace("\\.","")+"]",Ig=/((?:WC+[\/:])*)/.source.replace("WC",ou),Lg=/(WCOD+)?/.source.replace("WCOD",Pg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Bg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Ng=new RegExp("^"+Ig+Lg+Dg+Bg+"$"),zg=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],Th=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(e.objectIndex)||Ca.includes(s)||Ca.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Th;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u2=new Float32Array(1);var fu=class fu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};fu.prototype.isMatrix2=!0;var Eh=fu;function au(i,t,e,n){let s=Fg(n);switch(e){case Qh:return i*t;case Jh:return i*t/s.components*s.byteLength;case xc:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case yc:return i*t*2/s.components*s.byteLength;case jh:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case vc:return i*t*4/s.components*s.byteLength;case So:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:case bc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case wc:return Math.max(i,8)*Math.max(t,8)/2;case Ac:case Sc:case Ec:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:case Co:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xc:case Wc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Po:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fg(i){switch(i){case Nn:case Xh:return{byteLength:1,components:1};case Pr:case Wh:case oi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case zn:case pc:case jn:return{byteLength:4,components:1};case Yh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function h0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Og(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let _=u[p],v=u[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,u[p]=v)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){let v=u[m];i.bufferSubData(h,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$g=`#ifdef USE_IRIDESCENCE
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
#endif`,t1=`#ifdef USE_BUMPMAP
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l1=`#define PI 3.141592653589793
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
} // validated`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T1=`#ifdef USE_GRADIENTMAP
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
}`,E1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I1=`#ifdef USE_ANISOTROPY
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
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z1=`PhysicalMaterial material;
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
#endif`,F1=`uniform sampler2D dfgLUT;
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
}`,U1=`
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
#endif`,O1=`#if defined( RE_IndirectDiffuse )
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j1=`#if defined( USE_POINTS_UV )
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
#endif`,J1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$1=`#if defined( USE_MORPHCOLORS )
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
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform float backgroundBlurriness;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Yx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Qx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,oy=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,cy=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,uy=`#define TOON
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
}`,fy=`#define TOON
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
}`,dy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,xy=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:kg,alphahash_pars_fragment:Hg,alphamap_fragment:Gg,alphamap_pars_fragment:Vg,alphatest_fragment:Xg,alphatest_pars_fragment:Wg,aomap_fragment:Yg,aomap_pars_fragment:qg,batching_pars_vertex:Qg,batching_vertex:jg,begin_vertex:Jg,beginnormal_vertex:Kg,bsdfs:Zg,iridescence_fragment:$g,bumpmap_pars_fragment:t1,clipping_planes_fragment:e1,clipping_planes_pars_fragment:n1,clipping_planes_pars_vertex:i1,clipping_planes_vertex:s1,color_fragment:r1,color_pars_fragment:o1,color_pars_vertex:a1,color_vertex:c1,common:l1,defaultnormal_vertex:h1,displacementmap_pars_vertex:u1,displacementmap_vertex:f1,emissivemap_fragment:d1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:x1,envmap_common_pars_fragment:y1,envmap_pars_fragment:v1,envmap_pars_vertex:M1,envmap_physical_pars_fragment:I1,envmap_vertex:_1,fog_vertex:w1,fog_pars_vertex:b1,fog_fragment:A1,fog_pars_fragment:S1,gradientmap_pars_fragment:T1,lightmap_pars_fragment:E1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:C1,lights_pars_begin:P1,lights_toon_fragment:L1,lights_toon_pars_fragment:D1,lights_phong_fragment:B1,lights_phong_pars_fragment:N1,lights_physical_fragment:z1,lights_physical_pars_fragment:F1,lights_fragment_begin:U1,lights_fragment_maps:O1,lights_fragment_end:k1,lightprobes_pars_fragment:H1,logdepthbuf_fragment:G1,logdepthbuf_pars_fragment:V1,logdepthbuf_pars_vertex:X1,logdepthbuf_vertex:W1,map_fragment:Y1,map_pars_fragment:q1,map_particle_fragment:Q1,map_particle_pars_fragment:j1,metalnessmap_fragment:J1,metalnessmap_pars_fragment:K1,morphinstance_vertex:Z1,morphcolor_vertex:$1,morphnormal_vertex:tx,morphtarget_pars_vertex:ex,morphtarget_vertex:nx,normal_fragment_begin:ix,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ox,normal_vertex:ax,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:fx,opaque_fragment:dx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:xx,dithering_pars_fragment:yx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:wx,shadowmap_vertex:bx,shadowmask_pars_fragment:Ax,skinbase_vertex:Sx,skinning_pars_vertex:Tx,skinning_vertex:Ex,skinnormal_vertex:Rx,specularmap_fragment:Cx,specularmap_pars_fragment:Px,tonemapping_fragment:Ix,tonemapping_pars_fragment:Lx,transmission_fragment:Dx,transmission_pars_fragment:Bx,uv_pars_fragment:Nx,uv_pars_vertex:zx,uv_vertex:Fx,worldpos_vertex:Ux,background_vert:Ox,background_frag:kx,backgroundCube_vert:Hx,backgroundCube_frag:Gx,cube_vert:Vx,cube_frag:Xx,depth_vert:Wx,depth_frag:Yx,distance_vert:qx,distance_frag:Qx,equirect_vert:jx,equirect_frag:Jx,linedashed_vert:Kx,linedashed_frag:Zx,meshbasic_vert:$x,meshbasic_frag:ty,meshlambert_vert:ey,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:oy,meshphong_vert:ay,meshphong_frag:cy,meshphysical_vert:ly,meshphysical_frag:hy,meshtoon_vert:uy,meshtoon_frag:fy,points_vert:dy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:xy,sprite_frag:yy},No=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Fs});r.uniforms.tEquirect.value=e;let o=new He(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=Mn),new Er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$c=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new He(new Ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,t,e){return new No(i,{minFilter:ki,generateMipmaps:t,type:oi,colorSpace:as,depthBuffer:e})}function Lr(i,t,e){return new tn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Qe,blending:Fs,depthTest:!1,depthWrite:!1})}function Vd(i){return Lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xd(i){return Lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vy=256,Wd=256,My=512,mu=class{constructor(t){this._cubeMapGenerator=new $c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jc(6/r),16),vy),a=Math.min(2*o,Wd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=tl(o,!1,!1),n.texture.minFilter=Mn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_y());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jc(s),Wd),My);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _y(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ei={basic:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:dn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:dn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:dn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new le(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:dn([Ot.points,Ot.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:dn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:dn([Ot.common,Ot.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:dn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:dn([Ot.sprite,Ot.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:dn([Ot.common,Ot.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:dn([Ot.lights,Ot.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Ei.physical={uniforms:dn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Kc={r:0,b:0,g:0},wy=new Ae,u0=new se;u0.set(-1,0,0,0,1,0,0,0,1);function by(i,t,e,n,s,r){let o=new le(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,m=null;function _(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Oi||x===ps||x===bo||x===Ao)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=v(A):y=t.get(y)}return y}function v(A){let y=A.background,x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));let C=A.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==C){let D=y.image;if(!(D&&(y.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new mu(i)),x.renderTarget=m.fromTexture(y,C,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=C}return x.renderTarget.texture}function d(A){let y=!1,x=_(A);x===null?T(o,a):x&&x.isColor&&(T(x,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,y){let x=_(y);x&&x.isCubeTexture?(c===void 0&&(c=new He(new Ar(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ks(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,D,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(u0),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Te,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new He(new xo(2,2),new tn({name:"BackgroundMaterial",uniforms:ks(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,y){A.getRGB(Kc,su(i)),e.buffers.color.setClear(Kc.r,Kc.g,Kc.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,y=1){o.set(A),a=y,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,T(o,a)},render:d,addToRenderList:g,dispose:b}}function Ay(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(W,P,I,k,w){let L=!1,N=f(W,k,I,P);r!==N&&(r=N,c(r.object)),L=p(W,k,I,w),L&&m(W,k,I,w),w!==null&&t.update(w,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,b(W,P,I,k),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function f(W,P,I,k){let w=k.wireframe===!0,L=n[P.id];L===void 0&&(L={},n[P.id]=L);let N=W.isInstancedMesh===!0?W.id:0,V=L[N];V===void 0&&(V={},L[N]=V);let X=V[I.id];X===void 0&&(X={},V[I.id]=X);let B=X[w];return B===void 0&&(B=u(l()),X[w]=B),B}function u(W){let P=[],I=[],k=[];for(let w=0;w<e;w++)P[w]=0,I[w]=0,k[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:k,object:W,attributes:{},index:null}}function p(W,P,I,k){let w=r.attributes,L=P.attributes,N=0,V=I.getAttributes();for(let X in V)if(V[X].location>=0){let H=w[X],O=L[X];if(O===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(O=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(O=W.instanceColor)),H===void 0||H.attribute!==O||O&&H.data!==O.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function m(W,P,I,k){let w={},L=P.attributes,N=0,V=I.getAttributes();for(let X in V)if(V[X].location>=0){let H=L[X];H===void 0&&(X==="instanceMatrix"&&W.instanceMatrix&&(H=W.instanceMatrix),X==="instanceColor"&&W.instanceColor&&(H=W.instanceColor));let O={};O.attribute=H,H&&H.data&&(O.data=H.data),w[X]=O,N++}r.attributes=w,r.attributesNum=N,r.index=k}function _(){let W=r.newAttributes;for(let P=0,I=W.length;P<I;P++)W[P]=0}function v(W){d(W,0)}function d(W,P){let I=r.newAttributes,k=r.enabledAttributes,w=r.attributeDivisors;I[W]=1,k[W]===0&&(i.enableVertexAttribArray(W),k[W]=1),w[W]!==P&&(i.vertexAttribDivisor(W,P),w[W]=P)}function g(){let W=r.newAttributes,P=r.enabledAttributes;for(let I=0,k=P.length;I<k;I++)P[I]!==W[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function T(W,P,I,k,w,L,N){N===!0?i.vertexAttribIPointer(W,P,I,w,L):i.vertexAttribPointer(W,P,I,k,w,L)}function b(W,P,I,k){_();let w=k.attributes,L=I.getAttributes(),N=P.defaultAttributeValues;for(let V in L){let X=L[V];if(X.location>=0){let B=w[V];if(B===void 0&&(V==="instanceMatrix"&&W.instanceMatrix&&(B=W.instanceMatrix),V==="instanceColor"&&W.instanceColor&&(B=W.instanceColor)),B!==void 0){let H=B.normalized,O=B.itemSize,z=t.get(B);if(z===void 0)continue;let M=z.buffer,S=z.type,E=z.bytesPerElement,R=S===i.INT||S===i.UNSIGNED_INT||B.gpuType===pc;if(B.isInterleavedBufferAttribute){let F=B.data,G=F.isInterleavedBuffer===!0?F.stride:F.itemSize,J=B.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let Z=0;Z<X.locationSize;Z++)d(X.location+Z,F.meshPerAttribute);W.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Z=0;Z<X.locationSize;Z++)v(X.location+Z);i.bindBuffer(i.ARRAY_BUFFER,M);for(let Z=0;Z<X.locationSize;Z++)T(X.location+Z,O/X.locationSize,S,H,G*E,(J+O/X.locationSize*Z)*E,R)}else{if(B.isInstancedBufferAttribute){for(let F=0;F<X.locationSize;F++)d(X.location+F,B.meshPerAttribute);W.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let F=0;F<X.locationSize;F++)v(X.location+F);i.bindBuffer(i.ARRAY_BUFFER,M);for(let F=0;F<X.locationSize;F++)T(X.location+F,O/X.locationSize,S,H,O*E,O/X.locationSize*F*E,R)}}else if(N!==void 0){let H=N[V];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(X.location,H);break;case 3:i.vertexAttrib3fv(X.location,H);break;case 4:i.vertexAttrib4fv(X.location,H);break;default:i.vertexAttrib1fv(X.location,H)}}}}g()}function A(){D();for(let W in n){let P=n[W];for(let I in P){let k=P[I];for(let w in k){let L=k[w];for(let N in L)h(L[N].object),delete L[N];delete k[w]}}delete n[W]}}function y(W){if(n[W.id]===void 0)return;let P=n[W.id];for(let I in P){let k=P[I];for(let w in k){let L=k[w];for(let N in L)h(L[N].object),delete L[N];delete k[w]}}delete n[W.id]}function x(W){for(let P in n){let I=n[P];for(let k in I){let w=I[k];if(w[W.id]===void 0)continue;let L=w[W.id];for(let N in L)h(L[N].object),delete L[N];delete w[W.id]}}}function C(W){for(let P in n){let I=n[P],k=W.isInstancedMesh===!0?W.id:0,w=I[k];if(w!==void 0){for(let L in w){let N=w[L];for(let V in N)h(N[V].object),delete N[V];delete w[L]}delete I[k],Object.keys(I).length===0&&delete n[P]}}}function D(){U(),o=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:v,disableUnusedAttributes:g}}function Sy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ty(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ai&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let C=x===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Nn&&x!==jn&&!C&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:y}}function Ey(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!v)r?h(null):c();else{let g=r?0:n,T=g*4,b=d.clippingState||null;l.value=b,b=h(m,u,T,p);for(let A=0;A!==T;++A)b[A]=e[A];d.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let _=f!==null?f.length:0,v=null;if(_!==0){if(v=l.value,m!==!0||v===null){let d=p+_*4,g=u.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let T=0,b=p;T!==_;++T,b+=4)o.copy(f[T]).applyMatrix4(g,a),o.normal.toArray(v,b),v[b+3]=o.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}var Yd=256,Ry=3,Cy=20,f0=256,d0=16,Py=3,Iy=new rt,Ly=new le,el=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Iy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Ly));let v=new Er(n,s,h);return v.position.copy(a),v.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yd,Jc(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ps?this._setSize(t.image.length===0?Yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tl(t,!1,!1),n=Math.log2(t)-Ry;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dy(),this._integrationMaterial=By());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/d0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Py)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(f0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ny());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dy(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f0}u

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
	`)}function By(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d0}},`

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
	`)}function Ny(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cy}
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
	`)}function zy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===bo||p===Ao)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new No(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===bo||p===Ao,_=p===Oi||p===ps;if(m||_){let v=e.get(u),d=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new el(i)),v=m?n.fromEquirectangular(u,v):n.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{let g=u.image;return m&&g&&g.height>0||_&&g&&l(g)?(n===null&&(n=new el(i)),v=m?n.fromEquirectangular(u):n.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",h),v.texture):null}}}return u}function a(u,p){return p===bo?u.mapping=Oi:p===Ao&&(u.mapping=ps),u}function l(u){let p=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Fy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function Uy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let v in _)t.update(_[v],i.ARRAY_BUFFER)}function f(m){let _=m.index,v=m.attributes.position,d=0;if(v===void 0)return;let g=_!==null?_.count:v.count-1,T=v.count>=65535?fo:uo,b=new T(Math.ceil(g/3)*6,1),A=b.array;if(_!==null){let x=_.array;d=_.version;for(let C=0,D=0;C<g;C+=3){let U=x[C+0],W=x[C+1],P=x[C+2];A[D++]=U,A[D++]=W,A[D++]=W,A[D++]=P,A[D++]=P,A[D++]=U}}else{d=v.version;for(let x=0,C=0;x<g;x+=3){let D=x+0,U=x+1,W=x+2;A[C++]=D,A[C++]=U,A[C++]=U,A[C++]=W,A[C++]=W,A[C++]=D}}b.version=d;let y=r.get(m);y&&t.remove(y),r.set(m,b)}function u(m){let _=r.get(m);if(_){let v=m.index;v!==null&&_.version<v.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Oy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let v=0;v<p;v++)_+=u[v];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ky(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hy(i,t,e){let n=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let b=a.attributes.position.count*T,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*A*4*f),x=new ao(y,b,A,f);x.type=jn,x.needsUpdate=!0;let C=T*4;for(let U=0;U<f;U++){let W=v[U],P=d[U],I=g[U],k=b*A*4*U;for(let w=0;w<W.count;w++){let L=w*C;p===!0&&(s.fromBufferAttribute(W,w),y[k+L+0]=s.x,y[k+L+1]=s.y,y[k+L+2]=s.z,y[k+L+3]=0),m===!0&&(s.fromBufferAttribute(P,w),y[k+L+4]=s.x,y[k+L+5]=s.y,y[k+L+6]=s.z,y[k+L+7]=0),_===!0&&(s.fromBufferAttribute(I,w),y[k+L+8]=s.x,y[k+L+9]=s.y,y[k+L+10]=s.z,y[k+L+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new ue(b,A)},n.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Vy={[Nh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Fh]:"CINEON_TONE_MAPPING",[Uh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function Xy(i,t,e,n,s,r){let o=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fn;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let f=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,f),p=new Sr(-1,1,1,-1,0,1),m=null,_=null,v=!1,d,g=null,T=[],b=!1,A=performance.now();this.setSize=function(y,x){o.setSize(y,x),a!==null&&a.setSize(y,x),l!==null&&l.setSize(y,x);for(let C=0;C<T.length;C++){let D=T[C];D.setSize&&D.setSize(y,x)}},this.setEffects=function(y){T=y,b=T.length>0&&T[0].isRenderPass===!0;let x=o.width,C=o.height;T.length>0&&a===null&&(a=new _n(x,C,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,C,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(U=>U.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new ri(x,C),r===!0&&(c.format=Si,c.type=Os)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let U=0;U<T.length;U++){let W=T[U];W.setSize&&W.setSize(x,C),D&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(y,x){if(v||y.toneMapping===Ai&&T.length===0)return!1;if(g=x,x!==null){let C=x.width,D=x.height;(o.width!==C||o.height!==D)&&this.setSize(C,D)}return b===!1&&y.setRenderTarget(o),d=y.toneMapping,y.toneMapping=Ai,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=d,v=!0;let x=performance.now(),C=(x-A)/1e3;A=x;let D=o,U=a;for(let W=0;W<T.length;W++){let P=T[W];P.enabled!==!1&&(P.render(y,U,D,C),P.needsSwap!==!1&&(D=U,U=U===a?l:a))}if(m!==y.outputColorSpace||_!==y.toneMapping){m=y.outputColorSpace,_=y.toneMapping,f.defines={},ge.getTransfer(m)===Te&&(f.defines.SRGB_TRANSFER="");let W=Vy[_];W&&(f.defines[W]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,y.setRenderTarget(g),y.render(u,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var p0=new un,m0=new ri(1,1),g0=new mo(1),x0=new ao,y0=new Xa,v0=new po,qd=[],Qd=[],jd=new Float32Array(16),Jd=new Float32Array(9),Kd=new Float32Array(4);function Dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),nn(e,n)}}function Jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),nn(e,n)}}function Ky(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),nn(e,n)}}function Zy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function sl(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(m0):r=p0,e.setTexture2D(t||r,s)}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||y0,s)}function cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(g0):r=v0,e.setTextureCube(t||r,s)}function lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||x0,s)}function hv(i){switch(i){case 5126:return Wy;case 35664:return Yy;case 35665:return qy;case 35666:return Qy;case 35674:return jy;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return Zy;case 35667:case 35671:return $y;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}function uv(i,t){i.uniform1fv(this.addr,t)}function fv(i,t){let e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function dv(i,t){let e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function pv(i,t){let e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function mv(i,t){let e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gv(i,t){let e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xv(i,t){let e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yv(i,t){i.uniform1iv(this.addr,t)}function vv(i,t){i.uniform2iv(this.addr,t)}function Mv(i,t){i.uniform3iv(this.addr,t)}function _v(i,t){i.uniform4iv(this.addr,t)}function wv(i,t){i.uniform1uiv(this.addr,t)}function bv(i,t){i.uniform2uiv(this.addr,t)}function Av(i,t){i.uniform3uiv(this.addr,t)}function Sv(i,t){i.uniform4uiv(this.addr,t)}function Tv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sl(m0):o=p0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ev(i,t,e){let n=this.cache,s=t.length,r=il(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||y0,r[o])}function Rv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sl(g0):o=v0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Cv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||x0,r[o])}function Pv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return yv;case 35667:case 35671:return vv;case 35668:case 35672:return Mv;case 35669:case 35673:return _v;case 5125:return wv;case 36294:return bv;case 36295:return Av;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hv(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pv(e.type)}},yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Zd(i,t){i.seq.push(t),i.map[t.id]=t}function Iv(i,t,e){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zd(e,c===void 0?new gu(a,i,t):new xu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new yu(a),Zd(e,f)),e=f}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Iv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lv=37297,Dv=0;function Bv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var t0=new se;function Nv(i){ge._getMatrix(t0,ge.workingColorSpace,i);let t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case so:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function e0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Bv(i.getShaderSource(t),a)}else return r}function zv(i,t){let e=Nv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fv={[Nh]:"Linear",[zh]:"Reinhard",[Fh]:"Cineon",[Uh]:"ACESFilmic",[kh]:"AgX",[Hh]:"Neutral",[Oh]:"Custom"};function Uv(i,t){let e=Fv[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zc=new rt;function Ov(){ge.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),t=Zc.y.toFixed(4),e=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function Hv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bo(i){return i!==""}function n0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(Vv,Xv)}function Xv(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(i){return i.replace(Wv,Yv)}function Yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function r0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var qv={[wo]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function Qv(i){return qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jv={[ps]:"ENVMAP_MODE_REFRACTION"};function Jv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kv={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[bd]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function Zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kv[i.combine]||"ENVMAP_BLENDING_NONE"}function $v(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Qv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jv(e),f=Zv(e),u=kv(e),p=Hv(r),m=s.createProgram(),_,v,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bo).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bo).join(`
`),v.length>0&&(v+=`
`)):(_=[r0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),v=[r0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?he.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,zv("linearToOutputTexel",e.outputColorSpace),Ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=vu(o),o=n0(o,e),o=i0(o,e),a=vu(a),a=n0(a,e),a=i0(a,e),o=s0(o),a=s0(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let g=d+_+o,T=d+v+a,b=$d(s,s.VERTEX_SHADER,g),A=$d(s,s.FRAGMENT_SHADER,T);s.attachShader(m,b),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(U){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(A)||"",k=W.trim(),w=P.trim(),L=I.trim(),N=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,A);else{let X=e0(s,b,"vertex"),B=e0(s,A,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+X+`
`+B)}else k!==""?ie("WebGLProgram: Program Info Log:",k):(w===""||L==="")&&(V=!1);V&&(U.diagnostics={runnable:N,programLog:k,vertexShader:{log:w,prefix:_},fragmentShader:{log:L,prefix:v}})}s.deleteShader(b),s.deleteShader(A),x=new Ir(s,m),C=Gv(s,m)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let C;this.getAttributes=function(){return C===void 0&&y(this),C};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Lv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var tM=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=tM++,this.code=t,this.usedTimes=0}};function eM(i){return i===ms||i===Co||i===Po}function nM(i,t,e,n,s,r){let o=new co,a=new Mu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,C,D,U,W,P){let I=U.fog,k=W.geometry,w=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||w,L),V=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&ie("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let B=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,H=B!==void 0?B.length:0,O=0;k.morphAttributes.position!==void 0&&(O=1),k.morphAttributes.normal!==void 0&&(O=2),k.morphAttributes.color!==void 0&&(O=3);let z,M,S,E;if(V){let zt=Ei[V];z=zt.vertexShader,M=zt.fragmentShader}else{z=x.vertexShader,M=x.fragmentShader;let zt=a.getVertexShaderStage(x),Yt=a.getFragmentShaderStage(x);a.update(x,zt,Yt),S=zt.id,E=Yt.id}let R=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),G=W.isInstancedMesh===!0,J=W.isBatchedMesh===!0,Z=!!x.map,q=!!x.matcap,tt=!!N,j=tt&&N.isPMREMTexture===!0,$=!!x.aoMap,st=!!x.lightMap,at=!!x.bumpMap&&x.wireframe===!1,ot=!!x.normalMap,mt=!!x.displacementMap,ft=!!x.emissiveMap,vt=!!x.metalnessMap,Dt=!!x.roughnessMap,Ft=x.anisotropy>0,et=x.clearcoat>0,Ct=x.diffuseRoughness>0,Pt=x.dispersion>0,Gt=x.retroreflectivity>0,yt=x.iridescence>0,me=x.sheen>0,Jt=x.transmission>0,Ht=Ft&&!!x.anisotropyMap,K=et&&!!x.clearcoatMap,Y=et&&!!x.clearcoatNormalMap,ct=et&&!!x.clearcoatRoughnessMap,wt=Ct&&!!x.diffuseRoughnessMap,xt=yt&&!!x.iridescenceMap,Rt=yt&&!!x.iridescenceThicknessMap,Et=me&&!!x.sheenColorMap,dt=me&&!!x.sheenRoughnessMap,gt=!!x.specularMap,Tt=!!x.specularColorMap,kt=!!x.specularIntensityMap,nt=Jt&&!!x.transmissionMap,pt=Jt&&!!x.thicknessMap,_t=!!x.gradientMap,bt=!!x.alphaMap,Bt=x.alphaTest>0,Nt=!!x.alphaHash,$t=!!x.extensions,Mt=Ai;x.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let oe=j?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,jt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:z,fragmentShader:M,defines:x.defines,customVertexShaderID:S,customFragmentShaderID:E,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:J,batchingColor:J&&W._colorsTexture!==null,instancing:G,instancingColor:G&&W.instanceColor!==null,instancingMorph:G&&W.morphTexture!==null,outputColorSpace:R===null?i.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Z,matcap:q,envMap:tt,envMapMode:tt&&N.mapping,envMapPMREM:j,envMapMaxLod:j?oe.length-1:null,envMapSize:j?oe[0].width:null,aoMap:$,lightMap:st,bumpMap:at,normalMap:ot,displacementMap:mt,emissiveMap:ft,normalMapObjectSpace:ot&&x.normalMapType===Ed,normalMapTangentSpace:ot&&x.normalMapType===Kh,packedNormalMap:ot&&x.normalMapType===Kh&&eM(x.normalMap.format),metalnessMap:vt,roughnessMap:Dt,anisotropy:Ft,anisotropyMap:Ht,clearcoat:et,clearcoatMap:K,clearcoatNormalMap:Y,clearcoatRoughnessMap:ct,diffuseRoughness:Ct,diffuseRoughnessMap:wt,dispersion:Pt,retroreflection:Gt,iridescence:yt,iridescenceMap:xt,iridescenceThicknessMap:Rt,sheen:me,sheenColorMap:Et,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:Tt,specularIntensityMap:kt,transmission:Jt,transmissionMap:nt,thicknessMap:pt,gradientMap:_t,opaque:x.transparent===!1&&x.blending===Cr&&x.alphaToCoverage===!1,alphaMap:bt,alphaTest:Bt,alphaHash:Nt,combine:x.combine,mapUv:Z&&p(x.map.channel),aoMapUv:$&&p(x.aoMap.channel),lightMapUv:st&&p(x.lightMap.channel),bumpMapUv:at&&p(x.bumpMap.channel),normalMapUv:ot&&p(x.normalMap.channel),displacementMapUv:mt&&p(x.displacementMap.channel),emissiveMapUv:ft&&p(x.emissiveMap.channel),metalnessMapUv:vt&&p(x.metalnessMap.channel),roughnessMapUv:Dt&&p(x.roughnessMap.channel),anisotropyMapUv:Ht&&p(x.anisotropyMap.channel),clearcoatMapUv:K&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:Y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(x.sheenRoughnessMap.channel),specularMapUv:gt&&p(x.specularMap.channel),specularColorMapUv:Tt&&p(x.specularColorMap.channel),specularIntensityMapUv:kt&&p(x.specularIntensityMap.channel),transmissionMapUv:nt&&p(x.transmissionMap.channel),thicknessMapUv:pt&&p(x.thicknessMap.channel),alphaMapUv:bt&&p(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ot||Ft),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!k.attributes.uv&&(Z||bt),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:F,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:O,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Z&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pe,flipSided:x.side===Qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||J)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function _(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)C.push(D),C.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(v(C,x),d(C,x)),C.push(x.customProgramCacheKey),C.join()}function v(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function d(x,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){let C=u[x.type],D;if(C){let U=Ei[C];D=kd.clone(U.uniforms)}else D=x.uniforms;return D}function T(x,C){let D=h.get(C);return D!==void 0?++D.usedTimes:(D=new $v(i,C,x,s),c.push(D),h.set(C,D)),D}function b(x){if(--x.usedTimes===0){let C=c.indexOf(x);c[C]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function y(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:g,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:y}}function iM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function o0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function a0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,_,v,d){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:v,group:d},i[t]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=m,g.materialVariant=o(u),g.groupOrder=_,g.renderOrder=u.renderOrder,g.z=v,g.group=d),t++,g}function l(u,p,m,_,v,d,g){g.reversedDepth===!0&&(v=-v);let T=a(u,p,m,_,v,d);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(u,p,m,_,v,d){let g=a(u,p,m,_,v,d);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):e.unshift(g)}function h(u,p){e.length>1&&e.sort(u||sM),n.length>1&&n.sort(p||o0),s.length>1&&s.sort(p||o0)}function f(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function rM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new a0,i.set(n,[o])):s>=r.length?(o=new a0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function oM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new le};break;case"SpotLight":e={position:new rt,direction:new rt,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function aM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cM=0;function lM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hM(i){let t=new oM,e=aM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new Ae,o=new Ae;function a(c){let h=0,f=0,u=0,p=0,m=0,_=0,v=0,d=0,g=0,T=0,b=0,A=0,y=0,x=0,C=0,D=0;c.sort(lM);for(let W=0,P=c.length;W<P;W++){let I=c[W],k=I.color,w=I.intensity,L=I.distance,N=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ms?N=I.shadow.map.texture:N=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*w,f+=k.g*w,u+=k.b*w;else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,B=e.get(I);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=N;let H=X.getViewportCount();for(let O=0;O<H;O++)n.sunShadowMatrix[_+O]=X.getMatrix(O),n.sunShadowCascade[_+O]=X._cascadeData[O];_+=H,m++}n.sun[p]=V,p++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,B=e.get(I);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[v]=B,n.directionalShadowMap[v]=N,n.directionalShadowMatrix[v]=I.shadow.matrix,A++}n.directional[v]=V,v++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(k).multiplyScalar(w),V.distance=L,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[g]=V;let X=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,X.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[g]=X.matrix,I.castShadow){let B=e.get(I);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=N,x++}g++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(k).multiplyScalar(w),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=V,T++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let X=I.shadow,B=e.get(I);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[d]=B,n.pointShadowMap[d]=N,n.pointShadowMatrix[d]=I.shadow.matrix,y++}n.point[d]=V,d++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(w),V.groundColor.copy(I.groundColor).multiplyScalar(w),n.hemi[b]=V,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==p||U.directionalLength!==v||U.pointLength!==d||U.spotLength!==g||U.rectAreaLength!==T||U.hemiLength!==b||U.numSunShadows!==m||U.numDirectionalShadows!==A||U.numPointShadows!==y||U.numSpotShadows!==x||U.numSpotMaps!==C)&&(n.sun.length=p,n.directional.length=v,n.spot.length=g,n.rectArea.length=T,n.point.length=d,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+C-D,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=D,U.sunLength=p,U.directionalLength=v,U.pointLength=d,U.spotLength=g,U.rectAreaLength=T,U.hemiLength=b,U.numSunShadows=m,U.numDirectionalShadows=A,U.numPointShadows=y,U.numSpotShadows=x,U.numSpotMaps=C,n.version=cM++)}function l(c,h){let f=0,u=0,p=0,m=0,_=0,v=0,d=h.matrixWorldInverse;for(let g=0,T=c.length;g<T;g++){let b=c[g];if(b.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(b.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),m++}else if(b.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),o.identity(),r.copy(b.matrixWorld),r.premultiply(d),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){let A=n.hemi[v];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:n}}function c0(i){let t=new hM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new c0(i),t.set(s,[a])):r>=o.length?(a=new c0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dM=`uniform sampler2D shadow_pass;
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
}`,pM=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],mM=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],l0=new Ae,Do=new rt,pu=new rt;function gM(i,t,e){let n=new zs,s=new ue,r=new ue,o=new de,a=new Qa,l=new ja,c={},h=e.maxTextureSize,f={[ds]:Qe,[Qe]:ds,[Pe]:Pe},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:fM,fragmentShader:dM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new fn;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new He(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let d=this.type;this.render=function(y,x,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||y.length===0)return;this.type===ld&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo);let D=i.getRenderTarget(),U=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Fs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=d!==this.type;I&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(w=>w.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,w=y.length;k<w;k++){let L=y[k],N=L.shadow;if(N===void 0){ie("WebGLShadowMap:",L,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();s.multiply(V),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,N.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=X,N.map===null||I===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Rr){if(L.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new _n(s.x,s.y,{format:ms,type:oi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),N.map.texture.name=L.name+".shadowMap",N.map.depthTexture=new ri(s.x,s.y,jn),N.map.depthTexture.name=L.name+".shadowMapDepth",N.map.depthTexture.format=_i,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ke,N.map.depthTexture.magFilter=ke}else L.isPointLight?(N.map=new No(s.x),N.map.depthTexture=new mo(s.x,zn)):(N.map=new _n(s.x,s.y),N.map.depthTexture=new ri(s.x,s.y,zn)),N.map.depthTexture.name=L.name+".shadowMap",N.map.depthTexture.format=_i,this.type===wo?(N.map.depthTexture.compareFunction=X?$h:Zh,N.map.depthTexture.minFilter=Mn,N.map.depthTexture.magFilter=Mn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ke,N.map.depthTexture.magFilter=ke);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let B=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();L.isPointLight!==!0&&N.updateMatrices(L,C);let H=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:C.layers;for(let O=0;O<B;O++){let z=N.getCamera(O);if(L.isPointLight){let M=N.camera,S=N.matrix,E=L.distance||M.far;E!==M.far&&(M.far=E,M.updateProjectionMatrix()),Do.setFromMatrixPosition(L.matrixWorld),M.position.copy(Do),pu.copy(M.position),pu.add(pM[O]),M.up.copy(mM[O]),M.lookAt(pu),M.updateMatrixWorld(),S.makeTranslation(-Do.x,-Do.y,-Do.z),l0.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),N._frustum.setFromProjectionMatrix(l0,M.coordinateSystem,M.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,O),i.clear();else{O===0&&(i.setRenderTarget(N.map),i.clear());let M=N.getViewport(O);o.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),P.viewport(o)}n=N.getFrustum(O),b(x,C,z,L,H,this.type)}N.isPointLightShadow!==!0&&this.type===Rr&&g(N,C),N.needsUpdate=!1}d=this.type,v.needsUpdate=!1,i.setRenderTarget(D,U,W)};function g(y,x){let C=t.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new _n(s.x,s.y,{format:ms,type:oi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,C,u,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,C,p,_,null)}function T(y,x,C,D){let U=null,W=C.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(W!==void 0)U=W;else if(U=C.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=U.uuid,I=x.uuid,k=c[P];k===void 0&&(k={},c[P]=k);let w=k[I];w===void 0&&(w=U.clone(),k[I]=w,x.addEventListener("dispose",A)),U=w}if(U.visible=x.visible,U.wireframe=x.wireframe,D===Rr?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:f[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,C.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let P=i.properties.get(U);P.light=C}return U}function b(y,x,C,D,U,W){if(y.visible===!1)return;if(y.layers.test(U)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&W===Rr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,y.matrixWorld);let k=t.update(y),w=y.material;if(Array.isArray(w)){let L=k.groups;for(let N=0,V=L.length;N<V;N++){let X=L[N],B=w[X.materialIndex];if(B&&B.visible){let H=T(y,B,D,W);y.onBeforeShadow(i,y,x,C,k,H,X),i.renderBufferDirect(C,null,k,H,y,X),y.onAfterShadow(i,y,x,C,k,H,X)}}}else if(w.visible){let L=T(y,w,D,W);y.onBeforeShadow(i,y,x,C,k,L,null),i.renderBufferDirect(C,null,k,L,y,null),y.onAfterShadow(i,y,x,C,k,L,null)}}let I=y.children;for(let k=0,w=I.length;k<w;k++)b(I[k],x,C,D,U,W)}function A(y){y.target.removeEventListener("dispose",A);for(let C in c){let D=c[C],U=y.target.uuid;U in D&&(D[U].dispose(),delete D[U])}}}function xM(i,t){function e(){let nt=!1,pt=new de,_t=null,bt=new de(0,0,0,0);return{setMask:function(Bt){_t!==Bt&&!nt&&(i.colorMask(Bt,Bt,Bt,Bt),_t=Bt)},setLocked:function(Bt){nt=Bt},setClear:function(Bt,Nt,$t,Mt,oe){oe===!0&&(Bt*=Mt,Nt*=Mt,$t*=Mt),pt.set(Bt,Nt,$t,Mt),bt.equals(pt)===!1&&(i.clearColor(Bt,Nt,$t,Mt),bt.copy(pt))},reset:function(){nt=!1,_t=null,bt.set(-1,0,0,0)}}}function n(){let nt=!1,pt=!1,_t=null,bt=null,Bt=null;return{setReversed:function(Nt){if(pt!==Nt){let $t=t.get("EXT_clip_control");Nt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),pt=Nt;let Mt=Bt;Bt=null,this.setClear(Mt)}},getReversed:function(){return pt},setTest:function(Nt){Nt?F(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(Nt){_t!==Nt&&!nt&&(i.depthMask(Nt),_t=Nt)},setFunc:function(Nt){if(pt&&(Nt=Ud[Nt]),bt!==Nt){switch(Nt){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case yr:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Nt}},setLocked:function(Nt){nt=Nt},setClear:function(Nt){Bt!==Nt&&(Bt=Nt,pt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){nt=!1,_t=null,bt=null,Bt=null,pt=!1}}}function s(){let nt=!1,pt=null,_t=null,bt=null,Bt=null,Nt=null,$t=null,Mt=null,oe=null;return{setTest:function(jt){nt||(jt?F(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(jt){pt!==jt&&!nt&&(i.stencilMask(jt),pt=jt)},setFunc:function(jt,zt,Yt){(_t!==jt||bt!==zt||Bt!==Yt)&&(i.stencilFunc(jt,zt,Yt),_t=jt,bt=zt,Bt=Yt)},setOp:function(jt,zt,Yt){(Nt!==jt||$t!==zt||Mt!==Yt)&&(i.stencilOp(jt,zt,Yt),Nt=jt,$t=zt,Mt=Yt)},setLocked:function(jt){nt=jt},setClear:function(jt){oe!==jt&&(i.clearStencil(jt),oe=jt)},reset:function(){nt=!1,pt=null,_t=null,bt=null,Bt=null,Nt=null,$t=null,Mt=null,oe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],_=null,v=!1,d=null,g=null,T=null,b=null,A=null,y=null,x=null,C=new le(0,0,0),D=0,U=!1,W=null,P=null,I=null,k=null,w=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),N=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),N=V>=2);let B=null,H={},O=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),M=new de().fromArray(O),S=new de().fromArray(z);function E(nt,pt,_t,bt){let Bt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(nt,Nt),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<_t;$t++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(pt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Nt}let R={};R[i.TEXTURE_2D]=E(i.TEXTURE_2D,i.TEXTURE_2D,1),R[i.TEXTURE_CUBE_MAP]=E(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[i.TEXTURE_2D_ARRAY]=E(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),R[i.TEXTURE_3D]=E(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(xr),ot(!1),mt(Rh),F(i.CULL_FACE),st(Fs);function F(nt){h[nt]!==!0&&(i.enable(nt),h[nt]=!0)}function G(nt){h[nt]!==!1&&(i.disable(nt),h[nt]=!1)}function J(nt,pt){return nt===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[nt]===pt?!1:(i.bindFramebuffer(nt,pt),u[nt]=pt,!0)}function Z(nt){return nt===i.FRAMEBUFFER&&(nt=i.DRAW_FRAMEBUFFER),u[nt]||null}function q(nt,pt){let _t=m,bt=!1;if(nt){_t=p.get(pt),_t===void 0&&(_t=[],p.set(pt,_t));let Bt=nt.textures;if(_t.length!==Bt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,$t=Bt.length;Nt<$t;Nt++)_t[Nt]=i.COLOR_ATTACHMENT0+Nt;_t.length=Bt.length,bt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,bt=!0);bt&&i.drawBuffers(_t)}function tt(nt){return _!==nt?(i.useProgram(nt),_=nt,!0):!1}let j={[Us]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[ud]:i.FUNC_REVERSE_SUBTRACT};j[fd]=i.MIN,j[dd]=i.MAX;let $={[lc]:i.ZERO,[hc]:i.ONE,[pd]:i.SRC_COLOR,[Lh]:i.SRC_ALPHA,[yd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[uc]:i.DST_ALPHA,[md]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[fc]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[_d]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function st(nt,pt,_t,bt,Bt,Nt,$t,Mt,oe,jt){if(nt===Fs){v===!0&&(G(i.BLEND),v=!1);return}if(v===!1&&(F(i.BLEND),v=!0),nt!==cc){if(nt!==d||jt!==U){if((g!==Us||A!==Us)&&(i.blendEquation(i.FUNC_ADD),g=Us,A=Us),jt)switch(nt){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",nt);break}T=null,b=null,y=null,x=null,C.set(0,0,0),D=0,d=nt,U=jt}return}Bt=Bt||pt,Nt=Nt||_t,$t=$t||bt,(pt!==g||Bt!==A)&&(i.blendEquationSeparate(j[pt],j[Bt]),g=pt,A=Bt),(_t!==T||bt!==b||Nt!==y||$t!==x)&&(i.blendFuncSeparate($[_t],$[bt],$[Nt],$[$t]),T=_t,b=bt,y=Nt,x=$t),(Mt.equals(C)===!1||oe!==D)&&(i.blendColor(Mt.r,Mt.g,Mt.b,oe),C.copy(Mt),D=oe),d=nt,U=!1}function at(nt,pt){nt.side===Pe?G(i.CULL_FACE):F(i.CULL_FACE);let _t=nt.side===Qe;pt&&(_t=!_t),ot(_t),nt.blending===Cr&&nt.transparent===!1?st(Fs):st(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),o.setFunc(nt.depthFunc),o.setTest(nt.depthTest),o.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let bt=nt.stencilWrite;a.setTest(bt),bt&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),vt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(nt){W!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),W=nt)}function mt(nt){nt!==ad?(F(i.CULL_FACE),nt!==P&&(nt===Rh?i.cullFace(i.BACK):nt===cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),P=nt}function ft(nt){nt!==I&&(N&&i.lineWidth(nt),I=nt)}function vt(nt,pt,_t){nt?(F(i.POLYGON_OFFSET_FILL),(k!==pt||w!==_t)&&(k=pt,w=_t,o.getReversed()&&(pt=-pt,_t=-_t),i.polygonOffset(pt,_t))):G(i.POLYGON_OFFSET_FILL)}function Dt(nt){nt?F(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function Ft(nt){nt===void 0&&(nt=i.TEXTURE0+L-1),B!==nt&&(i.activeTexture(nt),B=nt)}function et(nt,pt,_t){_t===void 0&&(B===null?_t=i.TEXTURE0+L-1:_t=B);let bt=H[_t];bt===void 0&&(bt={type:void 0,texture:void 0},H[_t]=bt),(bt.type!==nt||bt.texture!==pt)&&(B!==_t&&(i.activeTexture(_t),B=_t),i.bindTexture(nt,pt||R[nt]),bt.type=nt,bt.texture=pt)}function Ct(){let nt=H[B];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function yt(){try{i.texSubImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function me(){try{i.texSubImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function K(){try{i.texStorage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function Y(){try{i.texStorage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function ct(){try{i.texImage2D(...arguments)}catch(nt){te("WebGLState:",nt)}}function wt(){try{i.texImage3D(...arguments)}catch(nt){te("WebGLState:",nt)}}function xt(nt){return f[nt]!==void 0?f[nt]:i.getParameter(nt)}function Rt(nt,pt){f[nt]!==pt&&(i.pixelStorei(nt,pt),f[nt]=pt)}function Et(nt){M.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),M.copy(nt))}function dt(nt){S.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),S.copy(nt))}function gt(nt,pt){let _t=c.get(pt);_t===void 0&&(_t=new WeakMap,c.set(pt,_t));let bt=_t.get(nt);bt===void 0&&(bt=i.getUniformBlockIndex(pt,nt.name),i.uniformBlockBinding(pt,bt,bt),_t.set(nt,bt))}function Tt(nt,pt,_t){let Bt=c.get(pt).get(nt);l[Bt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,_t),l[Bt]=_t)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},B=null,H={},u={},l={},p=new WeakMap,m=[],_=null,v=!1,d=null,g=null,T=null,b=null,A=null,y=null,x=null,C=new le(0,0,0),D=0,U=!1,W=null,P=null,I=null,k=null,w=null,M.set(0,0,i.canvas.width,i.canvas.height),S.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:G,bindFramebuffer:J,getBoundFramebuffer:Z,drawBuffers:q,useProgram:tt,setBlending:st,setMaterial:at,setFlipSided:ot,setCullFace:mt,setLineWidth:ft,setPolygonOffset:vt,setScissorTest:Dt,activeTexture:Ft,bindTexture:et,unbindTexture:Ct,compressedTexImage2D:Pt,compressedTexImage3D:Gt,texImage2D:ct,texImage3D:wt,pixelStorei:Rt,getParameter:xt,updateUBOMapping:gt,uniformBlockBinding:Tt,texStorage2D:K,texStorage3D:Y,texSubImage2D:yt,texSubImage3D:me,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Ht,scissor:Et,viewport:dt,reset:kt}}function yM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,_=new FinalizationRegistry(K=>m.delete(K)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(K,Y){return v?new OffscreenCanvas(K,Y):oo("canvas")}function g(K,Y,ct){let wt=1,xt=Ht(K);if((xt.width>ct||xt.height>ct)&&(wt=ct/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement<"u"&&K instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&K instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&K instanceof ImageBitmap||typeof VideoFrame<"u"&&K instanceof VideoFrame){let Rt=Math.floor(wt*xt.width),Et=Math.floor(wt*xt.height);u===void 0&&(u=d(Rt,Et));let dt=Y?d(Rt,Et):u;return dt.width=Rt,dt.height=Et,dt.getContext("2d").drawImage(K,0,0,Rt,Et),ie("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Rt+"x"+Et+")."),dt}else return"data"in K&&ie("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),K;return K}function T(K){return K.type===jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:K.generateMipmaps}function b(K){i.generateMipmap(K)}function A(K){return K.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:K.isWebGL3DRenderTarget?i.TEXTURE_3D:K.isWebGLArrayRenderTarget||K.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(K,Y,ct,wt,xt,Rt=!1){if(K!==null){if(i[K]!==void 0)return i[K];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+K+"'")}let Et;wt&&(Et=t.get("EXT_texture_norm16"),Et||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=Y;if(Y===i.RED&&(ct===i.FLOAT&&(dt=i.R32F),ct===i.HALF_FLOAT&&(dt=i.R16F),ct===i.UNSIGNED_BYTE&&(dt=i.R8),ct===i.UNSIGNED_SHORT&&Et&&(dt=Et.R16_EXT),ct===i.SHORT&&Et&&(dt=Et.R16_SNORM_EXT)),Y===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(dt=i.R8UI),ct===i.UNSIGNED_SHORT&&(dt=i.R16UI),ct===i.UNSIGNED_INT&&(dt=i.R32UI),ct===i.BYTE&&(dt=i.R8I),ct===i.SHORT&&(dt=i.R16I),ct===i.INT&&(dt=i.R32I)),Y===i.RG&&(ct===i.FLOAT&&(dt=i.RG32F),ct===i.HALF_FLOAT&&(dt=i.RG16F),ct===i.UNSIGNED_BYTE&&(dt=i.RG8),ct===i.UNSIGNED_SHORT&&Et&&(dt=Et.RG16_EXT),ct===i.SHORT&&Et&&(dt=Et.RG16_SNORM_EXT)),Y===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(dt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(dt=i.RG16UI),ct===i.UNSIGNED_INT&&(dt=i.RG32UI),ct===i.BYTE&&(dt=i.RG8I),ct===i.SHORT&&(dt=i.RG16I),ct===i.INT&&(dt=i.RG32I)),Y===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),ct===i.UNSIGNED_INT&&(dt=i.RGB32UI),ct===i.BYTE&&(dt=i.RGB8I),ct===i.SHORT&&(dt=i.RGB16I),ct===i.INT&&(dt=i.RGB32I)),Y===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(dt=i.RGBA32UI),ct===i.BYTE&&(dt=i.RGBA8I),ct===i.SHORT&&(dt=i.RGBA16I),ct===i.INT&&(dt=i.RGBA32I)),Y===i.RGB&&(ct===i.UNSIGNED_SHORT&&Et&&(dt=Et.RGB16_EXT),ct===i.SHORT&&Et&&(dt=Et.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),Y===i.RGBA){let gt=Rt?so:ge.getTransfer(xt);ct===i.FLOAT&&(dt=i.RGBA32F),ct===i.HALF_FLOAT&&(dt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(dt=gt===Te?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&Et&&(dt=Et.RGBA16_EXT),ct===i.SHORT&&Et&&(dt=Et.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(K,Y){let ct;return K?Y===null||Y===zn||Y===Os?ct=i.DEPTH24_STENCIL8:Y===jn?ct=i.DEPTH32F_STENCIL8:Y===Pr&&(ct=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):Y===null||Y===zn||Y===Os?ct=i.DEPTH_COMPONENT24:Y===jn?ct=i.DEPTH_COMPONENT32F:Y===Pr&&(ct=i.DEPTH_COMPONENT16),ct}function C(K,Y){return T(K)===!0||K.isFramebufferTexture&&K.minFilter!==ke&&K.minFilter!==Mn?Math.log2(Math.max(Y.width,Y.height))+1:K.mipmaps.length>0?K.mipmaps.length:K.isCompressedTexture&&Array.isArray(K.image)?Y.mipmaps.length:1}function D(K){let Y=new WeakRef(K);n.get(K).__ref=Y,m.add(Y),_.register(K,Y,Y)}function U(K){let Y=n.get(K).__ref;Y!==void 0&&(m.delete(Y),_.unregister(Y))}function W(K){I(K.target)}function P(K){k(K.target)}function I(K){K.removeEventListener("dispose",W),U(K),L(K),K.isVideoTexture&&h.delete(K),K.isHTMLTexture&&f.delete(K)}function k(K){K.removeEventListener("dispose",P),U(K),V(K)}function w(){for(let K of m){let Y=K.deref();Y!==void 0&&(Y.isRenderTarget===!0?k(Y):I(Y))}m.clear(),f.clear()}function L(K){let Y=n.get(K);if(Y.__webglInit===void 0)return;let ct=K.source,wt=p.get(ct);if(wt){let xt=wt[Y.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&N(K),Object.keys(wt).length===0&&p.delete(ct)}n.remove(K)}function N(K){let Y=n.get(K);i.deleteTexture(Y.__webglTexture);let ct=K.source,wt=p.get(ct);delete wt[Y.__cacheKey],o.memory.textures--}function V(K){let Y=n.get(K);Y.__depthDisposeCallback&&Y.__depthDisposeCallback();let ct=K.depthTexture;if(ct&&ct.renderTarget===K&&I(ct),K.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(Y.__webglFramebuffer[xt]))for(let Rt=0;Rt<Y.__webglFramebuffer[xt].length;Rt++)i.deleteFramebuffer(Y.__webglFramebuffer[xt][Rt]);else i.deleteFramebuffer(Y.__webglFramebuffer[xt]);Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer[xt])}else{if(Array.isArray(Y.__webglFramebuffer))for(let xt=0;xt<Y.__webglFramebuffer.length;xt++)i.deleteFramebuffer(Y.__webglFramebuffer[xt]);else i.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&i.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let xt=0;xt<Y.__webglColorRenderbuffer.length;xt++)Y.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(Y.__webglColorRenderbuffer[xt]);Y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}let wt=K.textures;for(let xt=0,Rt=wt.length;xt<Rt;xt++){let Et=n.get(wt[xt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(wt[xt])}n.remove(K)}let X=0;function B(){X=0}function H(){return X}function O(K){X=K}function z(){let K=X;return K>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(K+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,K}function M(K){let Y=[];return Y.push(K.wrapS),Y.push(K.wrapT),Y.push(K.wrapR||0),Y.push(K.magFilter),Y.push(K.minFilter),Y.push(K.anisotropy),Y.push(K.internalFormat),Y.push(K.format),Y.push(K.type),Y.push(K.generateMipmaps),Y.push(K.mipmapsAutoUpdate),Y.push(K.premultiplyAlpha),Y.push(K.flipY),Y.push(K.unpackAlignment),Y.push(K.colorSpace),Y.join()}function S(K,Y){let ct=n.get(K);if(K.isVideoTexture&&me(K),K.isRenderTargetTexture===!1&&K.isExternalTexture!==!0&&K.version>0&&ct.__version!==K.version){let wt=K.image;if(wt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{st(ct,K,Y);return}}else K.isExternalTexture&&(ct.__webglTexture=K.sourceTexture?K.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+Y)}function E(K,Y){let ct=n.get(K);if(K.isRenderTargetTexture===!1&&K.version>0&&ct.__version!==K.version){st(ct,K,Y);return}else K.isExternalTexture&&(ct.__webglTexture=K.sourceTexture?K.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+Y)}function R(K,Y){let ct=n.get(K);if(K.isRenderTargetTexture===!1&&K.version>0&&ct.__version!==K.version){st(ct,K,Y);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+Y)}function F(K,Y){let ct=n.get(K);if(K.version>0&&ct.__version!==K.version){at(ct,K,Y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+Y)}let G={[Ua]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},J={[ke]:i.NEAREST,[dc]:i.NEAREST_MIPMAP_NEAREST,[Vh]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Sd]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Z={[Cd]:i.NEVER,[tu]:i.ALWAYS,[Pd]:i.LESS,[Zh]:i.LEQUAL,[Id]:i.EQUAL,[$h]:i.GEQUAL,[Ld]:i.GREATER,[Dd]:i.NOTEQUAL};function q(K,Y){let ct=Y.magFilter,wt=Y.minFilter;if(Y.type===jn&&Y.format!==_i&&Y.format!==Si&&t.has("OES_texture_float_linear")===!1&&((ct!==ke||wt!==ke&&wt!==dc)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ct=ke,wt=wt!==ke&&wt!==Mn&&Y.mipmaps.length>0?dc:ke),i.texParameteri(K,i.TEXTURE_WRAP_S,G[Y.wrapS]),i.texParameteri(K,i.TEXTURE_WRAP_T,G[Y.wrapT]),(K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY)&&i.texParameteri(K,i.TEXTURE_WRAP_R,G[Y.wrapR]),i.texParameteri(K,i.TEXTURE_MAG_FILTER,J[ct]),i.texParameteri(K,i.TEXTURE_MIN_FILTER,J[wt]),Y.compareFunction&&(i.texParameteri(K,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(K,i.TEXTURE_COMPARE_FUNC,Z[Y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(Y.magFilter===ke||Y.minFilter!==Vh&&Y.minFilter!==ki||Y.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(Y.anisotropy>1||n.get(Y).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(K,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Y.anisotropy,s.getMaxAnisotropy())),n.get(Y).__currentAnisotropy=Y.anisotropy}}}function tt(K,Y){let ct=!1;K.__webglInit===void 0&&(K.__webglInit=!0,Y.addEventListener("dispose",W),D(Y));let wt=Y.source,xt=p.get(wt);xt===void 0&&(xt={},p.set(wt,xt));let Rt=M(Y);if(Rt!==K.__cacheKey){xt[Rt]===void 0&&(xt[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),xt[Rt].usedTimes++;let Et=xt[K.__cacheKey];Et!==void 0&&(xt[K.__cacheKey].usedTimes--,Et.usedTimes===0&&N(Y)),K.__cacheKey=Rt,K.__webglTexture=xt[Rt].texture}return ct}function j(K,Y,ct){return Math.floor(Math.floor(K/ct)/Y)}function $(K,Y,ct,wt){let Rt=K.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,ct,wt,Y.data);else{Rt.sort((kt,nt)=>kt.start-nt.start);let Et=0;for(let kt=1;kt<Rt.length;kt++){let nt=Rt[Et],pt=Rt[kt],_t=nt.start+nt.count,bt=j(pt.start,Y.width,4),Bt=j(nt.start,Y.width,4);pt.start<=_t+1&&bt===Bt&&j(pt.start+pt.count-1,Y.width,4)===bt?nt.count=Math.max(nt.count,pt.start+pt.count-nt.start):(++Et,Rt[Et]=pt)}Rt.length=Et+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,Y.width);for(let kt=0,nt=Rt.length;kt<nt;kt++){let pt=Rt[kt],_t=Math.floor(pt.start/4),bt=Math.ceil(pt.count/4),Bt=_t%Y.width,Nt=Math.floor(_t/Y.width),$t=bt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Bt,Nt,$t,Mt,ct,wt,Y.data)}K.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function st(K,Y,ct){let wt=i.TEXTURE_2D;(Y.isDataArrayTexture||Y.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),Y.isData3DTexture&&(wt=i.TEXTURE_3D);let xt=tt(K,Y),Rt=Y.source;e.bindTexture(wt,K.__webglTexture,i.TEXTURE0+ct);let Et=n.get(Rt);if(Rt.version!==Et.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&Y.image instanceof ImageBitmap)===!1){let Mt=ge.getPrimaries(ge.workingColorSpace),oe=Y.colorSpace===ci?null:ge.getPrimaries(Y.colorSpace),jt=Y.colorSpace===ci||Mt===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,Y.unpackAlignment);let gt=g(Y.image,!1,s.maxTextureSize);gt=Jt(Y,gt);let Tt=r.convert(Y.format,Y.colorSpace),kt=r.convert(Y.type),nt=y(Y.internalFormat,Tt,kt,Y.normalized,Y.colorSpace,Y.isVideoTexture);q(wt,Y);let pt,_t=Y.mipmaps,bt=Y.isVideoTexture!==!0,Bt=Et.__version===void 0||xt===!0,Nt=Rt.dataReady,$t=C(Y,gt);if(Y.isDepthTexture)nt=x(Y.format===Si,Y.type),Bt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,nt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,Tt,kt,null));else if(Y.isDataTexture)if(_t.length>0){bt&&Bt&&e.texStorage2D(i.TEXTURE_2D,$t,nt,_t[0].width,_t[0].height);for(let Mt=0,oe=_t.length;Mt<oe;Mt++)pt=_t[Mt],bt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,Tt,kt,pt.data):e.texImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,Tt,kt,pt.data);Y.generateMipmaps=!1}else bt?(Bt&&e.texStorage2D(i.TEXTURE_2D,$t,nt,gt.width,gt.height),Nt&&$(Y,gt,Tt,kt)):e.texImage2D(i.TEXTURE_2D,0,nt,gt.width,gt.height,0,Tt,kt,gt.data);else if(Y.isCompressedTexture)if(Y.isCompressedArrayTexture){bt&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,nt,_t[0].width,_t[0].height,gt.depth);for(let Mt=0,oe=_t.length;Mt<oe;Mt++)if(pt=_t[Mt],Y.format!==ai)if(Tt!==null)if(bt){if(Nt)if(Y.layerUpdates.size>0){let jt=au(pt.width,pt.height,Y.format,Y.type);for(let zt of Y.layerUpdates){let Yt=pt.data.subarray(zt*jt/pt.data.BYTES_PER_ELEMENT,(zt+1)*jt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,zt,pt.width,pt.height,1,Tt,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,pt.width,pt.height,gt.depth,Tt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,nt,pt.width,pt.height,gt.depth,0,pt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,pt.width,pt.height,gt.depth,Tt,kt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,nt,pt.width,pt.height,gt.depth,0,Tt,kt,pt.data);Y.layerUpdates.size>0&&Y.clearLayerUpdates()}else{bt&&Bt&&e.texStorage2D(i.TEXTURE_2D,$t,nt,_t[0].width,_t[0].height);for(let Mt=0,oe=_t.length;Mt<oe;Mt++)pt=_t[Mt],Y.format!==ai?Tt!==null?bt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,Tt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,pt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,Tt,kt,pt.data):e.texImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,Tt,kt,pt.data)}else if(Y.isDataArrayTexture)if(bt){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,nt,gt.width,gt.height,gt.depth),Nt)if(Y.layerUpdates.size>0){let Mt=au(gt.width,gt.height,Y.format,Y.type);for(let oe of Y.layerUpdates){let jt=gt.data.subarray(oe*Mt/gt.data.BYTES_PER_ELEMENT,(oe+1)*Mt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,gt.width,gt.height,1,Tt,kt,jt)}Y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Tt,kt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,gt.width,gt.height,gt.depth,0,Tt,kt,gt.data);else if(Y.isData3DTexture)bt?(Bt&&e.texStorage3D(i.TEXTURE_3D,$t,nt,gt.width,gt.height,gt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Tt,kt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,gt.width,gt.height,gt.depth,0,Tt,kt,gt.data);else if(Y.isFramebufferTexture){if(Bt)if(bt)e.texStorage2D(i.TEXTURE_2D,$t,nt,gt.width,gt.height);else{let Mt=gt.width,oe=gt.height;for(let jt=0;jt<$t;jt++)e.texImage2D(i.TEXTURE_2D,jt,nt,Mt,oe,0,Tt,kt,null),Mt>>=1,oe>>=1}}else if(Y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Mt){Mt.appendChild(gt),f.add(Y),Mt.onpaint=Yt=>{let ve=Yt.changedElements;for(let wn of f)ve.includes(wn.image)&&(wn.needsUpdate=!0)},Mt.requestPaint();return}let oe;try{oe=Mt.getElementImageDefaultSize(gt)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;Mt.requestPaint();return}let jt=Math.ceil(oe.width),zt=Math.ceil(oe.height);if(jt===0||zt===0)return;(Bt||K.__width!==jt||K.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,jt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),K.__width=jt,K.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:jt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(bt&&Bt){let Mt=Ht(_t[0]);e.texStorage2D(i.TEXTURE_2D,$t,nt,Mt.width,Mt.height)}for(let Mt=0,oe=_t.length;Mt<oe;Mt++)pt=_t[Mt],bt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt,kt,pt):e.texImage2D(i.TEXTURE_2D,Mt,nt,Tt,kt,pt);Y.generateMipmaps=!1}else if(bt){if(Bt){let Mt=Ht(gt);e.texStorage2D(i.TEXTURE_2D,$t,nt,Mt.width,Mt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,kt,gt)}else e.texImage2D(i.TEXTURE_2D,0,nt,Tt,kt,gt);T(Y)&&Y.mipmapsAutoUpdate===!0&&b(wt),Et.__version=Rt.version,Y.onUpdate&&Y.onUpdate(Y)}K.__version=Y.version}function at(K,Y,ct){if(Y.image.length!==6)return;let wt=tt(K,Y),xt=Y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+ct);let Rt=n.get(xt);if(xt.version!==Rt.__version||wt===!0){e.activeTexture(i.TEXTURE0+ct);let Et=ge.getPrimaries(ge.workingColorSpace),dt=Y.colorSpace===ci?null:ge.getPrimaries(Y.colorSpace),gt=Y.colorSpace===ci||Et===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,Y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Tt=Y.isCompressedTexture||Y.image[0].isCompressedTexture,kt=Y.image[0]&&Y.image[0].isDataTexture,nt=[];for(let zt=0;zt<6;zt++)!Tt&&!kt?nt[zt]=g(Y.image[zt],!0,s.maxCubemapSize):nt[zt]=kt?Y.image[zt].image:Y.image[zt],nt[zt]=Jt(Y,nt[zt]);let pt=nt[0],_t=r.convert(Y.format,Y.colorSpace),bt=r.convert(Y.type),Bt=y(Y.internalFormat,_t,bt,Y.normalized,Y.colorSpace),Nt=Y.isVideoTexture!==!0,$t=Rt.__version===void 0||wt===!0,Mt=xt.dataReady,oe=C(Y,pt);q(i.TEXTURE_CUBE_MAP,Y);let jt;if(Y.isDepthTexture){if(Bt=x(Y.format===Si,Y.type),$t)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,pt.width,pt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Bt,pt.width,pt.height,0,_t,bt,null)}else if(Tt){Nt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Bt,pt.width,pt.height);for(let zt=0;zt<6;zt++){jt=nt[zt].mipmaps;for(let Yt=0;Yt<jt.length;Yt++){let ve=jt[Yt];Y.format!==ai?_t!==null?Nt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt,0,0,ve.width,ve.height,_t,ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt,Bt,ve.width,ve.height,0,ve.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt,0,0,ve.width,ve.height,_t,bt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt,Bt,ve.width,ve.height,0,_t,bt,ve.data)}}}else{if(jt=Y.mipmaps,Nt&&$t){jt.length>0&&oe++;let zt=Ht(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Bt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(kt){Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,nt[zt].width,nt[zt].height,_t,bt,nt[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Bt,nt[zt].width,nt[zt].height,0,_t,bt,nt[zt].data);for(let Yt=0;Yt<jt.length;Yt++){let wn=jt[Yt].image[zt].image;Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt+1,0,0,wn.width,wn.height,_t,bt,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt+1,Bt,wn.width,wn.height,0,_t,bt,wn.data)}}else{Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,_t,bt,nt[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Bt,_t,bt,nt[zt]);for(let Yt=0;Yt<jt.length;Yt++){let ve=jt[Yt];Nt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt+1,0,0,_t,bt,ve.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt+1,Bt,_t,bt,ve.image[zt])}}}T(Y)&&Y.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Rt.__version=xt.version,Y.onUpdate&&Y.onUpdate(Y)}K.__version=Y.version}function ot(K,Y,ct,wt,xt,Rt){let Et=r.convert(ct.format,ct.colorSpace),dt=r.convert(ct.type),gt=y(ct.internalFormat,Et,dt,ct.normalized,ct.colorSpace),Tt=n.get(Y),kt=n.get(ct);if(kt.__renderTarget=Y,!Tt.__hasExternalTextures){let nt=Math.max(1,Y.width>>Rt),pt=Math.max(1,Y.height>>Rt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Rt,gt,nt,pt,Y.depth,0,Et,dt,null):e.texImage2D(xt,Rt,gt,nt,pt,0,Et,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,K),yt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,xt,kt.__webglTexture,0,Gt(Y)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,xt,kt.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(K,Y,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,K),Y.depthBuffer){let wt=Y.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Rt=x(Y.stencilBuffer,xt),Et=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(Y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(Y),Rt,Y.width,Y.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(Y),Rt,Y.width,Y.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,K)}else{let wt=Y.textures;for(let xt=0;xt<wt.length;xt++){let Rt=wt[xt],Et=r.convert(Rt.format,Rt.colorSpace),dt=r.convert(Rt.type),gt=y(Rt.internalFormat,Et,dt,Rt.normalized,Rt.colorSpace);yt(Y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(Y),gt,Y.width,Y.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(Y),gt,Y.width,Y.height):i.renderbufferStorage(i.RENDERBUFFER,gt,Y.width,Y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(K,Y,ct){let wt=Y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,K),!(Y.depthTexture&&Y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(Y.depthTexture);xt.__renderTarget=Y;let Rt=wt?Y.depthTexture.image[0]:Y.depthTexture.image;(!xt.__webglTexture||Rt.width!==Y.width||Rt.height!==Y.height)&&(Rt.width=Y.width,Rt.height=Y.height,Y.depthTexture.needsUpdate=!0),wt?F(Y.depthTexture,0):S(Y.depthTexture,0);let Et=xt.__webglTexture,dt=Gt(Y),gt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,Tt=Y.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(Y.depthTexture.format===_i)yt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,gt,Et,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,gt,Et,0);else if(Y.depthTexture.format===Si)yt(Y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,gt,Et,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,gt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(K){let Y=n.get(K),ct=K.isWebGLCubeRenderTarget===!0;if(Y.__boundDepthTexture!==K.depthTexture){let wt=K.depthTexture;if(Y.__depthDisposeCallback&&Y.__depthDisposeCallback(),wt){let xt=()=>{delete Y.__boundDepthTexture,delete Y.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),Y.__depthDisposeCallback=xt}Y.__boundDepthTexture=wt}if(K.depthTexture&&!Y.__autoAllocateDepthBuffer)if(ct)for(let wt=0;wt<6;wt++)ft(Y.__webglFramebuffer[wt],K,wt);else K.texture.mipmaps.length>0?ft(Y.__webglFramebuffer[0],K,0):ft(Y.__webglFramebuffer,K,0);else if(ct){Y.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer[wt]),Y.__webglDepthbuffer[wt]===void 0)Y.__webglDepthbuffer[wt]=i.createRenderbuffer(),mt(Y.__webglDepthbuffer[wt],K,!1);else{let xt=K.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=Y.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Rt)}}else if(K.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglFramebuffer),Y.__webglDepthbuffer===void 0)Y.__webglDepthbuffer=i.createRenderbuffer(),mt(Y.__webglDepthbuffer,K,!1);else{let xt=K.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=Y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(K,Y,ct){let wt=n.get(K);Y!==void 0&&ot(wt.__webglFramebuffer,K,K.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&vt(K)}function Ft(K){let Y=K.texture,ct=n.get(K),wt=n.get(Y);K.addEventListener("dispose",P),D(K);let xt=K.textures,Rt=K.isWebGLCubeRenderTarget===!0,Et=xt.length>1;if(Et||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=Y.version,o.memory.textures++),Rt){ct.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(Y.mipmaps.length>0){ct.__webglFramebuffer[dt]=[];for(let gt=0;gt<Y.mipmaps.length;gt++)ct.__webglFramebuffer[dt][gt]=i.createFramebuffer()}else ct.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(Y.mipmaps.length>0){ct.__webglFramebuffer=[];for(let dt=0;dt<Y.mipmaps.length;dt++)ct.__webglFramebuffer[dt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(Et)for(let dt=0,gt=xt.length;dt<gt;dt++){let Tt=n.get(xt[dt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(K.samples>0&&yt(K)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let dt=0;dt<xt.length;dt++){let gt=xt[dt];ct.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[dt]);let Tt=r.convert(gt.format,gt.colorSpace),kt=r.convert(gt.type),nt=y(gt.internalFormat,Tt,kt,gt.normalized,gt.colorSpace,K.isXRRenderTarget===!0),pt=Gt(K);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,nt,K.width,K.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),K.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(ct.__webglDepthRenderbuffer,K,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),q(i.TEXTURE_CUBE_MAP,Y);for(let dt=0;dt<6;dt++)if(Y.mipmaps.length>0)for(let gt=0;gt<Y.mipmaps.length;gt++)ot(ct.__webglFramebuffer[dt][gt],K,Y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else ot(ct.__webglFramebuffer[dt],K,Y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);T(Y)?b(i.TEXTURE_CUBE_MAP):Y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,Y.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let dt=0,gt=xt.length;dt<gt;dt++){let Tt=xt[dt],kt=n.get(Tt),nt=i.TEXTURE_2D;(K.isWebGL3DRenderTarget||K.isWebGLArrayRenderTarget)&&(nt=K.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,kt.__webglTexture),q(nt,Tt),ot(ct.__webglFramebuffer,K,Tt,i.COLOR_ATTACHMENT0+dt,nt,0),T(Tt)&&b(nt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((K.isWebGL3DRenderTarget||K.isWebGLArrayRenderTarget)&&(dt=K.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,wt.__webglTexture),q(dt,Y),Y.mipmaps.length>0)for(let gt=0;gt<Y.mipmaps.length;gt++)ot(ct.__webglFramebuffer[gt],K,Y,i.COLOR_ATTACHMENT0,dt,gt);else ot(ct.__webglFramebuffer,K,Y,i.COLOR_ATTACHMENT0,dt,0);T(Y)?b(dt):Y.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,Y.mipmaps.length-1),e.unbindTexture()}K.depthBuffer&&vt(K)}function et(K){let Y=K.textures;for(let ct=0,wt=Y.length;ct<wt;ct++){let xt=Y[ct];if(T(xt)&&xt.mipmapsAutoUpdate===!0){let Rt=A(K),Et=n.get(xt).__webglTexture;e.bindTexture(Rt,Et),b(Rt),e.unbindTexture()}}}let Ct=[];function Pt(K){if(K.samples>0){if(yt(K)===!1){let Y=K.textures,ct=K.width,wt=K.height,xt=i.COLOR_BUFFER_BIT,Rt=K.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(K),dt=Y.length>1;if(dt)for(let Tt=0;Tt<Y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),K.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Tt=0;Tt<Y.length;Tt++){if(K.resolveDepthBuffer&&(K.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),K.stencilBuffer&&K.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let kt=n.get(Y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,ct,wt,0,0,ct,wt,xt,i.NEAREST),l===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+Tt),K.depthBuffer&&K.storeMultisampledDepthBuffer===!1&&Ct.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Tt=0;Tt<Y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Tt]);let kt=n.get(Y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(K.depthBuffer&&K.storeMultisampledDepthBuffer===!1&&l){let Y=K.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Y])}}}function Gt(K){return Math.min(s.maxSamples,K.samples)}function yt(K){let Y=n.get(K);return K.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&Y.__useRenderToTexture!==!1}function me(K){let Y=o.render.frame;h.get(K)!==Y&&(h.set(K,Y),K.update())}function Jt(K,Y){let ct=K.colorSpace,wt=K.format,xt=K.type;return K.isCompressedTexture===!0||K.isVideoTexture===!0||ct!==as&&ct!==ci&&(ge.getTransfer(ct)===Te?(wt!==ai||xt!==Nn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",ct)),Y}function Ht(K){return typeof HTMLImageElement<"u"&&K instanceof HTMLImageElement?(c.width=K.naturalWidth||K.width,c.height=K.naturalHeight||K.height):typeof VideoFrame<"u"&&K instanceof VideoFrame?(c.width=K.displayWidth,c.height=K.displayHeight):(c.width=K.width,c.height=K.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.getTextureUnits=H,this.setTextureUnits=O,this.setTexture2D=S,this.setTexture2DArray=E,this.setTexture3D=R,this.setTextureCube=F,this.rebindTextures=Dt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=yt,this.dispose=w}function vM(i,t){function e(n,s=ci){let r,o=ge.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===pc)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===jh)return i.RGB;if(n===ai)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Jh)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===So||n===To||n===Eo||n===Ro)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===_c||n===wc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Sc||n===Tc||n===Ec||n===Rc||n===Co||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Sc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return r.COMPRESSED_R11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc||n===Bc||n===Nc||n===zc||n===Fc||n===Uc||n===Oc||n===kc||n===Hc||n===Gc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===Wc||n===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xc)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Qc||n===Po||n===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_M=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:MM,fragmentShader:_M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new xo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,_=typeof XRWebGLBinding<"u",v=new wu,d={},g=e.getContextAttributes(),T=null,b=null,A=[],y=[],x=new ue,C=null,D=null,U=new vn;U.viewport=new de;let W=new vn;W.viewport=new de;let P=[U,W],I=new oc,k=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let S=A[M];return S===void 0&&(S=new _r,A[M]=S),S.getTargetRaySpace()},this.getControllerGrip=function(M){let S=A[M];return S===void 0&&(S=new _r,A[M]=S),S.getGripSpace()},this.getHand=function(M){let S=A[M];return S===void 0&&(S=new _r,A[M]=S),S.getHandSpace()};function L(M){let S=y.indexOf(M.inputSource);if(S===-1)return;let E=A[S];E!==void 0&&(E.update(M.inputSource,M.frame,c||o),E.dispatchEvent({type:M.type,data:M.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let M=0;M<A.length;M++){let S=y[M];S!==null&&(y[M]=null,A[M].disconnect(S))}k=null,w=null,v.reset();for(let M in d)delete d[M];if(t.setRenderTarget(T),p=null,u=null,f=null,s=null,b=null,z.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(x.width,x.height,!1),D!==null){let M=D.camera;M.fov=D.fov,M.zoom=D.zoom,M.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){a=M,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let E=null,R=null,F=null;g.depth&&(F=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,E=g.stencil?Si:_i,R=g.stencil?Os:zn);let G={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(G),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new _n(u.textureWidth,u.textureHeight,{format:ai,type:Nn,depthTexture:new ri(u.textureWidth,u.textureHeight,R,void 0,void 0,void 0,void 0,void 0,void 0,E),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let E={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,E),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new _n(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),z.setContext(s),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(M){for(let S=0;S<M.removed.length;S++){let E=M.removed[S],R=y.indexOf(E);R>=0&&(y[R]=null,A[R].disconnect(E))}for(let S=0;S<M.added.length;S++){let E=M.added[S],R=y.indexOf(E);if(R===-1){for(let G=0;G<A.length;G++)if(G>=y.length){y.push(E),R=G;break}else if(y[G]===null){y[G]=E,R=G;break}if(R===-1)break}let F=A[R];F&&F.connect(E)}}function X(M,S){S===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(S.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let S=M.near,E=M.far;v.texture!==null&&(v.depthNear>0&&(S=v.depthNear),v.depthFar>0&&(E=v.depthFar)),I.near=W.near=U.near=S,I.far=W.far=U.far=E,(k!==I.near||w!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,w=I.far),I.layers.mask=M.layers.mask|6,U.layers.mask=I.layers.mask&-5,W.layers.mask=I.layers.mask&-3;let R=M.parent,F=I.cameras;X(I,R);for(let G=0;G<F.length;G++)X(F[G],R);I.projectionMatrix.copy(U.projectionMatrix),I.projectionMatrixInverse.copy(U.projectionMatrixInverse),D===null&&M.isPerspectiveCamera&&(D={camera:M,fov:M.fov,zoom:M.zoom}),B(M,I,R)};function B(M,S,E){E===null?M.matrix.copy(S.matrixWorld):(M.matrix.copy(E.matrixWorld),M.matrix.invert(),M.matrix.multiply(S.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(S.projectionMatrix),M.projectionMatrixInverse.copy(S.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=Ha*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(M){l=M,u!==null&&(u.fixedFoveation=M),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=M)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(M){return d[M]};let H=null;function O(M,S){if(h=S.getViewerPose(c||o),m=S,h!==null){let E=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let R=!1;E.length!==I.cameras.length&&(I.cameras.length=0,R=!0);for(let Z=0;Z<E.length;Z++){let q=E[Z],tt=null;if(p!==null)tt=p.getViewport(q);else{let $=f.getViewSubImage(u,q);tt=$.viewport,Z===0&&(t.setRenderTargetTextures(b,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(b))}let j=P[Z];j===void 0&&(j=new vn,j.layers.enable(Z),j.viewport=new de,P[Z]=j),j.matrix.fromArray(q.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(q.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(tt.x,tt.y,tt.width,tt.height),Z===0&&(I.matrix.copy(j.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),R===!0&&I.cameras.push(j)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Z=f.getDepthInformation(E[0]);Z&&Z.isValid&&Z.texture&&v.init(Z,s.renderState)}if(F&&F.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Z=0;Z<E.length;Z++){let q=E[Z].camera;if(q){let tt=d[q];tt||(tt=new go,d[q]=tt);let j=f.getCameraImage(q);tt.sourceTexture=j}}}}for(let E=0;E<A.length;E++){let R=y[E],F=A[E];R!==null&&F!==void 0&&F.update(R,S,c||o)}H&&H(M,S),S.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:S}),m=null}let z=new h0;z.setAnimationLoop(O),this.setAnimationLoop=function(M){H=M},this.dispose=function(){}}},wM=new Ae,M0=new se;M0.set(-1,0,0,0,1,0,0,0,1);function bM(i,t){function e(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function n(v,d){d.color.getRGB(v.fogColor.value,su(i)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function s(v,d,g,T,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(v,d):d.isMeshLambertMaterial?(r(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(v,d),f(v,d)):d.isMeshPhongMaterial?(r(v,d),h(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(v,d),u(v,d),d.isMeshPhysicalMaterial&&p(v,d,b)):d.isMeshMatcapMaterial?(r(v,d),m(v,d)):d.isMeshDepthMaterial?r(v,d):d.isMeshDistanceMaterial?(r(v,d),_(v,d)):d.isMeshNormalMaterial?r(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,T):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,e(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,e(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,e(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Qe&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,e(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Qe&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,e(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,e(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let g=t.get(d),T=g.envMap,b=g.envMapRotation;T&&(v.envMap.value=T,v.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(M0),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,e(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,T){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=T*.5,d.map&&(v.map.value=d.map,e(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,e(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,e(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,e(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function h(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function u(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qe&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function _(v,d){let g=t.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AM(i,t,e,n){let s={},r={};function o(g,T){let b=T.program;n.uniformBlockBinding(g,b,s[g.id])}function a(g,T){let b=s[g.id];b===void 0&&(m(g),b=l(g),s[g.id]=b,g.addEventListener("dispose",v));let A=T.program;n.updateUBOMapping(g,A);let y=t.render.frame;r[g.id]!==y&&(c(g),r[g.id]=y)}function l(g){let T=i.createBuffer(),b=g.__size,A=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(g){let T=s[g.id],b=g.uniforms,A=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,x=b.length;y<x;y++){let C=b[y];if(Array.isArray(C))for(let D=0,U=C.length;D<U;D++)h(C[D],y,D,A);else h(C,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(g,T,b,A){if(u(g,T,b,A)===!0){let y=g.__offset,x=g.value;if(Array.isArray(x)){let C=0;for(let D=0;D<x.length;D++){let U=x[D],W=_(U,!0);f(U,g.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,g.__data)}}function f(g,T,b){typeof g=="number"||typeof g=="boolean"?T[b]=g:g.isMatrix3?(T[b]=g.elements[0],T[b+1]=g.elements[1],T[b+2]=g.elements[2],T[b+3]=0,T[b+4]=g.elements[3],T[b+5]=g.elements[4],T[b+6]=g.elements[5],T[b+7]=0,T[b+8]=g.elements[6],T[b+9]=g.elements[7],T[b+10]=g.elements[8],T[b+11]=0):ArrayBuffer.isView(g)?T.set(g.subarray(0,T.length-b),b):g.toArray(T,b)}function u(g,T,b,A){let y=g.value,x=T+"_"+b;if(Array.isArray(y)){A[x]===void 0&&(A[x]=[]);let C=A[x],D=!1;for(let U=0;U<y.length;U++)p(y[U],C,U)===!0&&(D=!0);return D}return p(y,A,x)}function p(g,T,b){if(T[b]===void 0)return typeof g=="number"||typeof g=="boolean"?T[b]=g:ArrayBuffer.isView(g)?T[b]=g.slice():T[b]=g.clone(),!0;{let A=T[b];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return T[b]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(g){let T=g.uniforms,b=0,A=16;for(let x=0,C=T.length;x<C;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let U=0,W=D.length;U<W;U++){let P=D[U],I=Array.isArray(P.value)?P.value:[P.value],k=Array.isArray(T[x])||Array.isArray(P.value),w=b;for(let N=0,V=I.length;N<V;N++){let X=I[N],B=_(X,k),H=b%A,O=H%B.boundary,z=H+O;b+=O,z!==0&&A-z<B.storage&&(b+=A-z),N===0&&(w=b),b+=B.storage}let L=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new L((b-w)/Float32Array.BYTES_PER_ELEMENT),P.__offset=w}}let y=b%A;return y>0&&(b+=A-y),g.__size=b,g.__cache={},this}function _(g,T){let b={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(b.boundary=4,b.storage=4):g.isVector2?(b.boundary=8,b.storage=8):g.isVector3||g.isColor?(b.boundary=16,b.storage=12):g.isVector4?(b.boundary=16,b.storage=16):g.isMatrix3?(b.boundary=16,b.storage=48):g.isMatrix4?(b.boundary=16,b.storage=64):g.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(b.boundary=16,b.storage=g.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",g),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function v(g){let T=g.target;T.removeEventListener("dispose",v),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:d}}var SM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function TM(){return Ti===null&&(Ti=new br(SM,16,16,ms,oi),Ti.name="DFG_LUT",Ti.minFilter=Mn,Ti.magFilter=Mn,Ti.wrapS=vi,Ti.wrapT=vi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var nl=class{constructor(t={}){let{canvas:e=Nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Nn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=p,v=new Set([vc,yc,xc]),d=new Set([Nn,zn,Pr,Os,mc,gc]),g=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,x=[],C=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,W=!1,P=null,I=null,k=null,w=null;this._outputColorSpace=on;let L=0,N=0,V=null,X=-1,B=null,H=new de,O=new de,z=null,M=new le(0),S=0,E=e.width,R=e.height,F=1,G=null,J=null,Z=new de(0,0,E,R),q=new de(0,0,E,R),tt=!1,j=new zs,$=new Ya,st=!1,at=!1,ot=new Ae,mt=new rt,ft=new de,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Ft(){return V===null?F:1}let et=n;function Ct(Q,it){return e.getContext(Q,it)}let Pt,Gt,yt,me,Jt,Ht,K,Y,ct,wt,xt,Rt,Et,dt,gt,Tt,kt,nt,pt,_t,bt,Bt,Nt;try{let Q={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),et===null){let it="webgl2";if(et=Ct(it,Q),et===null)throw Ct(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(Q){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),te("WebGLRenderer: "+Q.message),Q}function $t(){Pt=new Fy(et),Pt.init(),bt=new vM(et,Pt),Gt=new Ty(et,Pt,t,bt),yt=new xM(et,Pt),Gt.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),I=et.createFramebuffer(),k=et.createFramebuffer(),w=et.createFramebuffer(),me=new ky(et),Jt=new iM,Ht=new yM(et,Pt,yt,Jt,Gt,bt,me),K=new zy(U),Y=new Og(et),Bt=new Ay(et,Y),ct=new Uy(et,Y,me,Bt),wt=new Gy(et,ct,Y,Bt,me),nt=new Hy(et,Gt,Ht),gt=new Ey(Jt),xt=new nM(U,K,Pt,Gt,Bt,gt),Rt=new bM(U,Jt),Et=new rM,dt=new uM(Pt),kt=new by(U,K,yt,wt,m,l),Tt=new gM(U,wt,Gt),Nt=new AM(et,me,Gt,yt),pt=new Sy(et,Pt,me),_t=new Oy(et,Pt,me),me.programs=xt.programs,U.capabilities=Gt,U.extensions=Pt,U.properties=Jt,U.renderLists=Et,U.shadowMap=Tt,U.state=yt,U.info=me}_!==Nn&&(D=new Xy(_,e.width,e.height,a,s,r));let Mt=new bu(U,et);this.xr=Mt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let Q=Pt.get("WEBGL_lose_context");Q&&Q.loseContext()},this.forceContextRestore=function(){let Q=Pt.get("WEBGL_lose_context");Q&&Q.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(Q){Q===void 0||Q===F||(F=Q,this.setSize(E,R,!1))},this.getSize=function(Q){return Q.set(E,R)},this.setSize=function(Q,it,ut=!0){if(Mt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}E=Q,R=it,e.width=Math.floor(Q*F),e.height=Math.floor(it*F),ut===!0&&(e.style.width=Q+"px",e.style.height=it+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,Q,it)},this.getDrawingBufferSize=function(Q){return Q.set(E*F,R*F).floor()},this.setDrawingBufferSize=function(Q,it,ut){E=Q,R=it,F=ut,e.width=Math.floor(Q*ut),e.height=Math.floor(it*ut),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,Q,it)},this.setEffects=function(Q){if(_===Nn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Q){for(let it=0;it<Q.length;it++)if(Q[it].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(Q||[])},this.getCurrentViewport=function(Q){return Q.copy(H)},this.getViewport=function(Q){return Q.copy(Z)},this.setViewport=function(Q,it,ut,lt){Q.isVector4?Z.set(Q.x,Q.y,Q.z,Q.w):Z.set(Q,it,ut,lt),yt.viewport(H.copy(Z).multiplyScalar(Ft()).round())},this.getScissor=function(Q){return Q.copy(q)},this.setScissor=function(Q,it,ut,lt){Q.isVector4?q.set(Q.x,Q.y,Q.z,Q.w):q.set(Q,it,ut,lt),yt.scissor(O.copy(q).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(Q){yt.setScissorTest(tt=Q)},this.setOpaqueSort=function(Q){G=Q},this.setTransparentSort=function(Q){J=Q},this.getClearColor=function(Q){return Q.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(Q=!0,it=!0,ut=!0){let lt=0;if(Q){let ht=!1;if(V!==null){let It=V.texture.format;ht=v.has(It)}if(ht){let It=V.texture.type,Xt=d.has(It),Lt=kt.getClearColor(),Ut=kt.getClearAlpha(),Kt=Lt.r,Zt=Lt.g,ae=Lt.b;Xt?(g[0]=Kt,g[1]=Zt,g[2]=ae,g[3]=Ut,et.clearBufferuiv(et.COLOR,0,g)):(T[0]=Kt,T[1]=Zt,T[2]=ae,T[3]=Ut,et.clearBufferiv(et.COLOR,0,T))}else lt|=et.COLOR_BUFFER_BIT}it&&(lt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(lt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&et.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Q){Q.setRenderer(this),P=Q},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),D!==null&&D.dispose(),kt.dispose(),Et.dispose(),dt.dispose(),Ht.dispose(),Jt.dispose(),K.dispose(),wt.dispose(),ct.dispose(),Bt.dispose(),Nt.dispose(),xt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Zs),Mt.removeEventListener("sessionend",$s),Ke.stop()};function oe(Q){Q.preventDefault(),nu("WebGLRenderer: Context Lost."),W=!0}function jt(){nu("WebGLRenderer: Context Restored."),W=!1;let Q=me.autoReset,it=Tt.enabled,ut=Tt.autoUpdate,lt=Tt.needsUpdate,ht=Tt.type;$t(),me.autoReset=Q,Tt.enabled=it,Tt.autoUpdate=ut,Tt.needsUpdate=lt,Tt.type=ht}function zt(Q){te("WebGLRenderer: A WebGL context could not be created. Reason: ",Q.statusMessage)}function Yt(Q){let it=Q.target;it.removeEventListener("dispose",Yt),ve(it)}function ve(Q){wn(Q),Jt.remove(Q)}function wn(Q){let it=Jt.get(Q).programs;it!==void 0&&(it.forEach(function(ut){xt.releaseProgram(ut)}),(Q.isShaderMaterial||Q.isNodeMaterial)&&xt.releaseShaderCache(Q))}this.renderBufferDirect=function(Q,it,ut,lt,ht,It){it===null&&(it=vt);let Xt=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Lt=Zr(Q,it,ut,lt,ht);yt.setMaterial(lt,Xt);let Ut=ut.index,Kt=1;if(lt.wireframe===!0){if(Ut=ct.getWireframeAttribute(ut),Ut===void 0)return;Kt=2}let Zt=ut.drawRange,ae=ut.attributes.position,qt=Zt.start*Kt,ce=(Zt.start+Zt.count)*Kt;It!==null&&(qt=Math.max(qt,It.start*Kt),ce=Math.min(ce,(It.start+It.count)*Kt)),Ut!==null?(qt=Math.max(qt,0),ce=Math.min(ce,Ut.count)):ae!=null&&(qt=Math.max(qt,0),ce=Math.min(ce,ae.count));let Ne=ce-qt;if(Ne<0||Ne===1/0)return;Bt.setup(ht,lt,Lt,ut,Ut);let Se,Ce=pt;if(Ut!==null&&(Se=Y.get(Ut),Ce=_t,Ce.setIndex(Se)),ht.isMesh)lt.wireframe===!0?(yt.setLineWidth(lt.wireframeLinewidth*Ft()),Ce.setMode(et.LINES)):Ce.setMode(et.TRIANGLES);else if(ht.isLine){let an=lt.linewidth;an===void 0&&(an=1),yt.setLineWidth(an*Ft()),ht.isLineSegments?Ce.setMode(et.LINES):ht.isLineLoop?Ce.setMode(et.LINE_LOOP):Ce.setMode(et.LINE_STRIP)}else ht.isPoints?Ce.setMode(et.POINTS):ht.isSprite&&Ce.setMode(et.TRIANGLES);if(ht.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let an=ht._multiDrawStarts,Qt=ht._multiDrawCounts,yn=ht._multiDrawCount,be=Ut?Y.get(Ut).bytesPerElement:1,Rs=Jt.get(lt).currentProgram.getUniforms();for(let cn=0;cn<yn;cn++)Rs.setValue(et,"_gl_DrawID",cn),Ce.render(an[cn]/be,Qt[cn])}else if(ht.isInstancedMesh)Ce.renderInstances(qt,Ne,ht.count);else if(ut.isInstancedBufferGeometry){let an=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Qt=Math.min(ut.instanceCount,an);Ce.renderInstances(qt,Ne,Qt)}else Ce.render(qt,Ne)};function we(Q,it,ut,lt){P!==null&&Q.isNodeMaterial&&P.setObject(lt,Q),st===!0&&gt.setState(Q,ut,!1),Q.transparent===!0&&Q.side===Pe&&Q.forceSinglePass===!1?(Q.side=Qe,Q.needsUpdate=!0,Es(Q,it,lt),Q.side=ds,Q.needsUpdate=!0,Es(Q,it,lt),Q.side=Pe):Es(Q,it,lt)}this.compile=function(Q,it,ut=null){ut===null&&(ut=Q),P!==null&&P.renderStart(Q,it,ut),y=dt.get(ut),y.init(it),C.push(y),ut.traverseVisible(function(ht){ht.isLight&&ht.layers.test(it.layers)&&(y.pushLight(ht),ht.castShadow&&y.pushShadow(ht))}),Q!==ut&&Q.traverseVisible(function(ht){ht.isLight&&ht.layers.test(it.layers)&&(y.pushLight(ht),ht.castShadow&&y.pushShadow(ht))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),at=this.localClippingEnabled,st=gt.init(this.clippingPlanes,at),st===!0&&gt.setGlobalState(this.clippingPlanes,it),P!==null&&Tt.render(y.state.shadowsArray,ut,it);let lt=new Set;return Q.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let It=ht.material;if(It)if(Array.isArray(It))for(let Xt=0;Xt<It.length;Xt++){let Lt=It[Xt];we(Lt,ut,it,ht),lt.add(Lt)}else we(It,ut,it,ht),lt.add(It)}),y=C.pop(),P!==null&&P.renderEnd(),lt},this.compileAsync=function(Q,it,ut=null){let lt=this.compile(Q,it,ut);return new Promise(ht=>{function It(){if(lt.forEach(function(Xt){let Ut=Jt.get(Xt).currentProgram;(Ut===void 0||Ut.isReady())&&lt.delete(Xt)}),lt.size===0){ht(Q);return}setTimeout(It,10)}Pt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Ss=null;function Ks(Q){Ss&&Ss(Q)}function Zs(){Ke.stop()}function $s(){Ke.start()}let Ke=new h0;Ke.setAnimationLoop(Ks),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(Q){Ss=Q,Mt.setAnimationLoop(Q),Q===null?Ke.stop():Ke.start()},Mt.addEventListener("sessionstart",Zs),Mt.addEventListener("sessionend",$s),this.render=function(Q,it){if(it!==void 0&&it.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;P!==null&&P.renderStart(Q,it);let ut=Mt.enabled===!0&&Mt.isPresenting===!0,lt=D!==null&&(V===null||ut)&&D.begin(U,V);if(Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(it),it=Mt.getCamera()),Q.isScene===!0&&Q.onBeforeRender(U,Q,it,V),y=dt.get(Q,C.length),y.init(it),y.state.textureUnits=Ht.getTextureUnits(),C.push(y),ot.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?$.setFromArrayCamera(it):j.setFromProjectionMatrix(ot,Qn,it.reversedDepth),at=this.localClippingEnabled,st=gt.init(this.clippingPlanes,at),A=Et.get(Q,x.length),A.init(),x.push(A),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Xt=U.xr.getDepthSensingMesh();Xt!==null&&Cn(Xt,it,-1/0,U.sortObjects)}Cn(Q,it,0,U.sortObjects),A.finish(),P!==null&&P.updateLights(y.state.lightsArray),U.sortObjects===!0&&A.sort(G,J),Dt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Dt&&kt.addToRenderList(A,Q),this.info.autoReset===!0&&this.info.reset(),st===!0&&gt.beginShadows();let ht=y.state.shadowsArray;if(Tt.render(ht,Q,it),st===!0&&gt.endShadows(),(lt&&D.hasRenderPass())===!1){let Xt=A.opaque,Lt=A.transmissive;if(y.setupLights(),it.isArrayCamera){let Ut=it.cameras;if(Lt.length>0)for(let Kt=0,Zt=Ut.length;Kt<Zt;Kt++){let ae=Ut[Kt];tr(Xt,Lt,Q,ae)}Dt&&kt.render(Q);for(let Kt=0,Zt=Ut.length;Kt<Zt;Kt++){let ae=Ut[Kt];Pn(A,Q,ae,ae.viewport)}}else Lt.length>0&&tr(Xt,Lt,Q,it),Dt&&kt.render(Q),Pn(A,Q,it)}V!==null&&N===0&&(Ht.updateMultisampleRenderTarget(V),Ht.updateRenderTargetMipmap(V)),lt&&D.end(U),Q.isScene===!0&&Q.onAfterRender(U,Q,it),Bt.resetDefaultState(),X=-1,B=null,C.pop(),C.length>0?(y=C[C.length-1],Ht.setTextureUnits(y.state.textureUnits),st===!0&&gt.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,P!==null&&P.renderEnd()};function Cn(Q,it,ut,lt){if(Q.visible===!1)return;if(Q.layers.test(it.layers)){if(Q.isGroup)ut=Q.renderOrder;else if(Q.isLOD)Q.autoUpdate===!0&&Q.update(it);else if(Q.isLight)y.pushLight(Q),Q.castShadow&&y.pushShadow(Q);else if(Q.isSprite){let Xt=it.isArrayCamera?$:j;if(!Q.frustumCulled||Q.intersectsFrustum(Xt)){lt&&ft.setFromMatrixPosition(Q.matrixWorld).applyMatrix4(ot);let Lt=wt.update(Q),Ut=Q.material;Ut.visible&&A.push(Q,Lt,Ut,ut,ft.z,null,it)}}else if(Q.isMesh||Q.isLine||Q.isPoints){let Xt=it.isArrayCamera?$:j;if(!Q.frustumCulled||Q.intersectsFrustum(Xt)){let Lt=wt.update(Q),Ut=Q.material;if(lt&&(Q.boundingSphere!==void 0?(Q.boundingSphere===null&&Q.computeBoundingSphere(),ft.copy(Q.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),ft.copy(Lt.boundingSphere.center)),ft.applyMatrix4(Q.matrixWorld).applyMatrix4(ot)),Array.isArray(Ut)){let Kt=Lt.groups;for(let Zt=0,ae=Kt.length;Zt<ae;Zt++){let qt=Kt[Zt],ce=Ut[qt.materialIndex];ce&&ce.visible&&A.push(Q,Lt,ce,ut,ft.z,qt,it)}}else Ut.visible&&A.push(Q,Lt,Ut,ut,ft.z,null,it)}}}let It=Q.children;for(let Xt=0,Lt=It.length;Xt<Lt;Xt++)Cn(It[Xt],it,ut,lt)}function Pn(Q,it,ut,lt){let{opaque:ht,transmissive:It,transparent:Xt}=Q;y.setupLightsView(ut),st===!0&&gt.setGlobalState(U.clippingPlanes,ut),lt&&yt.viewport(H.copy(lt)),ht.length>0&&es(ht,it,ut),It.length>0&&es(It,it,ut),Xt.length>0&&es(Xt,it,ut),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function tr(Q,it,ut,lt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[lt.id]===void 0){let qt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[lt.id]=new _n(1,1,{generateMipmaps:!0,type:qt?oi:Nn,minFilter:ki,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let It=y.state.transmissionRenderTarget[lt.id],Xt=lt.viewport||H;It.setSize(Xt.z*U.transmissionResolutionScale,Xt.w*U.transmissionResolutionScale);let Lt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),Kt=U.getActiveMipmapLevel();U.setRenderTarget(It),U.getClearColor(M),S=U.getClearAlpha(),S<1&&U.setClearColor(16777215,.5),U.clear(),Dt&&kt.render(ut);let Zt=U.toneMapping;U.toneMapping=Ai;let ae=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),y.setupLightsView(lt),st===!0&&gt.setGlobalState(U.clippingPlanes,lt),es(Q,ut,lt),Ht.updateMultisampleRenderTarget(It),Ht.updateRenderTargetMipmap(It),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ce=0,Ne=it.length;ce<Ne;ce++){let Se=it[ce],{object:Ce,geometry:an,material:Qt,group:yn}=Se;if(Qt.side===Pe&&Ce.layers.test(lt.layers)){let be=Qt.side;Qt.side=Qe,Qt.needsUpdate=!0,Xn(Ce,ut,lt,an,Qt,yn),Qt.side=be,Qt.needsUpdate=!0,qt=!0}}qt===!0&&(Ht.updateMultisampleRenderTarget(It),Ht.updateRenderTargetMipmap(It))}U.setRenderTarget(Lt,Ut,Kt),U.setClearColor(M,S),ae!==void 0&&(lt.viewport=ae),U.toneMapping=Zt}function es(Q,it,ut){let lt=it.isScene===!0?it.overrideMaterial:null;for(let ht=0,It=Q.length;ht<It;ht++){let Xt=Q[ht],{object:Lt,geometry:Ut,group:Kt}=Xt,Zt=Xt.material;Zt.allowOverride===!0&&lt!==null&&(Zt=lt),Lt.layers.test(ut.layers)&&Xn(Lt,it,ut,Ut,Zt,Kt)}}function Xn(Q,it,ut,lt,ht,It){P!==null&&ht.isNodeMaterial&&P.setObject(Q,ht),Q.onBeforeRender(U,it,ut,lt,ht,It),Q.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,Q.matrixWorld),Q.normalMatrix.getNormalMatrix(Q.modelViewMatrix),ht.onBeforeRender(U,it,ut,lt,Q,It),ht.transparent===!0&&ht.side===Pe&&ht.forceSinglePass===!1?(ht.side=Qe,ht.needsUpdate=!0,U.renderBufferDirect(ut,it,lt,ht,Q,It),ht.side=ds,ht.needsUpdate=!0,U.renderBufferDirect(ut,it,lt,ht,Q,It),ht.side=Pe):U.renderBufferDirect(ut,it,lt,ht,Q,It),Q.onAfterRender(U,it,ut,lt,ht,It)}function Ts(Q){let it=0;for(let ut of Q)ut.texture!==null&&it++;return it}function Es(Q,it,ut){it.isScene!==!0&&(it=vt);let lt=Jt.get(Q),ht=y.state.lights,It=y.state.shadowsArray,Xt=ht.state.version,Lt=xt.getParameters(Q,ht.state,It,it,ut,y.state.lightProbeGridArray),Ut=xt.getProgramCacheKey(Lt),Kt=lt.programs;lt.environment=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?it.environment:null,lt.fog=it.fog;let Zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap;lt.envMap=K.get(Q.envMap||lt.environment,Zt),lt.envMapRotation=lt.environment!==null&&Q.envMap===null?it.environmentRotation:Q.envMapRotation,Kt===void 0&&(Q.addEventListener("dispose",Yt),Kt=new Map,lt.programs=Kt,lt.programVariants=new Map);let ae=Kt.get(Ut);if(ae!==void 0){if(lt.currentProgram===ae&&lt.lightsStateVersion===Xt)return er(Q,Lt),ae}else Lt.uniforms=xt.getUniforms(Q),P!==null&&Q.isNodeMaterial&&P.build(Q,ut,Lt),Q.onBeforeCompile(Lt,U),ae=xt.acquireProgram(Lt,Ut),Kt.set(Ut,ae),lt.uniforms=Lt.uniforms;let qt=lt.uniforms;return(!Q.isShaderMaterial&&!Q.isRawShaderMaterial||Q.clipping===!0)&&(qt.clippingPlanes=gt.uniform),er(Q,Lt),lt.needsLights=ia(Q),lt.lightsStateVersion=Xt,lt.needsLights&&(qt.ambientLightColor.value=ht.state.ambient,qt.sunLights.value=ht.state.sun,qt.sunLightShadows.value=ht.state.sunShadow,qt.directionalLights.value=ht.state.directional,qt.directionalLightShadows.value=ht.state.directionalShadow,qt.spotLights.value=ht.state.spot,qt.spotLightShadows.value=ht.state.spotShadow,qt.rectAreaLights.value=ht.state.rectArea,qt.ltc_1.value=ht.state.rectAreaLTC1,qt.ltc_2.value=ht.state.rectAreaLTC2,qt.pointLights.value=ht.state.point,qt.pointLightShadows.value=ht.state.pointShadow,qt.hemisphereLights.value=ht.state.hemi,qt.sunShadowMatrix.value=ht.state.sunShadowMatrix,qt.sunShadowCascade.value=ht.state.sunShadowCascade,qt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,qt.spotLightMatrix.value=ht.state.spotLightMatrix,qt.spotLightMap.value=ht.state.spotLightMap,qt.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=Ts(y.state.lightProbeGridArray),lt.currentProgram=ae,lt.uniformsList=null,ae}function Kr(Q,it,ut,lt,ht){let It=Jt.get(Q),Xt=It.currentProgram.id+","+lt+","+ht,Lt=It.programVariants.get(Xt);return Lt===void 0?(Lt=Es(Q,it,ut),It.programVariants.set(Xt,Lt)):(It.currentProgram=Lt,It.uniformsList=null,It.outputColorSpace=lt,It.toneMapping=ht),Lt}function Ii(Q){if(Q.uniformsList===null){let it=Q.currentProgram.getUniforms();Q.uniformsList=Ir.seqWithValue(it.seq,Q.uniforms)}return Q.uniformsList}function er(Q,it){let ut=Jt.get(Q);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function Zr(Q,it,ut,lt,ht){it.isScene!==!0&&(it=vt),Ht.resetTextureUnits();let It=it.fog,Xt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?it.environment:null,Lt=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ge.workingColorSpace,Ut=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,Kt=K.get(lt.envMap||Xt,Ut),Zt=lt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ae=!!ut.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),qt=!!ut.morphAttributes.position,ce=!!ut.morphAttributes.normal,Ne=!!ut.morphAttributes.color,Se=Ai;lt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Se=U.toneMapping);let Ce=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,an=Ce!==void 0?Ce.length:0,Qt=Jt.get(lt),yn=y.state.lights;if(st===!0&&(at===!0||Q!==B)){let Ie=Q===B&&lt.id===X;gt.setState(lt,Q,Ie)}let be=!1,Rs=!1;lt.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==yn.state.version||ht.isBatchedMesh&&Qt.batching===!1||!ht.isBatchedMesh&&Qt.batching===!0||ht.isBatchedMesh&&Qt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&Qt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&Qt.instancing===!1||!ht.isInstancedMesh&&Qt.instancing===!0||ht.isSkinnedMesh&&Qt.skinning===!1||!ht.isSkinnedMesh&&Qt.skinning===!0||ht.isInstancedMesh&&Qt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Qt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Qt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Qt.instancingMorph===!1&&ht.morphTexture!==null||Qt.envMap!==Kt||lt.fog===!0&&Qt.fog!==It||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==gt.numPlanes||Qt.numIntersection!==gt.numIntersection)||Qt.vertexAlphas!==Zt||Qt.vertexTangents!==ae||Qt.morphTargets!==qt||Qt.morphNormals!==ce||Qt.morphColors!==Ne||Qt.morphTargetsCount!==an||Qt.numLightProbeGrids!==Ts(y.state.lightProbeGridArray)?be=!0:(Qt.outputColorSpace!==Lt||Qt.toneMapping!==Se)&&(Rs=!0):(be=!0,Qt.__version=lt.version);let cn=Qt.currentProgram;(be===!0||Rs===!0)&&(cn=Rs===!0?Kr(lt,it,ht,Lt,Se):Es(lt,it,ht),P&&lt.isNodeMaterial&&P.onUpdateProgram(lt,cn,Qt));let sa=!1,ns=!1,Cs=!1,Me=cn.getUniforms(),sn=Qt.uniforms;if(yt.useProgram(cn.program)&&(sa=!0,ns=!0,Cs=!0),lt.id!==X&&(X=lt.id,ns=!0),sa||B!==Q){yt.buffers.depth.getReversed()&&Q.reversedDepth!==!0&&(Q._reversedDepth=!0,Q.updateProjectionMatrix()),Me.setValue(et,"projectionMatrix",Q.projectionMatrix),Me.setValue(et,"viewMatrix",Q.matrixWorldInverse);let Ze=Me.map.cameraPosition;Ze!==void 0&&Ze.setValue(et,mt.setFromMatrixPosition(Q.matrixWorld)),Gt.logarithmicDepthBuffer&&Me.setValue(et,"logDepthBufFC",2/(Math.log(Q.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Me.setValue(et,"isOrthographic",Q.isOrthographicCamera===!0),B!==Q&&(B=Q,ns=!0,Cs=!0)}if(Qt.needsLights&&(yn.state.sunShadowMap.length>0&&Me.setValue(et,"sunShadowMap",yn.state.sunShadowMap,Ht),yn.state.directionalShadowMap.length>0&&Me.setValue(et,"directionalShadowMap",yn.state.directionalShadowMap,Ht),yn.state.spotShadowMap.length>0&&Me.setValue(et,"spotShadowMap",yn.state.spotShadowMap,Ht),yn.state.pointShadowMap.length>0&&Me.setValue(et,"pointShadowMap",yn.state.pointShadowMap,Ht)),ht.isSkinnedMesh){Me.setOptional(et,ht,"bindMatrix"),Me.setOptional(et,ht,"bindMatrixInverse");let Ie=ht.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Me.setValue(et,"boneTexture",Ie.boneTexture,Ht))}ht.isBatchedMesh&&(Me.setOptional(et,ht,"batchingTexture"),Me.setValue(et,"batchingTexture",ht._matricesTexture,Ht),Me.setOptional(et,ht,"batchingIdTexture"),Me.setValue(et,"batchingIdTexture",ht._indirectTexture,Ht),Me.setOptional(et,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Me.setValue(et,"batchingColorTexture",ht._colorsTexture,Ht));let $n=ut.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&nt.update(ht,ut,cn),(ns||Qt.receiveShadow!==ht.receiveShadow)&&(Qt.receiveShadow=ht.receiveShadow,Me.setValue(et,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&it.environment!==null&&(sn.envMapIntensity.value=it.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=TM()),ns){if(Me.setValue(et,"toneMappingExposure",U.toneMappingExposure),Qt.needsLights&&nr(sn,Cs),It&&lt.fog===!0&&Rt.refreshFogUniforms(sn,It),Rt.refreshMaterialUniforms(sn,lt,F,R,y.state.transmissionRenderTarget[Q.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Ie=b,Ze=0;for(let gi of y.state.lightProbeGridArray)gi.texture!==null&&(Ie.textures[Ze]=gi.texture,Ie.min[Ze]=gi.boundingBox.min,Ie.max[Ze]=gi.boundingBox.max,Ie.resolution[Ze]=gi.resolution,Ie.intensity[Ze]=gi.intensity,Ze++);for(let gi in Ie)Ie[gi].length=Ze;sn.probesSH.value=Ie.textures,sn.probesMin.value=Ie.min,sn.probesMax.value=Ie.max,sn.probesResolution.value=Ie.resolution,sn.probesIntensity.value=Ie.intensity}Ir.upload(et,Ii(Qt),sn,Ht)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ir.upload(et,Ii(Qt),sn,Ht),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Me.setValue(et,"center",ht.center),Me.setValue(et,"modelViewMatrix",ht.modelViewMatrix),Me.setValue(et,"normalMatrix",ht.normalMatrix),Me.setValue(et,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let Ie=lt.uniformsGroups;for(let Ze=0,gi=Ie.length;Ze<gi;Ze++){let Bf=Ie[Ze];Nt.update(Bf,cn),Nt.bind(Bf,cn)}}return cn}function nr(Q,it){Q.ambientLightColor.needsUpdate=it,Q.sunLights.needsUpdate=it,Q.sunLightShadows.needsUpdate=it,Q.directionalLights.needsUpdate=it,Q.directionalLightShadows.needsUpdate=it,Q.pointLights.needsUpdate=it,Q.pointLightShadows.needsUpdate=it,Q.spotLights.needsUpdate=it,Q.spotLightShadows.needsUpdate=it,Q.rectAreaLights.needsUpdate=it,Q.hemisphereLights.needsUpdate=it}function ia(Q){return Q.isMeshLambertMaterial||Q.isMeshToonMaterial||Q.isMeshPhongMaterial||Q.isMeshStandardMaterial||Q.isShadowMaterial||Q.isShaderMaterial&&Q.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(Q,it,ut){let lt=Jt.get(Q);lt.__autoAllocateDepthBuffer=Q.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Jt.get(Q.texture).__webglTexture=it,Jt.get(Q.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ut,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Q,it){let ut=Jt.get(Q);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(Q,it=0,ut=0){V=Q,L=it,N=ut;let lt=null,ht=!1,It=!1;if(Q){let Lt=Jt.get(Q);if(Lt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(et.FRAMEBUFFER,Lt.__webglFramebuffer),H.copy(Q.viewport),O.copy(Q.scissor),z=Q.scissorTest,yt.viewport(H),yt.scissor(O),yt.setScissorTest(z),X=-1;return}else if(Lt.__webglFramebuffer===void 0)Ht.setupRenderTarget(Q);else if(Lt.__hasExternalTextures)Ht.rebindTextures(Q,Jt.get(Q.texture).__webglTexture,Jt.get(Q.depthTexture).__webglTexture);else if(Q.depthBuffer){let Zt=Q.depthTexture;if(Lt.__boundDepthTexture!==Zt){if(Zt!==null&&Jt.has(Zt)&&(Q.width!==Zt.image.width||Q.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(Q)}}let Ut=Q.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(It=!0);let Kt=Jt.get(Q).__webglFramebuffer;Q.isWebGLCubeRenderTarget?(Array.isArray(Kt[it])?lt=Kt[it][ut]:lt=Kt[it],ht=!0):Q.samples>0&&Ht.useMultisampledRTT(Q)===!1?lt=Jt.get(Q).__webglMultisampledFramebuffer:Array.isArray(Kt)?lt=Kt[ut]:lt=Kt,H.copy(Q.viewport),O.copy(Q.scissor),z=Q.scissorTest}else H.copy(Z).multiplyScalar(F).round(),O.copy(q).multiplyScalar(F).round(),z=tt;if(ut!==0&&(lt=I),yt.bindFramebuffer(et.FRAMEBUFFER,lt)&&yt.drawBuffers(Q,lt),yt.viewport(H),yt.scissor(O),yt.setScissorTest(z),ht){let Lt=Jt.get(Q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt.__webglTexture,ut)}else if(It){let Lt=it;for(let Ut=0;Ut<Q.textures.length;Ut++){let Kt=Jt.get(Q.textures[Ut]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Ut,Kt.__webglTexture,ut,Lt)}}else if(Q!==null&&ut!==0){let Lt=Jt.get(Q.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Lt.__webglTexture,ut)}X=-1};function Ve(Q){let it=Jt.get(Q);return(it.__readFormat!==Q.format||it.__readType!==Q.type)&&(it.__readFormat=Q.format,it.__readType=Q.type,it.__formatReadable=Gt.textureFormatReadable(Q.format),it.__typeReadable=Gt.textureTypeReadable(Q.type)),it}this.readRenderTargetPixels=function(Q,it,ut,lt,ht,It,Xt,Lt=0){if(!(Q&&Q.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Jt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ut=Ut[Xt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Kt=yt.getBoundFramebuffer(et.READ_FRAMEBUFFER);yt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);try{let Zt=Q.textures[Lt],ae=Zt.format,qt=Zt.type;Q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Lt);let ce=Ve(Zt);if(ce.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=Q.width-lt&&ut>=0&&ut<=Q.height-ht&&et.readPixels(it,ut,lt,ht,bt.convert(ae),bt.convert(qt),It)}finally{yt.bindFramebuffer(et.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(Q,it,ut,lt,ht,It,Xt,Lt=0){if(!(Q&&Q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Jt.get(Q).__webglFramebuffer;if(Q.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ut=Ut[Xt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(it>=0&&it<=Q.width-lt&&ut>=0&&ut<=Q.height-ht){let Kt=yt.getBoundFramebuffer(et.READ_FRAMEBUFFER);yt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);let Zt=Q.textures[Lt],ae=Zt.format,qt=Zt.type;Q.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Lt);let ce=Ve(Zt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Ne),et.bufferData(et.PIXEL_PACK_BUFFER,It.byteLength,et.STREAM_READ),et.readPixels(it,ut,lt,ht,bt.convert(ae),bt.convert(qt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(et.READ_FRAMEBUFFER,Kt);let Se=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Fd(et,Se,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Ne),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,It),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Ne),et.deleteSync(Se),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Q,it=null,ut=0){let lt=Math.pow(2,-ut),ht=Math.floor(Q.image.width*lt),It=Math.floor(Q.image.height*lt),Xt=it!==null?it.x:0,Lt=it!==null?it.y:0;Ht.setTexture2D(Q,0),yt.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,ut,0,0,Xt,Lt,ht,It),yt.unbindTexture()},this.copyTextureToTexture=function(Q,it,ut=null,lt=null,ht=0,It=0){let Xt,Lt,Ut,Kt,Zt,ae,qt,ce,Ne,Se=Q.isCompressedTexture?Q.mipmaps[It]:Q.image;if(ut!==null)Xt=ut.max.x-ut.min.x,Lt=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,Kt=ut.min.x,Zt=ut.min.y,ae=ut.isBox3?ut.min.z:0;else{let Me=Math.pow(2,-ht);Xt=Math.floor(Q.width*Me),Lt=Math.floor(Q.height*Me),Q.isDataArrayTexture?Ut=Se.depth:Q.isData3DTexture?Ut=Math.floor(Se.depth*Me):Ut=1,Kt=0,Zt=0,ae=0}lt!==null?(qt=lt.x,ce=lt.y,Ne=lt.z):(qt=0,ce=0,Ne=0);let Ce=bt.convert(it.format),an=bt.convert(it.type),Qt;it.isData3DTexture?(Ht.setTexture3D(it,0),Qt=et.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(Ht.setTexture2DArray(it,0),Qt=et.TEXTURE_2D_ARRAY):(Ht.setTexture2D(it,0),Qt=et.TEXTURE_2D),yt.activeTexture(et.TEXTURE0),yt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,it.flipY),yt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),yt.pixelStorei(et.UNPACK_ALIGNMENT,it.unpackAlignment);let yn=yt.getParameter(et.UNPACK_ROW_LENGTH),be=yt.getParameter(et.UNPACK_IMAGE_HEIGHT),Rs=yt.getParameter(et.UNPACK_SKIP_PIXELS),cn=yt.getParameter(et.UNPACK_SKIP_ROWS),sa=yt.getParameter(et.UNPACK_SKIP_IMAGES);yt.pixelStorei(et.UNPACK_ROW_LENGTH,Se.width),yt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Se.height),yt.pixelStorei(et.UNPACK_SKIP_PIXELS,Kt),yt.pixelStorei(et.UNPACK_SKIP_ROWS,Zt),yt.pixelStorei(et.UNPACK_SKIP_IMAGES,ae);let ns=Q.isDataArrayTexture||Q.isData3DTexture,Cs=it.isDataArrayTexture||it.isData3DTexture;if(Q.isDepthTexture){let Me=Jt.get(Q),sn=Jt.get(it),$n=Jt.get(Me.__renderTarget),Ie=Jt.get(sn.__renderTarget);yt.bindFramebuffer(et.READ_FRAMEBUFFER,$n.__webglFramebuffer),yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ze=0;Ze<Ut;Ze++)ns&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Jt.get(Q).__webglTexture,ht,ae+Ze),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Jt.get(it).__webglTexture,It,Ne+Ze)),et.blitFramebuffer(Kt,Zt,Kt+Xt,Zt+Lt,qt,ce,qt+Xt,ce+Lt,et.DEPTH_BUFFER_BIT,et.NEAREST);yt.bindFramebuffer(et.READ_FRAMEBUFFER,null),yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ht!==0||Q.isRenderTargetTexture||Jt.has(Q)){let Me=Jt.get(Q),sn=Jt.get(it);yt.bindFramebuffer(et.READ_FRAMEBUFFER,k),yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,w);for(let $n=0;$n<Ut;$n++)ns?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Me.__webglTexture,ht,ae+$n):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Me.__webglTexture,ht),Cs?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,sn.__webglTexture,It,Ne+$n):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,sn.__webglTexture,It),ht!==0?et.blitFramebuffer(Kt,Zt,Kt+Xt,Zt+Lt,qt,ce,qt+Xt,ce+Lt,et.COLOR_BUFFER_BIT,et.NEAREST):Cs?et.copyTexSubImage3D(Qt,It,qt,ce,Ne+$n,Kt,Zt,Xt,Lt):et.copyTexSubImage2D(Qt,It,qt,ce,Kt,Zt,Xt,Lt);yt.bindFramebuffer(et.READ_FRAMEBUFFER,null),yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Cs?Q.isDataTexture||Q.isData3DTexture?et.texSubImage3D(Qt,It,qt,ce,Ne,Xt,Lt,Ut,Ce,an,Se.data):it.isCompressedArrayTexture?et.compressedTexSubImage3D(Qt,It,qt,ce,Ne,Se.width,Se.height,Ut,Ce,Se.data):et.texSubImage3D(Qt,It,qt,ce,Ne,Xt,Lt,Ut,Ce,an,Se):Q.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,It,qt,ce,Xt,Lt,Ce,an,Se.data):Q.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,It,qt,ce,Se.width,Se.height,Ce,Se.data):et.texSubImage2D(et.TEXTURE_2D,It,qt,ce,Xt,Lt,Ce,an,Se);yt.pixelStorei(et.UNPACK_ROW_LENGTH,yn),yt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,be),yt.pixelStorei(et.UNPACK_SKIP_PIXELS,Rs),yt.pixelStorei(et.UNPACK_SKIP_ROWS,cn),yt.pixelStorei(et.UNPACK_SKIP_IMAGES,sa),It===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&et.generateMipmap(Qt),yt.unbindTexture()},this.initRenderTarget=function(Q){Jt.get(Q).__webglFramebuffer===void 0&&Ht.setupRenderTarget(Q)},this.initTexture=function(Q){Q.isCubeTexture?Ht.setTextureCube(Q,0):Q.isData3DTexture?Ht.setTexture3D(Q,0):Q.isDataArrayTexture||Q.isCompressedArrayTexture?Ht.setTexture2DArray(Q,0):Ht.setTexture2D(Q,0),yt.unbindTexture()},this.resetState=function(){L=0,N=0,V=null,yt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var We=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),zo=(i,t,e)=>({value:new rt(i,t,e)}),Au=new br(new Uint8Array([255,255,255,255]),1,1);Au.needsUpdate=!0;var rl={uT:{value:0},uRes:{value:new ue(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new le},uTop:{value:new le},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:zo(.4,.8,.45),uSunC:zo(.6,.6,.6),uSkyC:zo(.5,.5,.5),uGndC:zo(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new de(0,-999,0,0))},uLampC:zo(1,.72,.4),uSh:{value:Au},uShM:{value:new Ae},uShOn:{value:0}},Su=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,_0=Au,Ue=rl,Oe=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},w0="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",EM=We?.3:.8,b0=()=>new tn({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},rl),side:Pe,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${w0}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${We?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),RM=()=>new tn({uniforms:Object.assign({uSway:{value:0}},rl),side:Pe,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${w0}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${Su}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${EM});
    ${We?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),Fe=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(a,l)=>Math.round(a[l]*50)+","+Math.round(a[l+1]*50)+","+Math.round(a[l+2]*50),e=new Set,{p:n,a:s,b:r,g:o}=this;for(let a=0;a<n.length;a+=9){let l=[t(n,a),t(n,a+3),t(n,a+6)];for(let c=0;c<3;c++){let h=l[c],f=l[(c+1)%3];e.add(h<f?h+f:f+h)}}for(let a=0;a<s.length;a+=3){let l=t(s,a),c=t(r,a),h=a/3*2+1;o[h]>0&&e.has(l<c?l+c:c+l)&&(o[h]=-o[h])}return this}poly(t,e,n,s,r){for(let o=0;o<t.length-(n?0:1);o++)this.line(t[o],t[(o+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(a=>a+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let o=s??this.grp;return this.pg.push(o,o,o),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),o=Math.sin(s||0);return(a,l,c)=>[t+a*r+c*o,e+l,n-a*o+c*r]}box(t,e,n,s,r,o,a,l,c){c=c||{};let h=this.put(t,e,n,a),f=s/2,u=o/2,p=c.slope||0,m=this.fc,_=[h(-f,0,-u),h(f,0,-u),h(f,0,u),h(-f,0,u),h(-f,r,-u),h(f,r,-u),h(f,r+p,u),h(-f,r+p,u)];l&&(this.fc=l);for(let v of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...v.map(d=>_[d]),c.g);if(this.fc=m,l)for(let[v,d]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!c.flat||v>3||d>3)&&this.line(_[v],_[d],l,c.g,c.w);return h}tube(t,e,n,s,r,o,a,l,c){c=c||{};let h=this.fc;l&&(this.fc=l);let f=(u,p,m)=>{let _=(m/a+(c.turn||0))*Math.PI*2;return[t+Math.sin(_)*u,e+p,n+Math.cos(_)*u]};for(let u=0;u<a;u++){let p=f(s,0,u),m=f(s,0,u+1),_=f(r,o,u+1),v=f(r,o,u);c.open||this.quad(p,m,_,v,c.g),l&&(s&&this.line(p,m,l,c.g,c.w),r&&this.line(v,_,l,c.g,c.w),c.skip&&u%c.skip||this.line(p,v,l,c.g,c.w))}return this.fc=h,this}ring(t,e,n,s,r,o){let a=Array.from({length:n},(l,c)=>{let h=c/n*Math.PI*2;return t(Math.cos(h)*e,Math.sin(h)*e)});return this.poly(a,s,!0,r,o)}land(t,e,n,s){let r=(a,l)=>[t.x0+a*t.step,t.h[l*t.nx+a],t.z0+l*t.step],o=this.fc;for(let a=0;a<t.nz-1;a++)for(let l=0;l<t.nx-1;l++)this.fc=n(t.x0+(l+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l])||o,this.tri(r(l,a),r(l,a+1),r(l+1,a),s).tri(r(l+1,a),r(l,a+1),r(l+1,a+1),s);this.fc=o;for(let a=0;a<t.nz;a++)for(let l=0;l<t.nx;l++){if(l<t.nx-1&&a%e===0){let c=n(t.x0+(l+.5)*t.step,t.z0+a*t.step,t.h[a*t.nx+l]);c&&this.line(r(l,a),r(l+1,a),c,s)}if(a<t.nz-1&&l%e===0){let c=n(t.x0+l*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+l]);c&&this.line(r(l,a),r(l,a+1),c,s)}}return this}mesh(t){t=t||{};let e=new Xe;if(this.p.length){let c=new fn;c.setAttribute("position",new ze(this.p,3)),c.setAttribute("fc",new ze(this.pc,3)),c.setAttribute("g",new ze(this.pg,1));let h=new He(c,RM());h.material.uniforms.uSway.value=t.sway||0,h.frustumCulled=!!t.cull,h.matrixAutoUpdate=!t.still,e.add(h)}let{a:n,b:s,c:r,g:o}=this;if(We)o=o.map((c,h)=>h%2?Math.abs(c):c);else{let c=[];for(let f=0;f<n.length/3;f++)o[f*2+1]>0&&c.push(f);let h=(f,u)=>{let p=new Float32Array(c.length*u);return c.forEach((m,_)=>{for(let v=0;v<u;v++)p[_*u+v]=f[m*u+v]}),p};[n,s,r,o]=[h(n,3),h(s,3),h(r,3),h(o,2)]}let a=new Tr;a.setAttribute("position",new ze([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]),a.setAttribute("iA",new Ui(new Float32Array(n),3)),a.setAttribute("iB",new Ui(new Float32Array(s),3)),a.setAttribute("iC",new Ui(new Float32Array(r),3)),a.setAttribute("iG",new Ui(new Float32Array(o),2)),a.instanceCount=n.length/3;let l=new He(a,b0());return l.material.uniforms.uSway.value=t.sway||0,l.frustumCulled=!1,l.renderOrder=1,l.layers.set(1),e.add(l),e.lines=l,e.count=a.instanceCount,e}},Br=class{constructor(t){this.max=t;let e=this.geo=new Tr;e.setAttribute("position",new ze([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Ui(new Float32Array(t*s),s);r.setUsage(Io),e.setAttribute(n,r)}this.mesh=new He(e,b0()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let o=this.geo.attributes;o.iA.array.set(t,r*3),o.iB.array.set(e,r*3),o.iC.array.set(n,r*3),o.iG.array[r*2]=0,o.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function A0(){let i=new He(new vo(1,24,16),new tn({uniforms:rl,side:Qe,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i.layers.set(1),i}var Nr=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Fn=Math.PI*2,ee=(i,t,e,n)=>{let s=Math.cos(n||0),r=Math.sin(n||0);return(o,a,l)=>[i+o*s+l*r,t+a,e-o*r+l*s]},xs=(i,t,e,n,s,r)=>{let o=ee(i,t,e,n),a=Math.cos(s),l=Math.sin(s),c=Math.cos(r||0),h=Math.sin(r||0);return(f,u,p)=>{let m=f*a-u*l,_=f*l+u*a;return o(m,_*c-p*h,_*h+p*c)}},zr=(i,t)=>i.sur&&i.sur.get(t)||t,rn=(i,t,e,n)=>{let s=i.fc,r=i.glow;i.fc=t,i.glow=n?1:0,e(),i.fc=s,i.glow=r},Re=(i,t)=>{let e=i.wire;i.wire=!0,t(),i.wire=e},ye=(i,t,e,n,s)=>rn(i,e,()=>{for(let r=1;r<t.length-1;r++)i.tri(t[0],t[r],t[r+1],n)},s),pn=(i,t,e,n,s,r,o)=>{let a=Math.hypot(e[0]-t[0],e[2]-t[2])||1,l=(e[2]-t[2])/a*n/2,c=-(e[0]-t[0])/a*n/2;ye(i,[[t[0]-l,t[1],t[2]-c],[e[0]-l,e[1],e[2]-c],[e[0]+l,e[1],e[2]+c],[t[0]+l,t[1],t[2]+c]],s,r,o)},Ee=(i,t,e,n,s,r,o,a)=>{let l=e.map((T,b)=>T-t[b]),c=Math.hypot(...l)||1,[h,f,u]=l.map(T=>T/c),p=Math.hypot(h,u),m=p>.01?[u/p,0,-h/p]:[1,0,0],_=[f*m[2]-u*m[1],u*m[0]-h*m[2],h*m[1]-f*m[0]],v=o||4,d=(T,b,A)=>{let y=(b+.5)/v*Fn,x=Math.cos(y)*A,C=Math.sin(y)*A;return[T[0]+m[0]*x+_[0]*C,T[1]+m[1]*x+_[1]*C,T[2]+m[2]*x+_[2]*C]},g=a??n;rn(i,s,()=>{for(let T=0;T<v;T++)i.quad(d(t,T,n),d(t,T+1,n),d(e,T+1,g),d(e,T,g),r)})},li=(i,t,e,n,s,r,o,a,l)=>rn(i,o,()=>{let c=(f,u,p)=>{let m=u/r*Fn;return t(Math.cos(m)*f,Math.sin(m)*f,p)},h=s/2;for(let f=0;f<r;f++){let u=f+1;i.quad(c(e,f,h),c(n,f,h),c(n,u,h),c(e,u,h),a),s&&i.quad(c(e,f,-h),c(n,f,-h),c(n,u,-h),c(e,u,-h),a).quad(c(n,f,-h),c(n,f,h),c(n,u,h),c(n,u,-h),a).quad(c(e,f,-h),c(e,f,h),c(e,u,h),c(e,u,-h),a)}},l),Hi=(i,t,e,n,s,r,o)=>ye(i,Array.from({length:n},(a,l)=>t(Math.cos(l/n*Fn)*e,Math.sin(l/n*Fn)*e)),s,r,o),Tu=(i,t)=>{let[e,,n]=i(0,0,0),s=Math.sin(e*12.99+n*78.23+t*37.7)*43758.5;return s-Math.floor(s)},Eu=(i,t)=>i&&i[t*i.length|0],Gi=(i,t,e,n,s)=>{let r=ee(t,e,n,s);return(o,a,l)=>i(...r(o,a,l))};function _e(i,t,e,n,s,r,o,a,l,c,h){let f=r/2,u=a/2,p=[[-f,0,-u],[f,0,-u],[f,0,u],[-f,0,u],[-f,o,-u],[f,o,-u],[f,o,u],[-f,o,u]].map(([_,v,d])=>t(e+_,n+v,s+d)),m=i.fc;l&&!m&&(i.fc=zr(i,l));for(let _ of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])i.quad(p[_[0]],p[_[1]],p[_[2]],p[_[3]],c);if(i.fc=m,l)for(let[_,v]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])i.line(p[_],p[v],l,c,h);return p}function fe(i,t,e,n,s,r,o,a,l,c,h){h=h||{};let f=(p,m,_)=>{let v=(_/l+(h.turn||0))*Fn;return t(e+Math.sin(v)*p,n+m,s+Math.cos(v)*p)},u=i.fc;h.fc?i.fc=h.fc:c&&!u&&(i.fc=zr(i,c));for(let p=0;p<l;p++){let m=f(r,0,p),_=f(r,0,p+1),v=f(o,a,p+1),d=f(o,a,p);h.open||i.quad(m,_,v,d,h.g),c&&(r>.05&&!h.nobase&&i.line(m,_,c,h.g,h.w),o>.05&&i.line(d,v,c,h.g,h.w),p%(h.skip||1)||i.line(m,d,c,h.g,h.w))}i.fc=u}var Vi=(i,t,e,n,s,r,o)=>i.poly(Array.from({length:n},(a,l)=>t(Math.cos(l/n*Fn)*e,Math.sin(l/n*Fn)*e)),s,!0,r,o),Fo=(i,t,e,n,s)=>(r,o)=>i.poly(r.map(a=>t(...a)),e,o,n,s);function Xi(i,t,e,n,s,r){let{w:o,d:a,fl:l,kind:c,g:h}=n,f=n.lift||0,u=l*2.7+.5+f,p=Fo(i,e,s.ink),m=n.pane||(()=>r()<.3?0:h),_=s.S||{},v=n.wall||Eu(c>1?_.blocks:_.walls,Tu(e,1))||s.ink,d=n.roof||Eu(_.roofs,Tu(e,2))||s.dim,g=Eu(_.awns,Tu(e,3))||s.warm;rn(i,v,()=>_e(i,e,0,0,0,o,u,a,s.ink));let T=(b,A,y)=>{let x=Math.max(1,Math.round(A/(c===3?2.3:2.7)));for(let C=0;C<l;C++)if(!(y&&c===1&&!C))for(let D=0;D<x;D++){if(r()<(c>1?.06:.22))continue;let U=-A/2+(D+.5)*A/x,W=f+1.05+C*2.7,P=c===3?.8:.5,I=c===3?1.25:1.05,k=m(),w=k==="off"?s.dim:s.lamp,L=k==="off"?0:k;ye(i,[b(U-P,W),b(U+P,W),b(U+P,W+I),b(U-P,W+I)],k==="off"?_.glass||w:_.light||w,L,k!=="off"),i.poly([b(U-P,W),b(U+P,W),b(U+P,W+I),b(U-P,W+I)],w,!0,L,1.05),t.line(b(U,W),b(U,W+I),w,L,.8),c!==3&&t.line(b(U-P,W+I*.5),b(U+P,W+I*.5),w,L,.6)}};if(T((b,A)=>e(b,A,a/2+.05),o,1),T((b,A)=>e(b,A,-a/2-.05),o),T((b,A)=>e(o/2+.05,A,b),a),T((b,A)=>e(-o/2-.05,A,b),a),c<2){let A=u+1.4+(n.rise==null?r():n.rise),y=[[-o/2-.5,u,-a/2-.5],[o/2+.5,u,-a/2-.5],[o/2+.5,u,a/2+.5],[-o/2-.5,u,a/2+.5],[-o/2-.5,A,0],[o/2+.5,A,0]].map(C=>e(...C));i.fc=d,i.quad(y[0],y[1],y[5],y[4]).quad(y[3],y[2],y[5],y[4]),i.fc=v,i.tri(y[0],y[3],y[4]).tri(y[1],y[2],y[5]),i.fc=null,i.poly([y[0],y[1],y[2],y[3]],s.ink,!0).line(y[4],y[5],s.ink,0,1.3);for(let[C,D]of[[0,4],[3,4],[1,5],[2,5]])i.line(y[C],y[D],s.ink);let x=Math.round(o/1.1);Re(t,()=>{for(let[C,D]of[[3,2],[0,1]])for(let U=1;U<x;U++)t.line(y[C].map((W,P)=>W+(y[D][P]-W)*U/x),y[4].map((W,P)=>W+(y[5][P]-W)*U/x),s.dim,0,.8)})}else if(_e(i,e,0,u,0,o+.3,.6,a+.3,s.ink),c===2){fe(i,e,o*.2,u+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let b=1;b<l;b++){let A=f+b*2.7+.35,y=a/2,x=a/2+.9;i.fc=d,i.quad(e(-o/2,A,y),e(o/2,A,y),e(o/2,A,x),e(-o/2,A,x)),i.quad(e(-o/2,A,x),e(o/2,A,x),e(o/2,A+.95,x),e(-o/2,A+.95,x));for(let D of[-o/2,o/2])i.quad(e(D,A,y),e(D,A,x),e(D,A+.95,x),e(D,A+.95,y));i.fc=null,Re(i,()=>{p([[-o/2,A,y],[-o/2,A,x],[o/2,A,x],[o/2,A,y]]),p([[-o/2,A,x],[-o/2,A+.95,x],[o/2,A+.95,x],[o/2,A,x]])});let C=Math.round(o/.5);Re(t,()=>{for(let D=1;D<C;D++)t.line(e(-o/2+D*o/C,A,x),e(-o/2+D*o/C,A+.95,x),s.dim,0,.7)})}}else _e(i,e,-o*.2,u+.6,0,o*.3,2.2,a*.4,s.dim),p([[o*.3,u+.6,0],[o*.3,u+6,0]]);if(c===1){let b=f+2.6,A=[-o/2,b,a/2],y=[o/2,b,a/2],x=[o/2,b-.5,a/2+1.3],C=[-o/2,b-.5,a/2+1.3];i.fc=g,i.quad(e(...A),e(...y),e(...x),e(...C)),i.fc=null,ye(i,[[-o*.34,b+.2,a/2+.1],[o*.34,b+.2,a/2+.1],[o*.34,b+.95,a/2+.1],[-o*.34,b+.95,a/2+.1]].map(D=>e(...D)),_.sign||s.lamp,h,1),ye(i,[[-o*.42,f+.5,a/2+.06],[o*.18,f+.5,a/2+.06],[o*.18,f+2,a/2+.06],[-o*.42,f+2,a/2+.06]].map(D=>e(...D)),_.light||s.lamp,h,1),Fo(i,e,s.warm,h,1.2)([A,y,x,C],!0),Re(t,()=>{for(let D=1;D<9;D++)t.line(e(-o/2+o*D/9,b,a/2),e(-o/2+o*D/9,b-.5,a/2+1.3),s.warm,h)}),Fo(i,e,s.lamp,h,1.3)([[-o*.34,b+.2,a/2+.1],[o*.34,b+.2,a/2+.1],[o*.34,b+.95,a/2+.1],[-o*.34,b+.95,a/2+.1]],!0),Fo(i,e,s.lamp,h)([[-o*.42,f+.5,a/2+.04],[o*.18,f+.5,a/2+.04],[o*.18,f+2,a/2+.04],[-o*.42,f+2,a/2+.04]],!0)}return ye(i,[[o*.3-.45,f,a/2+.06],[o*.3-.45,f+2,a/2+.06],[o*.3+.45,f+2,a/2+.06],[o*.3+.45,f,a/2+.06]].map(b=>e(...b)),_.door||s.dim),Re(i,()=>p([[o*.3-.45,f,a/2+.04],[o*.3-.45,f+2,a/2+.04],[o*.3+.45,f+2,a/2+.04],[o*.3+.45,f,a/2+.04]])),u}function ol(i,t,e,n,s){for(let r of[-1.7,1.7])fe(i,t,r*e,0,0,.17*e,.14*e,3.2*e,6,n,{g:s});_e(i,t,0,3.2*e,0,4.7*e,.28*e,.36*e,n,s,1.3),_e(i,t,0,2.55*e,0,3.7*e,.18*e,.24*e,n,s),i.line(t(0,2.73*e,0),t(0,3.2*e,0),n,s,1.6)}function al(i,t,e,n,s,r){let o=[[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]].map(l=>e(...l)),a=zr(i,n.ink);for(let l=0;l<3;l++)Ee(i,o[l],o[l+1],l?.05:.075,a,0,5);Re(i,()=>i.poly(o,n.ink)),rn(i,n.lamp,()=>_e(i,e,-1.6,4.72,0,.7,.16,.3,n.lamp,s,1.5),1),i.wire=t.wire=!0;for(let l of[-.35,.35])i.line(e(-1.6+l,4.7,0),e(-1.6+l*5.4,.1,0),n.lamp,s,.6);if(r)for(let[l,c]of[[2.1,i],[1.1,t]])c.poly(Array.from({length:14},(h,f)=>r(e(-1.6+Math.cos(f/14*Fn)*l,0,Math.sin(f/14*Fn)*l))),n.lamp,!0,s,.9);return i.wire=t.wire=!1,e(-1.6,4.6,0)}function S0(i,t,e,n,s){fe(i,t,0,0,0,.18,.1,e*.4,4,s||n,{nobase:1,fc:i.trunk}),fe(i,t,0,e*.32,0,e*.24,e*.34,e*.24,6,n),fe(i,t,0,e*.56,0,e*.34,e*.08,e*.36,6,n,{nobase:1})}function Ru(i,t,e,n){fe(i,t,0,0,0,.22,.16,e*.25,4,n,{nobase:1,fc:i.trunk});for(let s=0;s<3;s++)fe(i,t,0,e*(.18+s*.24),0,e*(.27-s*.065),.04,e*.36,6,n,{turn:s*.08})}function T0(i,t,e,n,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],o=h=>r.map(([f,u])=>e(h*(u>1.2?.7:.85),u,f)),a=o(1),l=o(-1),c=(s.S||{}).glass||s.dim;i.fc=zr(i,n);for(let h=0;h<r.length;h++){let f=(h+1)%r.length;i.quad(a[h],a[f],l[f],l[h]),i.line(a[h],l[h],n)}for(let h of[a,l]){i.poly(h,n,!0);for(let f=1;f<7;f++)i.tri(h[0],h[f],h[f+1])}i.fc=null;for(let h of[1,-1]){ye(i,[[1,1],[.52,1.43],[-1.1,1.43],[-1.55,1]].map(([f,u])=>e(h*(u>1.2?.735:.86),u,f)),c);for(let f of[-1.3,1.3])Hi(i,(u,p)=>e(h*.88,.34+p,f+u),.34,10,(s.S||{}).tire||s.bg),Vi(t,(u,p)=>e(h*.89,.34+p,f+u),.34,10,s.ink)}for(let[h,f,u,p]of[[1.15,1,.65,1.48],[-1.72,1.02,-1.25,1.47]]){let m=h>0?.03:-.03;ye(i,[e(-.72,f,h+m),e(.72,f,h+m),e(.6,p,u+m),e(-.6,p,u+m)],c)}}function Cu(i,t,e){_e(i,t,0,.4,0,1.7,.06,.45,e),_e(i,t,0,.55,-.24,1.7,.4,.05,e);for(let n of[-.7,.7])i.line(t(n,0,.15),t(n,.4,.15),e).line(t(n,0,-.2),t(n,.6,-.24),e)}function E0(i,t,e,n){rn(i,n.warm,()=>_e(i,e,0,0,0,1,1.85,.7,n.ink)),ye(i,[[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]].map(s=>e(...s)),(n.S||{}).light||n.lamp,0,1),Fo(i,e,n.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),n.lamp,0,1.6)}function R0(i,t,e,n){let s=c=>2.6*(1-c/e)**.8+.35,o=c=>e*.86*(1-(1-c/7)**1.25),a=(c,h)=>{let f=s(o(c));return t([-f,f,f,-f][h],o(c),[-f,-f,f,f][h])};for(let c=0;c<7;c++)for(let h=0;h<4;h++){let f=a(c,h),u=a(c+1,h),p=a(c,(h+1)%4),m=a(c+1,(h+1)%4);Ee(i,f,u,.11,zr(i,n)),i.line(f,u,n,0,1.2).line(u,m,n).line(f,m,n,0,.7).line(p,u,n,0,.7)}for(let c=0;c<4;c++)i.line(a(7,c),t(0,e,0),n);let l=[];for(let[c,h]of[[.7,4.2],[.82,3.4]])for(let f of[1,-1]){let u=t(f*h,e*c,0);i.line(t(f*.4,e*c+.7,0),u,n).line(t(f*.6,e*c-.1,0),u,n),l.push(t(f*h,e*c-.6,0)),i.line(u,l[l.length-1],n)}return l}function Hs(i,t,e,n,s,r,o,a){let l=t;for(let c=1;c<=s;c++){let h=c/s,f=[t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h-n*4*h*(1-h),t[2]+(e[2]-t[2])*h];i.line(l,f,r,o,a),l=f}}function cl(i,t,e,n,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],o=h=>r.map(([f,u,p])=>t(h*u*e,p*e,f*e)),a=o(1),l=o(-1),c=r.map(([h,f])=>t(0,(.05+(h>2.5?.5:0))*e,h*e*.92));i.fc=(n.S||{}).hull||n.ink;for(let h=0;h<4;h++)i.quad(a[h],a[h+1],c[h+1],c[h],s).quad(l[h],l[h+1],c[h+1],c[h],s).quad(a[h],a[h+1],l[h+1],l[h],s);i.fc=null;for(let h of[a,l,c])i.poly(h,n.ink,!1,s,1.1);for(let h=0;h<4;h++)i.line(a[h],c[h],n.ink,s).line(l[h],c[h],n.ink,s);i.line(a[0],l[0],n.ink,s),_e(i,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,n.ink,s),i.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),n.ink,s).line(t(0,4.6*e,.9*e),c[4],n.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),n.dim,s)}function C0(i,t,e,n,s){for(let r=0;r<=e;r++)for(let o=0;o<=e;o++)i.line(t((r-e/2)*n,0,(o-e/2)*n),t((r-e/2)*n,e*n,(o-e/2)*n),s,0,1.2),o&&(i.line(t(-e/2*n,o*n,(r-e/2)*n),t(e/2*n,o*n,(r-e/2)*n),s,0,1.2),i.line(t((r-e/2)*n,o*n,-e/2*n),t((r-e/2)*n,o*n,e/2*n),s,0,1.2))}function P0(i,t,e,n){for(let s of[-2.2,2.2])for(let r of[-1,1])i.line(t(s,0,r),t(s,2.6,0),e,0,1.3);i.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])i.line(t(s+r,2.6,0),t(s+r,.5,0),n);_e(i,t,s,.46,0,.5,.05,.2,e)}}function I0(i,t,e){for(let n of[-.35,.35])i.line(t(n,0,-1.4),t(n,2.1,-.6),e).line(t(n,2.1,-.6),t(n,2.1,0),e).line(t(n,2.1,0),t(n,.3,3),e,0,1.3).line(t(n,.3,3),t(n,.25,3.6),e,0,1.3).line(t(n,0,0),t(n,2.1,0),e).line(t(n,2.8,-.6),t(n,2.8,0),e).line(t(n,2.1,-.6),t(n,2.8,-.6),e).line(t(n,2.8,0),t(n,2.1,0),e);for(let n=1;n<7;n++)i.line(t(-.35,n*.3,-1.4+n*.114),t(.35,n*.3,-1.4+n*.114),e);i.fc=zr(i,e),i.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),i.fc=null}function ll(i,t,e,n,s){let l=(c,h)=>[[-8.4,c,h],[8.4,c,h]];for(let c of[-1.35,1.35]){for(let h of[.6,1.5,2.5,3.1])i(t(...l(h,c)[0]),t(...l(h,c)[1]),e,h===3.1||h===.6?1.5:.9,0);for(let h=0;h<=8;h++){let f=-8.4+h*8.4/4;i(t(f,h%8?1.5:.6,c),t(f,h%8?2.5:3.1,c),h%8?n:e,1.2,h%8?s:0)}for(let h of[-4.2,4.2])i(t(h-.6,.6,c),t(h-.6,2.6,c),e,1,0),i(t(h+.6,.6,c),t(h+.6,2.6,c),e,1,0);for(let h of[-6,6])for(let f=0;f<10;f++)i(t(h+Math.cos(f/10*Fn)*.42,.42+Math.sin(f/10*Fn)*.42,c),t(h+Math.cos((f+1)/10*Fn)*.42,.42+Math.sin((f+1)/10*Fn)*.42,c),e,.9,0)}for(let c of[-8.4,8.4])for(let h of[.6,1.4,2.6,3.1])i(t(c,h,-1.35),t(c,h,1.35),e,1.2,0)}function hl(i,t,e,n){let s=e.S||{},r=1.35,o=8.4,a=s.train||e.ink,l=(c,h,f,u,p,m,_)=>ye(i,[t(h,u,c),t(f,u,c),t(f,p,c),t(h,p,c)],m,n,_);rn(i,a,()=>{for(let[c,h,f,u]of[[[-o,.6,r],[o,.6,r],[o,3.1,r],[-o,3.1,r]],[[-o,.6,-r],[o,.6,-r],[o,3.1,-r],[-o,3.1,-r]],[[-o,.6,-r],[-o,.6,r],[-o,3.1,r],[-o,3.1,-r]],[[o,.6,-r],[o,.6,r],[o,3.1,r],[o,3.1,-r]],[[-o,.6,-r],[o,.6,-r],[o,.6,r],[-o,.6,r]]])i.quad(t(...c),t(...h),t(...f),t(...u))}),rn(i,s.trainTop||e.dim,()=>i.quad(t(-o,3.12,-r),t(o,3.12,-r),t(o,3.12,r),t(-o,3.12,r)));for(let c of[1,-1]){let h=c*(r+.03);l(h,-o,o,.95,1.2,e.warm);for(let f=0;f<8;f++){let u=-o+f*o/4;l(h,u+.25,u+o/4-.25,1.5,2.5,s.light||e.lamp,1)}for(let f of[-4.2,4.2])l(h+c*.01,f-.6,f+.6,.65,2.6,s.door||e.dim);for(let f of[-6,6])Hi(i,(u,p)=>t(f+u,.42+p,h),.42,10,s.tire||e.bg);ye(i,[t(c*(o+.03),1.5,-1.1),t(c*(o+.03),1.5,1.1),t(c*(o+.03),2.6,1.1),t(c*(o+.03),2.6,-1.1)],s.glass||e.dim);for(let f of[-.85,.85])Hi(i,(u,p)=>t(c*(o+.04),1.05+p,f+u),.16,8,s.light||e.lamp,n,1)}}var Ri=Math.PI*2,L0=56,Wi=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function CM(i){let t=new Map,e=(f,u,p)=>{let m=f===5||f===7?"all"+f:Math.floor(u/L0)+","+Math.floor(p/L0),_=t.get(m);return _||(_=new Fe,_.box3=new bi,_.all=m[0]==="a",_.sky=f===5,t.set(m,_)),_},n=new rt,{p:s,pg:r,a:o,b:a,c:l,g:c}=i,h=Object.keys(i).filter(f=>f!=="p"&&!["a","b","c"].includes(f)&&Array.isArray(i[f])&&s.length&&i[f].length===s.length);for(let f=0;f<r.length;f+=3){let u=f*3,p=e(r[f],(s[u]+s[u+3]+s[u+6])/3,(s[u+2]+s[u+5]+s[u+8])/3);for(let m=0;m<9;m++)p.p.push(s[u+m]);for(let m of h)for(let _=0;_<9;_++)p[m].push(i[m][u+_]);p.pg.push(r[f],r[f],r[f]);for(let m=0;m<9;m+=3)p.box3.expandByPoint(n.set(s[u+m],s[u+m+1],s[u+m+2]))}for(let f=0;f<o.length;f+=3){let u=f/3*2,p=e(c[u],(o[f]+a[f])/2,(o[f+2]+a[f+2])/2);p.a.push(o[f],o[f+1],o[f+2]),p.b.push(a[f],a[f+1],a[f+2]),p.c.push(l[f],l[f+1],l[f+2]),p.g.push(c[u],c[u+1]),p.box3.expandByPoint(n.set(o[f],o[f+1],o[f+2])).expandByPoint(n.set(a[f],a[f+1],a[f+2]))}return[...t.values()]}var Pu=class{constructor(t){let e=new Fe,n=[0,-999,0];for(let r=0;r<t;r++)e.tri(n,n,n);this.root=e.mesh(),this.mesh=this.root.children[0];let s=this.geo=this.mesh.geometry;this.p=s.attributes.position,this.c=s.attributes.fc;for(let r of[this.p,this.c])r.setUsage(Io);this.mesh.frustumCulled=!1,this.mesh.material.side=Pe,this.max=t,this.n=0,this.fc=null,this.glow=0}begin(){this.n=0}tri(t,e,n){if(this.n>=this.max||!this.fc)return this;let s=this.n++*9,r=this.p.array,o=this.c.array,a=this.fc,l=this.glow?2:0;for(let c=0;c<3;c++)r[s+c]=t[c],r[s+3+c]=e[c],r[s+6+c]=n[c],o[s+c]=o[s+3+c]=o[s+6+c]=a[c]+l;return this}quad(t,e,n,s){return this.tri(t,e,n).tri(t,n,s)}line(){return this}poly(){return this}end(){this.geo.setDrawRange(0,this.n*3);for(let t of[this.p,this.c])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*9),t.needsUpdate=!0}};function D0(i,t={}){let e=i.pal,n=new Xe,s=[],r=[],o=new Br(14e3),a=new Pu(9e3),l=[0,0,0,0,0,We?7:1,1,1],c=()=>{Ue.uBg.value.setRGB(...e.bg,as),Ue.uTop.value.setRGB(...e.top,as),Ue.uFog.value=e.fog,Ue.uDay.value=e.day};c(),n.add(A0());let h=(w,L,N)=>{for(let V of CM(w.sort())){let X=V.mesh(Object.assign({still:1},N)),B=V.box3.getBoundingSphere(new ls);B.radius+=3;for(let H of X.children)H.material.side=Pe,V.sky&&(H.material.uniforms.uFog={value:4e-4}),!V.all&&(H.geometry.boundingSphere=B,H.frustumCulled=!0);n.add(X),V.all?i.water==null&&r.push(X):s.push({G:X,s:B,far:L})}},f=e.reach||3.6/e.fog;h(i.frame,f),i.fine&&h(i.fine,e.fine||90),i.weed&&h(i.weed,f,{sway:i.weedBase});let u=(i.mills||[]).map(w=>{let L=w.frame.sort().mesh();return L.lines.material.side=Pe,L.position.set(w.x,w.y,w.z),L.rotation.order="YXZ",L.rotation.y=w.yaw||0,n.add(L),{G:L,m:w}});o.mesh.material.side=Pe,n.add(o.mesh,a.root);let p=w=>{a.glow=1,w(),a.glow=0},m={tri:(...w)=>(p(()=>a.tri(...w)),m),quad:(...w)=>(p(()=>a.quad(...w)),m),get fc(){return a.fc},set fc(w){a.fc=w},line(){return m},poly(){return m}},_=(w,L,N,V)=>o.line(w,L,N,V),v=(w,L,N,V,X)=>{let B=w(L,0);for(let H=1;H<=N;H++){let O=H/N*Ri,z=w(Math.cos(O)*L,Math.sin(O)*L);_(B,z,V,X),B=z}},d=(w,L,N)=>(V,X,B)=>[w+V,L+(B||0),N+X],g=(w,L,N,V)=>{let X=Math.cos(V),B=Math.sin(V);return(H,O,z)=>[w+H*X+(z||0)*B,L+O,N-H*B+(z||0)*X]};function T(w,L,N,V){let X=w.wake==null?1:w.wake,B=Wi(e.bg,w.col||e.lamp,.25+.75*X),H=w.y+(w.float?0:1.2),O=.42+.06*Math.sin(V*2+L),z=S=>(E,R)=>[w.x+E*Math.cos(S),H+R,w.z+E*Math.sin(S)],M=.9+4*X+N*34;rn(m,B,()=>{let S=O*.86,E=R=>[w.x+Math.cos(V*.5+R*Ri/6)*S,H,w.z+Math.sin(V*.5+R*Ri/6)*S];for(let R=0;R<6;R++)m.tri(E(R),E(R+1),[w.x,H+O*1.25,w.z]).tri(E(R),E(R+1),[w.x,H-O*1.25,w.z])});{let S=1.3+.5*(V*.5%1);li(m,d(w.x,w.y+(w.float?-1:.1),w.z),S-.07,S+.07,0,24,B)}if(Ee(m,[w.x,H+O*1.25,w.z],[w.x,H+M,w.z],.05+.13*N,Wi(e.bg,B,.35+.65*N),0,6),!!We){for(let S=0;S<3;S++)v(z(V*.5+S*Ri/6),O,14,B,1.8);v(d(w.x,w.y+(w.float?-1:.1),w.z),1.3+.5*(V*.5%1),20,B,1);for(let[S,E]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])_([w.x+S,H+.6,w.z+E],[w.x+S,H+M,w.z+E],Wi(e.bg,B,.35+.65*N),1+N)}}function b(w,L,N){let V=Wi(e.S&&e.S.gate||e.ink,e.lamp,L),X=w.up?d(w.x,w.y,w.z):g(w.x,w.y+w.r*.96,w.z,w.yaw),B=L>.5?m:a;li(B,X,w.r*.93,w.r*1.03,.5,40,V);for(let H=0;H<12;H++){let O=H/12*Ri+N*(.1+L*.5),z=(M,S)=>X(Math.cos(O+S)*M,Math.sin(O+S)*M);ye(B,[z(w.r*1.06,-.05),z(w.r*1.16,0),z(w.r*1.06,.05)],V)}if(L>.05)for(let H=0;H<5;H++){let O=w.r*.92*((H/5+N*.12)%1);li(m,X,Math.max(0,O-.05),O,0,30,Wi(e.bg,V,L))}if(We){for(let H=0;H<3;H++)v(X,w.r*(1-H*.07),40,V,1.6-H*.3);for(let H=0;H<12;H++){let O=H/12*Ri+N*(.1+L*.5),z=Math.cos(O),M=Math.sin(O);_(X(z*w.r,M*w.r),X(z*w.r*1.12,M*w.r*1.12),V,1.6)}if(L>.05)for(let H=0;H<5;H++)v(X,w.r*((H/5+N*.12)%1),30,Wi(e.bg,V,L),.9)}}let A=t.props===!1?[]:i.props.map(w=>{let L=new Fe,N=w.col||e.lamp;if(w.r){let X=(B,H)=>{let O=Math.PI*B/6,z=Ri*H/10;return[Math.sin(O)*Math.cos(z)*w.r,Math.cos(O)*w.r,Math.sin(O)*Math.sin(z)*w.r]};L.fc=N;for(let B=0;B<6;B++)for(let H=0;H<10;H++)L.quad(X(B,H),X(B,H+1),X(B+1,H+1),X(B+1,H));for(let B of[(H,O)=>[H,O,0],(H,O)=>[0,H,O],(H,O)=>[H,0,O]])L.ring(B,w.r*1.005,16,N,0,1.2)}else if(w.cone)L.tube(0,-w.hy,0,w.hx*1.2,.03,w.hy*2,8,N,{w:1.1}).ring((X,B)=>[X,-w.hy*.1,B],w.hx*.7,8,N,0,1.4);else if(L.fc=N,L.box(0,-w.hy,0,w.hx*2,w.hy*2,w.hz*2,0,N,{w:1.2}),w.hx>.3)for(let X of[w.hz,-w.hz])L.line([-w.hx,-w.hy,X],[w.hx,w.hy,X],N);let V=L.sort().mesh();return V.lines.material.side=Pe,V.matrixAutoUpdate=!1,n.add(V),V}),y=new bn,x=new rt,C=new rt(1,1,1);function D(w,L){if(w.r)L.matrix.compose(x.set(...w.c),y.set(...w.rot),C);else{let[N,V,X,B]=i.P.basis(w);L.matrix.set(N[0],V[0],X[0],B[0],N[1],V[1],X[1],B[1],N[2],V[2],X[2],B[2],0,0,0,1)}L.matrixWorldNeedsUpdate=!0}let U=(w,L,N)=>Math.abs(w-W.x)+Math.abs(L-W.z)<N,W=new rt;function P(w,L){let N=L*(w.v||.06),V=(w.x||0)+Math.cos(N)*w.r,X=(w.z||0)+Math.sin(N)*w.r,B=w.y+Math.sin(L*.2)*3,H=w.k||1,O=Math.cos(-N),z=Math.sin(-N),M=($,st,at)=>[V+$*O+at*z,B+st,X-$*z+at*O],S=16,E=$=>H*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+$*.94)),.75)*(1-$*.45),R=$=>H*Math.sin(L*.9-$*3)*1.2*$*$,F=19*H,G=e.S&&e.S.whale||e.whale,J=e.S&&e.S.belly||e.whale,Z=null;for(let $=0;$<=S;$++){let st=$/S,at=F*(.45-st),ot=Math.max(.12,E(st)),mt=[];for(let ft=0;ft<12;ft++){let vt=ft/12*Ri;mt.push(M(Math.cos(vt)*ot,Math.sin(vt)*ot*.86+R(st),at))}if(Z)for(let ft=0;ft<12;ft++){a.fc=ft>6&&ft<11?J:G;let vt=(ft+1)%12;a.quad(Z[ft],Z[vt],mt[vt],mt[ft])}if(We)for(let ft=0;ft<12;ft++)_(mt[ft],mt[(ft+1)%12],e.whale,.8),Z&&ft%2===0&&_(Z[ft],mt[ft],e.whale,1);Z=mt}let q=R(1),tt=q+Math.sin(L*.9-3.4)*1.3*H,j=-F*.55;a.fc=G;for(let $ of[1,-1]){let st=Math.sin(L*.7)*.8;if(a.quad(M(0,q,j),M($*3.4*H,tt,j-2.6*H),M($*2.6*H,tt,j-1.6*H),M(0,tt*.6+q*.4,j-1.2*H)).quad(M($*2.2*H,-1*H,F*.2),M($*5.6*H,(-2+st)*H,F*.05),M($*4.6*H,(-2+st)*H,-F*.03),M($*2.2*H,-1*H,F*.1)),!We)continue;o.poly([M(0,q,j),M($*3.4*H,tt,j-2.6*H),M($*2.6*H,tt,j-1.6*H),M(0,tt*.6+q*.4,j-1.2*H)],e.whale,0,1.2);let at=Math.sin(L*.7)*.8;o.poly([M($*2.2*H,-1*H,F*.2),M($*5.6*H,(-2+at)*H,F*.05),M($*4.6*H,(-2+at)*H,-F*.03),M($*2.2*H,-1*H,F*.1)],e.whale,0,1.2)}}function I(w,L){let N=.5+.5*Math.sin(L*1.3+w.p),V=w.y+Math.sin(L*.4+w.p)*1.2,X=w.r*(.86+.2*N),B=w.r*(.95-.25*N),H=e.jelly,O=[[1,0],[.82,.5],[.45,.85],[0,1]],z=(M,S)=>{let E=S/14*Ri;return[w.x+Math.cos(E)*X*O[M][0],V+B*O[M][1],w.z+Math.sin(E)*X*O[M][0]]};if(rn(m,H,()=>{for(let M=0;M<3;M++){a.fc=Wi(e.bg,H,.5+M*.18);for(let S=0;S<14;S++)m.quad(z(M,S),z(M,S+1),z(M+1,S+1),z(M+1,S))}}),We)for(let[M,S]of[[1,0],[.82,.5],[.45,.85]])v(d(w.x,V+B*S,w.z),X*M,14,H,1);for(let M=0;M<7;M++){let S=M/7*Ri,E=Math.cos(S),R=Math.sin(S);We&&o.poly([[w.x,V+B,w.z],[w.x+E*X*.45,V+B*.85,w.z+R*X*.45],[w.x+E*X*.82,V+B*.5,w.z+R*X*.82],[w.x+E*X,V,w.z+R*X]],H,0,.8);let F=[];for(let G=0;G<=5;G++)F.push([w.x+E*X*(1-G*.1)+Math.sin(L*1.1+G+M)*.12*G,V-G*w.r*.5,w.z+R*X*(1-G*.1)+Math.cos(L*.9+G+M)*.12*G]);o.poly(F,Wi(e.bg,H,.7),0,We?.6:1.6)}}function k(w,L){for(let N=0;N<w.n;N++){let V=w.a+L*w.v+N*.09+Math.sin(N*7)*.05,X=w.r+Math.sin(N*3.7)*1.8,B=(w.x||0)+Math.cos(V)*X,H=(w.z||0)+Math.sin(V)*X,O=w.y+Math.sin(N*5.1)*1.4+Math.sin(L+N)*.2,z=-Math.sin(V),M=Math.cos(V),S=.38,E=Math.sin(L*9+N)*.12,R=(F,G,J)=>[B+z*F+Math.cos(V)*J,O+G,H+M*F+Math.sin(V)*J];if(!We){let F=R(S,0,0),G=R(0,.17,0),J=R(0,-.17,0),Z=R(-S*.7,0,E);a.fc=N%5?e.fish:e.warm;for(let q of[.07,-.07]){let tt=R(.05,0,q);a.tri(F,G,tt).tri(G,Z,tt).tri(Z,J,tt).tri(J,F,tt)}a.tri(Z,R(-S*1.2,.15,E*2),R(-S*1.2,-.15,E*2));continue}o.poly([R(S,0,0),R(0,.16,0),R(-S*.7,0,E),R(-S*1.2,.15,E*2),R(-S*1.2,-.15,E*2),R(-S*.7,0,E),R(0,-.16,0),R(S,0,0)],e.fish,0,1)}}return{root:n,live:o,parts:s,lit:l,tick(w,L,N,V,X,B=w){c(),Ue.uT.value=w,W.copy(N.position);let H=Math.min(1,L*1.6);for(let z=0;z<3;z++)l[z+1]+=((V.includes(z)?1:0)-l[z+1])*H;let O=V.length>0;l[4]+=((O||!i.lights.length?1:0)-l[4])*H,Ue.uLit.value=l;for(let z of s)z.G.visible=X?z.far>95:W.distanceTo(z.s.center)-z.s.radius<z.far;for(let z of r)z.visible=!X;for(let{G:z,m:M}of u)z.rotation.z=w*(M.v||.5);i.tick&&i.tick(w,L),o.begin(),a.begin(),i.lights.forEach((z,M)=>T(z,M,l[M+1],w)),i.gate&&!i.gate.hide&&b(i.gate,l[4],w);for(let z of i.rings||[])if(U(z.x,z.z,160)){let M=g(z.x,z.y,z.z,z.yaw);for(let S=0;S<3;S++){let E=z.r*(1-.12*((w*.8+S/3)%1));li(m,M,E-.06,E,S?0:.16,28,e.lamp)}if(We)for(let S=0;S<3;S++)v(M,z.r*(1-.12*((w*.8+S/3)%1)),26,e.lamp,1.4)}if(A.forEach((z,M)=>{let S=i.props[M];z.visible=U(S.c[0],S.c[2],110),z.visible&&D(S,z)}),i.whale)for(let z of[].concat(i.whale))P(z,w);for(let z of i.jelly||[])U(z.x,z.z,110)&&I(z,w);for(let z of i.fish||[])k(z,w);i.draw&&i.draw(o,B,e,{ring:v,flat:d,face:g,near:U,mix:Wi,fill:a,shine:m,dev:We}),o.end(),a.end()},dispose(){n.traverse(w=>{w.geometry&&w.geometry.dispose(),w.material&&w.material.dispose()}),n.removeFromParent()}}}var Jn={DELAY:3,REACH:2.6,SPEED:1.5,PUSH:3.4,LIFT:.9,MAX:420,REST:1.2,TOGETHER:.7,HEAVY:3.6},N0=()=>({list:[],fx:[],last:new Map}),B0=(i,t,e,n)=>{let s=i.echo,r=t.pushT,o=i.t,a=r!=null&&o-r<Jn.TOGETHER;t.pushT=o;let l=Math.min(Jn.PUSH,Jn.MAX/t.mass),c=Jn.LIFT*l/Jn.PUSH;t.heavy&&(a?(l=Jn.HEAVY,c=0,t.pushT=null):(l=.05,c=0)),t.body.applyImpulse({x:e[0]*l*t.mass,y:c*t.mass,z:e[1]*l*t.mass},!0),s.fx.push({o:t,t:o,late:n,both:!!(t.heavy&&a),no:!!(t.heavy&&!a)}),i.ev.push({type:n?"echo":"push",v:{o:t,both:!!(t.heavy&&a),no:!!(t.heavy&&!a)}})};function z0(i,t,e){let n=i.echo,s=i.b,r=i.t,o=Math.hypot(t.x,t.z);n.fx=n.fx.filter(f=>r-f.t<.9);for(let f of n.list.filter(u=>r>=u.t))B0(i,f.o,f.d,!0);if(n.list=n.list.filter(f=>r<f.t),o<.3||s.v<Jn.SPEED)return;let a=t.x/o,l=t.z/o,c=null,h=1e9;for(let f of i.w.P.props){if(f.ride)continue;let u=f.c[0]-s.x,p=f.c[2]-s.z,m=f.c[1]-s.y,_=f.r||Math.max(f.hx,f.hz),v=u*a+p*l,d=Math.abs(u*l-p*a);m<-1||m>2.6||v<=0||v-_>Jn.REACH||d>_+.5||r-(n.last.has(f)?n.last.get(f):-9)<Jn.REST||v<h&&(h=v,c=f)}if(c){n.last.set(c,r);let f=[a,l];B0(i,c,f,!1),n.list.push({o:c,d:f,t:r+Jn.DELAY})}}function F0(i){let t=new Xe,e=new yo(.86,1,40),n=[],s=new rt;t.visible=!!i.echo;let r=o=>n[o]||(n[o]=(()=>{let a=new He(e,new wr({transparent:!0,depthWrite:!1,side:Pe}));return a.layers.set(1),a.renderOrder=3,t.add(a),a})());return{root:t,tick(o){if(!i.echo)return;let a=0,l=(c,h,f,u)=>{let p=r(a++),m=c.r||Math.max(c.hx,c.hy,c.hz);p.visible=!0,p.position.set(...c.c),p.quaternion.copy(o.quaternion),p.scale.setScalar(m*h),p.material.opacity=f,p.material.color.set(u)};for(let c of i.echo.list){let h=1-(c.t-i.t)/Jn.DELAY;l(c.o,3-1.7*h,.25+.55*h,"#3f7bff")}for(let c of i.echo.fx){let h=(i.t-c.t)/.9;l(c.o,1.2+(c.both?6:c.no?.6:2.6)*h,.9*(1-h),c.both?"#ffffff":c.no?"#8a93a8":"#7fb0ff")}for(;a<n.length;a++)n[a].visible=!1},dispose(){e.dispose();for(let o of n)o.material.dispose();t.removeFromParent()}}}var On=(i,t,e)=>Math.max(t,Math.min(e,i)),PM=i=>Math.atan2(Math.sin(i),Math.cos(i)),O0=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],hi=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Uo=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Yi=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Un=i=>({x:i[0],y:i[1],z:i[2]}),ui=i=>[i.x,i.y,i.z],qi={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",on:"run",half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",on:"bike",half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}},IM={run:55,bike:65};function LM(i,t){if(i.rides)return i.rides;let e=Object.keys(qi).find(p=>qi[p].on===i.mode);if(t||!e)return[];let n=qi[e],s=i.P,r=i.start,o=[],a=Math.sin(r.yaw),l=Math.cos(r.yaw),c=Math.hypot(n.half[0],n.half[2])+.25,h=i.mode==="bike"?4.6:2.3,f=i.W?i.W.L:0,u=i.W?i.W.near(r.x,r.z).s:0;for(let p of[6,.32*f,.64*f]){let m=null;for(let _=0;_<160&&!m;_++){let v=u+p+(_>>3)*2,d=i.W?i.W.at(v%f):[r.x+a*p,r.z+l*p],g=i.W?d.yaw:r.yaw,T=(_&1?-1:1)*(h+(_>>1&3)*.8),b=d[0]+Math.cos(g)*T,A=d[1]-Math.sin(g)*T;BM(s,b,A,c,i.water)&&!o.some(y=>Math.hypot(y.x-b,y.z-A)<25)&&(m={kind:e,x:b,z:A,yaw:g})}if(m&&o.push(m),!i.W)break}return o}var DM=(i,t,e,n,s,r)=>{let o={x:t,y:e,z:n};return!i.push(o,s,r,.05)&&!i.props.some(a=>Math.hypot(a.c[0]-t,a.c[2]-n)<s+a.R&&Math.abs(a.c[1]-e)<r+a.R)};function BM(i,t,e,n,s){let r=i.at(t,e);if(s!=null&&r<s+.4||Math.abs(i.floor(t,e,9e3,0)-r)>.05)return!1;for(let o=0;o<8;o++){let a=o/8*6.283;if(Math.abs(i.at(t+Math.cos(a)*n,e+Math.sin(a)*n)-r)>n*.1)return!1}return DM(i,t,r,e,n,2)}function k0(i,t){let e=LM(i,t).map((n,s)=>{let r=qi[n.kind],[o,a,l]=r.half,c=i.P.at(n.x,n.z);return Object.assign(i.P.box(n.x,c,n.z,o,a,l,n.yaw,{mass:r.mass,fric:.7,bounce:.05}),{ride:n.kind,K:r,paint:s,spin:0,steer:0})});if(e.length){i.props=i.P.props.filter(n=>!n.ride),i.lamps=[...i.lamps||[]];for(let n of e)i.lamps.push(n.lamp=[9e4,0,9e4])}return i.vehicles=e,e}function Lu(i){let t=i.b;if(i.ride)return null;let e=null,n=9;for(let s of i.w.vehicles||[]){let r=Math.hypot(s.c[0]-t.x,s.c[2]-t.z),o=s.c[1]-t.y-s.K.half[1];r<s.K.reach&&Math.abs(o)<1&&r<n&&i.w.P.basis(s)[1][1]>.5&&(n=r,e=s)}return e}var H0=(i,t,e)=>{let[n,s,r]=t.K.half,o=t.K.clear||0,a=t.body.collider(0);a.setShape(new i.R.Cuboid(n,s-(e?o/2:0),r)),a.setTranslationWrtParent({x:0,y:e?o/2:0,z:0})};function NM(i,t){let e=i.space,n=i.b,s=t.K,r=e.R;if(i.ride||n.air)return!1;let o=e.mass?e.mass():IM[n.mode],a=i.ride={o:t,K:s,man:o,t:0,from:[n.x,n.y,n.z],stuck:0,back:0,off:!1,wet:0,ground:0,safe:null,safeT:0};e.me.setEnabled(!1),H0(e,t,!0),t.body.enableCcd(!0),t.body.setAdditionalSolverIterations(4);let l=s.deck!=null?s.deck+.25:s.seat[1]+.05,c=s.deck!=null?1.5:.85,h=.24;return a.rider=e.W.createCollider(r.ColliderDesc.capsule(c/2-h,h).setTranslation(0,l+c/2,s.deck!=null?0:s.seat[2]).setMass(0).setFriction(.1).setRestitution(0).setCollisionGroups(2<<16|3),t.body),t.body.setAdditionalMassProperties(o,{x:0,y:s.deck!=null?.35:.1,z:0},{x:o*.2,y:o*.08,z:o*.2},{x:0,y:0,z:0,w:1},!0),t.body.setLinvel({x:n.vx,y:0,z:n.vz},!0),e.seat=t,e.on=null,e.drive=f=>OM(i,a,f),n.ride=null,!0}function zM(i,t,e){let n=i.space,s=i.w,[r,,o,a]=s.P.basis(t),l=Yi([o[0],0,o[2]]),c=[l[2],0,-l[0]],[h,f,u]=e.half,p=a[1]-f-(i.ride.wet||e.hover?.5:0),m=e.on==="bike"?.5:.36,_=new n.R.Capsule(.35,m-.02),v={x:0,y:0,z:0,w:1};for(let[d,g]of[[c,h+m+.12],[c,-h-m-.12],[l,-u-m-.12],[l,u+m+.12]])for(let T of[0,.7,-.7]){let b=d===c?l:c,A=a[0]+d[0]*g+b[0]*T,y=a[2]+d[2]*g+b[2]*T,x=s.P.floor(A,y,p+.3,.42);if(Math.abs(x-p)>.75||s.water!=null&&x<s.water+.05)continue;let C={x:A,y:x+.45+.35+m,z:y},D=P=>P.parent()!==t.body;if(n.W.intersectionWithShape(C,v,_,void 0,void 0,void 0,n.me,D))continue;let U={x:a[0],y:a[1]+.6,z:a[2]},W={x:C.x-U.x,y:C.y-U.y,z:C.z-U.z};if(!n.W.castRay(new n.R.Ray(U,W),1,!0,void 0,void 0,void 0,n.me,D))return[A,x,y]}return null}function FM(i,t){let e=i.ride,n=i.space,s=i.b;if(!e)return!1;let{o:r,K:o}=e,a=zM(i,r,o);if(!a){if(!t)return!1;a=[r.c[0],r.c[1]+o.half[1]+.05,r.c[2]]}return n.W.removeCollider(e.rider,!0),r.body.setAdditionalMass(0,!0),H0(n,r,!1),r.lamp&&(r.lamp[0]=r.lamp[2]=9e4),r.steer=0,n.drive=null,n.seat=null,i.ride=null,s.ride=null,s.bank=s.tilt=s.slope=0,n.me.setEnabled(!0),[s.x,s.y,s.z]=a,n.move(s,!0),s.vx=s.vy=s.vz=s.v=0,s.yaw=Iu(i,r),s.air=!1,s.safe=[...a],s.next=null,!0}var Iu=(i,t)=>{let e=i.w.P.basis(t)[2];return Math.atan2(e[0],e[2])},UM={x:0,y:-1,z:0};function OM(i,t,e){let{o:n,K:s}=t,r=i.space,o=i.w,a=n.body,l=ui(a.translation()),c=Object.values(a.rotation()),[h,f,u]=o.P.basis({rot:c,c:l}),p=ui(a.linvel()),m=ui(a.angvel()),_=a.mass(),v=o.P.g;a.wakeUp();let d=s.wheels.length,g=s.half[1],T=-g+(s.clear||0),b=s.clear+s.rest,A=v/s.sag/d,y=2*.55*Math.sqrt(v/s.sag)/d,x=s.grip,C=n.steer,D=0,U=0,W=[0,0,0],P=[];for(let[S,E]of s.wheels){let R=[0,1,2].map($=>l[$]+h[$]*S+f[$]*T+u[$]*E),F=.3,G=r.W.castRayAndGetNormal(new r.R.Ray({x:R[0],y:R[1]+F,z:R[2]},UM),F+b+.5,!0,void 0,void 0,void 0,r.me,$=>$.parent()!==a),J=G?R[1]+F-G.timeOfImpact:-1e3,Z=G?ui(G.normal):[0,1,0];Z[1]<.4&&(Z=[0,1,0]),s.hover&&o.water!=null&&J<o.water&&(J=o.water,Z=[0,1,0],U++);let q=b-(R[1]-J);if(q<=0)continue;let tt=ui(a.velocityAtPoint(Un(R))),j=On(A*Math.min(q,b+.1)-y*hi(tt,Z),0,3.5*v/d)*_;a.applyImpulseAtPoint(Un(Z.map($=>$*j*e)),Un(R),!0),D+=j;for(let $=0;$<3;$++)W[$]+=Z[$]*j;P.push([E,j,Z,tt,R])}t.ground=P.length/d,t.wet=U;let I=D>0?Yi(W):[0,1,0],k=Yi(O0(u,I,-hi(u,I))),w=hi(p,k);if(D>0){let S=On((t.want-w)*4+v*k[1],-(t.stop?s.brake:t.want<.1?1.6:s.brake),t.want<0?s.brake:s.acc),E=On(S*_,-D*.9,D*.9),R=k.map(F=>F*E*e);a.applyImpulse(Un(R),!0),t.push=E}if(s.hover){let S=Yi(Uo(I,k)),E=hi(p,S),R=x*v*e*t.ground;a.applyImpulse(Un(S.map(G=>G*On(-E*e*3,-R,R)*_)),!0);let F=1-Math.exp(-e*4);a.setAngvel(Un([0,1,2].map(G=>m[G]*(1-e*1.5)+f[G]*(t.turn-hi(m,f))*F)),!0),a.setAngvel(Un(ui(a.angvel()).map(G=>On(G,-4,4))),!0);return}for(let[S,E,R,,F]of P){let G=S>0?C:0,J=Yi([0,1,2].map(at=>u[at]*Math.cos(G)+h[at]*Math.sin(G))),Z=Yi(Uo(R,J)),q=[F[0],l[1]-.12,F[2]],tt=ui(a.velocityAtPoint(Un(q))),j=hi(tt,Z),$=E*x*e,st=On(-j*_/d*.35,-$,$);a.applyImpulseAtPoint(Un(Z.map(at=>at*st)),Un(q),!0)}let L=ui(a.angvel()),N=D>0?On(Math.atan(w*hi(L,I)/v),-.6,.6):0,V=Yi(Uo([0,1,0],u)),X=Yi(Uo(u,V)),B=[0,1,2].map(S=>X[S]*Math.cos(N)+V[S]*Math.sin(N)),H=hi(Uo(f,B),u),O=hi(L,u),z=(H*90-O*17)*e,M=D>0?0:(-hi(L,h)*3+u[1]*6)*e;a.setAngvel(Un([0,1,2].map(S=>L[S]+u[S]*z+h[S]*M)),!0),n.spin+=w*e/.22}function G0(i,t,e){let n=i.ride,{o:s,K:r}=n,o=i.b,a=i.space,l=i.w,c=(I,k)=>i.ev.push({type:I,v:k});n.t+=e;let h=Math.min(1,Math.hypot(t.x,t.z)),f=Iu(i,s),u=ui(s.body.linvel()),p=Math.hypot(u[0],u[2]);if(n.off&&(n.offT+=e,p<1.2||n.offT>6)){let I=FM(i);if(c(I?"off":"noexit",s),I)return;n.off=!1}let m=n.off?0:h;n.stop=n.off||t.hold;{let I=u[0]*Math.sin(f)+u[2]*Math.cos(f),k=m>.1?PM(Math.atan2(t.x,t.z)-f):0;n.want=0,n.turn=0;let w=0;if(m>.1&&!n.stop){n.stuck=n.back<=0&&Math.abs(I)<.35?n.stuck+e:0,n.stuck>.7&&(n.back=1.1,n.stuck=0),n.back-=e;let L=!r.hover&&(n.back>0||Math.abs(k)>2.3&&I<1.5),N=Math.min(.62,Math.atan(r.base*l.P.g*.55/Math.max(1,I*I)));w=On(k*1.1,-N,N)*(L?-1:1),n.turn=On(k*2.2,-1.3,1.3),n.want=L?-1.6:m*r.top*(Math.abs(k)>.9?.45:1),r.hover&&Math.abs(k)>1.6&&(n.want=0)}else n.back=n.stuck=0;s.steer+=On(w-s.steer,-3.2*e,3.2*e)}let _={x:o.x,y:o.y,z:o.z},v=a.go(o,{x:0,y:0,z:0,acc:0,air:0,soft:1},e);v.hit>1.2&&c("bump",v.hit);let d={x:s.c[0],y:s.c[1],z:s.c[2]};if(l.bound(d),Math.hypot(d.x-s.c[0],d.y-s.c[1],d.z-s.c[2])>1e-4){let I=Yi([d.x-s.c[0],d.y-s.c[1],d.z-s.c[2]]),k=ui(s.body.linvel()),w=Math.min(0,hi(k,I));s.body.setTranslation(d,!0),s.body.setLinvel(Un(O0(k,I,-w)),!0),s.c=[d.x,d.y,d.z]}let[g,T,b,A]=l.P.basis(s);if(n.ground===1&&T[1]>.8&&!n.wet&&(n.safeT+=e)>.5&&(n.safeT=0,n.safe=n.next||n.safe,n.next=[...A,f]),n.tip=T[1]<.35?(n.tip||0)+e:0,!r.hover&&l.water!=null&&A[1]-r.half[1]<l.water-.35||A[1]<-60||n.tip>1.2){let I=n.safe||n.next||[s.home.c[0],s.home.c[1],s.home.c[2],f];c("splash",{x:A[0],y:l.water,z:A[2]}),s.body.setTranslation({x:I[0],y:I[1]+.1,z:I[2]},!0),s.body.setRotation({x:0,y:Math.sin(I[3]/2),z:0,w:Math.cos(I[3]/2)},!0),s.body.setLinvel({x:0,y:0,z:0},!0),s.body.setAngvel({x:0,y:0,z:0},!0),n.next=null,n.tip=0}let y=I=>[0,1,2].map(k=>A[k]+g[k]*I[0]+T[k]*I[1]+b[k]*I[2]),x=r.half[1],C=On(n.t/.35,0,1),D=C*C*(3-2*C),U=y([0,r.deck!=null?r.deck:-x,0]),W=U.map((I,k)=>n.from[k]+(I-n.from[k])*D),P=ui(s.body.linvel());if([o.x,o.y,o.z]=W,[o.vx,o.vy,o.vz]=r.deck!=null?[0,0,0]:P,o.yaw=Iu(i,s),o.go=Math.hypot(...P),o.v=r.deck!=null?0:Math.hypot(P[0],P[2]),o.air=!1,o.coast=!0,o.dash=!1,o.acc=0,o.slope=b[1],o.pitch=Math.asin(On(b[1],-1,1)),o.tilt=o.pitch,o.bank=Math.asin(On(-g[1],-1,1)),a.me.setTranslation(Un(W),!1),o.ride={kind:s.ride,k:D,up:T,x:g,z:b,seat:r.seat?y(r.seat):null,hands:r.hands?{L:y(U0(r,r.hands,s.steer,1)),R:y(U0(r,r.hands,s.steer,-1))}:null},s.lamp&&!l.pal.day){let I=y([0,.2,2.6]);s.lamp[0]=I[0],s.lamp[1]=I[1],s.lamp[2]=I[2]}}var Gs={scooter:.42},U0=(i,t,e,n)=>{let s=Math.cos(e),r=Math.sin(e),o=t[2]-Gs.scooter;return[t[0]*n*s+o*r,t[1],Gs.scooter-t[0]*n*r+o*s]};function V0(i){if(i.ride)return i.ride.off=!i.ride.off,i.ride.offT=0,i.ride.off?"stopping":"stay";let t=Lu(i);return!t||!NM(i,t)?null:(i.ev.push({type:"ride",v:t}),"on")}var Fr=Math.PI*2,Oo=Oe("#23262d"),ys=Oe("#8b929c"),X0=Oe("#d9dee4"),kM=Oe("#ff4a3a"),HM=Oe("#fff0c4"),W0={scooter:["#e9e2d0","#5f9fb0","#c8574a"].map(Oe),ferry:["#b98f5e","#8d9a76","#a5838c"].map(Oe)},Y0=(i,t)=>i.map(e=>e*t);function kn(i,t,e,n=10,s=.6,r){i.fc=e,i.glow=!!r;let o=t.map(a=>Array.from({length:n},(l,c)=>{let h=(c+.5)/n*Fr,f=Math.cos(h),u=Math.sin(h),p=Math.sign(f)*Math.abs(f)**s*a.a,m=Math.sign(u)*Math.abs(u)**s*a.b,_=a.u||[1,0,0],v=a.v||[0,1,0];return a.at.map((d,g)=>d+_[g]*p+v[g]*m)}));for(let a=0;a<o.length-1;a++)for(let l=0;l<n;l++)i.quad(o[a][l],o[a][(l+1)%n],o[a+1][(l+1)%n],o[a+1][l]);for(let[a,l]of[[o[0],t[0]],[o[o.length-1],t[t.length-1]]])for(let c=0;c<n;c++)i.tri(l.at,a[c],a[(c+1)%n]);return i.glow=!1,i}function Kn(i,t,e,n,s,r=6,o){let a=e.map((_,v)=>_-t[v]),l=Math.hypot(...a)||1,c=a.map(_=>_/l),h=Math.abs(c[1])>.9?[1,0,0]:[0,1,0],f=[h[1]*c[2]-h[2]*c[1],h[2]*c[0]-h[0]*c[2],h[0]*c[1]-h[1]*c[0]],u=Math.hypot(...f),p=f.map(_=>_/u),m=[c[1]*p[2]-c[2]*p[1],c[2]*p[0]-c[0]*p[2],c[0]*p[1]-c[1]*p[0]];return kn(i,[{at:t,a:n,b:n,u:p,v:m},{at:e,a:n,b:n,u:p,v:m}],s,r,1,o)}function Du(i,t,e,n,s,r=18,o){i.fc=s,i.glow=!!o;let a=(c,h,f)=>{let u=c/r*Fr;return[f,Math.cos(u)*h,Math.sin(u)*h]},l=[[t,-e*.3],[t,e*.3],[t-n*.35,e*.5],[t-n,e*.42],[t-n,-e*.42],[t-n*.35,-e*.5]];for(let c=0;c<r;c++)for(let h=0;h<6;h++){let[f,u]=l[h],[p,m]=l[(h+1)%6];i.quad(a(c,f,u),a(c,p,m),a(c+1,p,m),a(c+1,f,u))}return i.glow=!1,i}var GM={scooter(i){let t=new Fe,e=new Fe,n=new Fe,s=qi.scooter.half[1],r=h=>h-s,o=Y0(i,.62);kn(t,[{at:[0,r(.265),-.2],a:.15,b:.045},{at:[0,r(.262),.05],a:.185,b:.04},{at:[0,r(.27),.3],a:.17,b:.04}],Oo,10,.5);let a=[0,.3,.95];kn(t,[{at:[0,r(.24),.36],a:.15,b:.035,v:a},{at:[0,r(.45),.37],a:.2,b:.05,v:a},{at:[0,r(.7),.31],a:.19,b:.055,v:a},{at:[0,r(.86),.26],a:.1,b:.045,v:a}],i,12,.55),kn(t,[{at:[0,r(.4),-.1],a:.09,b:.13},{at:[0,r(.45),-.22],a:.135,b:.19},{at:[0,r(.49),-.5],a:.155,b:.165},{at:[0,r(.55),-.78],a:.1,b:.085},{at:[0,r(.58),-.86],a:.05,b:.035}],i,12,.6),kn(t,[{at:[0,r(.655),-.08],a:.08,b:.03},{at:[0,r(.665),-.2],a:.135,b:.045},{at:[0,r(.675),-.5],a:.135,b:.045},{at:[0,r(.69),-.7],a:.09,b:.03}],Oe("#4a3a33"),12,.6);for(let h of[1,-1])Kn(t,[h*.075,r(.3),-.3],[h*.075,r(.22),-.6],.028,ys);kn(t,[{at:[0,r(.57),-.85],a:.07,b:.03},{at:[0,r(.57),-.885],a:.06,b:.022}],kM,8,.6,!0);for(let h of[1,-1])Kn(t,[h*.09,r(.72),-.6],[h*.09,r(.74),-.88],.012,ys,5);Kn(t,[.09,r(.74),-.88],[-.09,r(.74),-.88],.012,ys,5),Kn(t,[.09,r(.735),-.74],[-.09,r(.735),-.74],.012,ys,5);let l=h=>h-Gs.scooter;Kn(e,[0,r(.86),l(.25)],[0,r(.99),l(.21)],.045,o,8);for(let h of[1,-1])Kn(e,[0,r(.985),l(.21)],[h*.18,r(.985),l(.19)],.017,ys),Kn(e,[h*.18,r(.985),l(.19)],[h*.31,r(.965),l(.155)],.02,Oo),Kn(e,[h*.2,r(.99),l(.2)],[h*.25,r(1.13),l(.23)],.007,ys,5),kn(e,[{at:[h*.26,r(1.17),l(.24)],a:.055,b:.036},{at:[h*.26,r(1.17),l(.215)],a:.055,b:.036}],Oo,8,.8),Kn(e,[h*.075,r(.22),.64-Gs.scooter],[h*.07,r(.5),l(.48)],.022,ys);kn(e,[{at:[0,r(.93),l(.2)],a:.1,b:.06},{at:[0,r(.95),l(.3)],a:.1,b:.065},{at:[0,r(.94),l(.345)],a:.075,b:.05}],i,10,.75),kn(e,[{at:[0,r(.94),l(.34)],a:.062,b:.042},{at:[0,r(.94),l(.362)],a:.05,b:.034}],HM,10,.9,!0),e.fc=i;let c=(h,f,u)=>[u,r(.22)+Math.cos(h)*f,l(.64)+Math.sin(h)*f];for(let h=0;h<7;h++){let f=-1.35+h*.3,u=f+.3;e.quad(c(f,.255,-.07),c(f,.255,.07),c(u,.255,.07),c(u,.255,-.07));for(let p of[1,-1])e.quad(c(f,.255,p*.07),c(f,.2,p*.075),c(u,.2,p*.075),c(u,.255,p*.07))}Du(n,.22,.1,.07,Oo),Du(n,.15,.06,.02,X0,14);for(let h=0;h<5;h++){let f=h/5*Fr;Kn(n,[0,0,0],[0,Math.cos(f)*.14,Math.sin(f)*.14],.016,X0,5)}return Kn(n,[-.075,0,0],[.075,0,0],.03,ys,8),{body:t,front:e,hub:[0,0,Gs.scooter],turn:n,wheels:[[0,.22-s,.64-Gs.scooter,1],[0,.22-s,-.6,0]]}},ferry(i){let t=new Fe,e=new Fe,[n,s,r]=qi.ferry.half,o=Oe("#7fe6c8"),a=Oe("#a9b0ad"),l=[0,0,1];kn(t,[{at:[0,-s,0],a:n*.72,b:r*.78,v:l},{at:[0,-s*.2,0],a:n,b:r,v:l},{at:[0,s*.7,0],a:n,b:r,v:l}],a,20,.4);for(let c=0;c<9;c++){let h=(c-4)*.232,f=Y0(i,c%3===0?.86:c%3===1?1:.94),u=r*(Math.abs(c-4)===4?.8:.93);t.fc=f,t.box(h,s*.7,0,.222,s*.3+.004,u*2,0)}for(let c of[1,-1]){for(let h of[1,-1]){let f=[c*(n-.1),s,h*(r-.32)];kn(t,[{at:f,a:.07,b:.07,v:l},{at:[f[0],s+.34,f[2]],a:.05,b:.05,v:l}],a,6,1),kn(t,[{at:[f[0],s+.36,f[2]],a:.015,b:.015,v:l},{at:[f[0],s+.45,f[2]],a:.055,b:.055,v:l},{at:[f[0],s+.58,f[2]],a:.008,b:.008,v:l}],o,6,1,!0)}Kn(t,[c*(n-.1),s+.27,r-.32],[c*(n-.1),s+.27,-r+.32],.018,Oe("#8a6f52"))}Du(e,.62,.05,.09,o,24,!0);for(let c=0;c<6;c++){let h=c/6*Fr;kn(e,[{at:[0,Math.cos(h)*.42,Math.sin(h)*.42],a:.02,b:.05},{at:[0,Math.cos(h)*.52,Math.sin(h)*.52],a:.02,b:.05}],o,6,1,!0)}return{body:t,turn:e,wheels:[[0,-s-.03,0,0]],flat:!0}}};function VM(i){let t=new Fe,e=14,n=6,s=(r,o,a)=>{let l=r/e*Fr,c=o/n*1.95;return[Math.sin(l)*Math.sin(c)*.15*a,Math.cos(c)*.148*a,Math.cos(l)*Math.sin(c)*(Math.cos(l)<0?.178:.162)*a]};for(let r=0;r<e;r++)for(let o=0;o<n;o++){let a=(r+.5)/e*Fr,l=Math.cos(a)>.35;l&&o>=4||(t.fc=o===3&&l?Oo:i,t.quad(s(r,o,1),s(r+1,o,1),s(r+1,o+1,1),s(r,o+1,1)))}return t}function q0(i){let t=new Xe,e=i.w.vehicles||[],n=new Ae,s=new Map,r=new rt,o=new rt,a=new rt,l=h=>{let f=h.mesh({cull:!0});return f.lines.visible=h.a.length>0,f.children[0].geometry.computeBoundingSphere(),f.children[0].geometry.boundingSphere.radius*=1.3,f},c=e.map(h=>{let f=W0[h.ride][h.paint%W0[h.ride].length],u=GM[h.ride](f),p=new Xe,m=new Xe,_=[];p.matrixAutoUpdate=!1,p.add(l(u.body)),u.front&&(m.add(l(u.front)),m.position.set(...u.hub),p.add(m));let v=l(u.turn);return u.wheels.forEach(([d,g,T,b],A)=>{let y=A?v.clone():v;y.position.set(d,g,T),y.rotation.order="YZX",u.flat&&(y.rotation.z=Math.PI/2),(b?m:p).add(y),_.push(y)}),t.add(p),{o:h,m:u,g:p,front:m,spins:_,col:f,turn:0}});return{root:t,items:c,tick(h,f,u,p){for(let b of c){let{o:A,g:y,m:x}=b,C=i.ride&&i.ride.o===A;if(y.visible=Math.abs(A.c[0]-p.position.x)+Math.abs(A.c[2]-p.position.z)<170,!y.visible)continue;let[D,U,W,P]=i.w.P.basis(A);y.matrix.set(D[0],U[0],W[0],P[0],D[1],U[1],W[1],P[1],D[2],U[2],W[2],P[2],0,0,0,1),y.matrixWorldNeedsUpdate=!0,b.front.rotation.y=A.steer,b.turn+=f*(x.flat?C?1.6:.25:0);for(let I of b.spins)I.rotation.x=x.flat?b.turn:A.spin}let m=i.ride&&i.ride.o.ride==="scooter"&&u;for(let b of s.values())b.visible=!1;if(!m)return;let _=i.ride.o.paint;if(!s.has(_)){let b=l(VM(c.find(A=>A.o===i.ride.o).col));b.matrixAutoUpdate=!1,s.set(_,b),t.add(b)}let v=s.get(_);o.copy(u.bone("head")),a.copy(u.bone("neck")),r.copy(o).sub(a).normalize();let d=i.b.yaw,g=new rt(Math.sin(d),0,Math.cos(d));g.addScaledVector(r,-g.dot(r)).normalize();let T=new rt().crossVectors(r,g);v.matrix.makeBasis(T,r,g).setPosition(o.x+r.x*.1-g.x*.004,o.y+r.y*.1,o.z+r.z*.1-g.z*.004),v.matrixWorldNeedsUpdate=!0,v.visible=i.ride.t>.25},dispose(){t.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&h.material.dispose()}),t.removeFromParent()}}}function Q0(i){let t=new nl({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new lo,n=new vn(55,1,.08,900);t.autoClear=!0,n.layers.enable(1);let s=42,r=2048,o=new _n(r,r,{depthTexture:new ri(r,r,zn)}),a=new Sr(-s,s,s,-s,1,260),l=new rt,c=new rt,h=new rt,f=new rt(0,1,0),u=Ue.uLamp.value,p={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}},m=w=>Object.assign({},p[w.mode==="swim"?"sea":w.pal.day?"day":"night"],w.pal.light);function _(w){Ue.uSun.value.set(...w.sun).normalize(),Ue.uSunC.value.set(...w.c),Ue.uSkyC.value.set(...w.sky),Ue.uGndC.value.set(...w.gnd)}function v(w){let L=Ue.uSun.value,N=s*2/r;c.crossVectors(f,L).normalize(),h.crossVectors(L,c),l.set(w.x,w.y,w.z);let V=Math.round(l.dot(c)/N)*N,X=Math.round(l.dot(h)/N)*N,B=l.dot(L);l.set(0,0,0).addScaledVector(c,V).addScaledVector(h,X).addScaledVector(L,B),a.position.copy(l).addScaledVector(L,130),a.up.set(0,1,0),a.lookAt(l),a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),Ue.uShOn.value=0,Ue.uSh.value=_0,t.setRenderTarget(o),t.clear(),t.render(e,a),t.setRenderTarget(null),Ue.uShM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),Ue.uSh.value=o.depthTexture,Ue.uShOn.value=1}function d(w,L){let N=(w.lamps||[]).map(V=>[Math.hypot(V[0]-L.x,V[2]-L.z),V]).sort((V,X)=>V[0]-X[0]);for(let V=0;V<6;V++){let X=N[V];X?u[V].set(...X[1],1.1*Math.min(1,Math.max(0,(70-X[0])/15))):u[V].set(0,-999,0,0)}}let g=null,T=null,b=null,A=null,y=null,x=null,C=1.5;function D(w){b&&b.dispose(),b=D0(w.w),e.add(b.root),g&&g.dispose(),g=q0(w),e.add(g.root),T&&T.dispose(),T=F0(w),e.add(T.root),A=w.w.pal,_(m(w.w)),x&&P(null),y&&U(y,A)}let U=(w,L)=>{w.look.uInk.value.setRGB(...L.hero),w.look.uBg.value.setRGB(...L.bg),w.look.uFace?w.look.uFace.value=.32:w.look.uTint.value=L.day?.25:1,w.bikeMat.color.setRGB(...L.lamp,on)};function W(w){y&&e.remove(y.root),y=w,e.add(w.root),A&&U(w,A)}function P(w){x&&e.remove(x.root),x=w,w&&(e.add(w.root),U(w,A))}function I(w,L,N,V){b.tick(N,V,n,L.lit,!1,w.space.time),g.tick(N,V,y,n),T.tick(n),We||(d(w.w,w.b),v(w.b)),t.render(e,n)}return{gl:t,cam:n,world:D,base:m,light:_,meet:P,setHero:W,draw:I,size:(w,L,N)=>{C=Math.min(N,window.devicePixelRatio||1),t.setPixelRatio(C),t.setSize(w,L,!1),n.aspect=w/L,Ue.uRes.value.set(w/2,L/2),Ue.uPx.value=.62}}}var Bu=(i,t,e)=>Math.max(t,Math.min(e,i)),Nu=i=>Math.atan2(Math.sin(i),Math.cos(i)),ko=(i,t)=>1-Math.exp(-i/t),zu=(i,t,e)=>i+(t-i)*e,XM={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},fl=.17;function j0(){let i={mid:null,yaw:0,pitch:fl,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=fl,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=Nu(i.yaw+t),i.pitch=Bu(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-fl,o=Math.cos(r),a=[n*o*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*o*t.y+n*t.x],l=Math.hypot(...a);return l>1&&(a=a.map(c=>c/l)),{x:a[0],y:a[1],z:a[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=Nu(i.yaw+Bu(Nu(t.yaw-i.yaw),-1.4,1.4)*ko(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(fl-i.pitch)*ko(n,1.6))),i.y=t.air||t.mode==="swim"?zu(i.y,t.y,ko(n,.08)):zu(i.y,t.y,ko(n,.12))},i.place=(t,e,n,s,r)=>{let o=e.b,a=t.aspect<1,l=o.ride&&e.ride?e.ride.K.far:XM[o.mode],c=Bu((o.v-6)/10,0,1),h=i.yaw,f=i.pitch,u=(a?l[1]:l[0])+c*1.2;s&&(h=o.yaw+2.5+Math.sin(r*.13)*.35,f=.06,u=a?5.6:5),i.mid&&!s&&(u=a?4.5:3.1);let p=i.mid&&!s?[i.mid.x,i.mid.y+(a?1:1.12),i.mid.z]:[o.x,i.y+l[2],o.z],m=Math.cos(f),_=[p[0]-Math.sin(h)*m*u,p[1]+.3+Math.sin(f)*u,p[2]-Math.cos(h)*m*u],v=Math.min(e.w.P.clear(p,_),e.space.sight(p,_));i.k=Math.min(v,i.k+(v-i.k)*ko(n,.35));let d=p.map((T,b)=>zu(T,_[b],i.k));d[1]=Math.max(d[1],e.w.P.at(d[0],d[2])+.3),e.w.water!=null&&(d[1]=Math.max(d[1],e.w.water+.35)),t.position.set(...d);let g=[p[0]+Math.sin(h)*1.6,p[1]+.1,p[2]+Math.cos(h)*1.6];s&&(g=a?[p[0],p[1]-1.35,p[2]]:[p[0]+Math.cos(h)*1.55,p[1]-.1,p[2]-Math.sin(h)*1.55]),t.lookAt(...g),t.fov=(a?62:i.mid&&!s?46:52)+c*8,t.updateProjectionMatrix()},i}var J0={ArrowUp:"w",ArrowDown:"s",ArrowLeft:"a",ArrowRight:"d",KeyW:"w",KeyS:"s",KeyA:"a",KeyD:"d",KeyQ:"q",KeyE:"e",ShiftLeft:"slow",ShiftRight:"slow",Space:"act"};function K0(i){let t={},e={x:0,y:0},n=new Map,s=null,r=0,o=h=>{n.delete(h.pointerId),s===h.pointerId&&(s=null,e.x=e.y=0,i.stick.hidden=!0)},a=i.canvas,l=i.stick.firstElementChild;a.addEventListener("pointerdown",h=>{if(i.on()){try{a.setPointerCapture(h.pointerId)}catch{}n.set(h.pointerId,[h.clientX,h.clientY]),h.pointerType!=="mouse"&&s===null&&h.clientX<innerWidth/2&&(s=h.pointerId,e.o=[h.clientX,h.clientY],i.stick.style.left=h.clientX+"px",i.stick.style.top=h.clientY+"px",l.style.transform="",i.stick.hidden=!1)}}),a.addEventListener("pointermove",h=>{let f=n.get(h.pointerId);if(f){if(h.pointerId===s){let u=(h.clientX-e.o[0])/52,p=(h.clientY-e.o[1])/52,m=Math.hypot(u,p);m>1&&(u/=m,p/=m),e.x=u,e.y=-p,l.style.transform=`translate(${u*40}px,${p*40}px)`}else{let u=3.4/Math.min(innerWidth,800);i.look(-(h.clientX-f[0])*u,(h.clientY-f[1])*u*.7)}n.set(h.pointerId,[h.clientX,h.clientY])}});for(let h of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(h,o);for(let[h,f]of[["pointerdown",1],["pointerup",0],["pointercancel",0],["pointerleave",0]])i.button.addEventListener(h,u=>{r=f,u.preventDefault()});i.button.addEventListener("contextmenu",h=>h.preventDefault());for(let h of["touchstart","touchmove"])a.addEventListener(h,f=>{i.on()&&f.preventDefault()},{passive:!1});addEventListener("keydown",h=>{if(!i.on()||h.ctrlKey||h.metaKey||h.altKey)return;let f=J0[h.code];!f||f==="act"&&h.target.closest&&h.target.closest("button")||(t[f]=1,h.preventDefault())}),addEventListener("keyup",h=>{let f=J0[h.code];f&&(t[f]=0)});let c=()=>{for(let h in t)t[h]=0;r=0;for(let h of[...n.keys()])o({pointerId:h})};return addEventListener("blur",c),document.addEventListener("visibilitychange",c),{calm:c,key:t,st:e,read(){let h=e.x+(t.d?1:0)-(t.a?1:0),f=e.y+(t.w?1:0)-(t.s?1:0),u=Math.hypot(h,f);u>1&&(h/=u,f/=u,u=1),u<.12&&(h=f=0);let p=t.slow?.3:1;return{x:h*p,y:f*p,qe:(t.e?1:0)-(t.q?1:0),hold:!!(t.act||r)}}}}var HS=Yn(pl()),GS=Yn(Z0()),VS=Yn($0()),XS=Yn(tp()),WS=Yn(ep()),YS=Yn(np()),qS=Yn(ip());var _l=i=>new rt(i[0],i[1],i[2]),Hn=(i,t,e,n)=>{let s=(r,o)=>{let a=r.clone().normalize(),l=o.clone().addScaledVector(a,-o.dot(a)).normalize();return new Ae().makeBasis(a,l,new rt().crossVectors(a,l))};return new bn().setFromRotationMatrix(s(_l(e),_l(n)).multiply(s(_l(i),_l(t)).transpose()))};function sp(i){let t=i.humanoid,e=g=>t.getNormalizedBoneNode(g),n=g=>t.getRawBoneNode(g),s=g=>g.getWorldPosition(new rt);i.scene.updateMatrixWorld(!0);let r={};for(let g of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[g]=s(n(g));let o=(r.leftUpperLeg.y-r.leftFoot.y)/.785,a=e("hips").position.clone(),l={},c=(g,T,b)=>{l[g]=T;let A=e(g);A&&A.quaternion.copy(b?l[b].clone().invert().multiply(T):T)},h=[1,0,0],f=[0,1,0],u=[0,0,1],p=g=>g.map(T=>-T),m=(g,T,b)=>g.map((A,y)=>A+(T[y]-A)*b),_=(g,T)=>g.map((b,A)=>b-T[A]),v=(g,T)=>[g[1]*T[2]-g[2]*T[1],g[2]*T[0]-g[0]*T[2],g[0]*T[1]-g[1]*T[0]];function d(g,T){c("hips",Hn(f,h,g.up,g.left)),c("spine",Hn(f,h,m(g.up,g.cu,.4),m(g.left,g.cl,.35)),"hips"),c("chest",Hn(f,h,m(g.up,g.cu,.8),m(g.left,g.cl,.7)),"spine"),c("upperChest",Hn(f,h,g.cu,g.cl),"chest");let b=v(g.hu,g.hf);c("neck",Hn(f,h,m(g.cu,g.hu,.5),m(g.cl,b,.5)),"upperChest"),c("head",Hn(f,h,g.hu,b),"neck");for(let[y,x,C]of[["left","L",1],["right","R",-1]]){let D=_(g["kn"+x],g["hi"+x]),U=_(g["an"+x],g["kn"+x]),W=g.left,P=p(f);c(y+"UpperLeg",Hn(P,h,D,W),"hips"),c(y+"LowerLeg",Hn(P,h,U,W),y+"UpperLeg"),c(y+"Foot",Hn(u,f,g["fw"+x],p(g["so"+x])),y+"LowerLeg"),c(y+"Toes",Hn(u,f,g["tw"+x],m(p(g["so"+x]),f,.2)),y+"Foot");let I=_(g["el"+x],g["sh"+x]),k=g["fd"+x],w=[C,0,0],L=[0,-C,0],N=v(I,k);Math.hypot(...N)<.04&&(N=v(I,g.cf));let V=Math.max(0,I[1]/.25+.2)*.45,X=_(g["sh"+x],g.che),B=X[0]*g.cf[0]+X[1]*g.cf[1]+X[2]*g.cf[2],H=m(m(g.cl.map(E=>E*C),g.cu,V-.06+(T.br||0)*.1),g.cf,B*3.2);c(y+"Shoulder",Hn(w,u,H,g.cf),"upperChest"),c(y+"UpperArm",Hn(w,L,I,N),y+"Shoulder"),c(y+"LowerArm",Hn(w,L,k,N),y+"UpperArm"),c(y+"Hand",l[y+"LowerArm"].clone(),y+"LowerArm");let O=T.open?.12:1;for(let E of["Index","Middle","Ring","Little"])for(let[R,F]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let G=e(y+E+R);G&&G.rotation.set(0,0,-C*F*O)}let z=e(y+"ThumbMetacarpal"),M=e(y+"ThumbProximal"),S=e(y+"ThumbDistal");z&&z.rotation.set(0,C*.35*O,-C*.25*O),M&&M.rotation.set(0,C*.55*O,0),S&&S.rotation.set(0,C*.6*O,0)}let A=((g.hiL[1]+g.hiR[1])/2-.07)*o+r.leftFoot.y;e("hips").position.set(a.x+g.pel[0]*o,a.y+A-r.leftUpperLeg.y,a.z+g.pel[2]*o)}return{N:e,RAW:n,wp:s,rest:r,legS:o,pose:d}}var rp=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var WM=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],YM=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,qM=(i,t)=>{let e=0;for(let[n,s,r,o,a,l]of WM){let c=Math.abs(t-n);c>180&&(c=360-c),e+=l*Math.exp(-Math.pow(c/s,2)-Math.pow((i-r)/(i>r?o:a),2))}return e};var op=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=qM(t,Math.atan2(Math.abs(i)-.077,e-YM(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*rp(.16,.26,t)*(1-rp(.56,.63,t))};var Fu=Math.PI/2,fi=(i,t,e)=>Math.max(t,Math.min(e,i)),Vs=(i,t,e)=>(e=fi((e-i)/(t-i),0,1),e*e*(3-2*e)),bl=(i,t)=>Math.exp(-i*i/(2*t*t)),Qi=(i,t,e,n,s=1.4,r=0)=>(o,a)=>{let l=o-i[0],c=a-i[1],h=Math.hypot(l,c)||1e-9,f=t[0]-i[0],u=t[1]-i[1],p=Math.hypot(f,u),m=Math.acos(fi((l*f+c*u)/(h*p),-1,1))*57.3;if(m>=n||h>=p*s)return[0,0,0];let _=Math.cos(m/n*Fu)**2,v=_*(h<p?Math.sin(h/p*Fu)**1.5:Math.cos((h-p)/(p*(s-1))*Fu)**1.2)*e*.001;return[-l/h*v,-c/h*v,h<p?r*.001*_*Math.sin(h/p*Math.PI):0]},An=(i,t,e,n)=>(s,r)=>{let o=bl(s-i[0],t)*bl(r-i[1],e)*.001;return[n[0]*o,n[1]*o,(n[2]||0)*o]},vs=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},QM={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},Ji=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],wl=Ji.length,ji=Object.fromEntries(Ji.map((i,t)=>[i,t])),Uu=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],jM=([i,t,e,n,s,r,o,a,l,c])=>{let h=Math.min(12.5,s*1e3),f=m=>1+s*1.6/Math.hypot(s-m[0],r-m[1]),u=[.06,t-.016],p=[.058,r+.002];return{frontM:Qi([o*.8,a+.062],[o+.002,a],5.5,30,1.35),frontL:Qi([l-.004,c+.06],[l-.012,c+.002],5,34,1.35),corr:vs(Qi([.002,a-.02],[o+.01,a],5.2,42,1.55),An([o*.5,a-.004],.008,.01,[0,-1.2,1])),proc:vs(Qi([.002,t-.012],[o*.55,a-.006],3.2,34,1.5),An([.004,t+.006],.006,.006,[0,0,.8])),palp:vs(An([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),An([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:vs(An([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),An([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),An([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),An([l,c],.014,.008,[-.4,-1,0])),lev:An([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:vs(Qi(u,[s,r],h*.62,40,f(u),1.2),An([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:vs(Qi([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),An([.01,1.409],.006,.007,[1,1.6,.3])),ris:Qi(p,[s,r],h*.42,30,f([.058,r])),dep:Qi([s+.012,r-.034],[s,r],h*.36,24,1.25),depL:Qi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:vs(An([0,r-.02],.012,.008,[0,3.4,1]),An([0,r-.004],.01,.004,[0,1.3,.6])),oris:(m,_)=>{let v=1-Vs(.012,.03,Math.hypot(m,(_-r)*1.6));return[-m*.3*v,-(_-r)*.18*v,1.6*.001*v*bl(m,.012)]},mass:vs(An([.052,r+.004],.01,.014,[1.3,.2,.6]),(m,_)=>{let v=(1-Vs(.01,.022,Math.abs(m)))*bl(_-r,.007);return[0,-(_-r)*.38*v,-.4*.001*v]}),jaw:(m,_)=>{let v=Vs(r-.002,r-.03,_)*(1-Vs(.045,.07,Math.abs(m)));return[0,-6*.001*v,-1.2*.001*v]}}},JM={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function KM(i,t){let e=1-fi(i.mouth*1.6,0,1),n=Math.max(Vs(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(o,a)=>{t[ji[o]]=a};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",fi(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Ho=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function ap(i,t,e){let n=QM[i.id],s=JM[i.id];if(!n)return null;let r=i.n,o=t.attributes.position.array,a=t.attributes.normal.array,l=t.attributes.shade.array,c=t.attributes.si.array,h=t.attributes.mb.array,f=t.attributes.ma.array,u=t.attributes.sway.array,p=[],m=[];for(let R=0;R<r;R++){if(c[R*4]!==5||u[R])continue;let F=Ho(l,R,255,210,200)?0:Ho(l,R,220,211,220)?1:Ho(l,R,255,255,255)?2:Ho(l,R,200,154,154)?3:Ho(l,R,240,232,232)?4:-1;F>=0&&(p.push(R),m.push(F))}let _=p.length;if(!_)return null;let v=(R,F)=>i.lo[F]+o[R*3+F]/65535*(i.hi[F]-i.lo[F]),d=p.map(R=>v(R,0)),g=p.map(R=>v(R,1)),T=p.map(R=>v(R,2)),b=[];for(let R=0;R<_;R++)!m[R]&&T[R]>-.02&&a[p[R]*3+2]>20&&b.push(R);let A=(R,F)=>{let G=0,J=0;for(let Z of b){let q=(d[Z]-R)**2+(g[Z]-F)**2+4e-6,tt=1/(q*q);G+=tt*T[Z],J+=tt}return G/J},y=.004,x=jM(n),C=Ji.map(()=>[]);for(let R=0;R<_;R++){let F=d[R],G=g[R],J=T[R];if(J<-.045||m[R]===4)continue;let Z=Vs(-.045,-.01,J),q=null,tt=0;Ji.forEach((j,$)=>{if(!(m[R]===1&&j!=="palp"&&j!=="orb"&&j!=="lev"))for(let st of[1,-1]){let at=Vs(-.004,.004,st*F)*Z;if(!at)continue;let ot=x[j](st*F,G),mt=ot[0]*st*at*Uu[$],ft=ot[1]*at*Uu[$];Math.abs(mt)+Math.abs(ft)+Math.abs(ot[2])<2e-5||(q===null&&(q=J>0?(A(F+y,G)-A(F-y,G))/(2*y):0,tt=J>0?(A(F,G+y)-A(F,G-y))/(2*y):0),C[$].push(R,st>0?0:1,mt,ft,ot[2]*at*Uu[$]+fi(q,-1.5,1.5)*mt+fi(tt,-1.5,1.5)*ft))}})}let D=C.map(R=>Float32Array.from(R)),U=new Float32Array(_*3),W=new Float32Array(_*3);p.forEach((R,F)=>{for(let G=0;G<3;G++)U[F*3+G]=h[R*3+G]/127*i.mo,W[F*3+G]=f[R*3+G]/127*i.mo});let P=new e(new Float32Array(r*3),3);P.setUsage(35048),t.setAttribute("mb",P);let I=[];{let R=p[0],F=R;for(let G of p)G>F+40&&(I.push([R*3,(F-R+1)*3]),R=G),F=G;I.push([R*3,(F-R+1)*3])}let k=new Float32Array(wl),w=new Float32Array(wl),L=new Float32Array(_*3),N={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(n[3]/.014)**1.5),X=Ji.map(R=>(s.g[R]||1)*(R==="palp"?V:1)),B=Ji.map(R=>s.r[R]||0),H=Ji.map(R=>s.lr&&s.lr[R]||[1,1]),O=s.r.close||0,z=Ji.map(R=>s.e&&s.e[R]||0),M=r*7%10,S=0,E=(R,F)=>{L.fill(0);let G=[0,0],J=1-S;for(let tt=0;tt<2;tt++)G[tt]=fi(O*J+R[ji.orb]*.42+R[ji.palp]*.22-R[ji.lev]*.15,-.12,1)*(1-F)+F;let Z=R[ji.jaw]*.84;for(let tt=0;tt<_;tt++){let j=d[tt]>0?G[0]:G[1];for(let $=0;$<3;$++)L[tt*3+$]=U[tt*3+$]*j+W[tt*3+$]*Z;m[tt]===4&&(L[tt*3+2]=-.0024-.0016*Math.max(0,j))}for(let tt=0;tt<wl;tt++){let j=R[tt];if(j<.004)continue;let $=D[tt],st=Math.min(1.5,j*H[tt][0]),at=Math.min(1.5,j*H[tt][1]);for(let ot=0;ot<$.length;ot+=5){let mt=$[ot]*3,ft=$[ot+1]?at:st;L[mt]+=$[ot+2]*ft,L[mt+1]+=$[ot+3]*ft,L[mt+2]+=$[ot+4]*ft}}let q=P.array;for(let tt=0;tt<_;tt++){let j=p[tt]*3;q[j]=L[tt*3],q[j+1]=L[tt*3+1],q[j+2]=L[tt*3+2]}P.clearUpdateRanges();for(let[tt,j]of I)P.addUpdateRange(tt,j);P.needsUpdate=!0};return{now:w,count:_,names:Ji,write:E,drive(R,F){for(let J in N)N[J]=fi(R[J]||0,0,1);KM(N,k),M+=F,S+=(fi(N.ef*1.3+N.joy+N.grit+N.wow,0,1)-S)*(F>0?Math.min(1,F*4):1);let G=1+.07*Math.sin(M*31)*N.ef;for(let J=0;J<wl;J++){let Z=fi((k[J]*X[J]+z[J]*N.ef)*1.2*(J===ji.mass||J===ji.palp?G:1)+B[J]*(1-.6*S)*(J===ji.zyg?1-N.ef:1),0,1.4),q=Z>w[J];w[J]+=(Z-w[J])*(F>0?Math.min(1,F*(J===ji.jaw?22:q?12:4)):1)}E(w,fi(R.blink||0,0,1))}}}var Ci=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Ci.push(i+t);var Al=Ci.length,Ms={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Ms[i+"Shoulder"]="upperChest",Ms[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Ms[i+t]=i+e}function ZM(i){let t={},e=new Dn;for(let s of Ci){let r=t[s]=new Dn,o=i[s],a=Ms[s]?i[Ms[s]]:[0,0,0];r.position.set(o[0]-a[0],o[1]-a[1],o[2]-a[2]),(Ms[s]?t[Ms[s]]:e).add(r)}let n=sp({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,o)=>{n.pose(s,r),e.updateMatrixWorld(!0),Ci.forEach((a,l)=>{let c=t[a].matrixWorld.elements,h=i[a],f=l*12;for(let u=0;u<3;u++){let p=c[u],m=c[4+u],_=c[8+u];o[f+u*4]=p,o[f+u*4+1]=m,o[f+u*4+2]=_,o[f+u*4+3]=c[12+u]-(p*h[0]+m*h[1]+_*h[2])}})}}var ku=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${Al*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,cp=ku+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,$M=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,lp=$M+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,t_=ku+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",e_="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",n_={uKey:{value:new rt(-.38,.66,.65)},uKeyC:{value:new rt(.86,.8,.8)},uAmb:{value:new rt(.2,.2,.27)},uRim:{value:new rt(.1,.12,.3)},uFog:{value:0},uFogC:{value:new rt},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new Ae},uSd:{value:null},uSdM:{value:new Ae}},i_=["haru","mio","tou"];function s_(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,o=i.attributes.si.array,a=i.attributes.sw.array,l=i.attributes.sway.array,c=i.attributes.glow.array,h=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),f=(p,m,_,v)=>h(1-Math.abs(p-m)/(p<m?_:v)),u=t.joints;for(let p=0;p<e;p++){if(l[p]||c[p]>50)continue;let m=t.lo[1]+s[p*3+1]/65535*(t.hi[1]-t.lo[1]),_=r[p*3+2]/127;["left","right"].forEach((v,d)=>{let g=Ci.indexOf(v+"UpperLeg"),T=g+1,b=0;for(let W=0;W<4;W++)(o[p*4+W]===g||o[p*4+W]===T)&&(b+=a[p*4+W]/255);if(b<.3)return;let A=t.lo[0]+s[p*3]/65535*(t.hi[0]-t.lo[0]),y=t.lo[2]+s[p*3+2]/65535*(t.hi[2]-t.lo[2]);n[p*4+3]=Math.round(i_.includes(t.id)?0:op(A,m,y)*127);let x=u[v+"UpperLeg"][1],C=u[v+"LowerLeg"][1],D=u[v+"Foot"][1];[W=>f((x-W)/(x-C),.52,.42,.4)*h(_*.9+.45),W=>f((x-W)/(x-C),.6,.28,.34)*h(-_*.9+.35),W=>f((C-W)/(C-D),.27,.22,.42)*h(-_*.8+.5)].forEach((W,P)=>{let I=W(m)*b;I>n[p*4+1]/127&&(n[p*4]=d*4+P,n[p*4+1]=Math.round(Math.min(1,I)*127),n[p*4+2]=Math.round(Math.max(-1,Math.min(1,(W(m+.01)-W(m-.01))/.02*b/20))*127))})})}return n}function r_(i,t){let e=t.n,n=new Int8Array(e*2),s=y=>i.attributes[y].array,r=s("position"),o=s("normal"),a=s("si"),l=s("sw"),c=s("shade"),h=s("sway"),f=s("glow"),u=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),p=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!p)return n;let m=(y,x)=>t.lo[x]+r[y*3+x]/65535*(t.hi[x]-t.lo[x]),_=y=>c[y*3]<<16|c[y*3+1]<<8|c[y*3+2],v=new Uint8Array(e),d=new Map;for(let y=0;y<e;y++){let x=0;for(let P=1;P<4;P++)l[y*4+P]>l[y*4+x]&&(x=P);let C=v[y]=a[y*4+x],D=m(y,1);if(h[y]||f[y]||c[y*3]>250&&c[y*3+1]<216)continue;let U=_(y),W=d.get(U)||{chest:0,y1:0,y0:9,shin:0,x1:0};d.set(U,W),C===3&&W.chest++,W.y1=Math.max(W.y1,D),D>.3&&D<.5&&W.shin++,D>.3&&(W.y0=Math.min(W.y0,D)),C>5&&C<9&&(W.x1=Math.max(W.x1,Math.abs(m(y,0))))}let g=[...d.entries()].sort((y,x)=>x[1].chest-y[1].chest)[0];if(!g)return n;let T=g[1],b=y=>y>5&&y<9||y>13&&y<17,A=y=>y===10||y===11||y===18||y===19;for(let y=0;y<e;y++){let x=d.get(_(y)),C=v[y];if(!x||h[y]||f[y])continue;let D=m(y,0),U=m(y,1),W=o[y*3+2]/127,P=_(y)===g[0],I=0,k=0;if(b(C)){let w=Math.max(0,Math.min(1,(Math.abs(D)-.17)/(T.x1-.17)));I=(T.x1>.42?Math.sin(Math.PI*w):w)*p.top,k=D>0?1:-1}else if(P&&C<4)I=(.3+.7*u((1.15-U)/.32))*u((1.34-U)/.1)*(1-u(W*2)*u((U-.95)/.08))*p.top;else if(x.y1>.8&&(!P||T.shin>9)&&(A(C)||C===0)&&U>.03){let w=x.shin>9?.1:x.y0;I=(x.shin>9?.55:.25+.75*u((.8-U)/Math.max(.05,.8-w)))*u((.74-U)/.14)*u((U-.08)/.1)*p.leg,k=.5}n[y*2]=Math.round(Math.min(1,I)*127),n[y*2+1]=Math.round(k*127)}return n}var Ou={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function hp(i,t){let e={},n=null;async function s(l,c,h){let f=await fetch(l);if(!f.ok)throw new Error("lite.bin "+f.status);let u=new Uint8Array(await f.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let p=new DataView(u.buffer),m=p.getUint32(0,!0),_=JSON.parse(new TextDecoder().decode(u.subarray(4,4+m))),v=4+m;for(let d of _){let g=u.slice(v+d.at,v+d.at+d.bin).buffer,T=0,b=(I,k)=>{let w=new I(g,T,k);return T+=w.byteLength,w},A=new fn,y=d.n,x=(I,k,w,L)=>A.setAttribute(I,new $e(k,w,L)),C=b(Uint16Array,d.ni);A.setIndex(new $e(C,1)),x("position",b(Uint16Array,y*3),3,!0),x("uv",b(Uint16Array,y*2),2,!0),x("normal",b(Int8Array,y*3),3,!0);let D=b(Int8Array,y*12);["mb","ma","mh","ms"].forEach((I,k)=>{let w=new Int8Array(y*3);for(let L=0;L<y;L++)for(let N=0;N<3;N++)w[L*3+N]=D[L*12+k*3+N];x(I,w,3,!0)}),x("sway",b(Uint8Array,y),1,!0),x("shade",b(Uint8Array,y*3),3,!0),x("line",b(Uint8Array,y*3),3,!0),x("glow",b(Uint8Array,y),1,!0),x("si",b(Uint8Array,y*4),4,!1),x("sw",b(Uint8Array,y*4),4,!0),A.setAttribute("mu",new $e(s_(A,d),4,!0)),A.setAttribute("fl",new $e(r_(A,d),2,!0));let U=ap(d,A,$e),W=await createImageBitmap(new Blob([u.slice(v+d.at+d.bin,v+d.at+d.bin+d.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),P=new un(W);P.flipY=!1,P.colorSpace=ci,P.anisotropy=4,P.generateMipmaps=!0,P.minFilter=ki,P.needsUpdate=!0,e[c||d.id]={h:d,g:A,t:P,face:U},n=n||ZM(d.joints),h&&h(Object.keys(e).length/_.length)}return _}let r=await s(i,"",t),o=ku+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,a="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(l=>l.id),skin(l,c,h){let f=Object.assign({},l.U,{uK:{value:c},uLn:{value:h}});return new tn({uniforms:f,vertexShader:o,fragmentShader:a,side:h?Qe:Pe})},has:l=>!!e[l],add:(l,c)=>s(l,c),drop(l){let c=e[l];c&&(c.g.dispose(),c.t.dispose(),delete e[l])},make(l){let{h:c,g:h,t:f,face:u}=e[l],p=c.id,m=globalThis.LightPeople?globalThis.LightPeople.shaper(p,Ci,Ms,c.joints,c.h):null,_=Array.from({length:Al*3},()=>new de),v=new Float32Array(Al*12),d=Array.from({length:4},()=>new de(0,0,0,.112)),g=[new de,new de],T=(L,N)=>{let V=Ci.indexOf(L)*12,X=c.joints[L],B=v,H=O=>B[V+O*4]*X[0]+B[V+O*4+1]*X[1]+B[V+O*4+2]*X[2]+B[V+O*4+3];N.x=H(0),N.y=H(1),N.z=H(2)},b=Object.assign({map:{value:f},uB:{value:_},uLo:{value:new rt(...c.lo)},uSz:{value:new rt(...c.hi.map((L,N)=>L-c.lo[N]))},uSw:{value:new rt},uAt:{value:new rt},uGr:{value:0},uWf:{value:0},uLm:{value:new rt},uMo:{value:new de},uSm:{value:new rt},uCm:{value:new rt},uCt:{value:new rt},uMu:{value:Array.from({length:8},()=>new de(0,0,0,0))},uTeam:{value:new rt(1,1,1)},uFlu:{value:new de(...Ou[p]||Ou.rina)},uFlk:{value:0},uH:{value:c.h},uBr:{value:new de},uSoft:{value:c.soft||0},uMir:{value:new rt},uLg:{value:d},uFw:{value:new de(0,1,0,0)},uFa:{value:new rt},uTo:{value:g}},n_),A=L=>new tn(Object.assign({uniforms:b},L)),y=new Xe,x=new fn;for(let L in h.attributes)x.setAttribute(L,h.attributes[L]);x.setIndex(h.index),x.setDrawRange(0,c.nl);let C=new He(h,A({vertexShader:cp,fragmentShader:lp,side:Pe})),D=new He(x,A({vertexShader:t_,fragmentShader:e_,side:Qe}));for(let L of[C,D])L.frustumCulled=!1,y.add(L);C.renderOrder=1,D.renderOrder=2;let U=new He(h,A({vertexShader:cp,fragmentShader:lp,side:Pe,defines:{MIR:1},depthWrite:!1,depthFunc:yr,blending:cc,blendSrc:fc,blendDst:uc,blendSrcAlpha:lc,blendDstAlpha:hc}));U.frustumCulled=!1,U.renderOrder=.5,U.visible=!1,y.add(U);let W=new rt,P=new rt,I=new rt,k=null,w=0;return{id:p,G:y,body:C,mir:U,face:u,h:c.h*(m?globalThis.LightPeople.legs(p,c.joints,c.h):1),bare:c.bare||0,tris:(c.ni+c.nl)/3,line:D,U:b,bone:(L,N)=>{let V=Ci.indexOf(L)*12,X=c.joints[L],B=v,H=O=>(B[V+O*4]*X[0]+B[V+O*4+1]*X[1]+B[V+O*4+2]*X[2]+B[V+O*4+3])*c.h;return(N||new rt).set(H(0),H(1),H(2)).add(b.uAt.value)},set(L,N,V){let X=V.weight;{let S=Ou[p];if(S){let E=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*S[4];b.uFlk.value+=(E-b.uFlk.value)*Math.min(1,(V.dt||0)/S[5])}}n(L,{open:!1,br:(V.br||0)-.3+(X&&X.br||0)},v),m&&m(v);for(let S=0;S<Al*3;S++)_[S].fromArray(v,S*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((S,E)=>T(S,d[E])),T("spine",g[0]),T("upperChest",g[1]),b.uAt.value.set(N[0],N[1],N[2]);{let S=V.bb||0,E=V.ex||0;b.uBr.value.set(.009*S,.02*S,.0042*S-.003*E,.0035*S)}if(u?(b.uMo.value.set(1,0,0,0),V.near===!1?u.skip=1:(u.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},u.skip?0:Math.min(.05,V.dt||0)),u.skip=0)):b.uMo.value.set((V.blink||0)*c.mo,(V.mouth||0)*c.mo,(V.smile||0)*c.mo,(V.fight||0)*c.mo),X){b.uSm.value.fromArray(X.hair.out[0]),b.uSw.value.fromArray(X.hair.out[1]),b.uCm.value.fromArray(X.cloth.out[0]),b.uCt.value.fromArray(X.cloth.out[1]),X.mu.forEach((S,E)=>b.uMu.value[E].fromArray(S)),b.uFw.value.fromArray(X.flow),b.uFa.value.fromArray(X.flap);return}let B=Math.min(.05,V.dt||0),H=L.pel[1];if(k!=null&&B){let S=(H-k)/B;I.set(0,-(S-w)*.012,0),w+=(S-w)*Math.min(1,B*20)}else I.set(0,0,0);k=H,I.y=Math.max(-.12,Math.min(.12,I.y-w*.05));let O=V.wind||[0,0,0];I.x+=O[0],I.y+=O[1],I.z+=O[2],P.addScaledVector(I.sub(W).multiplyScalar(130).addScaledVector(P,-12),B),W.addScaledVector(P,B),W.length()>.6&&W.setLength(.6),b.uSw.value.copy(W),b.uSm.value.copy(W).multiplyScalar(.39),b.uSm.value.y-=.03*Math.hypot(W.x,W.z),b.uSw.value.y-=.12*Math.hypot(W.x,W.z),b.uCm.value.copy(b.uSm.value),b.uCt.value.copy(b.uSw.value)}}}}}var jS=Yn(Go()),JS=Yn(up()),KS=Yn(fp()),ZS=Yn(dp()),$S=Yn(pp());var mp={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},gp={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},xp={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var yp={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},vp=(i,t)=>{let e={H:t.H};for(let n in yp[i])e[n]=+(yp[i][n]*(t[n]||1)).toFixed(4);return e};var o_=["taku","sou","kai"],a_=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki"],c_=i=>o_.includes(i)?"m":a_.includes(i)?"f":"";var Mp={taku:{H:173,tor:1.01,sh:1.05},sou:{H:171,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},kai:{H:181,leg:.985,tor:1.025,arm:1.03,sh:1.12},nagi:{H:166,leg:.985,tor:1.02,arm:1.03,sh:1.13},ren:{H:155,leg:.985,shin:.985},kaya:{H:161,leg:1.025,shin:1.025,tor:.985,sh:.96,nk:1.03},chika:{H:163,leg:1.01,shin:.99},aki:{H:158},mio:{H:160,leg:1.015,shin:1.015},saki:{H:171,tor:1.01,arm:1.02,sh:1.12},tomo:{H:152,tor:.99,sh:.98},shino:{H:157,leg:.985,shin:.99,tor:1.01},ritsu:{H:163,leg:1.005,tor:1.01,arm:1.025,sh:1.09},maki:{H:164,leg:1.005,sh:1.07}},Pl=Object.fromEntries(Object.keys(Mp).map(i=>[i,vp(c_(i),Mp[i])])),_p={taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.45,fat:.62,low:-.3},sou:{sex:"m",pel:.91,frame:1.02,muU:.96,muL:1.04,fat:.38,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.38,muL:1.04,fat:.52,low:-.3},nagi:{sex:"f",frame:1.01,muU:1.32,muL:1,fat:.95,low:-.1},ren:{sex:"f",frame:1,muU:.96,muL:1.45,fat:.9,low:.2},kaya:{sex:"f",frame:.98,muU:.84,muL:.98,fat:.55,low:.1},chika:{sex:"f",frame:1,muU:1.04,muL:1.36,fat:.72,low:.15},aki:{sex:"f",frame:1,muU:1,muL:1.1,fat:.85,low:.05},mio:{sex:"f",frame:.98,muU:.94,muL:1.28,fat:.7,low:.05},saki:{sex:"f",frame:1.03,muU:1.2,muL:1.12,fat:.95,low:-.1},tomo:{sex:"f",frame:.97,muU:.84,muL:1.16,fat:.62,low:0},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.42,low:.25},ritsu:{sex:"f",frame:1,muU:1.2,muL:.96,fat:.72,low:-.05},maki:{sex:"f",frame:1.01,muU:1.15,muL:1.35,fat:.85,low:.05}},wp={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.9,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.9,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.7,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},bp={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Ap={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Sp={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},Tp={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},Sn={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Pi=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),Hu={taku:{...Sn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Pi(.13,.1,.26)},sou:{...Sn,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Pi(.09,.06,.2)},kai:{...Sn,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Pi(.13,.1,.24)},nagi:{...Sn,sp:[0,1,0],ch:[0,.999,-.045],hd:[.03,.998,.03],tw:.04,hy:.1,aL:[.34,-.93,-.1],fL:[.12,-.95,.28],aR:[-.34,-.93,-.1],fR:[-.12,-.95,.28],tL:[.13,-.99,.01],sL:[.1,-.99,-.06],dL:[.24,0,.97],eL:[.24,0,.97],tR:[-.13,-.99,.01],sR:[-.1,-.99,-.06],dR:[-.24,0,.97],eR:[-.24,0,.97]},ren:{...Sn,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.24,-.97,0],fR:[-.02,-.96,.27],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...Sn,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...Sn,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...Sn,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Pi(.09,.06,.2)},mio:{...Sn,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Pi(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...Sn,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Pi(.1,.07,.2)},tomo:{...Sn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Pi(.08,.05,.22)},shino:{...Sn,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Pi(.05,.03,.16)},ritsu:{...Sn,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Pi(.08,.05,.16)},maki:{...Sn,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Pi(.14,.11,.26)}},Il={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.875,ren:.88,kaya:.87,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Ur=Math.PI*2;var Ep=(i,t)=>i.map((e,n)=>e-t[n]),l_=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Gu=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Rp=240,Ll=44,h_=[.13,.14,.17],u_=[.62,.65,.7];function Cp(i,t,e,n,s,r){r&&(s=n,n=h_);let o=r?.64:1,a=r?u_:n,l=r?.16:.55,c=(u,p,m,_)=>i.line(u,p,_||n,(m||1)*o),h=t.dir([1,0,0]),f=(u,p)=>u.map((m,_)=>m+h[_]*p);for(let u of[t.rear,t.front]){let p=t.dir([0,1,0]),m=t.dir([0,0,1]),_=(v,d,g)=>u.map((T,b)=>T+(p[b]*Math.cos(v)+m[b]*Math.sin(v))*d+h[b]*g);for(let v=0;v<Ll;v++){let d=v/Ll*Ur,g=(v+1)/Ll*Ur;c(_(d,t.radius,0),_(g,t.radius,0),1.7),v%2===0&&c(_(d,t.radius-.045,0),_(g+Ur/Ll,t.radius-.045,0),.7,a)}for(let v=0;v<10;v++){let d=t.spin+v/10*Ur,g=v%2?.03:-.03;c(_(d,.02,g),_(d,t.radius-.045,0),l,a)}}for(let[u,p]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])c(u,p,2.4,s);c(t.seatTop,t.tail.map((u,p)=>(u+t.nose[p])/2),1.6);for(let u of[.045,-.045])c(f(t.bb,u*.7),f(t.rear,u),1.2,s),c(f(t.seatTop,u*.4),f(t.rear,u),1.2,s),c(f(t.headLow,u*.8),f(t.front,u),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),c(t.headTop,t.stem,1.8),c(t.barL,t.barR,1.7);for(let u of["L","R"])c(t["bar"+u],t["hood"+u],1.9),c(t["hood"+u],t["lever"+u],1.9),c(t["lever"+u],t["drop1"+u],1.2),c(t["drop1"+u],t["drop2"+u],1.7),c(t.stem,t["pad"+u],.9),c(t["pad"+u],t["aero"+u],1.3),c(t["aero"+u],t["tip"+u],1.3);{let u=Gu(Ep(t.armL,t.armR)),p=Gu(l_(h,u)),m=.082,_=f(t.bb,-.05);for(let v=0;v<16;v++){let d=g=>_.map((T,b)=>{let A=Gu(Ep(u,h.map(y=>y*u.reduce((x,C,D)=>x+C*h[D],0))));return T+(A[b]*Math.cos(g)+p[b]*Math.sin(g))*m});c(d(v/16*Ur),d((v+1)/16*Ur),1)}c(_,f(t.rear,-.05),.6)}for(let u of["L","R"])c(t["bb"+u],t["arm"+u],2),c(t["arm"+u],t["pedal"+u],2.2);c(t.bbL,t.bbR,1.6)}var Dl=Math.PI/180,f_=(i,t,e)=>Math.max(t,Math.min(e,i)),Tn=(i,t,e)=>i+(t-i)*e,d_=i=>(i=f_(i,0,1),i*i*(3-2*i)),Vo=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Vu=i=>[0,Math.cos(i*Dl),Math.sin(i*Dl)];function Pp(i,t){let e=d_((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Vu(Tn(3,9,e)),ch:Vu(Tn(1,7,e)),hd:Vu(Tn(10,-3,e)),br:.2,lo:-.9},s=(o,a)=>[.05*o,-Math.cos(a*Dl),Math.sin(a*Dl)],r={L:[Tn(24,74,e),Tn(30,86,e)],R:[Tn(6,-24,e),Tn(26,40,e)]};for(let[o,a]of[["L",1],["R",-1]]){let[l,c]=r[o],h=s(a,l-c+72-20*e);n["t"+o]=Vo(s(a,l)),n["s"+o]=Vo(s(a,l-c)),n["d"+o]=n["e"+o]=Vo(h),n["p"+o]=0,n["y"+o]=0;let f=Math.sin(t*9+a)*.06*(1-e);n["a"+o]=Vo([a*Tn(.85,.42,e),Tn(.12,-.75,e)+f,a>0?Tn(0,-.5,e):Tn(.1,.6,e)]),n["f"+o]=Vo([a*Tn(.7,.05,e),Tn(.3,-.05,e),Tn(.35,.9,e)]),n["g"+o]=0}return n}var Xs=qi.scooter,Ip=Xs.half[1],Lp=Math.PI/180,Xu=i=>[0,Math.cos(i*Lp),Math.sin(i*Lp)];function Dp(i,t,e){let{L:n}=i,s=1/t,r=[Xs.seat[0]*s,(Xs.seat[1]+Ip)*s,Xs.seat[2]*s],o=i.clamp((e.v||0)/8,0,1),a={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Xu(9+4*o),ch:Xu(16+5*o),hd:Xu(3+2*o)};for(let[l,c]of[["L",1],["R",-1]]){let h=[c*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[f,u]=i.reach(i.hip(a,c),h,n.thigh,n.shin,[c*.1,1,.9]),p=i.norm([c*.12,.02,1]);a["t"+l]=f,a["s"+l]=u,a["d"+l]=a["e"+l]=p,a["p"+l]=0,a["y"+l]=c*.12;let m=[c*Xs.hands[0]*s-r[0],(Xs.hands[1]+Ip)*s-r[1],Xs.hands[2]*s-r[2]];[a["a"+l],a["f"+l]]=i.arm(a,c,m,[c*.7,-1,-.2])}return a.lo=-r[1],i.place(a,i.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var zp=window.LightJoints,Wu=window.LightGait,Or=window.LightStride,p_=window.LightStand,Bl=window.LightWeight,Ws=window.LightPeople,Fp=window.TriCore,di=window.TriBike,Xo=window.TriSwim,Yo=window.TriBody,pi=window.TriMuscle,m_={...mp,...Ap},g_={...gp,...Sp},x_={...xp,...Tp},{clamp:kr,mix:Fl,ss:Yu,soft:o3,sub:Wo,add:qu,len:Nl,reach:y_}=Fp,v_={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...bp},Bp=[["L","left",1],["R","right",-1]],Qu=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],o=t[s];n[s]=r==null?o:typeof o=="number"?Fl(r,o,e):o.map((a,l)=>Fl(r[l],a,e))}return n};Ws.TABLE.asa=Ws.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Pl)Ws.TABLE[i]={body:{...Pl[i]},...wp[i]},Yo.MADE[i]=_p[i];var ju=i=>Object.assign({},Ws.get(i,"body"),Yo.BASE,Yo.MADE[i]);function Np(i,t){let e=Object.assign(ju(i),t||{});return Object.assign(Ws.TABLE[i].body,e,Yo.girths(e)),Yo.body(e)}async function Up(i){let t=await hp(i),e={};for(let n of t.ids)e[n]=Np(n);return{ids:t.ids,body:n=>e[n],flesh:ju,shape:(n,s)=>e[n]=Np(n,s),make:n=>A_(t,n,e[n])}}var M_=(i,t,e,n)=>{if(!Hu[i])return p_.joints(i==="asa"?"rina":i,t,e,n);let s=Ws.sway(Hu[i],i,n),r=Object.assign({},s,{ch:[s.ch[0],s.ch[1],s.ch[2]-.012*e],br:.25*e});return zp.joints({q:r,yaw:t,bank:0},[0,0,0])},__=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,w_=`${Su}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${We?"":`{${__}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,zl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],b_=i=>{i=kr(i,2,6.5);let t=0;for(;t<zl.length-2&&i>zl[t+1][0];)t++;let[e,n]=zl[t],[s,r]=zl[t+1];return Math.min(1,Fl(n,r,(i-e)/(s-e))/Or.stepLen(i))};function A_(i,t,e){let n=i.make(t),s=n.h,r=new Xe,o=new Float32Array(pi.N*2),a={uInk:{value:new le(1,1,1)},uBg:Ue.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new le(1,.36,.12)},uAct:{value:o}},l=ju(t),c=n.body.geometry.toNonIndexed(),h=c.attributes.position,f=h.count,u=c.attributes.si.array,p=c.attributes.sw.array,m=c.attributes.normal.array,_=c.attributes.mu.array,v=n.U.uLo.value,d=n.U.uSz.value,g=new Float32Array(f*3);for(let E=0;E<f;E++){let R=0;for(let j=1;j<4;j++)p[E*4+j]>p[E*4+R]&&(R=j);let F=v.x+h.getX(E)*d.x,G=v.y+h.getY(E)*d.y,J=v.z+h.getZ(E)*d.z,Z=c.attributes.sway.array[E]>0,[q,tt]=Z?[0,0]:pi.where(F,G,J,m[E*3+2]/127,m[E*3+1]/127,Ci[u[E*4+R]]);g[E*3]=E%3,g[E*3+1]=q+(F<0?pi.N:0),g[E*3+2]=tt,q===8&&tt>0&&(_[E*4]=(F>0?0:4)+3,_[E*4+1]=Math.round(tt*127))}c.setAttribute("cm",new $e(g,3)),c.deleteAttribute("line");let T=n.body.material,b=new tn({uniforms:Object.assign({},T.uniforms,Ue,a),side:Pe,fragmentShader:w_,vertexShader:`attribute vec3 cm;uniform float uAct[${pi.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+T.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Il[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Il[t]?".036":".055")+",q.z)*step("+(Il[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),A=new He(c,b);A.frustumCulled=!1,r.add(A);let y={color:new le(1,1,1)},x=new Br(Rp);r.add(x.mesh),x.mesh.visible=!1;let C=new le,D=Wu.create({},s),U=Or.create(m_[t]||{},s),W=Bl.create(v_[t],Ws.get(t,"wear")),P=pi.create(),I=di.create(g_[t],s),k=Xo.create(x_[t],s),w=U.st.len||1;Or.stand(U,0),Or.go(U);let L=0,N=2,V="",X=0,B={k:0},H=new rt,O=E=>n.bone(E,H).toArray(),z=(E,R,F)=>zp.joints({q:E,yaw:R,lo:E.lo,bank:-(F||0)},[0,0,0]),M=Pl[t]?3:2;function S(E,R,F,G){let J=qu(R,E.hiL.map((tt,j)=>(tt+E.hiR[j])/2*s)),Z={dt:0,wind:F.wind,lid:F.lid,blink:F.blink,smile:F.smile},q=R;for(let tt=0,j=G?M:1;tt<j;tt++){n.set(E,q,Z);let $=O("leftUpperLeg"),st=O("rightUpperLeg");if(q=q.map((at,ot)=>at+J[ot]-($[ot]+st[ot])/2),G)for(let[at,ot]of Bp){let mt=O(ot+"UpperArm"),ft=O(ot+"LowerArm"),vt=O(ot+"Hand"),Dt=J.map((Gt,yt)=>Gt-($[yt]+st[yt])/2),Ft=qu(mt,Dt),et=Wo(E["el"+at],E["sh"+at]),[Ct,Pt]=y_(Ft,G[at],Nl(Wo(ft,mt)),Nl(Wo(vt,ft)),et);E["el"+at]=qu(E["sh"+at],Ct,.25),E["fd"+at]=Pt}}return n.set(E,q,F),q}{let E=[0,1].map(R=>{let F=di.create({},s);for(let j=0;j<90;j++)di.step(F,{v:9,lean:R},.05);let G=di.body(F,di.pose(F),{unit:1,at:[0,0,0]});S(G,[0,0,0],{dt:0});let J=O("leftUpperArm"),Z=O("rightUpperArm"),q=O("leftLowerArm"),tt=O("leftHand");return{sh:[(J[0]-Z[0])/2/s,((J[1]+Z[1])/2-di.GEOM.bb)/s,(J[2]+Z[2])/2/s],ua:Nl(Wo(q,J))/s,fa:Nl(Wo(tt,q))/s}});di.tune(I,E[0].sh,E[1].sh,E[0].ua,E[0].fa)}return{id:t,root:r,look:a,bikeMat:y,body:e,act:P.act,bike:I,run:U,get hit(){return V},get stroke(){return k.ph},head:()=>n.bone("head"),bone:E=>n.bone(E),set(E,R,F){V="";let G=E.yaw,J=Math.sin(G),Z=Math.cos(G),q=[E.x,E.y,E.z];L+=((E.air?1:0)-L)*(1-Math.exp(-F/.07)),(N-=F)<-.14&&(N=2+Math.random()*3);let tt={dt:F,wind:[0,0,0],blink:N<0?1:0,lid:N<0?1:0,smile:E.joy?.7:.15,mouth:0,ef:0};if(x.mesh.visible=E.mode==="bike",E.ride&&E.ride.kind==="scooter")tt.wind=[-J*E.v*.035,.012*E.v,-Z*E.v*.035],S(Dp(Fp,s,E),q,tt,E.ride.hands),pi.rest(P,F);else if(E.mode==="bike"){let j=Math.tan(kr(E.tilt||0,-1,1)),$=!E.coast&&!E.air&&!E.dash&&j>(B.k>.5?.04:.08)&&E.v<9&&E.v>.8?1:0;B.k=$,di.step(I,{v:E.v,lean:E.dash?1:0,stand:$,coast:E.coast,air:E.air},F);let st=di.pose(I),at={yaw:G,bank:E.bank||0,slope:j},ot=di.body(I,st,{unit:1,at:[0,0,0],...at}),mt=di.parts(I,{at:q,...at});tt.wind=[-J*E.v*.035,.012*E.v,-Z*E.v*.035],S(ot,q,tt,{L:mt.wristL,R:mt.wristR}),pi.rest(P,F);let ft=y.color.getRGB(C,on).toArray(),vt=a.uInk.value.toArray();x.begin(),Cp(x,mt,0,ft,vt.map((Dt,Ft)=>Fl(Dt,ft[Ft],.45)),!We),x.end()}else if(E.mode==="swim"){let j=Math.sin(R*1.7)*.05;E.dash&&!k.one&&k.push<.6&&Xo.pull(k),Xo.step(k,{v:E.v,under:E.surf?0:1,push:E.dash?1:kr(E.v/3.4,0,.85)},F);let $=Yu(k.sp),st=Xo.body(k,Xo.pose(k,{}),{unit:1,at:[0,0,0],yaw:G,pitch:E.pitch||0,bank:E.bank||0});k.hit&&E.surf&&(V=k.hit),tt.wind=[-J*E.v*.05+Z*j,.07*(1-$)-(E.vy||0)*.05,-Z*E.v*.05-J*j],S(st,q,tt),pi.rest(P,F)}else{let j=E.v,$=Yu((j-1.9)/.9),st=F?(j-X)/F:0;X=j,Wu.step(D,Math.min(j,2.4),F,E.slope||0),U.st.len=w*b_(Math.max(j,2.2)),Or.step(U,{v:Math.max(j,2.2),a:kr(E.acc==null?st:E.acc,-5,5),slope:E.slope||0},F),!E.air&&j>.4&&(V=j>2.2?U.hit:D.hit);let at=$<1?z(Wu.pose(D,Math.sin(R*1.7)*.4),G):null;if($>0){let ft=Or.pose(U,{dig:kr((j-4.5)/3.5,0,.55)});E.air&&(U.load=0),Bl.body(W,U,ft,F);let vt=z(ft,G,E.bank);at=at?Qu(at,vt,$):vt}let ot=kr(1-j/.5,0,1);ot>0&&(at=Qu(at,M_(t,G,Math.sin(R*1.7),R),ot)),L>.01&&(at=Qu(at,z(Pp(E.vy||0,R),G),Yu(L))),E.air||$<=0?pi.rest(P,F):pi.step(P,U,F,{acc:E.acc||0,slope:E.slope||0});let mt=U.v;U.v=j/s,Bl.soft(W,U,at,G,F),U.v=mt,Bp.forEach(([ft],vt)=>{let Dt=P.act[ft],Ft=W.mu,et=Bl.P.bulge;Ft[vt*4][0]=et[0]*Dt[1]*l.muL,Ft[vt*4+1][0]=et[1]*Dt[2]*l.muL,Ft[vt*4+2][0]=et[2]*Dt[3]*l.muL,Ft[vt*4+3][0]=.006*Dt[8]*l.muU}),tt.weight=W,n.set(at,q,tt)}o.set(P.act.L,0),o.set(P.act.R,pi.N)}}}var _s=(i,t,e)=>Math.max(t,Math.min(e,i));function Hr(i,t,e,n,s,r){let o=Math.round((e-i)/s)+1,a=Math.round((n-t)/s)+1,l=new Float32Array(o*a);for(let f=0;f<a;f++)for(let u=0;u<o;u++)l[f*o+u]=r(i+u*s,t+f*s);let c=(f,u)=>{let p=_s((f-i)/s,0,o-1.001),m=_s((u-t)/s,0,a-1.001),_=p|0,v=m|0,d=p-_,g=m-v,T=v*o+_,b=l[T],A=l[T+1],y=l[T+o],x=l[T+o+1];return d+g<1?b+(A-b)*d+(y-b)*g:x+(y-x)*(1-d)+(A-x)*(1-g)},h={x0:i,z0:t,step:s,nx:o,nz:a,h:l,at:c};return c.field=h,h}function Gr(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(o,a,l,c)=>{let h=t.seen=(t.seen||0)+1;for(let f=Math.floor((o-l)/8);f<=Math.floor((o+l)/8);f++)for(let u=Math.floor((a-l)/8);u<=Math.floor((a+l)/8);u++)for(let p of t.grid.get(f+","+u)||[])p.seen!==h&&(p.seen=h,c(p))};t.solid=o=>{o.c=Math.cos(o.yaw||0),o.s=Math.sin(o.yaw||0);let a=o.r||Math.hypot(o.hx,o.hz);for(let l=Math.floor((o.x-a)/8);l<=Math.floor((o.x+a)/8);l++)for(let c=Math.floor((o.z-a)/8);c<=Math.floor((o.z+a)/8);c++){let h=l+","+c;t.grid.has(h)||t.grid.set(h,[]),t.grid.get(h).push(o)}return t.solids.push(o),o};let n=(o,a,l)=>{let c=a-o.x,h=l-o.z;return[c*o.c-h*o.s,c*o.s+h*o.c]},s=(o,a,l)=>[o.x+a*o.c+l*o.s,o.z-a*o.s+l*o.c],r=(o,a)=>o.y1+(o.slope?o.slope*_s((a+o.hz)/(2*o.hz),0,1):0);return t.floor=(o,a,l,c)=>{let h=t.at(o,a),f=null;return e(o,a,.1,u=>{let p;if(u.r){if(Math.hypot(o-u.x,a-u.z)>u.r)return;p=u.y1}else{let[m,_]=n(u,o,a);if(Math.abs(m)>u.hx||Math.abs(_)>u.hz)return;p=r(u,_)}p>h&&p<=l+(c??.42)&&(h=p,f=u)}),t.on=f,h},t.push=(o,a,l,c)=>{let h=null,f=o.y+(c??.42),u=o.y+l;for(let p=0;p<2;p++)e(o.x,o.z,a+.1,m=>{if(m.r){if(m.y1<=f||m.y0>=u)return;let C=o.x-m.x,D=o.z-m.z,U=Math.hypot(C,D)||1e-4,W=m.r+a-U;W>0&&(o.x+=C/U*W,o.z+=D/U*W,h=[C/U,D/U]);return}let[_,v]=n(m,o.x,o.z);if(r(m,v)<=f||m.y0>=u)return;let d=_s(_,-m.hx,m.hx),g=_s(v,-m.hz,m.hz),T=_-d,b=v-g,A=Math.hypot(T,b);if(A>=a)return;if(A<1e-5){let C=m.hx-Math.abs(_),D=m.hz-Math.abs(v);C<D?(T=Math.sign(_)||1,b=0,A=-C):(T=0,b=Math.sign(v)||1,A=-D)}else T/=A,b/=A;let[y,x]=s(m,_+T*(a-A),v+b*(a-A));o.x=y,o.z=x,h=[T*m.c+b*m.s,-T*m.s+b*m.c]});return h},t.clear=(o,a)=>{for(let c=2;c<=18;c++){let h=c/18,f=o[0]+(a[0]-o[0])*h,u=o[1]+(a[1]-o[1])*h,p=o[2]+(a[2]-o[2])*h,m=u<t.at(f,p)+.2;if(m||e(f,p,.25,_=>{if(!(_.thin||m)&&!(u<_.y0||u>_.y1+Math.max(0,_.slope||0)))if(_.r)Math.hypot(f-_.x,p-_.z)<_.r+.2&&(m=!0);else{let[v,d]=n(_,f,p);Math.abs(v)<_.hx+.2&&Math.abs(d)<_.hz+.2&&(m=!0)}}),m)return Math.max(.12,(c-1.4)/18)}return 1},t.box=(o,a,l,c,h,f,u,p)=>{let m=(u||0)/2,_=Object.assign({hx:c,hy:h,hz:f,c:[o,a+h,l],rot:[0,Math.sin(m),0,Math.cos(m)],fric:.5,bounce:.1,R:Math.hypot(c,h,f)},p);return _.mass==null&&(_.mass=_.cone?3.2*c*c*h/.0144:c*h*f*8*24),_.home={c:_.c.slice(),rot:_.rot.slice()},t.props.push(_),_},t.ball=(o,a,l,c,h)=>{let f=Object.assign({r:c,c:[o,a+c,l],rot:[0,0,0,1],fric:.7,bounce:.6,R:c},h);return f.mass==null&&(f.mass=4*Math.PI*c*c*1.2),f.home={c:f.c.slice(),rot:f.rot.slice()},t.props.push(f),f},t.movers=[],t.mover=o=>(t.movers.push(o),o),t.basis=o=>{let[a,l,c,h]=o.rot;return[[1-2*(l*l+c*c),2*(a*l+c*h),2*(a*c-l*h)],[2*(a*l-c*h),1-2*(a*a+c*c),2*(l*c+a*h)],[2*(a*c+l*h),2*(l*c-a*h),1-2*(a*a+l*l)],o.c]},t}function Op(i,t){let e=i.length,n=i[0].length,s=[],r=(h,f,u,p,m)=>.5*(2*f+(u-h)*m+(2*h-5*f+4*u-p)*m*m+(3*f-h-3*u+p)*m*m*m),o=h=>t?i[(h+e)%e]:i[_s(h,0,e-1)],a=0;for(let h=0;h<(t?e:e-1);h++)for(let f=0;f<16;f++){let u=[];for(let p=0;p<n;p++)u.push(r(o(h-1)[p],o(h)[p],o(h+1)[p],o(h+2)[p],f/16));s.push(u)}return s.push(o(t?0:e-1).slice()),s.forEach((h,f)=>{f&&(a+=Math.hypot(h[0]-s[f-1][0],h[1]-s[f-1][1])),h.s=a}),{S:s,L:a,at:h=>{h=_s(h,0,a);let f=0,u=s.length-1;for(;u-f>1;){let _=f+u>>1;s[_].s<=h?f=_:u=_}let p=(h-s[f].s)/(s[u].s-s[f].s||1),m=s[f].map((_,v)=>_+(s[u][v]-_)*p);return m.yaw=Math.atan2(s[u][0]-s[f][0],s[u][1]-s[f][1]),m},near:(h,f)=>{let u=1e9,p=0,m=null;for(let _=1;_<s.length;_++){let v=s[_-1],d=s[_],g=d[0]-v[0],T=d[1]-v[1],b=g*g+T*T||1,A=_s(((h-v[0])*g+(f-v[1])*T)/b,0,1),y=(h-v[0]-g*A)**2+(f-v[1]-T*A)**2;y<u&&(u=y,p=v.s+(d.s-v.s)*A,m=v.map((x,C)=>x+(d[C]-x)*A))}return{d:Math.sqrt(u),s:p,p:m}}}}var Ju=8,qo=26,En=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Ul(i,t,e){e=e||[];let n=new Map;i.forEach((u,p)=>{u.P=Op(u.pts),u.P.S.forEach(m=>{m[2]=u.h?u.h(m[0],m[1]):t(m[0],m[1])});for(let m=1;m<u.P.S.length;m++){let _=u.P.S[m-1],v=u.P.S[m],d=g=>Math.floor(g/Ju);for(let g=d(Math.min(_[0],v[0])-qo);g<=d(Math.max(_[0],v[0])+qo);g++)for(let T=d(Math.min(_[1],v[1])-qo);T<=d(Math.max(_[1],v[1])+qo);T++){let b=g*4096+T;n.has(b)||n.set(b,[]),n.get(b).push(p,m)}}});for(let u of e)u.h==null&&(u.h=t(u.x,u.z));let s=(u,p,m)=>u.r?Math.max(0,Math.hypot(p-u.x,m-u.z)-u.r):Math.hypot(Math.max(0,Math.abs(p-u.x)-u.hx),Math.max(0,Math.abs(m-u.z)-u.hz));function r(u,p){let m=n.get(Math.floor(u/Ju)*4096+Math.floor(p/Ju)),_=new Map;if(!m)return[];for(let v=0;v<m.length;v+=2){let d=i[m[v]].P.S,g=d[m[v+1]-1],T=d[m[v+1]],b=T[0]-g[0],A=T[1]-g[1],y=b*b+A*A||1,x=Math.max(0,Math.min(1,((u-g[0])*b+(p-g[1])*A)/y)),C=Math.hypot(u-g[0]-b*x,p-g[1]-A*x),D=_.get(m[v]);(!D||C<D.d)&&_.set(m[v],{r:i[m[v]],d:C,s:g.s+(T.s-g.s)*x,h:g[2]+(T[2]-g[2])*x})}return[..._.values()]}function o(u,p){let m={d:99,r:null};for(let _ of r(u,p))_.d-_.r.w<m.d&&(m={d:_.d-_.r.w,r:_.r,s:_.s,h:_.h});return m}function a(u,p,m,_,v){let d=0,g=0,T=99,b=(A,y)=>{let x=1/(A+.5)**3;d+=x,g+=x*y,T=Math.min(T,A)};for(let A of r(u,p))b(Math.max(0,A.d-A.r.w),A.h);for(let A of e){let y=s(A,u,p);y<qo&&b(y,A.h)}return d?g/d+(m-g/d)*En((T-_)/v):m}let l=(u,p)=>e.reduce((m,_)=>Math.min(m,s(_,u,p)),99),c=null;function h(){c=[],i.forEach((u,p)=>{if(u.rail)return;let m=Math.max(1,Math.round(u.P.L/7)),_=null;for(let v=0;v<=m;v++){let d=u.P.at(u.P.L*v/m),g={x:d[0],y:d[2],z:d[1],n:p,e:[]};_&&(g.e.push(_),_.e.push(g)),c.push(g),_=g}});for(let u=0;u<c.length;u++)for(let p=u+1;p<c.length;p++)c[u].n!==c[p].n&&Math.hypot(c[u].x-c[p].x,c[u].z-c[p].z)<5&&(c[u].e.push(c[p]),c[p].e.push(c[u]))}function f(u,p){c||h();let m=A=>c.reduce((y,x)=>Math.hypot(x.x-A[0],x.z-A[1])<Math.hypot(y.x-A[0],y.z-A[1])?x:y),_=m(u),v=m(p),d=new Map([[_,0]]),g=new Map,T=new Set([_]);for(;T.size;){let A=null;for(let y of T)(!A||d.get(y)<d.get(A))&&(A=y);if(T.delete(A),A===v)break;for(let y of A.e){let x=d.get(A)+Math.hypot(y.x-A.x,y.z-A.z);(!d.has(y)||x<d.get(y)-1e-6)&&(d.set(y,x),g.set(y,A),T.add(y))}}let b=[];for(let A=v;A;A=g.get(A))b.unshift([A.x,A.y,A.z]);return d.has(v)?b:null}return{roads:i,pads:e,around:r,near:o,ground:a,pad:l,way:f,by:u=>i.find(p=>p.id===u).P}}var Qo=(i,t,e)=>{let n=i.at(t);return{x:n[0]+Math.cos(n.yaw)*e,z:n[1]-Math.sin(n.yaw)*e,y:n[2],yaw:n.yaw}};function Vr(){let i=[],t=(n,s)=>{let r=[],o=Math.cos(n.yaw),a=Math.sin(n.yaw);for(let l of[-1,-.33,.33,1])for(let c of[-1,-.33,.33,1]){let h=l*(n.hx+s),f=c*(n.hz+s);r.push([n.x+h*o+f*a,n.z-h*a+f*o])}return r},e=(n,[s,r],o)=>{let a=s-n.x,l=r-n.z,c=Math.cos(n.yaw),h=Math.sin(n.yaw);return Math.abs(a*c-l*h)<n.hx+o&&Math.abs(a*h+l*c)<n.hz+o};return{L:i,pts:t,take:n=>(n.yaw=n.yaw||0,i.push(n),n),free:(n,s)=>{n.yaw=n.yaw||0;let r=Math.hypot(n.hx,n.hz),o=t(n,0);return!i.some(a=>Math.hypot(a.x-n.x,a.z-n.z)<r+Math.hypot(a.hx,a.hz)+s&&(o.some(l=>e(a,l,s))||t(a,0).some(l=>e(n,l,s))))},at:(n,s,r)=>i.some(o=>e(o,[n,s],r||0))}}function jo(i,t,e,n,s,r,o){let a=i.wire;i.wire=!0,o=o||{};let[l,c,h,f]=e,u=t.at,p=o.up==null?.03:o.up,m=(_,v)=>{let d=0;for(;d<_;){let g=o.max||3;for(;g>1;g--){if(d+g>_)continue;let x=v(d),C=v(d+g),D=!0;for(let U=1;U<g*2&&D;U++){let W=U/(g*2),P=x[0]+(C[0]-x[0])*W,I=x[1]+(C[1]-x[1])*W;(Math.abs(u(P,I)-(u(...x)+(u(...C)-u(...x))*W))>.05||!r(P,I,u(P,I)))&&(D=!1)}if(D)break}let T=v(d),b=v(d+g),A=[(T[0]+b[0])/2,(T[1]+b[1])/2],y=r(A[0],A[1],u(A[0],A[1]));y&&(g>1||r(...T,u(...T))&&r(...b,u(...b)))&&i.line([T[0],u(...T)+p,T[1]],[b[0],u(...b)+p,b[1]],y,o.g,o.w),d+=g}};if(!o.only||o.only==="x")for(let _=c;_<=f+.01;_+=n)m(Math.round((h-l)/s),v=>[l+v*s,_]);if(!o.only||o.only==="z")for(let _=l;_<=h+.01;_+=o.gapZ||n)m(Math.round((f-c)/s),v=>[_,c+v*s]);i.wire=a}function Xr(i,t,e,n){let s=i.fc,r=(o,a)=>[t.x0+o*t.step,t.h[a*t.nx+o],t.z0+a*t.step];for(let o=0;o<t.nz-1;o++)for(let a=0;a<t.nx-1;a++)e&&!e(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step)||(n&&(i.fc=n(t.x0+(a+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+a])),i.tri(r(a,o),r(a,o+1),r(a+1,o)).tri(r(a+1,o),r(a,o+1),r(a+1,o+1)));i.fc=s}function Ol(i,t,e,n,s){let r=t.P.L,o=Math.ceil(r/n),a=4,l=(h,f)=>{let u=Qo(t.P,r*h/o,t.w*(f/a*2-1));return[u.x,e(u.x,u.z)+s,u.z]},c=Array.from({length:a+1},(h,f)=>l(0,f));for(let h=1;h<=o;h++){let f=Array.from({length:a+1},(u,p)=>l(h,p));for(let u=0;u<a;u++)i.quad(c[u],f[u],f[u+1],c[u+1]);c=f}for(let h of t.P.close?[]:[0,r]){let f=t.P.at(h),u=Math.max(2,Math.ceil(t.w/n)),p=(m,_)=>{let v=t.w*m/u,d=_*Math.PI/8,g=f[0]+Math.cos(d)*v,T=f[1]+Math.sin(d)*v;return[g,e(g,T)+s,T]};for(let m=0;m<u;m++)for(let _=0;_<16;_++)i.quad(p(m,_),p(m,_+1),p(m+1,_+1),p(m+1,_))}}var Ys=(i,t)=>i.map(e=>Math.max(0,Math.min(1,e*(1+t))));function kp(i,t,e,n,s){let{nx:r,nz:o,h:a}=t,l=i.wire;i.wire=!0;for(let c=0;c<o-1;c++)for(let h=0;h<r-1;h++){let f=t.x0+h*t.step,u=t.z0+c*t.step,p=a[c*r+h],m=a[c*r+h+1],_=a[(c+1)*r+h],v=a[(c+1)*r+h+1],d=[[[f,p,u],[f,_,u+t.step],[f+t.step,m,u]],[[f+t.step,m,u],[f,_,u+t.step],[f+t.step,v,u+t.step]]];for(let g of d){let T=Math.min(g[0][1],g[1][1],g[2][1]),b=Math.max(g[0][1],g[1][1],g[2][1]);for(let A=Math.ceil(T/e);A*e<b;A++){let y=A*e+1e-4,x=[];for(let C=0;C<3;C++){let D=g[C],U=g[(C+1)%3];if(D[1]<y!=U[1]<y){let W=(y-D[1])/(U[1]-D[1]);x.push([D[0]+(U[0]-D[0])*W,y+.05,D[2]+(U[2]-D[2])*W])}}if(x.length===2){let C=n(x[0][0],x[0][2],y,A);C&&i.line(x[0],x[1],C,0,A%5===0?s||1.3:.8)}}}}i.wire=l}var S_={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},Hp=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,Array.isArray(e)?e.map(Oe):Oe(e)])),T_={night:Hp({walls:["#66739f","#7b7396","#5f7c94","#857a92","#6d6f8c"],blocks:["#6c7aa2","#7f7d9a","#5b7190"],roofs:["#2f3a66","#51395c","#2b4d62","#3d3553"],awns:["#b0603f","#3f7a86","#a8843f"],road:"#54565f",path:"#706e78",line:"#cdd4ea",grass:"#35605a",yard:"#5a6077",bed:"#4a4660",sand:"#7a7282",sea:"#1d4276",tree:"#2f6f63",trunk:"#54465a",glass:"#26305a",light:"#ffd08a",sign:"#ffb765",door:"#4a3a58",metal:"#8794bd",wood:"#7a6474",stone:"#6d7395",train:"#8fa0c8",trainTop:"#56618c",hull:"#5d6d98",tire:"#141a36",white:"#eef2ff",torii:"#d0583a",space:"#0d1430"}),dawn:Hp({walls:["#f3e4cf","#e2cdbd","#d5dbdc","#efd5ae","#e6dccd"],blocks:["#e4ddd2","#cfd3d9","#ddc7b4"],roofs:["#a9543f","#5c6a88","#7a584b","#4b7674"],awns:["#d9573a","#3f8a8c","#e0a43a"],road:"#8a8796",path:"#c9b89f",line:"#fffaf0",grass:"#97bd80",yard:"#d5c29f",bed:"#a4947f",sand:"#ecd09a",sea:"#5ba3cb",tree:"#5b9a62",trunk:"#8a6a54",glass:"#7e98ad",light:"#fff0c4",sign:"#f2a23c",door:"#7a4f3c",metal:"#868ca2",wood:"#ae8258",stone:"#bdb3ab",train:"#eef0ee",trainTop:"#a9b0b8",hull:"#f2efe6",tire:"#3a3a48",white:"#ffffff",torii:"#d8432a",space:"#4a4458"})},ws=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],Gp=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),E_=i=>{if(i<=ws[0][0])return ws[0][1];for(let t=1;t<ws.length;t++)if(i<ws[t][0]){let[e,n]=ws[t-1],[s,r]=ws[t];return n+(r-n)*(i-e)/(s-e)}return ws[ws.length-1][1]},Vp=(i,t)=>{let e=0;for(let n=-2;n<=2;n++)e+=E_(t+n*7)/5;return e+Gp(i,t,-150,18,15,44)+Gp(i,t,246,268,6,24)},Gn=[-176,-76,276],Jo=i=>240+52*Math.exp(-(((i-246)/32)**2)),mn=222,je=2.2,R_=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function Ku(i){let t=Object.fromEntries(Object.entries(S_[i?"dawn":"night"]).map(([M,S])=>[M,typeof S=="string"?Oe(S):S])),e=Nr(11),n=new Fe,s=new Fe,r=!!i,o=t.S=T_[i?"dawn":"night"],a=[];t.light=r?{sun:[-.45,.5,.62],c:[.56,.47,.36],sky:[.66,.68,.76],gnd:[.5,.47,.46]}:{sun:[-.5,.72,.42],c:[.4,.43,.54],sky:[.5,.53,.68],gnd:[.3,.31,.44]};for(let M of[n,s])M.sur=new Map([[t.ink,o.metal],[t.dim,o.wood],[t.road,o.stone],[t.leaf,o.tree],[t.sea,o.hull],[t.sand,o.sand]]),M.trunk=o.trunk;let l=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],c=Ul([...R_.map(([M,S,E])=>({id:M,w:S,pts:E})),{id:"rail",rail:1,w:2.4,pts:[[-184,mn],[50,mn],[284,mn]],h:()=>je}],Vp,l),h=c.by("main"),f=M=>l.find(S=>S.id===M),u=(M,S)=>Math.sin(M*.07+1.3)*Math.cos(S*.055)*1.1+Math.sin(M*.023-S*.031)*1.6,p=(M,S)=>15*En((Math.max(-150-M,M-252,-48-S)-4)/44),m=Hr(-200,-100,300,305,2.5,(M,S)=>{let E=Jo(M),R=En((S-E+12)/18),F=c.ground(M,S,Vp(M,S)+u(M,S)*(1-R)+p(M,S),2.6,15);return F+(-1.4-F)*(S>E-12?R:0)}),_=m.at,v=Gr({g:9.8,drag:.02,at:_}),d=Vr(),g=(M,S,E,R)=>v.solid(Object.assign({yaw:0,y0:S,y1:E},M,R?{thin:1}:{})),T=(M,S)=>S>196?3:M>70?2:1,b=(M,S,E)=>[M,S??_(M,E),E],A=(M,S,E,R)=>ee(M,_(M,S)+(R||0),S,E),y=(M,S,E)=>{let R=Qo(M,S,E);return R.y=_(R.x,R.z),R};Xr(n,m,(M,S)=>_(M,S)>-1.3||S<Jo(M)+14,(M,S,E)=>{let R=c.near(M,S);return R.d<.6&&R.r.rail?o.bed:R.d<-1.6?o.road:E<1.5?o.sand:c.pad(M,S)<1?o.yard:Ys(o.grass,.06*Math.sin(M*.11)*Math.cos(S*.13)+.05*Math.sin(E*1.3))}),jo(n,m,[-200,-100,300,300],10,5,(M,S,E)=>E<-.6||c.near(M,S).d<1.6||c.pad(M,S)<.5?null:t.dim,{max:2});for(let M=0;M<40;M++)for(let S=0;S<14;S++){let E=-260+M*16,R=236+S*16;R<Jo(E)-26||(ye(n,[[E,0,R],[E,0,R+16],[E+16,0,R+16],[E+16,0,R]],o.sea,7),!(R<Jo(E)-4)&&(n.wire=!0,n.line([E,0,R],[E+16,0,R],t.sea,7,.8),S<13&&n.line([E,0,R],[E,0,R+16],t.sea,7,.6),n.wire=!1))}let x=(M,S,E)=>c.around(M,S).every(R=>R.r===E||R.d>R.r.w-.1);n.fc=o.road;for(let M of c.roads)M.rail||Ol(n,M,_,2,.03);n.fc=null;for(let M of c.roads){if(M.rail)continue;let S=M.P.L,E=3;for(let R of[1,-1])for(let F=0;F<S-.1;F+=E){let G=y(M.P,F,M.w*R),J=y(M.P,Math.min(S,F+E),M.w*R);if(x((G.x+J.x)/2,(G.z+J.z)/2,M)){Re(n,()=>n.line([G.x,G.y+.05,G.z],[J.x,J.y+.05,J.z],t.road,0,1.2));for(let[Z,q]of[[0,.5],[.5,1]]){let tt=j=>{let $=y(M.P,Math.min(S,F+E*j),(M.w-.22)*R);return[$.x,$.y+.07,$.z]};pn(n,tt(Z),tt(q),.13,o.line)}}}if(M.w>=2.6)for(let R=1;R<S-2;R+=5){let F=y(M.P,R,0),G=y(M.P,R+2.4,0);x(F.x,F.z,M)&&x(G.x,G.z,M)&&(Re(n,()=>n.line([F.x,F.y+.05,F.z],[G.x,G.y+.05,G.z],t.road,0,1)),pn(n,[F.x,F.y+.07,F.z],[G.x,G.y+.07,G.z],.14,o.line))}}let C=(M,S)=>{for(let E=0;E<6;E++){let R=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([F,G])=>{let J=y(c.by(M),S+F,-2.7+E*.98+G);return[J.x,J.y+.08,J.z]});ye(n,R,o.line),n.poly(R,t.road,!0,0,.9)}};for(let[M,S]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])C(M,S);for(let M of[mn-.55,mn+.55])for(let S=-184;S<284;S+=9)n.line([S,je+.12,M],[S+9,je+.12,M],t.ink,0,1.3),Ee(n,[S,je+.08,M],[S+9,je+.08,M],.06,o.metal);for(let M=-183;M<284;M+=1.5)Re(s,()=>s.line([M,je+.05,mn-1],[M,je+.05,mn+1],t.dim,0,1.1)),pn(s,[M,je+.06,mn-1],[M,je+.06,mn+1],.24,o.wood);for(let[M,S]of[[-184,1],[284,-1]]){let E=ee(M,je,mn,0);_e(n,E,-S*5,0,0,9,7.4,9,t.ink);let R=[];for(let F=0;F<=12;F++){let G=Math.PI*F/12;R.push(E(-S*.45,2.6+Math.sin(G)*2.6,-Math.cos(G)*2.6))}ye(n,[E(-S*.45,0,-2.6),...R,E(-S*.45,0,2.6)],o.space),n.poly([E(-S*.45,0,-2.6),...R,E(-S*.45,0,2.6)],t.lamp,!1,0,1.4),g({x:M-S*5,z:mn,hx:4.5,hz:4.5},0,je+7.4)}let D=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[M,S]of D)for(let E of[1,-1]){let R=M+E*(S+.7),F=mn-E*3.6,G=ee(R,_(R,F),F,0);fe(n,G,0,0,0,.09,.09,3.2,5,t.ink);for(let J of[1,-1]){let Z=G(-.55,2.6-J*.35,-E*.14),q=G(.55,2.6+J*.35,-E*.14);n.line(Z,q,t.lamp,0,1.8),Ee(n,Z,q,.07,t.lamp)}g({x:R,z:F,r:.14},_(R,F)-1,_(R,F)+3.2,1)}let U=52,W=M=>{let S=Math.floor(M/U),E=M-S*U,R=S%2?-1:1,F=$=>1-(1-$)**2,G=146,J=R>0?-206:306,Z=R>0?306:-206,q=Math.abs(G-J)/13.5,tt=Math.abs(Z-G)/13.5,j;if(E<q)j=J+(G-J)*(E/q<.8?E/q*.8/.72:.8/.9+(1-.8/.9)*F((E/q-.8)/.2));else if(E<q+8)j=G;else if(E<q+8+tt){let $=(E-q-8)/tt;j=G+(Z-G)*($<.2?$*$/.36:(.04+.4*($-.2))/.36)}else return null;return{x:j,dir:R}};v.mover&&v.mover(M=>{let S=W(M);return S&&{x:S.x,y:je,z:mn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let M=f("station").h,S=ee(146,M,214.6,Math.PI),E={x:146,z:226.6,hx:26,hz:1.7};Xi(n,s,S,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),g({x:146,z:214.6,hx:7.5,hz:2.5},M-1,M+3.2),d.take({x:146,z:213.5,hx:9,hz:4.5}),Hi(n,(F,G)=>S(F,4.1+G,2.68),.55,16,o.light,0,1),Vi(n,(F,G)=>S(F,4.1+G,2.7),.55,16,t.lamp,0,1.5),Ee(n,S(0,4.1,2.72),S(0,4.5,2.72),.025,o.space),Ee(n,S(0,4.1,2.72),S(.28,4.1,2.72),.03,o.space),n.line(S(0,4.1,2.7),S(0,4.5,2.7),t.lamp).line(S(0,4.1,2.7),S(.28,4.1,2.7),t.lamp);let R=ee(E.x,je-1,E.z,0);_e(n,R,0,0,0,52,1.35,3.4,t.road),Re(n,()=>n.line(R(-26,1.37,-1.2),R(26,1.37,-1.2),t.lamp,0,1.4)),pn(n,R(-26,1.38,-1.2),R(26,1.38,-1.2),.3,t.lamp),pn(n,R(-26,1.38,-1.66),R(26,1.38,-1.66),.08,o.line),g(E,je-1.5,je+.35);for(let F of[-20,-7,7,20])fe(n,R,F,1.35,1.1,.1,.1,3,5,t.ink),g({x:146+F,z:E.z+1.1,r:.14},je,je+3.4,1);_e(n,R,0,4.35,.3,44,.2,3.4,t.ink);for(let F of[-13,0,13])Cu(n,Gi(R,F,1.35,1,Math.PI),t.ink),g({x:146+F,z:E.z+1,hx:.85,hz:.3},je+.3,je+.8)}{let M=f("school"),S=M.h,E=ee(M.x-8,S,M.z,Math.PI/2);Xi(n,s,E,{w:42,d:8,fl:3,kind:3,g:1},t,e),g({x:M.x-8,z:M.z,hx:21,hz:4,yaw:Math.PI/2},S-1,S+9.2),_e(n,E,0,9.2,0,5,3.4,5,t.ink),Hi(n,(R,F)=>E(R,11+F,2.54),1.1,20,o.light,0,1),Vi(n,(R,F)=>E(R,11+F,2.55),1.1,20,t.lamp,0,1.5),Ee(n,E(0,11,2.58),E(0,11.8,2.58),.05,o.space),Ee(n,E(0,11,2.58),E(-.5,10.8,2.58),.06,o.space),n.line(E(0,11,2.55),E(0,11.8,2.55),t.lamp,0,1.5).line(E(0,11,2.55),E(-.5,10.8,2.55),t.lamp,0,1.5);for(let R of[0,1]){let F=[];for(let G=0;G<40;G++){let J=G/40*6.2832,Z=Math.cos(J),q=Math.sin(J);F.push([M.x+6.5+Z*(5+R),S+.06,M.z+q*(5+R)+Math.sign(q)*12])}Re(n,()=>n.poly(F,t.road,!0)),F.forEach((G,J)=>pn(n,G,F[(J+1)%40],.12,o.line))}for(let R of[1,-1]){let F=ee(M.x+6.5,S,M.z+R*10,0);for(let G of[-1.6,1.6])Ee(n,F(G,0,0),F(G,2,0),.05,o.white,0,5),n.line(F(G,0,0),F(G,2,0),t.ink,0,1.4).line(F(G,2,0),F(G,0,R),t.dim),g({x:M.x+6.5+G,z:M.z+R*10,r:.08},S,S+2,1);Ee(n,F(-1.6,2,0),F(1.6,2,0),.05,o.white,0,5),n.line(F(-1.6,2,0),F(1.6,2,0),t.ink,0,1.4)}d.take({x:M.x,z:M.z,hx:16,hz:28})}{let M=f("park"),S=ee(M.x,M.h,M.z,.5),E=(R,F,G,J,Z,q)=>{let tt=S(R,0,F);g({x:tt[0],z:tt[2],hx:G,hz:J,yaw:.5+(q||0)},M.h-.5,M.h+Z)};C0(n,Gi(S,-4.5,0,-2,.2),3,.8,t.warm),E(-4.5,-2,1.2,1.2,2.4,.2),P0(n,Gi(S,3.5,0,-5,0),t.ink,t.dim);for(let R of[1.3,5.7])for(let F of[-6,-4]){let G=S(R,0,F);g({x:G[0],z:G[2],r:.08},M.h,M.h+2,1)}I0(n,Gi(S,4,0,2,0),t.lamp),E(4,1.7,.4,.4,2.1);{let R=S(4,0,3.5);v.solid({x:R[0],z:R[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:M.h-.5,y1:M.h+.3,slope:1.7})}Hi(n,(R,F)=>S(-3+R,.09,4.5+F),2,18,o.sand),li(n,(R,F,G)=>S(-3+R,.08+G,4.5+F),1.95,2.15,.16,18,o.stone),Vi(n,(R,F)=>S(-3+R,.12,4.5+F),2,18,t.dim);for(let[R,F,G]of[[-8,3,1.9],[0,8,3.1]])Cu(n,Gi(S,R,0,F,G),t.ink),E(R,F,.85,.3,.46,G);d.take({x:M.x,z:M.z,hx:9.5,hz:9.5})}let P=f("shrine"),I=(()=>{let M=[-119,56],S=[P.x+6,P.z+9],E=[];for(let R=0;R<=10;R++){let F=R/10;E.push([M[0]+(S[0]-M[0])*F,M[1]+(S[1]-M[1])*F])}return E})();{let[M,S]=[I[0],I[10]],E=Math.atan2(S[0]-M[0],S[1]-M[1]),R=Math.hypot(S[0]-M[0],S[1]-M[1]),F=Math.cos(E),G=Math.sin(E),J=(q,tt)=>{let j=M[0]+G*q+F*tt,$=M[1]+F*q-G*tt;return[j,_(j,$)+.06,$]};for(let q=3;q<R;q+=1.1){let tt=Math.min(R,q+1.1),j=(st,at)=>[st[0],st[1]+at,st[2]];for(let[st,at]of[[-1.6,0],[0,1.6]])ye(n,[J(q,st),J(q,at),J(tt,at),J(tt,st)],o.path),ye(n,[j(J(q,st),.03),j(J(q,at),.03),j(J(q+.3,at),.03),j(J(q+.3,st),.03)],o.stone);let $=Math.round(q/1.1)%2?s:n;Re($,()=>$.line(J(q,-1.6),J(q,1.6),t.road,0,.9))}for(let q of[-1.6,1.6])for(let tt=3;tt<R;tt+=2.5){let j=J(tt,q),$=J(Math.min(R,tt+2.5),q);Re(n,()=>n.line(j,$,t.road)),Ee(n,j,$,.12,o.stone)}for(let q=0;q<5;q++){let tt=J(5+q*(R-7)/4,0),j=ee(tt[0],tt[1]-.2,tt[2],E);rn(n,o.torii,()=>ol(n,j,1.25,t.warm,1));for(let $ of[-2.12,2.12]){let st=j($,0,0);g({x:st[0],z:st[2],r:.22},st[1]-1,st[1]+4,1)}}d.take({x:(M[0]+S[0])/2,z:(M[1]+S[1])/2,hx:3.4,hz:R/2,yaw:E});let Z=ee(P.x-2,P.h,P.z-4,E+Math.PI);_e(n,Z,0,0,0,7,.35,5.4,t.ink),g({x:P.x-2,z:P.z-4,hx:3.5,hz:2.7,yaw:E+Math.PI},P.h-1,P.h+.35),Xi(n,s,Gi(Z,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let q=Z(0,0,-.6);g({x:q[0],z:q[2],hx:2.5,hz:1.5,yaw:E+Math.PI},P.h,P.h+3.5)}d.take({x:P.x,z:P.z,hx:9,hz:9})}{let M=f("cape"),S=249,E=270,R=_(S,E),F=ee(S,R-.3,E,0);for(let G=0;G<5;G++)fe(n,F,0,G*2.6,0,2.4-.18*G,2.22-.18*G,2.6,12,0,{fc:G%2?o.torii:o.white});fe(n,F,0,0,0,2.4,1.5,13,12,t.ink,{open:1});for(let G=1;G<5;G++)Vi(n,(J,Z)=>F(J,G*2.6,Z),2.4-.9*G/5,12,t.dim);fe(n,F,0,13,0,2.2,2.2,.3,12,t.ink),rn(n,o.light,()=>fe(n,F,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),1),fe(n,F,0,15.5,0,1.5,.05,1.3,8,t.ink),g({x:S,z:E,r:2.4},R-2,R+17),d.take({x:S,z:E,hx:5,hz:5})}let k=f("fair"),w={x:k.x,y:k.h+17,z:k.z,r:14.5};{let M=ee(k.x,k.h,k.z,0);for(let S of[-2.4,2.4])for(let E of[1,-1])Ee(n,M(E*6,0,S),M(0,17,S),.28,o.metal,0,6,.18),n.line(M(E*6,0,S),M(0,17,S),t.ink,0,1.6),g({x:k.x+E*6,z:k.z+S,r:.3},k.h-1,k.h+3,1);Ee(n,M(0,17,-2.6),M(0,17,2.6),.5,t.lamp,0,8),n.line(M(0,17,-2.4),M(0,17,2.4),t.lamp,0,2),_e(n,M,0,0,0,5,.35,4,t.road),g({x:k.x,z:k.z,hx:2.5,hz:2},k.h-1,k.h+.35),d.take({x:k.x,z:k.z,hx:15,hz:12})}{let M={x:-92,z:239.5,hx:42,hz:10.5},S=ee(M.x,0,243,0);_e(n,S,0,-2.5,-3.5,84,4.2,21,t.road),g(M,-3,1.7);for(let R=-36;R<=36;R+=12)fe(n,S,R,1.7,6.2,.22,.3,.5,6,t.ink),g({x:M.x+R,z:249.2,r:.3},1.6,2.2,1);for(let[R,F]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])cl(n,ee(M.x+R,0,254.4+F,Math.PI/2),F,t,7);let E=ee(-134,0,262,0);_e(n,E,0,-2.5,0,4.4,4.2,38,t.ink),g({x:-134,z:262,hx:2.2,hz:19},-3,1.7),fe(n,E,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),g({x:-134,z:278.5,r:.7},1,5.1),d.take({x:-92,z:240,hx:46,hz:12})}let L=312;{let S=L-229,E=ee(60,0,229+S/2,0);_e(n,E,0,1.1,0,6.4,.3,S,t.road),g({x:60,z:229+S/2,hx:3.2,hz:S/2},.9,1.4);for(let F=231;F<L;F+=2)Re(s,()=>s.line([56.8,1.42,F],[63.2,1.42,F],t.dim)),pn(s,[56.8,1.415,F],[63.2,1.415,F],.07,o.wood);for(let F=237;F<L;F+=8)for(let G of[57.2,62.8])fe(n,ee(G,-3,F,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let R=(F,G,J)=>{n.line([F,2.3,G],[F,2.3,J],t.ink).line([F,1.85,G],[F,1.85,J],t.dim);for(let Z=G;Z<=J;Z+=4)n.line([F,1.4,Z],[F,2.3,Z],t.ink);g({x:F,z:(G+J)/2,hx:.06,hz:(J-G)/2},1.3,2.3,1)};R(56.9,256,L),R(63.1,256,276),R(63.1,282,L),n.line([56.9,2.3,L],[63.1,2.3,L],t.ink).line([56.9,1.85,L],[63.1,1.85,L],t.dim),g({x:60,z:L,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([F,G],J)=>{let Z=1.15+J%2*.25,q=J===3?2.1:1.15;fe(n,ee(F,-1.6,G,0),0,0,0,q*1.05,q,1.6+Z,8,t.ink),g({x:F,z:G,r:q},-2,Z)})}let N=[];{let M=P.h,S=P.x+2,E=P.z+3;N.push({x:S,y:M,z:E,from:[...c.way([0,42],I[0]),...I.map(([R,F])=>[R,_(R,F),F])]})}{let M=c.by("mise"),S=M.near(166,161).s,E=y(M,S,15),R=E.yaw-Math.PI/2,F=E.y,G=ee(E.x,F,E.z,R);for(let tt of[-3.4,3.4]){_e(n,G,tt,-1.5,1.5,.4,4.2,10,t.ink);let j=G(tt,0,1.5);g({x:j[0],z:j[2],hx:.2,hz:5,yaw:R},F-1.5,F+2.7)}{_e(n,G,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let tt=G(0,0,-3.6);g({x:tt[0],z:tt[2],hx:3.6,hz:.2,yaw:R},F-1.5,F+2.7)}let J=G(0,0,-1.2),Z=G(0,0,11),q=G(0,0,14.5);N.push({x:J[0],y:_(J[0],J[2]),z:J[2],from:[...c.way([100,172],[q[0],q[2]]),[q[0],_(q[0],q[2]),q[2]],[Z[0],_(Z[0],Z[2]),Z[2]],G(0,0,5)]});for(let tt=0;tt<3;tt++)for(let j=0;j<6;j++){let $=G(-2.65+j*1.06+tt%2*.1,0,4.4);v.box($[0],_($[0],$[2])+tt*.92,$[2],.46,.45,.46,R,{col:t.warm})}d.take({x:E.x,z:E.z,hx:5,hz:8,yaw:R})}N.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});{let M=(E,R,F)=>{let G=h.near(R,F).p;return{name:E,x:R,y:_(R,F),z:F,from:[...c.way([G[0],G[1]],[R,F]),[R,_(R,F),F]]}},S=Object.assign(N[0],{name:"\u795E\u793E"});N.splice(0,3,M("\u99C5",152,206),S,M("\u5B66\u6821",-37,137))}let V=(M,S,E,R)=>{let F=R===3?12+e()*4:R===2?11:7+e()*2.4,G=R===3?10:R===2?8:6.6+e()*1.6,J=S+F/2,Z=y(M.P,J,E*(M.w+1.9+G/2+e()*(R===1?.2:1.6))),q=Z.yaw-E*Math.PI/2,tt={x:Z.x,z:Z.z,hx:F/2,hz:G/2,yaw:q};if(J+F/2>M.P.L+2||Z.z>Jo(Z.x)-26||Z.z>214&&Z.z<230)return 0;let j=d.pts(tt,.4);if(j.some(([ft,vt])=>c.near(ft,vt).d<1.3)||c.pad(Z.x,Z.z)<1||!d.free(tt,1))return 0;let $=j.map(([ft,vt])=>_(ft,vt)),st=Math.min(...$)-.3,at=Math.max(...$)-st;if(at>4)return 0;let ot=R===3?4+(e()*4|0):R===2?3+(e()*2|0):e()<.15?1:2,mt=Xi(n,s,ee(Z.x,st,Z.z,q),{w:F,d:G,fl:ot,kind:R,lift:at,g:T(Z.x,Z.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:T(Z.x,Z.z)},t,e);return g({x:Z.x,z:Z.z,hx:F/2,hz:G/2,yaw:q},st-1,st+mt+(R<2?.8:.6)),R===1&&g({x:Z.x+Math.sin(q)*(G/2+.65),z:Z.z+Math.cos(q)*(G/2+.65),hx:F/2,hz:.65,yaw:q,slope:-.5},st+at+2.05,st+at+2.65),d.take(tt),F};for(let M of c.roads){if(M.rail)continue;let S=M.id==="mise"?.85:M.id==="ekimae"||M.id==="main"?.3:.08,E=M.id==="eki"||M.id==="ekimae"?.4:0;for(let R of[1,-1]){let F=5;for(;F<M.P.L-6;){let G=e(),J=G<S?1:G<S+E?3:G<S+E+.12?2:0,Z=V(M,F,R,J);F+=Z?Z+1.4+e()*3.2:2.5}}}let X=(M,S,E)=>!d.at(M,S,E)&&c.near(M,S).d>.35&&c.pad(M,S)>0;for(let M of c.roads)if(!M.rail)for(let S=9;S<M.P.L-4;S+=25){let E=M.id==="main"||Math.round(S/25)%2?1:-1,R=y(M.P,S,E*(M.w+.8));if(!X(R.x,R.z,.3)||R.y<1)continue;let F=ee(R.x,R.y,R.z,E>0?R.yaw:R.yaw+Math.PI);a.push(al(n,s,F,t,e()<.35?0:T(R.x,R.z),G=>[G[0],_(G[0],G[2])+.06,G[2]])),g({x:R.x,z:R.z,r:.1},R.y-1,R.y+5,1)}for(let M of["main","eki","umi","ue","kita"]){let S=c.roads.find(R=>R.id===M),E=null;for(let R=14;R<S.P.L-6;R+=28){let F=y(S.P,R,-(S.w+1));if(!X(F.x,F.z,.3)||F.y<1.2){E=null;continue}let G=ee(F.x,F.y,F.z,F.yaw);fe(n,G,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),n.line(G(-.9,7.4,0),G(.9,7.4,0),t.ink).line(G(-.7,6.8,0),G(.7,6.8,0),t.ink),g({x:F.x,z:F.z,r:.16},F.y-1,F.y+8,1);let J=[-.8,0,.8].map(Z=>G(Z,7.45,0));E&&J.forEach((Z,q)=>Hs(n,E[q],Z,.8,6,t.dim,0,.8)),E=J}}let B=0;for(let M=0;M<260&&B<16;M++){let S=c.roads[e()*(c.roads.length-1)|0],E=e()<.5?1:-1,R=y(S.P,e()*S.P.L,E*(S.w+1.25)),F={x:R.x,z:R.z,hx:.95,hz:2.2,yaw:R.yaw};S.rail||R.z>214||d.pts(F,.2).some(([G,J])=>c.near(G,J).d<.15)||!d.free(F,.5)||Math.abs(_(R.x+Math.sin(R.yaw)*2,R.z+Math.cos(R.yaw)*2)-_(R.x-Math.sin(R.yaw)*2,R.z-Math.cos(R.yaw)*2))>.5||(T0(n,s,ee(R.x,R.y,R.z,R.yaw),[t.ink,t.warm,t.sea][B%3],t),g(F,R.y-.5,R.y+1.45),d.take(F),B++)}let H=0;for(let M=0;M<200&&H<9;M++){let S=c.roads[e()*(c.roads.length-1)|0],E=e()<.5?1:-1,R=y(S.P,e()*S.P.L,E*(S.w+.9)),F={x:R.x,z:R.z,hx:.5,hz:.35,yaw:R.yaw-E*Math.PI/2};S.rail||R.z>214||d.pts(F,.1).some(([G,J])=>c.near(G,J).d<.3)||!d.free(F,.4)||(E0(n,s,ee(R.x,R.y,R.z,F.yaw),t),g(F,R.y-.5,R.y+1.85),d.take(F),H++)}{let M=null;for(let[S,E]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let R=_(S,E),F=R0(n,ee(S,R-.3,E,Math.atan2(1,.2)),27,t.ink);g({x:S,z:E,r:2.6},R-2,R+24),d.take({x:S,z:E,hx:3.5,hz:3.5}),M&&F.forEach((G,J)=>Hs(n,M[J],G,5,10,t.dim,5,.8)),M=F}}for(let M=0,S=0;M<1500&&S<330;M++){let E=-190+e()*480,R=-92+e()*320,F=c.near(E,R).d,G=_(E,R),J=Math.max(-154-E,E-256,-40-R)>0;if(F<3||G<1.6||d.at(E,R,1.6)||c.pad(E,R)<1.5||R>212&&R<232||!J&&e()<.35)continue;let Z=4+e()*3.4;S0(n,ee(E,G-.15,R,e()*6),Z,t.leaf),g({x:E,z:R,r:.24},G-1,G+Z*.9,1),d.take({x:E,z:R,hx:.5,hz:.5}),S++}{let M=(S,E)=>{let R=Math.hypot(E[0]-S[0],E[1]-S[1]),F=Math.round(R/6),G=Math.atan2(E[0]-S[0],E[1]-S[1]),J=null;for(let Z=0;Z<=F;Z++){let q=S[0]+(E[0]-S[0])*Z/F,tt=S[1]+(E[1]-S[1])*Z/F,j=_(q,tt);if(j<.6||Math.abs(tt-mn)<5){J=null;continue}if(n.line([q,j,tt],[q,j+1.15,tt],t.ink,0,1.3),Ee(n,[q,j-.2,tt],[q,j+1.15,tt],.09,o.wood),J){for(let $ of[.5,1])n.line([J[0],J[1]+$,J[2]],[q,j+$,tt],t.ink),Ee(n,[J[0],J[1]+$,J[2]],[q,j+$,tt],.055,o.wood);g({x:(J[0]+q)/2,z:(J[2]+tt)/2,hx:.08,hz:R/F/2+.05,yaw:G},Math.min(J[1],j)-1,Math.max(J[1],j)+1.15,1)}J=[q,j,tt]}};M([Gn[0],236],[Gn[0],Gn[1]]),M([Gn[0],Gn[1]],[Gn[2],Gn[1]]),M([Gn[2],Gn[1]],[Gn[2],286])}for(let[M,S]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let E=y(h,M,S);v.box(E.x,E.y,E.z,.2,.36,.2,E.yaw,{cone:1,col:t.warm,kick:.9})}for(let[M,S,E]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])v.ball(M,_(M,S),S,E,{col:t.lamp,bounce:.62,kick:1.1});for(let[M,S,E]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let R=0;R<E;R++){let F=M+R%3*1,G=S+R%3*.1,J=v.floor(F,G,9e3,0);v.box(F,J+(R/3|0)*.72,G,.38,.35,.38,.1*(R%3),{col:o.wood})}if(r){let M=(S,E)=>[60+S,40+E,520];Hi(n,M,32,40,o.sign,5,1),n.ring(M,32,48,t.warm,5,2.4),n.ring(M,26,48,t.lamp,5,1.4);for(let S=0;S<24;S++){let E=S/24*6.283,R=S%2?43:51;ye(n,[M(Math.cos(E-.03)*37,Math.sin(E-.03)*37),M(Math.cos(E)*R,Math.sin(E)*R),M(Math.cos(E+.03)*37,Math.sin(E+.03)*37)],o.sign,5,1),n.line(M(Math.cos(E)*37,Math.sin(E)*37),M(Math.cos(E)*R,Math.sin(E)*R),t.lamp,5,1.6)}}else{for(let E=0;E<300;E++){let R=e()*6.283,F=.1+e()*1.3,G=420,J=Math.sin(R)*Math.cos(F)*G+50,Z=Math.sin(F)*G,q=Math.cos(R)*Math.cos(F)*G+100,tt=.5+e()*1.1;ye(n,[[J-tt,Z,q],[J,Z-tt,q],[J+tt,Z,q],[J,Z+tt,q]],o.white,5,1),n.line([J-tt,Z,q],[J+tt,Z,q],t.road,5,1).line([J,Z-tt,q],[J,Z+tt,q],t.road,5,1)}let M=(E,R)=>[-90+E,150+R,480],S=[];for(let E=0;E<=20;E++){let R=-1.57+E/20*Math.PI;S.push(M(Math.cos(R)*20,Math.sin(R)*20))}for(let E=20;E>=0;E--){let R=-1.57+E/20*Math.PI;S.push(M(Math.cos(R)*11,Math.sin(R)*20))}for(let E=0;E<20;E++)ye(n,[S[E],S[E+1],S[40-E],S[41-E]],t.lamp,5,1);n.poly(S,t.lamp,!0,5,1.6)}let O=y(h,h.near(100,172).s,0),z=i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:_(0,3),z:3,yaw:0};return{mode:"run",P:v,pal:t,W:h,frame:n,fine:s,land:m,net:c,lights:i?[]:N,lamps:r?[]:a,props:v.props,start:z,gate:i?{x:O.x,y:O.y,z:O.z,yaw:O.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:i?"home":"real",center:[46,6,104],span:165,bound:M=>{let S=Math.max(Gn[0]+.4,Math.min(Gn[2]-.4,M.x)),E=Math.max(Gn[1]+.4,Math.min(L-.4,M.z));S===M.x&&E===M.z||(M.x=S,M.z=E,M.y=Math.max(M.y,_(S,E)))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([M,S,E,R,F])=>({name:M,x:S,z:E,at:[R,F],r:M==="\u685F\u6A4B"?26:M==="\u6E2F"?32:20,h:M==="\u89B3\u89A7\u8ECA"?34:M==="\u706F\u53F0"?20:M==="\u9244\u5854"?28:12})),draw(M,S,E,R){let F=(at,ot,mt,ft)=>M.line(at,ot,mt,ft),G=W(S),J=1e9;if(G){for(let at of[-8.7,8.7]){let ot=G.x+at;if(ot>-190&&ot<290){let mt=ee(ot,je,mn,0);hl(R.fill,mt,t),R.dev&&ll(F,mt,t.ink,t.lamp)}}J=G.x}for(let[at,ot]of D){let mt=G?(J-at)*G.dir:99,ft=mt>-75&&mt<22,vt=ft?.02:1.25;for(let Dt of[1,-1]){let Ft=at+Dt*(ot+.7),et=mn-Dt*3.6,Ct=_(Ft,et)+.9,Pt=6,Gt=yt=>[Ft-Dt*Math.cos(vt)*(ot*2+.4)*yt/Pt,Ct+Math.sin(vt)*(ot*2+.4)*yt/Pt,et];for(let yt=0;yt<Pt;yt++)Ee(R.fill,Gt(yt),Gt(yt+1),.05,yt%2?o.space:t.lamp);if(R.dev&&F(Gt(0),Gt(Pt),t.warm,1.8),ft){for(let yt of[0,1])if(Math.floor(S*2.4)%2===yt){let me=(Jt,Ht)=>[Ft+(yt?.4:-.4)+Jt,Ct+1.1+Ht,et-Dt*.15];Hi(R.shine,me,.16,10,t.warm),R.dev&&R.ring(me,.16,8,t.warm,2.4)}}}}let{x:Z,y:q,z:tt,r:j}=w,$=S*.06,st=12;for(let at of[-1.4,1.4]){let ot=(mt,ft,vt)=>[Z+mt,q+ft,tt+at+(vt||0)];li(R.fill,ot,j-.18,j+.18,.24,36,t.lamp),li(R.fill,ot,j*.62-.08,j*.62+.08,.12,24,o.metal),R.dev&&(R.ring(ot,j,36,t.lamp,1.4),R.ring(ot,j*.62,24,t.ink,.9))}for(let at=0;at<st;at++){let ot=$+at/st*6.2832,mt=Math.cos(ot),ft=Math.sin(ot),vt=Pt=>[Z+mt*j,q+ft*j,tt+Pt];Ee(R.fill,vt(-1.4),vt(1.4),.09,t.lamp);for(let Pt of[-1.4,1.4])Ee(R.fill,[Z,q,tt+Pt],vt(Pt),.07,o.metal),R.dev&&F([Z,q,tt+Pt],vt(Pt),t.ink,.9);let Dt=Z+mt*j,Ft=q+ft*j-.4,et=[o.torii,t.lamp,o.awns[1]][at%3],Ct=[[-.8,0,-.8],[.8,0,-.8],[.8,0,.8],[-.8,0,.8],[-1,-1.7,-.8],[1,-1.7,-.8],[1,-1.7,.8],[-1,-1.7,.8]].map(([Pt,Gt,yt])=>[Dt+Pt,Ft+Gt,tt+yt]);rn(R.fill,et,()=>{for(let[Pt,Gt,yt,me]of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7]])R.fill.quad(Ct[Pt],Ct[Gt],Ct[yt],Ct[me])});for(let Pt of[-.83,.83])ye(R.shine,[[-.72,-.2],[.72,-.2],[.8,-.85],[-.8,-.85]].map(([Gt,yt])=>[Dt+Gt,Ft+yt,tt+Pt]),o.light);if(R.dev)for(let Pt of[-.8,.8])M.poly([[Dt-.8,Ft,tt+Pt],[Dt+.8,Ft,tt+Pt],[Dt+1,Ft-1.7,tt+Pt],[Dt-1,Ft-1.7,tt+Pt]],at%2?t.warm:t.road,1,1);if(R.dev)for(let[Pt,Gt]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])F([Dt+Pt,Ft+Gt,tt-.8],[Dt+Pt,Ft+Gt,tt+.8],at%2?t.warm:t.road,1)}if(!r&&R.dev){let at=S*.5,ot=249,mt=270,ft=_(249,270)+14.2;for(let vt of[0,Math.PI])for(let Dt of[-.05,0,.05])F([ot,ft,mt],[ot+Math.sin(at+vt+Dt)*90,ft+1+Dt*40,mt+Math.cos(at+vt+Dt)*90],R.mix(t.bg,t.lamp,.4),1)}},route:(M,S)=>{let E=[],R=Math.sign(S-M)||1;for(let F=M+4*R;(S-F)*R>0;F+=5*R){let G=h.at(F);E.push([G[0],G[2],G[1]])}return E}}}var At=Object.fromEntries(Object.entries({bg:"#eef9f1",top:"#8fd0f2",ink:"#2f7f63",dim:"#a3cfb3",road:"#c07f2c",lamp:"#f26a12",warm:"#d9482f",red:"#d9482f",green:"#1f8a4c",blue:"#2a6fd6",sea:"#5aaee0",rock:"#8a7f9c",cloud:"#a8cfe6",sand:"#e0b060",hero:"#23324a"}).map(([i,t])=>[i,Oe(t)]));Object.assign(At,{fog:.0034,day:1});var Ko=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),Zu=224,re=At.S=Object.fromEntries(Object.entries({walls:["#c8553d","#b84a36"],roofs:["#5d4a4a"],grass:"#7dbb68",red:"#d08f69",green:"#5fa25b",blue:"#8fb5dc",sand:"#e6cb86",road:"#dcc291",line:"#fff8e6",sea:"#4fb0df",rock:"#a59bb0",tower:"#f4eee0",gate:"#8a7fc4",blade:"#fdfaf0",trunk:"#8a6748",leafRed:"#d8573a",leafGreen:"#3f9457",leafBlue:"#4f8be0",deck:"#c79a62",bridge:"#ee6b2f",soil:"#9b7350",glass:"#6c8596",light:"#ffe9b0",door:"#6d4738",white:"#ffffff",wood:"#b98a55",metal:"#7d8a86",isle:"#8f7f76"}).map(([i,t])=>[i,Array.isArray(t)?t.map(Oe):Oe(t)]));At.light={sun:[.5,.72,.42],c:[.52,.47,.38],sky:[.62,.66,.74],gnd:[.5,.52,.48]};var Xp=(i,t)=>{let e=Math.max(0,Math.min(1,(i+300)/158)),n=-8+Math.sin(e*3)*6,s=Math.max(0,i+142);return Math.hypot(s,Math.abs(t-n))},Wp=(i,t)=>{let e=Math.hypot(i,t);return En(1-(e-182)/56)*(6.5+Ko(i,t,0,8,24,56)+Ko(i,t,-104,-72,17,46)+Ko(i,t,70,-122,11,48)+Ko(i,t,142,62,8,36)+Ko(i,t,-120,84,8,34)+Math.sin(i*.045)*Math.cos(t*.05+1)*2+Math.sin(i*.02+t*.027)*1.8)-2.6},De=9,C_=[["loop",2.7,[[0,186],[44,158],[98,124],[136,62],[130,-8],[100,-62],[56,-112],[0,-140],[-62,-126],[-104,-88],[-98,-34],[-118,34],[-94,92],[-40,100],[-14,66],[0,26]]],["hama",2.4,[[0,186],[-62,184],[-128,152],[-172,96],[-186,52],[-186,28]]],["kita",2.4,[[-186,-44],[-184,-72],[-160,-118],[-110,-164],[-40,-190],[40,-192],[110,-168],[158,-118]]],["higashi",2.4,[[158,-118],[186,-58],[194,8],[180,74],[136,132],[76,170],[0,186]]],["yama",2.2,[[0,26],[22,2],[6,-24],[-20,-52],[-8,-96],[0,-140]]],["tani",2.2,[[136,62],[92,44],[56,36],[22,2]]],["mori",2.2,[[56,-112],[84,-146],[110,-168]]],["nishi",2.2,[[-118,34],[-152,34],[-186,40]]],["oka",2.2,[[-104,-88],[-146,-84],[-184,-72]]],["mise",2.2,[[-94,92],[-112,124],[-128,152]]],["toge",2.2,[[-98,-34],[-56,-36],[-20,-52]]],["hana",2.2,[[130,-8],[160,2],[194,8]]]];function Yp(){let i=[{id:"top",x:-14,z:14,r:9},{id:"camp",x:-56,z:142,r:13},{id:"big",x:36,z:-158,r:11},{id:"farm",x:72,z:84,hx:15,hz:12},{id:"red",x:-78,z:-62,r:8},{id:"blue",x:166,z:38,r:8},{id:"hs",x:-186,z:31,r:3.5,h:De},{id:"hn",x:-186,z:-47,r:3.5,h:De}],t=(P,I)=>{let k=0;for(let[N,V]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])k+=Wp(P+N,I+V)/5;let w=Math.max(1.6,k),L=En(1-(Math.min(Math.hypot(P+186,I-34),Math.hypot(P+186,I+50))-4)/40);return w+(De-w)*L},e=Ul(C_.map(([P,I,k])=>({id:P,w:I,pts:k})),t,i),n=e.by("loop"),s=n.L,r=Nr(5),o=new Fe,a=new Fe,l=P=>i.find(I=>I.id===P),c=Vr(),h=Hr(-268,-268,268,268,4,(P,I)=>{let k=Math.max(-2.6,e.ground(P,I,Wp(P,I),1.6,17)),w=Xp(P,I),L=En((w-13)/12);return P>-132?k:-3+(k+3)*L}),f=h.at,u=Gr({g:5.2,drag:.01,at:f}),p=(P,I,k)=>{let w=Qo(P,I,k);return w.y=f(w.x,w.z),w},m=(P,I,k,w)=>u.solid(Object.assign({yaw:0,y0:I,y1:k},P,w?{thin:1}:{})),_=(P,I,k,w)=>ee(P,f(P,I)+(w||0),I,k||0),v=(P,I)=>{let k=Math.hypot(P+104,I+72),w=Math.hypot(P-46,I+128),L=Math.hypot(P-152,I-40),N=Math.min(k,w,L);return N>78?null:N===k?At.red:N===w?At.green:At.blue},d=(P,I,k)=>P.map((w,L)=>w+(I[L]-w)*k);for(let P of[o,a])P.sur=new Map([[At.ink,re.metal],[At.dim,re.metal],[At.road,re.deck],[At.lamp,re.bridge],[At.green,re.leafGreen],[At.red,re.leafRed],[At.blue,re.leafBlue],[At.rock,re.rock]]),P.trunk=re.trunk;let g=(P,I)=>{let k=v(P,I);return k===At.red?re.red:k===At.green?re.green:k===At.blue?re.blue:re.grass};Xr(o,h,(P,I)=>f(P,I)>-2.55||Math.hypot(P,I)<240,(P,I,k)=>e.near(P,I).d<-2.2?re.road:k<1.1?re.sand:e.pad(P,I)<.5&&Math.hypot(P-72,I-84)<20?re.soil:Ys(g(P,I),.05*Math.sin(P*.09)*Math.cos(I*.1)+.06*Math.sin(k*.9)));{let P=(I,k,w)=>{if(w<-.3||e.near(I,k).d<.4)return null;let L=v(I,k);return L?d(At.dim,L,.34):At.dim};jo(o,h,[-240,-240,240,240],6,6,P,{only:"x",max:3,up:.05}),jo(o,h,[-240,-240,240,240],24,6,P,{only:"z",max:3,up:.05})}for(let I=-16;I<16;I++)for(let k=-16;k<16;k++){let w=I*28,L=k*28;if(f(w,L)>.5&&f(w+28,L)>.5&&f(w,L+28)>.5&&f(w+28,L+28)>.5)continue;let N=28/2;for(let[V,X]of[[0,0],[N,0],[0,N],[N,N]])ye(o,[[w+V,0,L+X],[w+V,0,L+X+N],[w+V+N,0,L+X+N],[w+V+N,0,L+X]],re.sea,7);o.wire=!0,o.line([w,0,L],[w+28,0,L],At.sea,7,.8).line([w,0,L],[w,0,L+28],At.sea,7,.6),o.wire=!1}let T=(P,I,k)=>e.around(P,I).every(w=>w.r===k||w.d>w.r.w-.1);o.fc=re.road;for(let P of e.roads)Ol(o,P,f,1.6,.09);o.fc=null;for(let P of e.roads){let I=P.P.L,k=P.id==="loop";for(let w of[1,-1])for(let L=0;L<I-.1;L+=4){let N=p(P.P,L,P.w*w),V=p(P.P,Math.min(I,L+4),P.w*w);if(T((N.x+V.x)/2,(N.z+V.z)/2,P)){Re(o,()=>o.line([N.x,N.y+.12,N.z],[V.x,V.y+.12,V.z],At.road,0,k?1.6:1.2));for(let[X,B]of[[0,.5],[.5,1]]){let H=O=>{let z=p(P.P,Math.min(I,L+4*O),(P.w-.12)*w);return[z.x,z.y+.13,z.z]};pn(o,H(X),H(B),.2,re.deck)}}}for(let w=2;w<I-3;w+=k?8:12){let L=p(P.P,w,0),N=p(P.P,w+2.4,0);T(L.x,L.z,P)&&(Re(o,()=>o.line([L.x,L.y+.12,L.z],[N.x,N.y+.12,N.z],At.road,0,1)),pn(o,[L.x,L.y+.14,L.z],[N.x,N.y+.14,N.z],.16,re.line))}}{let L=ee(-186,0,-8,0),N=2.6;_e(o,L,0,De-.4,0,N*2,.4,81,At.road),m({x:-186,z:-8,hx:N,hz:78/2+1.5},De-.5,De);for(let V=-78/2;V<78/2;V+=2)Re(a,()=>a.line(L(-N,De+.02,V),L(N,De+.02,V),At.road,0,.7)),pn(a,L(-N,De+.03,V),L(N,De+.03,V),.08,re.trunk);for(let V of[1,-1]){m({x:-186+V*(N+.05),z:-8,hx:.08,hz:78/2+1},De-.5,De+1.1,1),o.line(L(V*N,De+1.1,-78/2-1),L(V*N,De+1.1,78/2+1),At.lamp,0,1.3),Ee(o,L(V*N,De+1.1,-78/2-1),L(V*N,De+1.1,78/2+1),.07,re.bridge);let X=[-78/2+13,78/2-13];for(let O of X)_e(o,L,V*(N+.45),-4,O,.7,De+15,.9,At.lamp,0,1.3),m({x:-186+V*(N+.45),z:-8+O,hx:.35,hz:.45},-5,De+11,1);let B=O=>L(V*(N+.1),De+10.6,O),H=O=>L(V*(N+.1),De+.6,O);Hs(o,B(X[0]),B(X[1]),8.6,16,At.lamp,0,1.6),Hs(o,H(-78/2-4),B(X[0]),.6,4,At.lamp,0,1.6),Hs(o,B(X[1]),H(78/2+4),.6,4,At.lamp,0,1.6);for(let O=1;O<16;O++){let z=O/16,M=X[0]+(X[1]-X[0])*z,S=De+10.6-8.6*4*z*(1-z);o.line(L(V*(N+.1),S,M),L(V*N,De,M),At.ink,0,.8)}}for(let V of[-78/2+13,78/2-13])for(let X of[De+5.2,De+10.4])_e(o,L,0,X,V,N*2+1.4,.4,.5,At.lamp)}let b=[],A=(P,I)=>{let k=p(P,I,0);b.push({x:k.x,y:k.y+1.5,z:k.z,yaw:k.yaw,r:2.5})};for(let[P,I]of[["loop",118],["loop",330],["loop",520],["loop",742],["higashi",150],["kita",200],["hama",100]]){let k=e.by(P),w=p(k,I,0),L=ee(w.x,0,w.z,w.yaw),N=L(0,0,-3.6),V=L(0,0,3.6),X=f(N[0],N[2])+.03,B=f(V[0],V[2])+.03,H=Math.max(X,B,w.y)+1.45,O=2.1;for(let[z,M]of[[-1,X],[1,B]]){let S=[[-O,M,z*3.6],[O,M,z*3.6],[O,H,0],[-O,H,0]].map(F=>L(...F)),E=[[-O,M-1,0],[O,M-1,0],[-O,M-1,z*3.6],[O,M-1,z*3.6]].map(F=>L(...F));o.fc=re.bridge,o.quad(S[0],S[1],S[2],S[3]).quad(S[0],S[3],E[0],E[2]).quad(S[1],S[2],E[1],E[3]),o.fc=null,o.poly(S,At.lamp,!0,0,1.6);let R=L(0,0,z*1.8);u.solid({x:R[0],z:R[2],hx:O,hz:1.8,yaw:w.yaw+(z>0?Math.PI:0),y0:M-1.5,y1:M,slope:H-M});for(let F=1;F<3;F++){let G=Z=>M+(H-M)*(1-Z/3.6)+.05,J=F*1.2;Re(o,()=>o.poly([L(-1.1,G(J+.7),z*(J+.7)),L(0,G(J),z*J),L(1.1,G(J+.7),z*(J+.7))],At.lamp,!1,0,1.6));for(let Z of[-1,1])ye(o,[L(0,G(J),z*J),L(Z*1.3,G(J+.8),z*(J+.8)),L(Z*1.3,G(J+.45),z*(J+.45)),L(0,G(J-.35),z*(J-.35))],re.white)}}A(k,I-24),c.take({x:w.x,z:w.z,hx:2.5,hz:4,yaw:w.yaw})}for(let[P,I]of[["loop",215],["loop",640],["loop",900],["higashi",260],["kita",330],["yama",60]])A(e.by(P),I);let y=[[-14,14,1.35],[-46,128,1],[114,100,1],[-140,6,1],[100,-124,1],[34,52,.9],[166,-96,1],[-150,116,.9]].map(([P,I,k])=>{let w=f(P,I),L=15*k,N=ee(P,w-.3,I,0);fe(o,N,0,0,0,1.6*k,.8*k,L,8,At.ink,{fc:re.tower}),fe(o,N,0,L,0,1*k,.1,1.5*k,8,At.ink,{fc:re.leafRed}),ye(o,[N(-.5,.3,1.62*k),N(-.5,2.4,1.5*k),N(.5,2.4,1.5*k),N(.5,.3,1.62*k)],re.door),o.poly([N(-.5,.3,1.6*k),N(-.5,2.4,1.5*k),N(.5,2.4,1.5*k),N(.5,.3,1.6*k)],At.lamp),m({x:P,z:I,r:1.65*k},w-2,w+L+1),c.take({x:P,z:I,hx:2.5*k,hz:2.5*k});let V=new Fe;for(let X=0;X<4;X++){let B=X*Math.PI/2,H=Math.cos(B),O=Math.sin(B),z=(M,S)=>[(M*H-S*O)*k,(M*O+S*H)*k,0];ye(V,[z(.12,1.5),z(1.7,1.5),z(1.7,8),z(.12,8)],re.blade),Ee(V,z(0,0),z(0,8.1),.1*k,re.trunk),V.line(z(0,0),z(0,8),At.lamp,0,1.4).poly([z(0,1.5),z(1.7,1.5),z(1.7,8),z(0,8)],At.lamp);for(let M=1;M<6;M++)V.line(z(0,1.5+M*1.08),z(1.7,1.5+M*1.08),At.lamp,0,.7)}return{frame:V,x:P,y:w+L-.4,z:I+1.6*k,yaw:0,v:.35+.05*k*(P%5)}});{let P=l("big"),I=ee(P.x,P.h,P.z,0);fe(o,I,0,-.5,0,2,1.1,9,9,At.rock,{fc:re.trunk});for(let k=0;k<6;k++){let w=k/6*6.283;Ee(o,I(Math.cos(w)*1.6,.5,Math.sin(w)*1.6),I(Math.cos(w)*4,-.1,Math.sin(w)*4),.4,re.trunk,0,5,.12),o.line(I(Math.cos(w)*1.8,.2,Math.sin(w)*1.8),I(Math.cos(w)*4,0,Math.sin(w)*4),At.rock,0,1.5)}for(let[k,w,L,N]of[[7,4,9,4],[11,9,7.6,4.4],[15.4,7.6,3,4],[19.4,3,.1,1.6]])fe(o,I,0,k,0,w,L,N,12,At.green,{nobase:k>7});m({x:P.x,z:P.z,r:1.9},P.h-1,P.h+9),c.take({x:P.x,z:P.z,hx:9,hz:9})}{let P=l("camp");for(let[I,k,w]of[[-6,4,2.2],[6,5,3.9],[0,-8,.1]]){let L=ee(P.x+I,P.h,P.z+k,w),N=[[-1.8,0,2],[1.8,0,2],[0,2.1,2],[-1.8,0,-2],[1.8,0,-2],[0,2.1,-2]].map(V=>L(...V));o.fc=[re.bridge,re.leafBlue,re.sand][(I+6)/6|0],o.quad(N[0],N[2],N[5],N[3]).quad(N[1],N[4],N[5],N[2]).tri(N[3],N[5],N[4]).tri(N[0],N[1],N[2]),o.fc=null,o.poly([N[0],N[1],N[2]],At.lamp,!0).poly([N[3],N[4],N[5]],At.lamp,!0).line(N[0],N[3],At.lamp).line(N[1],N[4],At.lamp).line(N[2],N[5],At.lamp,0,1.4).line(N[2],L(0,0,2),At.lamp),m({x:P.x+I,z:P.z+k,hx:1.3,hz:2,yaw:w},P.h-1,P.h+1.8)}for(let I=0;I<8;I++){let k=I/8*6.283;_e(o,ee(P.x+Math.cos(k)*1.1,P.h,P.z+Math.sin(k)*1.1,k),0,-.1,0,.35,.35,.35,At.rock)}m({x:P.x,z:P.z,r:1.2},P.h-1,P.h+.25);for(let I=0;I<5;I++){let k=I/5*6.283;Ee(o,[P.x+Math.cos(k)*.7,P.h,P.z+Math.sin(k)*.7],[P.x,P.h+.7,P.z],.09,re.trunk),o.line([P.x+Math.cos(k)*.7,P.h,P.z+Math.sin(k)*.7],[P.x,P.h+1.3,P.z],At.lamp,0,1.6)}rn(o,At.lamp,()=>fe(o,ee(P.x,P.h,P.z,0),0,.1,0,.42,.02,1.25,5,0),1),c.take({x:P.x,z:P.z,hx:12,hz:12})}{let P=l("farm"),I=ee(P.x,P.h,P.z,0),k=Xi(o,a,Gi(I,-9,0,0,Math.PI/2),{w:9,d:7,fl:1,kind:0,g:0,rise:1.8},Object.assign({},At,{ink:At.red}),r);m({x:P.x-9,z:P.z,hx:4.5,hz:3.5,yaw:Math.PI/2},P.h-1,P.h+k+1);for(let w=0;w<9;w++){let L=-2+w*1.8;Re(o,()=>o.poly([I(L,.08,-10),I(L,.08,10)],At.ink)),rn(o,re.trunk,()=>o.quad(I(L-.4,0,-10),I(L,.2,-10),I(L,.2,10),I(L-.4,0,10)).quad(I(L+.4,0,-10),I(L,.2,-10),I(L,.2,10),I(L+.4,0,10)));for(let N=-9;N<=9;N+=2){let V=.5+r()*.3;fe(a,I,L,.1,N,.08,.34,V*.7,5,0,{fc:re.leafGreen}),a.line(I(L,0,N),I(L-.25,V,N+.1),At.green).line(I(L,0,N),I(L+.25,V,N-.1),At.green)}}c.take({x:P.x,z:P.z,hx:16,hz:13})}for(let[P,I,k,w]of[[20,214,1.4,1],[214,40,.2,1.1],[-60,-212,1.7,1.2]]){let L=Math.max(-.5,f(P,I)),N=ee(P,L-1,I,k),V=[];for(let X=0;X<=10;X++){let B=X/10*Math.PI,H=6*w,O=2.1*w*(1+.25*Math.sin(X*2.7));V.push([[Math.cos(B)*(H-O*.5),Math.sin(B)*(H-O*.5)*1.15,-1.3*w],[Math.cos(B)*(H+O*.5),Math.sin(B)*(H+O*.5)*1.15,-1.3*w],[Math.cos(B)*(H+O*.5),Math.sin(B)*(H+O*.5)*1.15,1.3*w],[Math.cos(B)*(H-O*.5),Math.sin(B)*(H-O*.5)*1.15,1.3*w]].map(z=>N(...z)))}o.fc=re.rock;for(let X=0;X<10;X++)for(let B=0;B<4;B++){let H=(B+1)%4;o.quad(V[X][B],V[X][H],V[X+1][H],V[X+1][B]),o.line(V[X][B],V[X+1][B],At.rock)}o.fc=null;for(let X of V)o.poly(X,At.rock,!0);for(let X of[1,-1]){let B=N(X*6*w,0,0);m({x:B[0],z:B[2],hx:1.4*w,hz:1.3*w,yaw:k},L-4,L+5*w,1)}}for(let P=0;P<9;P++){let I=-40+P*9.5+r()*3,k=197+r()*5-Math.abs(P-4)*1.3,w=f(I,k);if(w<.4||e.near(I,k).d<3)continue;let L=ee(I,w,k,r()*6);fe(o,L,0,1.7,0,1.6,.05,.6,8,[At.red,At.blue,At.lamp][P%3]),Ee(o,L(0,0,0),L(0,1.8,0),.04,re.white),o.line(L(0,0,0),L(0,1.8,0),At.ink,0,1.4),m({x:I,z:k,r:.08},w-1,w+1.7,1)}let x=[["blue",At.blue],["big",At.green],["red",At.red]].map(([P,I],k)=>{let w=l(P),L=P==="big"?5:0,N=w.x,V=w.z+L,X=f(N,V),B=n.near(N,V),H=e.way([B.p[0],B.p[1]],[N,V]),O=[...H],z=(S,E,R,F)=>{for(let G=0;G<6;G++){let J=Z=>{let q=S+(R-S)*Z,tt=E+(F-E)*Z;return[q,f(q,tt)+.15,tt]};pn(o,J(G/6),J((G+1)/6),.3,I),Re(o,()=>o.line(J(G/6),J((G+1)/6),I,0,2))}};for(let S=0;S<8;S++){let E=S/8*6.283,R=N+Math.cos(E)*6.4,F=V+Math.sin(E)*6.4;if(e.near(R,F).d<1.4||Math.hypot(R-w.x,F-w.z)<3||c.at(R,F,0)&&P!=="big")continue;let G=f(R,F),J=2.4+S%2*.9;_e(o,ee(R,G-.5,F,-E),0,0,0,.8,J,.6,At.rock,k+1),m({x:R,z:F,hx:.4,hz:.3,yaw:-E},G-1,G+J-.5,1)}P!=="big"&&c.take({x:N,z:V,hx:8,hz:8});for(let S=0;S<H.length-1;S++)S>H.length-4&&z(H[S][0],H[S][2],H[S+1][0],H[S+1][2]);let M=H[H.length-1];return z(M[0],M[2],N+(M[0]-N)*.4,V+(M[2]-V)*.4),{x:N,y:X,z:V,s:B.s,col:I,from:O}}),C=(P,I,k)=>{fe(o,P,0,0,0,.24,.14,I*.42,4,At.rock,{nobase:1,fc:re.trunk}),fe(o,P,0,I*.34,0,I*.16,I*.33,I*.2,7,k),fe(o,P,0,I*.54,0,I*.33,I*.27,I*.22,7,k,{nobase:1}),fe(o,P,0,I*.76,0,I*.27,.05,I*.2,7,k,{nobase:1})},D=(P,I,k,w)=>{let L=.5+r()*.4,N=r()*3;a.line([P,I,k],[P,I+L,k],At.ink,0,.8);for(let V=0;V<3;V++){let X=Math.cos(N+V*1.05)*.2,B=Math.sin(N+V*1.05)*.2;Re(a,()=>a.line([P-X,I+L+.05,k-B],[P+X,I+L+.05,k+B],w,0,1.2)),ye(a,[[P-X,I+L+.08,k-B],[P-B*.35,I+L,k+X*.35],[P+X,I+L+.08,k+B],[P+B*.35,I+L,k-X*.35]],a.sur.get(w)||w)}};for(let P=0;P<1e3;P++){let I=r()*6.283,k=Math.sqrt(r())*208,w=Math.cos(I)*k,L=Math.sin(I)*k,N=e.near(w,L).d,V=f(w,L);if(N<3||V<1.2||c.at(w,L,2)||Xp(w,L)<20&&w<-120)continue;let X=v(w,L),B=5+r()*5;if(X===At.blue||!X&&r()<.7){for(let O=0;O<5;O++){let z=w+r()*6-3,M=L+r()*6-3;e.near(z,M).d>.6&&D(z,f(z,M),M,X||[At.lamp,At.red,At.blue][r()*3|0])}if(r()<.93)continue}let H=ee(w,V-.15,L,r()*6);X===At.red||X===At.blue?C(H,B,X):Ru(o,H,B*1.2,At.green),m({x:w,z:L,r:.34},V-1,V+B,1),c.take({x:w,z:L,hx:.5,hz:.5})}for(let P of e.roads)for(let I=0;I<P.P.L*.9;I++){let k=p(P.P,r()*P.P.L,(P.w+.4+r()*5)*(r()<.5?1:-1));k.y<.8||e.near(k.x,k.z).d<.2||a.line([k.x,k.y,k.z],[k.x+r()*.3-.15,k.y+.25+r()*.35,k.z+r()*.3-.15],At.ink,0,.8)}for(let P=0,I=0;P<300&&I<34;P++){let k=r()*6.283,w=60+r()*150,L=Math.cos(k)*w,N=Math.sin(k)*w,V=f(L,N),X=.7+r()*1.3;e.near(L,N).d<3+X||V<.8||c.at(L,N,X+1)||(fe(o,ee(L,V-.6,N,r()*6),0,0,0,X,X*.55,.6+X*.8,6,At.rock),m({x:L,z:N,r:X*.85},V-1,V+X*.8),c.take({x:L,z:N,hx:X,hz:X}),I++)}for(let[P,I,k,w]of[[76,64,30,15],[-60,78,90,20],[-40,62,-70,12],[150,74,-100,18],[-176,70,-20,16]]){let L=[];for(let X=0;X<12;X++){let B=X/12*6.283,H=w*(.8+r()*.35);L.push([P+Math.cos(B)*H,I+r()*1.5,k+Math.sin(B)*H])}let N=[P+2,I-w*1.1,k],V=L.map(X=>[P+(X[0]-P)*.62,I-w*.42-r()*2,k+(X[2]-k)*.62]);L.forEach((X,B)=>{let H=L[(B+1)%12],O=V[B],z=V[(B+1)%12];o.fc=re.grass,o.tri([P,I+1,k],X,H,5),o.fc=re.isle,o.quad(X,H,z,O,5).tri(O,z,N,5),o.line(X,H,At.ink,5,1.3).line(O,z,At.rock,5).line(X,O,At.rock,5).line(O,N,At.rock,5)}),o.fc=null;for(let X=0;X<4;X++)Ru(o,ee(P+r()*w-w/2,I+.6,k+r()*w-w/2,0),6,At.green)}for(let P=0;P<22;P++){let I=r()*6.283,k=150+r()*190,w=Math.cos(I)*k,L=Math.sin(I)*k,N=70+r()*50,V=16+r()*18,X=[Math.cos(I+1.57),Math.sin(I+1.57)],B=[];for(let H=0;H<=24;H++){let O=H/24*Math.PI,z=.32+.2*Math.abs(Math.sin(O*3.5+P));B.push([w+X[0]*Math.cos(O)*V,N+Math.sin(O)*V*z,L+X[1]*Math.cos(O)*V])}for(let H=0;H<24;H++)ye(o,[[w,N-.5,L],B[H],B[H+1]],re.white,5,1);o.poly(B,At.cloud,!0,5,1.3)}for(let P=0;P<26;P++){let I=e.roads[P%3===0?0:1+P%(e.roads.length-1)],k=p(I.P,20+r()*(I.P.L-40),(r()<.5?-1:1)*(.8+r()*1.4));c.at(k.x,k.z,1)||Math.abs(k.z+8)<48&&k.x<-170||u.ball(k.x,k.y,k.z,.45+r()*.25,{col:[At.red,At.green,At.blue][P%3],bounce:.75,kick:1.3,drag:.35,mass:.6})}{let P=l("farm");for(let I=0;I<7;I++)u.box(P.x-3+I%4*.98,P.h+(I>>2)*.86,P.z+9,.46,.42,.46,0,{col:re.wood})}let U=p(n,s-1,0),W=n.at(2);return{mode:"bike",P:u,pal:At,W:n,frame:o,fine:a,land:h,net:e,lights:x,props:u.props,rings:b,mills:y,start:{x:0,y:f(0,184),z:184,yaw:W.yaw},gate:{x:U.x,y:U.y,z:U.z,yaw:U.yaw,r:3.4},water:0,sound:"tria",center:[0,8,0],span:200,bound:P=>{let I=Math.hypot(P.x,P.z);I>Zu&&(P.x*=Zu/I,P.z*=Zu/I)},places:[["\u7802\u6D5C",0,196,0,184],["\u30AD\u30E3\u30F3\u30D7\u5834",-56,142,-62,150],["\u98A8\u8ECA\u306E\u4E18",-14,14,0,26],["\u3064\u308A\u6A4B",-186,-8,-186,24],["\u7D05\u8449\u306E\u4E18",-78,-62,-82,-56],["\u5927\u304D\u306A\u6728",36,-158,46,-150],["\u7551",72,84,72,98],["\u82B1\u306E\u5CAC",166,38,162,34]].map(([P,I,k,w,L])=>({name:P,x:I,z:k,at:[w,L],y:P==="\u3064\u308A\u6A4B"?De:void 0,r:P==="\u3064\u308A\u6A4B"?40:22,h:P==="\u5927\u304D\u306A\u6728"?24:P==="\u3064\u308A\u6A4B"?22:P==="\u98A8\u8ECA\u306E\u4E18"?30:10})),draw(P,I,k,w){for(let[L,N,V,X,B]of[[40,118,40,At.red,0],[-120,-150,46,At.blue,2],[120,-30,52,At.lamp,4]]){let H=V+Math.sin(I*.25+B)*4,O=L+Math.sin(I*.07+B)*10,z=6,M=(S,E)=>[O+Math.cos(S)*Math.sin(E)*z,H-Math.cos(E)*z*1.15,N+Math.sin(S)*Math.sin(E)*z];for(let S=0;S<12;S++){let E=S/12*6.2832,R=[];for(let F=0;F<=8;F++)R.push(M(E,.42+F/8*2.72));w.fill.fc=S%2?re.white:a.sur.get(X)||X;for(let F=0;F<8;F++)w.fill.quad(R[F],R[F+1],M(E+.5236,.42+(F+1)/8*2.72),M(E+.5236,.42+F/8*2.72));w.dev&&P.poly(R,X,0,1.2),S%3===0&&P.line(R[0],[O+Math.cos(E)*.9,H-9.6,N+Math.sin(E)*.9],At.ink,.9)}if(_e(w.fill,ee(O,H-10.8,N,0),0,0,0,1.6,1.2,1.6,re.wood),!!w.dev){for(let S of[.42,1,1.57,2.2]){let E=Math.sin(S)*z;w.ring((R,F)=>[O+R,H-Math.cos(S)*z*1.15,N+F],E,16,X,1)}for(let S of[-9.6,-10.8])P.poly([[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([E,R])=>[O+E,H+S,N+R]),At.road,1,1.2);for(let[S,E]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])P.line([O+S,H-9.6,N+E],[O+S,H-10.8,N+E],At.road,1.2)}}},route:(P,I)=>{let k=[],w=Math.sign(I-P)||1;for(let L=P+8*w;(I-L)*w>0;L+=8*w){let N=n.at(L);k.push([N[0],N[2],N[1]])}return k}}}var ne=Object.fromEntries(Object.entries({bg:"#062b4a",top:"#2f9fc4",ink:"#6fcdf0",dim:"#2a7099",road:"#8fe6ff",lamp:"#ffe08a",warm:"#ff9f6b",weed:"#2fae98",jelly:"#c9a8ff",whale:"#9fd6ff",fish:"#bff4ff",rock:"#4a90be",coral:"#ff9db0",leaf:"#2fae98",sea:"#8fe6ff",hero:"#eafcff"}).map(([i,t])=>[i,Oe(t)]));Object.assign(ne,{fog:.0125,day:0});var Je=ne.S=Object.fromEntries(Object.entries({walls:["#8fc0cc","#a3b9c4","#8ec2bd","#a5bcd0"],blocks:["#86b4cc","#97bfc8"],roofs:["#4478a0","#5a6d9c","#3f8a94"],awns:["#b07a5e","#4f9aa0"],floor:"#4a8a96",deep:"#2a6284",rim:"#4a8c9c",street:"#5b8c9f",line:"#c8f0f5",rock:"#5590a8",stone:"#7fb0c0",glass:"#17456a",light:"#ffe6a0",sign:"#ffcf87",door:"#2a4f6c",metal:"#8ab6c8",wood:"#6f8a8c",torii:"#d9684e",hull:"#7c7f86",tower:"#a7cbd0",blade:"#ffd98f",train:"#8fb9c6",trainTop:"#4d7f97",tire:"#123a58",whale:"#4b86ad",belly:"#b7dbe6",weed:"#2f9c7c",weed2:"#56bd84",top:"#6fd0e4"}).map(([i,t])=>[i,Array.isArray(t)?t.map(Oe):Oe(t)]));ne.light={sun:[.15,.95,.2],c:[.42,.55,.52],sky:[.62,.74,.78],gnd:[.5,.58,.68]};var $u=132,P_=(i,t)=>{let e=Math.hypot(i,t),n=Math.atan2(i,t),s=Math.abs(i*.96-t*.28-74+Math.sin(t*.06)*7)-5;return-44+40*En((e-100)/52)+Math.sin(i*.055)*Math.cos(t*.05)*3.4+Math.sin(i*.027+t*.036)*4+Math.sin(n*5)*2.5*En((e-60)/50)-21*En(1-s/15)*En((112-e)/26)};function qp(){let i=Nr(23),t=new Fe,e=new Fe,n=new Fe,s=Vr(),r=(g,T)=>{let b=g+66,A=T+6;return Math.hypot(Math.max(0,Math.abs(b)-30),Math.max(0,Math.abs(A)-34))},o=-43,a=Hr(-172,-172,172,172,4,(g,T)=>{let b=P_(g,T),A=En(r(g,T)/18);return o+(b-o)*A}),l=a.at,c=Gr({g:-.25,drag:1.6,at:l}),h=(g,T,b,A)=>c.solid(Object.assign({yaw:0,y0:T,y1:b},g,A?{thin:1}:{}));for(let g of[t,e,n])g.sur=new Map([[ne.ink,Je.metal],[ne.dim,Je.stone],[ne.road,Je.stone],[ne.rock,Je.rock],[ne.warm,Je.torii]]);Xr(t,a,null,(g,T,b)=>b<-50?Je.deep:r(g,T)<1?Je.street:b>-34?Ys(Je.rim,.1*Math.sin(b*.8)):Ys(Je.floor,.1*Math.sin(b*1.1)+.05*Math.sin(g*.13)*Math.cos(T*.12))),kp(t,a,2,(g,T,b,A)=>A%5===0?ne.rock:ne.dim,1.2);{for(let T=-15;T<15;T++)for(let b=-15;b<15;b++){let A=T*12,y=b*12,x=Math.sin(T*3.1+b*1.7)*4;Math.hypot(A,y)>176||(ye(t,[[A,0,y],[A+12,0,y],[A+12,0,y+12],[A,0,y+12]],ne.bg.map((C,D)=>C+(Je.top[D]-C)*(.68+.12*Math.sin(A*.035)*Math.cos(y*.03)+.05*Math.sin((A+y)*.09))),7,1),t.wire=!0,t.line([A+x,0,y],[A+12,0,y+x],ne.road,7,.9).line([A+x,0,y],[A,0,y+12],ne.ink,7,.7))}t.wire=!0;for(let T=0;T<70;T++){let b=i()*6.283,A=i()*110,y=Math.cos(b)*A,x=Math.sin(b)*A,C=10+i()*16,D=4;for(let U=0;U<D;U++){let W=ne.road.map((P,I)=>ne.bg[I]+(P-ne.bg[I])*(.42-U*.1));t.line([y+U*C*.05,-U*C/D,x],[y+(U+1)*C*.05,-(U+1)*C/D,x],W,0,.8)}}t.wire=!1}let f=(g,T,b,A,y)=>{let x=l(g,T)-(y.sink||1),C=xs(g,x,T,b,A,y.b),D=Xi(t,e,C,Object.assign({g:1,kind:0,fl:2,pane:()=>i()<.55?"off":i()<.5?1:0},y),ne,i),U=Math.sin(Math.abs(A))*D*.5;h({x:g-Math.cos(b)*Math.sin(A)*D*.4,z:T+Math.sin(b)*Math.sin(A)*D*.4,hx:y.w/2+U*.5,hz:y.d/2,yaw:b},x-2,x+D*Math.cos(A)*.98),s.take({x:g,z:T,hx:y.w/2+1,hz:y.d/2+1,yaw:b})},u=-66;for(let g of[1,-1]){let T=-40;for(;T<26;){let b=i()<.3,A=b?11:7+i()*2,y=b?9:7,x=u+g*(5+y/2+i());g>0&&T>-14&&T<2||f(x,T+A/2,-g*Math.PI/2,(i()-.5)*.24,{w:A,d:y,fl:b?4:2,kind:b?3:i()<.4?1:0,b:(i()-.5)*.12,sink:.6+i()*1.2}),T+=A+1.6+i()*2}}for(let g of[1,-1])for(let T=-40;T<30;T+=3)Re(t,()=>t.line([u+g*3,o+.08,T],[u+g*3,o+.08,T+3],ne.road,0,1.2)),pn(t,[u+g*3,o+.1,T],[u+g*3,o+.1,T+3],.16,Je.line);for(let g=-40;g<30;g+=5)Re(t,()=>t.line([u,o+.08,g],[u,o+.08,g+2.4],ne.road)),pn(t,[u,o+.1,g],[u,o+.1,g+2.4],.18,Je.line);for(let[g,T,b,A,y]of[[u-3.8,-30,0,.16,1],[u+3.8,-8,3.1,-.2,0],[u-3.8,12,.3,.26,1],[-30,-30,1.2,.3,0],[22,30,2,-.26,2],[-6,-20,4,.18,0]]){let x=l(g,T)-.4,C=xs(g,x,T,b,A);al(t,e,C,ne,y);let D=C(0,2.4,0);h({x:D[0],z:D[2],r:.3},x-1,x+5,1)}{let g=u+1,T=44,b=l(g,T)-.3,A=xs(g,b,T,1.2,.1,.12),y=xs(g+16.5,l(g+15,T-7)-.2,T-8.5,1,-.06,.05);for(let[x,C,D,U]of[[A,g,T,1.2],[y,g+16.5,T-8.5,1]])hl(t,x,ne,1),Re(t,()=>_e(t,x,0,.62,0,16.7,2.4,2.6,ne.ink)),t.wire=!0,ll((W,P,I,k,w)=>t.line(W,P,I,w,k),x,ne.ink,ne.lamp,1),t.wire=!1,h({x:C,z:D,hx:8.4,hz:1.5,yaw:U},b-2,b+3.6),s.take({x:C,z:D,hx:9,hz:2.5,yaw:U})}for(let g=0;g<4;g++){let T=-34+g*7,b=-58-g*3,A=l(T,b)-.5,y=xs(T,A,b,1.95,g%2?.09:-.07,0);ol(t,y,1.9,ne.warm,1);for(let x of[-3.2,3.2]){let C=y(x,2,0);h({x:C[0],z:C[2],r:.36},A-1,A+6,1)}}{let b=l(6,-84)-1,A=xs(6,b,-84,.5,.22,.1);fe(t,A,0,0,0,1.9,.95,17,9,ne.ink,{fc:Je.tower}),fe(t,A,0,17,0,1.2,.1,1.8,9,ne.ink,{fc:Je.torii});for(let y=0;y<4;y++){let x=y*Math.PI/2+.3,C=Math.cos(x),D=Math.sin(x),U=(W,P)=>A(W*C-P*D,16.6+W*D+P*C,1.9);ye(t,[U(.15,1.6),U(1.9,1.6),U(1.9,9),U(.15,9)],Je.blade,2),Ee(t,U(0,0),U(0,9.1),.13,Je.wood,2),t.line(U(0,0),U(0,9),ne.lamp,2,1.4).poly([U(0,1.6),U(1.9,1.6),U(1.9,9),U(0,9)],ne.lamp,!1,2);for(let W=1;W<6;W++)t.line(U(0,1.6+W*1.2),U(1.9,1.6+W*1.2),ne.lamp,2,.7)}for(let y=0;y<4;y++){let x=A(0,2+y*4.2,0);h({x:x[0],z:x[2],r:1.8-y*.2},x[1]-2.4,x[1]+2.4)}s.take({x:6,z:-84,hx:5,hz:5})}{let b=l(40,78)-.8,A=xs(40,b,78,2.2,.32,.05);cl(t,A,4.2,ne),h({x:40-Math.cos(2.2)*1.2,z:78+Math.sin(2.2)*1.2,hx:3.8,hz:12.5,yaw:2.2},b-2,b+5.2),s.take({x:40,z:78,hx:6,hz:14,yaw:2.2})}let p=[{x:-27,y:o+6,z:8},{x:46,y:l(46,-34)+3,z:-34},{x:-12,y:-15,z:82}];{let g=p[0];for(let T=0;T<4;T++){let b=5+T*.3,A=g.x+4+T*5;for(let y of[0,.8])Vi(t,(x,C)=>[A+y,g.y+C,g.z+x],b,14,ne.ink,T<2?1:0,1.3);for(let[y,x]of[[b,ne.ink],[b+.9,ne.dim]])for(let C=0;C<14;C++){let D=C/14*6.283,U=Math.cos(D)*y,W=Math.sin(D)*y;t.line([A,g.y+W,g.z+U],[A+.8,g.y+W,g.z+U],x)}Vi(t,(y,x)=>[A+.4,g.y+x,g.z+y],b+.9,14,ne.dim),li(t,(y,x,C)=>[A+.4+C,g.y+x,g.z+y],b,b+.9,.8,14,Je.stone,T<2?1:0),t.fc=Je.stone;for(let y=0;y<0;y++){let x=(U,W)=>[A+.4,g.y+Math.sin(U)*W,g.z+Math.cos(U)*W],C=y/14*6.283,D=(y+1)/14*6.283;t.quad(x(C,b),x(D,b),x(D,b+.9),x(C,b+.9))}t.fc=null;for(let y of[1,-1])h({x:A+.4,z:g.z+y*(b+.45),hx:.45,hz:.5},g.y-3.2,g.y+3.2,1);h({x:A+.4,z:g.z,hx:.45,hz:3.6},g.y+b,g.y+b+.9,1),s.take({x:A,z:g.z,hx:2,hz:7})}}for(let g=0;g<90;g++){let T=i()*6.283,b=16+i()*118,A=Math.cos(T)*b,y=Math.sin(T)*b,x=2+i()*8,C=1.4+i()*3.4;if(r(A,y)<3||s.at(A,y,C+1.5)||p.some(W=>Math.hypot(W.x-A,W.z-y)<8+C))continue;let D=l(A,y)-1.5,U=ee(A,D,y,i()*6);fe(t,U,0,0,0,C,C*.62,x,6,ne.rock,{nobase:1}),fe(t,U,0,x,0,C*.62,.1,x*.25,6,ne.rock,{nobase:1}),h({x:A,z:y,r:C*.86},D-6,D+x*1.08),s.take({x:A,z:y,hx:C,hz:C})}let m=(g,T,b,A)=>{let y=l(g,T),x=(C,D,U,W,P)=>{let I=[C[0]+Math.cos(D)*Math.cos(U)*W,C[1]+Math.sin(U)*W,C[2]+Math.sin(D)*Math.cos(U)*W];if(Ee(P>1?t:e,C,I,(.03+P*.028)*b,A,0,P>1?5:3,(.012+P*.028)*b),Re(P>1?t:e,()=>(P>1?t:e).line(C,I,A,0,.8+P*.35)),P)for(let k of[-.6,.55])x(I,D+k*(1+i()),U+(i()-.4)*.5,W*.72,P-1)};for(let C=0;C<3;C++)x([g,y,T],i()*6.283,1+i()*.4,b,3)},_=(g,T,b,A)=>{let y=l(g,T),x=i()*3.14,C=(D,U)=>[g+Math.cos(x)*D*b,y+U*b,T+Math.sin(x)*D*b];for(let D=0;D<=8;D++){let U=Math.PI*(.12+.76*D/8);t.line(C(0,0),C(Math.cos(U),.25+Math.sin(U)),A,0,.9)}for(let D=0;D<8;D++){let U=(W,P)=>{let I=Math.PI*(.12+.76*W/8);return C(Math.cos(I)*P,(.25+Math.sin(I))*P)};ye(t,[C(0,0),U(D,.5),U(D+1,.5)],A),ye(t,[U(D,.5),U(D,1),U(D+1,1-.06*(D%2)),U(D+1,.5)],A.map(W=>W*.86))}for(let D of[.5,.75,1])t.poly(Array.from({length:9},(U,W)=>{let P=Math.PI*(.12+.76*W/8);return C(Math.cos(P)*D,(.25+Math.sin(P))*D)}),A,!1,0,D===1?1.2:.7)};for(let g=0;g<90;g++){let T=i()*6.283,b=i()*26,A=4+Math.cos(T)*b*1.3,y=34+Math.sin(T)*b;if(s.at(A,y,1))continue;let x=[ne.coral,ne.warm,ne.jelly][i()*3|0];i()<.6?m(A,y,.8+i()*.9,x):_(A,y,1+i()*1.6,x)}let v=(g,T,b)=>{let A=l(g,T),y=[g,A,T],x=Math.ceil(b/1.7);for(let C=1;C<=x;C++){let D=[g+Math.sin(C*.9+g)*.25,A+C*b/x,T+Math.cos(C*.7+T)*.25];if(n.line(y,D,ne.weed,6,2.6),C<x){let U=C%2?1:-1,W=[D[0]+.75*U,D[1]+.65,D[2]+.3*U];ye(n,[D,[D[0]+.42*U,D[1]+.12,D[2]+.17*U],W,[D[0]+.1,D[1]+.9,D[2]]],C%3?Je.weed:Je.weed2,6),n.line(D,W,ne.weed,6,1).line(W,[D[0]+.1,D[1]+.9,D[2]],ne.weed,6,.8)}y=D}};for(let g=0;g<330;g++){let T=g<220,b=i()*6.283,A=T?5+Math.sqrt(i())*34:10+i()*105,y=(T?p[1].x:0)+Math.cos(b)*A,x=(T?p[1].z:0)+Math.sin(b)*A;Math.hypot(y,x)>124||r(y,x)<1||s.at(y,x,.6)||v(y,x,T?9+i()*13:4+i()*9)}for(let g=0;g<40;g++){let T=i()*6.283,b=8+i()*90,A=Math.cos(T)*b,y=Math.sin(T)*b,x=Math.max(l(A,y)+4,-36+i()*30),C=.25+i()*.3;s.at(A,y,1.5)||r(A,y)<1||c.box(A,x,y,C,C*1.2,C,i()*3,{col:g%3?ne.lamp:ne.ink,g:0,never:1,drag:.4,kick:.6,mass:4})}let d=p.map((g,T)=>Object.assign({col:[ne.road,ne.weed,ne.jelly][T],float:1,from:T?[[g.x*.55,Math.max(g.y+10,-26),g.z*.55]]:[[2,-28,4],[-6,g.y,8]],back:T===0?[[-6,g.y,8],[2,-28,4]]:[[g.x*.7,g.y+12,g.z*.7]]},g));return{mode:"swim",P:c,pal:ne,frame:t,fine:e,weed:n,land:a,lights:d,props:c.props,jelly:Array.from({length:30},(g,T)=>{let b=T<20,A=i()*6.283,y=b?4+i()*17:24+i()*70,x=(b?p[2].x:0)+Math.cos(A)*y,C=(b?p[2].z:0)+Math.sin(A)*y;return{x,y:Math.max(l(x,C)+5,(b?p[2].y:-20)-7+i()*14),z:C,r:.7+i()*1.4,p:i()*6}}),whale:{r:66,y:-17},fish:Array.from({length:8},(g,T)=>({n:22,r:13+T*9,y:-12-T*2.4,a:T*1.4,v:(T%2?-1:1)*(.1+.016*(8-T))})),start:{x:0,y:-7,z:-44,yaw:0},gate:{x:0,y:-4.5,z:6,yaw:0,r:3.6,up:1},sound:"athlon",water:null,weedBase:-44,center:[0,-34,0],span:120,places:[["\u6C88\u3093\u3060\u753A",-66,-6,-66,-44,-38,0],["\u77F3\u306E\u8F2A",-18,8,2,8,-36,-1.57],["\u6D77\u8349\u306E\u68EE",46,-34,24,-30,-34,1.6],["\u304F\u3089\u3052\u306E\u5E83\u9593",-12,82,-10,56,-15,0],["\u6DF1\u3044\u8C37",76,8,70,-4,-50,0],["\u30B5\u30F3\u30B4\u306E\u5EAD",4,34,2,14,-36,0],["\u6C88\u3093\u3060\u8239",40,78,26,66,-34,.8],["\u6C88\u3093\u3060\u98A8\u8ECA",6,-84,0,-66,-32,3.1]].map(([g,T,b,A,y,x,C])=>({name:g,x:T,z:b,at:[A,y],y:Math.max(x,l(A,y)+1.5),yaw:C,r:g==="\u6C88\u3093\u3060\u753A"?34:24,h:8})),bound:g=>{let T=Math.hypot(g.x,g.z);T>$u&&(g.x*=$u/T,g.z*=$u/T),g.y=Math.min(-.9,Math.max(l(g.x,g.z)+.9,g.y))}}}var Qp=["real","tria","athlon","home"],jp={real:{name:"\u73FE\u5B9F",kana:"\u3052\u3093\u3058\u3064",move:"\u8D70\u308B",say:"\u7720\u308C\u306A\u3044\u591C\u306F\u3001\u8D70\u308B\u3002",color:"#ff8a3d",lights:3},tria:{name:"\u30C8\u30E9\u30A4\u30A2",kana:"TRIA",move:"\u3053\u3050",say:"\u751F\u304D\u308B\u4E16\u754C\u3002\u98A8\u306E\u4E2D\u306B\u3001\u706F\u304C\u3042\u308B\u3002",color:"#5cc46a",lights:3},athlon:{name:"\u30A2\u30B9\u30ED\u30F3",kana:"ATHLON",move:"\u6CF3\u3050",say:"\u4F11\u3080\u4E16\u754C\u3002\u529B\u3092\u306C\u3044\u3066\u3082\u3001\u6C88\u307E\u306A\u3044\u3002",color:"#3d9bff",lights:3},home:{name:"\u73FE\u5B9F",kana:"\u3042\u3055",move:"\u5E30\u308B",say:"\u671D\u304C\u6765\u305F\u3002",color:"#ffb84a",lights:0}},I_=()=>({i:0,lit:[],times:{},t:0,done:!1}),Jp=i=>Qp[i.i],kl=i=>Math.min(1,jp[Jp(i)].lights),Hl=i=>!!i.free||i.lit.length>=kl(i);function Kp(i,t){return i.done||i.lit.includes(t)||t<0||t>=jp[Jp(i)].lights?!1:(i.lit.push(t),!0)}var Zp=i=>Object.assign(I_(),{i:Math.max(0,Qp.indexOf(i))});var Gl=(i,t,e)=>Math.max(t,Math.min(e,i));var $p=.008333333333333333,tm={x:0,y:0,z:0,w:1},Wr=(i,t)=>i<<16|t,em=Wr(1,15),nm=Wr(2,15),L_=Wr(4,1),D_=Wr(8,2),B_=Wr(4,3),im={run:{mass:55,r:.3,tall:1.6,low:.42,push:200,stick:.45,foot:.2},bike:{mass:65,r:.42,tall:1.6,low:.42,push:200,stick:.1,foot:.2},swim:{mass:55,r:.45,push:120}};function sm(i,t,e,n,s){let r={...im[e]},o=new i.World({x:0,y:-t.g,z:0}),a=i.CoefficientCombineRule.Min,l=new Map,c=e==="swim";o.timestep=$p;let h=(B,H,O)=>B.setFriction(H).setRestitution(O).setFrictionCombineRule(a).setRestitutionCombineRule(a),f=B=>o.createCollider(h(B,1,1).setCollisionGroups(em)),u=B=>({x:0,y:Math.sin(B/2),z:0,w:Math.cos(B/2)}),p=t.at.field;if(p){let B=new Float32Array(p.nx*p.nz);for(let z=0;z<p.nz;z++)for(let M=0;M<p.nx;M++)B[M*p.nz+z]=p.h[z*p.nx+M];let H=(p.nx-1)*p.step,O=(p.nz-1)*p.step;f(i.ColliderDesc.heightfield(p.nz-1,p.nx-1,B,{x:H,y:1,z:O}).setTranslation(p.x0+H/2,0,p.z0+O/2))}for(let B of t.solids){let H=(B.y1-B.y0)/2;if(!(H<=0))if(B.r)f(i.ColliderDesc.cylinder(H,B.r).setTranslation(B.x,B.y0+H,B.z));else if(B.slope){let O=[];for(let M of[-B.hx,B.hx])for(let S of[-B.hz,B.hz])O.push(M,B.y0,S,M,B.y1+(S>0?B.slope:0),S);let z=i.ColliderDesc.convexHull(new Float32Array(O));z&&f(z.setTranslation(B.x,0,B.z).setRotation(u(B.yaw||0)))}else f(i.ColliderDesc.cuboid(B.hx,H,B.hz).setTranslation(B.x,B.y0+H,B.z).setRotation(u(B.yaw||0)))}c&&s!==null&&f(i.ColliderDesc.cuboid(400,.5,400).setTranslation(0,.5,0));let m=t.g>0?t.g:1;for(let B of t.props){B.c=B.home.c.slice(),B.rot=B.home.rot.slice();let[H,O,z]=B.c,M=B.rot,S=i.RigidBodyDesc.dynamic().setTranslation(H,O,z).setRotation({x:M[0],y:M[1],z:M[2],w:M[3]}).setLinearDamping((t.drag||0)+(B.drag||0)).setAngularDamping((t.drag||0)+(B.drag||0)+.15).setCcdEnabled(!!B.r).setGravityScale(B.g==null||!t.g?1:B.g/t.g),E=B.body=o.createRigidBody(S),R=F=>o.createCollider(h(F,B.fric,B.bounce).setCollisionGroups(nm),E);if(B.r){let F=.6666666666666666*B.mass*B.r*B.r;R(i.ColliderDesc.ball(B.r).setMassProperties(B.mass,{x:0,y:0,z:0},{x:F,y:F,z:F},tm))}else B.cone?(R(i.ColliderDesc.cuboid(B.hx,.02,B.hz).setTranslation(0,.02-B.hy,0).setMass(B.mass*.65)),R(i.ColliderDesc.cone(B.hy-.02,B.hx*.72).setTranslation(0,.02,0).setMass(B.mass*.35))):R(i.ColliderDesc.cuboid(B.hx,B.hy,B.hz).setMass(B.mass));l.set(E.handle,B),B.vol=B.r?4.19*B.r**3:B.cone?B.hx*B.hz*B.hy*2:B.hx*B.hy*B.hz*8,B.half=B.r||B.hy,B.was={x:0,y:0,z:0},E.sleep()}let _=B=>{let H=o.createRigidBody(i.RigidBodyDesc.kinematicPositionBased().setTranslation(B.x,B.y+B.hy,B.z).setRotation(u(B.yaw||0)));return o.createCollider(h(i.ColliderDesc.cuboid(B.hx,B.hy,B.hz),1,.2).setCollisionGroups(em),H),H},v=t.movers.map(B=>{let H=B(0);return[B,H&&_(H)]}),d=c?0:(r.tall-r.low-2*r.r)/2,g=c?0:r.low+r.r+d,T=o.createRigidBody(i.RigidBodyDesc.dynamic().setTranslation(n.x,n.y+g,n.z).lockRotations().setCanSleep(!1).setCcdEnabled(!0).setGravityScale(0)),b=o.createCollider(h(c?i.ColliderDesc.ball(r.r):i.ColliderDesc.capsule(d,r.r),0,0).setMass(r.mass).setCollisionGroups(c?B_:L_),T),A=c?b:o.createCollider(h(i.ColliderDesc.cylinder((r.tall-.12)/2,r.r),0,0).setMass(0).setTranslation(0,(r.tall+.12)/2-g,0).setCollisionGroups(D_),T),y=c?null:new i.Ball(r.foot),x=new i.Ray({x:0,y:0,z:0},{x:0,y:-1,z:0}),C={x:0,y:-1,z:0},D={R:i,W:o,me:T,time:0,ground:!0,on:null,off:0,touch:null,n:{x:0,y:1,z:0},push:0},U=B=>{let H=B.parent()&&l.get(B.parent().handle);return!H||!k.has(H)};function W(B,H){let O=o.castShape(B,tm,C,y,0,g-r.foot+H,!0,void 0,void 0,void 0,T,U);if(!O)return null;let z=B.y-O.time_of_impact-r.foot,M=O.normal1;x.origin=B;let S=o.castRayAndGetNormal(x,g+H+.3,!0,void 0,void 0,void 0,T,U);if(S){let R=B.y-S.timeOfImpact;Math.abs(R-z)<.14&&(z=R,M=S.normal)}let E=(S&&Math.abs(B.y-S.timeOfImpact-z)<1e-6?S:O).collider.parent();return{y:z,n:M,b:E&&l.get(E.handle)||null,o:E}}let P=()=>{let B=!1;return o.contactPairsWith(b,()=>{B=!0}),B};function I(B,H){let O=null;return o.contactPairsWith(A,z=>{let M=z.parent(),S=M&&l.get(M.handle);if(!S||O)return;let E=!1;if(o.contactPair(A,z,G=>{G.numContacts()>0&&(E=!0)}),!E)return;let R=T.translation(),F=M.translation();(F.x-R.x)*B+(F.z-R.z)*H>0&&(O=S)}),O}let k=new Set,w=(B,H)=>{for(let O=0;O<B.body.numColliders();O++)B.body.collider(O).setCollisionGroups(H)};function L(B,H,O,z,M){if(B.mass>6||B.half>.45)return;let S=(H.x*O.x+H.z*O.z)/z;D.time-B.seen<.05||(B.v0=S,B.jam=0),B.seen=D.time,!((B.jam+=M)<.1)&&(S<z*.8&&S-B.v0<.1&&(B.over=.7,k.add(B),w(B,Wr(2,7))),B.v0=S,B.jam=0)}let N=B=>{let H=B.parent()&&l.get(B.parent().handle);return!!H&&H!==D.seat&&H.half>.38};D.sight=(B,H)=>{let O={x:H[0]-B[0],y:H[1]-B[1],z:H[2]-B[2]},z=o.castRay(new i.Ray({x:B[0],y:B[1],z:B[2]},O),1,!0,void 0,void 0,void 0,T,N);return z?Math.max(.12,z.timeOfImpact-.08):1};function V(B,H){let O=B.body,z=O.translation(),[M,S,E]=t.basis({rot:Object.values(O.rotation())}),R=(B.r||B.hx)/2,F=(B.r||B.hy)/2,G=(B.r||B.hz)/2,J=Math.abs(M[1])*R+Math.abs(S[1])*F+Math.abs(E[1])*G;for(let Z=0;Z<8;Z++){let q=Z&1?R:-R,tt=Z&2?F:-F,j=Z&4?G:-G,$={x:z.x+M[0]*q+S[0]*tt+E[0]*j,y:z.y+M[1]*q+S[1]*tt+E[1]*j,z:z.z+M[2]*q+S[2]*tt+E[2]*j},st=Gl((s-$.y+J)/(2*J),0,1);if(!st)continue;let at=O.velocityAtPoint($),ot=B.mass/8,mt=st*B.vol/8*1e3*t.g,ft=Math.min(.12,9*H*Math.sqrt(st));O.applyImpulseAtPoint({x:-at.x*ot*ft*.2,y:Math.min(mt,ot*t.g*8)*H-at.y*ot*ft,z:-at.z*ot*ft*.2},$,!0)}}D.go=(B,H,O)=>{let z=Math.max(1,Math.round(O/$p)),M=O/z,S={land:0,hit:0};o.timestep=M,D.push=0;for(let E=0;E<z;E++){let R=T.translation(),F=T.linvel(),G=F.x,J=F.y,Z=F.z,q=D.drive?0:Math.hypot(H.x,H.z),tt=q>.1?I(H.x/q,H.z/q):null;D.touch=tt,tt&&!c&&L(tt,F,H,q,M);for(let $ of k)($.over-=M)<=0&&(k.delete($),w($,nm));let j=r.push/r.mass*M;if(D.drive)D.drive(M);else if(c){H.kick&&!E&&(G+=H.kick[0],J+=H.kick[1],Z+=H.kick[2]);let $=1-Math.exp(-M*H.soft),st=(H.x-G)*$,at=(H.y-J)*$,ot=(H.z-Z)*$;if(tt){let mt=Math.hypot(st,at,ot),ft=mt>j?j/mt:1;st*=ft,at*=ft,ot*=ft,D.push=Math.min(mt,j)/M*r.mass}G+=st,J+=at,Z+=ot}else{D.off-=M,H.up&&!E&&(D.on&&D.on.body.applyImpulseAtPoint({x:0,y:-r.mass*H.up,z:0},{x:R.x,y:R.y-g,z:R.z},!0),J=H.up+Math.max(0,J*.6),D.ground=!1,D.on=null,D.off=.12);let $=R.y-g,st=W(R,D.ground?r.stick:.03);D.off>0&&st&&st.y<$+.08&&(st=null);let at=0,ot=0;if(st&&(D.ground||J<=.5+Math.max(0,-(st.n.x*G+st.n.z*Z)/st.n.y))&&st.n.y>.35){D.ground||(S.land=Math.max(S.land,-J),st.b&&st.o.applyImpulseAtPoint({x:0,y:r.mass*Math.min(0,J),z:0},{x:R.x,y:st.y,z:R.z},!0),D.ground=!0,J=0),D.n=st.n,D.on=st.b;let et=0;if(st.o&&!st.o.isFixed()){let Gt=st.o.velocityAtPoint({x:R.x,y:st.y,z:R.z});at=Gt.x,et=Gt.y,ot=Gt.z}let Ct=Gl(-(st.n.x*(G-at)+st.n.z*(Z-ot))/st.n.y,-12,12),Pt=Gl((st.y-$)*900+(Ct+et-J)*60,e==="bike"?-t.g:-90,160);J+=Pt*M,st.b&&st.o.applyImpulseAtPoint({x:0,y:-r.mass*Gl(Pt+t.g,0,30)*M,z:0},{x:R.x,y:st.y,z:R.z},!0)}else D.ground=!1,D.on=null,D.n={x:0,y:1,z:0},J-=t.g*M,H.cut&&J>1.6&&(J-=14*M);let mt=H.x+at-G,ft=H.z+ot-Z,vt=Math.hypot(mt,ft),Dt=tt?Math.min(j,H.acc*M):(D.ground?H.acc:H.air)*M,Ft=vt>Dt?Dt/vt:1;tt&&(D.push=Math.min(vt,Dt)/M*r.mass),G+=mt*Ft,Z+=ft*Ft}D.drive||T.setLinvel({x:G,y:J,z:Z},!0),D.on&&D.on.body&&D.on.body.wakeUp();for(let $ of v){let st=$[0](D.time+M),at=$[1];if(!st||!at){at&&o.removeRigidBody(at),$[1]=st?_(st):null;continue}at.setNextKinematicTranslation({x:st.x,y:st.y+st.hy,z:st.z}),at.setNextKinematicRotation(u(st.yaw||0))}for(let $ of t.props){let st=$.body;st.isSleeping()||(!c&&s!=null&&st.translation().y-$.R<s&&V($,M),$.was=st.linvel())}if(o.step(),D.time+=M,tt&&!c&&tt.mass<=6){let $=T.linvel(),st=H.x/q,at=H.z/q,ot=G*st+Z*at,mt=ot*r.mass/(r.mass+tt.mass)-j,ft=$.x*st+$.z*at;ot>0&&ft<mt&&!P()&&T.setLinvel({x:$.x+st*(mt-ft),y:Math.min($.y,Math.max(J,0)),z:$.z+at*(mt-ft)},!0)}for(let $ of t.props){let st=$.body;if(st.isSleeping())continue;let at=st.translation(),ot=st.rotation(),mt=st.linvel();$.c[0]=at.x,$.c[1]=at.y,$.c[2]=at.z,$.rot=[ot.x,ot.y,ot.z,ot.w];let ft=Math.hypot(mt.x-$.was.x,mt.y-$.was.y+t.g*M,mt.z-$.was.z);ft>.5&&Math.hypot(at.x-B.x,at.z-B.z)<14&&(S.hit=Math.max(S.hit,ft)),(at.y<-90||!Number.isFinite(at.y))&&D.back($)}}return X(B),S};let X=B=>{let H=T.translation(),O=T.linvel();B.x=H.x,B.y=H.y-g,B.z=H.z,B.vx=O.x,B.vy=O.y,B.vz=O.z,B.air=!c&&!D.ground};return D.move=(B,H)=>{T.setTranslation({x:B.x,y:B.y+g,z:B.z},!0),H&&(T.setLinvel({x:0,y:0,z:0},!0),D.ground=!1,D.off=0,D.on=null)},D.back=B=>{let{c:H,rot:O}=B.home;B.c=H.slice(),B.rot=O.slice(),B.body.setTranslation({x:H[0],y:H[1],z:H[2]},!0),B.body.setRotation({x:O[0],y:O[1],z:O[2],w:O[3]},!0),B.body.setLinvel({x:0,y:0,z:0},!0),B.body.setAngvel({x:0,y:0,z:0},!0)},D.body=B=>{r.mass=B.mass+(e==="bike"?10:0),r.push=im[e].push*B.mass*B.power/55,b.setMass(r.mass)},D.mass=()=>r.mass,D.free=()=>{for(let B of t.props)B.body=null;o.free()},D}var Ki=(i,t,e)=>Math.max(t,Math.min(e,i)),Zo=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e},N_={real:()=>Ku(!1),tria:Yp,athlon:qp,home:()=>Ku(!0)},z_={run:1.9,bike:3.4,swim:3};function rm(i,t){let e=N_[i]();k0(e,i==="home");let n=e.start,s={mode:e.mode,x:n.x,y:n.y,z:n.z,yaw:n.yaw,v:0,vx:0,vy:0,vz:0,air:!1,slope:0,bank:0,pitch:0,tilt:0,dash:!1,joy:0,coast:!0,acc:0,warm:0,buf:0,coy:0,was:!1,boost:0,cool:0,safe:[n.x,n.y,n.z],safeT:0};return{k:i,w:e,ev:[],t:0,over:!1,b:s,man:{acc:1,top:1,jump:1},space:sm(t,e.P,e.mode,n,e.water)}}function tf(i,t){i.space.body(t);let e=Ki(t.power,.7,1.4);i.man={acc:e,top:e**.3,jump:e**.2}}var Vn=(i,t,e)=>i.ev.push({type:t,v:e});function ef(i,t,e){i.buf=t.hold&&!i.was?.14:i.buf-e,i.was=!!t.hold}function nf(i,t){let e=i.b,n=i.w,s=e.x,r=e.y,o=e.z;if(n.bound(e),e.mode!=="swim"&&(!e.air&&e.y>.35&&(e.safeT+=t)>.4&&(e.safeT=0,e.safe=e.next||e.safe,e.next=[e.x,e.y,e.z]),n.water!=null&&e.y<n.water-.3||e.y<-60)){Vn(i,"splash",{x:e.x,y:n.water,z:e.z}),[e.x,e.y,e.z]=e.safe,e.y+=.05,e.next=null,e.vx=e.vy=e.vz=e.v=0,e.air=!1,i.space.move(e,!0);return}(e.x!==s||e.y!==r||e.z!==o)&&i.space.move(e)}var sf=(i,t)=>{t.land>.8&&Vn(i,"land",t.land),t.hit>0&&Vn(i,"bump",t.hit)};function F_(i,t,e){let n=i.b,s=i.w.P,r=Math.min(1,Math.hypot(t.x,t.z));ef(n,t,e),n.warm=Ki(n.warm+(r>.8&&n.v>4?e/2.5:-e/.6),0,1),n.dash=n.warm>.9;let o=(5.4+1.3*n.warm)*i.man.top;n.coy=n.air?n.coy-e:.12;let a=0;n.buf>0&&n.coy>0&&(a=4.8*i.man.jump,n.buf=n.coy=0,Vn(i,"jump")),sf(i,i.space.go(n,{x:t.x*o,z:t.z*o,acc:22*i.man.acc,air:7,up:a,cut:!t.hold},e));let l=Math.hypot(n.vx,n.vz),c=n.yaw;n.acc+=((l-n.v)/e-n.acc)*Math.min(1,e*8),n.v=l;let h=r>.1&&l<1?Math.atan2(t.x,t.z):l>.3?Math.atan2(n.vx,n.vz):n.yaw;n.yaw+=Zo(n.yaw,h)*Math.min(1,e*12),n.bank+=(Ki(Zo(c,n.yaw)/e*l*.012,-.22,.22)-n.bank)*Math.min(1,e*8);let f=Math.sin(n.yaw),u=Math.cos(n.yaw);n.slope+=((s.at(n.x+f,n.z+u)-s.at(n.x-f,n.z-u))/2-n.slope)*Math.min(1,e*6),nf(i,e)}function U_(i,t,e){let n=i.b,s=i.w,r=s.P,o=Math.min(1,Math.hypot(t.x,t.z));ef(n,t,e),n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let a=0,l=0;if(o>.1){a=Zo(n.yaw,Math.atan2(t.x,t.z));let g=(n.air?.8:1)*(3.4-Math.min(1.4,n.v*.12)),T=Ki(a*5,-g,g)*e;n.yaw+=T,l=T/e*n.v*.055}n.bank+=(Ki(l,-.55,.55)-n.bank)*Math.min(1,e*7);let c=(n.boost>0?15:10.5)*i.man.top,h=o*c*(Math.abs(a)>1.2?.35:1);n.coast=o<.1,n.air||(n.v+=Ki(h-n.v,(n.coast?-2.5:-9)*e,(n.boost>0?14:5.5*i.man.acc)*e)-n.slope*r.g*.32*e,n.v=Ki(n.v,0,18));let f=0;n.buf>0&&!n.air&&(f=3.6*i.man.jump,n.buf=0,Vn(i,"jump"));let u=Math.sin(n.yaw),p=Math.cos(n.yaw),m=n.v;sf(i,i.space.go(n,{x:u*n.v,z:p*n.v,acc:45,air:3,up:f},e));let _=n.vx*u+n.vz*p;_<n.v*.6&&(m>5&&Vn(i,"bump",m),n.v=Math.max(o>.1?1.2:0,_));let v=(r.floor(n.x+u*.6,n.z+p*.6,n.y)-r.floor(n.x-u*.6,n.z-p*.6,n.y))/1.2;n.slope+=((n.air?0:Ki(v,-1,1))-n.slope)*Math.min(1,e*9);let d=n.air?Math.atan2(n.vy,Math.max(4,n.v))*.5:Math.atan(n.slope);n.tilt+=(d-n.tilt)*Math.min(1,e*8),(s.rings||[]).forEach(g=>{n.boost<1&&Math.hypot(g.x-n.x,g.z-n.z)<g.r+.6&&Math.abs(n.y+.8-g.y)<g.r&&(n.boost=1.6,g.hit=i.t,Vn(i,"ring",g))}),nf(i,e)}function O_(i,t,e){let n=i.b,s=Math.min(1,Math.hypot(t.x,t.y||0,t.z));ef(n,t,e),n.cool-=e,n.boost=Math.max(0,n.boost-e),n.dash=n.boost>0;let r=null;if(n.buf>0&&n.cool<=0){n.cool=.75,n.boost=.45,n.buf=0;let l=Math.cos(n.pitch);r=(s>.1?[t.x/s,(t.y||0)/s,t.z/s]:[Math.sin(n.yaw)*l,Math.sin(n.pitch),Math.cos(n.yaw)*l]).map(h=>h*4.2),Vn(i,"swish")}let o=3.7*i.man.top;sf(i,i.space.go(n,{x:t.x*o,y:(t.y||0)*o+(s>.1?0:.12),z:t.z*o,soft:s>.1?1.9:.9,kick:r},e)),nf(i,e);let a=Math.hypot(n.vx,n.vz);if(n.v=Math.hypot(a,n.vy),a>.25){let l=n.yaw;n.yaw+=Zo(n.yaw,Math.atan2(n.vx,n.vz))*Math.min(1,e*5),n.bank+=(Ki(Zo(l,n.yaw)/e*.25,-.5,.5)-n.bank)*Math.min(1,e*4)}n.pitch+=((n.v>.4?Math.atan2(n.vy,Math.max(.3,a)):0)-n.pitch)*Math.min(1,e*4)}var k_={run:F_,bike:U_,swim:O_};function rf(i,t,e,n){let s=i.b,r=i.w;if(i.t+=n,i.ride?G0(i,e,n):(k_[s.mode](i,e,n),i.echo&&z0(i,e,n)),s.joy=Math.max(0,s.joy-n),i.over)return;if(i.ride){let l=r.lights.findIndex((c,h)=>!t.lit.includes(h)&&c.awake!==!1&&Math.hypot(c.x-s.x,c.y-s.y,c.z-s.z)<7);l>=0&&i.told!==l&&(i.told=l,Vn(i,"walk",l)),l<0&&(i.told=null);return}r.lights.forEach((l,c)=>{if(t.lit.includes(c)||l.awake===!1)return;(l.float?Math.hypot(l.x-s.x,l.y-s.y,l.z-s.z):Math.abs(l.y-s.y)<2.5?Math.hypot(l.x-s.x,l.z-s.z):99)<z_[s.mode]&&Kp(t,c)&&(s.joy=2.5,Vn(i,"light",c),t.lit.length===kl(t)&&Vn(i,"open"))});let o=r.gate,a=Math.hypot(o.x-s.x,o.up?o.y-s.y:0,o.z-s.z);a<o.r*.9&&Math.abs(o.y-s.y)<4?Hl(t)?(i.over=!0,Vn(i,"gate")):i.near||(i.near=!0,Vn(i,"shut",kl(t)-t.lit.length)):a>o.r+3&&(i.near=!1)}function om(i,t){let e=null,n=1e9;return i.w.lights.forEach((s,r)=>{if(t.lit.includes(r))return;let o=Math.hypot(s.x-i.b.x,s.z-i.b.z);o<n&&(n=o,e={x:s.x,y:s.y+(s.float?0:1.2),z:s.z,n:r})}),e||of(i)}function of(i){let t=i.w.gate;return{x:t.x,y:t.y+(t.up?0:1.6),z:t.z,n:-1}}var af=["real","tria","home"];var cf=i=>({v:1,who:i,night:1,t:0,limit:!0,at:"real",open:["tria"],lit:{tria:[]},seen:!1,met:!1,end:!1}),am=i=>af[af.indexOf(i)+1]||null,Yr=i=>af.reduce((t,e)=>t+(i.lit[e]||[]).length,0);function lf(i){return i.open.includes("home")||Yr(i)<1?!1:(i.open.push("home"),!0)}function hf(i,t){return i.end||!i.open.includes(t)?!1:(i.at=t,!0)}function cm(i,t){return i.end||i.at!=="tria"?!1:(i.t+=t,i.limit&&i.t>=900)}function Vl(i){i.night++,i.t=0,i.at="tria",i.end=!1}function lm(i){i.end=!0,i.met=!0}var hm=i=>i.at==="home"?1:i.limit?Math.min(1,i.t/900):0;function um(i,t){let e=cf(t);if(!i||i.v!==1)return e;let n=s=>Array.isArray(s)?[...new Set(s.filter(r=>Number.isInteger(r)&&r>=0&&r<3))]:[];for(let s in e.lit)e.lit[s]=n(i.lit&&i.lit[s]);lf(e);for(let s in e.lit)e.open.includes(s)||(e.lit[s]=[]);return i.night>0&&(e.night=Math.floor(i.night)),i.t>0&&i.t<900&&(e.t=i.t),e.limit=i.limit!==!1,e.open.includes(i.at)&&(e.at=i.at),e.met=!!i.met,e.seen=!!i.seen,e.end=!!i.end&&e.open.includes("home"),e}var fm={partner:"ren",start:[{who:"ren",text:"\u898B\u3066\u3001\u30A2\u30A4\u30B9\u5F53\u305F\u3063\u305F\u3002\u4EBA\u751F\u521D"},{who:"nagi",text:"\u304A\u3081\u3067\u3068\u3046"},{who:"ren",text:"\u3046\u3059\u3044\uFF01\u3000\u3082\u3063\u3068\u3073\u3063\u304F\u308A\u3057\u3066\u3088"},{who:"nagi",text:"\u3057\u3066\u308B\u3002\u9854\u306B\u51FA\u3066\u306A\u3044\u3060\u3051"},{who:"ren",text:"\u3042\u3001\u305D\u3046\u3060\u3002\u5F15\u3063\u8D8A\u305D\u3046\u304B\u306A\u3068\u601D\u3063\u3066\u3066\u3002\u4ED5\u4E8B\u5834\u306E\u8FD1\u304F\u306B"},{who:"nagi",text:"\u3044\u3044\u3068\u601D\u3046"},{who:"ren",text:"\u65E9\u3063\u3002\u2026\u2026\u3058\u3083\u3001\u3042\u3057\u305F\u3082\u59CB\u767A\u3060\u304B\u3089\u3002\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u304A\u3084\u3059\u307F"},{who:"nagi",text:"\u2026\u2026\u3048\u3001\u30A2\u30A4\u30B9\u5F53\u305F\u3063\u305F\u306E\uFF1F\u3000\u3059\u3054\u3044"}],hint:"\u901A\u308A\u3059\u304E\u305F\u3089\u3001\u3046\u3057\u308D\u3092\u898B\u3066\u307F\u3088\u3046",real:{gate:"\u2026\u2026\u306D\u3080\u3044\u3002\u8FD4\u4E8B\u3001\u307E\u3060\u6B8B\u3063\u3066\u308B\u6C17\u304C\u3059\u308B"},tria:{enter:"\u540C\u3058\u753A\u3060\u3002\u76F4\u3057\u305F\u3042\u3068\u304C\u3001\u5149\u3063\u3066\u308B",wake:["\u3053\u306E\u30D9\u30F3\u30C1\u3001\u5EA7\u308B\u3068\u5149\u308B\u3093\u3060","\u7B11\u3044\u58F0\u304C\u3059\u308B\u3002\u2026\u2026\u79C1\u306E\u58F0\u3060","\u8DB3\u3042\u3068\u304C\u5149\u3063\u3066\u308B\u3002\u4E8C\u4EBA\u5206\u3042\u308B"],recall:["\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u65E9\u3059\u304E\u305F\u304B\u306A","\u72AC\u3092\u8FFD\u3044\u304B\u3051\u3066\u3001\u8FFD\u3044\u304B\u3051\u3089\u308C\u305F\u8A71\u3060","\u30EC\u30F3\u3001\u8D70\u308A\u306A\u304C\u3089\u6B4C\u3046\u3093\u3060\u3088\u306D"],lit:["\u3044\u3064\u884C\u304F\u306E\u304B\u3001\u805E\u3051\u3070\u3088\u304B\u3063\u305F","\u3042\u306E\u8A71\u3001\u5E30\u3063\u3066\u304B\u3089\u7B11\u3063\u305F\u3093\u3060\u3063\u305F","\u30EC\u30F3\u3068\u8D70\u308B\u306E\u3001\u597D\u304D\u306A\u3093\u3060\u306A\u3001\u79C1"],chat:[[{who:"town",text:"\u305D\u306E\u30D9\u30F3\u30C1\u3001\u4E09\u56DE\u76F4\u3057\u305F\u3002\u56DB\u56DE\u76EE\u3082\u76F4\u3059\u3088"},{who:"nagi",text:"\u5EA7\u308A\u3054\u3053\u3061\u3001\u3044\u3044\u3067\u3059"}],[{who:"town",text:"\u3044\u307E\u3001\u3060\u308C\u304B\u7B11\u3063\u305F\uFF1F"},{who:"nagi",text:"\u79C1\u3067\u3059\u3002\u3053\u306E\u524D\u306E\u5206\u304C\u3001\u3044\u307E\u5C4A\u3044\u3066"}],[{who:"town",text:"\u8DB3\u3042\u3068\u304C\u5149\u308B\u306E\u306F\u3044\u3044\u3051\u3069\u3001\u305D\u3046\u3058\u304C\u5927\u5909\u3067\u306D"},{who:"nagi",text:"\u3059\u307F\u307E\u305B\u3093\u3002\u624B\u4F1D\u3044\u307E\u3059"}]],open:"\u79C1\u3001\u3044\u3064\u3082\u4E09\u65E5\u304A\u304F\u308C\u308B\u3093\u3060\u3088\u306D"},mayoi:["\u8FF7\u3063\u305F\u306E\uFF1F\u3000\u3044\u3063\u3057\u3087\u306B\u884C\u3053\u3046","\u6025\u304C\u306A\u304F\u3066\u3044\u3044\u3088\u3002\u79C1\u3082\u304A\u305D\u3044\u304B\u3089","\u7740\u3044\u305F\u306D\u3002\u3053\u3053\u3001\u3044\u3044\u6240\u3060\u306D"],home:{wake:["\u2026\u2026\u5922\u304B\u3002\u3042\u308C\u3001\u79C1\u3001\u3055\u307F\u3057\u3044\u306E\u304B","\u4ECA\u5EA6\u306F\u3001\u4E09\u65E5\u305F\u3064\u524D\u306B\u8A00\u304A\u3046"],enter:"\u5922\u307F\u305F\u3044\u306B\u306F\u5149\u3089\u306A\u3044\u304B\u3089\u3001\u81EA\u5206\u3067\u8A00\u304A\u3046"},meet:[{who:"ren",text:"\u3048\u3001\u30CA\u30AE\uFF1F\u3000\u65E9\u3063\u3002\u307E\u3060\u59CB\u767A\u306E\u524D\u3060\u3088"},{who:"nagi",text:"\u5F15\u3063\u8D8A\u3057\u306E\u8A71\u3002\u7D9A\u304D\u304C\u3042\u3063\u3066"}],words:{first:"\u300C\u3044\u3044\u3068\u601D\u3046\u300D\u3001\u65E9\u3059\u304E\u305F\u3002\u8A00\u3044\u76F4\u3057\u3066\u3044\u3044\uFF1F",tria:["\u3044\u3064\u5F15\u3063\u8D8A\u3059\u306E\u304B\u3001\u805E\u304F\u306E\u5FD8\u308C\u3066\u305F","\u72AC\u306E\u8A71\u306D\u3001\u5E30\u3063\u3066\u304B\u3089\u4E00\u4EBA\u3067\u7B11\u3063\u305F\u3002\u307E\u305F\u805E\u304D\u305F\u3044","\u3044\u3063\u3057\u3087\u306B\u8D70\u3063\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3002\u307E\u305F\u8D70\u308A\u305F\u3044"],last:"\u5F15\u3063\u8D8A\u3057\u305F\u3089\u3001\u3061\u3087\u3063\u3068\u3055\u307F\u3057\u3044"},reply:{few:[{who:"ren",text:"\u305D\u308C\u3001\u3044\u307E\u8A00\u3046\uFF1F\u3000\u3082\u3046\u96FB\u8ECA\u3001\u6765\u308B\u3088"},{who:"nagi",text:"\u3044\u307E\u3001\u5C4A\u3044\u305F\u304B\u3089"},{who:"ren",text:"\u5B85\u914D\u4FBF\u307F\u305F\u3044\u306B\u8A00\u3046\u306D"},{who:"ren",text:"\u5F15\u3063\u8D8A\u3057\u3001\u307E\u3060\u6C7A\u3081\u3066\u306A\u3044\u3088\u3002\u307E\u305F\u8A71\u305D"}],many:[{who:"ren",text:"\u5F85\u3063\u3066\u5F85\u3063\u3066\u3002\u305D\u3093\u306A\u306B\u5165\u3063\u3066\u305F\u306E\uFF1F"},{who:"nagi",text:"\u9854\u306B\u51FA\u3066\u306A\u3044\u3060\u3051"},{who:"ren",text:"\u51FA\u3057\u3066\u3088\u3002\u5E73\u6C17\u306A\u306E\u304B\u3068\u601D\u3046\u3058\u3083\u3093"},{who:"nagi",text:"\u304A\u305D\u304F\u3066\u3082\u3044\u3044\uFF1F"},{who:"ren",text:"\u3044\u3044\u3088\u3002\u3042\u3068\u304B\u3089\u3067\u3082\u3001\u8A00\u3063\u3066"}],all:[{who:"ren",text:"\u2026\u2026\u96FB\u8ECA\u3001\u4E00\u672C\u3042\u3068\u306B\u3059\u308B"},{who:"nagi",text:"\u4ED5\u4E8B\u306F\uFF1F"},{who:"ren",text:"\u9593\u306B\u5408\u3046\u3002\u2026\u2026\u305F\u3076\u3093"},{who:"ren",text:"\u5F53\u305F\u308A\u306E\u68D2\u3001\u307E\u3060\u3042\u308B\u3093\u3060\u3002\u5E30\u308A\u306B\u534A\u5206\u3053\u3057\u3088"},{who:"nagi",text:"\u3046\u3093\u3002\u3044\u307E\u3001\u3059\u3054\u304F\u3046\u308C\u3057\u3044\u9854\u3057\u3066\u308B"},{who:"ren",text:"\u3057\u3066\u306A\u3044\u3088\u3002\u2026\u2026\u72AC\u306E\u8A71\u3001\u3059\u308B\uFF1F\u3000\u524D\u3068\u540C\u3058\u3060\u3051\u3069"},{who:"nagi",text:"\u540C\u3058\u306E\u304C\u3044\u3044"},{who:"ren",text:"\u3048\u3063\u3068\u306D\u3001\u5DDD\u306E\u6A2A\u3092\u8D70\u3063\u3066\u305F\u3089\u3001\u72AC\u304C\u3044\u3066\u3055"}]},late:[{who:"ren",text:"\u3051\u3055\u3001\u8D70\u3063\u3066\u304F\u308B\u30CA\u30AE\u304C\u3001\u7A93\u304B\u3089\u898B\u3048\u305F"},{who:"ren",text:"\u90E8\u5C4B\u3001\u3072\u3068\u3064\u898B\u3066\u304D\u305F\u3088\u3002\u65E5\u5F53\u305F\u308A\u306F\u3088\u304B\u3063\u305F"},{who:"ren",text:"\u5F53\u305F\u308A\u306E\u68D2\u3001\u3082\u3063\u305F\u3044\u306A\u304F\u3066\u3001\u307E\u3060\u6301\u3063\u3066\u308B"},{who:"ren",text:"\u6821\u5EAD\u3067\u4E00\u4EBA\u3067\u6B4C\u3063\u3066\u305F\u3089\u3001\u732B\u304C\u5E30\u3063\u3066\u3044\u3063\u305F"},{who:"ren",text:"\u3042\u3057\u305F\u3082\u59CB\u767A\u306B\u4E57\u308B\u3088\u3002\u3044\u3064\u3082\u306E\u30D9\u30F3\u30C1\u306B\u3044\u308B"}],end:"\u5E30\u308A\u9053\u3001\u30CA\u30AE\u306F\u72AC\u306E\u8A71\u3067\u7B11\u3063\u305F\u3002\u4ECA\u5EA6\u306F\u3001\u305D\u306E\u65E5\u306E\u3046\u3061\u306B\u3002"};var Rn={nagi:fm},Xl=["nagi","ren","kaya"];function dm(i){let t=Rn[i.who],e=s=>({who:i.who,text:s}),n=i.lit.tria.slice().sort();return[...t.meet,e(t.words.first),...n.map(s=>e(t.words.tria[s])),e(t.words.last),...t.reply[["few","few","many","all"][n.length]]]}var pm=i=>{let t=Rn[i.who].late;return t[Math.min(i.night,t.length)-1]};var Wl={run:13,bike:20,swim:13},mm={run:7,bike:10,swim:7},G_={run:3.5,bike:6,swim:3.5},qs=(i,t)=>i.float?Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z):Math.hypot(i.x-t.x,i.z-t.z,Math.max(0,Math.abs(i.y-t.y)-2)),V_={nagi:(i,t,e)=>{let n=t.mode;return e<Wl[n]?i.min=Math.min(i.min,e):i.min>=mm[n]&&(i.min=1e9),i.min<mm[n]&&e>i.min+G_[n]}};function X_(i,t){i.lights.forEach((e,n)=>{e.awake=t.includes(n),e.wake=e.awake?1:0,e.min=1e9,e.far=0,e.back=!1})}function gm(i,t,e,n){let s=i.w;if(e.lit[n])t.lit=e.lit[n];else{let r=s.meet||{x:146,z:206,yaw:Math.PI};s.lights=[],t.free=!0,s.gate={x:r.x,y:r.y==null?s.P.at(r.x,r.z):r.y,z:r.z,yaw:r.yaw,r:2.4,hide:!0}}X_(s,t.lit)}function xm(i,t,e,n){let s={wake:-1,recall:-1};return t.w.lights.forEach((r,o)=>{if(!r.awake&&(e.lit.includes(o)||V_[i](r,t.b,qs(r,t.b))))r.awake=!0,e.lit.includes(o)||(s.wake=o);else if(r.awake&&!r.back&&!e.lit.includes(o)){let a=qs(r,t.b);r.far=Math.max(r.far,a),a<r.far-2&&(r.back=!0,s.recall=o)}r.wake+=((r.awake?1:0)-r.wake)*Math.min(1,n*2.2)}),s}var ym=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),uf=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),W_={real:{bg:"#c98f8a",top:"#5f86c4",light:{sun:[.8,.28,.4],c:[.6,.42,.3],sky:[.56,.54,.62],gnd:[.36,.33,.38]}},tria:{bg:"#ffd9b0",top:"#f0a070",light:{sun:[.85,.26,.35],c:[.62,.42,.24],sky:[.64,.58,.58],gnd:[.5,.44,.42]}},athlon:{bg:"#2f7f95",top:"#ffd9a0",light:{sun:[.3,.9,.3],c:[.62,.56,.42],sky:[.6,.72,.74],gnd:[.3,.38,.46]}}};function vm(i,t,e){let n=W_[i],s=t.bg.slice(),r=t.top.slice();return o=>{if(!n)return e;let a=Math.pow(o,1.7),l={};t.bg=uf(s,ym(n.bg),a),t.top=uf(r,ym(n.top),a);for(let c in n.light)l[c]=uf(e[c],n.light[c],a);return l}}var Mm={nagi:{line:"B",job:"\u30E1\u30FC\u30B8",power:"echo"},ren:{line:"G",job:"\u30B9\u30AB\u30A6\u30C8",power:"hold"},kaya:{line:"R",job:"\u30CA\u30A4\u30C8",power:"tie"}},_m=["yuna","mata","kagami"];var ff=127.27272727272727,bm="\u30D4\u30A2\u30CE\u306E\u97F3\uFF1ASalamander Grand Piano\uFF08Alexander Holm\u3001CC BY 3.0\uFF09",O3=[["\u306F\u3058\u307E\u308A",0],["\u6CF3\u3050",4],["\u3053\u3050",12],["\u305F\u3081",20],["\u8D70\u308B",24],["\u606F\u3064\u304E",40],["\u91CD\u306A\u308B",48],["\u982D\u3078\u3082\u3069\u308B",66]].map(([i,t])=>({name:i,bar:t,at:t*4*60/132})),wm=.1;function Am(i,t,e={}){let n=(e.dir||"")+(e.file||"main.mp3"),s=i.createGain();s.gain.value=.5,s.connect(t||i.destination);let r=null,o=null,a=0,l=null,c=0,h=()=>r||(r=fetch(n).then(u=>{if(!u.ok)throw new Error(n+" "+u.status);return u.arrayBuffer()}).then(u=>new Promise((p,m)=>i.decodeAudioData(u,p,m))).then(u=>{let p=u.getChannelData(0),m=0,_=0;for(let v=0;v<u.sampleRate*.25;v++){let d=Math.abs(p[v]);d>_&&(_=d,m=v)}a=m/u.sampleRate+.45-5e-4,o=u}).catch(u=>{throw r=null,u})),f=(u,p)=>{let m=i.currentTime;u.g.gain.cancelScheduledValues(m),u.g.gain.setTargetAtTime(0,m,p/3),u.s.stop(m+p*2)};return{load:h,async play(u=0,p=.05){let m=++c;if(await h(),m!==c)return;l&&f(l,.15);let _=i.createBufferSource(),v=i.createGain(),d=i.currentTime+.02;u=Math.max(0,u)%ff,_.buffer=o,_.loop=!0,_.loopStart=a+wm,_.loopEnd=a+wm+ff,_.connect(v),v.connect(s),v.gain.setValueAtTime(0,d),v.gain.linearRampToValueAtTime(1,d+p),_.start(d,a+u),l={s:_,g:v,t:d,at:u}},stop(u=.8){c++,l&&(f(l,u),l=null)},volume(u,p=.3){s.gain.setTargetAtTime(u,i.currentTime,p/3)},get now(){return l?(l.at+Math.max(0,i.currentTime-l.t))%ff:null}}}var Y_={real:[146.8,220,261.6,329.6],tria:[196,246.9,293.7,440],athlon:[110,164.8,246.9,277.2],home:[174.6,220,261.6,392]},df={real:[420,.012],tria:[900,.022],athlon:[260,.045],home:[600,.016]};function Sm(){let i=null,t,e,n=null,s=!0,r="",o=null,a=!1,l=()=>{if(s)try{if(!i){i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain(),t.gain.value=.7;let _=i.createDynamicsCompressor();t.connect(_),_.connect(i.destination),e=i.createBuffer(1,i.sampleRate*2,i.sampleRate);let v=e.getChannelData(0),d=0;for(let g=0;g<v.length;g++)d=d*.6+(Math.random()*2-1)*.4,v[g]=d}i.resume()}catch{i=null}},c=()=>{o||(o=Am(i,t,{dir:"music/"})),a=!0,o.play(0,1.2).then(()=>{a?n&&n.ch.gain.setTargetAtTime(0,i.currentTime,.6):o.stop(.1)}).catch(()=>{})},h=()=>{if(a=!1,o&&o.stop(),n){let _=n;n=null,_.g.gain.setTargetAtTime(0,i.currentTime,.5),setTimeout(()=>_.all.forEach(v=>{try{v.stop()}catch{}}),2500)}},f=_=>{if(r=_,!i||!s)return;h();let v=i.createGain(),d=i.currentTime,g=[];v.gain.value=0,v.gain.setTargetAtTime(1,d,1.6),v.connect(t);let T=i.createBiquadFilter();T.type="lowpass",T.frequency.value=_==="athlon"?520:1300;let b=i.createGain();T.connect(b),b.connect(v),Y_[_].forEach((C,D)=>{for(let U of[-3,4]){let W=i.createOscillator(),P=i.createGain(),I=i.createOscillator(),k=i.createGain();W.type=D?"triangle":"sine",W.frequency.value=C/(D?1:2),W.detune.value=U,P.gain.value=.017,I.frequency.value=.05+D*.023+(U>0?.011:0),k.gain.value=.013,I.connect(k),k.connect(P.gain),W.connect(P),P.connect(T),W.start(),I.start(),g.push(W,I)}});let A=i.createBufferSource(),y=i.createBiquadFilter(),x=i.createGain();A.buffer=e,A.loop=!0,y.type="lowpass",y.frequency.value=df[_][0],x.gain.value=df[_][1],A.connect(y),y.connect(x),x.connect(v),A.start(),g.push(A),n={g:v,all:g,n:x,f:y,k:_,ch:b},c()},u=(_,v,d,g,T)=>{let b=i.currentTime+v,A=i.createOscillator(),y=i.createGain();A.type=T||"sine",A.frequency.value=_,y.gain.setValueAtTime(0,b),y.gain.linearRampToValueAtTime(g,b+.012),y.gain.exponentialRampToValueAtTime(1e-4,b+d),A.connect(y),y.connect(t),A.start(b),A.stop(b+d+.05)},p=(_,v,d,g)=>{let T=i.currentTime,b=i.createBufferSource(),A=i.createBiquadFilter(),y=i.createGain();b.buffer=e,b.playbackRate.value=.8+Math.random()*.4,A.type="bandpass",A.frequency.value=_,A.Q.value=g||.8,y.gain.setValueAtTime(d,T),y.gain.exponentialRampToValueAtTime(1e-4,T+v),b.connect(A),A.connect(y),y.connect(t),b.start(T,Math.random()),b.stop(T+v)},m=()=>i&&s&&i.state==="running";return{start:l,world:f,stop:h,get tune(){return o&&o.now},get on(){return s},set(_){s=_,_?(l(),r&&f(r)):i&&(h(),i.suspend())},hide(_){i&&(_?i.suspend():s&&i.resume())},speed(_){m()&&n&&n.n.gain.setTargetAtTime(df[n.k][1]*(1+_*.32),i.currentTime,.2)},step(_){m()&&p(170+Math.random()*60,.09,.1+_*.025,1.1)},jump(){m()&&p(520,.22,.1)},land(_){m()&&p(110,.2,Math.min(.5,.12+_*.04),.9)},bump(_){m()&&p(260+Math.random()*200,.12,Math.min(.4,.1+_*.04),2)},swish(){m()&&p(380,.7,.22,.5)},ring(){m()&&(p(1400,.7,.2,.6),u(587,0,.6,.06),u(880,.07,.7,.06))},lamp(_){if(!m())return;let v=[523.3,659.3,784,1046.5,1318.5];for(let d=0;d<=_+1;d++)u(v[d],d*.11,1.5,.12),u(v[d]*2,d*.11,.7,.03)},gate(){m()&&[261.6,392,523.3,659.3,784,1046.5].forEach((_,v)=>u(_,v*.09,2.2,.08,"triangle"))}}}var j_="vendor/rapier.js",xf=null,Vt=i=>document.getElementById(i),Lm="triathlon-worlds-v1",pf=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,J_=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ef={real:["\u73FE\u5B9F","\u753A\u3092\u8D70\u308B"],tria:["\u30C8\u30E9\u30A4\u30A2","\u5CF6\u3092\u81EA\u8EE2\u8ECA\u3067\u3053\u3050"],athlon:["\u30A2\u30B9\u30ED\u30F3","\u6D77\u3092\u6CF3\u3050"]},Js={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",nagi:"\u30CA\u30AE",ren:"\u30EC\u30F3",kaya:"\u30AB\u30E4",town:"\u753A\u306E\u4EBA"},Dm={run:["WASD \u304B\u77E2\u5370\u3067\u8D70\u308B\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u8D70\u308B\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],bike:["WASD \u304B\u77E2\u5370\u3067\u3053\u3050\u3002\u30B9\u30DA\u30FC\u30B9\u3067\u3068\u3076\u3002\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B","\u5DE6\u3092\u5F15\u304F\u3068\u3053\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u308B"],swim:["\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u5F15\u304F\u3068\u5411\u304D\u304C\u304B\u308F\u308A\u3001E \u3067\u4E0A\u3001Q \u3067\u4E0B","\u5DE6\u3092\u5F15\u304F\u3068\u3001\u898B\u3066\u3044\u308B\u65B9\u3078\u6CF3\u3050\u3002\u53F3\u3092\u5F15\u304F\u3068\u3001\u5411\u304D\u304C\u304B\u308F\u308B"]},ea=new URLSearchParams(location.search),Ye=j0(),Be=Sm(),pe={tab:"night",world:"real",who:"rina",sound:!0,nights:{}};try{Object.assign(pe,JSON.parse(localStorage.getItem(Lm))||{})}catch{}var K_=ea.has("dev")||ea.get("world")==="athlon";K_||delete Ef.athlon;ea.get("world")&&(pe.world=ea.get("world"),pe.tab="free");pe.tab!=="free"&&(pe.tab="night");(!pe.nights||typeof pe.nights!="object")&&(pe.nights={});Ef[pe.world]||(pe.world="real");(!Js[pe.who]||pe.who==="town")&&(pe.who="rina");var jl=()=>{try{localStorage.setItem(Lm,JSON.stringify(pe))}catch{}},Zn=null,Bm=null,Wt=null,xn=null,Qs=null,Ge="load",$o=0,yf=0,js=0,Tm={},St=null,Nm=null,ta=null,vf="",Mf=0,mf=0,gn=null,na=[],Jl=(i,t)=>{Vt("say").textContent=i,Vt("say").style.opacity=1,js=t||3},Zi=(i,t)=>{na=[],Jl(i,t)},mi=(i,t)=>{js>0?na.push([i,t]):Jl(i,t)},Yl=(i,t)=>{for(let e of Vt(i).children)e.setAttribute("aria-pressed",e.dataset.v===t)},Rf={night:"\u7720\u308B\u3068\u3001\u3082\u30461\u3064\u306E\u753A\u306B\u3044\u308B\u3002\u706F\u3092\u3068\u3082\u3057\u3066\u3001\u671D\u306E\u99C5\u3078\u3002",free:"\u7269\u306B\u3055\u308F\u308C\u308B\u4E16\u754C\u3092\u3001\u81EA\u7531\u306B\u52D5\u304D\u307E\u308F\u308B\u3002"};function $i(){Yl("worlds",pe.world),Yl("who",pe.who),Yl("tabs",pe.tab),Vt("snd").textContent=pe.sound?"\u97F3\u3042\u308A":"\u97F3\u306A\u3057",Vt("pnight").hidden=!St,Vt("pfree").hidden=!!St,Vt("back").textContent=St?"\u884C\u304D\u5148":"\u4E16\u754C\u3092\u3048\u3089\u3076",Ge!=="load"&&(Vt("go").textContent=Z_()),St&&(Yl("cast",St.who),Vt("limit").textContent=St.limit?`\u671D\u306E\u671F\u9650\uFF1A\u3042\u308A\uFF08${900/60}\u5206\u3067\u671D\uFF09`:"\u671D\u306E\u671F\u9650\uFF1A\u306A\u3057\uFF08\u671D\u306F\u6765\u306A\u3044\uFF09",Vt("limit").setAttribute("aria-pressed",!St.limit),Vt("again").hidden=!Yr(St)&&St.night===1,Vt("again").textContent="\u306F\u3058\u3081\u304B\u3089")}var Z_=()=>St?St.end?"\u6B21\u306E\u591C\u3078":Yr(St)||St.night>1||St.t>5?`${St.night}\u3064\u3081\u306E\u591C\u306E\u3064\u3065\u304D\u304B\u3089`:"\u591C\u3092\u306F\u3058\u3081\u308B":"\u3053\u306E\u4E16\u754C\u3078\u5165\u308B";function $_(i){let t=document.documentElement;t.style.setProperty("--bg",pf(i.bg)),t.style.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.style.setProperty("--lamp",pf(i.lamp)),t.style.setProperty("--glass",i.day?"rgb(255 255 255/.78)":"rgb(8 14 34/.66)"),t.style.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=pf(i.bg)}var zm=i=>Tm[i]||(Tm[i]=Bm.make(i)),qr=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z);function bs(){Wt&&Wt.space.free();let i=St?St.at:pe.world;xn=Zp(i),Wt=rm(i,xf),Qs&&tf(Wt,Qs.body),gn=null;let t=St?St.who:pe.who;i==="tria"&&(Mm[t]||{}).power==="echo"&&(Wt.echo=N0()),St&&(gm(Wt,xn,St,i),ta=null,vf=""),Zn.world(Wt),$_(Wt.w.pal),St&&(Nm=vm(i,Wt.w.pal,Zn.base(Wt.w)),Mf=0,i==="home"&&Cf(Wt.w.gate,Wt.w.gate.yaw)),Ye.reset(Wt.b),Vt("dots").innerHTML=Wt.w.lights.map(()=>"<i></i>").join(""),Fm()}function Cf(i,t,e){gn={id:e||Rn[St.who].partner,h:zm(e||Rn[St.who].partner),s:{mode:"run",x:i.x,y:i.y,z:i.z,yaw:t,v:0}},Zn.meet(gn.h)}var Pf=()=>{gn=null,Ye.mid=null,Zn.meet(null)};function _f(){Qs=zm(St?St.who:pe.who),Zn.setHero(Qs),Wt&&tf(Wt,Qs.body)}var Fm=()=>{[...Vt("dots").children].forEach((i,t)=>{i.className=(St?xn.lit.includes(t):t<xn.lit.length)?"on":""}),Vt("dots").setAttribute("aria-label",`\u3068\u3082\u3057\u305F\u706F ${xn.lit.length} / ${Wt.w.lights.length}`)},ts=()=>{St&&(pe.nights[St.who]=St),jl()};function Um(i){pe.tab=i,St=i==="night"?um(pe.nights[Xl[0]],Xl[0]):null}var wf=[],bf=null,Ql=0,Om=0;function Qr(i,t,e){Ge="talk",Jr.calm(),wf=i,Ql=-1,bf=t,Qr.each=e;for(let n of["bar","chips","act"])Vt(n).hidden=!0;Vt("ride").hidden=!0,Vt("say").style.opacity=0,na=[],js=0,Vt("talk").hidden=!1,km()}function km(){if(++Ql>=wf.length){Vt("talk").hidden=!0;let t=bf;bf=null,t();return}let i=wf[Ql];Vt("talk").children[0].textContent=Js[i.who],Vt("talk").children[1].textContent=i.text,Om=performance.now(),Qr.each&&Qr.each(Ql,i),Vt("talk").focus({preventScroll:!0})}Vt("talk").addEventListener("click",()=>{performance.now()-Om>200&&km()});function t2(i){Ge="cut",Jr.calm(),Vt("fade").className="on",setTimeout(()=>{i(),Vt("fade").className=""},480)}function If(i,t,e){Ge="card",Jr.calm();let n=Vt("card").firstElementChild;n.innerHTML=`<h2 id="ct">${i}</h2>${t}`+e.map((s,r)=>`<button class="${r?"":"main"}" ${s[3]===!1?"disabled":""}>${s[0]}${s[1]?`<span>${s[1]}</span>`:""}</button>`).join(""),[...n.querySelectorAll("button")].forEach((s,r)=>s.addEventListener("click",()=>{Vt("card").hidden=!0,e[r][2]()})),Vt("card").hidden=!1,n.querySelector("button:not(:disabled)").focus({preventScroll:!0})}var Kl=i=>{hf(St,i),ts(),t2(()=>{bs(),jr()})},Em={tria:"\u5922\u306E\u753A",home:"\u671D\u306E\u99C5"};function Hm(){If("\u884C\u304D\u5148","",[["\u3053\u3053\u306B\u3082\u3069\u308B","",jr],...Object.keys(Em).filter(i=>i!==St.at&&St.at!=="home").map(i=>{let t=St.open.includes(i);return[Em[i],t?`\u76EE\u3092\u3055\u307E\u3057\u3066\u3001${Js[Rn[St.who].partner]}\u306B\u4F1A\u3046`:"\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u3001\u76EE\u3092\u3055\u307E\u305B\u308B",()=>Kl(i),t]}),["\u984C\u306E\u753B\u9762\u3078","\u3053\u3053\u307E\u3067\u306E\u706F\u306F\u6B8B\u308B",()=>As()]])}function e2(){if(St.end&&Vl(St),ts(),St.at!=="real"){bs(),jr(),St.at==="tria"&&St.night>1&&Zi(`${St.night}\u3064\u3081\u306E\u591C`,3),mi(Dm[Wt.b.mode][Lf()],6);return}let i=Rn[St.who],t=Wt.b,e=Wt.w.gate,n=i.start.map(r=>r.who).lastIndexOf(i.partner);t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw-1.9,Wt.space.move(t,!0),Vm();let s={x:t.x+Math.sin(t.yaw)*1.7,z:t.z+Math.cos(t.yaw)*1.7};s.y=Wt.w.P.floor(s.x,s.z,t.y+1),Gm(s,t.yaw+Math.PI),Qr([...i.start,{who:St.who,text:i.real.gate}],()=>{hf(St,"tria"),ts(),bs(),jr(),Vt("fade").className=""},r=>{r===n+2&&(Ge="dark",Vt("fade").className="on",setTimeout(Pf,480))})}function Gm(i,t){Cf(i,t);let e=Wt.b;e.yaw=qr(e,i),Ye.reset(e),Ye.yaw=e.yaw+1.25,Ye.pitch=.04,Ye.mid={x:(e.x+i.x)/2,y:i.y,z:(e.z+i.z)/2},Vt("top").hidden=!0,document.body.className="play"}var Vm=()=>{pe.sound&&(Be.start(),Be.world(Wt.w.sound))};function n2(){let i=Rn[St.who],t=Wt.w.gate;Gm(t,qr(t,Wt.b)),Qr(dm(St),()=>{lm(St),ts();let e=Yr(St),n=e>=3;If("\u671D\u306B\u306A\u3063\u305F",`<p>${i.end}</p><p>\u5C4A\u3051\u305F\u8A00\u8449 ${e}\u3064</p>`,[n?["\u984C\u306E\u753B\u9762\u3078","",()=>As()]:["\u6B21\u306E\u591C\u3078","\u306E\u3053\u308A\u306E\u706F\u3092\u3055\u304C\u3059\u3002\u3044\u307E\u306E\u706F\u306F\u6B8B\u308B",()=>{Vl(St),Kl("tria")}],...n?[]:[["\u984C\u306E\u753B\u9762\u3078","",()=>As()]]])})}function i2(){let i=pm(St),t=Yr(St);Vl(St),ts(),Zl(!1),If("\u671D\u306B\u306A\u3063\u305F",`<p>\u5BDD\u574A\u3057\u305F\u3002\u59CB\u767A\u306F\u3001\u3082\u3046\u51FA\u305F\u3042\u3068\u3002</p><p class="mail"><b>${Js[i.who]}\u304B\u3089</b>${i.text}</p><p>${t?`\u3068\u3082\u3057\u305F\u706F${t}\u3064\u306F\u3001\u305D\u306E\u307E\u307E\u6B8B\u3063\u3066\u3044\u308B\u3002`:"\u307E\u305F\u3001\u5922\u306E\u7D9A\u304D\u3078\u3002"}</p>`,[[`${St.night}\u3064\u3081\u306E\u591C\u3078`,"",()=>Kl("tria")],["\u984C\u306E\u753B\u9762\u3078","",()=>As()]])}var Jr=K0({canvas:Vt("cv"),stick:Vt("stick"),button:Vt("act"),on:()=>Ge==="play",look:(i,t)=>Ye.look(i,t)}),Lf=()=>matchMedia("(pointer:coarse)").matches?1:0,Zl=i=>{for(let t of["bar","chips","act"])Vt(t).hidden=!i;Vt("ride").hidden=!0};function jr(){Vm();let i=Ge==="card";if(Ge="play",document.body.className="play",Vt("top").hidden=!0,Zl(!0),Vt("act").textContent=Xm(),document.activeElement.blur(),!i&&(Ye.reset(Wt.b),Zi(St&&St.at==="home"?`\u99C5\u3067\u3001${Js[Rn[St.who].partner]}\u304C\u5F85\u3063\u3066\u3044\u308B`:Dm[Wt.b.mode][Lf()],7),St&&St.at!=="real"&&!xn.lit.length)){let t=Rn[St.who][St.at];if(St.at==="home")for(let e of t.wake)mi(e,4);mi(t.enter,5),Wt.echo&&!St.seen&&(St.seen=!0,mi("\u7269\u306B\u8FD1\u3065\u304F\u3068\u62BC\u305B\u308B\u3002\u62BC\u3057\u305F\u529B\u306F\u3001\u5C11\u3057\u304A\u304F\u308C\u3066\u3001\u3082\u3046\u4E00\u5EA6\u3068\u3069\u304F",6))}}function As(i){Ge="top",Jr.calm(),Pf(),document.body.className="",Vt("top").hidden=!1,Zl(!1),Vt("say").style.opacity=0,na=[],Vt("lead").textContent=i||Rf[pe.tab],Be.stop&&Be.on&&s2(),bs(),$i(),Vt("go").focus({preventScroll:!0})}var s2=()=>{try{Be.stop()}catch{}},Xm=()=>Wt.ride?Wt.ride.K.act:Wt.b.mode==="swim"?"\u5F37\u304F\u304B\u304F":"\u3068\u3076",Wm=()=>{Ge==="play"&&V0(Wt)},Rm=null;Vt("ride").addEventListener("click",()=>{Wm(),Vt("ride").blur()});addEventListener("keydown",i=>{i.code==="KeyF"&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&Wm()});function r2(){let i=Lu(Wt),t=Wt.ride,e=t?t.off?"\u6B62\u307E\u308B\u2026":"\u304A\u308A\u308B":i?"\u306E\u308B":"",n=Xm();Vt("ride").hidden=!e,e&&Vt("ride").firstChild.data!==e&&(Vt("ride").firstChild.data=e),Vt("act").textContent!==n&&(Vt("act").textContent=n),i&&i!==Rm&&js<=0&&Jl(`${i.K.name}\u304C\u3042\u308B\u3002${Lf()?"\u300C\u306E\u308B\u300D":"F "}\u3067\u4E57\u308B`,3),Rm=i}var Cm={ride:i=>{Be.jump(),mi(i.ride==="scooter"?"\u5F15\u3044\u305F\u65B9\u3078\u9032\u3080\u3002\u968E\u6BB5\u306F\u306E\u307C\u308C\u306A\u3044":"\u81EA\u8EE2\u8ECA\u3054\u3068\u4E57\u3063\u305F\u3002\u6C34\u306E\u4E0A\u3082\u6E21\u308C\u308B",4)},noexit:()=>Zi("\u3053\u3053\u3067\u306F\u3001\u304A\u308A\u308B\u6240\u304C\u306A\u3044",3),walk:()=>mi("\u706F\u306F\u3001\u304A\u308A\u3066\u81EA\u5206\u306E\u8DB3\u3067\u3068\u3082\u3059",4),light:i=>{if(Fm(),Be.lamp(xn.lit.length),!St){Zi(`\u706F\u304C\u3068\u3082\u3063\u305F\u3002\u306E\u3053\u308A${Wt.w.lights.length-xn.lit.length}\u3064`);return}mi(Rn[St.who].tria.lit[i],4),ta={n:i,open:lf(St)},ts()},open:()=>{St||Zi("\u706F\u304C\u3068\u3082\u3063\u3066\u3001\u9580\u304C\u958B\u3044\u305F\u3002\u306E\u3053\u308A\u306E\u706F\u306F\u5BC4\u308A\u9053",5)},shut:()=>Zi("\u9580\u306F\u3001\u307E\u3060\u9589\u3058\u3066\u3044\u308B\u3002\u706F\u30921\u3064\u3068\u3082\u3059\u3068\u958B\u304F"),splash:()=>{Be.swish(),Zi("\u6D77\u306B\u843D\u3061\u305F\u3002\u3055\u3063\u304D\u306E\u5834\u6240\u3078\u3082\u3069\u308B",2)},push:i=>{Be.bump(i.no?9:4),i.no&&vf!=="heavy"&&(vf="heavy",mi("\u91CD\u3044\u3002\u304A\u304F\u308C\u3066\u5C4A\u304F\u529B\u3068\u3001\u3044\u3063\u3057\u3087\u306B\u62BC\u305B\u308C\u3070",4))},echo:i=>i.both?Be.gate():Be.ring(),jump:()=>Be.jump(),land:i=>Be.land(i),bump:i=>Be.bump(i),swish:()=>Be.swish(),ring:()=>Be.ring(),gate:()=>{if(Be.gate(),St){if(St.at==="home")n2();else{let i=am(St.at);Kl(i)}return}Ge="end",setTimeout(()=>As("\u9580\u3092\u304F\u3050\u3063\u305F\u3002\u3064\u304E\u306F\u3001\u3069\u306E\u4E16\u754C\u3078\u884C\u304F\uFF1F"),1400)}},Pm={x:0,y:0,z:0,hold:!1};function Af(i){$o+=i;let t=Wt.b;if(Ge==="play"){let e=Jr.read();t.mode!=="swim"&&e.qe&&Ye.look(-e.qe*1.9*i,0),rf(Wt,xn,Ye.steer(e,t.mode),i),Ye.step(t,e,i),St&&o2(i);for(let n of Wt.ev.splice(0))Cm[n.type]&&Cm[n.type](n.v);Be.speed(t.v),Ge==="play"&&r2()}else if(Ge==="talk"){let e=t.yaw;rf(Wt,xn,Pm,i),t.yaw=e,Ye.step(t,Pm,i),Wt.ev.length=0}if(Qs.set({...t,joy:t.joy>0},$o,i),gn&&gn.h.set(gn.s,$o,i),Ge==="play"&&Qs.hit&&t.mode==="run"&&!t.air&&Be.step(t.v),js>0&&(js-=i)<=0){let e=na.shift();e?Jl(...e):Vt("say").style.opacity=0}}function o2(i){let t=Rn[St.who],e=Wt.b,n=Wt.w.gate,s=Wt.ride?{wake:-1,recall:-1}:xm(St.who,Wt,xn,i);if(s.wake>=0&&(Be.ring(),Zi(t.tria.wake[s.wake],4)),s.recall>=0&&Zi(t.tria.recall[s.recall],4),ta&&js<=0){let{n:r,open:o}=ta,a=()=>{o&&(mi(t.tria.open,4),mi("\u671D\u3078\u3082\u3069\u308B\u9580\u304C\u958B\u3044\u305F\u3002\u300C\u884C\u304D\u5148\u300D\u304B\u3089\u3082\u3001\u76EE\u3092\u3055\u307E\u305B\u308B",5))};if(ta=null,gn&&!Wt.ride&&qs(Wt.w.lights[r],e)<9){l2(t.tria.chat[r],a);return}a()}(Mf-=i)<0&&(Mf=.5,Zn.light(Nm(hm(St))),Math.floor(St.t/5)!==Math.floor((St.t-.5)/5)&&ts(),St.at==="tria"&&a2(),mf=St.at!=="tria"||xn.lit.length||!Wt.w.lights.some(r=>!r.awake&&qs(r,e)<Wl[e.mode])?0:mf+.5,mf===7&&mi(t.hint,5)),cm(St,i)&&i2()}function a2(){let i=-1,t=75;if(Wt.w.lights.forEach((n,s)=>{let r=qs(n,Wt.b);r<t&&(t=r,i=s)}),i<0){gn&&Pf();return}let e=Wt.w.lights[i];if(!gn||gn.n!==i){let n=c2(e);Cf(n,qr(n,e),_m[i]),gn.n=i}t<14&&(gn.s.yaw=qr(gn.s,Wt.b))}var c2=i=>{let t=i.from[0],e=Math.atan2(t[0]-i.x,t[2]-i.z)+1.9,n=Wt.w.P,s={x:i.x+Math.sin(e)*2.6,z:i.z+Math.cos(e)*2.6};return s.y=n.floor(s.x,s.z,i.y+1),s};function l2(i,t){let e=Wt.b,n=gn.s;n.yaw=qr(n,e),Ye.mid={x:(e.x+n.x)/2,y:(e.y+n.y)/2,z:(e.z+n.z)/2},Ye.yaw=qr(e,n)+1.25,Ye.pitch=.04,Ye.k=1,Qr(i,()=>{Ye.mid=null,Ye.reset(e),Ge="play",Zl(!0),document.activeElement.blur(),t()})}function Im(i,t,e){let n=Vt(i);if(n.hidden=!t,!t)return;let s=Wt.b;n.lastElementChild.textContent=e(Math.round(Math.hypot(t.x-s.x,t.z-s.z,s.mode==="swim"?t.y-s.y:0)))+(s.mode==="swim"&&Math.abs(t.y-s.y)>4?t.y>s.y?"\uFF08\u4E0A\uFF09":"\uFF08\u4E0B\uFF09":""),n.querySelector("path").setAttribute("transform",`rotate(${(-J_(Math.atan2(t.x-s.x,t.z-s.z)-Ye.yaw)*57.2958).toFixed(1)})`)}function Sf(i){if(Ye.place(Zn.cam,Wt,i,Ge==="top",$o),Zn.draw(Wt,xn,$o,i),Ge!=="play")return;let t=om(Wt,xn),e=t.n>=0?Wt.w.lights[t.n]:null,n=e&&e.awake===!1,s=n&&qs(e,Wt.b)<Wl[Wt.b.mode];Im("near",e&&t,r=>s?"\u706F\u306F\u3001\u3053\u306E\u8FD1\u304F":n?`${e.name||"\u706F"}\u306E\u307B\u3046\u3078 ${r}m`:`\u706F\u307E\u3067 ${r}m`),Vt("near").firstElementChild.style.display=s?"none":"",Im("door",Hl(xn)&&of(Wt),r=>`${St&&St.at!=="tria"?"\u99C5":"\u9580"}\u307E\u3067 ${r}m`)}var Tf=2,ql=0,gf=0,Df=()=>Zn.size(innerWidth,innerHeight,Tf);function Ym(i){requestAnimationFrame(Ym);let t=i-yf,e=Math.min(.05,t/1e3);yf=i,!(document.hidden||!Wt)&&(++gf>40&&t<300&&(ql+=(t-ql)*.04,ql>30&&Tf>.8&&gf>100&&(Tf-=.4,gf=0,ql=0,Df())),Af(e),Sf(e))}Vt("cast").innerHTML=Xl.map(i=>`<button data-v="${i}" ${Rn[i]?"":"disabled"}><b>${Js[i]}</b><span>${Rn[i]?"\u3053\u306E\u4EBA\u306E\u591C\u3092\u6B69\u304F":"\u6E96\u5099\u4E2D"}</span></button>`).join("");Vt("worlds").innerHTML=Object.entries(Ef).map(([i,t])=>`<button data-v="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join("");Vt("who").innerHTML=Object.entries(Js).filter(([i])=>i!=="town").map(([i,t])=>`<button data-v="${i}">${t}</button>`).join("");Vt("top").addEventListener("click",i=>{let t=i.target.closest("button[data-v]");if(!t||Ge!=="top"||t.parentNode.id==="cast")return;if(t.parentNode.id==="tabs"){if(pe.tab===t.dataset.v)return;Um(t.dataset.v),jl(),Vt("lead").textContent=Rf[pe.tab],bs(),_f(),$i();return}let e=t.parentNode.id==="who"?"who":"world";pe[e]!==t.dataset.v&&(pe[e]=t.dataset.v,jl(),$i(),e==="who"?_f():bs())});Vt("go").addEventListener("click",()=>{Ge==="top"&&(St?e2():jr())});Vt("back").addEventListener("click",()=>St?Hm():As());Vt("limit").addEventListener("click",()=>{St.limit=!St.limit,ts(),$i()});Vt("again").addEventListener("click",i=>{if(i.target.dataset.sure){delete i.target.dataset.sure;let t=St.limit;St=cf(St.who),St.limit=t,ts(),bs(),$i()}else $i(),i.target.dataset.sure=1,i.target.textContent="\u706F\u3092\u5168\u90E8\u6D88\u3057\u3066\u3001\u306F\u3058\u3081\u304B\u3089\uFF1F"});Vt("snd").addEventListener("click",()=>{pe.sound=!pe.sound,jl(),$i(),Be.set(pe.sound),pe.sound&&Be.world(Wt.w.sound),Vt("snd").blur()});addEventListener("keydown",i=>{i.code==="Escape"&&Ge==="play"&&(St?Hm():As())});addEventListener("resize",()=>Zn&&Df());document.addEventListener("visibilitychange",()=>Be.hide(document.hidden));Vt("piano").textContent=bm;(async()=>{Um(pe.tab),Vt("lead").textContent=Rf[pe.tab],$i();try{Zn=Q0(Vt("cv"))}catch{Vt("go").textContent="\u3053\u306E\u7AEF\u672B\u3067\u306F\u30013D\u306E\u7D75\u3092\u51FA\u305B\u307E\u305B\u3093\u3067\u3057\u305F";return}try{let[i,t]=await Promise.all([Up("frame.bin?v=3"),import(new URL(j_,location.href).href)]);Bm=i,xf=t.default,await xf.init()}catch(i){Vt("go").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}pe.sound||Be.set(!1),Df(),bs(),_f(),Ge="top",Vt("go").disabled=!1,$i(),window.__tri={V:Zn,C:Ye,inp:Jr,tick:Af,draw:Sf,play:jr,title:As,snd:Be,get G(){return Wt},get S(){return xn},get mode(){return Ge},get N(){return St},get friend(){return gn}},ea.has("still")?(Af(1/60),Sf(1/60)):requestAnimationFrame(i=>{yf=i,Ym(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
