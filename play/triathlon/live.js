(()=>{var pm=Object.create;var lf=Object.defineProperty;var mm=Object.getOwnPropertyDescriptor;var gm=Object.getOwnPropertyNames;var xm=Object.getPrototypeOf,vm=Object.prototype.hasOwnProperty;var cf=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var On=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var ym=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of gm(t))!vm.call(i,s)&&s!==e&&lf(i,s,{get:()=>t[s],enumerable:!(n=mm(t,s))||n.enumerable});return i};var kn=(i,t,e)=>(e=i!=null?pm(xm(i)):{},ym(t||!i||!i.__esModule?lf(e,"default",{value:i,enumerable:!0}):e,i));var ql=On((yA,Yl)=>{(function(i){"use strict";let t=(u,m,p)=>u.map((y,x)=>y+m[x]*(p??1)),e=(u,m)=>u.map((p,y)=>p-m[y]),n=(u,m)=>u[0]*m[0]+u[1]*m[1]+u[2]*m[2],s=u=>{let m=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/m,u[1]/m,u[2]/m]},r=(u,m)=>[u[1]*m[2]-u[2]*m[1],u[2]*m[0]-u[0]*m[2],u[0]*m[1]-u[1]*m[0]],a=(u,m,p)=>u.map((y,x)=>y+(m[x]-y)*p),o=(u,m,p)=>u+(m-u)*p,c=(u,m,p)=>Math.max(m,Math.min(p,u)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function h(u,m,p){let y=s(a(m,s(t(u,m,.42)),p)),x=n(y,u),d=c(x,-.342,.588),_=s(r(u,[1,0,0])),D=e(y,u.map(P=>P*x)),S=n(D,_)>.02?s(D):_;return s(t(S.map(P=>P*Math.sqrt(1-d*d)),u,d))}function f(u,m){let p=u.q,y=s(p.sp),x=(U,B,M)=>{let w=[Math.cos(B),M||0,-Math.sin(B)],L=n(U,w);return s(e(w,[U[0]*L,U[1]*L,U[2]*L]))},d=s([Math.cos(p.pt||0),p.pdrop||0,-Math.sin(p.pt||0)]),_=x(y,p.pt||0,(p.pdrop||0)*.6),D={};D.pel=[0,0,0],D.wai=t(D.pel,y,l.lo);let S=s(p.ch),P=x(S,p.tw||0,-(p.pdrop||0)*.5),A=r(P,S),v=s(p.hd);D.che=t(D.wai,S,l.up),D.nec=t(t(D.che,s(a(S,v,.4)),l.neck),A,.008),D.hea=t(t(D.nec,v,l.head*.92),[0,0,1],.012);for(let[U,B]of[["L",1],["R",-1]]){let M=p["g"+U]||0,w=s(p["a"+U]),L=Math.max(0,w[1]+.25);D["sh"+U]=t(t(t(D.che,P,(l.sh-L*.022)*B),S,-.034+L*.05+(p.br||0)*.02),A,M),D["el"+U]=t(D["sh"+U],w,l.ua);let T=s(p["f"+U]);D["wr"+U]=t(D["el"+U],T,l.fa),D["fd"+U]=T,D["ha"+U]=t(D["wr"+U],T,.075),D["hi"+U]=t(t(D.pel,d,l.hip*B),y,-.03);let I=s(p["t"+U]),H=s(p["s"+U]);D["kn"+U]=t(D["hi"+U],I,l.thigh),D["an"+U]=t(D["kn"+U],H,l.shin);let q=p["p"+U],K=p["y"+U]||0,V=[Math.sin(K),0,Math.cos(K)],$=s(e(V,[H[0]*n(V,H)*.3,H[1]*n(V,H)*.3,H[2]*n(V,H)*.3])),j=p["d"+U]?s(p["d"+U]):h(H,V,c(q,0,1)),et=s(r([1,0,0],j));!p["d"+U]&&et[1]>0&&Math.abs(et[1])>.02&&q<.2&&et.forEach((ct,at)=>et[at]=-ct);let rt=n(et,H)<0?et.map(ct=>-ct):et;D["fw"+U]=j,D["so"+U]=rt,D["tw"+U]=p["e"+U]?s(p["e"+U]):s(t(j,rt,-.62*c(q,0,1)*(H[2]<-.1&&H[1]<-.5?1:.25))),D["he"+U]=t(t(D["an"+U],j,-.052),rt,l.ank),D["ba"+U]=t(t(D["an"+U],j,.098),rt,l.ank),D["to"+U]=t(D["ba"+U],D["tw"+U],.062),D["b0"+U]=D["he"+U],D["b1"+U]=t(D["ba"+U],rt,.004),D["b2"+U]=D["to"+U]}let E=9;for(let U of["b0L","b1L","b2L","b0R","b1R","b2R"])E=Math.min(E,D[U][1]);u.lo!=null&&(E=u.lo);let O=p.w>=0?o(D.anL[2],D.anR[2],p.w):0,k=Math.cos(u.yaw),X=Math.sin(u.yaw),Y=Math.cos(u.bank||0),Q=Math.sin(u.bank||0),Z=U=>{let B=U[1]-E,M=U[0]*Y-B*Q,w=U[0]*Q+B*Y,L=U[2]-O;return[M*k+L*X+m[0],w,-M*X+L*k+m[2]]},N=Z([0,0,0]),g=U=>e(Z(U),N),b={},R=/^(so|fw|tw|fd)[LR]$/;for(let U in D)b[U]=R.test(U)?g(D[U]):Z(D[U]);b.low=E,b.up=g(y),b.left=g(_),b.cu=g(S),b.cl=g(P),b.cf=g(A),b.pf=g(r(_,y)),b.hu=g(v);let C=p.hy||0,z=[Math.sin(C),0,Math.cos(C)],F=n(v,z);return b.hf=g(s(e(z,v.map(U=>U*F)))),b.bodyL=g([1,0,0]),b.ground=[m[0],0,m[2]],b}i.LightJoints={L:l,joints:f},typeof Yl<"u"&&Yl.exports&&(Yl.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var Ad=On((MA,Ql)=>{(function(i){"use strict";let t={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},e={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof cf<"u"&&ql();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(t[r]||t.rina,r,c):t[r]||t.rina,h=o||0,f=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*h],br:.25*h});return n.joints({q:f,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(t),joints:s,smile:r=>e[r]||0},typeof Ql<"u"&&Ql.exports&&(Ql.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var Sd=On((wA,jl)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,h=.062,f=(B,M,w)=>Math.max(M,Math.min(w,B)),u=(B,M,w)=>B+(M-B)*w,m=B=>(B=f(B,0,1),B*B*(3-2*B)),p=B=>(B%1+1)%1,y=B=>{let M=Math.hypot(...B)||1;return B.map(w=>w/M)},x=(B,M,w)=>y(B.map((L,T)=>u(L,M[T],w)));function d(B,M){let w=0;for(;w<B.length-2&&B[w+1][0]<=M;)w++;let L=B[w],T=B[w+1],I=B[w-1]||[2*L[0]-T[0],L[1]],H=B[w+2]||[2*T[0]-L[0],T[1]],q=T[0]-L[0],K=f((M-L[0])/q,0,1),V=(T[1]-I[1])/(T[0]-I[0])*q,$=(H[1]-L[1])/(H[0]-L[0])*q,j=K*K,et=j*K;return(2*et-3*j+1)*L[1]+(et-2*j+K)*V+(-2*et+3*j)*T[1]+(et-j)*$}let _={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},D=B=>Math.min(.62+.205*B,1.6+.051*B),S=B=>Math.min(.95,.59+.055*B),P=5.4,A=(n+s)*.997,v=64,E=.17,O=-.27,k=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function X(B,M){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},_,B),size:M||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:E,b:2,g:!0},R:{z:O,b:22,g:!0}}}}function Y(B,M){let w=k[0],L=k[1],T=m(M),I=u(w.px,L.px,T);B.on=!1,B.set=T,B.f.L.z=E-I,B.f.R.z=O-I,B.slope=0,B.load=1,B.f.L.b=u(w.bL,L.bL,T),B.f.R.b=u(w.bR,L.bR,T),B.px=I*B.size}function Q(B){B.on=!0,B.t=0,B.ph=.5,B.acc=.9,B.f.L.g=!0,B.f.R.g=!1,B.f.L.len=B.f.L.z+.5,B.f.L.z0=B.f.L.z,B.f.R.u0=.5,B.f.L.b0=null}let Z=(B,M,w,L)=>4+1.55*Math.max(0,B-5.5)+Math.atan(M/c)/t+Math.atan(.0049*w*Math.abs(w)/c)/t+L*(L>0?26:17),N=B=>-.05-.27*Math.max(0,B.acc)+.16*Math.max(0,-B.acc)+(B.CL||S(B.v))*.47,g=B=>m(Math.max(0,B.acc)/.5),b=3.9;function R(B,M,w){let L=Math.max(0,M.v)/B.size;B.t+=w,B.v=L,B.acc+=(f((M.a||0)/P,-.6,1)-B.acc)*(1-Math.exp(-w/.1)),B.slope+=((M.slope||0)-B.slope)*(1-Math.exp(-w/.15)),B.tired=M.tired||0;let T=B.slope;B.SL=u(D(L),Math.min(D(L),Math.max(.6,L/b)),B.on?g(B):0)*B.st.len*(1-.6*T)*(1-.22*f((Math.abs(M.bend||0)-.35)/.65,0,1)),B.CL=S(L)*(1+1.2*T)*(1+.1*B.tired),B.sd=f(B.CL/(2*B.SL),.12,.42);let I=L*w,H=B.ph;B.hit="";let q=M.hop;if(B.pre=0,B.leap){let K=B.leap;B.sd=K.c2/2,B.ph+=w*(1-K.c2)/2/K.tf,Math.floor(B.ph*2)>K.n&&(B.leap=null,B.abs=1,B.absT=K.tf)}else{let K=f(B.sd*2,.05,.98),V=p(B.ph*2);if(B.abs&&V>K&&(B.abs=0),q&&q.id!==B.did&&B.on){let j=q.d/B.size,et=p(K-V),rt=Math.max(0,Math.round(j/B.SL-et)),ct=(et+rt)*B.SL;ct>.12&&(B.SL*=f(j/ct,.84,1.18)),rt===0&&V<K&&(B.pre=1,B.preT=q.tf)}B.ph+=I/(2*B.SL);let $=p(B.ph*2);B.pre&&$>=K&&(B.leap={tf:q.tf,c2:K,n:Math.floor(B.ph*2)},B.did=q.id,B.pre=0)}for(let K of["R","L"]){let V=K==="R"?0:.5,$=p(B.ph+V),j=p(H+V),et=B.f[K];$<j&&(et.g=!0,et.out=!1,et.z=N(B),et.z0=et.z,et.len=B.CL,B.hit=K==="R"?"right":"left",B.n++),et.g&&(et.z-=I,et.s=f((et.z0-et.z)/et.len,0,1),(et.out||et.z<=et.z0-et.len||$>=Math.max(B.sd,.44))&&(et.g=!1,et.u0=Math.min($,.6)))}}let C=(B,M)=>(M*15+4*(1-m(B/.25)))*(1-m((B-.3)/.2))+(58+8*M)*Math.pow(m((B-.34)/.86),1.05);function z(B,M,w,L,T){let I=Math.atan(T||0);L-=B*(T||0);let H,q,K,V;do H=M*t-I,q=B-o*Math.cos(H)+a*Math.sin(H)-w,K=L-(o*Math.sin(H)+a*Math.cos(H)+.004),V=Math.hypot(q,K),M+=.4;while(V>A&&q<0&&M<v);let $=V>A;return V=f(V,.3,A),{th:(Math.atan2(q,K)+Math.acos(f((n*n+V*V-s*s)/(2*n*V),-1,1)))/t,out:$,kn:180-Math.acos(f((n*n+s*s-V*V)/(2*n*s),-1,1))/t,b:H}}function F(B,M){M=M||{};let w=B.st,L=B.v,T=Math.max(0,B.acc),I=Math.max(0,-B.acc),H=M.tired||0,q=B.on&&M.dig||0,K=q*(1-H*.28),V=g(B),$=B.on?m((q-.62)/.34)*(1-H*.25)*(1-.6*V):0,j=M.br||0,et=B.slope,rt=B.sd,ct=f(L/6.5,0,1.1),at=p(B.ph),xt=k[0],ft=k[1],yt=w.rd||{},Lt=Vt=>u(xt[Vt],ft[Vt]+(yt[Vt]||0),B.set),Bt=B.on?m(B.t/.42):0,tt=Math.cos(e*2*at),bt=B.on?f(.35+L/4,0,1):0,Tt=Z(L*B.size,B.acc*P*B.size,M.wind==null?L*B.size:M.wind,et)+w.lean+15*V+2.2*tt*ct,kt=Tt*.93-3*tt*ct+H*4+K*1.5-j*2.2,vt=Math.min(Tt*.42,22)-4+H*2.5*(1+Math.sin(e*2*at)*.8)-j*1.5*(q+H)+w.head,ae=.17*bt*w.twist*Math.cos(e*(at-.8))*(1+T*.5+K*.2),Gt=-ae*(1.75+.95*K+.45*$+.4*H),Ot=B.SL/Math.max(1.2,L),J=p(at*2),G=f(rt*2,.05,.98),ot=Ot*G,wt=B.leap?B.leap.tf:Ot-ot,gt=B.leap?Math.sin(Math.PI*f((J-G)/(1-G),0,1)):0,Rt=c*wt/2,Et=.835-.085*T-.012*H,dt=(J-G)/(1-G)*wt,mt=Vt=>Math.min(.1,c*Vt/2*ot/Math.PI*1.1),St=Math.min(.05,Rt*ot/Math.PI*1.25+.006)*w.bounce*(1+H*.3),zt=m(J/G),nt=B.pre?u(St,Math.max(St,mt(B.preT)),zt):B.abs?u(Math.max(St,mt(B.absT)),St,zt):St,pt=Math.sin(Math.PI*f(J/G,0,1));B.load=B.on?J<G?1+nt*Math.pow(Math.PI/ot,2)/c*pt:0:1;let _t=J<G?Et-nt*pt:Et+(Rt*dt-c*dt*dt/2)*(B.leap?1:w.bounce);Tt+=3*gt,kt-=2*gt,Bt<1&&(Tt=u(Lt("sp"),Tt,Bt),kt=u(Lt("ch"),kt,Bt),vt=u(Lt("hd"),vt,Bt),ae=u(Lt("pt"),ae,Bt),Gt=u(Lt("tw"),Gt,Bt),_t=u(Lt("Y"),_t,Bt));let At=J<G?Math.sin(Math.PI*J/G):0,It=at<.5?-1:1,Dt=It*(.022*At*ct+.03*H*Math.sin(Math.PI*J))*Bt,Jt=It*.07*At*ct*Bt,Mt={w:-1,hy:0,ph:at,amp:1,roll:0,pt:ae,tw:Gt,pdrop:Jt,px:B.on?0:B.px||0},te=(Vt,ce)=>[Vt,-Math.cos(ce),Math.sin(ce)],Yt=(25+5.6*Math.min(L,7.6))*w.knee*(1-H*.13)+T*6+K*(19-15*V)+$*9+et*90,Nt=(52+10*Math.min(L,7.4))*w.kick*(1-H*.07)-T*24+K*8+$*6;for(let[Vt,ce,pn]of[["R",-1,0],["L",1,.5]]){let me=B.f[Vt],hs=p(at+pn),ks=[Math.sin(ce*.05),0,Math.cos(.05)],Hs=-.03*Math.sin(Tt*t)-Math.sin(ae)*r*ce,Gs=_t-.03*Math.cos(Tt*t),Oe,wn,bn;Mt["y"+Vt]=ce*.05;let Vs=De=>[ks[0]*Math.cos(De),-Math.sin(De),Math.cos(De)];if(me.g){B.on&&(me.b=B.n<1&&Vt==="L"?u(me.b0=me.b0==null?me.b:me.b0,62,m((me.s||0)/.95)):C(me.s||0,T)+60*et*(1-m((me.s||0)/.3)));let De=z(me.z,me.b,Hs,Gs,et);Oe=De.th,wn=De.kn,bn=Vs(De.b),me.th=Oe,me.kn=wn,me.ba=De.b,me.out=De.out&&B.on&&me.z<0,Mt["e"+Vt]=[ks[0],et-.02,1],Mt["p"+Vt]=f(De.b/1.1,0,1)}else{let De=me.u=f((hs-(me.u0||0))/(1-(me.u0||0)),0,1),W=.17*bt*w.twist*Math.cos(e*(pn-.8+(ce<0,0)))*(1+T*.5),it=z(N(B),C(0,T)+60*et,-.03*Math.sin(Tt*t)-Math.sin(W)*r*ce,Et-.03,et),ut={th:me.th,kn:me.kn};if(ut.th==null){let ee=z(me.z,me.b,Hs,Gs,et);ut.th=me.th=ee.th,ut.kn=me.kn=ee.kn}let lt=Math.max(Yt,it.th+8),ht=Math.max(Nt,ut.kn+10);Oe=d([[-.1,ut.th+7],[0,ut.th],[.1,ut.th+1-6*$],[.3,u(ut.th,lt,.36-.05*$)],[.55,lt*.94],[.68,lt],[.84,u(lt,it.th,.45)],[1,it.th],[1.1,it.th-9]],De),wn=d([[-.1,ut.kn-4],[0,ut.kn],[.14,u(ut.kn,ht,.6-.12*$)],[.36,ht],[.56,ht*.9],[.76,u(ht,it.kn,.55)],[.92,Math.max(9,u(ht,it.kn,.97))],[1,it.kn],[1.1,it.kn+6]],De),gt&&(hs>.5?(Oe+=20*gt,wn=Math.max(8,wn-6*gt)):(Oe-=9*gt,wn+=16*gt));let Ct=me.ba==null?me.b*t:me.ba,Ht=it.b,Pt=.045*Math.sin(Math.PI*f(De,0,1)),Ft=0,qt,jt;do{let ee=(Oe-wn)*t,Wt=ee+(88-36*Math.exp(-De*9))*t;bn=x(x([ks[0]*.8,-Math.cos(Wt),Math.sin(Wt)],Vs(Ct),1-m(De/.22)),Vs(Ht),m((De-.66)/.34)),jt=x([ks[0],et-.02,1],bn,m(De/.16));let ie=Gs-n*Math.cos(Oe*t)-s*Math.cos(ee),Te=Math.hypot(bn[0],bn[2]),ye=-a*Te*(bn[2]<0?-1:1);qt=Math.min(ie+ye-l*bn[1],ie+ye+o*bn[1],ie+ye+o*bn[1]+h*jt[1])-Pt-et*(Hs+n*Math.sin(Oe*t)+s*Math.sin(ee)),qt<0&&(Oe+=Math.min(3,-qt*90),wn+=Math.min(6,-qt*180))}while(qt<-.001&&++Ft<14);Mt["p"+Vt]=.2,Mt["e"+Vt]=jt}Mt["d"+Vt]=bn,Mt["t"+Vt]=te(-ce*.05+ce*.03*H,Oe*t),Mt["s"+Vt]=te(-ce*.015,(Oe-wn)*t);let ki=Math.cos(e*(hs-.29)),zn=ki*(1+.3*K*(1-ki*ki)),us=-ce*(M.bend||0),fs=(14+26*ct+T*15+K*25+$*12)*w.arm*(1-H*.16)*(us>0?1+.22*us:1+.32*us),Nr=U(B,Vt),Si=-13-27*V+fs*(1-.24*V)*zn+(zn>0?3:0)-4*K,Ws=93+w.elbow+(11+24*K)*Math.max(0,zn)+11*Math.min(0,zn)-14*Math.exp(-Math.pow((zn+.1)/.35,2))-H*6-K*10*Math.max(0,-zn),Fr=.16+.12*Math.max(0,-zn)+H*.16+w.out+.12*Math.max(0,us)+.2*gt,Xs=B.on?m(B.t/.3):0;Si=u(Nr[0],Si,Xs),Fr=u(Nr[1],Fr,Xs),Ws=u(Nr[2],Ws,Xs);let Va=(Si+Ws)*t;Si*=t,Mt["a"+Vt]=[ce*Fr,-Math.cos(Si),Math.sin(Si)],Mt["f"+Vt]=[-ce*u(.05,.42,f(.5+zn*.5,0,1))*u(.3,1,Xs),-Math.cos(Va),Math.sin(Va)],Mt["g"+Vt]=zn*.03*ct}return Mt.br=j*.9+H*.7+q*.25,Mt.lo=-_t,Mt.sp=[Dt,Math.cos(Tt*t),Math.sin(Tt*t)],Mt.ch=[-Dt*.7+(M.turn||0),Math.cos(kt*t),Math.sin(kt*t)],Mt.hd=[Dt*.3+Math.sin(e*at)*(.03*H+.05*H*q),Math.cos(vt*t),Math.sin(vt*t)],Mt}let U=(B,M)=>k[0].arm["a"+M].map((w,L)=>u(w,k[1].arm["a"+M][L]+(B.st.rd&&L!==1?L?B.st.rd.el||0:(M==="L"?-1:1)*(B.st.rd.arm||0):0),B.set));i.LightStride={create:X,stand:Y,go:Q,step:R,pose:F,STYLE:_,AMAX:P,stepLen:D,contact:S,lean:Z},typeof jl<"u"&&jl.exports&&(jl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var Td=On((bA,Jl)=>{(function(i){"use strict";let t={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},e=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=e.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(t[c][1]):Buffer.from(t[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let h=a(c),f=t[c][0],u=Math.max(0,Math.min(f-1.001,l*t[c][2])),m=Math.floor(u),p=u-m,y=d=>(h[m*s+d]+(h[(m+1)*s+d]-h[m*s+d])*p)/126,x={pL:0,pR:0};return e.forEach((d,_)=>{x[d]=[y(_*3),y(_*3+1),y(_*3+2)]}),n.forEach((d,_)=>{x[d]=y(e.length*3+_)*2}),x}i.LightActs={at:o,secs:c=>t[c][0]/t[c][2]},typeof Jl<"u"&&Jl.exports&&(Jl.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var Ed=On((AA,Kl)=>{(function(i){"use strict";let t={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},e={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(d,_)=>Object.assign({},_==="body"?t:_==="wear"?n:e,(s[d]||{})[_]);function a(d,_){let D=Math.pow(d.H/159,.35),S=_.leftUpperLeg[1],P=_.leftFoot[1],A=_.leftLowerLeg[1],v=_.neck[1],E=_.head[1],O=(d.H/100-D*(1.59-E)-P*D)/((A-P)*d.leg*d.shin+(S-A)*d.leg+(v-S)*d.tor+(E-v)*d.nk),k=(D+O)/2,X={hips:[O*d.hi*1.045,O*d.tor,O*(1+(d.hi-1)*.8)],spine:[O*d.wa*1.03,O*d.tor,O*(1+(d.wa-1)*.9)],chest:[O*(d.wa+d.ch)/2*1.05,O*d.tor,O*d.ch*1.05],upperChest:[O*d.ch*1.05,O*d.tor,O*d.ch*1.05],neck:[O*(1+(d.ch-1)*.4),O*d.nk,O],head:[D,D,D]};for(let Y of["left","right"])X[Y+"Shoulder"]=[O*(1+(d.sh-d.ch)*2.2+(d.ch-1)),O,O],X[Y+"UpperArm"]=[O*d.arm,O*d.gA,O*d.gA],X[Y+"LowerArm"]=[O*d.arm,O*d.gF,O*d.gF],X[Y+"Hand"]=[k,k,k],X[Y+"UpperLeg"]=[O*d.gT,O*d.leg,O*d.gT],X[Y+"LowerLeg"]=[O*d.gC,O*d.leg*d.shin,O*d.gC],X[Y+"Foot"]=X[Y+"Toes"]=[D,D,D];return X}let o=(d,_,D)=>{let S=a(r(d,"body"),_),P=_.leftUpperLeg[1],A=_.leftLowerLeg[1],v=_.leftFoot[1];return((P-A)*S.leftUpperLeg[1]+(A-v)*S.leftLowerLeg[1]+v*S.leftFoot[1])/P/D};function c(d,_,D,S,P){let A=a(r(d,"body"),S),v=o(d,S,P),E=_.length,O={},k=[],X=[];_.forEach((F,U)=>{O[F]=U,k[U]=D[F]==null?-1:O[D[F]],X[U]=A[F].map(B=>B/P)});let Y=_.map(F=>S[F]),Q=_.map(()=>[0,0,0]),Z=["left","right"].map(F=>({u:O[F+"UpperLeg"],l:O[F+"LowerLeg"],f:O[F+"Foot"],t:O[F+"Toes"],b:[S[F+"Toes"][0],0,S[F+"Toes"][2]]})),N=(F,U,B)=>{let M=U*12,w=[0,0,0];for(let L=0;L<3;L++)w[L]=F[M+L*4]*B[0]+F[M+L*4+1]*B[1]+F[M+L*4+2]*B[2]+F[M+L*4+3];return w},g=(F,U,B)=>{let M=U*12,w=Y[U];for(let L=0;L<3;L++)F[M+L*4+3]=B[L]-(F[M+L*4]*w[0]+F[M+L*4+1]*w[1]+F[M+L*4+2]*w[2])},b=(F,U,B,M)=>{let w=U*12,L=B[1]*M[2]-B[2]*M[1],T=B[2]*M[0]-B[0]*M[2],I=B[0]*M[1]-B[1]*M[0],H=B[0]*M[0]+B[1]*M[1]+B[2]*M[2],q=1/(1+H),K=[H+L*L*q,L*T*q-I,L*I*q+T,L*T*q+I,H+T*T*q,T*I*q-L,L*I*q-T,T*I*q+L,H+I*I*q];for(let V=0;V<3;V++){let $=F[w+V],j=F[w+4+V],et=F[w+8+V];for(let rt=0;rt<3;rt++)F[w+rt*4+V]=K[rt*3]*$+K[rt*3+1]*j+K[rt*3+2]*et}},R=(F,U)=>[F[0]-U[0],F[1]-U[1],F[2]-U[2]],C=F=>Math.hypot(F[0],F[1],F[2]),z=F=>{let U=C(F)||1;return[F[0]/U,F[1]/U,F[2]/U]};return F=>{let U=Z.map(w=>N(F,w.u,Y[w.u])),B=Z.map(w=>N(F,w.f,w.b));for(let w=0;w<E;w++){let L=w*12,T=k[w],I=Y[w],H=Q[w];if(T<0){let q=N(F,w,I);H[0]=q[0],H[1]=q[1],H[2]=q[2]}else{let q=T*12,K=Y[T];for(let V=0;V<3;V++)H[V]=Q[T][V]+F[q+V*4]*(I[0]-K[0])+F[q+V*4+1]*(I[1]-K[1])+F[q+V*4+2]*(I[2]-K[2])}for(let q=0;q<3;q++)for(let K=0;K<3;K++)F[L+q*4+K]*=X[w][K];g(F,w,H)}let M=[0,1,2].map(w=>(v*(U[0][w]+U[1][w])-Q[Z[0].u][w]-Q[Z[1].u][w])/2);for(let w=0;w<E;w++)for(let L=0;L<3;L++)Q[w][L]+=M[L],F[w*12+L*4+3]+=M[L];return Z.forEach((w,L)=>{let T=Q[w.u],I=Q[w.l],H=Q[w.f],q=N(F,w.f,w.b),K=C(R(I,T)),V=C(R(H,I)),$=[0,1,2].map(tt=>v*B[L][tt]+H[tt]-q[tt]),j=R($,T),et=Math.min(C(j),(K+V)*.9998),rt=z(j),ct=R(I,T),at=ct[0]*rt[0]+ct[1]*rt[1]+ct[2]*rt[2],xt=z(ct.map((tt,bt)=>tt-rt[bt]*at)),ft=(K*K+et*et-V*V)/(2*et),yt=Math.sqrt(Math.max(0,K*K-ft*ft)),Lt=T.map((tt,bt)=>tt+rt[bt]*ft+xt[bt]*yt),Bt=T.map((tt,bt)=>tt+rt[bt]*et);b(F,w.u,z(R(I,T)),z(R(Lt,T))),b(F,w.l,z(R(H,I)),z(R(Bt,Lt))),g(F,w.u,T),g(F,w.l,Lt);for(let tt of[w.f,w.t])for(let bt=0;bt<3;bt++)F[tt*12+bt*4+3]+=Bt[bt]-H[bt]}),F}}let l=d=>{let _=Math.hypot(d[0],d[1],d[2])||1;return[d[0]/_,d[1]/_,d[2]/_]},h=(d,_,D)=>l(d.map((S,P)=>S+(_[P]-S)*D));function f(d,_){let D=r(_,"move"),S=Object.assign({},d),P=Math.PI/180;for(let[E,O]of[["L",1],["R",-1]])S["a"+E]=h([O*.2,-.97,.05],d["a"+E],D.arm),S["f"+E]=h([O*.05,-.96,.27],d["f"+E],D.arm);S.sp=h([0,1,0],d.sp,D.body),S.ch=h([0,1,0],d.ch,D.body),S.hy=(d.tw||0)+((d.hy||0)-(d.tw||0))*D.turn;let A=D.head*P,v=S.hy;S.hd=l(d.hd.map((E,O)=>E+[Math.sin(v),0,Math.cos(v)][O]*Math.tan(A)));{let E=Math.hypot(S.hd[0],S.hd[2]),O=Math.atan2(E,S.hd[1]),k=26*P,X=k*Math.tanh(O/k),Y=E>1e-4?Math.sin(X)/E:0;S.hd=[S.hd[0]*Y,Math.cos(X),S.hd[2]*Y]}return S}let u=d=>Math.atan2(Math.sin(d),Math.cos(d)),m=(d,_,D)=>{let S=Object.assign({},d);for(let P in _){let A=_[P],v=d[P];S[P]=Array.isArray(A)?Array.isArray(v)?l(v.map((E,O)=>E+(A[O]-E)*D)):A:typeof v=="number"||v==null?(v||0)+(P==="hy"||P==="pt"||P==="tw"?u(A-(v||0)):A-(v||0))*D:A}return S},p={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},y=null;function x(d,_,D){let S=i.LightActs,P=r(_,"move"),A=S.secs("wait"),v=1.6,E=(D*P.tempo+40-P.late)%(A+v),O=Math.min(1,E/1.2,Math.max(0,A-E)/1.2);if(O<=0)return d;let k=O*O*(3-2*O),X=S.at("wait",E),Y=Object.assign({},d);y=y||S.at("wait",0);for(let Q in p){let Z=k*p[Q]*(Q==="sp"||Q==="ch"?P.body:Q==="hd"?1:P.arm);Y[Q]=l(d[Q].map((N,g)=>N+(X[Q][g]-y[Q][g])*Z))}return Y.hy=(d.hy||0)+.5*Math.tanh(u(X.hy-y.hy)*P.turn/.5)*k,Y.tw=(d.tw||0)+u(X.tw-y.tw)*k*P.body*.6,Y}i.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:f,blend:m,sway:x},typeof Kl<"u"&&Kl.exports&&(Kl.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var Rd=On((SA,Zl)=>{(function(i){"use strict";let e=Math.PI*2,n=(d,_,D)=>Math.max(_,Math.min(D,d)),s=d=>(d=n(d,0,1),d*d*(3-2*d)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=d=>({o:d,x:[[0,-d.l,0],[0,-2*d.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(d,_)=>({wear:_||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(d||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(d,_)=>{let D=Math.cos(_),S=Math.sin(_),P=d[1]*D-d[2]*S;d[2]=d[1]*S+d[2]*D,d[1]=P};function h(d,_,D,S){let P=Math.max(1,Math.ceil(S/.006)),A=S/P,v=e*a.f,E=_.on&&_.v>.8?n(_.load,0,4)-1:0,O=_.tired||0;for(let Z=0;Z<P;Z++)d.sv+=(E*9.8-v*v*d.s-2*a.z*(1-O*.3)*v*d.sv)*A,d.s+=d.sv*A,d.h+=(d.s-d.h)*(1-Math.exp(-A/.045));let k=Math.PI/180,X=n(d.s,-.035,.045),Y=n(d.h,-.035,.045),Q=1+O*.4;l(D.ch,X*a.chest*Q*k),l(D.hd,Y*a.nod*Q*k);for(let Z of r)D["f"+Z][1]-=X*a.arm;return d.br=-X*a.sh,D}function f(d,_,D,S,P){let A=d.o,v=A.l;d.a||(d.a=_.slice());let E=Math.max(1,Math.ceil(P/.008)),O=P/E,k=d.a,X=0;for(let Y=0;Y<3;Y++)X=Math.max(X,Math.abs(_[Y]-k[Y]));if(X>.5){d.a=_.slice();return}d.w||(d.w=d.x.map(Y=>Y.map((Q,Z)=>Q+k[Z])));for(let Y=1;Y<=E;Y++){let Q=_.map((N,g)=>k[g]+(N-k[g])*Y/E),Z=Q;for(let N=0;N<2;N++){let g=d.w[N],b=d.v[N],R=g.slice();for(let z=0;z<3;z++){let F=Q[z]-(z===1?v*(N+1):0),U=(z===1?-9.8:0)+D[z]*A.drag*(1+N*.35)-S[z]-A.c*b[z]-A.k*(g[z]-F);b[z]+=U*O,g[z]+=b[z]*O}let C=Math.hypot(g[0]-Z[0],g[1]-Z[1],g[2]-Z[2])||1;if(C>v)for(let z=0;z<3;z++)g[z]=Z[z]+(g[z]-Z[z])*v/C;for(let z=0;z<3;z++)b[z]=n((g[z]-R[z])/O,-9,9);Z=g}}d.a=_.slice();for(let Y=0;Y<2;Y++)for(let Q=0;Q<3;Q++)d.out[Y][Q]=d.w[Y][Q]-_[Q]+(Q===1?v*(Y+1):0)}let u=(d,_)=>d>0?_*Math.tanh(d/_):d;function m(d,_,D){d.out.forEach((S,P)=>{let A=d.o.l/.17*(P+1),v=S[0]*_+S[2]*D,E=S[0]*D-S[2]*_,O=u(v,.022*A),k=Math.sign(E)*u(Math.abs(E),.055*A);S[0]=O*_+k*D,S[2]=O*D-k*_,S[1]=u(S[1],.03*A+.6*Math.max(0,-O))})}let p={max:.075,half:45,idle:1.1,wave:[3,3.2]};function y(d,_,D,S){let P=Math.max(D,p.idle),A=Math.hypot(_[0],_[2]),v=Math.min(1,S*6),E=d.flow;if(A>.05){E[0]+=(_[0]/A-E[0])*v,E[1]+=(_[2]/A-E[1])*v;let k=Math.hypot(E[0],E[1])||1;E[0]/=k,E[1]/=k}E[2]=(E[2]+S*(p.wave[0]+p.wave[1]*P)/Math.sqrt(d.wear.topW))%(e*100);let O=k=>p.max*P*P/(P*P+p.half*k);d.flap[0]+=(O(d.wear.topW)-d.flap[0])*v,d.flap[1]+=(O(d.wear.legW)*.8-d.flap[1])*v,d.flap[2]=n(d.cloth.out[1][1]*.4,-.02,.025)/d.wear.topW}function x(d,_,D,S,P,A){if(!P)return d;let v=_.v*(_.size||1),E=Math.sin(S),O=Math.cos(S),k=_.wf==null?v:_.wf,X=_.ws||0,Y=Math.hypot(k,X),Q=Y*k,Z=Y*X,N=[-E*Q+O*Z,.1*Q,-O*Q-E*Z],g=(_.acc||0)*5.4,b=_.al||0,R=[E*g+O*b,0,O*g-E*b],C=d.tm=(d.tm||Math.random()*9)+P,z=Y*Y*.055*(Math.sin(C*31)+.6*Math.sin(C*47+1));if(N[1]+=z,N[0]+=O*z*.6,N[2]-=E*z*.6,f(d.hair,D.hea,N,R,P),m(d.hair,E,O),f(d.cloth,D.pel,N,R,P),y(d,N,Y,P),A===0)return d;let F=_.tired||0,U=_.slope||0,B=n(_.load||0,0,4)/3.4,M=_.on&&v>.5?1:0;return r.forEach((w,L)=>{let T=_.f[w],I=T.g&&M,H=T.s||0,q=T.u||0,K=d.act[w],V=d.sh[w],$=(xt,ft,yt)=>s((yt-xt)/(ft-xt)),j=1+.3*Math.max(0,_.acc),et=M?I?[B*(1.05-$(.4,.95,H))*j+Math.max(0,-U)*2.5,.6*(1-$(.1,.6,H)),B*(.35+.75*$(.15,.55,H))*j+Math.max(0,U)*2.5]:[.3*$(.6,.85,q)+.2*(1-$(.1,.4,q)),.85*$(.6,.85,q),.35*$(.8,1,q)]:[_.set*.6,_.set*.3,_.set*.6];for(let xt=0;xt<3;xt++){let ft=n(et[xt],0,1.15);K[xt]+=(ft-K[xt])*(1-Math.exp(-P/(ft>K[xt]?.022:.05)))}if(I&&!d.was[w]){let xt=a.shake[2]*n(v/6.5,0,1.2)*(1+F*.25-U*2);V[1]-=xt,V[3]-=xt*.8}d.was[w]=I;let rt=Math.max(1,Math.ceil(P/.004)),ct=P/rt;for(let xt=0;xt<rt;xt++)for(let ft of[0,2]){let yt=ft?K[2]:Math.max(K[0],K[1]),Lt=e*(a.shake[0]+4*yt);V[ft+1]+=(-Lt*Lt*V[ft]-2*(a.shake[1]+.2*yt)*Lt*V[ft+1])*ct,V[ft]+=V[ft+1]*ct}let at=A??1;for(let xt=0;xt<3;xt++){let ft=d.mu[L*4+xt],yt=V[xt===2?2:0]*at;ft[0]=a.bulge[xt]*K[xt]*at,ft[1]=E*yt*-.35,ft[2]=yt,ft[3]=O*yt*-.35}}),d}i.LightWeight={create:c,body:h,soft:x,P:a,F:p},typeof Zl<"u"&&Zl.exports&&(Zl.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var Cd=On((TA,$l)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,h=.62,f=(E,O,k)=>Math.max(O,Math.min(k,E)),u=(E,O,k)=>E+(O-E)*k,m=E=>(E=f(E,0,1),E*E*(3-2*E)),p=E=>(E%1+1)%1;function y(E,O){let k=0;for(;k<E.length-2&&E[k+1][0]<=O;)k++;let X=E[k],Y=E[k+1],Q=E[k-1]||[2*X[0]-Y[0],X[1]],Z=E[k+2]||[2*Y[0]-X[0],Y[1]],N=Y[0]-X[0],g=f((O-X[0])/N,0,1),b=(Y[1]-Q[1])/(Y[0]-Q[0])*N,R=(Z[1]-X[1])/(Z[0]-X[0])*N,C=g*g,z=C*g;return(2*z-3*C+1)*X[1]+(z-2*C+g)*b+(-2*z+3*C)*Y[1]+(z-C)*R}let x={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},d=E=>.36+.24*E,_=(E,O)=>({ph:.1,k:0,v:0,SL:.6,size:O||1,st:Object.assign({},x,E),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function D(E,O,k,X){O=Math.max(0,O)/E.size,E.v=O,E.k+=((O>.12?1:0)-E.k)*(1-Math.exp(-k/.22)),E.slope+=((X||0)-E.slope)*(1-Math.exp(-k/.3)),E.SL=d(O)*E.st.len*(1-.5*Math.abs(E.slope));let Y=E.ph;E.ph+=O*k/(2*E.SL),E.hit="";for(let[Q,Z]of[["right",0],["left",.5]])p(E.ph+Z)<p(Y+Z)&&(E.hit=Q)}let S=E=>E<.09?-17*(1-m(E/.09)):E<.36?0:52*Math.pow(m((E-.36)/.36),1.15);function P(E,O){let k=O*t;return k<0?[E-c+c*Math.cos(k)+a*Math.sin(k),a*Math.cos(k)-c*Math.sin(k)]:[E+o-o*Math.cos(k)+a*Math.sin(k),o*Math.sin(k)+a*Math.cos(k)]}function A(E,O,k,X){let Y=E-k,Q=X-O,Z=Math.hypot(Y,Q);return Z=f(Z,.3,l),{th:(Math.atan2(Y,Q)+Math.acos(f((n*n+Z*Z-s*s)/(2*n*Z),-1,1)))/t,kn:180-Math.acos(f((n*n+s*s-Z*Z)/(2*n*s),-1,1))/t}}function v(E,O){let k=E.st,X=E.k,Y=p(E.ph),Q=2*E.SL,Z=E.slope,N=Math.cos(e*Y),g=O||0,b=u(.862,.853+.021*k.bounce*Math.cos(e*2*(Y-.31))-Math.max(0,Z)*.05,X),R=.085*k.twist*X*Math.cos(e*(Y-.98)),C=-R*.9,z=k.sp+2.2*X+Z*40,F=z*.6-1.2*g,U=-.017*X*Math.sin(e*(Y+0)),B=.05*X*Math.sin(e*(Y-.04)),M={w:-1,hy:0,ph:Y,amp:1,roll:0,pt:R,tw:C,pdrop:-B,px:0},w=(H,q)=>[H,-Math.cos(q),Math.sin(q)],L=b-.03,T=.5*h*Q*.98;E.load=1;for(let[H,q,K]of[["R",-1,0],["L",1,.5]]){let V=p(Y+K),$=-Math.sin(R)*r*q-.03*Math.sin(z*t),j=E.f[H],et,rt,ct,at=tt=>{let bt=S(tt),Tt=P(T-tt*Q-.035,bt),kt=Z*Tt[0];return Object.assign(A(Tt[0],Tt[1]+kt,$,L),{b:bt})};if(j.g=V<h,V<h){let tt=at(V);et=tt.th,rt=tt.kn,ct=tt.b,j.s=V/h}else{let tt=(V-h)/(1-h),bt=at(h),Tt=at(h-.03),kt=at(0),vt=P(T-.035,-17),ae=(bt.kn-Tt.kn)/.03*(1-h),Gt=(bt.th-Tt.th)/.03*(1-h),Ot=Math.max(60,bt.kn+14)+Math.max(0,Z)*90;rt=y([[-.12,bt.kn-ae*.12],[0,bt.kn],[.32,Ot],[.55,Ot*.78],[.8,u(Ot,kt.kn,.72)],[1,kt.kn],[1.1,kt.kn+2]],tt),et=y([[-.12,bt.th-Gt*.12],[0,bt.th],[.32,u(bt.th,kt.th+6,.62)],[.62,kt.th+6+Math.max(0,Z)*60],[.85,kt.th+3],[1,kt.th],[1.1,kt.th-2]],tt),ct=u(u(bt.b,4,m(tt/.5)),-17,m((tt-.45)/.5)),j.s=1,j.u=tt}let xt=A(-.02+q*.012,a,$,L);et=u(xt.th,et,X),rt=u(xt.kn,rt,X),ct=u(0,ct,X);let ft=ct*t-Math.atan(Z)*(V<h?1:.5);M["t"+H]=w(q*u(.03,-.045,X)-U*.4,et*t),M["s"+H]=w(q*-.012*X-U*.4,(et-rt)*t),M["d"+H]=[Math.sin(q*.09)*Math.cos(ft),-Math.sin(ft),Math.cos(ft)];{let tt=V<h?1-m((ct-2)/-6):1-m((V-h)/.12),bt=M["d"+H];M["e"+H]=[u(bt[0],q*.09,tt),u(bt[1],Z,tt),u(bt[2],1,tt)]}M["p"+H]=0,M["y"+H]=q*.09;let yt=Math.cos(e*(V-.52)),Lt=(yt>0?17:21)*yt*k.arm*X-3,Bt=14+k.elbow+(yt>0?17:5)*yt*X*k.arm+3;M["a"+H]=[q*(.15+k.out),-Math.cos(Lt*t),Math.sin(Lt*t)],M["f"+H]=[q*-.02,-Math.cos((Lt+Bt)*t),Math.sin((Lt+Bt)*t)],M["g"+H]=.01*yt*X}M.br=g*.35,M.lo=-b,M.sp=[U,Math.cos(z*t),Math.sin(z*t)],M.ch=[-U*.9,Math.cos(F*t),Math.sin(F*t)];let I=k.hd+1.2*X*Math.cos(e*2*(Y-.1));return M.hd=[U*.3,Math.cos(I*t),Math.sin(I*t)],M}i.LightGait={create:_,step:D,pose:v,stepLen:d,SD:h},typeof $l<"u"&&$l.exports&&($l.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Ia=On((BA,sc)=>{(function(i){"use strict";let t=Math.PI/180,e=Math.PI*2,n=typeof sc<"u"&&sc.exports,s=n?ql():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(N,g){let b=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(N,g)}finally{Object.assign(s.L,b)}}let o=(N,g,b)=>Math.max(g,Math.min(b,N)),c=(N,g,b)=>N+(g-N)*b,l=N=>(N=o(N,0,1),N*N*(3-2*N)),h=N=>(N%1+1)%1,f=(N,g)=>1-Math.exp(-N/g);function u(N,g,b,R,C){let z=2/R,F=z*C,U=1/(1+F+.48*F*F+.235*F*F*F),B="~"+g,M=N[g]-b,w=((N[B]||0)+z*M)*C;N[B]=((N[B]||0)-z*w)*U,N[g]=b+(M+w)*U}let m=(N,g,b)=>N.map((R,C)=>R+g[C]*(b??1)),p=(N,g)=>N.map((b,R)=>b-g[R]),y=(N,g)=>N[0]*g[0]+N[1]*g[1]+N[2]*g[2],x=N=>Math.hypot(N[0],N[1],N[2]),d=N=>{let g=x(N)||1;return N.map(b=>b/g)},_=(N,g)=>[N[1]*g[2]-N[2]*g[1],N[2]*g[0]-N[0]*g[2],N[0]*g[1]-N[1]*g[0]],D=(N,g,b)=>N.map((R,C)=>R+(g[C]-R)*b);function S(N,g){g=h(g);let b=N.length,R=b-1;for(let j=0;j<b;j++)N[j][0]<=g&&(R=j);g<N[0][0]&&(R=b-1);let C=j=>{let et=Math.floor(j/b),rt=N[(j%b+b)%b];return[rt,rt[0]+et]},[z,F]=C(R),[U,B]=C(R+1),[M,w]=C(R-1),[L,T]=C(R+2),I=g<F?g+1:g,H=B-F,q=(I-F)/H,K=q*q,V=K*q,$=[];for(let j=1;j<z.length;j++){let et=(z[j]-M[j])/(F-w),rt=(U[j]-z[j])/H,ct=(L[j]-U[j])/(T-B),at=(yt,Lt,Bt,tt)=>yt*Lt<=0?0:(Bt+tt)*3/((2*tt+Bt)/yt+(tt+2*Bt)/Lt),xt=at(et,rt,F-w,H)*H,ft=at(rt,ct,H,T-B)*H;$.push((2*V-3*K+1)*z[j]+(V-2*K+q)*xt+(-2*V+3*K)*U[j]+(V-K)*ft)}return $}function P(N,g,b,R,C){let z=p(g,N),F=d(z),U=o(x(z),Math.abs(b-R)+.02,(b+R)*.9995),B=(b*b+U*U-R*R)/(2*b*U),M=Math.sqrt(Math.max(0,1-B*B)),w=d(p(C,F.map(H=>H*y(C,F)))),L=m(F.map(H=>H*B),w,M),T=L.map(H=>H*b),I=F.map(H=>H*U);return[L,d(p(I,T))]}let A=(N,g,b)=>{let R=[Math.cos(g),b||0,-Math.sin(g)];return d(p(R,N.map(C=>C*y(N,R))))};function v(N,g,b){let R=d(N.sp),C=d(N.ch),z=A(C,N.tw||0,-(N.pdrop||0)*.5),F=_(z,C),U=Math.max(0,b[1]+.25);return m(m(m(m(R.map(B=>B*r.lo),C,r.up),z,(r.sh-U*.022)*g),C,-.034+U*.05+(N.br||0)*.02),F,N[g>0?"gL":"gR"]||0)}function E(N,g){let b=d([Math.cos(N.pt||0),N.pdrop||0,-Math.sin(N.pt||0)]);return m(b.map(R=>R*r.hip*g),d(N.sp),-.03)}function O(N,g,b,R){let C=d(p(b,[g*.15,.35,0])),z=C;for(let F=0;F<4;F++)[C,z]=P(v(N,g,C),b,r.ua,r.fa,R);return[C,z]}function k(N,g,b){if(b<=0)return N;if(b>=1)return g;let R=Object.assign({},N);for(let C in g){let z=N[C],F=g[C];R[C]=Array.isArray(F)?Array.isArray(z)?d(D(z,F,b)):F:typeof F=="number"?c(typeof z=="number"?z:F,F,b):F}return R}let X=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,Y=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function Q(N){let g=N.size||1,b=N.off||[0,0,0],R=N.tip||0,C=N.bank||0,z=Math.atan(N.slope||0),F=N.yaw||0,U=N.at||[0,0,0],B=Math.cos(R),M=Math.sin(R),w=Math.cos(C),L=Math.sin(C),T=Math.cos(z),I=Math.sin(z),H=Math.cos(F),q=Math.sin(F),K=V=>{let[$,j,et]=V;return[j,et]=[j*B-et*M,j*M+et*B],[$,j]=[$*w+j*L,j*w-$*L],[j,et]=[j*T+et*I,et*T-j*I],[$*H+et*q,j,et*H-$*q]};return{dir:K,pt:V=>m(K([(V[0]+b[0])*g,(V[1]+b[1])*g,(V[2]+b[2])*g]),U)}}function Z(N,g){let b=a({q:N,yaw:0,lo:0,bank:0},[0,0,0]),R={};for(let C in b)R[C]=Y.test(C)?g.pt(b[C]):X.test(C)?g.dir(b[C]):b[C];return R}i.TriCore={D:t,TAU:e,L:r,clamp:o,mix:c,ss:l,cyc:h,ease:f,soft:u,add:m,sub:p,dot:y,len:x,norm:d,cross:_,lerp:D,loop:S,reach:P,arm:O,hip:E,shoulder:v,blend:k,frame:Q,place:Z,joints:a},n&&(sc.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var Ud=On((NA,rc)=>{(function(i){"use strict";let t=typeof rc<"u"&&rc.exports,e={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(P,A)=>{let v=n[A],E=P.frame*P.frame,O=r[A]?P.muU:P.muL,k=Math.max(.25,P.fat*(1+P.low*s[A]));return[v[0]*E,v[1]*O,v[2]*k,v[3]*(.75+.25*E)]},h=P=>P.reduce((A,v)=>A+v,0),f=P=>P[0]*e.bone+P[1]*e.mus+P[2]*e.fat+P[3]*e.org,u=P=>{P=Object.assign({},a,P);let A={};for(let v in n)A[v]=Math.sqrt(h(l(P,v))/h(n[v]))*(v==="hi"&&P.pel||1);return A},m={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},p={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},y={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},x=[.4151,.5754,.4559,.3612,.4416];function d(P){P=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,P);let A=P.H/c,v={nk:1,tor:P.tor,arm:P.arm,leg:P.leg,shin:P.leg*P.shin},E={},O=[0,0,0,0],k=0,X=0,Y=p[P.sex],Q=y[P.sex]||x;for(let M in m){let[w,L,T]=m[M],I=Y?Y[M]:w,H=L?L.split(" "):null,q=H?H.map(et=>l(P,et)):[[.15,.25,.12,.48]],K=H?H.map(et=>n[et]):q,V=h(K.map(f)),$=(M==="head"?Math.pow(A,1.05):A*A*A)*v[T]*(M==="trunk"?.6+.4*P.sh:1),j=o*I/100*$*h(q.map(f))/V;E[M]=j,k+=j,[e.bone,e.mus,e.fat,e.org].forEach((et,rt)=>{let ct=o*I/100*$*h(q.map(at=>at[rt]))*et/V;O[rt]+=ct,rt===1&&(M==="thigh"||M==="shank")&&(X+=ct)})}let Z=.353*P.leg,N=.415*P.leg*P.shin,g=.101,b=.47*P.tor,R=P.H/100/(1.59+(Z+N-.768)+(b-.47)),C=(g+N+Z)*R,z=C+b*R,F={head:z+.17*R,trunk:z-Q[0]*(b+.03)*R,upperArm:z-(.05+Q[1]*.22*P.arm)*R,foreArm:z-(.05+.22*P.arm+Q[2]*.215*P.arm)*R,hand:z-(.05+.435*P.arm+.05)*R,thigh:C-Q[3]*Z*R,shank:(g+N*(1-Q[4]))*R,foot:.04},U=0;for(let M in E)U+=E[M]*F[M];let B=X/(.55*A);return{mass:k,height:P.H/100,bmi:k/Math.pow(P.H/100,2),com:U/k,leg:C,radius:.19*A*P.sh,fat:O[2]/k,muscle:O[1]/k,power:B/k,parts:E,tissue:{bone:O[0],muscle:O[1],fat:O[2],other:O[3]}}}let _=d({}).power,D=P=>{let A=d(P);return A.power/=_,A},S={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:D,MADE:S,DEN:e},t&&(rc.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var zd=On((FA,ac)=>{(function(i){"use strict";let t=typeof ac<"u"&&ac.exports,e=t?Ia():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=e,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,h={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},f=3.2,u=(D,S)=>D<S?D/S*l:l+(D-S)/(1-S)*(1-l),m=(D,S,P)=>r(h[D],u(s(S),P))[0]/f,p=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function y(D,S,P,A){A=A||{};let v=S.v*(S.size||1),E=S.on&&v>.5?a((v-.5)/1.8):0,O=n(.62+.13*v,.6,1.5)*.92,k=n((A.acc||0)/4,-1,1),X=A.slope||0;for(let[Y,Q]of[["R",0],["L",.5]]){let Z=s(S.ph+Q),N=S.sd||.3,g=Z>.8||Z<.2?O:.55+.45*O,b=D.act[Y],R=B=>m(B,Z,N)*g,C=Math.cos(e.TAU*(Z-.29)),z=-Math.sin(e.TAU*(Z-.29)),F=Z<N?Math.sin(Math.PI*Z/N):0,U=[R("glut")*(1+.4*Math.max(0,k)+2.5*Math.max(0,X)),R("quad")*(1+.35*Math.max(0,-k)+1.5*Math.abs(X)),R("ham")*(1+.3*Math.max(0,k)),R("calf")*(1+.35*Math.max(0,k)+1.8*Math.max(0,X)),R("shin"),R("psoas")*(1+.3*Math.max(0,k)),.12+.38*O*Math.max(0,z-.3*C),.12+.45*O*Math.max(0,-z+.3*C),.28+.18*O*Math.max(0,C),.1+.25*O*Math.max(0,-z),.18+.4*O*F,.15+.35*O*Math.max(0,Math.sin(e.TAU*Z))];for(let B=0;B<c;B++){let M=n(U[B],0,1)*E+.04*(1-E);b[B]+=(M-b[B])*(1-Math.exp(-P/(M>b[B]?.02:.045)))}}return D}let x=(D,S)=>{for(let P of["L","R"])for(let A=0;A<c;A++)D.act[P][A]+=(.04-D.act[P][A])*(1-Math.exp(-S/.15))},d=(D,S,P)=>{let A=n(1-Math.abs(D-S)/P,0,1);return A*A*(3-2*A)};function _(D,S,P,A,v,E){let O=Math.abs(D),k=a(A*1.1+.4),X=a(-A*1.1+.4);if(/UpperLeg$/.test(E)&&S<.8){let Y=(.868-S)/.353,Q=d(Y,.55,.52);return k>X?[1,Q*k]:[2,Q*X]}if(/LowerLeg$/.test(E)){let Y=(.515-S)/.415;return X>k*.9?[3,d(Y,.3,.42)*X]:[4,d(Y,.36,.4)*k]}if(/^hips$|UpperLeg$/.test(E))return A<0?[0,d(S,.865,.11)*X]:[5,d(S,.86,.09)*k*(O>.03?1:.3)];if(/UpperArm$/.test(E)){let Y=(O-.109)/.22;return Y<.32?[A>0?6:7,d(Y,.1,.34)]:v>-.1&&A>-.3?[8,d(Y,.62,.38)]:[9,d(Y,.58,.42)]}return/Shoulder$/.test(E)?[A>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(E)?A<-.25?[10,d(S,1.12,.2)*X*(O<.11?1:.5)]:O>.055?[11,d(S,1.05,.12)]:[11,.35*d(S,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:o,N:c,EMG:h,at:m,create:p,step:y,rest:x,where:_},t&&(ac.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var Od=On((UA,oc)=>{(function(i){"use strict";let t=typeof oc<"u"&&oc.exports,e=t?Ia():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:h,soft:f,add:u,sub:m,norm:p,lerp:y,reach:x,arm:d}=e,_={cad:1,sway:1,heel:0,knee:0,head:0},D=.145,S=78*n,P=.012,A=.105,v=.336,E=.268,O=.405,k=.575,X=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([V,$])=>V/$),Y=V=>V,Q=(V,$)=>15+18*Math.cos(s*(V-.75))+($?$.heel:0),Z=(V,$)=>[0,D*Math.cos(s*V),D*Math.sin(s*V)].map((j,et)=>j+$[et]),N=(V,$,j)=>{let et=$*n,rt=[Math.sin(j)*Math.cos(et),-Math.sin(et),Math.cos(j)*Math.cos(et)],ct=[0,-Math.cos(et),-Math.sin(et)];return[u(u(V,rt,-.098),ct,-(r.ank+P)),rt]},g=(V,$)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(V[1]-$[1],V[2]-$[2]),2))/(2*r.thigh*r.shin),-1,1))/n,b={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},R=(V,$)=>{let j=et=>[0,Math.cos(et*n),Math.sin(et*n)];V.sp=j($[0]),V.ch=j($[1]),V.hd=j($[2])},C=(()=>{let V={pt:0,tw:0,pdrop:0};R(V,b.lo);let $=e.hip(V,1),j=.5,et=1,rt=xt=>{let ft=180;for(let yt=0;yt<60;yt++)ft=Math.min(ft,g([0,xt*Math.sin(S)+$[1],-xt*Math.cos(S)+$[2]],N(Z(yt/60,[0,0,0]),Q(yt/60),0)[0]));return ft};for(let xt=0;xt<40;xt++){let ft=(j+et)/2;rt(ft)>37?j=ft:et=ft}let ct=[0,j*Math.sin(S),-j*Math.cos(S)],at=Object.assign({},V);return R(at,b.aero),{pel:ct,lo:u(ct,e.shoulder(V,1,[0,-.6,.8])),aero:u(ct,e.shoulder(at,1,[0,-.9,.3]))}})();function z(V,$,j,et){let rt=(j+et)/(r.ua+r.fa),ct=.422*rt,at=-.3*rt,xt=[.17,V[1]+at,V[2]+Math.sqrt(ct*ct-at*at-.03*.03)],ft=u($,[-.03,-j*Math.cos(20*n),j*Math.sin(20*n)]);return{hood:xt,pad:ft,bar:u(ft,[-.03,.035,et*.98])}}let F=Object.assign({crank:D,seat:u(C.pel,[0,-.098,-.015]),foot:A,wheel:v,bb:E},z(C.lo,C.aero,r.ua,r.fa)),U=(V,$,j,et,rt)=>{V.G=Object.assign({},F,z($,j,et,rt))},B=(V,$)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},_,V),up:0,hover:0,stop:1,on:0,G:F,size:$||1});function M(V,$,j){let et=Math.max(0,$.v||0),rt=(Bt,tt,bt)=>f(V,Bt,tt,bt*1.6,j);V.v=et,V.w+=et*j/v,V.gt-=j;let ct=Bt=>et/(s*v*X[Bt])*60,at=78*V.st.cad*($.stand>.5?.82:1),xt=96*V.st.cad;V.gt<=0&&(ct(V.g)>xt&&V.g<X.length-1?(V.g++,V.gt=.45):ct(V.g)<at&&V.g>0&&(V.g--,V.gt=.45));let ft=et<.35;rt("stop",ft?1:0,.22);let yt=$.coast||$.air||ft,Lt=yt?0:ct(V.g)/60;if(yt){let Bt=ft?0:.25,tt=ft?1:.5,bt=l((Bt-V.ph)/tt)*tt;V.cad=Math.min(V.cad+j*2,bt<.004?0:Math.max(.12,Math.min(1.6,bt*5))),V.ph+=Math.min(bt,V.cad*j),bt<.004&&(V.cad=0)}else rt("cad",Lt,.12),V.ph+=V.cad*j;rt("lean",a($.lean||0,0,1),.3),rt("hover",$.air?1:0,.1),rt("up",a(Math.max($.stand||0,$.air?.55:0),0,1),.22),rt("on",yt?0:1,.2)}let w=V=>.07*V.st.sway*c(V.up)*V.on*Math.sin(s*V.ph)+.07*c(V.stop),L=V=>E/V.size;function T(V){let $=w(V),j=Math.cos($),et=Math.sin($),rt=L(V);return ct=>{let at=ct[0],xt=ct[1]+rt;return[at*j+xt*et,xt*j-at*et,ct[2]]}}function I(V){let $=V.G,j=c(V.up),et=c(V.lean)*(1-j),rt=c(V.stop),ct=c(V.hover),at={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(V.w*.05),pt:0,tw:0,gL:0,gR:0},xt=V.ph,ft=Math.sin(s*xt),yt=V.on,Lt=V.st,Bt=Ot=>o(o(o(b.lo[Ot],b.aero[Ot],et),b.up[Ot],j),[16,24,4][Ot],rt)+(Ot===2?Lt.head:0)+(Ot<2?6*ct:0);R(at,[Bt(0)+j*yt*2*Math.cos(s*2*xt),Bt(1),Bt(2)]),at.pt=.035*yt*(1+j)*Math.cos(s*xt),at.tw=-.03*yt*(1+1.6*j)*Math.cos(s*xt),at.pdrop=.03*yt*ft*(1+j);let tt=L(V),bt=u(C.pel,[0,tt,0]),Tt=[0,tt+C.pel[1]+.02+.022*Math.cos(s*2*(xt-.14))*yt-.05*ct,o(-.06,-.12,ct)],kt=[.03,.845,.03],vt=y(y(bt,Tt,j),kt,rt);vt[0]+=-.028*j*yt*ft,V.pel=vt;let ae=T(V),Gt=Ot=>m(ae(Ot),vt);for(let[Ot,J,G]of[["R",-1,0],["L",1,.5]]){let ot=l(xt+G),wt=J*.06,gt=o(Q(ot,Lt),14,1-yt)+7*j*yt+ct*4,Rt=Gt(u(Z(ot,[0,0,0]),[J*A,0,0])),[Et,dt]=N(Rt,gt,wt);if(J>0&&rt>0){let[_t,At]=N([.2-vt[0],P*0-vt[1],.1-vt[2]],2,.16);Et=y(Et,_t,rt),Et[1]+=.1*Math.sin(Math.PI*rt),dt=p(y(dt,At,rt))}let[mt,St]=x(e.hip(at,J),Et,r.thigh,r.shin,[J*(.05+Lt.knee)+J*.03*j,.35,1]);at["t"+Ot]=mt,at["s"+Ot]=St,at["d"+Ot]=dt,at["e"+Ot]=dt,at["p"+Ot]=0,at["y"+Ot]=wt;let zt=y($.hood,$.bar,et);zt[1]+=.05*Math.sin(Math.PI*et),V.hand=zt;let nt=Gt([J*zt[0],zt[1],zt[2]]),pt=y([J*.75,-1,-.3],[J*.35,-1,.1],et);[at["a"+Ot],at["f"+Ot]]=d(at,J,nt,pt)}return at.lo=-vt[1],at}let H=(V,$,j)=>e.frame({size:$.unit?1:V.size,off:j,bank:$.bank,slope:$.slope,yaw:$.yaw,at:$.at}),q=(V,$,j)=>e.place($,H(V,j,V.pel||u(C.pel,[0,L(V),0])));function K(V,$){let j=V.G,et=T(V),rt=H(V,$),ct=V.size,at=(tt,bt,Tt)=>rt.pt(et([tt,bt,Tt])),xt=v/ct,ft=xt-E/ct,yt={size:ct,radius:v,spin:V.w},Lt=j.hood[2]-.115,Bt=j.hood[1]-.045;yt.bb=at(0,0,0),yt.rear=at(0,ft,-O),yt.front=at(0,ft,Math.max(k,(v+.27)/ct)),yt.seat=at(0,j.seat[1],j.seat[2]),yt.nose=at(0,j.seat[1]-.005,j.seat[2]+.16),yt.tail=at(0,j.seat[1]+.012,j.seat[2]-.1),yt.tailL=at(.068,j.seat[1]+.01,j.seat[2]-.085),yt.tailR=at(-.068,j.seat[1]+.01,j.seat[2]-.085),yt.seatTop=at(0,j.seat[1]*.8,j.seat[2]*.8),yt.headTop=at(0,Bt-.05,Lt-.075),yt.headLow=at(0,Bt-.17,Lt-.035),yt.stem=at(0,Bt,Lt);for(let[tt,bt]of[["L",1],["R",-1]]){let Tt=V.hand||j.hood;yt["wrist"+tt]=at(bt*Tt[0],Tt[1],Tt[2]),yt["bar"+tt]=at(bt*j.hood[0],Bt,Lt),yt["hood"+tt]=at(bt*j.hood[0],j.hood[1]-.02,j.hood[2]+.02),yt["lever"+tt]=at(bt*j.hood[0],j.hood[1]+.045,j.hood[2]+.075),yt["drop1"+tt]=at(bt*j.hood[0],j.hood[1]-.12,j.hood[2]-.005),yt["drop2"+tt]=at(bt*j.hood[0],j.hood[1]-.145,j.hood[2]-.12),yt["pad"+tt]=at(bt*j.pad[0],j.pad[1]-.035,j.pad[2]),yt["aero"+tt]=at(bt*j.bar[0],j.bar[1]-.03,j.bar[2]+.03),yt["tip"+tt]=at(bt*j.bar[0],j.bar[1]+.03,j.bar[2]+.1);let kt=V.ph+(bt>0?.5:0),vt=Z(kt,[0,0,0]);yt["arm"+tt]=at(bt*.055,vt[1],vt[2]),yt["ped"+tt]=at(bt*A,vt[1],vt[2]),yt["pedal"+tt]=at(bt*(A+.045),vt[1],vt[2]),yt["bb"+tt]=at(bt*.055,0,0)}return yt.dir=tt=>rt.dir(((bt,Tt,kt)=>[tt[0]*Tt+tt[1]*kt,tt[1]*Tt-tt[0]*kt,tt[2]])(0,Math.cos(w(V)),Math.sin(w(V)))),yt}i.TriBike={create:B,step:M,pose:I,body:q,parts:K,GEOM:F,tune:U,TRUNK:b,STYLE:_,GEAR:X,pitch:Q,bend:g,tilt:w},t&&(oc.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var kd=On((zA,lc)=>{(function(i){"use strict";let t=typeof lc<"u"&&lc.exports,e=t?Ia():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:h,soft:f,add:u,norm:m,loop:p,arm:y,blend:x}=e,d={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},_=.13,D=U=>U<1.3?o(.4,.61,a((U-.7)/.6,0,1)):.61+(U-1.3)*.596,S=(U,B)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:B||1,st:Object.assign({},d,U)}),P=U=>{U.one||(U.one=1)};function A(U,B,M){let w=Math.max(0,B.v||0)/U.size,L=U.ph;f(U,"v",w,.6,M),f(U,"un",a(B.under||0,0,1),.6,M),f(U,"sp",U.v>.25||B.push>.05||U.one?1:0,.75,M),U.hit="",f(U,"push",B.push==null?a(U.v/1.3,0,1):a(B.push,0,1),.45,M),U.ph+=D(U.v)*U.st.rate*M,U.fp+=M*.55,Math.floor(U.ph)!==Math.floor(L)&&(U.hit="left",U.n++),Math.floor(U.ph+.5)!==Math.floor(L+.5)&&(U.hit="right",U.n++);let T=U.push>.08||U.one,I=U.up;if((T||l(U.up)>.22)&&(U.up+=M*o(.42,.72,U.push)),Math.floor(U.up)!==Math.floor(I)&&(U.one=0,T||(U.up=Math.floor(U.up))),U.kp+=U.un<.5?(U.ph-L)*3:M*o(1.1,2.1,U.push),U.un<.5){let H=U.ph*3-U.kp;U.kp+=(H-Math.round(H))*h(M,.4)}}let v=(r.ua+r.fa)/.475,E=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],O=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],k=[.785,1],X=.875,Y=(U,B)=>U<B?U/B*.43:.43+(U-B)/(1-B)*.57,Q=(U,B)=>U<.43?U/.43*B:B+(U-.43)/.57*(1-B),Z=U=>a(.43-a((U.v-1.3)/.52,0,1)*.13+U.st.glide,.25,.55);function N(U,B,M,w,L,T){for(let[I,H,q]of[["L",1,0],["R",-1,.5]]){let K=s*(B+q),V=(T||0)+M*Math.sin(K),$=Math.pow(.5+.5*Math.cos(K+.35),1.4),j=4+w*$,et=V-j,rt=24+11*Math.cos(K),ct=L*.6,at=(xt,ft)=>[H*xt+Math.sin(ct)*Math.sin(ft*n),-Math.cos(ft*n),Math.cos(ct)*Math.sin(ft*n)];U["t"+I]=m(at(-.045,V)),U["s"+I]=m(at(-.03,et)),U["d"+I]=m(at(-.1,et+rt)),U["e"+I]=m(at(-.1,et+rt-6)),U["p"+I]=0,U["y"+I]=0}}let g=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function b(U,B){let M=U.st,w=g(),L=Z(U),T=Q(X,L),I=a((U.v-.7)/1.1,0,1),H=l(U.ph),q=0,K=Math.floor(U.ph);if(M.breath)for(let[ct,at]of[[1,0],[-1,.5]]){let xt=U.ph+at,ft=Math.floor(xt-T+.5),yt=ft*2+(ct<0?-1:0),Lt=M.breath===2?ct===M.side:(yt%M.breath+M.breath)%M.breath===0,Bt=xt-ft-T+.085;Lt&&(q+=ct*(1-c((Math.abs(Bt)-.055)/.135)))}U.br=Math.abs(q);let V=(52+9*Math.abs(q))*M.roll,$=Math.cos(s*(H-T));w.tw=V*n*$,w.pt=25*n*M.roll*Math.cos(s*(H-T-.03)),w.hy=q*88*n,w.br=U.br*.6;let j=B.sight||0,et=-12-M.head-48*j,rt=-4-10*j;w.sp=[0,1,0],w.ch=[0,Math.cos(rt*n),Math.sin(rt*n)],w.hd=m([q*.03,Math.cos(et*n*(1-.6*U.br)),Math.sin(et*n*(1-.6*U.br))]);for(let[ct,at,xt]of[["L",1,0],["R",-1,.5]]){let ft=Y(l(H+xt),L),[yt,Lt,Bt,tt,bt,Tt]=p(E,ft),kt=e.shoulder(w,at,[0,o(-.9,.7,c((Lt+.45)/.9)),0]),vt=ft>.4&&ft<.7?1-Math.abs(ft-.55)/.15:0;w["g"+ct]=0,[w["a"+ct],w["f"+ct]]=y(w,at,u(kt,[at*yt,Lt,Bt].map(ae=>ae*v)),[at*tt*o(1,M.elbow,vt),bt,Tt])}return N(w,U.kp+.12,o(6,10,I)*M.kick,o(17,30,I)*M.kick,w.pt,11),w}function R(U){let B=g(),M=l(U.up),w=Math.sin(s*(M-.42))*o(2,5,U.push),L=-6-16*c((M-.45)/.2)*(1-c((M-.8)/.18));B.sp=[0,Math.cos(w*.6*n),Math.sin(w*.6*n)],B.ch=[0,Math.cos(-w*n),Math.sin(-w*n)],B.hd=[0,Math.cos(L*n),Math.sin(L*n)],B.pt=.05*Math.sin(s*U.kp);for(let[T,I]of[["L",1],["R",-1]]){let[H,q,K,V,$,j]=p(O,M),et=e.shoulder(B,I,[0,o(-.9,.9,c((q+.45)/.9)),0]);B["g"+T]=0,[B["a"+T],B["f"+T]]=y(B,I,u(et,[I*H,q,K].map(rt=>rt*v)),[I*V,$,j])}return N(B,U.kp,o(7,14,U.push)*U.st.kick,o(22,46,U.push)*U.st.kick,0,1),B}function C(U){let B=g(),M=U.fp,w=Math.sin(s*M*.4);B.sp=[0,Math.cos(5*n),Math.sin(5*n)],B.ch=[.02*w,Math.cos(3*n),Math.sin(3*n)],B.hd=[0,1,-.03],B.br=.3*w,B.tw=.05*w;for(let[L,T,I]of[["L",1,0],["R",-1,.08]]){let H=s*(M+I),q=e.shoulder(B,T,[0,-.5,0]);B["g"+L]=0,[B["a"+L],B["f"+L]]=y(B,T,u(q,[T*(.19+.11*Math.sin(H)),-.2+.035*Math.cos(H),.27-.06*Math.sin(H)]),[T*.8,-.6,-.4])}for(let[L,T,I]of[["L",1,0],["R",-1,.5]]){let H=s*(M*.9+I),q=34+17*Math.sin(H),K=50+24*Math.cos(H-.3),V=($,j)=>m([T*$,-Math.cos(j*n),Math.sin(j*n)]);B["t"+L]=V(.14,q),B["s"+L]=V(.02,q-K),B["d"+L]=V(.05,q-K+42+10*Math.sin(H)),B["e"+L]=B["d"+L],B["p"+L]=0,B["y"+L]=0}return B}function z(U,B){B=B||{};let M=c(U.sp),w=c(U.un),L=null;if(M>0&&w<1&&(L=b(U,B)),M>0&&w>0){let T=R(U);L=L?x(L,T,w):T}if(M<1){let T=C(U);L=L?x(T,L,M):T}return L.lay=M,L}function F(U,B,M){let w=B.lay==null?1:B.lay,L=c(U.un),T=o(82*n,o(6.5*n,0,L)+(M.pitch||0),w),I=M.at||[0,0,0],H=M.unit?1:U.size,q=.008*Math.sin(s*2*U.ph)*w*(1-L),K=(o(-.62,-_,w)+q)*H*(1-L)+.015*Math.sin(s*U.fp*.4)*(1-w);return e.place(B,e.frame({size:H,tip:Math.PI/2-T,yaw:M.yaw,bank:M.bank,at:[I[0],I[1]+K,I[2]]}))}i.TriSwim={create:S,step:A,pose:z,body:F,pull:P,rate:D,glide:Z,crawl:b,STYLE:d,DEEP:_,REC:k,warp:Y,unwarp:Q},t&&(lc.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var Bf=0,ah=1,Nf=2;var oa=1,Ff=2,mr=3,$i=0,Le=1,he=2,ws=0,gr=1,oh=2,lh=3,ch=4,xr=5;var bs=100,Uf=101,zf=102,Of=103,kf=104,jo=200,As=201,Hf=202,Gf=203,la=204,ca=205,Jo=206,Ko=207,Vf=208,Wf=209,Xf=210,Yf=211,qf=212,Qf=213,jf=214,yo=0,Mo=1,_o=2,ar=3,wo=4,bo=5,or=6,Ao=7,hh=0,Jf=1,Kf=2,gi=0,uh=1,fh=2,dh=3,ph=4,mh=5,gh=6,xh=7;var vh=300,Li=301,ts=302,ha=303,ua=304,So=1e3,ui=1001,To=1002,Re=1003,Zo=1004;var yh=1005;var cn=1006,Zf=1007;var Di=1008;var Rn=1009,Mh=1010,_h=1011,vr=1012,$o=1013,Cn=1014,Wn=1015,si=1016,tl=1017,el=1018,Ss=1020,wh=35902,bh=35899,Ah=1021,Sh=1022,ri=1023,di=1026,xi=1027,Th=1028,nl=1029,es=1030,il=1031;var sl=1033,fa=33776,da=33777,pa=33778,ma=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,fl=37488,dl=37489,ga=37490,pl=37491,ml=37808,gl=37809,xl=37810,vl=37811,yl=37812,Ml=37813,_l=37814,wl=37815,bl=37816,Al=37817,Sl=37818,Tl=37819,El=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,xa=36285,Bl=36286;var Hr=2300,Eo=2301,xo=2302,th=2303,eh=2400,nh=2401,ih=2402;var $f=3200;var Eh=0,t0=1,Pn="",He="srgb",Yi="srgb-linear",Gr="linear",Me="srgb";var vo=7680;var e0=519,n0=512,i0=513,s0=514,Rh=515,r0=516,a0=517,Ch=518,Ph=519,o0=35044,va=35048;var Ih="300 es",Gn=2e3,Vr=2001;function Mm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _m={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_m.Float16Array=Float16Array);function wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){let i=Wr("canvas");return i.style.display="block",i}var hf={},lr=null;function Lh(...i){let t="THREE."+i.shift();lr?lr("log",t,...i):console.log(t,...i)}function c0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=c0(i);let t="THREE."+i.shift();if(lr)lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=c0(i);let t="THREE."+i.shift();if(lr)lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in hf||(hf[t]=!0,Zt(...i))}function h0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var u0={[yo]:yo,[_o]:or,[wo]:wo,[ar]:bo,[Mo]:Mo,[or]:_o,[Ao]:Ao,[bo]:ar},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,Ro=180/Math.PI;function ya(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function bm(i,t){return(i%t+t)%t}function Lc(i,t,e){return(1-e)*i+e*t}function Nl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Am(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zh=class zh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zh.prototype.isVector2=!0;var re=zh,mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],p=r[a+2],y=r[a+3];if(f!==y||c!==u||l!==m||h!==p){let x=c*u+l*m+h*p+f*y;x<0&&(u=-u,m=-m,p=-p,y=-y,x=-x);let d=1-o;if(x<.9995){let _=Math.acos(x),D=Math.sin(_);d=Math.sin(d*_)/D,o=Math.sin(o*_)/D,c=c*d+u*o,l=l*d+m*o,h=h*d+p*o,f=f*d+y*o}else{c=c*d+u*o,l=l*d+m*o,h=h*d+p*o,f=f*d+y*o;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*m-l*u,t[e+1]=c*p+h*u+l*f-o*m,t[e+2]=l*p+h*m+o*u-c*f,t[e+3]=h*p-o*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),m=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f-u*m*p;break;case"YXZ":this._x=u*h*f+l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f+u*m*p;break;case"ZXY":this._x=u*h*f-l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f-u*m*p;break;case"ZYX":this._x=u*h*f-l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f+u*m*p;break;case"YZX":this._x=u*h*f+l*m*p,this._y=l*m*f+u*h*p,this._z=l*h*p-u*m*f,this._w=l*h*f-u*m*p;break;case"XZY":this._x=u*h*f-l*m*p,this._y=l*m*f-u*h*p,this._z=l*h*p+u*m*f,this._w=l*h*f+u*m*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oh=class Oh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oh.prototype.isVector3=!0;var st=Oh,Dc=new st,uf=new mn,kh=class kh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],p=n[8],y=s[0],x=s[3],d=s[6],_=s[1],D=s[4],S=s[7],P=s[2],A=s[5],v=s[8];return r[0]=a*y+o*_+c*P,r[3]=a*x+o*D+c*A,r[6]=a*d+o*S+c*v,r[1]=l*y+h*_+f*P,r[4]=l*x+h*D+f*A,r[7]=l*d+h*S+f*v,r[2]=u*y+m*_+p*P,r[5]=u*x+m*D+p*A,r[8]=u*d+m*S+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,m=l*r-a*c,p=e*f+n*u+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*l-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=m*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var $t=kh,Bc=new $t,ff=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:ff,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var oe=Tm();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=Wr("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Em=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ya(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nc(s[a].image)):r.push(Nc(s[a]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Rm=0,Fc=new st,je=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=cn,a=Di,o=ri,c=Rn,l=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ya(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=vh;je.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],p=c[9],y=c[2],x=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+x)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(l+1)/2,S=(m+1)/2,P=(d+1)/2,A=(h+u)/4,v=(f+y)/4,E=(p+x)/4;return D>S&&D>P?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=A/n,r=v/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=E/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=v/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var Qt=Hh,Po=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qo=class Qo{constructor(t,e,n,s,r,a,o,c,l,h,f,u,m,p,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,m,p,y,x)}set(t,e,n,s,r,a,o,c,l,h,f,u,m,p,y,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=p,d[11]=y,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,p=o*h,y=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+p*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=p+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,p=l*h,y=l*f;e[0]=u+y*o,e[4]=p*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-p,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,p=l*h,y=l*f;e[0]=u-y*o,e[4]=-a*f,e[8]=p+m*o,e[1]=m+p*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*f,p=o*h,y=o*f;e[0]=c*h,e[4]=p*l-m,e[8]=u*l+y,e[1]=c*f,e[5]=y*l+u,e[9]=m*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,p=o*c,y=o*l;e[0]=c*h,e[4]=y-u*f,e[8]=p*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*c,m=a*l,p=o*c,y=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+y,e[5]=a*h,e[9]=m*f-p,e[2]=p*f-m,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Pm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Gi.crossVectors(n,An),Gi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Gi.crossVectors(n,An)),Gi.normalize(),Xa.crossVectors(An,Gi),s[0]=Gi.x,s[4]=Xa.x,s[8]=An.x,s[1]=Gi.y,s[5]=Xa.y,s[9]=An.y,s[2]=Gi.z,s[6]=Xa.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],p=n[2],y=n[6],x=n[10],d=n[14],_=n[3],D=n[7],S=n[11],P=n[15],A=s[0],v=s[4],E=s[8],O=s[12],k=s[1],X=s[5],Y=s[9],Q=s[13],Z=s[2],N=s[6],g=s[10],b=s[14],R=s[3],C=s[7],z=s[11],F=s[15];return r[0]=a*A+o*k+c*Z+l*R,r[4]=a*v+o*X+c*N+l*C,r[8]=a*E+o*Y+c*g+l*z,r[12]=a*O+o*Q+c*b+l*F,r[1]=h*A+f*k+u*Z+m*R,r[5]=h*v+f*X+u*N+m*C,r[9]=h*E+f*Y+u*g+m*z,r[13]=h*O+f*Q+u*b+m*F,r[2]=p*A+y*k+x*Z+d*R,r[6]=p*v+y*X+x*N+d*C,r[10]=p*E+y*Y+x*g+d*z,r[14]=p*O+y*Q+x*b+d*F,r[3]=_*A+D*k+S*Z+P*R,r[7]=_*v+D*X+S*N+P*C,r[11]=_*E+D*Y+S*g+P*z,r[15]=_*O+D*Q+S*b+P*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],p=t[3],y=t[7],x=t[11],d=t[15],_=c*m-l*u,D=o*m-l*f,S=o*u-c*f,P=a*m-l*h,A=a*u-c*h,v=a*f-o*h;return e*(y*_-x*D+d*S)-n*(p*_-x*P+d*A)+s*(p*D-y*P+d*v)-r*(p*S-y*A+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],p=t[12],y=t[13],x=t[14],d=t[15],_=e*o-n*a,D=e*c-s*a,S=e*l-r*a,P=n*c-s*o,A=n*l-r*o,v=s*l-r*c,E=h*y-f*p,O=h*x-u*p,k=h*d-m*p,X=f*x-u*y,Y=f*d-m*y,Q=u*d-m*x,Z=_*Q-D*Y+S*X+P*k-A*O+v*E;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/Z;return t[0]=(o*Q-c*Y+l*X)*N,t[1]=(s*Y-n*Q-r*X)*N,t[2]=(y*v-x*A+d*P)*N,t[3]=(u*A-f*v-m*P)*N,t[4]=(c*k-a*Q-l*O)*N,t[5]=(e*Q-s*k+r*O)*N,t[6]=(x*S-p*v-d*D)*N,t[7]=(h*v-u*S+m*D)*N,t[8]=(a*Y-o*k+l*E)*N,t[9]=(n*k-e*Y-r*E)*N,t[10]=(p*A-y*S+d*_)*N,t[11]=(f*S-h*A-m*_)*N,t[12]=(o*O-a*X-c*E)*N,t[13]=(e*X-n*O+s*E)*N,t[14]=(y*D-p*P-x*_)*N,t[15]=(h*P-f*D+u*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,m=r*h,p=r*f,y=a*h,x=a*f,d=o*f,_=c*l,D=c*h,S=c*f,P=n.x,A=n.y,v=n.z;return s[0]=(1-(y+d))*P,s[1]=(m+S)*P,s[2]=(p-D)*P,s[3]=0,s[4]=(m-S)*A,s[5]=(1-(u+d))*A,s[6]=(x+_)*A,s[7]=0,s[8]=(p+D)*v,s[9]=(x-_)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),c=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let l=1/a,h=1/o,f=1/c;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Gn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),p,y;if(c)p=r/(a-r),y=a*r/(a-r);else if(o===Gn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),p,y;if(c)p=1/(a-r),y=a/(a-r);else if(o===Gn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qo.prototype.isMatrix4=!0;var xe=Qo,qs=new st,Kn=new xe,Cm=new st(0,0,0),Pm=new st(1,1,1),Gi=new st,Xa=new st,An=new st,pf=new xe,mf=new mn,qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,gf=new st,Qs=new mn,Ti=new xe,Ya=new st,Ur=new st,Lm=new st,Dm=new mn,xf=new st(1,0,0),vf=new st(0,1,0),yf=new st(0,0,1),Mf={type:"added"},Bm={type:"removed"},js={type:"childadded",child:null},Uc={type:"childremoved",child:null},zc=!0,Oc=!0,Tn=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new qi,n=new mn,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new $t}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=zc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(vf,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(vf,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ya.copy(t):Ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Ur,Ya,this.up):Ti.lookAt(Ya,Ur,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),js.child=t,this.dispatchEvent(js),js.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bm),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=t}};Tn.DEFAULT_UP=new st(0,1,0);var Be=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),d=this._getHandJoint(l,y);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,p=.005;l.inputState.pinching&&u>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},f0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},ms={h:0,s:0,l:0};function kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=bm(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kc(a,r,t+1/3),this.g=kc(a,r,t),this.b=kc(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=f0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return oe.workingToColorSpace(tn.copy(this),t),Math.round(le(tn.r*255,0,255))*65536+Math.round(le(tn.g*255,0,255))*256+Math.round(le(tn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=He){oe.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(ms),Zn.s===0&&(Zn.h=ms.h),ms.s===0&&(ms.h=Zn.h);let n=Lc(Zn.h,ms.h,e),s=Lc(Zn.s,ms.s,e),r=Lc(Zn.l,ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ne;ne.NAMES=f0;var qr=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new st,Ei=new st,Hc=new st,Ri=new st,Js=new st,Ks=new st,_f=new st,Gc=new st,Vc=new st,Wc=new st,Xc=new Qt,Yc=new Qt,qc=new Qt,Qr=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Ei.subVectors(n,e),Hc.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Ei),c=$n.dot(Hc),l=Ei.dot(Ei),h=Ei.dot(Hc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(a,Ri.y),c.addScaledVector(o,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xc.setScalar(0),Yc.setScalar(0),qc.setScalar(0),Xc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,n),qc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(Yc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Ei.subVectors(t,e),$n.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),$n.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,n),Ks.subVectors(r,n),Gc.subVectors(t,n);let c=Js.dot(Gc),l=Ks.dot(Gc);if(c<=0&&l<=0)return e.copy(n);Vc.subVectors(t,s);let h=Js.dot(Vc),f=Ks.dot(Vc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(Js,a);Wc.subVectors(t,r);let m=Js.dot(Wc),p=Ks.dot(Wc);if(p>=0&&m<=p)return e.copy(r);let y=m*l-c*p;if(y<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Ks,o);let x=h*p-m*f;if(x<=0&&f-h>=0&&m-p>=0)return _f.subVectors(r,s),o=(f-h)/(f-h+(m-p)),e.copy(s).addScaledVector(_f,o);let d=1/(x+y+u);return a=y*d,o=u*d,e.copy(n).addScaledVector(Js,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),Qa.subVectors(this.max,zr),Zs.subVectors(t.a,zr),$s.subVectors(t.b,zr),tr.subVectors(t.c,zr),!Qc(Fm,Zs,$s,tr,Qa)))return!1;Vi.subVectors($s,Zs),Wi.subVectors(tr,$s),gs.subVectors(Zs,tr);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-gs.z,gs.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,gs.z,0,-gs.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-gs.y,gs.x,0];return Qc(e,Zs,$s,tr,Qa)?(ja.crossVectors(Vi,Wi),e=[ja.x,ja.y,ja.z],Qc(e,Zs,$s,tr,Qa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new st,new st,new st,new st,new st,new st,new st,new st],ti=new st,qa=new Vn,Zs=new st,$s=new st,tr=new st,Vi=new st,Wi=new st,gs=new st,zr=new st,Qa=new st,ja=new st,xs=new st,Fm=[1,0,0,0,1,0,0,0,1];function Qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xs.fromArray(i,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ue=new st,Ja=new re,Um=0,Ge=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=o0,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Am(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sm(t,this.array)}};var jr=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},zm=new Vn,Or=new st,jc=new st,mi=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(jc)),this.expandByPoint(Or.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Om=0,Hn=new xe,Jc=new Tn,er=new st,Sn=new Vn,kr=new Vn,ci=new st,Ka=new st,Za=new st,Ne=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mm(t)?Jr:jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ka.addVectors(this.boundingBox.min,Sn.min),Za.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ka),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ka.addVectors(Sn.min,kr.min),Za.addVectors(Sn.max,kr.max),Sn.expandByPoint(Ka),Sn.expandByPoint(Za)):(Sn.expandByPoint(kr.min),Sn.expandByPoint(kr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ci));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ci.fromBufferAttribute(o,l),c&&(er.fromBufferAttribute(t,l),ci.add(er)),s=Math.max(s,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new st,c[O]=new st;let h=new st,f=new st,u=new st,m=new re,p=new re,y=new re,x=new st,d=new st;function _(O,k,X){l[O]=l[k]=l[X]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,k),u.fromBufferAttribute(n,X),m.fromBufferAttribute(r,O),p.fromBufferAttribute(r,k),y.fromBufferAttribute(r,X),f.sub(h),u.sub(h),p.sub(m),y.sub(m);let Y=1/(p.x*y.y-y.x*p.y);isFinite(Y)&&(x.copy(f).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(Y),d.copy(u).multiplyScalar(p.x).addScaledVector(f,-y.x).multiplyScalar(Y),o[O].add(x),o[k].add(x),o[X].add(x),c[O].add(d),c[k].add(d),c[X].add(d))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let O=0,k=D.length;O<k;++O){let X=D[O],Y=X.start,Q=X.count;for(let Z=Y,N=Math.min(t.count,Y+Q);Z<N;Z+=3)_(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let S=new st,P=new st,A=new st,v=new st;function E(O){A.fromBufferAttribute(s,O),v.copy(A);let k=o[O];S.copy(k),S.sub(A.multiplyScalar(A.dot(k))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),P.crossVectors(v,k);let Y=P.dot(c[O])<0?-1:1;a.setXYZW(O,S.x,S.y,S.z,Y)}for(let O=0,k=n.count;O<k;++O)l[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new st,r=new st,a=new st,o=new st,c=new st,l=new st,h=new st,f=new st;if(t)for(let u=0,m=t.count;u<m;u+=3){let p=t.getX(u+0),y=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),m=0,p=0;for(let y=0,x=c.length;y<x;y++){o.isInterleavedBufferAttribute?m=c[y]*o.data.stride+o.offset:m=c[y]*h;for(let d=0;d<h;d++)u[p++]=l[m++]}return new Ge(u,h,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kc=new st,km=new st,Hm=new $t,ei=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kc.subVectors(n,e).cross(km.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hm.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gm=0,Ms=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=gr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new st,Zc=new st,$a=new st,to=new st,Lo=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),to.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=to.dot(this.direction),c=-to.dot($a),l=to.lengthSq(),h=Math.abs(1-a*a),f,u,m,p;if(h>0)if(f=a*c-o,u=a*o-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zc).addScaledVector($a,u),m}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,p=e.x-a.x,y=e.y-a.y,x=e.z-a.z,d=n.x-a.x,_=n.y-a.y,D=n.z-a.z,S=Math.abs(c),P=Math.abs(l),A=Math.abs(h),v,E,O,k,X,Y,Q,Z,N,g,b,R;if(S>=P&&S>=A?(O=c,Y=f,N=p,R=d,c>=0?(v=l,E=h,k=u,X=m,Q=y,Z=x,g=_,b=D):(v=h,E=l,k=m,X=u,Q=x,Z=y,g=D,b=_)):P>=A?(O=l,Y=u,N=y,R=_,l>=0?(v=h,E=c,k=m,X=f,Q=x,Z=p,g=D,b=d):(v=c,E=h,k=f,X=m,Q=p,Z=x,g=d,b=D)):(O=h,Y=m,N=x,R=D,h>=0?(v=c,E=l,k=f,X=u,Q=p,Z=y,g=d,b=_):(v=l,E=c,k=u,X=f,Q=y,Z=p,g=_,b=d)),O===0)return null;let C=v/O,z=E/O,F=1/O,U=k-C*Y,B=X-z*Y,M=Q-C*N,w=Z-z*N,L=g-C*R,T=b-z*R,I=L*w-T*M,H=U*T-B*L,q=M*B-w*U;if(s){if(I<0||H<0||q<0)return null}else if((I<0||H<0||q<0)&&(I>0||H>0||q>0))return null;let K=I+H+q;if(K===0)return null;let V=F*(I*Y+H*N+q*R);return(K>0?V<0:V>0)?null:this.at(V/K,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qi=class extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wf=new xe,vs=new Lo,eo=new mi,bf=new st,no=new st,io=new st,so=new st,Af=new st,Sf=new st,Tf=new st,ro=new re,ao=new re,oo=new re,$c=new Qt,lo=new Qt,Ef=new st,co=new st,de=class extends Tn{constructor(t=new Ne,e=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){lo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&($c.fromBufferAttribute(a[l],e),o?lo.addScaledVector($c,f):lo.addScaledVector($c.sub(n),f))}n.add(lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(eo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(eo,bf)===null||vs.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(wf.copy(r).invert(),vs.copy(t.ray).applyMatrix4(wf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let x=u[p],d=a[x.materialIndex],_=Math.max(x.start,m.start),D=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let S=_,P=D;S<P;S+=3){let A=o.getX(S),v=o.getX(S+1),E=o.getX(S+2);s=ho(this,d,t,n,l,h,f,A,v,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let x=p,d=y;x<d;x+=3){let _=o.getX(x),D=o.getX(x+1),S=o.getX(x+2);s=ho(this,a,t,n,l,h,f,_,D,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let x=u[p],d=a[x.materialIndex],_=Math.max(x.start,m.start),D=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let S=_,P=D;S<P;S+=3){let A=S,v=S+1,E=S+2;s=ho(this,d,t,n,l,h,f,A,v,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let x=p,d=y;x<d;x+=3){let _=x,D=x+1,S=x+2;s=ho(this,a,t,n,l,h,f,_,D,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Vm(i,t,e,n,s,r,a,o){let c;if(t.side===Le?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===$i,o),c===null)return null;co.copy(o),co.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(co);return l<e.near||l>e.far?null:{distance:l,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,no),i.getVertexAttribute("position",c,io),i.getVertexAttribute("position",l,so);let h=Vm(i,t,e,n,no,io,so,Ef);if(h){let f=new st;Qr.getBarycoord(Ef,no,io,so,f),s&&(i.getVertexAttribute("uv",o,ro),i.getVertexAttribute("uv",c,ao),i.getVertexAttribute("uv",l,oo),h.uv=new re().addScaledVector(ro,f.x).addScaledVector(ao,f.y).addScaledVector(oo,f.z)),r&&(i.getVertexAttribute("uv1",o,ro),i.getVertexAttribute("uv1",c,ao),i.getVertexAttribute("uv1",l,oo),h.uv1=new re().addScaledVector(ro,f.x).addScaledVector(ao,f.y).addScaledVector(oo,f.z)),a&&(i.getVertexAttribute("normal",o,Af),i.getVertexAttribute("normal",c,Sf),i.getVertexAttribute("normal",l,Tf),h.normal=new st().addScaledVector(Af,f.x).addScaledVector(Sf,f.y).addScaledVector(Tf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new st,materialIndex:0};Qr.getNormal(no,io,so,u.normal),h.face=u,h.barycoord=f}return h}var ur=class extends je{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Re,h=Re,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ys=new mi,Wm=new re(.5,.5),uo=new st,_s=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],p=r[8],y=r[9],x=r[10],d=r[11],_=r[12],D=r[13],S=r[14],P=r[15];if(s[0].setComponents(l-a,m-h,d-p,P-_).normalize(),s[1].setComponents(l+a,m+h,d+p,P+_).normalize(),s[2].setComponents(l+o,m+f,d+y,P+D).normalize(),s[3].setComponents(l-o,m-f,d-y,P-D).normalize(),n)s[4].setComponents(c,u,x,S).normalize(),s[5].setComponents(l-c,m-u,d-x,P-S).normalize();else if(s[4].setComponents(l-c,m-u,d-x,P-S).normalize(),e===Gn)s[5].setComponents(l+c,m+u,d+x,P+S).normalize();else if(e===Vr)s[5].setComponents(c,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Wm.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rf=new xe,Do=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _s),n[s].setFromProjectionMatrix(Rf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kr=class extends je{constructor(t=[],e=Li,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zr=class extends je{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends je{constructor(t,e,n=Cn,s,r,a,o=Re,c=Re,l,h=di,f=1){if(h!==di&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends ii{constructor(t,e=Cn,n=Li,s,r,a=Re,o=Re,c,l=di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ta=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fr=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,m=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(f,2));function p(y,x,d,_,D,S,P,A,v,E,O){let k=S/v,X=P/E,Y=S/2,Q=P/2,Z=A/2,N=v+1,g=E+1,b=0,R=0,C=new st;for(let z=0;z<g;z++){let F=z*X-Q;for(let U=0;U<N;U++){let B=U*k-Y;C[y]=B*_,C[x]=F*D,C[d]=Z,l.push(C.x,C.y,C.z),C[y]=0,C[x]=0,C[d]=A>0?1:-1,h.push(C.x,C.y,C.z),f.push(U/v),f.push(1-z/E),b+=1}}for(let z=0;z<E;z++)for(let F=0;F<v;F++){let U=u+F+N*z,B=u+F+N*(z+1),M=u+(F+1)+N*(z+1),w=u+(F+1)+N*z;c.push(U,B,w),c.push(B,M,w),R+=6}o.addGroup(m,R,O),m+=R,u+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ea=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new st,h=new re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var na=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,m=[],p=[],y=[],x=[];for(let d=0;d<h;d++){let _=d*u-a;for(let D=0;D<l;D++){let S=D*f-r;p.push(S,-_,0),y.push(0,0,1),x.push(D/o),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<o;_++){let D=_+l*d,S=_+l*(d+1),P=_+1+l*(d+1),A=_+1+l*d;m.push(D,S,A),m.push(S,P,A)}this.setIndex(m),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ia=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,u=(e-t)/s,m=new st,p=new re;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let d=r+x/n*a;m.x=f*Math.cos(d),m.y=f*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let x=y*(n+1);for(let d=0;d<n;d++){let _=d+x,D=_,S=_+n+1,P=_+n+2,A=_+1;o.push(D,S,A),o.push(S,P,A)}}this.setIndex(o),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var sa=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new st,u=new st,m=[],p=[],y=[],x=[];for(let d=0;d<=n;d++){let _=[],D=d/n,S=a+D*o,P=t*Math.cos(S),A=Math.sqrt(t*t-P*P),v=0;d===0&&a===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let O=E/e,k=s+O*r;f.x=-A*Math.cos(k),f.y=P,f.z=A*Math.sin(k),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),x.push(O+v,1-D),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let D=h[d][_+1],S=h[d][_],P=h[d+1][_],A=h[d+1][_+1];(d!==0||a>0)&&m.push(D,S,A),(d!==n-1||c<Math.PI)&&m.push(S,P,A)}this.setIndex(m),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Cf(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Cf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var d0={clone:Ts,merge:en},Ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ym,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new st().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var No=class extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fo=class extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=t,o=2*e-n;break;case ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nh:a=t,c=2*n-e;break;case ih:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),y=p*p,x=y*p,d=-u*x+2*u*y-u*p,_=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*p+1,D=(-1-m)*x+(1.5+m)*y+.5*p,S=m*x-m*y;for(let P=0;P!==o;++P)r[P]=d*a[h+P]+_*a[l+P]+D*a[c+P]+S*a[f+P];return r}},zo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Oo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ko=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),y=1-p;for(let x=0;x!==o;++x)r[x]=a[l+x]*y+a[c+x]*p;return r}let u=o*2,m=t-1;for(let p=0;p!==o;++p){let y=a[l+p],x=a[c+p],d=m*u+p*2,_=f[d],D=f[d+1],S=t*u+p*2,P=h[S],A=h[S+1],v=jm(n,e,_,P,s);r[p]=p0(v,y,D,A,x)}return r}};function p0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=p0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Qm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fo(t.settings)&&(n.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fo(this.settings)&&(Pf(this.settings.inTangents,t),Pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fo(this.settings)&&(If(this.settings.inTangents,t),If(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&wm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,m=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[m+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function If(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Eo;var Ji=class extends En{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Hr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="color";var Go=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Go.prototype.ValueTypeName="number";var Vo=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)mn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ra=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends En{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Hr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],p=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},m0=new Xo,Yo=class{constructor(t){this.manager=t!==void 0?t:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=new st,mo=new mn,hi=new st,aa=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(po,mo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(po,mo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xi=new st,Lf=new re,Df=new re,ln=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Lf,Df),e.subVectors(Df,Lf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dr=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Zi=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ir=-90,sr=1,pr=class extends Tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new ln(ir,sr,t,e);r.layers=this.layers,this.add(r);let a=new ln(ir,sr,t,e);a.layers=this.layers,this.add(a);let o=new ln(ir,sr,t,e);o.layers=this.layers,this.add(o);let c=new ln(ir,sr,t,e);c.layers=this.layers,this.add(c);let l=new ln(ir,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},qo=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nh="\\[\\]\\.:\\/",Jm=new RegExp("["+Nh+"]","g"),Fh="[^"+Nh+"]",Km="[^"+Nh.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",Fh),$m=/(WCOD+)?/.source.replace("WCOD",Km),tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),ng=new RegExp("^"+Zm+$m+tg+eg+"$"),ig=["material","materials","bones","map"],go=["__proto__","constructor","prototype"],sh=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(t){let e=ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(n)||go.includes(e.objectIndex)||go.includes(s)||go.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=sh;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);var Gh=class Gh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gh.prototype.isMatrix2=!0;var rh=Gh;function Uh(i,t,e,n){let s=sg(n);switch(e){case Ah:return i*t;case Th:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case es:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case Sh:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case fa:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case cl:case hl:case fl:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:case ga:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(i){switch(i){case Rn:case Mh:return{byteLength:1,components:1};case vr:case _h:case si:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Cn:case $o:case Wn:return{byteLength:4,components:1};case wh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function U0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ag(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let p=1;p<u.length;p++){let y=u[m],x=u[p];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,u[m]=x)}u.length=m+1;for(let p=0,y=u.length;p<y;p++){let x=u[p];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zg=`#ifdef USE_ANISOTROPY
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`uniform sampler2D dfgLUT;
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
}`,r1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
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
#endif`,_1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Ax=`#define MATCAP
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
}`,Sx=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Bx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:og,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:hg,alphatest_fragment:ug,alphatest_pars_fragment:fg,aomap_fragment:dg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:gg,begin_vertex:xg,beginnormal_vertex:vg,bsdfs:yg,iridescence_fragment:Mg,bumpmap_pars_fragment:_g,clipping_planes_fragment:wg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Sg,color_fragment:Tg,color_pars_fragment:Eg,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Lg,displacementmap_vertex:Dg,emissivemap_fragment:Bg,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:Ug,envmap_fragment:zg,envmap_common_pars_fragment:Og,envmap_pars_fragment:kg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:Zg,envmap_vertex:Gg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:Yg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Qg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Kg,lights_toon_fragment:$g,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:a1,lights_fragment_end:o1,lightprobes_pars_fragment:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:h1,logdepthbuf_pars_vertex:u1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:v1,morphinstance_vertex:y1,morphcolor_vertex:M1,morphnormal_vertex:_1,morphtarget_pars_vertex:w1,morphtarget_vertex:b1,normal_fragment_begin:A1,normal_fragment_maps:S1,normal_pars_fragment:T1,normal_pars_vertex:E1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:L1,iridescence_pars_fragment:D1,opaque_fragment:B1,packing:N1,premultiplied_alpha_fragment:F1,project_vertex:U1,dithering_fragment:z1,dithering_pars_fragment:O1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:V1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:Y1,skinning_pars_vertex:q1,skinning_vertex:Q1,skinnormal_vertex:j1,specularmap_fragment:J1,specularmap_pars_fragment:K1,tonemapping_fragment:Z1,tonemapping_pars_fragment:$1,transmission_fragment:tx,transmission_pars_fragment:ex,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:lx,backgroundCube_frag:cx,cube_vert:hx,cube_frag:ux,depth_vert:fx,depth_frag:dx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:xx,linedashed_vert:vx,linedashed_frag:yx,meshbasic_vert:Mx,meshbasic_frag:_x,meshlambert_vert:wx,meshlambert_frag:bx,meshmatcap_vert:Ax,meshmatcap_frag:Sx,meshnormal_vert:Tx,meshnormal_frag:Ex,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Px,meshphysical_frag:Ix,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:Bx,points_frag:Nx,shadow_vert:Fx,shadow_frag:Ux,sprite_vert:zx,sprite_frag:Ox},wa=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:ws});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=cn),new pr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pr(1,10,null),this._boxMesh=new de(new fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ol(i,t,e){return new wa(i,{minFilter:Di,generateMipmaps:t,type:si,colorSpace:Yi,depthBuffer:e})}function Mr(i,t,e){return new _e({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Le,blending:ws,depthTest:!1,depthWrite:!1})}function g0(i){return Mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x0(i){return Mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kx=256,v0=256,Hx=512,Xh=class{constructor(t){this._cubeMapGenerator=new zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nl(6/r),16),kx),o=Math.min(2*a,v0),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ol(a,!1,!1),n.texture.minFilter=cn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Li||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Nl(s),v0),Hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gx(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},yi={basic:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:en([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:en([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:en([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:en([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:en([Ut.points,Ut.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:en([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:en([Ut.common,Ut.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:en([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:en([Ut.sprite,Ut.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:en([Ut.common,Ut.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:en([Ut.lights,Ut.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};yi.physical={uniforms:en([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Fl={r:0,b:0,g:0},Vx=new xe,z0=new $t;z0.set(-1,0,0,0,1,0,0,0,1);function Wx(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,m=new WeakMap,p=null;function y(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let v=A.mapping;(v===Li||v===ts||v===ha||v===ua)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=x(P):A=t.get(A)}return A}function x(P){let A=P.background,v=m.get(P);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(P,v));let E=P.backgroundBlurriness;if(v.texture!==A||v.version!==A.pmremVersion||v.blurriness!==E){let O=A.image;if(!(O&&(A.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;p===null&&(p=new Xh(i)),v.renderTarget=p.fromTexture(A,E,v.renderTarget),v.texture!==A&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),A.addEventListener("dispose",v.onTextureDispose),v.texture=A),v.version=A.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function d(P){let A=!1,v=y(P);v===null?D(a,o):v&&v.isColor&&(D(v,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(P,A){let v=y(A);v&&v.isCubeTexture?(l===void 0&&(l=new de(new fr(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:Ts(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,O,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(z0),l.material.toneMapped=oe.getTransfer(v.colorSpace)!==Me,(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new de(new na(2,2),new _e({name:"BackgroundMaterial",uniforms:Ts(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=oe.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function D(P,A){P.getRGB(Fl,Bh(i)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,A,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(P,A=1){a.set(P),o=A,D(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,D(a,o)},render:d,addToRenderList:_,dispose:S}}function Xx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(X,Y,Q,Z,N){let g=!1,b=f(X,Z,Q,Y);r!==b&&(r=b,l(r.object)),g=m(X,Z,Q,N),g&&p(X,Z,Q,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(g||a)&&(a=!1,S(X,Y,Q,Z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(X){return i.bindVertexArray(X)}function h(X){return i.deleteVertexArray(X)}function f(X,Y,Q,Z){let N=Z.wireframe===!0,g=n[Y.id];g===void 0&&(g={},n[Y.id]=g);let b=X.isInstancedMesh===!0?X.id:0,R=g[b];R===void 0&&(R={},g[b]=R);let C=R[Q.id];C===void 0&&(C={},R[Q.id]=C);let z=C[N];return z===void 0&&(z=u(c()),C[N]=z),z}function u(X){let Y=[],Q=[],Z=[];for(let N=0;N<e;N++)Y[N]=0,Q[N]=0,Z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:Q,attributeDivisors:Z,object:X,attributes:{},index:null}}function m(X,Y,Q,Z){let N=r.attributes,g=Y.attributes,b=0,R=Q.getAttributes();for(let C in R)if(R[C].location>=0){let F=N[C],U=g[C];if(U===void 0&&(C==="instanceMatrix"&&X.instanceMatrix&&(U=X.instanceMatrix),C==="instanceColor"&&X.instanceColor&&(U=X.instanceColor)),F===void 0||F.attribute!==U||U&&F.data!==U.data)return!0;b++}return r.attributesNum!==b||r.index!==Z}function p(X,Y,Q,Z){let N={},g=Y.attributes,b=0,R=Q.getAttributes();for(let C in R)if(R[C].location>=0){let F=g[C];F===void 0&&(C==="instanceMatrix"&&X.instanceMatrix&&(F=X.instanceMatrix),C==="instanceColor"&&X.instanceColor&&(F=X.instanceColor));let U={};U.attribute=F,F&&F.data&&(U.data=F.data),N[C]=U,b++}r.attributes=N,r.attributesNum=b,r.index=Z}function y(){let X=r.newAttributes;for(let Y=0,Q=X.length;Y<Q;Y++)X[Y]=0}function x(X){d(X,0)}function d(X,Y){let Q=r.newAttributes,Z=r.enabledAttributes,N=r.attributeDivisors;Q[X]=1,Z[X]===0&&(i.enableVertexAttribArray(X),Z[X]=1),N[X]!==Y&&(i.vertexAttribDivisor(X,Y),N[X]=Y)}function _(){let X=r.newAttributes,Y=r.enabledAttributes;for(let Q=0,Z=Y.length;Q<Z;Q++)Y[Q]!==X[Q]&&(i.disableVertexAttribArray(Q),Y[Q]=0)}function D(X,Y,Q,Z,N,g,b){b===!0?i.vertexAttribIPointer(X,Y,Q,N,g):i.vertexAttribPointer(X,Y,Q,Z,N,g)}function S(X,Y,Q,Z){y();let N=Z.attributes,g=Q.getAttributes(),b=Y.defaultAttributeValues;for(let R in g){let C=g[R];if(C.location>=0){let z=N[R];if(z===void 0&&(R==="instanceMatrix"&&X.instanceMatrix&&(z=X.instanceMatrix),R==="instanceColor"&&X.instanceColor&&(z=X.instanceColor)),z!==void 0){let F=z.normalized,U=z.itemSize,B=t.get(z);if(B===void 0)continue;let M=B.buffer,w=B.type,L=B.bytesPerElement,T=w===i.INT||w===i.UNSIGNED_INT||z.gpuType===$o;if(z.isInterleavedBufferAttribute){let I=z.data,H=I.isInterleavedBuffer===!0?I.stride:I.itemSize,q=z.offset;if(I.isInstancedInterleavedBuffer||I.isInstancedBufferAttribute){for(let K=0;K<C.locationSize;K++)d(C.location+K,I.meshPerAttribute);X.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let K=0;K<C.locationSize;K++)x(C.location+K);i.bindBuffer(i.ARRAY_BUFFER,M);for(let K=0;K<C.locationSize;K++)D(C.location+K,U/C.locationSize,w,F,H*L,(q+U/C.locationSize*K)*L,T)}else{if(z.isInstancedBufferAttribute){for(let I=0;I<C.locationSize;I++)d(C.location+I,z.meshPerAttribute);X.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let I=0;I<C.locationSize;I++)x(C.location+I);i.bindBuffer(i.ARRAY_BUFFER,M);for(let I=0;I<C.locationSize;I++)D(C.location+I,U/C.locationSize,w,F,U*L,U/C.locationSize*I*L,T)}}else if(b!==void 0){let F=b[R];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(C.location,F);break;case 3:i.vertexAttrib3fv(C.location,F);break;case 4:i.vertexAttrib4fv(C.location,F);break;default:i.vertexAttrib1fv(C.location,F)}}}}_()}function P(){O();for(let X in n){let Y=n[X];for(let Q in Y){let Z=Y[Q];for(let N in Z){let g=Z[N];for(let b in g)h(g[b].object),delete g[b];delete Z[N]}}delete n[X]}}function A(X){if(n[X.id]===void 0)return;let Y=n[X.id];for(let Q in Y){let Z=Y[Q];for(let N in Z){let g=Z[N];for(let b in g)h(g[b].object),delete g[b];delete Z[N]}}delete n[X.id]}function v(X){for(let Y in n){let Q=n[Y];for(let Z in Q){let N=Q[Z];if(N[X.id]===void 0)continue;let g=N[X.id];for(let b in g)h(g[b].object),delete g[b];delete N[X.id]}}}function E(X){for(let Y in n){let Q=n[Y],Z=X.isInstancedMesh===!0?X.id:0,N=Q[Z];if(N!==void 0){for(let g in N){let b=N[g];for(let R in b)h(b[R].object),delete b[R];delete N[g]}delete Q[Z],Object.keys(Q).length===0&&delete n[Y]}}}function O(){k(),a=!0,r!==s&&(r=s,l(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:k,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function Yx(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ri&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==Wn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:_,maxVaryings:D,maxFragmentUniforms:S,maxSamples:P,samples:A}}function Qx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let p=f.clippingPlanes,y=f.clipIntersection,x=f.clipShadows,d=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let _=r?0:n,D=_*4,S=d.clippingState||null;c.value=S,S=h(p,u,D,m);for(let P=0;P!==D;++P)S[P]=e[P];d.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,p){let y=f!==null?f.length:0,x=null;if(y!==0){if(x=c.value,p!==!0||x===null){let d=m+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<d)&&(x=new Float32Array(d));for(let D=0,S=m;D!==y;++D,S+=4)a.copy(f[D]).applyMatrix4(_,o),a.normal.toArray(x,S),x[S+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var y0=256,jx=3,Jx=20,O0=256,k0=16,Kx=3,Zx=new st,$x=new ne,kl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,p=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor($x));let x=new pr(n,s,h);return x.position.copy(o),x.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(y0,Nl(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===ts?this._setSize(t.image.length===0?y0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ol(t,!1,!1),n=Math.log2(t)-jx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tv(),this._integrationMaterial=ev());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/k0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Kx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(O0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function tv(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${O0}u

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
	`)}function ev(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:k0}},`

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
	`)}function nv(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jx}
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
	`)}function iv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===ha||m===ua)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new wa(p.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,p=m===ha||m===ua,y=m===Li||m===ts;if(p||y){let x=e.get(u),d=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new kl(i)),x=p?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let _=u.image;return p&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new kl(i)),x=p?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,m){return m===ha?u.mapping=Li:m===ua&&(u.mapping=ts),u}function c(u){let m=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&m++;return m===p}function l(u){let m=u.target;m.removeEventListener("dispose",l);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function sv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function rv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function f(p){let y=p.index,x=p.attributes.position,d=0;if(x===void 0)return;let _=y!==null?y.count:x.count-1,D=x.count>=65535?Jr:jr,S=new D(Math.ceil(_/3)*6,1),P=S.array;if(y!==null){let v=y.array;d=y.version;for(let E=0,O=0;E<_;E+=3){let k=v[E+0],X=v[E+1],Y=v[E+2];P[O++]=k,P[O++]=X,P[O++]=X,P[O++]=Y,P[O++]=Y,P[O++]=k}}else{d=x.version;for(let v=0,E=0;v<_;v+=3){let O=v+0,k=v+1,X=v+2;P[E++]=O,P[E++]=k,P[E++]=k,P[E++]=X,P[E++]=X,P[E++]=O}}S.version=d;let A=r.get(p);A&&t.remove(A),r.set(p,S)}function u(p){let y=r.get(p);if(y){let x=p.index;x!==null&&y.version<x.version&&f(p)}else f(p);return r.get(p)}function m(){for(let p in s){let y=s[p].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function av(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let y=0;for(let x=0;x<m;x++)y+=u[x];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ov(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lv(i,t,e){let n=new WeakMap,s=new Qt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let O=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],D=0;m===!0&&(D=1),p===!0&&(D=2),y===!0&&(D=3);let S=o.attributes.position.count*D,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*P*4*f),v=new Xr(A,S,P,f);v.type=Wn,v.needsUpdate=!0;let E=D*4;for(let k=0;k<f;k++){let X=x[k],Y=d[k],Q=_[k],Z=S*P*4*k;for(let N=0;N<X.count;N++){let g=N*E;m===!0&&(s.fromBufferAttribute(X,N),A[Z+g+0]=s.x,A[Z+g+1]=s.y,A[Z+g+2]=s.z,A[Z+g+3]=0),p===!0&&(s.fromBufferAttribute(Y,N),A[Z+g+4]=s.x,A[Z+g+5]=s.y,A[Z+g+6]=s.z,A[Z+g+7]=0),y===!0&&(s.fromBufferAttribute(Q,N),A[Z+g+8]=s.x,A[Z+g+9]=s.y,A[Z+g+10]=s.z,A[Z+g+11]=Q.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new re(S,P)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let p=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function cv(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hv={[uh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[xh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function uv(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ne;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let f=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new de(h,f),m=new dr(-1,1,1,-1,0,1),p=null,y=null,x=!1,d,_=null,D=[],S=!1,P=performance.now();this.setSize=function(A,v){a.setSize(A,v),o!==null&&o.setSize(A,v),c!==null&&c.setSize(A,v);for(let E=0;E<D.length;E++){let O=D[E];O.setSize&&O.setSize(A,v)}},this.setEffects=function(A){D=A,S=D.length>0&&D[0].isRenderPass===!0;let v=a.width,E=a.height;D.length>0&&o===null&&(o=new hn(v,E,{type:si,depthBuffer:!1,stencilBuffer:!1}),c=new hn(v,E,{type:si,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&D.some(k=>k.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&l===null&&(l=new ii(v,E),r===!0&&(l.format=xi,l.type=Ss)),a.dispose(),a.depthTexture=O?l:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let k=0;k<D.length;k++){let X=D[k];X.setSize&&X.setSize(v,E),O&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(l)}},this.begin=function(A,v){if(x||A.toneMapping===gi&&D.length===0)return!1;if(_=v,v!==null){let E=v.width,O=v.height;(a.width!==E||a.height!==O)&&this.setSize(E,O)}return S===!1&&A.setRenderTarget(a),d=A.toneMapping,A.toneMapping=gi,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=d,x=!0;let v=performance.now(),E=(v-P)/1e3;P=v;let O=a,k=o;for(let X=0;X<D.length;X++){let Y=D[X];Y.enabled!==!1&&(Y.render(A,k,O,E),Y.needsSwap!==!1&&(O=k,k=k===o?c:o))}if(p!==A.outputColorSpace||y!==A.toneMapping){p=A.outputColorSpace,y=A.toneMapping,f.defines={},oe.getTransfer(p)===Me&&(f.defines.SRGB_TRANSFER="");let X=hv[y];X&&(f.defines[X]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,A.setRenderTarget(_),A.render(u,m),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var H0=new je,G0=new ii(1,1),V0=new $r(1),W0=new Xr,X0=new Io,Y0=new Kr,M0=[],_0=[],w0=new Float32Array(16),b0=new Float32Array(9),A0=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=M0[s];if(r===void 0&&(r=new Float32Array(s),M0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gl(i,t){let e=_0[t];e===void 0&&(e=new Int32Array(t),_0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;A0.set(n),i.uniformMatrix2fv(this.addr,!1,A0),We(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;b0.set(n),i.uniformMatrix3fv(this.addr,!1,b0),We(e,n)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;w0.set(n),i.uniformMatrix4fv(this.addr,!1,w0),We(e,n)}}function yv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Vl(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(G0):r=H0,e.setTexture2D(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||X0,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(V0):r=Y0,e.setTextureCube(t||r,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||W0,s)}function Iv(i){switch(i){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return Mv;case 35668:case 35672:return _v;case 35669:case 35673:return wv;case 5125:return bv;case 36294:return Av;case 36295:return Sv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Lv(i,t){i.uniform1fv(this.addr,t)}function Dv(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function Bv(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function Fv(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Uv(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zv(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ov(i,t){i.uniform1iv(this.addr,t)}function kv(i,t){i.uniform2iv(this.addr,t)}function Hv(i,t){i.uniform3iv(this.addr,t)}function Gv(i,t){i.uniform4iv(this.addr,t)}function Vv(i,t){i.uniform1uiv(this.addr,t)}function Wv(i,t){i.uniform2uiv(this.addr,t)}function Xv(i,t){i.uniform3uiv(this.addr,t)}function Yv(i,t){i.uniform4uiv(this.addr,t)}function qv(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vl(G0):a=H0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Qv(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||X0,r[a])}function jv(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vl(V0):a=Y0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Jv(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||W0,r[a])}function Kv(i){switch(i){case 5126:return Lv;case 35664:return Dv;case 35665:return Bv;case 35666:return Nv;case 35674:return Fv;case 35675:return Uv;case 35676:return zv;case 5124:case 35670:return Ov;case 35667:case 35671:return kv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Jv}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kv(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function S0(i,t){i.seq.push(t),i.map[t.id]=t}function Zv(i,t,e){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),a=Vh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){S0(e,l===void 0?new Yh(o,i,t):new qh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Qh(o),S0(e,f)),e=f}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Zv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function T0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $v=37297,ty=0;function ey(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var E0=new $t;function ny(i){oe._getMatrix(E0,oe.workingColorSpace,i);let t=`mat3( ${E0.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function R0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ey(i.getShaderSource(t),o)}else return r}function iy(i,t){let e=ny(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sy={[uh]:"Linear",[fh]:"Reinhard",[dh]:"Cineon",[ph]:"ACESFilmic",[gh]:"AgX",[xh]:"Neutral",[mh]:"Custom"};function ry(i,t){let e=sy[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new st;function ay(){oe.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function ly(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _a(i){return i!==""}function C0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function P0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(hy,uy)}function uy(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(i){return i.replace(fy,dy)}function dy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function L0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var py={[oa]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function my(i){return py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gy={[ts]:"ENVMAP_MODE_REFRACTION"};function xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vy={[hh]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function yy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vy[i.combine]||"ENVMAP_BLENDING_NONE"}function My(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=my(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xy(e),f=yy(e),u=oy(e),m=ly(r),p=s.createProgram(),y,x,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_a).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_a).join(`
`),x.length>0&&(x+=`
`)):(y=[L0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),x=[L0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?se.tonemapping_pars_fragment:"",e.toneMapping!==gi?ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,iy("linearToOutputTexel",e.outputColorSpace),ay(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=jh(a),a=C0(a,e),a=P0(a,e),o=jh(o),o=C0(o,e),o=P0(o,e),a=I0(a),o=I0(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=d+y+a,D=d+x+o,S=T0(s,s.VERTEX_SHADER,_),P=T0(s,s.FRAGMENT_SHADER,D);s.attachShader(p,S),s.attachShader(p,P),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(k){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(p)||"",Y=s.getShaderInfoLog(S)||"",Q=s.getShaderInfoLog(P)||"",Z=X.trim(),N=Y.trim(),g=Q.trim(),b=!0,R=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(b=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,P);else{let C=R0(s,S,"vertex"),z=R0(s,P,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+Z+`
`+C+`
`+z)}else Z!==""?Zt("WebGLProgram: Program Info Log:",Z):(N===""||g==="")&&(R=!1);R&&(k.diagnostics={runnable:b,programLog:Z,vertexShader:{log:N,prefix:y},fragmentShader:{log:g,prefix:x}})}s.deleteShader(S),s.deleteShader(P),v=new yr(s,p),E=cy(s,p)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,$v)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ty++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=P,this}var _y=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=_y++,this.code=t,this.usedTimes=0}};function wy(i){return i===es||i===ga||i===xa}function by(i,t,e,n,s,r){let a=new Yr,o=new Jh,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,E,O,k,X,Y){let Q=k.fog,Z=X.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?k.environment:null,g=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,b=t.get(v.envMap||N,g),R=u[v.type],C=n.precision;v.precision!==null&&(C=n.getMaxPrecision(v.precision),C!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",C,"instead."));let z=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,F=z!==void 0?z.length:0,U=0;Z.morphAttributes.position!==void 0&&(U=1),Z.morphAttributes.normal!==void 0&&(U=2),Z.morphAttributes.color!==void 0&&(U=3);let B,M,w,L;if(R){let Nt=yi[R];B=Nt.vertexShader,M=Nt.fragmentShader}else{B=v.vertexShader,M=v.fragmentShader;let Nt=o.getVertexShaderStage(v),Vt=o.getFragmentShaderStage(v);o.update(v,Nt,Vt),w=Nt.id,L=Vt.id}let T=i.getRenderTarget(),I=i.state.buffers.depth.getReversed(),H=X.isInstancedMesh===!0,q=X.isBatchedMesh===!0,K=!!v.map,V=!!v.matcap,$=!!b,j=$&&b.isPMREMTexture===!0,et=!!v.aoMap,rt=!!v.lightMap,ct=!!v.bumpMap&&v.wireframe===!1,at=!!v.normalMap,xt=!!v.displacementMap,ft=!!v.emissiveMap,yt=!!v.metalnessMap,Lt=!!v.roughnessMap,Bt=v.anisotropy>0,tt=v.clearcoat>0,bt=v.diffuseRoughness>0,Tt=v.dispersion>0,kt=v.retroreflectivity>0,vt=v.iridescence>0,ae=v.sheen>0,Gt=v.transmission>0,Ot=Bt&&!!v.anisotropyMap,J=tt&&!!v.clearcoatMap,G=tt&&!!v.clearcoatNormalMap,ot=tt&&!!v.clearcoatRoughnessMap,wt=bt&&!!v.diffuseRoughnessMap,gt=vt&&!!v.iridescenceMap,Rt=vt&&!!v.iridescenceThicknessMap,Et=ae&&!!v.sheenColorMap,dt=ae&&!!v.sheenRoughnessMap,mt=!!v.specularMap,St=!!v.specularColorMap,zt=!!v.specularIntensityMap,nt=Gt&&!!v.transmissionMap,pt=Gt&&!!v.thicknessMap,_t=!!v.gradientMap,At=!!v.alphaMap,It=v.alphaTest>0,Dt=!!v.alphaHash,Jt=!!v.extensions,Mt=gi;v.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let te=j?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Yt={shaderID:R,shaderType:v.type,shaderName:v.name,vertexShader:B,fragmentShader:M,defines:v.defines,customVertexShaderID:w,customFragmentShaderID:L,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:C,batching:q,batchingColor:q&&X._colorsTexture!==null,instancing:H,instancingColor:H&&X.instanceColor!==null,instancingMorph:H&&X.morphTexture!==null,outputColorSpace:T===null?i.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:K,matcap:V,envMap:$,envMapMode:$&&b.mapping,envMapPMREM:j,envMapMaxLod:j?te.length-1:null,envMapSize:j?te[0].width:null,aoMap:et,lightMap:rt,bumpMap:ct,normalMap:at,displacementMap:xt,emissiveMap:ft,normalMapObjectSpace:at&&v.normalMapType===t0,normalMapTangentSpace:at&&v.normalMapType===Eh,packedNormalMap:at&&v.normalMapType===Eh&&wy(v.normalMap.format),metalnessMap:yt,roughnessMap:Lt,anisotropy:Bt,anisotropyMap:Ot,clearcoat:tt,clearcoatMap:J,clearcoatNormalMap:G,clearcoatRoughnessMap:ot,diffuseRoughness:bt,diffuseRoughnessMap:wt,dispersion:Tt,retroreflection:kt,iridescence:vt,iridescenceMap:gt,iridescenceThicknessMap:Rt,sheen:ae,sheenColorMap:Et,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:St,specularIntensityMap:zt,transmission:Gt,transmissionMap:nt,thicknessMap:pt,gradientMap:_t,opaque:v.transparent===!1&&v.blending===gr&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:It,alphaHash:Dt,combine:v.combine,mapUv:K&&m(v.map.channel),aoMapUv:et&&m(v.aoMap.channel),lightMapUv:rt&&m(v.lightMap.channel),bumpMapUv:ct&&m(v.bumpMap.channel),normalMapUv:at&&m(v.normalMap.channel),displacementMapUv:xt&&m(v.displacementMap.channel),emissiveMapUv:ft&&m(v.emissiveMap.channel),metalnessMapUv:yt&&m(v.metalnessMap.channel),roughnessMapUv:Lt&&m(v.roughnessMap.channel),anisotropyMapUv:Ot&&m(v.anisotropyMap.channel),clearcoatMapUv:J&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:G&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:dt&&m(v.sheenRoughnessMap.channel),specularMapUv:mt&&m(v.specularMap.channel),specularColorMapUv:St&&m(v.specularColorMap.channel),specularIntensityMapUv:zt&&m(v.specularIntensityMap.channel),transmissionMapUv:nt&&m(v.transmissionMap.channel),thicknessMapUv:pt&&m(v.thicknessMap.channel),alphaMapUv:At&&m(v.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(at||Bt),vertexNormals:!!Z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Z.attributes.uv&&(K||At),fog:!!Q,useFog:v.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||Z.attributes.normal===void 0&&at===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:I,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:U,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:K&&v.map.isVideoTexture===!0&&oe.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:ft&&v.emissiveMap.isVideoTexture===!0&&oe.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===he,flipSided:v.side===Le,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&v.extensions.multiDraw===!0||q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)E.push(O),E.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(x(E,v),d(E,v)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function d(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let E=u[v.type],O;if(E){let k=yi[E];O=d0.clone(k.uniforms)}else O=v.uniforms;return O}function D(v,E){let O=h.get(E);return O!==void 0?++O.usedTimes:(O=new My(i,E,v,s),l.push(O),h.set(E,O)),O}function S(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:D,releaseProgram:S,releaseShaderCache:P,programs:l,dispose:A}}function Ay(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function D0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function B0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,p,y,x,d){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:m,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:d},i[t]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=p,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=x,_.group=d),t++,_}function c(u,m,p,y,x,d,_){_.reversedDepth===!0&&(x=-x);let D=o(u,m,p,y,x,d);p.transmission>0?n.push(D):p.transparent===!0?s.push(D):e.push(D)}function l(u,m,p,y,x,d){let _=o(u,m,p,y,x,d);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,m){e.length>1&&e.sort(u||Sy),n.length>1&&n.sort(m||D0),s.length>1&&s.sort(m||D0)}function f(){for(let u=t,m=i.length;u<m;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Ty(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new B0,i.set(n,[a])):s>=r.length?(a=new B0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new ne};break;case"SpotLight":e={position:new st,direction:new st,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function Ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cy=0;function Py(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iy(i){let t=new Ey,e=Ry(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new st,r=new xe,a=new xe;function o(l){let h=0,f=0,u=0,m=0,p=0,y=0,x=0,d=0,_=0,D=0,S=0,P=0,A=0,v=0,E=0,O=0;l.sort(Py);for(let X=0,Y=l.length;X<Y;X++){let Q=l[X],Z=Q.color,N=Q.intensity,g=Q.distance,b=null;if(Q.shadow&&Q.shadow.map&&(Q.shadow.map.texture.format===es?b=Q.shadow.map.texture:b=Q.shadow.map.depthTexture||Q.shadow.map.texture),Q.isAmbientLight)h+=Z.r*N,f+=Z.g*N,u+=Z.b*N;else if(Q.isSunLight){let R=t.get(Q);if(R.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let C=Q.shadow,z=e.get(Q);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=b;let F=C.getViewportCount();for(let U=0;U<F;U++)n.sunShadowMatrix[y+U]=C.getMatrix(U),n.sunShadowCascade[y+U]=C._cascadeData[U];y+=F,p++}n.sun[m]=R,m++}else if(Q.isDirectionalLight){let R=t.get(Q);if(R.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let C=Q.shadow,z=e.get(Q);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,n.directionalShadow[x]=z,n.directionalShadowMap[x]=b,n.directionalShadowMatrix[x]=Q.shadow.matrix,P++}n.directional[x]=R,x++}else if(Q.isSpotLight){let R=t.get(Q);R.position.setFromMatrixPosition(Q.matrixWorld),R.color.copy(Z).multiplyScalar(N),R.distance=g,R.coneCos=Math.cos(Q.angle),R.penumbraCos=Math.cos(Q.angle*(1-Q.penumbra)),R.decay=Q.decay,n.spot[_]=R;let C=Q.shadow;if(Q.map&&(n.spotLightMap[E]=Q.map,E++,C.updateMatrices(Q),Q.castShadow&&O++),n.spotLightMatrix[_]=C.matrix,Q.castShadow){let z=e.get(Q);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=b,v++}_++}else if(Q.isRectAreaLight){let R=t.get(Q);R.color.copy(Z).multiplyScalar(N),R.halfWidth.set(Q.width*.5,0,0),R.halfHeight.set(0,Q.height*.5,0),n.rectArea[D]=R,D++}else if(Q.isPointLight){let R=t.get(Q);if(R.color.copy(Q.color).multiplyScalar(Q.intensity),R.distance=Q.distance,R.decay=Q.decay,Q.castShadow){let C=Q.shadow,z=e.get(Q);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,z.shadowCameraNear=C.camera.near,z.shadowCameraFar=C.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=b,n.pointShadowMatrix[d]=Q.shadow.matrix,A++}n.point[d]=R,d++}else if(Q.isHemisphereLight){let R=t.get(Q);R.skyColor.copy(Q.color).multiplyScalar(N),R.groundColor.copy(Q.groundColor).multiplyScalar(N),n.hemi[S]=R,S++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let k=n.hash;(k.sunLength!==m||k.directionalLength!==x||k.pointLength!==d||k.spotLength!==_||k.rectAreaLength!==D||k.hemiLength!==S||k.numSunShadows!==p||k.numDirectionalShadows!==P||k.numPointShadows!==A||k.numSpotShadows!==v||k.numSpotMaps!==E)&&(n.sun.length=m,n.directional.length=x,n.spot.length=_,n.rectArea.length=D,n.point.length=d,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-O,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=O,k.sunLength=m,k.directionalLength=x,k.pointLength=d,k.spotLength=_,k.rectAreaLength=D,k.hemiLength=S,k.numSunShadows=p,k.numDirectionalShadows=P,k.numPointShadows=A,k.numSpotShadows=v,k.numSpotMaps=E,n.version=Cy++)}function c(l,h){let f=0,u=0,m=0,p=0,y=0,x=0,d=h.matrixWorldInverse;for(let _=0,D=l.length;_<D;_++){let S=l[_];if(S.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(d),f++}else if(S.isDirectionalLight){let P=n.directional[u];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(d),u++}else if(S.isSpotLight){let P=n.spot[p];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(d),p++}else if(S.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(d),a.identity(),r.copy(S.matrixWorld),r.premultiply(d),a.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let P=n.point[m];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){let P=n.hemi[x];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(d),x++}}}return{setup:o,setupView:c,state:n}}function N0(i){let t=new Iy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ly(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new N0(i),t.set(s,[o])):r>=a.length?(o=new N0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,By=`uniform sampler2D shadow_pass;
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
}`,Ny=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],Fy=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],F0=new xe,Ma=new st,Wh=new st;function Uy(i,t,e){let n=new _s,s=new re,r=new re,a=new Qt,o=new No,c=new Fo,l={},h=e.maxTextureSize,f={[$i]:Le,[Le]:$i,[he]:he},u=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Dy,fragmentShader:By}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new de(p,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let d=this.type;this.render=function(A,v,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===Ff&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let O=i.getRenderTarget(),k=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(ws),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let Q=d!==this.type;Q&&v.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(N=>N.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,N=A.length;Z<N;Z++){let g=A[Z],b=g.shadow;if(b===void 0){Zt("WebGLShadowMap:",g,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);let R=b.getFrameExtents();s.multiply(R),r.copy(b.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/R.x),s.x=r.x*R.x,b.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/R.y),s.y=r.y*R.y,b.mapSize.y=r.y));let C=i.state.buffers.depth.getReversed();if(b.camera._reversedDepth=C,b.map===null||Q===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===mr){if(g.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new hn(s.x,s.y,{format:es,type:si,minFilter:cn,magFilter:cn,generateMipmaps:!1}),b.map.texture.name=g.name+".shadowMap",b.map.depthTexture=new ii(s.x,s.y,Wn),b.map.depthTexture.name=g.name+".shadowMapDepth",b.map.depthTexture.format=di,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Re,b.map.depthTexture.magFilter=Re}else g.isPointLight?(b.map=new wa(s.x),b.map.depthTexture=new $r(s.x,Cn)):(b.map=new hn(s.x,s.y),b.map.depthTexture=new ii(s.x,s.y,Cn)),b.map.depthTexture.name=g.name+".shadowMap",b.map.depthTexture.format=di,this.type===oa?(b.map.depthTexture.compareFunction=C?Ch:Rh,b.map.depthTexture.minFilter=cn,b.map.depthTexture.magFilter=cn):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=Re,b.map.depthTexture.magFilter=Re);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==s.x||b.map.height!==s.y)&&b.map.setSize(s.x,s.y);let z=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();g.isPointLight!==!0&&b.updateMatrices(g,E);let F=(b.camera.layers.mask&4294967294)!==0?b.camera.layers:E.layers;for(let U=0;U<z;U++){let B=b.getCamera(U);if(g.isPointLight){let M=b.camera,w=b.matrix,L=g.distance||M.far;L!==M.far&&(M.far=L,M.updateProjectionMatrix()),Ma.setFromMatrixPosition(g.matrixWorld),M.position.copy(Ma),Wh.copy(M.position),Wh.add(Ny[U]),M.up.copy(Fy[U]),M.lookAt(Wh),M.updateMatrixWorld(),w.makeTranslation(-Ma.x,-Ma.y,-Ma.z),F0.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),b._frustum.setFromProjectionMatrix(F0,M.coordinateSystem,M.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)i.setRenderTarget(b.map,U),i.clear();else{U===0&&(i.setRenderTarget(b.map),i.clear());let M=b.getViewport(U);a.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),Y.viewport(a)}n=b.getFrustum(U),S(v,E,B,g,F,this.type)}b.isPointLightShadow!==!0&&this.type===mr&&_(b,E),b.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(O,k,X)};function _(A,v){let E=t.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new hn(s.x,s.y,{format:es,type:si}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,E,u,y,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,E,m,y,null)}function D(A,v,E,O){let k=null,X=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)k=X;else if(k=E.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let Y=k.uuid,Q=v.uuid,Z=l[Y];Z===void 0&&(Z={},l[Y]=Z);let N=Z[Q];N===void 0&&(N=k.clone(),Z[Q]=N,v.addEventListener("dispose",P)),k=N}if(k.visible=v.visible,k.wireframe=v.wireframe,O===mr?k.side=v.shadowSide!==null?v.shadowSide:v.side:k.side=v.shadowSide!==null?v.shadowSide:f[v.side],k.alphaMap=v.alphaMap,k.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,k.map=v.map,k.clipShadows=v.clipShadows,k.clippingPlanes=v.clippingPlanes,k.clipIntersection=v.clipIntersection,k.displacementMap=v.displacementMap,k.displacementScale=v.displacementScale,k.displacementBias=v.displacementBias,k.wireframeLinewidth=v.wireframeLinewidth,k.linewidth=v.linewidth,E.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let Y=i.properties.get(k);Y.light=E}return k}function S(A,v,E,O,k,X){if(A.visible===!1)return;if(A.layers.test(k)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&X===mr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let Z=t.update(A),N=A.material;if(Array.isArray(N)){let g=Z.groups;for(let b=0,R=g.length;b<R;b++){let C=g[b],z=N[C.materialIndex];if(z&&z.visible){let F=D(A,z,O,X);A.onBeforeShadow(i,A,v,E,Z,F,C),i.renderBufferDirect(E,null,Z,F,A,C),A.onAfterShadow(i,A,v,E,Z,F,C)}}}else if(N.visible){let g=D(A,N,O,X);A.onBeforeShadow(i,A,v,E,Z,g,null),i.renderBufferDirect(E,null,Z,g,A,null),A.onAfterShadow(i,A,v,E,Z,g,null)}}let Q=A.children;for(let Z=0,N=Q.length;Z<N;Z++)S(Q[Z],v,E,O,k,X)}function P(A){A.target.removeEventListener("dispose",P);for(let E in l){let O=l[E],k=A.target.uuid;k in O&&(O[k].dispose(),delete O[k])}}}function zy(i,t){function e(){let nt=!1,pt=new Qt,_t=null,At=new Qt(0,0,0,0);return{setMask:function(It){_t!==It&&!nt&&(i.colorMask(It,It,It,It),_t=It)},setLocked:function(It){nt=It},setClear:function(It,Dt,Jt,Mt,te){te===!0&&(It*=Mt,Dt*=Mt,Jt*=Mt),pt.set(It,Dt,Jt,Mt),At.equals(pt)===!1&&(i.clearColor(It,Dt,Jt,Mt),At.copy(pt))},reset:function(){nt=!1,_t=null,At.set(-1,0,0,0)}}}function n(){let nt=!1,pt=!1,_t=null,At=null,It=null;return{setReversed:function(Dt){if(pt!==Dt){let Jt=t.get("EXT_clip_control");Dt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),pt=Dt;let Mt=It;It=null,this.setClear(Mt)}},getReversed:function(){return pt},setTest:function(Dt){Dt?I(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(Dt){_t!==Dt&&!nt&&(i.depthMask(Dt),_t=Dt)},setFunc:function(Dt){if(pt&&(Dt=u0[Dt]),At!==Dt){switch(Dt){case yo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case or:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Dt}},setLocked:function(Dt){nt=Dt},setClear:function(Dt){It!==Dt&&(It=Dt,pt&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){nt=!1,_t=null,At=null,It=null,pt=!1}}}function s(){let nt=!1,pt=null,_t=null,At=null,It=null,Dt=null,Jt=null,Mt=null,te=null;return{setTest:function(Yt){nt||(Yt?I(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(Yt){pt!==Yt&&!nt&&(i.stencilMask(Yt),pt=Yt)},setFunc:function(Yt,Nt,Vt){(_t!==Yt||At!==Nt||It!==Vt)&&(i.stencilFunc(Yt,Nt,Vt),_t=Yt,At=Nt,It=Vt)},setOp:function(Yt,Nt,Vt){(Dt!==Yt||Jt!==Nt||Mt!==Vt)&&(i.stencilOp(Yt,Nt,Vt),Dt=Yt,Jt=Nt,Mt=Vt)},setLocked:function(Yt){nt=Yt},setClear:function(Yt){te!==Yt&&(i.clearStencil(Yt),te=Yt)},reset:function(){nt=!1,pt=null,_t=null,At=null,It=null,Dt=null,Jt=null,Mt=null,te=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,p=[],y=null,x=!1,d=null,_=null,D=null,S=null,P=null,A=null,v=null,E=new ne(0,0,0),O=0,k=!1,X=null,Y=null,Q=null,Z=null,N=null,g=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),b=!1,R=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(C)[1]),b=R>=1):C.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),b=R>=2);let z=null,F={},U=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),M=new Qt().fromArray(U),w=new Qt().fromArray(B);function L(nt,pt,_t,At){let It=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(nt,Dt),i.texParameteri(nt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(nt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<_t;Jt++)nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(pt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Dt}let T={};T[i.TEXTURE_2D]=L(i.TEXTURE_2D,i.TEXTURE_2D,1),T[i.TEXTURE_CUBE_MAP]=L(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[i.TEXTURE_2D_ARRAY]=L(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),T[i.TEXTURE_3D]=L(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),I(i.DEPTH_TEST),a.setFunc(ar),at(!1),xt(ah),I(i.CULL_FACE),rt(ws);function I(nt){h[nt]!==!0&&(i.enable(nt),h[nt]=!0)}function H(nt){h[nt]!==!1&&(i.disable(nt),h[nt]=!1)}function q(nt,pt){return nt===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[nt]===pt?!1:(i.bindFramebuffer(nt,pt),u[nt]=pt,!0)}function K(nt){return nt===i.FRAMEBUFFER&&(nt=i.DRAW_FRAMEBUFFER),u[nt]||null}function V(nt,pt){let _t=p,At=!1;if(nt){_t=m.get(pt),_t===void 0&&(_t=[],m.set(pt,_t));let It=nt.textures;if(_t.length!==It.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Jt=It.length;Dt<Jt;Dt++)_t[Dt]=i.COLOR_ATTACHMENT0+Dt;_t.length=It.length,At=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,At=!0);At&&i.drawBuffers(_t)}function $(nt){return y!==nt?(i.useProgram(nt),y=nt,!0):!1}let j={[bs]:i.FUNC_ADD,[Uf]:i.FUNC_SUBTRACT,[zf]:i.FUNC_REVERSE_SUBTRACT};j[Of]=i.MIN,j[kf]=i.MAX;let et={[jo]:i.ZERO,[As]:i.ONE,[Hf]:i.SRC_COLOR,[la]:i.SRC_ALPHA,[Xf]:i.SRC_ALPHA_SATURATE,[Vf]:i.DST_COLOR,[Jo]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[Wf]:i.ONE_MINUS_DST_COLOR,[Ko]:i.ONE_MINUS_DST_ALPHA,[Yf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Qf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(nt,pt,_t,At,It,Dt,Jt,Mt,te,Yt){if(nt===ws){x===!0&&(H(i.BLEND),x=!1);return}if(x===!1&&(I(i.BLEND),x=!0),nt!==xr){if(nt!==d||Yt!==k){if((_!==bs||P!==bs)&&(i.blendEquation(i.FUNC_ADD),_=bs,P=bs),Yt)switch(nt){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oh:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",nt);break}else switch(nt){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",nt);break}D=null,S=null,A=null,v=null,E.set(0,0,0),O=0,d=nt,k=Yt}return}It=It||pt,Dt=Dt||_t,Jt=Jt||At,(pt!==_||It!==P)&&(i.blendEquationSeparate(j[pt],j[It]),_=pt,P=It),(_t!==D||At!==S||Dt!==A||Jt!==v)&&(i.blendFuncSeparate(et[_t],et[At],et[Dt],et[Jt]),D=_t,S=At,A=Dt,v=Jt),(Mt.equals(E)===!1||te!==O)&&(i.blendColor(Mt.r,Mt.g,Mt.b,te),E.copy(Mt),O=te),d=nt,k=!1}function ct(nt,pt){nt.side===he?H(i.CULL_FACE):I(i.CULL_FACE);let _t=nt.side===Le;pt&&(_t=!_t),at(_t),nt.blending===gr&&nt.transparent===!1?rt(ws):rt(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),a.setFunc(nt.depthFunc),a.setTest(nt.depthTest),a.setMask(nt.depthWrite),r.setMask(nt.colorWrite);let At=nt.stencilWrite;o.setTest(At),At&&(o.setMask(nt.stencilWriteMask),o.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),o.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),yt(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(nt){X!==nt&&(nt?i.frontFace(i.CW):i.frontFace(i.CCW),X=nt)}function xt(nt){nt!==Bf?(I(i.CULL_FACE),nt!==Y&&(nt===ah?i.cullFace(i.BACK):nt===Nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),Y=nt}function ft(nt){nt!==Q&&(b&&i.lineWidth(nt),Q=nt)}function yt(nt,pt,_t){nt?(I(i.POLYGON_OFFSET_FILL),(Z!==pt||N!==_t)&&(Z=pt,N=_t,a.getReversed()&&(pt=-pt,_t=-_t),i.polygonOffset(pt,_t))):H(i.POLYGON_OFFSET_FILL)}function Lt(nt){nt?I(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function Bt(nt){nt===void 0&&(nt=i.TEXTURE0+g-1),z!==nt&&(i.activeTexture(nt),z=nt)}function tt(nt,pt,_t){_t===void 0&&(z===null?_t=i.TEXTURE0+g-1:_t=z);let At=F[_t];At===void 0&&(At={type:void 0,texture:void 0},F[_t]=At),(At.type!==nt||At.texture!==pt)&&(z!==_t&&(i.activeTexture(_t),z=_t),i.bindTexture(nt,pt||T[nt]),At.type=nt,At.texture=pt)}function bt(){let nt=F[z];nt!==void 0&&nt.type!==void 0&&(i.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function vt(){try{i.texSubImage2D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function ae(){try{i.texSubImage3D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function J(){try{i.texStorage2D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function G(){try{i.texStorage3D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function ot(){try{i.texImage2D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function wt(){try{i.texImage3D(...arguments)}catch(nt){Kt("WebGLState:",nt)}}function gt(nt){return f[nt]!==void 0?f[nt]:i.getParameter(nt)}function Rt(nt,pt){f[nt]!==pt&&(i.pixelStorei(nt,pt),f[nt]=pt)}function Et(nt){M.equals(nt)===!1&&(i.scissor(nt.x,nt.y,nt.z,nt.w),M.copy(nt))}function dt(nt){w.equals(nt)===!1&&(i.viewport(nt.x,nt.y,nt.z,nt.w),w.copy(nt))}function mt(nt,pt){let _t=l.get(pt);_t===void 0&&(_t=new WeakMap,l.set(pt,_t));let At=_t.get(nt);At===void 0&&(At=i.getUniformBlockIndex(pt,nt.name),i.uniformBlockBinding(pt,At,At),_t.set(nt,At))}function St(nt,pt,_t){let It=l.get(pt).get(nt);c[It]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,_t),c[It]=_t)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,F={},u={},c={},m=new WeakMap,p=[],y=null,x=!1,d=null,_=null,D=null,S=null,P=null,A=null,v=null,E=new ne(0,0,0),O=0,k=!1,X=null,Y=null,Q=null,Z=null,N=null,M.set(0,0,i.canvas.width,i.canvas.height),w.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:I,disable:H,bindFramebuffer:q,getBoundFramebuffer:K,drawBuffers:V,useProgram:$,setBlending:rt,setMaterial:ct,setFlipSided:at,setCullFace:xt,setLineWidth:ft,setPolygonOffset:yt,setScissorTest:Lt,activeTexture:Bt,bindTexture:tt,unbindTexture:bt,compressedTexImage2D:Tt,compressedTexImage3D:kt,texImage2D:ot,texImage3D:wt,pixelStorei:Rt,getParameter:gt,updateUBOMapping:mt,uniformBlockBinding:St,texStorage2D:J,texStorage3D:G,texSubImage2D:vt,texSubImage3D:ae,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Ot,scissor:Et,viewport:dt,reset:zt}}function Oy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,f=new Set,u,m=new WeakMap,p=new Set,y=new FinalizationRegistry(J=>p.delete(J)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(J,G){return x?new OffscreenCanvas(J,G):Wr("canvas")}function _(J,G,ot){let wt=1,gt=Ot(J);if((gt.width>ot||gt.height>ot)&&(wt=ot/Math.max(gt.width,gt.height)),wt<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let Rt=Math.floor(wt*gt.width),Et=Math.floor(wt*gt.height);u===void 0&&(u=d(Rt,Et));let dt=G?d(Rt,Et):u;return dt.width=Rt,dt.height=Et,dt.getContext("2d").drawImage(J,0,0,Rt,Et),Zt("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Rt+"x"+Et+")."),dt}else return"data"in J&&Zt("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),J;return J}function D(J){return J.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:J.generateMipmaps}function S(J){i.generateMipmap(J)}function P(J){return J.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?i.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(J,G,ot,wt,gt,Rt=!1){if(J!==null){if(i[J]!==void 0)return i[J];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let Et;wt&&(Et=t.get("EXT_texture_norm16"),Et||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=G;if(G===i.RED&&(ot===i.FLOAT&&(dt=i.R32F),ot===i.HALF_FLOAT&&(dt=i.R16F),ot===i.UNSIGNED_BYTE&&(dt=i.R8),ot===i.UNSIGNED_SHORT&&Et&&(dt=Et.R16_EXT),ot===i.SHORT&&Et&&(dt=Et.R16_SNORM_EXT)),G===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(dt=i.R8UI),ot===i.UNSIGNED_SHORT&&(dt=i.R16UI),ot===i.UNSIGNED_INT&&(dt=i.R32UI),ot===i.BYTE&&(dt=i.R8I),ot===i.SHORT&&(dt=i.R16I),ot===i.INT&&(dt=i.R32I)),G===i.RG&&(ot===i.FLOAT&&(dt=i.RG32F),ot===i.HALF_FLOAT&&(dt=i.RG16F),ot===i.UNSIGNED_BYTE&&(dt=i.RG8),ot===i.UNSIGNED_SHORT&&Et&&(dt=Et.RG16_EXT),ot===i.SHORT&&Et&&(dt=Et.RG16_SNORM_EXT)),G===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(dt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(dt=i.RG16UI),ot===i.UNSIGNED_INT&&(dt=i.RG32UI),ot===i.BYTE&&(dt=i.RG8I),ot===i.SHORT&&(dt=i.RG16I),ot===i.INT&&(dt=i.RG32I)),G===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),ot===i.UNSIGNED_INT&&(dt=i.RGB32UI),ot===i.BYTE&&(dt=i.RGB8I),ot===i.SHORT&&(dt=i.RGB16I),ot===i.INT&&(dt=i.RGB32I)),G===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(dt=i.RGBA32UI),ot===i.BYTE&&(dt=i.RGBA8I),ot===i.SHORT&&(dt=i.RGBA16I),ot===i.INT&&(dt=i.RGBA32I)),G===i.RGB&&(ot===i.UNSIGNED_SHORT&&Et&&(dt=Et.RGB16_EXT),ot===i.SHORT&&Et&&(dt=Et.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),G===i.RGBA){let mt=Rt?Gr:oe.getTransfer(gt);ot===i.FLOAT&&(dt=i.RGBA32F),ot===i.HALF_FLOAT&&(dt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(dt=mt===Me?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Et&&(dt=Et.RGBA16_EXT),ot===i.SHORT&&Et&&(dt=Et.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function v(J,G){let ot;return J?G===null||G===Cn||G===Ss?ot=i.DEPTH24_STENCIL8:G===Wn?ot=i.DEPTH32F_STENCIL8:G===vr&&(ot=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===Cn||G===Ss?ot=i.DEPTH_COMPONENT24:G===Wn?ot=i.DEPTH_COMPONENT32F:G===vr&&(ot=i.DEPTH_COMPONENT16),ot}function E(J,G){return D(J)===!0||J.isFramebufferTexture&&J.minFilter!==Re&&J.minFilter!==cn?Math.log2(Math.max(G.width,G.height))+1:J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?G.mipmaps.length:1}function O(J){let G=new WeakRef(J);n.get(J).__ref=G,p.add(G),y.register(J,G,G)}function k(J){let G=n.get(J).__ref;G!==void 0&&(p.delete(G),y.unregister(G))}function X(J){Q(J.target)}function Y(J){Z(J.target)}function Q(J){J.removeEventListener("dispose",X),k(J),g(J),J.isVideoTexture&&h.delete(J),J.isHTMLTexture&&f.delete(J)}function Z(J){J.removeEventListener("dispose",Y),k(J),R(J)}function N(){for(let J of p){let G=J.deref();G!==void 0&&(G.isRenderTarget===!0?Z(G):Q(G))}p.clear(),f.clear()}function g(J){let G=n.get(J);if(G.__webglInit===void 0)return;let ot=J.source,wt=m.get(ot);if(wt){let gt=wt[G.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&b(J),Object.keys(wt).length===0&&m.delete(ot)}n.remove(J)}function b(J){let G=n.get(J);i.deleteTexture(G.__webglTexture);let ot=J.source,wt=m.get(ot);delete wt[G.__cacheKey],a.memory.textures--}function R(J){let G=n.get(J);G.__depthDisposeCallback&&G.__depthDisposeCallback();let ot=J.depthTexture;if(ot&&ot.renderTarget===J&&Q(ot),J.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(G.__webglFramebuffer[gt]))for(let Rt=0;Rt<G.__webglFramebuffer[gt].length;Rt++)i.deleteFramebuffer(G.__webglFramebuffer[gt][Rt]);else i.deleteFramebuffer(G.__webglFramebuffer[gt]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[gt])}else{if(Array.isArray(G.__webglFramebuffer))for(let gt=0;gt<G.__webglFramebuffer.length;gt++)i.deleteFramebuffer(G.__webglFramebuffer[gt]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let gt=0;gt<G.__webglColorRenderbuffer.length;gt++)G.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[gt]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let wt=J.textures;for(let gt=0,Rt=wt.length;gt<Rt;gt++){let Et=n.get(wt[gt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(wt[gt])}n.remove(J)}let C=0;function z(){C=0}function F(){return C}function U(J){C=J}function B(){let J=C;return J>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(J+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,J}function M(J){let G=[];return G.push(J.wrapS),G.push(J.wrapT),G.push(J.wrapR||0),G.push(J.magFilter),G.push(J.minFilter),G.push(J.anisotropy),G.push(J.internalFormat),G.push(J.format),G.push(J.type),G.push(J.generateMipmaps),G.push(J.mipmapsAutoUpdate),G.push(J.premultiplyAlpha),G.push(J.flipY),G.push(J.unpackAlignment),G.push(J.colorSpace),G.join()}function w(J,G){let ot=n.get(J);if(J.isVideoTexture&&ae(J),J.isRenderTargetTexture===!1&&J.isExternalTexture!==!0&&J.version>0&&ot.__version!==J.version){let wt=J.image;if(wt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(ot,J,G);return}}else J.isExternalTexture&&(ot.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+G)}function L(J,G){let ot=n.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&ot.__version!==J.version){rt(ot,J,G);return}else J.isExternalTexture&&(ot.__webglTexture=J.sourceTexture?J.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+G)}function T(J,G){let ot=n.get(J);if(J.isRenderTargetTexture===!1&&J.version>0&&ot.__version!==J.version){rt(ot,J,G);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+G)}function I(J,G){let ot=n.get(J);if(J.version>0&&ot.__version!==J.version){ct(ot,J,G);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+G)}let H={[So]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},q={[Re]:i.NEAREST,[Zo]:i.NEAREST_MIPMAP_NEAREST,[yh]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Zf]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},K={[n0]:i.NEVER,[Ph]:i.ALWAYS,[i0]:i.LESS,[Rh]:i.LEQUAL,[s0]:i.EQUAL,[Ch]:i.GEQUAL,[r0]:i.GREATER,[a0]:i.NOTEQUAL};function V(J,G){let ot=G.magFilter,wt=G.minFilter;if(G.type===Wn&&G.format!==di&&G.format!==xi&&t.has("OES_texture_float_linear")===!1&&((ot!==Re||wt!==Re&&wt!==Zo)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=Re,wt=wt!==Re&&wt!==cn&&G.mipmaps.length>0?Zo:Re),i.texParameteri(J,i.TEXTURE_WRAP_S,H[G.wrapS]),i.texParameteri(J,i.TEXTURE_WRAP_T,H[G.wrapT]),(J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY)&&i.texParameteri(J,i.TEXTURE_WRAP_R,H[G.wrapR]),i.texParameteri(J,i.TEXTURE_MAG_FILTER,q[ot]),i.texParameteri(J,i.TEXTURE_MIN_FILTER,q[wt]),G.compareFunction&&(i.texParameteri(J,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(J,i.TEXTURE_COMPARE_FUNC,K[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===Re||G.minFilter!==yh&&G.minFilter!==Di||G.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||n.get(G).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(J,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),n.get(G).__currentAnisotropy=G.anisotropy}}}function $(J,G){let ot=!1;J.__webglInit===void 0&&(J.__webglInit=!0,G.addEventListener("dispose",X),O(G));let wt=G.source,gt=m.get(wt);gt===void 0&&(gt={},m.set(wt,gt));let Rt=M(G);if(Rt!==J.__cacheKey){gt[Rt]===void 0&&(gt[Rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),gt[Rt].usedTimes++;let Et=gt[J.__cacheKey];Et!==void 0&&(gt[J.__cacheKey].usedTimes--,Et.usedTimes===0&&b(G)),J.__cacheKey=Rt,J.__webglTexture=gt[Rt].texture}return ot}function j(J,G,ot){return Math.floor(Math.floor(J/ot)/G)}function et(J,G,ot,wt){let Rt=J.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,G.width,G.height,ot,wt,G.data);else{Rt.sort((zt,nt)=>zt.start-nt.start);let Et=0;for(let zt=1;zt<Rt.length;zt++){let nt=Rt[Et],pt=Rt[zt],_t=nt.start+nt.count,At=j(pt.start,G.width,4),It=j(nt.start,G.width,4);pt.start<=_t+1&&At===It&&j(pt.start+pt.count-1,G.width,4)===At?nt.count=Math.max(nt.count,pt.start+pt.count-nt.start):(++Et,Rt[Et]=pt)}Rt.length=Et+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,G.width);for(let zt=0,nt=Rt.length;zt<nt;zt++){let pt=Rt[zt],_t=Math.floor(pt.start/4),At=Math.ceil(pt.count/4),It=_t%G.width,Dt=Math.floor(_t/G.width),Jt=At,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,It,Dt,Jt,Mt,ot,wt,G.data)}J.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function rt(J,G,ot){let wt=i.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),G.isData3DTexture&&(wt=i.TEXTURE_3D);let gt=$(J,G),Rt=G.source;e.bindTexture(wt,J.__webglTexture,i.TEXTURE0+ot);let Et=n.get(Rt);if(Rt.version!==Et.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&G.image instanceof ImageBitmap)===!1){let Mt=oe.getPrimaries(oe.workingColorSpace),te=G.colorSpace===Pn?null:oe.getPrimaries(G.colorSpace),Yt=G.colorSpace===Pn||Mt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment);let mt=_(G.image,!1,s.maxTextureSize);mt=Gt(G,mt);let St=r.convert(G.format,G.colorSpace),zt=r.convert(G.type),nt=A(G.internalFormat,St,zt,G.normalized,G.colorSpace,G.isVideoTexture);V(wt,G);let pt,_t=G.mipmaps,At=G.isVideoTexture!==!0,It=Et.__version===void 0||gt===!0,Dt=Rt.dataReady,Jt=E(G,mt);if(G.isDepthTexture)nt=v(G.format===xi,G.type),It&&(At?e.texStorage2D(i.TEXTURE_2D,1,nt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,nt,mt.width,mt.height,0,St,zt,null));else if(G.isDataTexture)if(_t.length>0){At&&It&&e.texStorage2D(i.TEXTURE_2D,Jt,nt,_t[0].width,_t[0].height);for(let Mt=0,te=_t.length;Mt<te;Mt++)pt=_t[Mt],At?Dt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,St,zt,pt.data):e.texImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,St,zt,pt.data);G.generateMipmaps=!1}else At?(It&&e.texStorage2D(i.TEXTURE_2D,Jt,nt,mt.width,mt.height),Dt&&et(G,mt,St,zt)):e.texImage2D(i.TEXTURE_2D,0,nt,mt.width,mt.height,0,St,zt,mt.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){At&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,nt,_t[0].width,_t[0].height,mt.depth);for(let Mt=0,te=_t.length;Mt<te;Mt++)if(pt=_t[Mt],G.format!==ri)if(St!==null)if(At){if(Dt)if(G.layerUpdates.size>0){let Yt=Uh(pt.width,pt.height,G.format,G.type);for(let Nt of G.layerUpdates){let Vt=pt.data.subarray(Nt*Yt/pt.data.BYTES_PER_ELEMENT,(Nt+1)*Yt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Nt,pt.width,pt.height,1,St,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,pt.width,pt.height,mt.depth,St,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,nt,pt.width,pt.height,mt.depth,0,pt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,pt.width,pt.height,mt.depth,St,zt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,nt,pt.width,pt.height,mt.depth,0,St,zt,pt.data);G.layerUpdates.size>0&&G.clearLayerUpdates()}else{At&&It&&e.texStorage2D(i.TEXTURE_2D,Jt,nt,_t[0].width,_t[0].height);for(let Mt=0,te=_t.length;Mt<te;Mt++)pt=_t[Mt],G.format!==ri?St!==null?At?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,St,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,pt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Dt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,pt.width,pt.height,St,zt,pt.data):e.texImage2D(i.TEXTURE_2D,Mt,nt,pt.width,pt.height,0,St,zt,pt.data)}else if(G.isDataArrayTexture)if(At){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,nt,mt.width,mt.height,mt.depth),Dt)if(G.layerUpdates.size>0){let Mt=Uh(mt.width,mt.height,G.format,G.type);for(let te of G.layerUpdates){let Yt=mt.data.subarray(te*Mt/mt.data.BYTES_PER_ELEMENT,(te+1)*Mt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,mt.width,mt.height,1,St,zt,Yt)}G.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,St,zt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,mt.width,mt.height,mt.depth,0,St,zt,mt.data);else if(G.isData3DTexture)At?(It&&e.texStorage3D(i.TEXTURE_3D,Jt,nt,mt.width,mt.height,mt.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,St,zt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,mt.width,mt.height,mt.depth,0,St,zt,mt.data);else if(G.isFramebufferTexture){if(It)if(At)e.texStorage2D(i.TEXTURE_2D,Jt,nt,mt.width,mt.height);else{let Mt=mt.width,te=mt.height;for(let Yt=0;Yt<Jt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,nt,Mt,te,0,St,zt,null),Mt>>=1,te>>=1}}else if(G.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==Mt){Mt.appendChild(mt),f.add(G),Mt.onpaint=Vt=>{let ce=Vt.changedElements;for(let pn of f)ce.includes(pn.image)&&(pn.needsUpdate=!0)},Mt.requestPaint();return}let te;try{te=Mt.getElementImageDefaultSize(mt)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;Mt.requestPaint();return}let Yt=Math.ceil(te.width),Nt=Math.ceil(te.height);if(Yt===0||Nt===0)return;(It||J.__width!==Yt||J.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),J.__width=Yt,J.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,mt,{width:Yt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(At&&It){let Mt=Ot(_t[0]);e.texStorage2D(i.TEXTURE_2D,Jt,nt,Mt.width,Mt.height)}for(let Mt=0,te=_t.length;Mt<te;Mt++)pt=_t[Mt],At?Dt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,St,zt,pt):e.texImage2D(i.TEXTURE_2D,Mt,nt,St,zt,pt);G.generateMipmaps=!1}else if(At){if(It){let Mt=Ot(mt);e.texStorage2D(i.TEXTURE_2D,Jt,nt,Mt.width,Mt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,zt,mt)}else e.texImage2D(i.TEXTURE_2D,0,nt,St,zt,mt);D(G)&&G.mipmapsAutoUpdate===!0&&S(wt),Et.__version=Rt.version,G.onUpdate&&G.onUpdate(G)}J.__version=G.version}function ct(J,G,ot){if(G.image.length!==6)return;let wt=$(J,G),gt=G.source;e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+ot);let Rt=n.get(gt);if(gt.version!==Rt.__version||wt===!0){e.activeTexture(i.TEXTURE0+ot);let Et=oe.getPrimaries(oe.workingColorSpace),dt=G.colorSpace===Pn?null:oe.getPrimaries(G.colorSpace),mt=G.colorSpace===Pn||Et===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let St=G.isCompressedTexture||G.image[0].isCompressedTexture,zt=G.image[0]&&G.image[0].isDataTexture,nt=[];for(let Nt=0;Nt<6;Nt++)!St&&!zt?nt[Nt]=_(G.image[Nt],!0,s.maxCubemapSize):nt[Nt]=zt?G.image[Nt].image:G.image[Nt],nt[Nt]=Gt(G,nt[Nt]);let pt=nt[0],_t=r.convert(G.format,G.colorSpace),At=r.convert(G.type),It=A(G.internalFormat,_t,At,G.normalized,G.colorSpace),Dt=G.isVideoTexture!==!0,Jt=Rt.__version===void 0||wt===!0,Mt=gt.dataReady,te=E(G,pt);V(i.TEXTURE_CUBE_MAP,G);let Yt;if(G.isDepthTexture){if(It=v(G.format===xi,G.type),Jt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,pt.width,pt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,pt.width,pt.height,0,_t,At,null)}else if(St){Dt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,It,pt.width,pt.height);for(let Nt=0;Nt<6;Nt++){Yt=nt[Nt].mipmaps;for(let Vt=0;Vt<Yt.length;Vt++){let ce=Yt[Vt];G.format!==ri?_t!==null?Dt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,0,0,ce.width,ce.height,_t,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,It,ce.width,ce.height,0,ce.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,0,0,ce.width,ce.height,_t,At,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt,It,ce.width,ce.height,0,_t,At,ce.data)}}}else{if(Yt=G.mipmaps,Dt&&Jt){Yt.length>0&&te++;let Nt=Ot(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,It,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(zt){Dt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,nt[Nt].width,nt[Nt].height,_t,At,nt[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,nt[Nt].width,nt[Nt].height,0,_t,At,nt[Nt].data);for(let Vt=0;Vt<Yt.length;Vt++){let pn=Yt[Vt].image[Nt].image;Dt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,0,0,pn.width,pn.height,_t,At,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,It,pn.width,pn.height,0,_t,At,pn.data)}}else{Dt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,_t,At,nt[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,_t,At,nt[Nt]);for(let Vt=0;Vt<Yt.length;Vt++){let ce=Yt[Vt];Dt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,0,0,_t,At,ce.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Vt+1,It,_t,At,ce.image[Nt])}}}D(G)&&G.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Rt.__version=gt.version,G.onUpdate&&G.onUpdate(G)}J.__version=G.version}function at(J,G,ot,wt,gt,Rt){let Et=r.convert(ot.format,ot.colorSpace),dt=r.convert(ot.type),mt=A(ot.internalFormat,Et,dt,ot.normalized,ot.colorSpace),St=n.get(G),zt=n.get(ot);if(zt.__renderTarget=G,!St.__hasExternalTextures){let nt=Math.max(1,G.width>>Rt),pt=Math.max(1,G.height>>Rt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Rt,mt,nt,pt,G.depth,0,Et,dt,null):e.texImage2D(gt,Rt,mt,nt,pt,0,Et,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,J),vt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,gt,zt.__webglTexture,0,kt(G)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,gt,zt.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(J,G,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,J),G.depthBuffer){let wt=G.depthTexture,gt=wt&&wt.isDepthTexture?wt.type:null,Rt=v(G.stencilBuffer,gt),Et=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(G),Rt,G.width,G.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(G),Rt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,J)}else{let wt=G.textures;for(let gt=0;gt<wt.length;gt++){let Rt=wt[gt],Et=r.convert(Rt.format,Rt.colorSpace),dt=r.convert(Rt.type),mt=A(Rt.internalFormat,Et,dt,Rt.normalized,Rt.colorSpace);vt(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(G),mt,G.width,G.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(G),mt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,mt,G.width,G.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(J,G,ot){let wt=G.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,J),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(G.depthTexture);gt.__renderTarget=G;let Rt=wt?G.depthTexture.image[0]:G.depthTexture.image;(!gt.__webglTexture||Rt.width!==G.width||Rt.height!==G.height)&&(Rt.width=G.width,Rt.height=G.height,G.depthTexture.needsUpdate=!0),wt?I(G.depthTexture,0):w(G.depthTexture,0);let Et=gt.__webglTexture,dt=kt(G),mt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,St=G.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(G.depthTexture.format===di)vt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,mt,Et,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,St,mt,Et,0);else if(G.depthTexture.format===xi)vt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,mt,Et,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,St,mt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(J){let G=n.get(J),ot=J.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==J.depthTexture){let wt=J.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),wt){let gt=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,wt.removeEventListener("dispose",gt)};wt.addEventListener("dispose",gt),G.__depthDisposeCallback=gt}G.__boundDepthTexture=wt}if(J.depthTexture&&!G.__autoAllocateDepthBuffer)if(ot)for(let wt=0;wt<6;wt++)ft(G.__webglFramebuffer[wt],J,wt);else J.texture.mipmaps.length>0?ft(G.__webglFramebuffer[0],J,0):ft(G.__webglFramebuffer,J,0);else if(ot){G.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[wt]),G.__webglDepthbuffer[wt]===void 0)G.__webglDepthbuffer[wt]=i.createRenderbuffer(),xt(G.__webglDepthbuffer[wt],J,!1);else{let gt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=G.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Rt)}}else if(J.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=i.createRenderbuffer(),xt(G.__webglDepthbuffer,J,!1);else{let gt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=G.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(J,G,ot){let wt=n.get(J);G!==void 0&&at(wt.__webglFramebuffer,J,J.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&yt(J)}function Bt(J){let G=J.texture,ot=n.get(J),wt=n.get(G);J.addEventListener("dispose",Y),O(J);let gt=J.textures,Rt=J.isWebGLCubeRenderTarget===!0,Et=gt.length>1;if(Et||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=G.version,a.memory.textures++),Rt){ot.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(G.mipmaps.length>0){ot.__webglFramebuffer[dt]=[];for(let mt=0;mt<G.mipmaps.length;mt++)ot.__webglFramebuffer[dt][mt]=i.createFramebuffer()}else ot.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(G.mipmaps.length>0){ot.__webglFramebuffer=[];for(let dt=0;dt<G.mipmaps.length;dt++)ot.__webglFramebuffer[dt]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Et)for(let dt=0,mt=gt.length;dt<mt;dt++){let St=n.get(gt[dt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(J.samples>0&&vt(J)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let dt=0;dt<gt.length;dt++){let mt=gt[dt];ot.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[dt]);let St=r.convert(mt.format,mt.colorSpace),zt=r.convert(mt.type),nt=A(mt.internalFormat,St,zt,mt.normalized,mt.colorSpace,J.isXRRenderTarget===!0),pt=kt(J);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,nt,J.width,J.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),J.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(ot.__webglDepthRenderbuffer,J,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),V(i.TEXTURE_CUBE_MAP,G);for(let dt=0;dt<6;dt++)if(G.mipmaps.length>0)for(let mt=0;mt<G.mipmaps.length;mt++)at(ot.__webglFramebuffer[dt][mt],J,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else at(ot.__webglFramebuffer[dt],J,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);D(G)?S(i.TEXTURE_CUBE_MAP):G.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let dt=0,mt=gt.length;dt<mt;dt++){let St=gt[dt],zt=n.get(St),nt=i.TEXTURE_2D;(J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(nt=J.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,zt.__webglTexture),V(nt,St),at(ot.__webglFramebuffer,J,St,i.COLOR_ATTACHMENT0+dt,nt,0),D(St)&&S(nt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(dt=J.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,wt.__webglTexture),V(dt,G),G.mipmaps.length>0)for(let mt=0;mt<G.mipmaps.length;mt++)at(ot.__webglFramebuffer[mt],J,G,i.COLOR_ATTACHMENT0,dt,mt);else at(ot.__webglFramebuffer,J,G,i.COLOR_ATTACHMENT0,dt,0);D(G)?S(dt):G.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}J.depthBuffer&&yt(J)}function tt(J){let G=J.textures;for(let ot=0,wt=G.length;ot<wt;ot++){let gt=G[ot];if(D(gt)&&gt.mipmapsAutoUpdate===!0){let Rt=P(J),Et=n.get(gt).__webglTexture;e.bindTexture(Rt,Et),S(Rt),e.unbindTexture()}}}let bt=[];function Tt(J){if(J.samples>0){if(vt(J)===!1){let G=J.textures,ot=J.width,wt=J.height,gt=i.COLOR_BUFFER_BIT,Rt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(J),dt=G.length>1;if(dt)for(let St=0;St<G.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),J.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<G.length;St++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let zt=n.get(G[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,ot,wt,0,0,ot,wt,gt,i.NEAREST),c===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+St),J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&bt.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let St=0;St<G.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let zt=n.get(G[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.storeMultisampledDepthBuffer===!1&&c){let G=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[G])}}}function kt(J){return Math.min(s.maxSamples,J.samples)}function vt(J){let G=n.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function ae(J){let G=a.render.frame;h.get(J)!==G&&(h.set(J,G),J.update())}function Gt(J,G){let ot=J.colorSpace,wt=J.format,gt=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||ot!==Yi&&ot!==Pn&&(oe.getTransfer(ot)===Me?(wt!==ri||gt!==Rn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",ot)),G}function Ot(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(l.width=J.naturalWidth||J.width,l.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(l.width=J.displayWidth,l.height=J.displayHeight):(l.width=J.width,l.height=J.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.getTextureUnits=F,this.setTextureUnits=U,this.setTexture2D=w,this.setTexture2DArray=L,this.setTexture3D=T,this.setTextureCube=I,this.rebindTextures=Lt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=vt,this.dispose=N}function ky(i,t){function e(n,s=Pn){let r,a=oe.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===_h)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Sh)return i.RGB;if(n===ri)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Th)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===fl||n===dl||n===ga||n===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===vl||n===yl||n===Ml||n===_l||n===wl||n===bl||n===Al||n===Sl||n===Tl||n===El||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===xa||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _e({vertexShader:Hy,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,p=null,y=typeof XRWebGLBinding<"u",x=new Zh,d={},_=e.getContextAttributes(),D=null,S=null,P=[],A=[],v=new re,E=null,O=null,k=new ln;k.viewport=new Qt;let X=new ln;X.viewport=new Qt;let Y=[k,X],Q=new qo,Z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let w=P[M];return w===void 0&&(w=new hr,P[M]=w),w.getTargetRaySpace()},this.getControllerGrip=function(M){let w=P[M];return w===void 0&&(w=new hr,P[M]=w),w.getGripSpace()},this.getHand=function(M){let w=P[M];return w===void 0&&(w=new hr,P[M]=w),w.getHandSpace()};function g(M){let w=A.indexOf(M.inputSource);if(w===-1)return;let L=P[w];L!==void 0&&(L.update(M.inputSource,M.frame,l||a),L.dispatchEvent({type:M.type,data:M.inputSource}))}function b(){s.removeEventListener("select",g),s.removeEventListener("selectstart",g),s.removeEventListener("selectend",g),s.removeEventListener("squeeze",g),s.removeEventListener("squeezestart",g),s.removeEventListener("squeezeend",g),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",R);for(let M=0;M<P.length;M++){let w=A[M];w!==null&&(A[M]=null,P[M].disconnect(w))}Z=null,N=null,x.reset();for(let M in d)delete d[M];if(t.setRenderTarget(D),m=null,u=null,f=null,s=null,S=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),O!==null){let M=O.camera;M.fov=O.fov,M.zoom=O.zoom,M.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){o=M,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(M){l=M},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",g),s.addEventListener("selectstart",g),s.addEventListener("selectend",g),s.addEventListener("squeeze",g),s.addEventListener("squeezestart",g),s.addEventListener("squeezeend",g),s.addEventListener("end",b),s.addEventListener("inputsourceschange",R),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let L=null,T=null,I=null;_.depth&&(I=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,L=_.stencil?xi:di,T=_.stencil?Ss:Cn);let H={colorFormat:e.RGBA8,depthFormat:I,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(H),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new hn(u.textureWidth,u.textureHeight,{format:ri,type:Rn,depthTexture:new ii(u.textureWidth,u.textureHeight,T,void 0,void 0,void 0,void 0,void 0,void 0,L),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let L={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,L),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new hn(m.framebufferWidth,m.framebufferHeight,{format:ri,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function R(M){for(let w=0;w<M.removed.length;w++){let L=M.removed[w],T=A.indexOf(L);T>=0&&(A[T]=null,P[T].disconnect(L))}for(let w=0;w<M.added.length;w++){let L=M.added[w],T=A.indexOf(L);if(T===-1){for(let H=0;H<P.length;H++)if(H>=A.length){A.push(L),T=H;break}else if(A[H]===null){A[H]=L,T=H;break}if(T===-1)break}let I=P[T];I&&I.connect(L)}}function C(M,w){w===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(w.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let w=M.near,L=M.far;x.texture!==null&&(x.depthNear>0&&(w=x.depthNear),x.depthFar>0&&(L=x.depthFar)),Q.near=X.near=k.near=w,Q.far=X.far=k.far=L,(Z!==Q.near||N!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),Z=Q.near,N=Q.far),Q.layers.mask=M.layers.mask|6,k.layers.mask=Q.layers.mask&-5,X.layers.mask=Q.layers.mask&-3;let T=M.parent,I=Q.cameras;C(Q,T);for(let H=0;H<I.length;H++)C(I[H],T);Q.projectionMatrix.copy(k.projectionMatrix),Q.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&M.isPerspectiveCamera&&(O={camera:M,fov:M.fov,zoom:M.zoom}),z(M,Q,T)};function z(M,w,L){L===null?M.matrix.copy(w.matrixWorld):(M.matrix.copy(L.matrixWorld),M.matrix.invert(),M.matrix.multiply(w.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(w.projectionMatrix),M.projectionMatrixInverse.copy(w.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=Ro*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(M){c=M,u!==null&&(u.fixedFoveation=M),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=M)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Q)},this.getCameraTexture=function(M){return d[M]};let F=null;function U(M,w){if(h=w.getViewerPose(l||a),p=w,h!==null){let L=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let T=!1;L.length!==Q.cameras.length&&(Q.cameras.length=0,T=!0);for(let K=0;K<L.length;K++){let V=L[K],$=null;if(m!==null)$=m.getViewport(V);else{let et=f.getViewSubImage(u,V);$=et.viewport,K===0&&(t.setRenderTargetTextures(S,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(S))}let j=Y[K];j===void 0&&(j=new ln,j.layers.enable(K),j.viewport=new Qt,Y[K]=j),j.matrix.fromArray(V.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(V.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),K===0&&(Q.matrix.copy(j.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),T===!0&&Q.cameras.push(j)}let I=s.enabledFeatures;if(I&&I.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let K=f.getDepthInformation(L[0]);K&&K.isValid&&K.texture&&x.init(K,s.renderState)}if(I&&I.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let K=0;K<L.length;K++){let V=L[K].camera;if(V){let $=d[V];$||($=new ta,d[V]=$);let j=f.getCameraImage(V);$.sourceTexture=j}}}}for(let L=0;L<P.length;L++){let T=A[L],I=P[L];T!==null&&I!==void 0&&I.update(T,w,l||a)}F&&F(M,w),w.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:w}),p=null}let B=new U0;B.setAnimationLoop(U),this.setAnimationLoop=function(M){F=M},this.dispose=function(){}}},Vy=new xe,q0=new $t;q0.set(-1,0,0,0,1,0,0,0,1);function Wy(i,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,Bh(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,_,D,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(x,d):d.isMeshLambertMaterial?(r(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(x,d),f(x,d)):d.isMeshPhongMaterial?(r(x,d),h(x,d),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(x,d),u(x,d),d.isMeshPhysicalMaterial&&m(x,d,S)):d.isMeshMatcapMaterial?(r(x,d),p(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),y(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(a(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?c(x,d,_,D):d.isSpriteMaterial?l(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Le&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Le&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let _=t.get(d),D=_.envMap,S=_.envMapRotation;D&&(x.envMap.value=D,x.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(S)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(q0),x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function a(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,_,D){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*_,x.scale.value=D*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function l(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function f(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function u(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function m(x,d,_){x.ior.value=d.ior,d.diffuseRoughness>0&&(x.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Le&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.retroreflectivity>0&&(x.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,d){d.matcap&&(x.matcap.value=d.matcap)}function y(x,d){let _=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xy(i,t,e,n){let s={},r={};function a(_,D){let S=D.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,D){let S=s[_.id];S===void 0&&(p(_),S=c(_),s[_.id]=S,_.addEventListener("dispose",x));let P=D.program;n.updateUBOMapping(_,P);let A=t.render.frame;r[_.id]!==A&&(l(_),r[_.id]=A)}function c(_){let D=i.createBuffer(),S=_.__size,P=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function l(_){let D=s[_.id],S=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let A=0,v=S.length;A<v;A++){let E=S[A];if(Array.isArray(E))for(let O=0,k=E.length;O<k;O++)h(E[O],A,O,P);else h(E,A,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,D,S,P){if(u(_,D,S,P)===!0){let A=_.__offset,v=_.value;if(Array.isArray(v)){let E=0;for(let O=0;O<v.length;O++){let k=v[O],X=y(k,!0);f(k,_.__data,E),E+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function f(_,D,S){typeof _=="number"||typeof _=="boolean"?D[S]=_:_.isMatrix3?(D[S]=_.elements[0],D[S+1]=_.elements[1],D[S+2]=_.elements[2],D[S+3]=0,D[S+4]=_.elements[3],D[S+5]=_.elements[4],D[S+6]=_.elements[5],D[S+7]=0,D[S+8]=_.elements[6],D[S+9]=_.elements[7],D[S+10]=_.elements[8],D[S+11]=0):ArrayBuffer.isView(_)?D.set(_.subarray(0,D.length-S),S):_.toArray(D,S)}function u(_,D,S,P){let A=_.value,v=D+"_"+S;if(Array.isArray(A)){P[v]===void 0&&(P[v]=[]);let E=P[v],O=!1;for(let k=0;k<A.length;k++)m(A[k],E,k)===!0&&(O=!0);return O}return m(A,P,v)}function m(_,D,S){if(D[S]===void 0)return typeof _=="number"||typeof _=="boolean"?D[S]=_:ArrayBuffer.isView(_)?D[S]=_.slice():D[S]=_.clone(),!0;{let P=D[S];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return D[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function p(_){let D=_.uniforms,S=0,P=16;for(let v=0,E=D.length;v<E;v++){let O=Array.isArray(D[v])?D[v]:[D[v]];for(let k=0,X=O.length;k<X;k++){let Y=O[k],Q=Array.isArray(Y.value)?Y.value:[Y.value],Z=Array.isArray(D[v])||Array.isArray(Y.value),N=S;for(let b=0,R=Q.length;b<R;b++){let C=Q[b],z=y(C,Z),F=S%P,U=F%z.boundary,B=F+U;S+=U,B!==0&&P-B<z.storage&&(S+=P-B),b===0&&(N=S),S+=z.storage}let g=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new g((S-N)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=N}}let A=S%P;return A>0&&(S+=P-A),_.__size=S,_.__cache={},this}function y(_,D){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),D===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(_){let D=_.target;D.removeEventListener("dispose",x),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:d}}var Yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function qy(){return vi===null&&(vi=new ur(Yy,16,16,es,si),vi.name="DFG_LUT",vi.minFilter=cn,vi.magFilter=cn,vi.wrapS=ui,vi.wrapT=ui,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Hl=class{constructor(t={}){let{canvas:e=l0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=m,x=new Set([sl,il,nl]),d=new Set([Rn,Cn,vr,Ss,tl,el]),_=new Uint32Array(4),D=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,v=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,X=!1,Y=null,Q=null,Z=null,N=null;this._outputColorSpace=He;let g=0,b=0,R=null,C=-1,z=null,F=new Qt,U=new Qt,B=null,M=new ne(0),w=0,L=e.width,T=e.height,I=1,H=null,q=null,K=new Qt(0,0,L,T),V=new Qt(0,0,L,T),$=!1,j=new _s,et=new Do,rt=!1,ct=!1,at=new xe,xt=new st,ft=new Qt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Bt(){return R===null?I:1}let tt=n;function bt(W,it){return e.getContext(W,it)}let Tt,kt,vt,ae,Gt,Ot,J,G,ot,wt,gt,Rt,Et,dt,mt,St,zt,nt,pt,_t,At,It,Dt;try{let W={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),tt===null){let it="webgl2";if(tt=bt(it,W),tt===null)throw bt(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(W){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Kt("WebGLRenderer: "+W.message),W}function Jt(){Tt=new sv(tt),Tt.init(),At=new ky(tt,Tt),kt=new qx(tt,Tt,t,At),vt=new zy(tt,Tt),kt.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),Q=tt.createFramebuffer(),Z=tt.createFramebuffer(),N=tt.createFramebuffer(),ae=new ov(tt),Gt=new Ay,Ot=new Oy(tt,Tt,vt,Gt,kt,At,ae),J=new iv(k),G=new ag(tt),It=new Xx(tt,G),ot=new rv(tt,G,ae,It),wt=new cv(tt,ot,G,It,ae),nt=new lv(tt,kt,Ot),mt=new Qx(Gt),gt=new by(k,J,Tt,kt,It,mt),Rt=new Wy(k,Gt),Et=new Ty,dt=new Ly(Tt),zt=new Wx(k,J,vt,wt,p,c),St=new Uy(k,wt,kt),Dt=new Xy(tt,ae,kt,vt),pt=new Yx(tt,Tt,ae),_t=new av(tt,Tt,ae),ae.programs=gt.programs,k.capabilities=kt,k.extensions=Tt,k.properties=Gt,k.renderLists=Et,k.shadowMap=St,k.state=vt,k.info=ae}y!==Rn&&(O=new uv(y,e.width,e.height,o,s,r));let Mt=new $h(k,tt);this.xr=Mt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let W=Tt.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=Tt.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(W){W===void 0||W===I||(I=W,this.setSize(L,T,!1))},this.getSize=function(W){return W.set(L,T)},this.setSize=function(W,it,ut=!0){if(Mt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}L=W,T=it,e.width=Math.floor(W*I),e.height=Math.floor(it*I),ut===!0&&(e.style.width=W+"px",e.style.height=it+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,W,it)},this.getDrawingBufferSize=function(W){return W.set(L*I,T*I).floor()},this.setDrawingBufferSize=function(W,it,ut){L=W,T=it,I=ut,e.width=Math.floor(W*ut),e.height=Math.floor(it*ut),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,W,it)},this.setEffects=function(W){if(y===Rn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(W){for(let it=0;it<W.length;it++)if(W[it].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(W||[])},this.getCurrentViewport=function(W){return W.copy(F)},this.getViewport=function(W){return W.copy(K)},this.setViewport=function(W,it,ut,lt){W.isVector4?K.set(W.x,W.y,W.z,W.w):K.set(W,it,ut,lt),vt.viewport(F.copy(K).multiplyScalar(Bt()).round())},this.getScissor=function(W){return W.copy(V)},this.setScissor=function(W,it,ut,lt){W.isVector4?V.set(W.x,W.y,W.z,W.w):V.set(W,it,ut,lt),vt.scissor(U.copy(V).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(W){vt.setScissorTest($=W)},this.setOpaqueSort=function(W){H=W},this.setTransparentSort=function(W){q=W},this.getClearColor=function(W){return W.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(W=!0,it=!0,ut=!0){let lt=0;if(W){let ht=!1;if(R!==null){let Ct=R.texture.format;ht=x.has(Ct)}if(ht){let Ct=R.texture.type,Ht=d.has(Ct),Pt=zt.getClearColor(),Ft=zt.getClearAlpha(),qt=Pt.r,jt=Pt.g,ee=Pt.b;Ht?(_[0]=qt,_[1]=jt,_[2]=ee,_[3]=Ft,tt.clearBufferuiv(tt.COLOR,0,_)):(D[0]=qt,D[1]=jt,D[2]=ee,D[3]=Ft,tt.clearBufferiv(tt.COLOR,0,D))}else lt|=tt.COLOR_BUFFER_BIT}it&&(lt|=tt.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(lt|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&tt.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(W){W.setRenderer(this),Y=W},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),O!==null&&O.dispose(),zt.dispose(),Et.dispose(),dt.dispose(),Ot.dispose(),Gt.dispose(),J.dispose(),wt.dispose(),ot.dispose(),It.dispose(),Dt.dispose(),gt.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Hs),Mt.removeEventListener("sessionend",Gs),Oe.stop()};function te(W){W.preventDefault(),Lh("WebGLRenderer: Context Lost."),X=!0}function Yt(){Lh("WebGLRenderer: Context Restored."),X=!1;let W=ae.autoReset,it=St.enabled,ut=St.autoUpdate,lt=St.needsUpdate,ht=St.type;Jt(),ae.autoReset=W,St.enabled=it,St.autoUpdate=ut,St.needsUpdate=lt,St.type=ht}function Nt(W){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function Vt(W){let it=W.target;it.removeEventListener("dispose",Vt),ce(it)}function ce(W){pn(W),Gt.remove(W)}function pn(W){let it=Gt.get(W).programs;it!==void 0&&(it.forEach(function(ut){gt.releaseProgram(ut)}),(W.isShaderMaterial||W.isNodeMaterial)&&gt.releaseShaderCache(W))}this.renderBufferDirect=function(W,it,ut,lt,ht,Ct){it===null&&(it=yt);let Ht=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Pt=Fr(W,it,ut,lt,ht);vt.setMaterial(lt,Ht);let Ft=ut.index,qt=1;if(lt.wireframe===!0){if(Ft=ot.getWireframeAttribute(ut),Ft===void 0)return;qt=2}let jt=ut.drawRange,ee=ut.attributes.position,Wt=jt.start*qt,ie=(jt.start+jt.count)*qt;Ct!==null&&(Wt=Math.max(Wt,Ct.start*qt),ie=Math.min(ie,(Ct.start+Ct.count)*qt)),Ft!==null?(Wt=Math.max(Wt,0),ie=Math.min(ie,Ft.count)):ee!=null&&(Wt=Math.max(Wt,0),ie=Math.min(ie,ee.count));let Te=ie-Wt;if(Te<0||Te===1/0)return;It.setup(ht,lt,Pt,ut,Ft);let ye,be=pt;if(Ft!==null&&(ye=G.get(Ft),be=_t,be.setIndex(ye)),ht.isMesh)lt.wireframe===!0?(vt.setLineWidth(lt.wireframeLinewidth*Bt()),be.setMode(tt.LINES)):be.setMode(tt.TRIANGLES);else if(ht.isLine){let Ke=lt.linewidth;Ke===void 0&&(Ke=1),vt.setLineWidth(Ke*Bt()),ht.isLineSegments?be.setMode(tt.LINES):ht.isLineLoop?be.setMode(tt.LINE_LOOP):be.setMode(tt.LINE_STRIP)}else ht.isPoints?be.setMode(tt.POINTS):ht.isSprite&&be.setMode(tt.TRIANGLES);if(ht.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))be.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let Ke=ht._multiDrawStarts,Xt=ht._multiDrawCounts,on=ht._multiDrawCount,ge=Ft?G.get(Ft).bytesPerElement:1,ds=Gt.get(lt).currentProgram.getUniforms();for(let Ze=0;Ze<on;Ze++)ds.setValue(tt,"_gl_DrawID",Ze),be.render(Ke[Ze]/ge,Xt[Ze])}else if(ht.isInstancedMesh)be.renderInstances(Wt,Te,ht.count);else if(ut.isInstancedBufferGeometry){let Ke=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Xt=Math.min(ut.instanceCount,Ke);be.renderInstances(Wt,Te,Xt)}else be.render(Wt,Te)};function me(W,it,ut,lt){Y!==null&&W.isNodeMaterial&&Y.setObject(lt,W),rt===!0&&mt.setState(W,ut,!1),W.transparent===!0&&W.side===he&&W.forceSinglePass===!1?(W.side=Le,W.needsUpdate=!0,fs(W,it,lt),W.side=$i,W.needsUpdate=!0,fs(W,it,lt),W.side=he):fs(W,it,lt)}this.compile=function(W,it,ut=null){ut===null&&(ut=W),Y!==null&&Y.renderStart(W,it,ut),A=dt.get(ut),A.init(it),E.push(A),ut.traverseVisible(function(ht){ht.isLight&&ht.layers.test(it.layers)&&(A.pushLight(ht),ht.castShadow&&A.pushShadow(ht))}),W!==ut&&W.traverseVisible(function(ht){ht.isLight&&ht.layers.test(it.layers)&&(A.pushLight(ht),ht.castShadow&&A.pushShadow(ht))}),A.setupLights(),Y!==null&&Y.updateLights(A.state.lightsArray),ct=this.localClippingEnabled,rt=mt.init(this.clippingPlanes,ct),rt===!0&&mt.setGlobalState(this.clippingPlanes,it),Y!==null&&St.render(A.state.shadowsArray,ut,it);let lt=new Set;return W.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Ct=ht.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let Pt=Ct[Ht];me(Pt,ut,it,ht),lt.add(Pt)}else me(Ct,ut,it,ht),lt.add(Ct)}),A=E.pop(),Y!==null&&Y.renderEnd(),lt},this.compileAsync=function(W,it,ut=null){let lt=this.compile(W,it,ut);return new Promise(ht=>{function Ct(){if(lt.forEach(function(Ht){let Ft=Gt.get(Ht).currentProgram;(Ft===void 0||Ft.isReady())&&lt.delete(Ht)}),lt.size===0){ht(W);return}setTimeout(Ct,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let hs=null;function ks(W){hs&&hs(W)}function Hs(){Oe.stop()}function Gs(){Oe.start()}let Oe=new U0;Oe.setAnimationLoop(ks),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(W){hs=W,Mt.setAnimationLoop(W),W===null?Oe.stop():Oe.start()},Mt.addEventListener("sessionstart",Hs),Mt.addEventListener("sessionend",Gs),this.render=function(W,it){if(it!==void 0&&it.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Y!==null&&Y.renderStart(W,it);let ut=Mt.enabled===!0&&Mt.isPresenting===!0,lt=O!==null&&(R===null||ut)&&O.begin(k,R);if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(it),it=Mt.getCamera()),W.isScene===!0&&W.onBeforeRender(k,W,it,R),A=dt.get(W,E.length),A.init(it),A.state.textureUnits=Ot.getTextureUnits(),E.push(A),at.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?et.setFromArrayCamera(it):j.setFromProjectionMatrix(at,Gn,it.reversedDepth),ct=this.localClippingEnabled,rt=mt.init(this.clippingPlanes,ct),P=Et.get(W,v.length),P.init(),v.push(P),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Ht=k.xr.getDepthSensingMesh();Ht!==null&&wn(Ht,it,-1/0,k.sortObjects)}wn(W,it,0,k.sortObjects),P.finish(),Y!==null&&Y.updateLights(A.state.lightsArray),k.sortObjects===!0&&P.sort(H,q),Lt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Lt&&zt.addToRenderList(P,W),this.info.autoReset===!0&&this.info.reset(),rt===!0&&mt.beginShadows();let ht=A.state.shadowsArray;if(St.render(ht,W,it),rt===!0&&mt.endShadows(),(lt&&O.hasRenderPass())===!1){let Ht=P.opaque,Pt=P.transmissive;if(A.setupLights(),it.isArrayCamera){let Ft=it.cameras;if(Pt.length>0)for(let qt=0,jt=Ft.length;qt<jt;qt++){let ee=Ft[qt];Vs(Ht,Pt,W,ee)}Lt&&zt.render(W);for(let qt=0,jt=Ft.length;qt<jt;qt++){let ee=Ft[qt];bn(P,W,ee,ee.viewport)}}else Pt.length>0&&Vs(Ht,Pt,W,it),Lt&&zt.render(W),bn(P,W,it)}R!==null&&b===0&&(Ot.updateMultisampleRenderTarget(R),Ot.updateRenderTargetMipmap(R)),lt&&O.end(k),W.isScene===!0&&W.onAfterRender(k,W,it),It.resetDefaultState(),C=-1,z=null,E.pop(),E.length>0?(A=E[E.length-1],Ot.setTextureUnits(A.state.textureUnits),rt===!0&&mt.setGlobalState(k.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,Y!==null&&Y.renderEnd()};function wn(W,it,ut,lt){if(W.visible===!1)return;if(W.layers.test(it.layers)){if(W.isGroup)ut=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(it);else if(W.isLight)A.pushLight(W),W.castShadow&&A.pushShadow(W);else if(W.isSprite){let Ht=it.isArrayCamera?et:j;if(!W.frustumCulled||W.intersectsFrustum(Ht)){lt&&ft.setFromMatrixPosition(W.matrixWorld).applyMatrix4(at);let Pt=wt.update(W),Ft=W.material;Ft.visible&&P.push(W,Pt,Ft,ut,ft.z,null,it)}}else if(W.isMesh||W.isLine||W.isPoints){let Ht=it.isArrayCamera?et:j;if(!W.frustumCulled||W.intersectsFrustum(Ht)){let Pt=wt.update(W),Ft=W.material;if(lt&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),ft.copy(W.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ft.copy(Pt.boundingSphere.center)),ft.applyMatrix4(W.matrixWorld).applyMatrix4(at)),Array.isArray(Ft)){let qt=Pt.groups;for(let jt=0,ee=qt.length;jt<ee;jt++){let Wt=qt[jt],ie=Ft[Wt.materialIndex];ie&&ie.visible&&P.push(W,Pt,ie,ut,ft.z,Wt,it)}}else Ft.visible&&P.push(W,Pt,Ft,ut,ft.z,null,it)}}}let Ct=W.children;for(let Ht=0,Pt=Ct.length;Ht<Pt;Ht++)wn(Ct[Ht],it,ut,lt)}function bn(W,it,ut,lt){let{opaque:ht,transmissive:Ct,transparent:Ht}=W;A.setupLightsView(ut),rt===!0&&mt.setGlobalState(k.clippingPlanes,ut),lt&&vt.viewport(F.copy(lt)),ht.length>0&&ki(ht,it,ut),Ct.length>0&&ki(Ct,it,ut),Ht.length>0&&ki(Ht,it,ut),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Vs(W,it,ut,lt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[lt.id]===void 0){let Wt=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[lt.id]=new hn(1,1,{generateMipmaps:!0,type:Wt?si:Rn,minFilter:Di,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let Ct=A.state.transmissionRenderTarget[lt.id],Ht=lt.viewport||F;Ct.setSize(Ht.z*k.transmissionResolutionScale,Ht.w*k.transmissionResolutionScale);let Pt=k.getRenderTarget(),Ft=k.getActiveCubeFace(),qt=k.getActiveMipmapLevel();k.setRenderTarget(Ct),k.getClearColor(M),w=k.getClearAlpha(),w<1&&k.setClearColor(16777215,.5),k.clear(),Lt&&zt.render(ut);let jt=k.toneMapping;k.toneMapping=gi;let ee=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),A.setupLightsView(lt),rt===!0&&mt.setGlobalState(k.clippingPlanes,lt),ki(W,ut,lt),Ot.updateMultisampleRenderTarget(Ct),Ot.updateRenderTargetMipmap(Ct),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ie=0,Te=it.length;ie<Te;ie++){let ye=it[ie],{object:be,geometry:Ke,material:Xt,group:on}=ye;if(Xt.side===he&&be.layers.test(lt.layers)){let ge=Xt.side;Xt.side=Le,Xt.needsUpdate=!0,zn(be,ut,lt,Ke,Xt,on),Xt.side=ge,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Ot.updateMultisampleRenderTarget(Ct),Ot.updateRenderTargetMipmap(Ct))}k.setRenderTarget(Pt,Ft,qt),k.setClearColor(M,w),ee!==void 0&&(lt.viewport=ee),k.toneMapping=jt}function ki(W,it,ut){let lt=it.isScene===!0?it.overrideMaterial:null;for(let ht=0,Ct=W.length;ht<Ct;ht++){let Ht=W[ht],{object:Pt,geometry:Ft,group:qt}=Ht,jt=Ht.material;jt.allowOverride===!0&&lt!==null&&(jt=lt),Pt.layers.test(ut.layers)&&zn(Pt,it,ut,Ft,jt,qt)}}function zn(W,it,ut,lt,ht,Ct){Y!==null&&ht.isNodeMaterial&&Y.setObject(W,ht),W.onBeforeRender(k,it,ut,lt,ht,Ct),W.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),ht.onBeforeRender(k,it,ut,lt,W,Ct),ht.transparent===!0&&ht.side===he&&ht.forceSinglePass===!1?(ht.side=Le,ht.needsUpdate=!0,k.renderBufferDirect(ut,it,lt,ht,W,Ct),ht.side=$i,ht.needsUpdate=!0,k.renderBufferDirect(ut,it,lt,ht,W,Ct),ht.side=he):k.renderBufferDirect(ut,it,lt,ht,W,Ct),W.onAfterRender(k,it,ut,lt,ht,Ct)}function us(W){let it=0;for(let ut of W)ut.texture!==null&&it++;return it}function fs(W,it,ut){it.isScene!==!0&&(it=yt);let lt=Gt.get(W),ht=A.state.lights,Ct=A.state.shadowsArray,Ht=ht.state.version,Pt=gt.getParameters(W,ht.state,Ct,it,ut,A.state.lightProbeGridArray),Ft=gt.getProgramCacheKey(Pt),qt=lt.programs;lt.environment=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?it.environment:null,lt.fog=it.fog;let jt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap;lt.envMap=J.get(W.envMap||lt.environment,jt),lt.envMapRotation=lt.environment!==null&&W.envMap===null?it.environmentRotation:W.envMapRotation,qt===void 0&&(W.addEventListener("dispose",Vt),qt=new Map,lt.programs=qt,lt.programVariants=new Map);let ee=qt.get(Ft);if(ee!==void 0){if(lt.currentProgram===ee&&lt.lightsStateVersion===Ht)return Ws(W,Pt),ee}else Pt.uniforms=gt.getUniforms(W),Y!==null&&W.isNodeMaterial&&Y.build(W,ut,Pt),W.onBeforeCompile(Pt,k),ee=gt.acquireProgram(Pt,Ft),qt.set(Ft,ee),lt.uniforms=Pt.uniforms;let Wt=lt.uniforms;return(!W.isShaderMaterial&&!W.isRawShaderMaterial||W.clipping===!0)&&(Wt.clippingPlanes=mt.uniform),Ws(W,Pt),lt.needsLights=Va(W),lt.lightsStateVersion=Ht,lt.needsLights&&(Wt.ambientLightColor.value=ht.state.ambient,Wt.sunLights.value=ht.state.sun,Wt.sunLightShadows.value=ht.state.sunShadow,Wt.directionalLights.value=ht.state.directional,Wt.directionalLightShadows.value=ht.state.directionalShadow,Wt.spotLights.value=ht.state.spot,Wt.spotLightShadows.value=ht.state.spotShadow,Wt.rectAreaLights.value=ht.state.rectArea,Wt.ltc_1.value=ht.state.rectAreaLTC1,Wt.ltc_2.value=ht.state.rectAreaLTC2,Wt.pointLights.value=ht.state.point,Wt.pointLightShadows.value=ht.state.pointShadow,Wt.hemisphereLights.value=ht.state.hemi,Wt.sunShadowMatrix.value=ht.state.sunShadowMatrix,Wt.sunShadowCascade.value=ht.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ht.state.spotLightMatrix,Wt.spotLightMap.value=ht.state.spotLightMap,Wt.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=us(A.state.lightProbeGridArray),lt.currentProgram=ee,lt.uniformsList=null,ee}function Nr(W,it,ut,lt,ht){let Ct=Gt.get(W),Ht=Ct.currentProgram.id+","+lt+","+ht,Pt=Ct.programVariants.get(Ht);return Pt===void 0?(Pt=fs(W,it,ut),Ct.programVariants.set(Ht,Pt)):(Ct.currentProgram=Pt,Ct.uniformsList=null,Ct.outputColorSpace=lt,Ct.toneMapping=ht),Pt}function Si(W){if(W.uniformsList===null){let it=W.currentProgram.getUniforms();W.uniformsList=yr.seqWithValue(it.seq,W.uniforms)}return W.uniformsList}function Ws(W,it){let ut=Gt.get(W);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function Fr(W,it,ut,lt,ht){it.isScene!==!0&&(it=yt),Ot.resetTextureUnits();let Ct=it.fog,Ht=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?it.environment:null,Pt=R===null?k.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:oe.workingColorSpace,Ft=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,qt=J.get(lt.envMap||Ht,Ft),jt=lt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ee=!!ut.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Wt=!!ut.morphAttributes.position,ie=!!ut.morphAttributes.normal,Te=!!ut.morphAttributes.color,ye=gi;lt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=k.toneMapping);let be=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ke=be!==void 0?be.length:0,Xt=Gt.get(lt),on=A.state.lights;if(rt===!0&&(ct===!0||W!==z)){let Ae=W===z&&lt.id===C;mt.setState(lt,W,Ae)}let ge=!1,ds=!1;lt.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==on.state.version||ht.isBatchedMesh&&Xt.batching===!1||!ht.isBatchedMesh&&Xt.batching===!0||ht.isBatchedMesh&&Xt.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&Xt.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&Xt.instancing===!1||!ht.isInstancedMesh&&Xt.instancing===!0||ht.isSkinnedMesh&&Xt.skinning===!1||!ht.isSkinnedMesh&&Xt.skinning===!0||ht.isInstancedMesh&&Xt.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&Xt.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&Xt.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&Xt.instancingMorph===!1&&ht.morphTexture!==null||Xt.envMap!==qt||lt.fog===!0&&Xt.fog!==Ct||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==mt.numPlanes||Xt.numIntersection!==mt.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==ee||Xt.morphTargets!==Wt||Xt.morphNormals!==ie||Xt.morphColors!==Te||Xt.morphTargetsCount!==Ke||Xt.numLightProbeGrids!==us(A.state.lightProbeGridArray)?ge=!0:(Xt.outputColorSpace!==Pt||Xt.toneMapping!==ye)&&(ds=!0):(ge=!0,Xt.__version=lt.version);let Ze=Xt.currentProgram;(ge===!0||ds===!0)&&(Ze=ds===!0?Nr(lt,it,ht,Pt,ye):fs(lt,it,ht),Y&&lt.isNodeMaterial&&Y.onUpdateProgram(lt,Ze,Xt));let Wa=!1,Hi=!1,ps=!1,ue=Ze.getUniforms(),Ye=Xt.uniforms;if(vt.useProgram(Ze.program)&&(Wa=!0,Hi=!0,ps=!0),lt.id!==C&&(C=lt.id,Hi=!0),Wa||z!==W){vt.buffers.depth.getReversed()&&W.reversedDepth!==!0&&(W._reversedDepth=!0,W.updateProjectionMatrix()),ue.setValue(tt,"projectionMatrix",W.projectionMatrix),ue.setValue(tt,"viewMatrix",W.matrixWorldInverse);let ke=ue.map.cameraPosition;ke!==void 0&&ke.setValue(tt,xt.setFromMatrixPosition(W.matrixWorld)),kt.logarithmicDepthBuffer&&ue.setValue(tt,"logDepthBufFC",2/(Math.log(W.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ue.setValue(tt,"isOrthographic",W.isOrthographicCamera===!0),z!==W&&(z=W,Hi=!0,ps=!0)}if(Xt.needsLights&&(on.state.sunShadowMap.length>0&&ue.setValue(tt,"sunShadowMap",on.state.sunShadowMap,Ot),on.state.directionalShadowMap.length>0&&ue.setValue(tt,"directionalShadowMap",on.state.directionalShadowMap,Ot),on.state.spotShadowMap.length>0&&ue.setValue(tt,"spotShadowMap",on.state.spotShadowMap,Ot),on.state.pointShadowMap.length>0&&ue.setValue(tt,"pointShadowMap",on.state.pointShadowMap,Ot)),ht.isSkinnedMesh){ue.setOptional(tt,ht,"bindMatrix"),ue.setOptional(tt,ht,"bindMatrixInverse");let Ae=ht.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ue.setValue(tt,"boneTexture",Ae.boneTexture,Ot))}ht.isBatchedMesh&&(ue.setOptional(tt,ht,"batchingTexture"),ue.setValue(tt,"batchingTexture",ht._matricesTexture,Ot),ue.setOptional(tt,ht,"batchingIdTexture"),ue.setValue(tt,"batchingIdTexture",ht._indirectTexture,Ot),ue.setOptional(tt,ht,"batchingColorTexture"),ht._colorsTexture!==null&&ue.setValue(tt,"batchingColorTexture",ht._colorsTexture,Ot));let Jn=ut.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&nt.update(ht,ut,Ze),(Hi||Xt.receiveShadow!==ht.receiveShadow)&&(Xt.receiveShadow=ht.receiveShadow,ue.setValue(tt,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&it.environment!==null&&(Ye.envMapIntensity.value=it.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=qy()),Hi){if(ue.setValue(tt,"toneMappingExposure",k.toneMappingExposure),Xt.needsLights&&Xs(Ye,ps),Ct&&lt.fog===!0&&Rt.refreshFogUniforms(Ye,Ct),Rt.refreshMaterialUniforms(Ye,lt,I,T,A.state.transmissionRenderTarget[W.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Ae=S,ke=0;for(let li of A.state.lightProbeGridArray)li.texture!==null&&(Ae.textures[ke]=li.texture,Ae.min[ke]=li.boundingBox.min,Ae.max[ke]=li.boundingBox.max,Ae.resolution[ke]=li.resolution,Ae.intensity[ke]=li.intensity,ke++);for(let li in Ae)Ae[li].length=ke;Ye.probesSH.value=Ae.textures,Ye.probesMin.value=Ae.min,Ye.probesMax.value=Ae.max,Ye.probesResolution.value=Ae.resolution,Ye.probesIntensity.value=Ae.intensity}yr.upload(tt,Si(Xt),Ye,Ot)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(yr.upload(tt,Si(Xt),Ye,Ot),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ue.setValue(tt,"center",ht.center),ue.setValue(tt,"modelViewMatrix",ht.modelViewMatrix),ue.setValue(tt,"normalMatrix",ht.normalMatrix),ue.setValue(tt,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let Ae=lt.uniformsGroups;for(let ke=0,li=Ae.length;ke<li;ke++){let of=Ae[ke];Dt.update(of,Ze),Dt.bind(of,Ze)}}return Ze}function Xs(W,it){W.ambientLightColor.needsUpdate=it,W.sunLights.needsUpdate=it,W.sunLightShadows.needsUpdate=it,W.directionalLights.needsUpdate=it,W.directionalLightShadows.needsUpdate=it,W.pointLights.needsUpdate=it,W.pointLightShadows.needsUpdate=it,W.spotLights.needsUpdate=it,W.spotLightShadows.needsUpdate=it,W.rectAreaLights.needsUpdate=it,W.hemisphereLights.needsUpdate=it}function Va(W){return W.isMeshLambertMaterial||W.isMeshToonMaterial||W.isMeshPhongMaterial||W.isMeshStandardMaterial||W.isShadowMaterial||W.isShaderMaterial&&W.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(W,it,ut){let lt=Gt.get(W);lt.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Gt.get(W.texture).__webglTexture=it,Gt.get(W.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ut,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,it){let ut=Gt.get(W);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(W,it=0,ut=0){R=W,g=it,b=ut;let lt=null,ht=!1,Ct=!1;if(W){let Pt=Gt.get(W);if(Pt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(tt.FRAMEBUFFER,Pt.__webglFramebuffer),F.copy(W.viewport),U.copy(W.scissor),B=W.scissorTest,vt.viewport(F),vt.scissor(U),vt.setScissorTest(B),C=-1;return}else if(Pt.__webglFramebuffer===void 0)Ot.setupRenderTarget(W);else if(Pt.__hasExternalTextures)Ot.rebindTextures(W,Gt.get(W.texture).__webglTexture,Gt.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){let jt=W.depthTexture;if(Pt.__boundDepthTexture!==jt){if(jt!==null&&Gt.has(jt)&&(W.width!==jt.image.width||W.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(W)}}let Ft=W.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Ct=!0);let qt=Gt.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(Array.isArray(qt[it])?lt=qt[it][ut]:lt=qt[it],ht=!0):W.samples>0&&Ot.useMultisampledRTT(W)===!1?lt=Gt.get(W).__webglMultisampledFramebuffer:Array.isArray(qt)?lt=qt[ut]:lt=qt,F.copy(W.viewport),U.copy(W.scissor),B=W.scissorTest}else F.copy(K).multiplyScalar(I).round(),U.copy(V).multiplyScalar(I).round(),B=$;if(ut!==0&&(lt=Q),vt.bindFramebuffer(tt.FRAMEBUFFER,lt)&&vt.drawBuffers(W,lt),vt.viewport(F),vt.scissor(U),vt.setScissorTest(B),ht){let Pt=Gt.get(W.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt.__webglTexture,ut)}else if(Ct){let Pt=it;for(let Ft=0;Ft<W.textures.length;Ft++){let qt=Gt.get(W.textures[Ft]);tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0+Ft,qt.__webglTexture,ut,Pt)}}else if(W!==null&&ut!==0){let Pt=Gt.get(W.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Pt.__webglTexture,ut)}C=-1};function De(W){let it=Gt.get(W);return(it.__readFormat!==W.format||it.__readType!==W.type)&&(it.__readFormat=W.format,it.__readType=W.type,it.__formatReadable=kt.textureFormatReadable(W.format),it.__typeReadable=kt.textureTypeReadable(W.type)),it}this.readRenderTargetPixels=function(W,it,ut,lt,ht,Ct,Ht,Pt=0){if(!(W&&W.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Gt.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let qt=vt.getBoundFramebuffer(tt.READ_FRAMEBUFFER);vt.bindFramebuffer(tt.READ_FRAMEBUFFER,Ft);try{let jt=W.textures[Pt],ee=jt.format,Wt=jt.type;W.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Pt);let ie=De(jt);if(ie.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=W.width-lt&&ut>=0&&ut<=W.height-ht&&tt.readPixels(it,ut,lt,ht,At.convert(ee),At.convert(Wt),Ct)}finally{vt.bindFramebuffer(tt.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(W,it,ut,lt,ht,Ct,Ht,Pt=0){if(!(W&&W.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Gt.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(it>=0&&it<=W.width-lt&&ut>=0&&ut<=W.height-ht){let qt=vt.getBoundFramebuffer(tt.READ_FRAMEBUFFER);vt.bindFramebuffer(tt.READ_FRAMEBUFFER,Ft);let jt=W.textures[Pt],ee=jt.format,Wt=jt.type;W.textures.length>1&&tt.readBuffer(tt.COLOR_ATTACHMENT0+Pt);let ie=De(jt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=tt.createBuffer();tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Te),tt.bufferData(tt.PIXEL_PACK_BUFFER,Ct.byteLength,tt.STREAM_READ),tt.readPixels(it,ut,lt,ht,At.convert(ee),At.convert(Wt),0),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(tt.READ_FRAMEBUFFER,qt);let ye=tt.fenceSync(tt.SYNC_GPU_COMMANDS_COMPLETE,0);return tt.flush(),await h0(tt,ye,4),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,Te),tt.getBufferSubData(tt.PIXEL_PACK_BUFFER,0,Ct),tt.bindBuffer(tt.PIXEL_PACK_BUFFER,null),tt.deleteBuffer(Te),tt.deleteSync(ye),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(W,it=null,ut=0){let lt=Math.pow(2,-ut),ht=Math.floor(W.image.width*lt),Ct=Math.floor(W.image.height*lt),Ht=it!==null?it.x:0,Pt=it!==null?it.y:0;Ot.setTexture2D(W,0),vt.activeTexture(tt.TEXTURE0),tt.copyTexSubImage2D(tt.TEXTURE_2D,ut,0,0,Ht,Pt,ht,Ct),vt.unbindTexture()},this.copyTextureToTexture=function(W,it,ut=null,lt=null,ht=0,Ct=0){let Ht,Pt,Ft,qt,jt,ee,Wt,ie,Te,ye=W.isCompressedTexture?W.mipmaps[Ct]:W.image;if(ut!==null)Ht=ut.max.x-ut.min.x,Pt=ut.max.y-ut.min.y,Ft=ut.isBox3?ut.max.z-ut.min.z:1,qt=ut.min.x,jt=ut.min.y,ee=ut.isBox3?ut.min.z:0;else{let ue=Math.pow(2,-ht);Ht=Math.floor(W.width*ue),Pt=Math.floor(W.height*ue),W.isDataArrayTexture?Ft=ye.depth:W.isData3DTexture?Ft=Math.floor(ye.depth*ue):Ft=1,qt=0,jt=0,ee=0}lt!==null?(Wt=lt.x,ie=lt.y,Te=lt.z):(Wt=0,ie=0,Te=0);let be=At.convert(it.format),Ke=At.convert(it.type),Xt;it.isData3DTexture?(Ot.setTexture3D(it,0),Xt=tt.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(Ot.setTexture2DArray(it,0),Xt=tt.TEXTURE_2D_ARRAY):(Ot.setTexture2D(it,0),Xt=tt.TEXTURE_2D),vt.activeTexture(tt.TEXTURE0),vt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,it.flipY),vt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),vt.pixelStorei(tt.UNPACK_ALIGNMENT,it.unpackAlignment);let on=vt.getParameter(tt.UNPACK_ROW_LENGTH),ge=vt.getParameter(tt.UNPACK_IMAGE_HEIGHT),ds=vt.getParameter(tt.UNPACK_SKIP_PIXELS),Ze=vt.getParameter(tt.UNPACK_SKIP_ROWS),Wa=vt.getParameter(tt.UNPACK_SKIP_IMAGES);vt.pixelStorei(tt.UNPACK_ROW_LENGTH,ye.width),vt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,ye.height),vt.pixelStorei(tt.UNPACK_SKIP_PIXELS,qt),vt.pixelStorei(tt.UNPACK_SKIP_ROWS,jt),vt.pixelStorei(tt.UNPACK_SKIP_IMAGES,ee);let Hi=W.isDataArrayTexture||W.isData3DTexture,ps=it.isDataArrayTexture||it.isData3DTexture;if(W.isDepthTexture){let ue=Gt.get(W),Ye=Gt.get(it),Jn=Gt.get(ue.__renderTarget),Ae=Gt.get(Ye.__renderTarget);vt.bindFramebuffer(tt.READ_FRAMEBUFFER,Jn.__webglFramebuffer),vt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ke=0;ke<Ft;ke++)Hi&&(tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Gt.get(W).__webglTexture,ht,ee+ke),tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Gt.get(it).__webglTexture,Ct,Te+ke)),tt.blitFramebuffer(qt,jt,qt+Ht,jt+Pt,Wt,ie,Wt+Ht,ie+Pt,tt.DEPTH_BUFFER_BIT,tt.NEAREST);vt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),vt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else if(ht!==0||W.isRenderTargetTexture||Gt.has(W)){let ue=Gt.get(W),Ye=Gt.get(it);vt.bindFramebuffer(tt.READ_FRAMEBUFFER,Z),vt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,N);for(let Jn=0;Jn<Ft;Jn++)Hi?tt.framebufferTextureLayer(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,ue.__webglTexture,ht,ee+Jn):tt.framebufferTexture2D(tt.READ_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,ue.__webglTexture,ht),ps?tt.framebufferTextureLayer(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,Ye.__webglTexture,Ct,Te+Jn):tt.framebufferTexture2D(tt.DRAW_FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_2D,Ye.__webglTexture,Ct),ht!==0?tt.blitFramebuffer(qt,jt,qt+Ht,jt+Pt,Wt,ie,Wt+Ht,ie+Pt,tt.COLOR_BUFFER_BIT,tt.NEAREST):ps?tt.copyTexSubImage3D(Xt,Ct,Wt,ie,Te+Jn,qt,jt,Ht,Pt):tt.copyTexSubImage2D(Xt,Ct,Wt,ie,qt,jt,Ht,Pt);vt.bindFramebuffer(tt.READ_FRAMEBUFFER,null),vt.bindFramebuffer(tt.DRAW_FRAMEBUFFER,null)}else ps?W.isDataTexture||W.isData3DTexture?tt.texSubImage3D(Xt,Ct,Wt,ie,Te,Ht,Pt,Ft,be,Ke,ye.data):it.isCompressedArrayTexture?tt.compressedTexSubImage3D(Xt,Ct,Wt,ie,Te,ye.width,ye.height,Ft,be,ye.data):tt.texSubImage3D(Xt,Ct,Wt,ie,Te,Ht,Pt,Ft,be,Ke,ye):W.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Ct,Wt,ie,Ht,Pt,be,Ke,ye.data):W.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Ct,Wt,ie,ye.width,ye.height,be,ye.data):tt.texSubImage2D(tt.TEXTURE_2D,Ct,Wt,ie,Ht,Pt,be,Ke,ye);vt.pixelStorei(tt.UNPACK_ROW_LENGTH,on),vt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,ge),vt.pixelStorei(tt.UNPACK_SKIP_PIXELS,ds),vt.pixelStorei(tt.UNPACK_SKIP_ROWS,Ze),vt.pixelStorei(tt.UNPACK_SKIP_IMAGES,Wa),Ct===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&tt.generateMipmap(Xt),vt.unbindTexture()},this.initRenderTarget=function(W){Gt.get(W).__webglFramebuffer===void 0&&Ot.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?Ot.setTextureCube(W,0):W.isData3DTexture?Ot.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?Ot.setTexture2DArray(W,0):Ot.setTexture2D(W,0),vt.unbindTexture()},this.resetState=function(){g=0,b=0,R=null,vt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ee=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),ba=(i,t,e)=>({value:new st(i,t,e)}),tu=new ur(new Uint8Array([255,255,255,255]),1,1);tu.needsUpdate=!0;var Wl={uT:{value:0},uRes:{value:new re(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new ne},uTop:{value:new ne},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:ba(.4,.8,.45),uSunC:ba(.6,.6,.6),uSkyC:ba(.5,.5,.5),uGndC:ba(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new Qt(0,-999,0,0))},uLampC:ba(1,.72,.4),uSh:{value:tu},uShM:{value:new xe},uShOn:{value:0}},Mi=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`,Q0=tu,pe=Wl,sn=i=>{let t=parseInt(i.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},j0="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}",Qy=Ee?.3:.8,J0=()=>new _e({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Wl),side:he,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${j0}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Ee?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}),jy=()=>new _e({uniforms:Object.assign({uSway:{value:0}},Wl),side:he,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3,vertexShader:`attribute float g;attribute vec3 fc;uniform float uSway,uLit[8];varying vec3 vP,vF;varying float vL;${j0}void main(){vF=fc;int i=int(g+.5);vL=i>=1&&i<=5?uLit[i]:1.;vec4 p=modelMatrix*vec4(wave(position,g),1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`${Mi}
uniform float uDay;varying vec3 vP,vF;varying float vL;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
    if(vF.x>1.5){gl_FragColor=vec4(fogged(mix(uBg,vF-2.,mix(.55,1.,vL)),vP),1.);return;}vec3 b=vF.x<0.?uBg:mix(uBg,vF,${Qy});
    ${Ee?"float l=.5+.5*dot(n,normalize(vec3(.35,.8,.45)));gl_FragColor=vec4(fogged(uDay>.5?b*mix(.84,1.03,l):b*mix(.62,1.16,l),vP),1.);":"gl_FragColor=vec4(shade(b,n,vP),1.);"}}`}),nn=class{constructor(){this.p=[],this.pg=[],this.pc=[],this.fc=null,this.glow=!1,this.wire=!1,this.a=[],this.b=[],this.c=[],this.g=[],this.grp=0,this.w=1}line(t,e,n,s,r){return this.a.push(...t),this.b.push(...e),this.c.push(...n),this.g.push(s??this.grp,(r||this.w)*(this.wire?-1:1)),this}sort(){let t=(o,c)=>Math.round(o[c]*50)+","+Math.round(o[c+1]*50)+","+Math.round(o[c+2]*50),e=new Set,{p:n,a:s,b:r,g:a}=this;for(let o=0;o<n.length;o+=9){let c=[t(n,o),t(n,o+3),t(n,o+6)];for(let l=0;l<3;l++){let h=c[l],f=c[(l+1)%3];e.add(h<f?h+f:f+h)}}for(let o=0;o<s.length;o+=3){let c=t(s,o),l=t(r,o),h=o/3*2+1;a[h]>0&&e.has(c<l?c+l:l+c)&&(a[h]=-a[h])}return this}poly(t,e,n,s,r){for(let a=0;a<t.length-(n?0:1);a++)this.line(t[a],t[(a+1)%t.length],e,s,r);return this}tri(t,e,n,s){let r=this.fc||[-1,-1,-1];this.glow&&this.fc&&(r=r.map(o=>o+2)),this.pc.push(...r,...r,...r),this.p.push(...t,...e,...n);let a=s??this.grp;return this.pg.push(a,a,a),this}quad(t,e,n,s,r){return this.tri(t,e,n,r).tri(t,n,s,r)}put(t,e,n,s){let r=Math.cos(s||0),a=Math.sin(s||0);return(o,c,l)=>[t+o*r+l*a,e+c,n-o*a+l*r]}box(t,e,n,s,r,a,o,c,l){l=l||{};let h=this.put(t,e,n,o),f=s/2,u=a/2,m=l.slope||0,p=this.fc,y=[h(-f,0,-u),h(f,0,-u),h(f,0,u),h(-f,0,u),h(-f,r,-u),h(f,r,-u),h(f,r+m,u),h(-f,r+m,u)];c&&(this.fc=c);for(let x of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])this.quad(...x.map(d=>y[d]),l.g);if(this.fc=p,c)for(let[x,d]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])(!l.flat||x>3||d>3)&&this.line(y[x],y[d],c,l.g,l.w);return h}tube(t,e,n,s,r,a,o,c,l){l=l||{};let h=this.fc;c&&(this.fc=c);let f=(u,m,p)=>{let y=(p/o+(l.turn||0))*Math.PI*2;return[t+Math.sin(y)*u,e+m,n+Math.cos(y)*u]};for(let u=0;u<o;u++){let m=f(s,0,u),p=f(s,0,u+1),y=f(r,a,u+1),x=f(r,a,u);l.open||this.quad(m,p,y,x,l.g),c&&(s&&this.line(m,p,c,l.g,l.w),r&&this.line(x,y,c,l.g,l.w),l.skip&&u%l.skip||this.line(m,x,c,l.g,l.w))}return this.fc=h,this}ring(t,e,n,s,r,a){let o=Array.from({length:n},(c,l)=>{let h=l/n*Math.PI*2;return t(Math.cos(h)*e,Math.sin(h)*e)});return this.poly(o,s,!0,r,a)}land(t,e,n,s){let r=(o,c)=>[t.x0+o*t.step,t.h[c*t.nx+o],t.z0+c*t.step],a=this.fc;for(let o=0;o<t.nz-1;o++)for(let c=0;c<t.nx-1;c++)this.fc=n(t.x0+(c+.5)*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+c])||a,this.tri(r(c,o),r(c,o+1),r(c+1,o),s).tri(r(c+1,o),r(c,o+1),r(c+1,o+1),s);this.fc=a;for(let o=0;o<t.nz;o++)for(let c=0;c<t.nx;c++){if(c<t.nx-1&&o%e===0){let l=n(t.x0+(c+.5)*t.step,t.z0+o*t.step,t.h[o*t.nx+c]);l&&this.line(r(c,o),r(c+1,o),l,s)}if(o<t.nz-1&&c%e===0){let l=n(t.x0+c*t.step,t.z0+(o+.5)*t.step,t.h[o*t.nx+c]);l&&this.line(r(c,o),r(c,o+1),l,s)}}return this}mesh(t){t=t||{};let e=new Be;if(this.p.length){let l=new Ne;l.setAttribute("position",new ve(this.p,3)),l.setAttribute("fc",new ve(this.pc,3)),l.setAttribute("g",new ve(this.pg,1));let h=new de(l,jy());h.material.uniforms.uSway.value=t.sway||0,h.frustumCulled=!!t.cull,h.matrixAutoUpdate=!t.still,e.add(h)}let{a:n,b:s,c:r,g:a}=this;if(Ee)a=a.map((l,h)=>h%2?Math.abs(l):l);else{let l=[];for(let f=0;f<n.length/3;f++)a[f*2+1]>0&&l.push(f);let h=(f,u)=>{let m=new Float32Array(l.length*u);return l.forEach((p,y)=>{for(let x=0;x<u;x++)m[y*u+x]=f[p*u+x]}),m};[n,s,r,a]=[h(n,3),h(s,3),h(r,3),h(a,2)]}let o=new Zi;o.setAttribute("position",new ve([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iA",new ni(new Float32Array(n),3)),o.setAttribute("iB",new ni(new Float32Array(s),3)),o.setAttribute("iC",new ni(new Float32Array(r),3)),o.setAttribute("iG",new ni(new Float32Array(a),2)),o.instanceCount=n.length/3;let c=new de(o,J0());return c.material.uniforms.uSway.value=t.sway||0,c.frustumCulled=!1,c.renderOrder=1,c.layers.set(1),e.add(c),e.lines=c,e.count=o.instanceCount,e}},wr=class{constructor(t){this.max=t;let e=this.geo=new Zi;e.setAttribute("position",new ve([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new ni(new Float32Array(t*s),s);r.setUsage(va),e.setAttribute(n,r)}this.mesh=new de(e,J0()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(t,e,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(t,r*3),a.iB.array.set(e,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(t,e,n,s){for(let r=0;r<t.length-(n?0:1);r++)this.line(t[r],t[(r+1)%t.length],e,s)}end(){this.geo.instanceCount=this.n;for(let t of["iA","iB","iC","iG"])this.geo.attributes[t].needsUpdate=!0}};function K0(){let i=new de(new sa(1,24,16),new _e({uniforms:Wl,side:Le,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p;}",fragmentShader:"uniform vec3 uBg,uTop;varying vec3 vD;void main(){float h=normalize(vD).y;gl_FragColor=vec4(mix(uBg,uTop,smoothstep(.02,.75,h)),1.);}"}));return i.frustumCulled=!1,i.renderOrder=-10,i.layers.set(1),i}var Z0=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Ln=Math.PI*2,we=(i,t,e,n)=>{let s=Math.cos(n||0),r=Math.sin(n||0);return(a,o,c)=>[i+a*s+c*r,t+o,e-a*r+c*s]};var br=(i,t)=>i.sur&&i.sur.get(t)||t,fn=(i,t,e,n)=>{let s=i.fc,r=i.glow;i.fc=t,i.glow=n?1:0,e(),i.fc=s,i.glow=r},un=(i,t)=>{let e=i.wire;i.wire=!0,t(),i.wire=e},Ce=(i,t,e,n,s)=>fn(i,e,()=>{for(let r=1;r<t.length-1;r++)i.tri(t[0],t[r],t[r+1],n)},s),ns=(i,t,e,n,s,r,a)=>{let o=Math.hypot(e[0]-t[0],e[2]-t[2])||1,c=(e[2]-t[2])/o*n/2,l=-(e[0]-t[0])/o*n/2;Ce(i,[[t[0]-c,t[1],t[2]-l],[e[0]-c,e[1],e[2]-l],[e[0]+c,e[1],e[2]+l],[t[0]+c,t[1],t[2]+l]],s,r,a)},Fe=(i,t,e,n,s,r,a,o)=>{let c=e.map((D,S)=>D-t[S]),l=Math.hypot(...c)||1,[h,f,u]=c.map(D=>D/l),m=Math.hypot(h,u),p=m>.01?[u/m,0,-h/m]:[1,0,0],y=[f*p[2]-u*p[1],u*p[0]-h*p[2],h*p[1]-f*p[0]],x=a||4,d=(D,S,P)=>{let A=(S+.5)/x*Ln,v=Math.cos(A)*P,E=Math.sin(A)*P;return[D[0]+p[0]*v+y[0]*E,D[1]+p[1]*v+y[1]*E,D[2]+p[2]*v+y[2]*E]},_=o??n;fn(i,s,()=>{for(let D=0;D<x;D++)i.quad(d(t,D,n),d(t,D+1,n),d(e,D+1,_),d(e,D,_),r)})},Ni=(i,t,e,n,s,r,a,o,c)=>fn(i,a,()=>{let l=(f,u,m)=>{let p=u/r*Ln;return t(Math.cos(p)*f,Math.sin(p)*f,m)},h=s/2;for(let f=0;f<r;f++){let u=f+1;i.quad(l(e,f,h),l(n,f,h),l(n,u,h),l(e,u,h),o),s&&i.quad(l(e,f,-h),l(n,f,-h),l(n,u,-h),l(e,u,-h),o).quad(l(n,f,-h),l(n,f,h),l(n,u,h),l(n,u,-h),o).quad(l(e,f,-h),l(e,f,h),l(e,u,h),l(e,u,-h),o)}},c),Bi=(i,t,e,n,s,r,a)=>Ce(i,Array.from({length:n},(o,c)=>t(Math.cos(c/n*Ln)*e,Math.sin(c/n*Ln)*e)),s,r,a),eu=(i,t)=>{let[e,,n]=i(0,0,0),s=Math.sin(e*12.99+n*78.23+t*37.7)*43758.5;return s-Math.floor(s)},nu=(i,t)=>i&&i[t*i.length|0],Es=(i,t,e,n,s)=>{let r=we(t,e,n,s);return(a,o,c)=>i(...r(a,o,c))};function Pe(i,t,e,n,s,r,a,o,c,l,h){let f=r/2,u=o/2,m=[[-f,0,-u],[f,0,-u],[f,0,u],[-f,0,u],[-f,a,-u],[f,a,-u],[f,a,u],[-f,a,u]].map(([y,x,d])=>t(e+y,n+x,s+d)),p=i.fc;c&&!p&&(i.fc=br(i,c));for(let y of[[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])i.quad(m[y[0]],m[y[1]],m[y[2]],m[y[3]],l);if(i.fc=p,c)for(let[y,x]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])i.line(m[y],m[x],c,l,h);return m}function qe(i,t,e,n,s,r,a,o,c,l,h){h=h||{};let f=(m,p,y)=>{let x=(y/c+(h.turn||0))*Ln;return t(e+Math.sin(x)*m,n+p,s+Math.cos(x)*m)},u=i.fc;h.fc?i.fc=h.fc:l&&!u&&(i.fc=br(i,l));for(let m=0;m<c;m++){let p=f(r,0,m),y=f(r,0,m+1),x=f(a,o,m+1),d=f(a,o,m);h.open||i.quad(p,y,x,d,h.g),l&&(r>.05&&!h.nobase&&i.line(p,y,l,h.g,h.w),a>.05&&i.line(d,x,l,h.g,h.w),m%(h.skip||1)||i.line(p,d,l,h.g,h.w))}i.fc=u}var Ar=(i,t,e,n,s,r,a)=>i.poly(Array.from({length:n},(o,c)=>t(Math.cos(c/n*Ln)*e,Math.sin(c/n*Ln)*e)),s,!0,r,a),Aa=(i,t,e,n,s)=>(r,a)=>i.poly(r.map(o=>t(...o)),e,a,n,s);function Sa(i,t,e,n,s,r){let{w:a,d:o,fl:c,kind:l,g:h}=n,f=n.lift||0,u=c*2.7+.5+f,m=Aa(i,e,s.ink),p=n.pane||(()=>r()<.3?0:h),y=s.S||{},x=n.wall||nu(l>1?y.blocks:y.walls,eu(e,1))||s.ink,d=n.roof||nu(y.roofs,eu(e,2))||s.dim,_=nu(y.awns,eu(e,3))||s.warm;fn(i,x,()=>Pe(i,e,0,0,0,a,u,o,s.ink));let D=(S,P,A)=>{let v=Math.max(1,Math.round(P/(l===3?2.3:2.7)));for(let E=0;E<c;E++)if(!(A&&l===1&&!E))for(let O=0;O<v;O++){if(r()<(l>1?.06:.22))continue;let k=-P/2+(O+.5)*P/v,X=f+1.05+E*2.7,Y=l===3?.8:.5,Q=l===3?1.25:1.05,Z=p(),N=Z==="off"?s.dim:s.lamp,g=Z==="off"?0:Z;Ce(i,[S(k-Y,X),S(k+Y,X),S(k+Y,X+Q),S(k-Y,X+Q)],Z==="off"?y.glass||N:y.light||N,g,Z!=="off"),i.poly([S(k-Y,X),S(k+Y,X),S(k+Y,X+Q),S(k-Y,X+Q)],N,!0,g,1.05),t.line(S(k,X),S(k,X+Q),N,g,.8),l!==3&&t.line(S(k-Y,X+Q*.5),S(k+Y,X+Q*.5),N,g,.6)}};if(D((S,P)=>e(S,P,o/2+.05),a,1),D((S,P)=>e(S,P,-o/2-.05),a),D((S,P)=>e(a/2+.05,P,S),o),D((S,P)=>e(-a/2-.05,P,S),o),l<2){let P=u+1.4+(n.rise==null?r():n.rise),A=[[-a/2-.5,u,-o/2-.5],[a/2+.5,u,-o/2-.5],[a/2+.5,u,o/2+.5],[-a/2-.5,u,o/2+.5],[-a/2-.5,P,0],[a/2+.5,P,0]].map(E=>e(...E));i.fc=d,i.quad(A[0],A[1],A[5],A[4]).quad(A[3],A[2],A[5],A[4]),i.fc=x,i.tri(A[0],A[3],A[4]).tri(A[1],A[2],A[5]),i.fc=null,i.poly([A[0],A[1],A[2],A[3]],s.ink,!0).line(A[4],A[5],s.ink,0,1.3);for(let[E,O]of[[0,4],[3,4],[1,5],[2,5]])i.line(A[E],A[O],s.ink);let v=Math.round(a/1.1);un(t,()=>{for(let[E,O]of[[3,2],[0,1]])for(let k=1;k<v;k++)t.line(A[E].map((X,Y)=>X+(A[O][Y]-X)*k/v),A[4].map((X,Y)=>X+(A[5][Y]-X)*k/v),s.dim,0,.8)})}else if(Pe(i,e,0,u,0,a+.3,.6,o+.3,s.ink),l===2){qe(i,e,a*.2,u+.6,0,.9,.9,1.6,10,s.dim,{skip:2});for(let S=1;S<c;S++){let P=f+S*2.7+.35,A=o/2,v=o/2+.9;i.fc=d,i.quad(e(-a/2,P,A),e(a/2,P,A),e(a/2,P,v),e(-a/2,P,v)),i.quad(e(-a/2,P,v),e(a/2,P,v),e(a/2,P+.95,v),e(-a/2,P+.95,v));for(let O of[-a/2,a/2])i.quad(e(O,P,A),e(O,P,v),e(O,P+.95,v),e(O,P+.95,A));i.fc=null,un(i,()=>{m([[-a/2,P,A],[-a/2,P,v],[a/2,P,v],[a/2,P,A]]),m([[-a/2,P,v],[-a/2,P+.95,v],[a/2,P+.95,v],[a/2,P,v]])});let E=Math.round(a/.5);un(t,()=>{for(let O=1;O<E;O++)t.line(e(-a/2+O*a/E,P,v),e(-a/2+O*a/E,P+.95,v),s.dim,0,.7)})}}else Pe(i,e,-a*.2,u+.6,0,a*.3,2.2,o*.4,s.dim),m([[a*.3,u+.6,0],[a*.3,u+6,0]]);if(l===1){let S=f+2.6,P=[-a/2,S,o/2],A=[a/2,S,o/2],v=[a/2,S-.5,o/2+1.3],E=[-a/2,S-.5,o/2+1.3];i.fc=_,i.quad(e(...P),e(...A),e(...v),e(...E)),i.fc=null,Ce(i,[[-a*.34,S+.2,o/2+.1],[a*.34,S+.2,o/2+.1],[a*.34,S+.95,o/2+.1],[-a*.34,S+.95,o/2+.1]].map(O=>e(...O)),y.sign||s.lamp,h,1),Ce(i,[[-a*.42,f+.5,o/2+.06],[a*.18,f+.5,o/2+.06],[a*.18,f+2,o/2+.06],[-a*.42,f+2,o/2+.06]].map(O=>e(...O)),y.light||s.lamp,h,1),Aa(i,e,s.warm,h,1.2)([P,A,v,E],!0),un(t,()=>{for(let O=1;O<9;O++)t.line(e(-a/2+a*O/9,S,o/2),e(-a/2+a*O/9,S-.5,o/2+1.3),s.warm,h)}),Aa(i,e,s.lamp,h,1.3)([[-a*.34,S+.2,o/2+.1],[a*.34,S+.2,o/2+.1],[a*.34,S+.95,o/2+.1],[-a*.34,S+.95,o/2+.1]],!0),Aa(i,e,s.lamp,h)([[-a*.42,f+.5,o/2+.04],[a*.18,f+.5,o/2+.04],[a*.18,f+2,o/2+.04],[-a*.42,f+2,o/2+.04]],!0)}return Ce(i,[[a*.3-.45,f,o/2+.06],[a*.3-.45,f+2,o/2+.06],[a*.3+.45,f+2,o/2+.06],[a*.3+.45,f,o/2+.06]].map(S=>e(...S)),y.door||s.dim),un(i,()=>m([[a*.3-.45,f,o/2+.04],[a*.3-.45,f+2,o/2+.04],[a*.3+.45,f+2,o/2+.04],[a*.3+.45,f,o/2+.04]])),u}function $0(i,t,e,n,s){for(let r of[-1.7,1.7])qe(i,t,r*e,0,0,.17*e,.14*e,3.2*e,6,n,{g:s});Pe(i,t,0,3.2*e,0,4.7*e,.28*e,.36*e,n,s,1.3),Pe(i,t,0,2.55*e,0,3.7*e,.18*e,.24*e,n,s),i.line(t(0,2.73*e,0),t(0,3.2*e,0),n,s,1.6)}function td(i,t,e,n,s,r){let a=[[0,0,0],[0,4.4,0],[-.5,4.9,0],[-1.5,4.9,0]].map(c=>e(...c)),o=br(i,n.ink);for(let c=0;c<3;c++)Fe(i,a[c],a[c+1],c?.05:.075,o,0,5);un(i,()=>i.poly(a,n.ink)),fn(i,n.lamp,()=>Pe(i,e,-1.6,4.72,0,.7,.16,.3,n.lamp,s,1.5),1),i.wire=t.wire=!0;for(let c of[-.35,.35])i.line(e(-1.6+c,4.7,0),e(-1.6+c*5.4,.1,0),n.lamp,s,.6);if(r)for(let[c,l]of[[2.1,i],[1.1,t]])l.poly(Array.from({length:14},(h,f)=>r(e(-1.6+Math.cos(f/14*Ln)*c,0,Math.sin(f/14*Ln)*c))),n.lamp,!0,s,.9);return i.wire=t.wire=!1,e(-1.6,4.6,0)}function ed(i,t,e,n,s){qe(i,t,0,0,0,.18,.1,e*.4,4,s||n,{nobase:1,fc:i.trunk}),qe(i,t,0,e*.32,0,e*.24,e*.34,e*.24,6,n),qe(i,t,0,e*.56,0,e*.34,e*.08,e*.36,6,n,{nobase:1})}function nd(i,t,e,n,s){let r=[[-2.1,.35],[2.1,.35],[2.1,.85],[1.2,.95],[.6,1.5],[-1.2,1.5],[-1.8,.95],[-2.1,.9]],a=h=>r.map(([f,u])=>e(h*(u>1.2?.7:.85),u,f)),o=a(1),c=a(-1),l=(s.S||{}).glass||s.dim;i.fc=br(i,n);for(let h=0;h<r.length;h++){let f=(h+1)%r.length;i.quad(o[h],o[f],c[f],c[h]),i.line(o[h],c[h],n)}for(let h of[o,c]){i.poly(h,n,!0);for(let f=1;f<7;f++)i.tri(h[0],h[f],h[f+1])}i.fc=null;for(let h of[1,-1]){Ce(i,[[1,1],[.52,1.43],[-1.1,1.43],[-1.55,1]].map(([f,u])=>e(h*(u>1.2?.735:.86),u,f)),l);for(let f of[-1.3,1.3])Bi(i,(u,m)=>e(h*.88,.34+m,f+u),.34,10,(s.S||{}).tire||s.bg),Ar(t,(u,m)=>e(h*.89,.34+m,f+u),.34,10,s.ink)}for(let[h,f,u,m]of[[1.15,1,.65,1.48],[-1.72,1.02,-1.25,1.47]]){let p=h>0?.03:-.03;Ce(i,[e(-.72,f,h+p),e(.72,f,h+p),e(.6,m,u+p),e(-.6,m,u+p)],l)}}function iu(i,t,e){Pe(i,t,0,.4,0,1.7,.06,.45,e),Pe(i,t,0,.55,-.24,1.7,.4,.05,e);for(let n of[-.7,.7])i.line(t(n,0,.15),t(n,.4,.15),e).line(t(n,0,-.2),t(n,.6,-.24),e)}function id(i,t,e,n){fn(i,n.warm,()=>Pe(i,e,0,0,0,1,1.85,.7,n.ink)),Ce(i,[[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]].map(s=>e(...s)),(n.S||{}).light||n.lamp,0,1),Aa(i,e,n.lamp,0,1.4)([[-.42,.8,.37],[.42,.8,.37],[.42,1.7,.37],[-.42,1.7,.37]],!0);for(let s=0;s<3;s++)for(let r=0;r<5;r++)t.line(e(-.32+r*.16,.88+s*.27,.37),e(-.32+r*.16,1.04+s*.27,.37),n.lamp,0,1.6)}function sd(i,t,e,n){let s=l=>2.6*(1-l/e)**.8+.35,a=l=>e*.86*(1-(1-l/7)**1.25),o=(l,h)=>{let f=s(a(l));return t([-f,f,f,-f][h],a(l),[-f,-f,f,f][h])};for(let l=0;l<7;l++)for(let h=0;h<4;h++){let f=o(l,h),u=o(l+1,h),m=o(l,(h+1)%4),p=o(l+1,(h+1)%4);Fe(i,f,u,.11,br(i,n)),i.line(f,u,n,0,1.2).line(u,p,n).line(f,p,n,0,.7).line(m,u,n,0,.7)}for(let l=0;l<4;l++)i.line(o(7,l),t(0,e,0),n);let c=[];for(let[l,h]of[[.7,4.2],[.82,3.4]])for(let f of[1,-1]){let u=t(f*h,e*l,0);i.line(t(f*.4,e*l+.7,0),u,n).line(t(f*.6,e*l-.1,0),u,n),c.push(t(f*h,e*l-.6,0)),i.line(u,c[c.length-1],n)}return c}function su(i,t,e,n,s,r,a,o){let c=t;for(let l=1;l<=s;l++){let h=l/s,f=[t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h-n*4*h*(1-h),t[2]+(e[2]-t[2])*h];i.line(c,f,r,a,o),c=f}}function rd(i,t,e,n,s){let r=[[-3,.5,.9],[-1.5,1,.75],[.5,1.05,.75],[2,.7,.95],[3.2,.05,1.25]],a=h=>r.map(([f,u,m])=>t(h*u*e,m*e,f*e)),o=a(1),c=a(-1),l=r.map(([h,f])=>t(0,(.05+(h>2.5?.5:0))*e,h*e*.92));i.fc=(n.S||{}).hull||n.ink;for(let h=0;h<4;h++)i.quad(o[h],o[h+1],l[h+1],l[h],s).quad(c[h],c[h+1],l[h+1],l[h],s).quad(o[h],o[h+1],c[h+1],c[h],s);i.fc=null;for(let h of[o,c,l])i.poly(h,n.ink,!1,s,1.1);for(let h=0;h<4;h++)i.line(o[h],l[h],n.ink,s).line(c[h],l[h],n.ink,s);i.line(o[0],c[0],n.ink,s),Pe(i,t,0,.75*e,-.8*e,1.2*e,1.2*e,1.5*e,n.ink,s),i.line(t(0,.9*e,.9*e),t(0,4.6*e,.9*e),n.ink,s).line(t(0,4.6*e,.9*e),l[4],n.dim,s).line(t(0,4.6*e,.9*e),t(0,.9*e,-3*e),n.dim,s)}function ad(i,t,e,n,s){for(let r=0;r<=e;r++)for(let a=0;a<=e;a++)i.line(t((r-e/2)*n,0,(a-e/2)*n),t((r-e/2)*n,e*n,(a-e/2)*n),s,0,1.2),a&&(i.line(t(-e/2*n,a*n,(r-e/2)*n),t(e/2*n,a*n,(r-e/2)*n),s,0,1.2),i.line(t((r-e/2)*n,a*n,-e/2*n),t((r-e/2)*n,a*n,e/2*n),s,0,1.2))}function od(i,t,e,n){for(let s of[-2.2,2.2])for(let r of[-1,1])i.line(t(s,0,r),t(s,2.6,0),e,0,1.3);i.line(t(-2.2,2.6,0),t(2.2,2.6,0),e,0,1.5);for(let s of[-1,1]){for(let r of[-.22,.22])i.line(t(s+r,2.6,0),t(s+r,.5,0),n);Pe(i,t,s,.46,0,.5,.05,.2,e)}}function ld(i,t,e){for(let n of[-.35,.35])i.line(t(n,0,-1.4),t(n,2.1,-.6),e).line(t(n,2.1,-.6),t(n,2.1,0),e).line(t(n,2.1,0),t(n,.3,3),e,0,1.3).line(t(n,.3,3),t(n,.25,3.6),e,0,1.3).line(t(n,0,0),t(n,2.1,0),e).line(t(n,2.8,-.6),t(n,2.8,0),e).line(t(n,2.1,-.6),t(n,2.8,-.6),e).line(t(n,2.8,0),t(n,2.1,0),e);for(let n=1;n<7;n++)i.line(t(-.35,n*.3,-1.4+n*.114),t(.35,n*.3,-1.4+n*.114),e);i.fc=br(i,e),i.quad(t(-.35,2.1,0),t(.35,2.1,0),t(.35,.3,3),t(-.35,.3,3)),i.fc=null}function cd(i,t,e,n,s){let c=(l,h)=>[[-8.4,l,h],[8.4,l,h]];for(let l of[-1.35,1.35]){for(let h of[.6,1.5,2.5,3.1])i(t(...c(h,l)[0]),t(...c(h,l)[1]),e,h===3.1||h===.6?1.5:.9,0);for(let h=0;h<=8;h++){let f=-8.4+h*8.4/4;i(t(f,h%8?1.5:.6,l),t(f,h%8?2.5:3.1,l),h%8?n:e,1.2,h%8?s:0)}for(let h of[-4.2,4.2])i(t(h-.6,.6,l),t(h-.6,2.6,l),e,1,0),i(t(h+.6,.6,l),t(h+.6,2.6,l),e,1,0);for(let h of[-6,6])for(let f=0;f<10;f++)i(t(h+Math.cos(f/10*Ln)*.42,.42+Math.sin(f/10*Ln)*.42,l),t(h+Math.cos((f+1)/10*Ln)*.42,.42+Math.sin((f+1)/10*Ln)*.42,l),e,.9,0)}for(let l of[-8.4,8.4])for(let h of[.6,1.4,2.6,3.1])i(t(l,h,-1.35),t(l,h,1.35),e,1.2,0)}function hd(i,t,e,n){let s=e.S||{},r=1.35,a=8.4,o=s.train||e.ink,c=(l,h,f,u,m,p,y)=>Ce(i,[t(h,u,l),t(f,u,l),t(f,m,l),t(h,m,l)],p,n,y);fn(i,o,()=>{for(let[l,h,f,u]of[[[-a,.6,r],[a,.6,r],[a,3.1,r],[-a,3.1,r]],[[-a,.6,-r],[a,.6,-r],[a,3.1,-r],[-a,3.1,-r]],[[-a,.6,-r],[-a,.6,r],[-a,3.1,r],[-a,3.1,-r]],[[a,.6,-r],[a,.6,r],[a,3.1,r],[a,3.1,-r]],[[-a,.6,-r],[a,.6,-r],[a,.6,r],[-a,.6,r]]])i.quad(t(...l),t(...h),t(...f),t(...u))}),fn(i,s.trainTop||e.dim,()=>i.quad(t(-a,3.12,-r),t(a,3.12,-r),t(a,3.12,r),t(-a,3.12,r)));for(let l of[1,-1]){let h=l*(r+.03);c(h,-a,a,.95,1.2,e.warm);for(let f=0;f<8;f++){let u=-a+f*a/4;c(h,u+.25,u+a/4-.25,1.5,2.5,s.light||e.lamp,1)}for(let f of[-4.2,4.2])c(h+l*.01,f-.6,f+.6,.65,2.6,s.door||e.dim);for(let f of[-6,6])Bi(i,(u,m)=>t(f+u,.42+m,h),.42,10,s.tire||e.bg);Ce(i,[t(l*(a+.03),1.5,-1.1),t(l*(a+.03),1.5,1.1),t(l*(a+.03),2.6,1.1),t(l*(a+.03),2.6,-1.1)],s.glass||e.dim);for(let f of[-.85,.85])Bi(i,(u,m)=>t(l*(a+.04),1.05+m,f+u),.16,8,s.light||e.lamp,n,1)}}function fd(i){let t=new Ne;for(let[n,s,r]of[["position",i.p,3],["col",i.c,4],["k",i.k,3],["sun",i.l,4]])t.setAttribute(n,new ve(s,r));let e=new de(t,new _e({uniforms:pe,side:he,depthWrite:!1,depthTest:!1,blending:xr,blendSrc:la,blendDst:ca,blendSrcAlpha:As,blendDstAlpha:As,vertexShader:"attribute vec4 col,sun;attribute vec3 k;uniform float uT;varying vec4 vC,vS;varying vec2 vK;void main(){vC=col;vK=k.xy;vS=sun;float a=uT*.0011*k.z,c=cos(a),s=sin(a);vec3 q=vec3(position.x*c-position.z*s,position.y,position.x*s+position.z*c);gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*q*10.,1.);}",fragmentShader:`uniform vec3 uBg,uTop,uSunC;varying vec4 vC,vS;varying vec2 vK;
void main(){if(vK.x<.5){gl_FragColor=vC;return;}
float b=dot(uBg,vec3(.3,.59,.11)),l=vC.x,a=vC.w;if(vK.x>1.5){float r=length(vC.xy);if(r>1.)discard;vec3 n=vec3(vC.xy,sqrt(1.-r*r));float d=dot(n,normalize(vS.xyz)),y=clamp(vC.z/vS.w,0.,1.);l=clamp(.3+.62*smoothstep(-.35,.75,d)+.3*y-.12,0.,1.);l=mix(l,floor(l*4.+.5)/4.,.45);a=smoothstep(1.,.86,r)*smoothstep(-.02,.1,vC.z);}
vec3 s=uSunC/max(max(uSunC.r,uSunC.g),uSunC.b),hi=mix(vec3(1.),s,.22)*clamp(b*.95+.2,0.,1.)*mix(mix(uBg/max(b,.01),vec3(1.),.45),vec3(1.),smoothstep(.3,.8,b)),lo=mix(uTop,uBg,.62)*mix(vec3(1.),vec3(.92,.95,1.),smoothstep(.3,.9,b));
gl_FragColor=vec4(mix(mix(lo,hi,l),uBg,vK.y),a);}`}));return e.frustumCulled=!1,e.renderOrder=-9,e.layers.set(1),e}var ru=Math.PI*2,Rs=null,dd=null;function Jy(){if(Rs)return Rs;let i=128,t=document.createElement("canvas");t.width=i*4,t.height=i;let e=t.getContext("2d"),n=0,s=()=>{let r=Math.sin(++n*127.1+11.7)*43758.5453;return r-Math.floor(r)};e.save(),e.beginPath(),e.rect(0,0,i,i),e.clip();for(let r=0;r<74;r++){let a=r/74,o=s()*ru,c=Math.sqrt(s())*(1.08-.45*a)*50,l=i/2+Math.cos(o)*c,h=i/2+Math.sin(o)*c*.92,f=9+s()*5,u=Math.round(132+110*a-(h-i/2)*.3+s()*13);e.save(),e.translate(l,h),e.rotate(s()*ru);for(let[m,p]of[[0,-1],[24,1]])e.fillStyle=`rgb(${u-m},${u-m},${u-m})`,e.beginPath(),e.moveTo(-f,0),e.quadraticCurveTo(0,-f*.8,f,0),p<0?e.quadraticCurveTo(0,f*.8,-f,0):(e.moveTo(-f,0),e.quadraticCurveTo(0,f*.8,f,0)),e.fill();e.restore()}e.restore(),e.save(),e.beginPath(),e.rect(i,0,i,i),e.clip(),e.lineCap="round";for(let r=0;r<26;r++){let a=r/26,o=s()*ru,c=Math.sqrt(s())*30*(1.1-a*.5),l=i*1.5+Math.cos(o)*c,h=i/2+10+Math.sin(o)*c*.8;for(let f=0;f<15;f++){let u=-Math.PI/2+(f/14-.5)*3.7,m=17+s()*9,p=Math.round(125+95*a+s()*35);e.strokeStyle=`rgb(${p},${p},${p})`,e.lineWidth=2.1,e.beginPath(),e.moveTo(l,h),e.lineTo(l+Math.cos(u)*m,h+Math.sin(u)*m),e.stroke()}}e.restore(),e.save(),e.beginPath(),e.rect(i*2,0,i,i),e.clip();for(let r=0;r<34;r++){let a=r/34,o=i*2.5+(s()-.5)*62,c=(o-i*2.5)/62*1.1+(s()-.5)*.7,l=(.62+s()*.36)*i*(1-a*.28),h=2.6+s()*1.6,f=o+Math.sin(c)*l*.62,u=i-Math.cos(c*.8)*l,m=o+Math.sin(c)*l*.16,p=i-l*.6,y=e.createLinearGradient(0,i,0,i*.1),x=120+70*a+s()*40;y.addColorStop(0,`rgb(${x*.62|0},${x*.62|0},${x*.62|0})`),y.addColorStop(1,`rgb(${Math.min(255,x*1.15)|0},${Math.min(255,x*1.15)|0},${Math.min(255,x*1.15)|0})`),e.fillStyle=y,e.beginPath(),e.moveTo(o-h,i),e.quadraticCurveTo(m-h,p,f,u),e.quadraticCurveTo(m+h,p,o+h,i),e.fill()}return e.restore(),Rs=new Zr(t),Rs.colorSpace=Pn,Rs.premultiplyAlpha=!1,Rs.anisotropy=4,Rs}var Ky=()=>dd||(dd=new _e({uniforms:Object.assign({uLeaf:{value:Jy()}},pe),side:he,vertexShader:"attribute vec4 iP,iN,iC;uniform float uT;varying vec3 vP,vN,vF;varying vec2 vU,vQ;varying vec3 vD;void main(){vQ=position.xy;vec3 h=fract(sin(iP.xyz*vec3(12.9,78.2,37.7)+iN.w*vec3(9.1,3.3,5.7))*437.5);vD=vec3(h.xy-.5,step(.62,h.z));vec3 n=normalize(iN.xyz+vec3(0.,.001,0.)),t=normalize(cross(n,vec3(cos(iN.w),.31,sin(iN.w)))),b=cross(n,t);bool up=iC.w>1.5;if(up){t=normalize(vec3(-n.z,0.,n.x));b=vec3(0.,1.,0.);}vec2 q=position.xy;vec3 p=iP.xyz+(t*q.x+b*q.y)*iP.w+n*(1.-dot(q,q))*iP.w*.16;p.xz+=sin(uT*1.3+iP.x*.7+iP.z*.5)*.018+sin(uT*3.1+iP.y*2.+iP.x)*.007;if(up)p.xz+=(q.y+1.)*iP.w*.14*vec2(sin(uT*1.6+iP.x*.35+iP.z*.2),cos(uT*1.2+iP.z*.3));vP=p;vN=up?normalize(vec3(n.x*.25,1.,n.z*.25)):n;vF=iC.rgb;vU=vec2((q.x*.5+.5+floor(iC.w+.5))*.25,q.y*.5+.5);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`${Mi}
uniform sampler2D uLeaf;varying vec3 vP,vN,vF,vD;varying vec2 vU,vQ;void main(){vec4 q=texture2D(uLeaf,vU);if(q.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP);vec3 c=shade(vF*mix(.72,1.22,smoothstep(.45,.92,q.r)),n,vP);
c+=vF*uSunC*exp(-uFog*distance(cameraPosition,vP)*.8)*pow(max(dot(-v,uSun),0.),3.)*.3*q.r;c=mix(c,vec3(min(1.,.35+uSunC.r)),smoothstep(.05,.02,length(vQ-vD.xy))*vD.z);gl_FragColor=vec4(c,1.);}`}));function pd(i,t){let e=new Map,n=[];for(let r=0;r<i.p.length;r+=4){let a=Math.floor(i.p[r]/56)+","+Math.floor(i.p[r+2]/56),o=e.get(a);o||e.set(a,o=[]),o.push(r)}let s=new ve([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3);for(let r of e.values()){let a=new Zi,o=new Vn,c=new st;a.setAttribute("position",s),a.setIndex([0,1,2,0,2,3]);for(let[f,u]of[["iP",i.p],["iN",i.n],["iC",i.c]]){let m=new Float32Array(r.length*4);r.forEach((p,y)=>{for(let x=0;x<4;x++)m[y*4+x]=u[p+x]}),a.setAttribute(f,new ni(m,4))}for(let f of r)o.expandByPoint(c.set(i.p[f],i.p[f+1],i.p[f+2]));a.instanceCount=r.length;let l=o.getBoundingSphere(new mi);l.radius+=1,a.boundingSphere=l;let h=new de(a,Ky());h.matrixAutoUpdate=!1,n.push({G:h,s:l,far:t})}return n}var _i=Math.PI*2,Fi=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Zy(i,t=56){let e=new Map,n=(p,y,x)=>{let d=p===5||p===7?"all"+p:Math.floor(y/t)+","+Math.floor(x/t),_=e.get(d);return _||(_=new nn,_.box3=new Vn,_.all=d[0]==="a",_.sky=p===5,e.set(d,_)),_},s=new st,{p:r,pg:a,a:o,b:c,c:l,g:h}=i,f=Object.keys(i).filter(p=>!["p","a","b","c"].includes(p)&&(Array.isArray(i[p])||i[p]instanceof Float32Array)&&r.length&&i[p].length===r.length),u=a.length/3,m=new Array(u);for(let p=0;p<u;p++){let y=p*9,x=m[p]=n(a[p*3],(r[y]+r[y+3]+r[y+6])/3,(r[y+2]+r[y+5]+r[y+8])/3);x.n=(x.n||0)+1}for(let p of e.values()){p.p=new Float32Array(p.n*9),p.pg=new Float32Array(p.n*3);for(let y of f)p[y]=new Float32Array(p.n*9);p.n=0}for(let p=0;p<u;p++){let y=m[p],x=p*9,d=y.n++*9,_=y.p,{min:D,max:S}=y.box3;for(let P=0;P<9;P++)_[d+P]=r[x+P];for(let P of f){let A=i[P],v=y[P];for(let E=0;E<9;E++)v[d+E]=A[x+E]}y.pg[d/3]=y.pg[d/3+1]=y.pg[d/3+2]=a[p*3];for(let P=0;P<9;P+=3){let A=r[x+P],v=r[x+P+1],E=r[x+P+2];A<D.x&&(D.x=A),A>S.x&&(S.x=A),v<D.y&&(D.y=v),v>S.y&&(S.y=v),E<D.z&&(D.z=E),E>S.z&&(S.z=E)}}for(let p=0;p<o.length;p+=3){let y=p/3*2,x=n(h[y],(o[p]+c[p])/2,(o[p+2]+c[p+2])/2);x.a.push(o[p],o[p+1],o[p+2]),x.b.push(c[p],c[p+1],c[p+2]),x.c.push(l[p],l[p+1],l[p+2]),x.g.push(h[y],h[y+1]),x.box3.expandByPoint(s.set(o[p],o[p+1],o[p+2])).expandByPoint(s.set(c[p],c[p+1],c[p+2]))}return[...e.values()]}var $y=()=>new _e({uniforms:pe,side:he,polygonOffset:!0,polygonOffsetFactor:1.2,polygonOffsetUnits:2,vertexShader:"attribute float g;attribute vec3 fc;varying vec3 vP,vF;varying float vG;void main(){vF=fc;vG=g;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${Mi}
uniform vec3 uTop;uniform float uT,uDay;varying vec3 vP,vF;varying float vG;
float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec3 v=cameraPosition-vP;float r=length(v);v/=r;float w=ns(vP.xz*.22)*.62+ns(vP.xz*.9+7.)*.3+ns(vP.xz*3.1)*.08,pud=max(smoothstep(.585,.61,w),step(.5,vG)),damp=smoothstep(.3,.6,w);
vec3 n=normalize(vec3((ns(vP.xz*5.+uT*.5)-.5)*.02,1.,(ns(vP.xz*5.-uT*.4)-.5)*.02)),q=reflect(-v,n);float e=max(q.y,0.),f=.03+.97*pow(1.-max(v.y,0.),5.);
vec3 s=mix(uBg,uTop,smoothstep(0.,.62,e));float a=atan(q.x,q.z);float far=.035+.07*ns(vec2(a*9.+vP.x*.02,vP.z*.02));s=mix(s,s*.62,(1.-smoothstep(far*.7,far*1.3,e))*.7);
float k=mix(.16+.3*damp,1.,pud),wide=mix(2.2,.55,pud);vec3 L=vec3(0.);for(int i=0;i<6;i++){vec3 d=uLamp[i].xyz-vP;float l=length(d);d/=l;float t=length(q.xz)*length(d.xz)+1e-4,z=(q.x*d.z-q.z*d.x)/t,c=(q.x*d.x+q.z*d.z)/t;if(c>0.)L+=uLampC*uLamp[i].w*exp(-z*z*340./wide)*exp(-pow((q.y-d.y)/(.34*wide),2.))*1.5/(1.+l*.05);}
float g=max(dot(q,uSun),0.);L+=uSunC*(pow(g,900.)*pud*1.4+pow(g,24.)*.12*uDay);
vec3 b=shade(vF*mix(mix(.86,.7,damp),.5,pud),n,vP);float m=clamp(f*mix(.55,1.,pud)+pud*.27+.03*damp,0.,.93)*mix(.7,1.,pud);gl_FragColor=vec4(mix(b,fogged(s,vP),m)+L*k*exp(-uFog*r*.8),1.);}`}),au=class{constructor(t){let e=new nn,n=[0,-999,0];for(let r=0;r<t;r++)e.tri(n,n,n);this.root=e.mesh(),this.mesh=this.root.children[0];let s=this.geo=this.mesh.geometry;this.p=s.attributes.position,this.c=s.attributes.fc;for(let r of[this.p,this.c])r.setUsage(va);this.mesh.frustumCulled=!1,this.mesh.material.side=he,this.max=t,this.n=0,this.fc=null,this.glow=0}begin(){this.n=0}tri(t,e,n){if(this.n>=this.max||!this.fc)return this;let s=this.n++*9,r=this.p.array,a=this.c.array,o=this.fc,c=this.glow?2:0;for(let l=0;l<3;l++)r[s+l]=t[l],r[s+3+l]=e[l],r[s+6+l]=n[l],a[s+l]=a[s+3+l]=a[s+6+l]=o[l]+c;return this}quad(t,e,n,s){return this.tri(t,e,n).tri(t,n,s)}line(){return this}poly(){return this}end(){this.geo.setDrawRange(0,this.n*3);for(let t of[this.p,this.c])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*9),t.needsUpdate=!0}};function md(i,t={}){let e=i.pal,n=new Be,s=[],r=[],a=new wr(14e3),o=new au(9e3),c=[0,0,0,0,0,Ee?7:1,1,1],l=()=>{pe.uBg.value.setRGB(...e.bg,Yi),pe.uTop.value.setRGB(...e.top,Yi),pe.uFog.value=e.fog,pe.uDay.value=e.day};l(),n.add(K0()),i.air&&(n.add(fd(i.air)),i.once&&(i.air=null));let h=(N,g,b)=>{let R=Zy(N.sort(),e.cell&&g>200?e.cell:56);if(i.once)for(let C of["p","pc","pg","a","b","c","g"])N[C]=[];for(let C of R.splice(0)){let z=C.mesh(Object.assign({still:1},b)),F=C.box3.getBoundingSphere(new mi);F.radius+=3;for(let U of z.children)U.material.side=he,C.sky&&(U.material.uniforms.uFog={value:4e-4}),!C.all&&(U.geometry.boundingSphere=F,U.frustumCulled=!0);n.add(z),C.all?i.water==null&&r.push(z):s.push({G:z,s:F,far:g})}},f=e.reach||3.6/e.fog;if(h(i.frame,f),i.wet){let N=$y(),g=n.children.length;h(i.wet,f);for(let b of n.children.slice(g))for(let R of b.children)R.isMesh&&R.geometry.attributes.fc&&(R.material.dispose(),R.material=N)}if(i.mid&&h(i.mid,e.mid||180),i.fine&&h(i.fine,e.fine||90),i.weed&&h(i.weed,f,{sway:i.weedBase}),i.leaf){for(let N of pd(i.leaf,85))n.add(N.G),s.push(N);i.once&&(i.leaf=null)}let u=(i.mills||[]).map(N=>{let g=N.frame.sort().mesh();return g.lines.material.side=he,g.position.set(N.x,N.y,N.z),g.rotation.order="YXZ",g.rotation.y=N.yaw||0,n.add(g),{G:g,m:N}});a.mesh.material.side=he,n.add(a.mesh,o.root);let m=N=>{o.glow=1,N(),o.glow=0},p={tri:(...N)=>(m(()=>o.tri(...N)),p),quad:(...N)=>(m(()=>o.quad(...N)),p),get fc(){return o.fc},set fc(N){o.fc=N},line(){return p},poly(){return p}},y=(N,g,b,R)=>a.line(N,g,b,R),x=(N,g,b,R,C)=>{let z=N(g,0);for(let F=1;F<=b;F++){let U=F/b*_i,B=N(Math.cos(U)*g,Math.sin(U)*g);y(z,B,R,C),z=B}},d=(N,g,b)=>(R,C,z)=>[N+R,g+(z||0),b+C],_=(N,g,b,R)=>{let C=Math.cos(R),z=Math.sin(R);return(F,U,B)=>[N+F*C+(B||0)*z,g+U,b-F*z+(B||0)*C]};function D(N,g,b,R){let C=N.wake==null?1:N.wake,z=Fi(e.bg,N.col||e.lamp,.25+.75*C),F=N.y+(N.float?0:1.2)+2.6*b,U=.42+.06*Math.sin(R*2+g),B=w=>(L,T)=>[N.x+L*Math.cos(w),F+T,N.z+L*Math.sin(w)],M=.9+4*C+b*34;fn(p,z,()=>{let w=U*.86,L=T=>[N.x+Math.cos(R*.5+T*_i/6)*w,F,N.z+Math.sin(R*.5+T*_i/6)*w];for(let T=0;T<6;T++)p.tri(L(T),L(T+1),[N.x,F+U*1.25,N.z]).tri(L(T),L(T+1),[N.x,F-U*1.25,N.z])});{let w=1.3+.5*(R*.5%1);Ni(p,d(N.x,N.y+(N.float?-1:.1),N.z),w-.07,w+.07,0,24,z)}if(Fe(p,[N.x,F+U*1.25,N.z],[N.x,F+M,N.z],.05+.13*b,Fi(e.bg,z,.35+.65*b),0,6),!!Ee){for(let w=0;w<3;w++)x(B(R*.5+w*_i/6),U,14,z,1.8);x(d(N.x,N.y+(N.float?-1:.1),N.z),1.3+.5*(R*.5%1),20,z,1);for(let[w,L]of[[.16,0],[-.16,0],[0,.16],[0,-.16]])y([N.x+w,F+.6,N.z+L],[N.x+w,F+M,N.z+L],Fi(e.bg,z,.35+.65*b),1+b)}}function S(N,g,b){let R=Fi(e.S&&e.S.gate||e.ink,e.lamp,g),C=N.up?d(N.x,N.y,N.z):_(N.x,N.y+N.r*.96,N.z,N.yaw),z=g>.5?p:o;Ni(z,C,N.r*.93,N.r*1.03,.5,40,R);for(let F=0;F<12;F++){let U=F/12*_i+b*(.1+g*.5),B=(M,w)=>C(Math.cos(U+w)*M,Math.sin(U+w)*M);Ce(z,[B(N.r*1.06,-.05),B(N.r*1.16,0),B(N.r*1.06,.05)],R)}if(g>.05)for(let F=0;F<5;F++){let U=N.r*.92*((F/5+b*.12)%1);Ni(p,C,Math.max(0,U-.05),U,0,30,Fi(e.bg,R,g))}if(Ee){for(let F=0;F<3;F++)x(C,N.r*(1-F*.07),40,R,1.6-F*.3);for(let F=0;F<12;F++){let U=F/12*_i+b*(.1+g*.5),B=Math.cos(U),M=Math.sin(U);y(C(B*N.r,M*N.r),C(B*N.r*1.12,M*N.r*1.12),R,1.6)}if(g>.05)for(let F=0;F<5;F++)x(C,N.r*((F/5+b*.12)%1),30,Fi(e.bg,R,g),.9)}}let P=t.props===!1?[]:i.props.map(N=>{let g=new nn,b=N.col||e.lamp;if(N.r){let C=(z,F)=>{let U=Math.PI*z/6,B=_i*F/10;return[Math.sin(U)*Math.cos(B)*N.r,Math.cos(U)*N.r,Math.sin(U)*Math.sin(B)*N.r]};g.fc=b;for(let z=0;z<6;z++)for(let F=0;F<10;F++)g.quad(C(z,F),C(z,F+1),C(z+1,F+1),C(z+1,F));for(let z of[(F,U)=>[F,U,0],(F,U)=>[0,F,U],(F,U)=>[F,0,U]])g.ring(z,N.r*1.005,16,b,0,1.2)}else if(N.cone)g.tube(0,-N.hy,0,N.hx*1.2,.03,N.hy*2,8,b,{w:1.1}).ring((C,z)=>[C,-N.hy*.1,z],N.hx*.7,8,b,0,1.4);else if(g.fc=b,g.box(0,-N.hy,0,N.hx*2,N.hy*2,N.hz*2,0,b,{w:1.2}),N.hx>.3)for(let C of[N.hz,-N.hz])g.line([-N.hx,-N.hy,C],[N.hx,N.hy,C],b);let R=g.sort().mesh();return R.lines.material.side=he,R.matrixAutoUpdate=!1,n.add(R),R}),A=new mn,v=new st,E=new st(1,1,1);function O(N,g){if(N.r)g.matrix.compose(v.set(...N.c),A.set(...N.rot),E);else{let[b,R,C,z]=i.P.basis(N);g.matrix.set(b[0],R[0],C[0],z[0],b[1],R[1],C[1],z[1],b[2],R[2],C[2],z[2],0,0,0,1)}g.matrixWorldNeedsUpdate=!0}let k=(N,g,b)=>Math.abs(N-X.x)+Math.abs(g-X.z)<b,X=new st;function Y(N,g){let b=g*(N.v||.06),R=(N.x||0)+Math.cos(b)*N.r,C=(N.z||0)+Math.sin(b)*N.r,z=N.y+Math.sin(g*.2)*3,F=N.k||1,U=Math.cos(-b),B=Math.sin(-b),M=(et,rt,ct)=>[R+et*U+ct*B,z+rt,C-et*B+ct*U],w=16,L=et=>F*2.7*Math.pow(Math.sin(Math.PI*Math.min(1,.06+et*.94)),.75)*(1-et*.45),T=et=>F*Math.sin(g*.9-et*3)*1.2*et*et,I=19*F,H=e.S&&e.S.whale||e.whale,q=e.S&&e.S.belly||e.whale,K=null;for(let et=0;et<=w;et++){let rt=et/w,ct=I*(.45-rt),at=Math.max(.12,L(rt)),xt=[];for(let ft=0;ft<12;ft++){let yt=ft/12*_i;xt.push(M(Math.cos(yt)*at,Math.sin(yt)*at*.86+T(rt),ct))}if(K)for(let ft=0;ft<12;ft++){o.fc=ft>6&&ft<11?q:H;let yt=(ft+1)%12;o.quad(K[ft],K[yt],xt[yt],xt[ft])}if(Ee)for(let ft=0;ft<12;ft++)y(xt[ft],xt[(ft+1)%12],e.whale,.8),K&&ft%2===0&&y(K[ft],xt[ft],e.whale,1);K=xt}let V=T(1),$=V+Math.sin(g*.9-3.4)*1.3*F,j=-I*.55;o.fc=H;for(let et of[1,-1]){let rt=Math.sin(g*.7)*.8;if(o.quad(M(0,V,j),M(et*3.4*F,$,j-2.6*F),M(et*2.6*F,$,j-1.6*F),M(0,$*.6+V*.4,j-1.2*F)).quad(M(et*2.2*F,-1*F,I*.2),M(et*5.6*F,(-2+rt)*F,I*.05),M(et*4.6*F,(-2+rt)*F,-I*.03),M(et*2.2*F,-1*F,I*.1)),!Ee)continue;a.poly([M(0,V,j),M(et*3.4*F,$,j-2.6*F),M(et*2.6*F,$,j-1.6*F),M(0,$*.6+V*.4,j-1.2*F)],e.whale,0,1.2);let ct=Math.sin(g*.7)*.8;a.poly([M(et*2.2*F,-1*F,I*.2),M(et*5.6*F,(-2+ct)*F,I*.05),M(et*4.6*F,(-2+ct)*F,-I*.03),M(et*2.2*F,-1*F,I*.1)],e.whale,0,1.2)}}function Q(N,g){let b=.5+.5*Math.sin(g*1.3+N.p),R=N.y+Math.sin(g*.4+N.p)*1.2,C=N.r*(.86+.2*b),z=N.r*(.95-.25*b),F=e.jelly,U=[[1,0],[.82,.5],[.45,.85],[0,1]],B=(M,w)=>{let L=w/14*_i;return[N.x+Math.cos(L)*C*U[M][0],R+z*U[M][1],N.z+Math.sin(L)*C*U[M][0]]};if(fn(p,F,()=>{for(let M=0;M<3;M++){o.fc=Fi(e.bg,F,.5+M*.18);for(let w=0;w<14;w++)p.quad(B(M,w),B(M,w+1),B(M+1,w+1),B(M+1,w))}}),Ee)for(let[M,w]of[[1,0],[.82,.5],[.45,.85]])x(d(N.x,R+z*w,N.z),C*M,14,F,1);for(let M=0;M<7;M++){let w=M/7*_i,L=Math.cos(w),T=Math.sin(w);Ee&&a.poly([[N.x,R+z,N.z],[N.x+L*C*.45,R+z*.85,N.z+T*C*.45],[N.x+L*C*.82,R+z*.5,N.z+T*C*.82],[N.x+L*C,R,N.z+T*C]],F,0,.8);let I=[];for(let H=0;H<=5;H++)I.push([N.x+L*C*(1-H*.1)+Math.sin(g*1.1+H+M)*.12*H,R-H*N.r*.5,N.z+T*C*(1-H*.1)+Math.cos(g*.9+H+M)*.12*H]);a.poly(I,Fi(e.bg,F,.7),0,Ee?.6:1.6)}}function Z(N,g){for(let b=0;b<N.n;b++){let R=N.a+g*N.v+b*.09+Math.sin(b*7)*.05,C=N.r+Math.sin(b*3.7)*1.8,z=(N.x||0)+Math.cos(R)*C,F=(N.z||0)+Math.sin(R)*C,U=N.y+Math.sin(b*5.1)*1.4+Math.sin(g+b)*.2,B=-Math.sin(R),M=Math.cos(R),w=.38,L=Math.sin(g*9+b)*.12,T=(I,H,q)=>[z+B*I+Math.cos(R)*q,U+H,F+M*I+Math.sin(R)*q];if(!Ee){let I=T(w,0,0),H=T(0,.17,0),q=T(0,-.17,0),K=T(-w*.7,0,L);o.fc=b%5?e.fish:e.warm;for(let V of[.07,-.07]){let $=T(.05,0,V);o.tri(I,H,$).tri(H,K,$).tri(K,q,$).tri(q,I,$)}o.tri(K,T(-w*1.2,.15,L*2),T(-w*1.2,-.15,L*2));continue}a.poly([T(w,0,0),T(0,.16,0),T(-w*.7,0,L),T(-w*1.2,.15,L*2),T(-w*1.2,-.15,L*2),T(-w*.7,0,L),T(0,-.16,0),T(w,0,0)],e.fish,0,1)}}return{root:n,live:a,parts:s,lit:c,tick(N,g,b,R,C,z=N){l(),pe.uT.value=N,X.copy(b.position);let F=Math.min(1,g*1.6);for(let B=0;B<3;B++)c[B+1]+=((R.includes(B)?1:0)-c[B+1])*F;let U=R.length>0;c[4]+=((U||!i.lights.length?1:0)-c[4])*F,pe.uLit.value=c;for(let B of s)B.G.visible=C?B.far>95:X.distanceTo(B.s.center)-B.s.radius<B.far;for(let B of r)B.visible=!C;for(let{G:B,m:M}of u)B.rotation.z=N*(M.v||.5);i.tick&&i.tick(N,g),a.begin(),o.begin(),i.lights.forEach((B,M)=>D(B,M,c[M+1],N)),i.gate&&!i.gate.hide&&S(i.gate,c[4],N);for(let B of i.rings||[])if(k(B.x,B.z,160)){let M=_(B.x,B.y,B.z,B.yaw);for(let w=0;w<3;w++){let L=B.r*(1-.12*((N*.8+w/3)%1));Ni(p,M,L-.06,L,w?0:.16,28,e.lamp)}if(Ee)for(let w=0;w<3;w++)x(M,B.r*(1-.12*((N*.8+w/3)%1)),26,e.lamp,1.4)}if(P.forEach((B,M)=>{let w=i.props[M];B.visible=k(w.c[0],w.c[2],110),B.visible&&O(w,B)}),i.whale)for(let B of[].concat(i.whale))Y(B,N);for(let B of i.jelly||[])k(B.x,B.z,110)&&Q(B,N);for(let B of i.fish||[])Z(B,N);i.draw&&i.draw(a,z,e,{ring:x,flat:d,face:_,near:k,mix:Fi,fill:o,shine:p,dev:Ee}),a.end(),o.end()},dispose(){n.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&N.material.dispose()}),n.removeFromParent()}}}var gd={DELAY:3,REACH:2.6,SPEED:1.5,PUSH:3.4,LIFT:.9,MAX:420,REST:1.2,TOGETHER:.7,HEAVY:3.6};function xd(i){let t=new Be,e=new ia(.86,1,40),n=[],s=new st;t.visible=!!i.echo;let r=a=>n[a]||(n[a]=(()=>{let o=new de(e,new Qi({transparent:!0,depthWrite:!1,side:he}));return o.layers.set(1),o.renderOrder=3,t.add(o),o})());return{root:t,tick(a){if(!i.echo)return;let o=0,c=(l,h,f,u)=>{let m=r(o++),p=l.r||Math.max(l.hx,l.hy,l.hz);m.visible=!0,m.position.set(...l.c),m.quaternion.copy(a.quaternion),m.scale.setScalar(p*h),m.material.opacity=f,m.material.color.set(u)};for(let l of i.echo.list){let h=1-(l.t-i.t)/gd.DELAY;c(l.o,3-1.7*h,.25+.55*h,"#3f7bff")}for(let l of i.echo.fx){let h=(i.t-l.t)/.9;c(l.o,1.2+(l.both?6:l.no?.6:2.6)*h,.9*(1-h),l.both?"#ffffff":l.no?"#8a93a8":"#7fb0ff")}for(;o<n.length;o++)n[o].visible=!1},dispose(){e.dispose();for(let a of n)a.material.dispose();t.removeFromParent()}}}var Ta={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var Ea={scooter:.42};var Sr=Math.PI*2,Ra=sn("#23262d"),is=sn("#8b929c"),vd=sn("#d9dee4"),tM=sn("#ff4a3a"),eM=sn("#fff0c4"),yd={scooter:["#e9e2d0","#5f9fb0","#c8574a"].map(sn),ferry:["#b98f5e","#8d9a76","#a5838c"].map(sn)},Md=(i,t)=>i.map(e=>e*t);function Dn(i,t,e,n=10,s=.6,r){i.fc=e,i.glow=!!r;let a=t.map(o=>Array.from({length:n},(c,l)=>{let h=(l+.5)/n*Sr,f=Math.cos(h),u=Math.sin(h),m=Math.sign(f)*Math.abs(f)**s*o.a,p=Math.sign(u)*Math.abs(u)**s*o.b,y=o.u||[1,0,0],x=o.v||[0,1,0];return o.at.map((d,_)=>d+y[_]*m+x[_]*p)}));for(let o=0;o<a.length-1;o++)for(let c=0;c<n;c++)i.quad(a[o][c],a[o][(c+1)%n],a[o+1][(c+1)%n],a[o+1][c]);for(let[o,c]of[[a[0],t[0]],[a[a.length-1],t[t.length-1]]])for(let l=0;l<n;l++)i.tri(c.at,o[l],o[(l+1)%n]);return i.glow=!1,i}function Xn(i,t,e,n,s,r=6,a){let o=e.map((y,x)=>y-t[x]),c=Math.hypot(...o)||1,l=o.map(y=>y/c),h=Math.abs(l[1])>.9?[1,0,0]:[0,1,0],f=[h[1]*l[2]-h[2]*l[1],h[2]*l[0]-h[0]*l[2],h[0]*l[1]-h[1]*l[0]],u=Math.hypot(...f),m=f.map(y=>y/u),p=[l[1]*m[2]-l[2]*m[1],l[2]*m[0]-l[0]*m[2],l[0]*m[1]-l[1]*m[0]];return Dn(i,[{at:t,a:n,b:n,u:m,v:p},{at:e,a:n,b:n,u:m,v:p}],s,r,1,a)}function ou(i,t,e,n,s,r=18,a){i.fc=s,i.glow=!!a;let o=(l,h,f)=>{let u=l/r*Sr;return[f,Math.cos(u)*h,Math.sin(u)*h]},c=[[t,-e*.3],[t,e*.3],[t-n*.35,e*.5],[t-n,e*.42],[t-n,-e*.42],[t-n*.35,-e*.5]];for(let l=0;l<r;l++)for(let h=0;h<6;h++){let[f,u]=c[h],[m,p]=c[(h+1)%6];i.quad(o(l,f,u),o(l,m,p),o(l+1,m,p),o(l+1,f,u))}return i.glow=!1,i}var nM={scooter(i){let t=new nn,e=new nn,n=new nn,s=Ta.scooter.half[1],r=h=>h-s,a=Md(i,.62);Dn(t,[{at:[0,r(.265),-.2],a:.15,b:.045},{at:[0,r(.262),.05],a:.185,b:.04},{at:[0,r(.27),.3],a:.17,b:.04}],Ra,10,.5);let o=[0,.3,.95];Dn(t,[{at:[0,r(.24),.36],a:.15,b:.035,v:o},{at:[0,r(.45),.37],a:.2,b:.05,v:o},{at:[0,r(.7),.31],a:.19,b:.055,v:o},{at:[0,r(.86),.26],a:.1,b:.045,v:o}],i,12,.55),Dn(t,[{at:[0,r(.4),-.1],a:.09,b:.13},{at:[0,r(.45),-.22],a:.135,b:.19},{at:[0,r(.49),-.5],a:.155,b:.165},{at:[0,r(.55),-.78],a:.1,b:.085},{at:[0,r(.58),-.86],a:.05,b:.035}],i,12,.6),Dn(t,[{at:[0,r(.655),-.08],a:.08,b:.03},{at:[0,r(.665),-.2],a:.135,b:.045},{at:[0,r(.675),-.5],a:.135,b:.045},{at:[0,r(.69),-.7],a:.09,b:.03}],sn("#4a3a33"),12,.6);for(let h of[1,-1])Xn(t,[h*.075,r(.3),-.3],[h*.075,r(.22),-.6],.028,is);Dn(t,[{at:[0,r(.57),-.85],a:.07,b:.03},{at:[0,r(.57),-.885],a:.06,b:.022}],tM,8,.6,!0);for(let h of[1,-1])Xn(t,[h*.09,r(.72),-.6],[h*.09,r(.74),-.88],.012,is,5);Xn(t,[.09,r(.74),-.88],[-.09,r(.74),-.88],.012,is,5),Xn(t,[.09,r(.735),-.74],[-.09,r(.735),-.74],.012,is,5);let c=h=>h-Ea.scooter;Xn(e,[0,r(.86),c(.25)],[0,r(.99),c(.21)],.045,a,8);for(let h of[1,-1])Xn(e,[0,r(.985),c(.21)],[h*.18,r(.985),c(.19)],.017,is),Xn(e,[h*.18,r(.985),c(.19)],[h*.31,r(.965),c(.155)],.02,Ra),Xn(e,[h*.2,r(.99),c(.2)],[h*.25,r(1.13),c(.23)],.007,is,5),Dn(e,[{at:[h*.26,r(1.17),c(.24)],a:.055,b:.036},{at:[h*.26,r(1.17),c(.215)],a:.055,b:.036}],Ra,8,.8),Xn(e,[h*.075,r(.22),.64-Ea.scooter],[h*.07,r(.5),c(.48)],.022,is);Dn(e,[{at:[0,r(.93),c(.2)],a:.1,b:.06},{at:[0,r(.95),c(.3)],a:.1,b:.065},{at:[0,r(.94),c(.345)],a:.075,b:.05}],i,10,.75),Dn(e,[{at:[0,r(.94),c(.34)],a:.062,b:.042},{at:[0,r(.94),c(.362)],a:.05,b:.034}],eM,10,.9,!0),e.fc=i;let l=(h,f,u)=>[u,r(.22)+Math.cos(h)*f,c(.64)+Math.sin(h)*f];for(let h=0;h<7;h++){let f=-1.35+h*.3,u=f+.3;e.quad(l(f,.255,-.07),l(f,.255,.07),l(u,.255,.07),l(u,.255,-.07));for(let m of[1,-1])e.quad(l(f,.255,m*.07),l(f,.2,m*.075),l(u,.2,m*.075),l(u,.255,m*.07))}ou(n,.22,.1,.07,Ra),ou(n,.15,.06,.02,vd,14);for(let h=0;h<5;h++){let f=h/5*Sr;Xn(n,[0,0,0],[0,Math.cos(f)*.14,Math.sin(f)*.14],.016,vd,5)}return Xn(n,[-.075,0,0],[.075,0,0],.03,is,8),{body:t,front:e,hub:[0,0,Ea.scooter],turn:n,wheels:[[0,.22-s,.64-Ea.scooter,1],[0,.22-s,-.6,0]]}},ferry(i){let t=new nn,e=new nn,[n,s,r]=Ta.ferry.half,a=sn("#7fe6c8"),o=sn("#a9b0ad"),c=[0,0,1];Dn(t,[{at:[0,-s,0],a:n*.72,b:r*.78,v:c},{at:[0,-s*.2,0],a:n,b:r,v:c},{at:[0,s*.7,0],a:n,b:r,v:c}],o,20,.4);for(let l=0;l<9;l++){let h=(l-4)*.232,f=Md(i,l%3===0?.86:l%3===1?1:.94),u=r*(Math.abs(l-4)===4?.8:.93);t.fc=f,t.box(h,s*.7,0,.222,s*.3+.004,u*2,0)}for(let l of[1,-1]){for(let h of[1,-1]){let f=[l*(n-.1),s,h*(r-.32)];Dn(t,[{at:f,a:.07,b:.07,v:c},{at:[f[0],s+.34,f[2]],a:.05,b:.05,v:c}],o,6,1),Dn(t,[{at:[f[0],s+.36,f[2]],a:.015,b:.015,v:c},{at:[f[0],s+.45,f[2]],a:.055,b:.055,v:c},{at:[f[0],s+.58,f[2]],a:.008,b:.008,v:c}],a,6,1,!0)}Xn(t,[l*(n-.1),s+.27,r-.32],[l*(n-.1),s+.27,-r+.32],.018,sn("#8a6f52"))}ou(e,.62,.05,.09,a,24,!0);for(let l=0;l<6;l++){let h=l/6*Sr;Dn(e,[{at:[0,Math.cos(h)*.42,Math.sin(h)*.42],a:.02,b:.05},{at:[0,Math.cos(h)*.52,Math.sin(h)*.52],a:.02,b:.05}],a,6,1,!0)}return{body:t,turn:e,wheels:[[0,-s-.03,0,0]],flat:!0}}};function iM(i){let t=new nn,e=14,n=6,s=(r,a,o)=>{let c=r/e*Sr,l=a/n*1.95;return[Math.sin(c)*Math.sin(l)*.15*o,Math.cos(l)*.148*o,Math.cos(c)*Math.sin(l)*(Math.cos(c)<0?.178:.162)*o]};for(let r=0;r<e;r++)for(let a=0;a<n;a++){let o=(r+.5)/e*Sr,c=Math.cos(o)>.35;c&&a>=4||(t.fc=a===3&&c?Ra:i,t.quad(s(r,a,1),s(r+1,a,1),s(r+1,a+1,1),s(r,a+1,1)))}return t}function _d(i){let t=new Be,e=i.w.vehicles||[],n=new xe,s=new Map,r=new st,a=new st,o=new st,c=h=>{let f=h.mesh({cull:!0});return f.lines.visible=h.a.length>0,f.children[0].geometry.computeBoundingSphere(),f.children[0].geometry.boundingSphere.radius*=1.3,f},l=e.map(h=>{let f=yd[h.ride][h.paint%yd[h.ride].length],u=nM[h.ride](f),m=new Be,p=new Be,y=[];m.matrixAutoUpdate=!1,m.add(c(u.body)),u.front&&(p.add(c(u.front)),p.position.set(...u.hub),m.add(p));let x=c(u.turn);return u.wheels.forEach(([d,_,D,S],P)=>{let A=P?x.clone():x;A.position.set(d,_,D),A.rotation.order="YZX",u.flat&&(A.rotation.z=Math.PI/2),(S?p:m).add(A),y.push(A)}),t.add(m),{o:h,m:u,g:m,front:p,spins:y,col:f,turn:0}});return{root:t,items:l,tick(h,f,u,m){for(let S of l){let{o:P,g:A,m:v}=S,E=i.ride&&i.ride.o===P;if(A.visible=Math.abs(P.c[0]-m.position.x)+Math.abs(P.c[2]-m.position.z)<170,!A.visible)continue;let[O,k,X,Y]=i.w.P.basis(P);A.matrix.set(O[0],k[0],X[0],Y[0],O[1],k[1],X[1],Y[1],O[2],k[2],X[2],Y[2],0,0,0,1),A.matrixWorldNeedsUpdate=!0,S.front.rotation.y=P.steer,S.turn+=f*(v.flat?E?1.6:.25:0);for(let Q of S.spins)Q.rotation.x=v.flat?S.turn:P.spin}let p=i.ride&&i.ride.o.ride==="scooter"&&u;for(let S of s.values())S.visible=!1;if(!p)return;let y=i.ride.o.paint;if(!s.has(y)){let S=c(iM(l.find(P=>P.o===i.ride.o).col));S.matrixAutoUpdate=!1,s.set(y,S),t.add(S)}let x=s.get(y);a.copy(u.bone("head")),o.copy(u.bone("neck")),r.copy(a).sub(o).normalize();let d=i.b.yaw,_=new st(Math.sin(d),0,Math.cos(d));_.addScaledVector(r,-_.dot(r)).normalize();let D=new st().crossVectors(r,_);x.matrix.makeBasis(D,r,_).setPosition(a.x+r.x*.1-_.x*.004,a.y+r.y*.1,a.z+r.z*.1-_.z*.004),x.matrixWorldNeedsUpdate=!0,x.visible=i.ride.t>.25},dispose(){t.traverse(h=>{h.geometry&&h.geometry.dispose(),h.material&&h.material.dispose()}),t.removeFromParent()}}}function wd(i){let t=new Hl({canvas:i,antialias:!0,powerPreference:"high-performance"}),e=new qr,n=new ln(55,1,.08,900);t.autoClear=!0,n.layers.enable(1);let s=42,r=2048,a=new hn(r,r,{depthTexture:new ii(r,r,Cn)}),o=new dr(-s,s,s,-s,1,260),c=new st,l=new st,h=new st,f=new st(0,1,0),u=pe.uLamp.value,m={day:{sun:[.5,.72,.42],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]},night:{sun:[-.5,.72,.42],c:[.3,.32,.4],sky:[.36,.38,.48],gnd:[.2,.21,.3]},sea:{sun:[.15,.95,.2],c:[.34,.5,.5],sky:[.5,.62,.68],gnd:[.2,.28,.4]}},p=F=>Object.assign({},m[F.mode==="swim"?"sea":F.pal.day?"day":"night"],F.pal.light);function y(F){pe.uSun.value.set(...F.sun).normalize(),pe.uSunC.value.set(...F.c),pe.uSkyC.value.set(...F.sky),pe.uGndC.value.set(...F.gnd)}function x(F){let U=pe.uSun.value,B=s*2/r;l.crossVectors(f,U).normalize(),h.crossVectors(U,l),c.set(F.x,F.y,F.z);let M=Math.round(c.dot(l)/B)*B,w=Math.round(c.dot(h)/B)*B,L=c.dot(U);c.set(0,0,0).addScaledVector(l,M).addScaledVector(h,w).addScaledVector(U,L),o.position.copy(c).addScaledVector(U,130),o.up.set(0,1,0),o.lookAt(c),o.updateMatrixWorld(),o.matrixWorldInverse.copy(o.matrixWorld).invert(),pe.uShOn.value=0,pe.uSh.value=Q0,t.setRenderTarget(a),t.clear(),t.render(e,o),t.setRenderTarget(null),pe.uShM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),pe.uSh.value=a.depthTexture,pe.uShOn.value=1}function d(F,U){let B=(F.lamps||[]).map(M=>[Math.hypot(M[0]-U.x,M[2]-U.z),M]).sort((M,w)=>M[0]-w[0]);for(let M=0;M<6;M++){let w=B[M];w?u[M].set(...w[1],1.1*Math.min(1,Math.max(0,(70-w[0])/15))):u[M].set(0,-999,0,0)}}let _=null,D=null,S=null,P=null,A=null,v=null,E=[],O=null,k=null,X=1.5;function Y(F){_=F.w,P&&P.dispose(),P=md(F.w),e.add(P.root),D&&D.dispose(),D=_d(F),e.add(D.root),S&&S.dispose(),S=xd(F),e.add(S.root),A=F.w.pal,y(p(F.w)),O&&R(null);for(let U of[v,...E])U&&Q(U,A)}let Q=(F,U)=>{F.look.uInk.value.setRGB(...U.hero),F.look.uBg.value.setRGB(...U.bg),F.look.uFace?F.look.uFace.value=.32:F.look.uTint.value=U.day?.25:1,F.bikeMat.color.setRGB(...U.lamp,He)};function Z(F,U){for(let B of[v,...E])B&&e.remove(B.root);v=F,E=U||[];for(let B of[F,...E])e.add(B.root),A&&Q(B,A)}let N=new de(new ea(.62,48).rotateX(-Math.PI/2),new Qi({color:"#c9d6da"})),g={hero:[.14,.2,.29],bg:[.93,.96,.97],lamp:[.95,.42,.07],day:1};N.position.y=-.004;function b(F){k&&e.remove(k.root,N),k=F;let U=!!F;for(let B of[P,D,S])B&&(B.root.visible=!U);for(let B of[v,...E,O])B&&B!==F&&(B.root.visible=!U);if(e.background=U?new ne("#e6eef0"):null,U){F.root.visible=!0,e.add(F.root,N),Q(F,g),y(m.day);for(let B of u)B.set(0,-999,0,0)}else{v&&Z(v,E);for(let B of[v,...E])B&&(B.root.visible=!0);P&&y(p(_))}}function R(F){O&&e.remove(O.root),O=F,F&&(e.add(F.root),Q(F,A))}function C(F,U,B,M){if(k){Ee||x({x:0,y:0,z:0}),t.render(e,n);return}P.tick(B,M,n,U.lit,!1,F.space.time),D.tick(B,M,v,n),S.tick(n),Ee||(d(F.w,F.b),x(F.b)),t.render(e,n)}return{gl:t,cam:n,world:Y,base:p,light:y,meet:R,setHero:Z,pick:b,draw:C,size:(F,U,B)=>{X=Math.min(B,window.devicePixelRatio||1),t.setPixelRatio(X),t.setSize(F,U,!1),n.aspect=F/U,pe.uRes.value.set(F/2,U/2),pe.uPx.value=.62}}}var lu=(i,t,e)=>Math.max(t,Math.min(e,i)),cu=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ca=(i,t)=>1-Math.exp(-i/t),hu=(i,t,e)=>i+(t-i)*e,sM={run:[4,4.8,1.25],bike:[5.2,6.2,1.2],swim:[4.6,5.4,.1]},Xl=.17;function bd(){let i={mid:null,yaw:0,pitch:Xl,free:0,k:1,y:0,far:4};return i.reset=t=>{i.yaw=t.yaw,i.pitch=Xl,i.free=0,i.k=1,i.y=t.y},i.look=(t,e)=>{i.yaw=cu(i.yaw+t),i.pitch=lu(i.pitch+e,-1,1.15),i.free=2.2},i.steer=(t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);if(e!=="swim")return{x:n*t.y-s*t.x,y:0,z:s*t.y+n*t.x,hold:t.hold};let r=i.pitch-Xl,a=Math.cos(r),o=[n*a*t.y-s*t.x,-Math.sin(r)*t.y+t.qe,s*a*t.y+n*t.x],c=Math.hypot(...o);return c>1&&(o=o.map(l=>l/c)),{x:o[0],y:o[1],z:o[2],hold:t.hold}},i.step=(t,e,n)=>{i.free-=n,Math.hypot(e.x,e.y)>.1&&i.free<=0&&(i.yaw=cu(i.yaw+lu(cu(t.yaw-i.yaw),-1.4,1.4)*Ca(n,1.2)*(e.y>-.3?1:0)),t.mode!=="swim"&&(i.pitch+=(Xl-i.pitch)*Ca(n,1.6))),i.y=t.air||t.mode==="swim"?hu(i.y,t.y,Ca(n,.08)):hu(i.y,t.y,Ca(n,.12))},i.place=(t,e,n,s,r)=>{let a=e.b,o=t.aspect<1,c=a.ride&&e.ride?e.ride.K.far:sM[a.mode],l=lu((a.v-6)/10,0,1),h=i.yaw,f=i.pitch,u=(o?c[1]:c[0])+l*1.2;s&&(h=a.yaw+2.5+Math.sin(r*.13)*.35,f=.06,u=o?5.6:5),i.mid&&!s&&(u=o?4.5:3.1);let m=i.mid&&!s?[i.mid.x,i.mid.y+(o?1:1.12),i.mid.z]:[a.x,i.y+c[2],a.z],p=Math.cos(f),y=[m[0]-Math.sin(h)*p*u,m[1]+.3+Math.sin(f)*u,m[2]-Math.cos(h)*p*u],x=Math.min(e.w.P.clear(m,y),e.space.sight(m,y));i.k=Math.min(x,i.k+(x-i.k)*Ca(n,.35));let d=m.map((D,S)=>hu(D,y[S],i.k));d[1]=Math.max(d[1],e.w.P.at(d[0],d[2])+.3),e.w.water!=null&&(d[1]=Math.max(d[1],e.w.water+.35)),t.position.set(...d);let _=[m[0]+Math.sin(h)*1.6,m[1]+.1,m[2]+Math.cos(h)*1.6];s&&(_=o?[m[0],m[1]-1.35,m[2]]:[m[0]+Math.cos(h)*1.55,m[1]-.1,m[2]-Math.sin(h)*1.55]),t.lookAt(..._),t.fov=(o?62:i.mid&&!s?46:52)+l*8,t.updateProjectionMatrix()},i}var e3=kn(ql()),n3=kn(Ad()),i3=kn(Sd()),s3=kn(Td()),r3=kn(Ed()),a3=kn(Rd()),o3=kn(Cd());var tc=i=>new st(i[0],i[1],i[2]),Bn=(i,t,e,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new xe().makeBasis(o,c,new st().crossVectors(o,c))};return new mn().setFromRotationMatrix(s(tc(e),tc(n)).multiply(s(tc(i),tc(t)).transpose()))};function Pd(i){let t=i.humanoid,e=_=>t.getNormalizedBoneNode(_),n=_=>t.getRawBoneNode(_),s=_=>_.getWorldPosition(new st);i.scene.updateMatrixWorld(!0);let r={};for(let _ of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[_]=s(n(_));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=e("hips").position.clone(),c={},l=(_,D,S)=>{c[_]=D;let P=e(_);P&&P.quaternion.copy(S?c[S].clone().invert().multiply(D):D)},h=[1,0,0],f=[0,1,0],u=[0,0,1],m=_=>_.map(D=>-D),p=(_,D,S)=>_.map((P,A)=>P+(D[A]-P)*S),y=(_,D)=>_.map((S,P)=>S-D[P]),x=(_,D)=>[_[1]*D[2]-_[2]*D[1],_[2]*D[0]-_[0]*D[2],_[0]*D[1]-_[1]*D[0]];function d(_,D){l("hips",Bn(f,h,_.up,_.left)),l("spine",Bn(f,h,p(_.up,_.cu,.4),p(_.left,_.cl,.35)),"hips"),l("chest",Bn(f,h,p(_.up,_.cu,.8),p(_.left,_.cl,.7)),"spine"),l("upperChest",Bn(f,h,_.cu,_.cl),"chest");let S=x(_.hu,_.hf);l("neck",Bn(f,h,p(_.cu,_.hu,.5),p(_.cl,S,.5)),"upperChest"),l("head",Bn(f,h,_.hu,S),"neck");for(let[A,v,E]of[["left","L",1],["right","R",-1]]){let O=y(_["kn"+v],_["hi"+v]),k=y(_["an"+v],_["kn"+v]),X=_.left,Y=m(f);l(A+"UpperLeg",Bn(Y,h,O,X),"hips"),l(A+"LowerLeg",Bn(Y,h,k,X),A+"UpperLeg"),l(A+"Foot",Bn(u,f,_["fw"+v],m(_["so"+v])),A+"LowerLeg"),l(A+"Toes",Bn(u,f,_["tw"+v],p(m(_["so"+v]),f,.2)),A+"Foot");let Q=y(_["el"+v],_["sh"+v]),Z=_["fd"+v],N=[E,0,0],g=[0,-E,0],b=x(Q,Z);Math.hypot(...b)<.04&&(b=x(Q,_.cf));let R=Math.max(0,Q[1]/.25+.2)*.45,C=y(_["sh"+v],_.che),z=C[0]*_.cf[0]+C[1]*_.cf[1]+C[2]*_.cf[2],F=p(p(_.cl.map(L=>L*E),_.cu,R-.06+(D.br||0)*.1),_.cf,z*3.2);l(A+"Shoulder",Bn(N,u,F,_.cf),"upperChest"),l(A+"UpperArm",Bn(N,g,Q,b),A+"Shoulder"),l(A+"LowerArm",Bn(N,g,Z,b),A+"UpperArm"),l(A+"Hand",c[A+"LowerArm"].clone(),A+"LowerArm");let U=D.open?.12:1;for(let L of["Index","Middle","Ring","Little"])for(let[T,I]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let H=e(A+L+T);H&&H.rotation.set(0,0,-E*I*U)}let B=e(A+"ThumbMetacarpal"),M=e(A+"ThumbProximal"),w=e(A+"ThumbDistal");B&&B.rotation.set(0,E*.35*U,-E*.25*U),M&&M.rotation.set(0,E*.55*U,0),w&&w.rotation.set(0,E*.6*U,0)}let P=((_.hiL[1]+_.hiR[1])/2-.07)*a+r.leftFoot.y;e("hips").position.set(o.x+_.pel[0]*a,o.y+P-r.leftUpperLeg.y,o.z+_.pel[2]*a)}return{N:e,RAW:n,wp:s,rest:r,legS:a,pose:d}}var Id=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};var rM=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],aM=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,oM=(i,t)=>{let e=0;for(let[n,s,r,a,o,c]of rM){let l=Math.abs(t-n);l>180&&(l=360-l),e+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return e};var Ld=(i,t,e)=>{if(t<.1||t>.63)return 0;let n=oM(t,Math.atan2(Math.abs(i)-.077,e-aM(t))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*Id(.16,.26,t)*(1-Id(.56,.63,t))};var uu=Math.PI/2,ai=(i,t,e)=>Math.max(t,Math.min(e,i)),Cs=(i,t,e)=>(e=ai((e-i)/(t-i),0,1),e*e*(3-2*e)),nc=(i,t)=>Math.exp(-i*i/(2*t*t)),Ui=(i,t,e,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],h=Math.hypot(c,l)||1e-9,f=t[0]-i[0],u=t[1]-i[1],m=Math.hypot(f,u),p=Math.acos(ai((c*f+l*u)/(h*m),-1,1))*57.3;if(p>=n||h>=m*s)return[0,0,0];let y=Math.cos(p/n*uu)**2,x=y*(h<m?Math.sin(h/m*uu)**1.5:Math.cos((h-m)/(m*(s-1))*uu)**1.2)*e*.001;return[-c/h*x,-l/h*x,h<m?r*.001*y*Math.sin(h/m*Math.PI):0]},gn=(i,t,e,n)=>(s,r)=>{let a=nc(s-i[0],t)*nc(r-i[1],e)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},ss=(...i)=>(t,e)=>{let n=[0,0,0];for(let s of i){let r=s(t,e);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},lM={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},Oi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],ec=Oi.length,zi=Object.fromEntries(Oi.map((i,t)=>[i,t])),fu=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],cM=([i,t,e,n,s,r,a,o,c,l])=>{let h=Math.min(12.5,s*1e3),f=p=>1+s*1.6/Math.hypot(s-p[0],r-p[1]),u=[.06,t-.016],m=[.058,r+.002];return{frontM:Ui([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:Ui([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:ss(Ui([.002,o-.02],[a+.01,o],5.2,42,1.55),gn([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:ss(Ui([.002,t-.012],[a*.55,o-.006],3.2,34,1.5),gn([.004,t+.006],.006,.006,[0,0,.8])),palp:ss(gn([i,t-n*.95],e*.75,n*.62,[0,2.2,0]),gn([i,t+n*1.05],e*.8,n*.55,[0,-1.5,0])),orb:ss(gn([i+.004,t-n-.014],.02,.0105,[-.3,3.6,1.6]),gn([i,t-n*.95],e*.8,n*.6,[0,1.8,0]),gn([i+e*1.15,t+.004],.01,.014,[-1.6,.2,.4]),gn([c,l],.014,.008,[-.4,-1,0])),lev:gn([i,t+n],e*.85,n*.55,[0,2.8,0]),zyg:ss(Ui(u,[s,r],h*.62,40,f(u),1.2),gn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:ss(Ui([.02,t-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),gn([.01,1.409],.006,.007,[1,1.6,.3])),ris:Ui(m,[s,r],h*.42,30,f([.058,r])),dep:Ui([s+.012,r-.034],[s,r],h*.36,24,1.25),depL:Ui([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:ss(gn([0,r-.02],.012,.008,[0,3.4,1]),gn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(p,y)=>{let x=1-Cs(.012,.03,Math.hypot(p,(y-r)*1.6));return[-p*.3*x,-(y-r)*.18*x,1.6*.001*x*nc(p,.012)]},mass:ss(gn([.052,r+.004],.01,.014,[1.3,.2,.6]),(p,y)=>{let x=(1-Cs(.01,.022,Math.abs(p)))*nc(y-r,.007);return[0,-(y-r)*.38*x,-.4*.001*x]}),jaw:(p,y)=>{let x=Cs(r-.002,r-.03,y)*(1-Cs(.045,.07,Math.abs(p)));return[0,-6*.001*x,-1.2*.001*x]}}},hM={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function uM(i,t){let e=1-ai(i.mouth*1.6,0,1),n=Math.max(Cs(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);t.fill(0);let r=(a,o)=>{t[zi[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*e)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*e),r("oris",.3*n*e),r("jaw",ai(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),t}var Pa=(i,t,e,n,s)=>Math.abs(i[t*3]-e)+Math.abs(i[t*3+1]-n)+Math.abs(i[t*3+2]-s)<9;function Dd(i,t,e){let n=lM[i.id],s=hM[i.id];if(!n)return null;let r=i.n,a=t.attributes.position.array,o=t.attributes.normal.array,c=t.attributes.shade.array,l=t.attributes.si.array,h=t.attributes.mb.array,f=t.attributes.ma.array,u=t.attributes.sway.array,m=[],p=[];for(let T=0;T<r;T++){if(l[T*4]!==5||u[T])continue;let I=Pa(c,T,255,210,200)?0:Pa(c,T,220,211,220)?1:Pa(c,T,255,255,255)?2:Pa(c,T,200,154,154)?3:Pa(c,T,240,232,232)?4:-1;I>=0&&(m.push(T),p.push(I))}let y=m.length;if(!y)return null;let x=(T,I)=>i.lo[I]+a[T*3+I]/65535*(i.hi[I]-i.lo[I]),d=m.map(T=>x(T,0)),_=m.map(T=>x(T,1)),D=m.map(T=>x(T,2)),S=[];for(let T=0;T<y;T++)!p[T]&&D[T]>-.02&&o[m[T]*3+2]>20&&S.push(T);let P=(T,I)=>{let H=0,q=0;for(let K of S){let V=(d[K]-T)**2+(_[K]-I)**2+4e-6,$=1/(V*V);H+=$*D[K],q+=$}return H/q},A=.004,v=cM(n),E=Oi.map(()=>[]);for(let T=0;T<y;T++){let I=d[T],H=_[T],q=D[T];if(q<-.045||p[T]===4)continue;let K=Cs(-.045,-.01,q),V=null,$=0;Oi.forEach((j,et)=>{if(!(p[T]===1&&j!=="palp"&&j!=="orb"&&j!=="lev"))for(let rt of[1,-1]){let ct=Cs(-.004,.004,rt*I)*K;if(!ct)continue;let at=v[j](rt*I,H),xt=at[0]*rt*ct*fu[et],ft=at[1]*ct*fu[et];Math.abs(xt)+Math.abs(ft)+Math.abs(at[2])<2e-5||(V===null&&(V=q>0?(P(I+A,H)-P(I-A,H))/(2*A):0,$=q>0?(P(I,H+A)-P(I,H-A))/(2*A):0),E[et].push(T,rt>0?0:1,xt,ft,at[2]*ct*fu[et]+ai(V,-1.5,1.5)*xt+ai($,-1.5,1.5)*ft))}})}let O=E.map(T=>Float32Array.from(T)),k=new Float32Array(y*3),X=new Float32Array(y*3);m.forEach((T,I)=>{for(let H=0;H<3;H++)k[I*3+H]=h[T*3+H]/127*i.mo,X[I*3+H]=f[T*3+H]/127*i.mo});let Y=new e(new Float32Array(r*3),3);Y.setUsage(35048),t.setAttribute("mb",Y);let Q=[];{let T=m[0],I=T;for(let H of m)H>I+40&&(Q.push([T*3,(I-T+1)*3]),T=H),I=H;Q.push([T*3,(I-T+1)*3])}let Z=new Float32Array(ec),N=new Float32Array(ec),g=new Float32Array(y*3),b={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},R=Math.min(1,(n[3]/.014)**1.5),C=Oi.map(T=>(s.g[T]||1)*(T==="palp"?R:1)),z=Oi.map(T=>s.r[T]||0),F=Oi.map(T=>s.lr&&s.lr[T]||[1,1]),U=s.r.close||0,B=Oi.map(T=>s.e&&s.e[T]||0),M=r*7%10,w=0,L=(T,I)=>{g.fill(0);let H=[0,0],q=1-w;for(let $=0;$<2;$++)H[$]=ai(U*q+T[zi.orb]*.42+T[zi.palp]*.22-T[zi.lev]*.15,-.12,1)*(1-I)+I;let K=T[zi.jaw]*.84;for(let $=0;$<y;$++){let j=d[$]>0?H[0]:H[1];for(let et=0;et<3;et++)g[$*3+et]=k[$*3+et]*j+X[$*3+et]*K;p[$]===4&&(g[$*3+2]=-.0024-.0016*Math.max(0,j))}for(let $=0;$<ec;$++){let j=T[$];if(j<.004)continue;let et=O[$],rt=Math.min(1.5,j*F[$][0]),ct=Math.min(1.5,j*F[$][1]);for(let at=0;at<et.length;at+=5){let xt=et[at]*3,ft=et[at+1]?ct:rt;g[xt]+=et[at+2]*ft,g[xt+1]+=et[at+3]*ft,g[xt+2]+=et[at+4]*ft}}let V=Y.array;for(let $=0;$<y;$++){let j=m[$]*3;V[j]=g[$*3],V[j+1]=g[$*3+1],V[j+2]=g[$*3+2]}Y.clearUpdateRanges();for(let[$,j]of Q)Y.addUpdateRange($,j);Y.needsUpdate=!0};return{now:N,count:y,names:Oi,write:L,drive(T,I){for(let q in b)b[q]=ai(T[q]||0,0,1);uM(b,Z),M+=I,w+=(ai(b.ef*1.3+b.joy+b.grit+b.wow,0,1)-w)*(I>0?Math.min(1,I*4):1);let H=1+.07*Math.sin(M*31)*b.ef;for(let q=0;q<ec;q++){let K=ai((Z[q]*C[q]+B[q]*b.ef)*1.2*(q===zi.mass||q===zi.palp?H:1)+z[q]*(1-.6*w)*(q===zi.zyg?1-b.ef:1),0,1.4),V=K>N[q];N[q]+=(K-N[q])*(I>0?Math.min(1,I*(q===zi.jaw?22:V?12:4)):1)}L(N,ai(T.blink||0,0,1))}}}var wi=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let t of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])wi.push(i+t);var ic=wi.length,rs={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){rs[i+"Shoulder"]="upperChest",rs[i+"UpperLeg"]="hips";for(let[t,e]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])rs[i+t]=i+e}function fM(i){let t={},e=new Tn;for(let s of wi){let r=t[s]=new Tn,a=i[s],o=rs[s]?i[rs[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(rs[s]?t[rs[s]]:e).add(r)}let n=Pd({scene:e,humanoid:{getNormalizedBoneNode:s=>t[s]||null,getRawBoneNode:s=>t[s]}});return(s,r,a)=>{n.pose(s,r),e.updateMatrixWorld(!0),wi.forEach((o,c)=>{let l=t[o].matrixWorld.elements,h=i[o],f=c*12;for(let u=0;u<3;u++){let m=l[u],p=l[4+u],y=l[8+u];a[f+u*4]=m,a[f+u*4+1]=p,a[f+u*4+2]=y,a[f+u*4+3]=l[12+u]-(m*h[0]+p*h[1]+y*h[2])}})}}var pu=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${ic*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,Bd=pu+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,dM=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Nd=dM+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,pM=pu+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",mM="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",gM={uKey:{value:new st(-.38,.66,.65)},uKeyC:{value:new st(.86,.8,.8)},uAmb:{value:new st(.2,.2,.27)},uRim:{value:new st(.1,.12,.3)},uFog:{value:0},uFogC:{value:new st},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new xe},uSd:{value:null},uSdM:{value:new xe}},xM=["haru","mio","tou"];function vM(i,t){let e=t.n,n=new Int8Array(e*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,h=m=>(m=Math.max(0,Math.min(1,m)),m*m*(3-2*m)),f=(m,p,y,x)=>h(1-Math.abs(m-p)/(m<p?y:x)),u=t.joints;for(let m=0;m<e;m++){if(c[m]||l[m]>50)continue;let p=t.lo[1]+s[m*3+1]/65535*(t.hi[1]-t.lo[1]),y=r[m*3+2]/127;["left","right"].forEach((x,d)=>{let _=wi.indexOf(x+"UpperLeg"),D=_+1,S=0;for(let X=0;X<4;X++)(a[m*4+X]===_||a[m*4+X]===D)&&(S+=o[m*4+X]/255);if(S<.3)return;let P=t.lo[0]+s[m*3]/65535*(t.hi[0]-t.lo[0]),A=t.lo[2]+s[m*3+2]/65535*(t.hi[2]-t.lo[2]);n[m*4+3]=Math.round(xM.includes(t.id)?0:Ld(P,p,A)*127);let v=u[x+"UpperLeg"][1],E=u[x+"LowerLeg"][1],O=u[x+"Foot"][1];[X=>f((v-X)/(v-E),.52,.42,.4)*h(y*.9+.45),X=>f((v-X)/(v-E),.6,.28,.34)*h(-y*.9+.35),X=>f((E-X)/(E-O),.27,.22,.42)*h(-y*.8+.5)].forEach((X,Y)=>{let Q=X(p)*S;Q>n[m*4+1]/127&&(n[m*4]=d*4+Y,n[m*4+1]=Math.round(Math.min(1,Q)*127),n[m*4+2]=Math.round(Math.max(-1,Math.min(1,(X(p+.01)-X(p-.01))/.02*S/20))*127))})})}return n}function yM(i,t){let e=t.n,n=new Int8Array(e*2),s=A=>i.attributes[A].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),h=s("sway"),f=s("glow"),u=A=>(A=Math.max(0,Math.min(1,A)),A*A*(3-2*A)),m=globalThis.LightPeople&&globalThis.LightPeople.get(t.id,"wear");if(!m)return n;let p=(A,v)=>t.lo[v]+r[A*3+v]/65535*(t.hi[v]-t.lo[v]),y=A=>l[A*3]<<16|l[A*3+1]<<8|l[A*3+2],x=new Uint8Array(e),d=new Map;for(let A=0;A<e;A++){let v=0;for(let Y=1;Y<4;Y++)c[A*4+Y]>c[A*4+v]&&(v=Y);let E=x[A]=o[A*4+v],O=p(A,1);if(h[A]||f[A]||l[A*3]>250&&l[A*3+1]<216)continue;let k=y(A),X=d.get(k)||{chest:0,y1:0,y0:9,shin:0,x1:0};d.set(k,X),E===3&&X.chest++,X.y1=Math.max(X.y1,O),O>.3&&O<.5&&X.shin++,O>.3&&(X.y0=Math.min(X.y0,O)),E>5&&E<9&&(X.x1=Math.max(X.x1,Math.abs(p(A,0))))}let _=[...d.entries()].sort((A,v)=>v[1].chest-A[1].chest)[0];if(!_)return n;let D=_[1],S=A=>A>5&&A<9||A>13&&A<17,P=A=>A===10||A===11||A===18||A===19;for(let A=0;A<e;A++){let v=d.get(y(A)),E=x[A];if(!v||h[A]||f[A])continue;let O=p(A,0),k=p(A,1),X=a[A*3+2]/127,Y=y(A)===_[0],Q=0,Z=0;if(S(E)){let N=Math.max(0,Math.min(1,(Math.abs(O)-.17)/(D.x1-.17)));Q=(D.x1>.42?Math.sin(Math.PI*N):N)*m.top,Z=O>0?1:-1}else if(Y&&E<4)Q=(.3+.7*u((1.15-k)/.32))*u((1.34-k)/.1)*(1-u(X*2)*u((k-.95)/.08))*m.top;else if(v.y1>.8&&(!Y||D.shin>9)&&(P(E)||E===0)&&k>.03){let N=v.shin>9?.1:v.y0;Q=(v.shin>9?.55:.25+.75*u((.8-k)/Math.max(.05,.8-N)))*u((.74-k)/.14)*u((k-.08)/.1)*m.leg,Z=.5}n[A*2]=Math.round(Math.min(1,Q)*127),n[A*2+1]=Math.round(Z*127)}return n}var du={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function Fd(i,t){let e={},n=null;async function s(c,l,h){let f=await fetch(c);if(!f.ok)throw new Error("lite.bin "+f.status);let u=new Uint8Array(await f.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let m=new DataView(u.buffer),p=m.getUint32(0,!0),y=JSON.parse(new TextDecoder().decode(u.subarray(4,4+p))),x=4+p;for(let d of y){let _=u.slice(x+d.at,x+d.at+d.bin).buffer,D=0,S=(Q,Z)=>{let N=new Q(_,D,Z);return D+=N.byteLength,N},P=new Ne,A=d.n,v=(Q,Z,N,g)=>P.setAttribute(Q,new Ge(Z,N,g)),E=S(Uint16Array,d.ni);P.setIndex(new Ge(E,1)),v("position",S(Uint16Array,A*3),3,!0),v("uv",S(Uint16Array,A*2),2,!0),v("normal",S(Int8Array,A*3),3,!0);let O=S(Int8Array,A*12);["mb","ma","mh","ms"].forEach((Q,Z)=>{let N=new Int8Array(A*3);for(let g=0;g<A;g++)for(let b=0;b<3;b++)N[g*3+b]=O[g*12+Z*3+b];v(Q,N,3,!0)}),v("sway",S(Uint8Array,A),1,!0),v("shade",S(Uint8Array,A*3),3,!0),v("line",S(Uint8Array,A*3),3,!0),v("glow",S(Uint8Array,A),1,!0),v("si",S(Uint8Array,A*4),4,!1),v("sw",S(Uint8Array,A*4),4,!0),P.setAttribute("mu",new Ge(vM(P,d),4,!0)),P.setAttribute("fl",new Ge(yM(P,d),2,!0));let k=Dd(d,P,Ge),X=await createImageBitmap(new Blob([u.slice(x+d.at+d.bin,x+d.at+d.bin+d.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),Y=new je(X);Y.flipY=!1,Y.colorSpace=Pn,Y.anisotropy=4,Y.generateMipmaps=!0,Y.minFilter=Di,Y.needsUpdate=!0,e[l||d.id]={h:d,g:P,t:Y,face:k},n=n||fM(d.joints),h&&h(Object.keys(e).length/y.length)}return y}let r=await s(i,"",t),a=pu+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,h){let f=Object.assign({},c.U,{uK:{value:l},uLn:{value:h}});return new _e({uniforms:f,vertexShader:a,fragmentShader:o,side:h?Le:he})},has:c=>!!e[c],add:(c,l)=>s(c,l),drop(c){let l=e[c];l&&(l.g.dispose(),l.t.dispose(),delete e[c])},make(c){let{h:l,g:h,t:f,face:u}=e[c],m=l.id,p=globalThis.LightPeople?globalThis.LightPeople.shaper(m,wi,rs,l.joints,l.h):null,y=Array.from({length:ic*3},()=>new Qt),x=new Float32Array(ic*12),d=Array.from({length:4},()=>new Qt(0,0,0,.112)),_=[new Qt,new Qt],D=(g,b)=>{let R=wi.indexOf(g)*12,C=l.joints[g],z=x,F=U=>z[R+U*4]*C[0]+z[R+U*4+1]*C[1]+z[R+U*4+2]*C[2]+z[R+U*4+3];b.x=F(0),b.y=F(1),b.z=F(2)},S=Object.assign({map:{value:f},uB:{value:y},uLo:{value:new st(...l.lo)},uSz:{value:new st(...l.hi.map((g,b)=>g-l.lo[b]))},uSw:{value:new st},uAt:{value:new st},uGr:{value:0},uWf:{value:0},uLm:{value:new st},uMo:{value:new Qt},uSm:{value:new st},uCm:{value:new st},uCt:{value:new st},uMu:{value:Array.from({length:8},()=>new Qt(0,0,0,0))},uTeam:{value:new st(1,1,1)},uFlu:{value:new Qt(...du[m]||du.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new Qt},uSoft:{value:l.soft||0},uMir:{value:new st},uLg:{value:d},uFw:{value:new Qt(0,1,0,0)},uFa:{value:new st},uTo:{value:_}},gM),P=g=>new _e(Object.assign({uniforms:S},g)),A=new Be,v=new Ne;for(let g in h.attributes)v.setAttribute(g,h.attributes[g]);v.setIndex(h.index),v.setDrawRange(0,l.nl);let E=new de(h,P({vertexShader:Bd,fragmentShader:Nd,side:he})),O=new de(v,P({vertexShader:pM,fragmentShader:mM,side:Le}));for(let g of[E,O])g.frustumCulled=!1,A.add(g);E.renderOrder=1,O.renderOrder=2;let k=new de(h,P({vertexShader:Bd,fragmentShader:Nd,side:he,defines:{MIR:1},depthWrite:!1,depthFunc:or,blending:xr,blendSrc:Ko,blendDst:Jo,blendSrcAlpha:jo,blendDstAlpha:As}));k.frustumCulled=!1,k.renderOrder=.5,k.visible=!1,A.add(k);let X=new st,Y=new st,Q=new st,Z=null,N=0;return{id:m,G:A,body:E,mir:k,face:u,h:l.h*(p?globalThis.LightPeople.legs(m,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:O,U:S,bone:(g,b)=>{let R=wi.indexOf(g)*12,C=l.joints[g],z=x,F=U=>(z[R+U*4]*C[0]+z[R+U*4+1]*C[1]+z[R+U*4+2]*C[2]+z[R+U*4+3])*l.h;return(b||new st).set(F(0),F(1),F(2)).add(S.uAt.value)},set(g,b,R){let C=R.weight;{let w=du[m];if(w){let L=Math.min(1,.45*(R.ef||0)+.7*(R.tire||0))*w[4];S.uFlk.value+=(L-S.uFlk.value)*Math.min(1,(R.dt||0)/w[5])}}n(g,{open:!1,br:(R.br||0)-.3+(C&&C.br||0)},x),p&&p(x);for(let w=0;w<ic*3;w++)y[w].fromArray(x,w*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((w,L)=>D(w,d[L])),D("spine",_[0]),D("upperChest",_[1]),S.uAt.value.set(b[0],b[1],b[2]);{let w=R.bb||0,L=R.ex||0;S.uBr.value.set(.009*w,.02*w,.0042*w-.003*L,.0035*w)}if(u?(S.uMo.value.set(1,0,0,0),R.near===!1?u.skip=1:(u.drive({ef:R.ef||0,tire:R.tire||0,mouth:R.mouth,joy:R.smile,grit:R.grit||0,wow:R.wow||0,blink:R.lid===void 0?R.blink:R.lid},u.skip?0:Math.min(.05,R.dt||0)),u.skip=0)):S.uMo.value.set((R.blink||0)*l.mo,(R.mouth||0)*l.mo,(R.smile||0)*l.mo,(R.fight||0)*l.mo),C){S.uSm.value.fromArray(C.hair.out[0]),S.uSw.value.fromArray(C.hair.out[1]),S.uCm.value.fromArray(C.cloth.out[0]),S.uCt.value.fromArray(C.cloth.out[1]),C.mu.forEach((w,L)=>S.uMu.value[L].fromArray(w)),S.uFw.value.fromArray(C.flow),S.uFa.value.fromArray(C.flap);return}let z=Math.min(.05,R.dt||0),F=g.pel[1];if(Z!=null&&z){let w=(F-Z)/z;Q.set(0,-(w-N)*.012,0),N+=(w-N)*Math.min(1,z*20)}else Q.set(0,0,0);Z=F,Q.y=Math.max(-.12,Math.min(.12,Q.y-N*.05));let U=R.wind||[0,0,0];Q.x+=U[0],Q.y+=U[1],Q.z+=U[2],Y.addScaledVector(Q.sub(X).multiplyScalar(130).addScaledVector(Y,-12),z),X.addScaledVector(Y,z),X.length()>.6&&X.setLength(.6),S.uSw.value.copy(X),S.uSm.value.copy(X).multiplyScalar(.39),S.uSm.value.y-=.03*Math.hypot(X.x,X.z),S.uSw.value.y-=.12*Math.hypot(X.x,X.z),S.uCm.value.copy(S.uSm.value),S.uCt.value.copy(S.uSw.value)}}}}}var c3=kn(Ia()),h3=kn(Ud()),u3=kn(zd()),f3=kn(Od()),d3=kn(kd());var Hd={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Gd={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Vd={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var Wd={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Xd=(i,t)=>{let e={H:t.H};for(let n in Wd[i])e[n]=+(Wd[i][n]*(t[n]||1)).toFixed(4);return e};var MM=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],_M=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],mu=i=>MM.includes(i)?"m":_M.includes(i)?"f":"";var Yd={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:.99},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},cc=Object.fromEntries(Object.keys(Yd).map(i=>[i,Xd(mu(i),Yd[i])])),qd={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:.96,muU:1.02,muL:1.46,fat:.95,low:.05},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:1,muU:.9,muL:1.08,fat:.84,low:-.15},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.96,muU:1.14,muL:1.08,fat:.9,low:0},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.95,frame:1,muU:1.48,muL:1.32,fat:.62,low:-.25},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.97,frame:1.08,muU:1.16,muL:1.14,fat:.58,low:-.4},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.99,frame:1,muU:1.5,muL:1.06,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},gu={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},Qd={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},jd={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Jd={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Kd={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},Zd={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},xn={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},bi=(i,t,e)=>({tL:[i,-1,.01],sL:[t,-1,-.07],dL:[e,0,.98],eL:[e,0,.98],tR:[-i,-1,.01],sR:[-t,-1,-.07],dR:[-e,0,.98],eR:[-e,0,.98]}),hc={taku:{...xn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...bi(.13,.1,.26)},sou:{...xn,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...bi(.09,.06,.2)},kai:{...xn,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...bi(.13,.1,.24)},nagi:{...xn,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...xn,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...xn,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...xn,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...xn,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...bi(.09,.06,.2)},mio:{...xn,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...bi(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...xn,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...bi(.1,.07,.2)},tomo:{...xn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...bi(.08,.05,.22)},shino:{...xn,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...bi(.05,.03,.16)},ritsu:{...xn,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...bi(.08,.05,.16)},maki:{...xn,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...bi(.14,.11,.26)}},xu={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},Tr={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.86,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Er=Math.PI*2;var $d=(i,t)=>i.map((e,n)=>e-t[n]),wM=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],vu=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},tp=240,uc=44,bM=[.13,.14,.17],AM=[.62,.65,.7];function ep(i,t,e,n,s,r){r&&(s=n,n=bM);let a=r?.64:1,o=r?AM:n,c=r?.16:.55,l=(u,m,p,y)=>i.line(u,m,y||n,(p||1)*a),h=t.dir([1,0,0]),f=(u,m)=>u.map((p,y)=>p+h[y]*m);for(let u of[t.rear,t.front]){let m=t.dir([0,1,0]),p=t.dir([0,0,1]),y=(x,d,_)=>u.map((D,S)=>D+(m[S]*Math.cos(x)+p[S]*Math.sin(x))*d+h[S]*_);for(let x=0;x<uc;x++){let d=x/uc*Er,_=(x+1)/uc*Er;l(y(d,t.radius,0),y(_,t.radius,0),1.7),x%2===0&&l(y(d,t.radius-.045,0),y(_+Er/uc,t.radius-.045,0),.7,o)}for(let x=0;x<10;x++){let d=t.spin+x/10*Er,_=x%2?.03:-.03;l(y(d,.02,_),y(d,t.radius-.045,0),c,o)}}for(let[u,m]of[[t.bb,t.seatTop],[t.seatTop,t.headTop],[t.bb,t.headLow],[t.headTop,t.headLow]])l(u,m,2.4,s);l(t.seatTop,t.tail.map((u,m)=>(u+t.nose[m])/2),1.6);for(let u of[.045,-.045])l(f(t.bb,u*.7),f(t.rear,u),1.2,s),l(f(t.seatTop,u*.4),f(t.rear,u),1.2,s),l(f(t.headLow,u*.8),f(t.front,u),1.4,s);i.poly([t.nose,t.tailL,t.tail,t.tailR],n,!0,r?2:1.5),l(t.headTop,t.stem,1.8),l(t.barL,t.barR,1.7);for(let u of["L","R"])l(t["bar"+u],t["hood"+u],1.9),l(t["hood"+u],t["lever"+u],1.9),l(t["lever"+u],t["drop1"+u],1.2),l(t["drop1"+u],t["drop2"+u],1.7),l(t.stem,t["pad"+u],.9),l(t["pad"+u],t["aero"+u],1.3),l(t["aero"+u],t["tip"+u],1.3);{let u=vu($d(t.armL,t.armR)),m=vu(wM(h,u)),p=.082,y=f(t.bb,-.05);for(let x=0;x<16;x++){let d=_=>y.map((D,S)=>{let P=vu($d(u,h.map(A=>A*u.reduce((v,E,O)=>v+E*h[O],0))));return D+(P[S]*Math.cos(_)+m[S]*Math.sin(_))*p});l(d(x/16*Er),d((x+1)/16*Er),1)}l(y,f(t.rear,-.05),.6)}for(let u of["L","R"])l(t["bb"+u],t["arm"+u],2),l(t["arm"+u],t["pedal"+u],2.2);l(t.bbL,t.bbR,1.6)}var fc=Math.PI/180,SM=(i,t,e)=>Math.max(t,Math.min(e,i)),vn=(i,t,e)=>i+(t-i)*e,TM=i=>(i=SM(i,0,1),i*i*(3-2*i)),La=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},yu=i=>[0,Math.cos(i*fc),Math.sin(i*fc)];function dc(i,t){let e=TM((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:yu(vn(3,9,e)),ch:yu(vn(1,7,e)),hd:yu(vn(10,-3,e)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*fc),Math.sin(o*fc)],r={L:[vn(24,74,e),vn(30,86,e)],R:[vn(6,-24,e),vn(26,40,e)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],h=s(o,c-l+72-20*e);n["t"+a]=La(s(o,c)),n["s"+a]=La(s(o,c-l)),n["d"+a]=n["e"+a]=La(h),n["p"+a]=0,n["y"+a]=0;let f=Math.sin(t*9+o)*.06*(1-e);n["a"+a]=La([o*vn(.85,.42,e),vn(.12,-.75,e)+f,o>0?vn(0,-.5,e):vn(.1,.6,e)]),n["f"+a]=La([o*vn(.7,.05,e),vn(.3,-.05,e),vn(.35,.9,e)]),n["g"+a]=0}return n}var Ps=Ta.scooter,np=Ps.half[1],ip=Math.PI/180,Mu=i=>[0,Math.cos(i*ip),Math.sin(i*ip)];function sp(i,t,e){let{L:n}=i,s=1/t,r=[Ps.seat[0]*s,(Ps.seat[1]+np)*s,Ps.seat[2]*s],a=i.clamp((e.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Mu(9+4*a),ch:Mu(16+5*a),hd:Mu(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let h=[l*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[f,u]=i.reach(i.hip(o,l),h,n.thigh,n.shin,[l*.1,1,.9]),m=i.norm([l*.12,.02,1]);o["t"+c]=f,o["s"+c]=u,o["d"+c]=o["e"+c]=m,o["p"+c]=0,o["y"+c]=l*.12;let p=[l*Ps.hands[0]*s-r[0],(Ps.hands[1]+np)*s-r[1],Ps.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=i.arm(o,l,p,[l*.7,-1,-.2])}return o.lo=-r[1],i.place(o,i.frame({size:1,off:r,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}function rp(i,t,e){let{L:n}=i,s=e.ride,r=i.ss((e.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),h={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(e.bank||0)*.6,1,o+.03+.05*r]),ch:i.norm([c*.6-(e.bank||0)*.8,1,o*.7+.02+.04*r]),hd:i.norm([a-(e.bank||0),1,.05])},f=[c*.8,n.ank+n.thigh+n.shin+.03-l,o*.8+.01];for(let[m,p]of[["L",1],["R",-1]]){let y=[p*(.1+.04*r)-f[0],n.ank-f[1],(p>0?.05+.06*r:-.03-.07*r)-f[2]],[x,d]=i.reach(i.hip(h,p),y,n.thigh,n.shin,[p*.25,0,1]),_=i.norm([p*.28,0,1]);h["t"+m]=x,h["s"+m]=d,h["d"+m]=h["e"+m]=_,h["p"+m]=0,h["y"+m]=p*.28;let D=.2+.2*r+p*c*1.5;h["a"+m]=i.norm([p*D,-1,-.06-o]),h["f"+m]=i.norm([p*(D*.7),-1,.22+.2*r-o])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return h.lo=-f[1],i.place(u>.01?i.blend(h,{...dc(1.5,s.t),lo:h.lo},u*.8):h,i.frame({size:1,off:f,bank:e.bank||0,slope:Math.tan(i.clamp(e.tilt||0,-1,1)),yaw:e.yaw,at:[0,0,0]}))}var QA=Math.PI*2,ap=(i,t,e)=>i+(t-i)*e,lp=(i,t,e)=>Math.max(t,Math.min(e,i)),pc=i=>(i=lp(i,0,1),i*i*(3-2*i)),EM={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},RM={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},op=["squint","knit","brow","sad","smile","shrug","tire"];function cp(i,t){let e={...RM,...EM[i]},n=(t||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(op.map(x=>[x,0]))},a=0,o=0,c=1,l=1.5,h=-1,f=0,u=0,m=0,p=0,y=4;return r.step=(x,d,_,D=0)=>{if(d=d||{},(c-=x)<0){let O=s()<.45,k=e.wide*(1-.8*D);a=O?0:(s()-.5)*1*k,o=O?0:(s()-.55)*.35*k,c=e.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&h<0&&(h=0)}let S=_?_[0]:a,P=_?_[1]:o,A=1-Math.exp(-x/.035),v=1-Math.exp(-x/.32);r.x+=(S-r.x)*A,r.y+=(P-r.y)*A,r.hx+=(S*.55-r.hx)*v,r.hy+=(P*.5-r.hy)*v,h<0&&(l-=x)<0&&(h=0,f=s()<.18?1:0,l=e.blink*(.4+1.2*s())),h>=0&&(h+=x,r.blink=h<.07?pc(h/.07):h<.1?1:1-pc((h-.1)/.15),h>.27&&(r.blink=0,h=f?-0:-1,f&&(f=0,h=0))),(y-=x)<0&&(p=s()<.5?0:.35+.5*s(),y=3+4*s()),m+=(p-m)*(1-Math.exp(-x/.7));for(let O of op){let k=O==="squint"||O==="shrug"?.12:O==="smile"||O==="sad"?e.late:.3;r.f[O]+=((d[O]||0)-r.f[O])*(1-Math.exp(-x/k))}u=(u+x*ap(e.breath,38,r.f.tire)/60)%1;let E=u<.4?pc(u/.4):1-pc((u-.4)/.5);return r.breath=(E-.45)*ap(1,1.8,r.f.tire),r.wake+=x,r.smile=lp(e.smile+.35*m+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var _u=5,hp=i=>{let t=gu[i]||gu[mu(i)]||[],e=[];for(let n=0;n<_u;n++){let[s,r,a,o,c]=t[n]||[0,1,0,0,0];e.push(new Qt(s,1/r,a,o),new Qt(c,0,0,0))}return{value:e}};var up=`uniform vec4 uFig[${_u*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${_u};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var mp={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],low:[1.42894,89e-5,.01117,.00239],seam:[1.43165,.00185,.00385,.00109],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.3825,mouthW:.0106,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.45356,-14e-5,-.00834,.00243],low:[1.43174,89e-5,.00842,.00153],seam:[1.4339,.00149,.00303,78e-5],tip:"#d08a4e",shine:"#f3cfa6",cast:"#4a2b22",nape:0},kaya:{lipY:1.3825,mouthW:.0088,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,gap:0,fold:[1.45328,-2e-5,-.00889,.00281],low:[1.43057,.00162,.00903,.00184],seam:[1.43293,.00228,.0031,84e-5],tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},CM={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},PM={ren:{bare:{cheek:["#eaa294",.1],lip:["#cf7a70",.5]},day:{cheek:["#e8937f",.17]}}},gp=i=>!!mp[i]&&!Ee,Is=i=>new st(...[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255)),wu=([i,t])=>{let e=Is(i);return new Qt(e.x,e.y,e.z,t)};function Tu(i,t,e){let n={...CM[e],...(PM[t]||{})[e]||{}};i.uLipC.value.copy(wu(n.lip)),i.uChk.value.copy(wu(n.cheek)),i.uLid.value.copy(wu(n.lid))}var bu={fair:{name:"\u3059\u304D\u3068\u304A\u308B\u767D",tone:"#fcebe2",sh:[.99,1,1.03],dew:1.2,mark:[0,0,.12]},rose:{name:"\u8D64\u307F\u306E\u767D",tone:"#fbdcd6",sh:[1,.98,1.01],dew:1,mark:[0,0,.3]},base:{name:"\u307E\u3093\u4E2D\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f9e0d4",sh:[1,1,1],dew:1,mark:[0,0,0]},warm:{name:"\u9EC4\u307F\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f3d2b8",sh:[1.02,.99,.97],dew:.8,mark:[0,0,0]},peach:{name:"\u3064\u3084\u306E\u3042\u308B\u6843\u8272",tone:"#f8d3c2",sh:[1.02,.98,.99],dew:2.2,mark:[0,0,.22]},freckle:{name:"\u305D\u3070\u304B\u3059",tone:"#f8dac8",sh:[1.01,.99,.98],dew:.7,mark:[.15,1.1,.12]},mole:{name:"\u307B\u304F\u308D",tone:"#f8dfd0",sh:[1,.99,1],dew:1,mark:[0,0,.05],mole:[.0405,1.4275,-.0205,1.3775]},tan:{name:"\u590F\u306E\u65E5\u3084\u3051",tone:"#f2cfb8",sh:[.99,.98,.97],dew:1.1,mark:[1,.3,.16]},olive:{name:"\u30AA\u30EA\u30FC\u30D6",tone:"#dfbd97",sh:[1.02,1,.94],dew:.7,mark:[0,0,0]},wheat:{name:"\u3055\u3089\u3055\u3089\u306E\u5C0F\u9EA6\u8272",tone:"#d6a47f",sh:[.99,.98,.98],dew:.1,mark:[0,0,.04]},deep:{name:"\u3064\u3084\u306E\u3042\u308B\u6FC3\u3044\u5C0F\u9EA6\u8272",tone:"#bd8563",sh:[.95,.97,1],dew:1.8,mark:[0,0,0]},brown:{name:"\u6DF1\u3044\u8336",tone:"#8d5b44",sh:[.92,.95,1.02],dew:2,mark:[0,0,0]}},IM={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#f8dccb",mark:[.2,0,.02]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function Eu(i,t,e){let n=bu[e]||IM[t]||bu.base,s=Is(n.tone),r=Is(bu.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,n.dew==null?1:n.dew),i.uSkSh.value.set(...n.sh||[1,1,1]),i.uMole.value.set(...n.mole||[9,9,9,9])}var fp={none:{name:"\u3064\u3051\u306A\u3044",k:0},brown:{name:"\u306A\u3058\u3080\u8336",ring:"#24140f",mid:"#7a4a2c",lit:"#c98d58",edge:[.5,.12],ray:[0,0],size:1.02,k:.9},rim:{name:"\u9ED2\u3075\u3061",ring:"#120d12",mid:"#6b4230",lit:"#d39a63",edge:[1,.24],ray:[0,0],size:1.06,k:.9},honey:{name:"\u306F\u3061\u307F\u3064",ring:"#5a2f12",mid:"#c98426",lit:"#ffd977",in:["#8a4a18",.5],edge:[.35,.1],ray:[.5,1],size:1.02,k:1},hazel:{name:"\u30D8\u30FC\u30BC\u30EB",ring:"#2b2a18",mid:"#77803c",lit:"#cfcf86",in:["#a4602a",.9],edge:[.6,.13],ray:[.4,1],size:1.02,k:1},green:{name:"\u7070\u307F\u306E\u7DD1",ring:"#16302b",mid:"#5b8f7c",lit:"#c3e2cb",in:["#8a7a4a",.5],edge:[.7,.14],ray:[.45,1],size:1.03,k:1},gray:{name:"\u30B0\u30EC\u30FC",ring:"#23262e",mid:"#7d8894",lit:"#d8e0e6",in:["#6e5a4e",.45],edge:[.75,.15],ray:[.35,1],size:1.03,k:1},blue:{name:"\u96E8\u306E\u9752",ring:"#14284a",mid:"#4a86b8",lit:"#b5e2f4",edge:[.8,.14],ray:[.5,1],size:1.03,k:1},aqua:{name:"\u6C34\u8272",ring:"#0f4a5a",mid:"#3fb3bd",lit:"#c6f7ee",in:["#e2e08c",.45],edge:[.6,.12],ray:[.7,2],size:1.04,k:1},violet:{name:"\u3059\u307F\u308C",ring:"#2a1a4a",mid:"#8468b4",lit:"#dccbf4",edge:[.8,.15],ray:[.6,2],size:1.04,k:1},pink:{name:"\u3055\u304F\u3089\u8336",ring:"#4a1f28",mid:"#b56a72",lit:"#ffd0c8",in:["#8a4a36",.6],edge:[.55,.13],ray:[.5,3],size:1.04,k:1},gold:{name:"\u4E8C\u8272\u306E\u91D1\u3068\u9752",ring:"#132b4c",mid:"#3d7fae",lit:"#aee0f0",in:["#f0b43c",1],edge:[.9,.16],ray:[.8,1],size:1.05,k:1}};function Ru(i,t){let e=fp[t]||fp.none,n=s=>Is(s||"#000000");i.uLn0.value.set(...n(e.ring),e.k),i.uLn1.value.set(...n(e.mid),(e.size||1)-1),i.uLn2.value.set(...n(e.lit),(e.edge||[0])[0]),i.uLn3.value.set(...n((e.in||[])[0]),(e.in||[0,0])[1]),i.uLn4.value.set((e.edge||[0,.1])[1],...e.ray||[0,0],0)}var xp=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,Au=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],Su=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],dp=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],pp=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],LM=i=>i.toFixed(4),Rr=(i,t,e,n)=>`const vec${n-e} ${i}[${t.length}]=vec${n-e}[${t.length}](${t.map(s=>`vec${n-e}(${s.slice(e,n).map(LM).join(",")})`).join(",")});`,DM=`${Rr("LA",Au,0,3)}${Rr("LB",Au,3,6)}${Rr("RA",Su,0,3)}${Rr("RB",Su,3,6)}${Rr("FO",dp,0,4)}${Rr("PA",pp,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${Au.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${Su.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${dp.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${pp.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,BM=`${Mi}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uGap,uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${xp}
${DM}
float gs(float x,float w){x/=w;return exp(-x*x);}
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
vec3 tint=vec3(.78,.86,1.0),gloss=vec3(0.);
if(hair>.5){ // \u5149\u306E\u99C5\u4F1D\u306E\u9AEA\uFF1A\u5E73\u3089\u306A1\u8272\u306B\u3001\u7D30\u3044\u6BDB\u306E\u3080\u3089\u30923\u3064\u91CD\u306D\u3001\u3064\u3084\u306F1\u672C\u306E\u5E2F\u3002\u5E2F\u306E\u9AD8\u3055\u306F\u3001\u982D\u306E\u4E38\u307F\u3068\u898B\u308B\u5411\u304D\u3067\u304D\u307E\u308B
 float u=vU.x*uTuft,fw=fwidth(u),g=dot(b,vec3(.3,.55,.15));vec3 a3=smoothstep(vec3(.8),vec3(.2),fw*vec3(9.,24.,54.));float st=mix(.5,nz(u*9.),a3.x)*.45+mix(.5,nz(u*24.+7.),a3.y)*.35+mix(.5,nz(u*54.),a3.z)*.2;
 vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),ax3=normalize(mix(vec3(0.,1.,0.),up,.35)),nh=normalize(mix(n,normalize(vHc),.75*smoothstep(1.33,1.39,vH.y))),T=normalize(ax3-nh*dot(ax3,nh)+1e-4),Hh=normalize(v+up*.60+rt*.10);
 // \u3064\u3084\uFF1A\u5927\u304D\u3044\u675F\u3054\u3068\u306B\u9AD8\u3055\u3068\u592A\u3055\u3092\u5909\u3048\u3001\u4E0B\u306E\u7AEF\u3060\u3051\u3092\u7D30\u304F\u3068\u304C\u3089\u305B\u308B
 float cl=nz(u*2.6+3.),k=dot(normalize(T+nh*((cl-.5)*.30+(st-.5)*.05)),Hh),pk=mix(.4,pow(nz(u*15.+5.),1.6),smoothstep(.9,.3,fw*15.)),wd=.045+.075*nz(u*2.6+11.),e0=.012,sp=smoothstep(-wd*(.35+2.1*pk),-wd*(.35+2.1*pk)+.05,-k)*smoothstep(wd*.55,wd*.55-e0,-k)*(1.-rift);
 lit=smoothstep(-.05,.10,d+.16+(st-.5)*.22)*mix(1.,sh,.7);b=uCast*(.84+.34*g)*(.78+.46*st);b=mix(b,b*1.05+.028,smoothstep(0.,.8,d));b*=mix(vec3(1.),vec3(.60,.62,.74),rift*.75)*(.86+.28*cl);b=mix(b,uTip*(.72+.5*st),max(vS.r*.62,vS.g*.75));
 b*=mix(vec3(1.),vec3(.62,.62,.72),max(vS.g,smoothstep(.0,-.7,m.y)*.55));b=mix(b,uShine,sp*(.34+.18*st)*(.35+.65*lit)*(1.-vS.g));b=mix(b,uShine*.42,pow(1.-nv,2.6)*.38);tint=vec3(.76,.80,.94);}
if(skin>.5){tint=mix(vec3(1.10,.97,.95),vec3(1.03,.955,.975),head)*uSkSh;
 // \u306F\u3060\uFF1A\u8272\u3042\u3044\uFF08uSkin\uFF09\u3001\u65E5\u3084\u3051\uFF08\u3044\u3064\u3082\u306E\u904B\u52D5\u7740\u304B\u3089\u51FA\u3066\u3044\u308B\u6240\u3060\u3051\uFF09\u3001\u305D\u3070\u304B\u3059\u3001\u8D64\u307F
 float out1=max(max(smoothstep(.212,.222,ax),smoothstep(1.285,1.30,q0.y)*step(ax,.12)),smoothstep(.146,.152,q0.y)*smoothstep(.675,.665,q0.y)*step(ax,.2));b*=uSkin*mix(vec3(1.),vec3(.93,.83,.76),uMark.x*out1);vec3 deep=vec3(.93,.76,.76);
 b*=1.+bump*.55;b=mix(b,b*vec3(.90,.76,.75),cave*.45);b*=mix(vec3(1.),vec3(1.,.91,.895),smoothstep(.5,1.,1.-nv)*.6);
 if(head<.5){float jw=q0.y-1.336-ax*.12,ao=smoothstep(-.05,0.,jw)*step(ax,.07)*.35*step(1.26,q0.y);if(uWear>.5)ao=max(ao,max(smoothstep(.618,.672,q0.y)*step(ax,.2)*step(q0.y,.70)*.65,smoothstep(.268,.218,ax)*step(.19,ax)*step(1.1,q0.y)*.6));b*=mix(vec3(1.),vec3(.93,.80,.82),ao);}
 if(head>.5&&vB.z>-.2){float x=vH.x,y=vH.y,a=abs(x),s=vSb.x<0.?-1.:1.;
  // \u9854\u306E\u6DF1\u307F\uFF1A\u9F3B\u3059\u3058\u306E\u6A2A\u3001\u76EE\u306E\u304F\u307C\u307F\u3001\u307B\u304A\u306E\u4E0B\u3001\u304F\u3061\u3073\u308B\u306E\u4E0B\u3001\u751F\u3048\u304E\u308F\u3092\u3001\u3046\u3059\u3044\u8D64\u307F\u3067\u91CD\u306D\u308B
  float k=gs(x+s*.0050,.0036)*smoothstep(1.403,1.410,y)*smoothstep(1.446,1.424,y)*.30+gs(x,.0062)*gs(y-1.4003,.0020)*.55+gs(a-.0165,.0062)*gs(y-1.4495,.0075)*.38+gs(a-.036,.015)*gs(y-1.4262,.0016)*.32+gs((y-1.388)-(a-.050)*.7,.018)*smoothstep(.022,.062,a)*(x*s<0.?.20:.10)+gs(x,.0095)*gs(y-uAtF.x+.0102,.0021)*.55+smoothstep(1.476,1.512,y)*.30+gs(a-.0325,.017)*gs(y-1.4665,.0045)*.30;
  b*=mix(vec3(1.),deep,min(k,1.)*(1.-ud));b*=mix(vec3(1.),vec3(.93,.80,.82),ud*.35);
  gloss+=vec3(1.,.97,.95)*(gs(x-s*.0010,.0016)*smoothstep(1.411,1.417,y)*smoothstep(1.436,1.426,y)*.055+gs(x-s*.0016,.0022)*gs(y-1.4092,.0017)*.085+gs(a-.050,.0095)*gs(y-1.4262,.0052)*.050+gs(x,.0075)*gs(y-1.3640,.0036)*.035+gs(x,.020)*gs(y-1.478,.010)*.03);
  if(uMark.y>0.){vec2 g=vec2(x+y*.31,y-x*.27)/.0029,c=floor(g);float rr=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453),z=exp(-pow((a-.026)/.024,2.)-pow((y-uAtF.w+.002)/.0085,2.));vec2 o=vec2(fract(rr*91.7),fract(rr*37.3))*.56+.22;b*=mix(vec3(1.),vec3(.80,.62,.52),uMark.y*smoothstep(.10+.16*fract(rr*13.7),.04,length(fract(g)-o))*step(1.-z*.5,rr)*.75);}
  {vec2 m1=vec2(x,y)-uMole.xy,m2=vec2(x,y)-uMole.zw;b=mix(b,b*vec3(.42,.28,.26),smoothstep(.00125,.0008,min(length(m1),length(m2)*1.15)));}
  vec2 q=vec2(a-.047,y-uAtF.w);float bl=exp(-dot(q/vec2(.0145,.0080),q/vec2(.0145,.0080)));b*=mix(vec3(1.),uChk.rgb/max(uChk.r,.01),min(1.,bl*(uChk.a+uMark.z)));
  float ly=y-uAtF.x+x*x*-6.,lx=x/(uAtF.y*1.02),up2=.0040*(1.-lx*lx)*(1.-.28*exp(-lx*lx*30.)),dn2=.0056*(1.-lx*lx),lp=step(abs(lx),1.)*(ly>0.?smoothstep(up2,up2*.55,ly):smoothstep(dn2,dn2*.6,-ly));lp*=step(.35,b.r/uSkin.r)*step(.3,b.g/uSkin.g);b=mix(b,b*uLipC.rgb*1.12,lp*uLipC.a);b=mix(b,b*vec3(.92,.78,.78),lp*step(0.,ly)*.45);gloss+=vec3(.27)*uSkin.g*uSkin.g*(.35+uLipC.a)*exp(-pow((x-s*.002)/.0040,2.)-pow((ly+.0030)/.0009,2.));
  if(uFold.x>0.&&uGap>0.){float u=(a-.04475)/.02178,t=u*.5+.5,yf=uFold.x+u*(uFold.y+u*(uFold.z+u*uFold.w))+.0088*uGap*(.62+.5*sin(min(1.,max(t,0.)*1.05)*2.51)),w=.00030+.00034*sin(clamp(t,0.,1.)*3.1416);b=mix(b,b*vec3(.60,.40,.38),smoothstep(w+.0003,w-.0001,abs(y-yf))*smoothstep(-.02,.22,t)*smoothstep(1.10,.88,t)*(1.-smoothstep(.15,.75,uMo.x/.03))*.85);}
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*smoothstep(1.,.2,dot(e,e)));}}
if(cloth>.5){b*=1.+bump*.5;if(uWear>.5){float ao=smoothstep(.845,.8949,q0.y)*step(q0.y,.8949)*step(.6,q0.y)*.6+smoothstep(1.21,1.15,q0.y)*smoothstep(1.03,1.13,q0.y)*smoothstep(.085,.118,ax)*step(ax,.2)*.35;b*=mix(vec3(1.),vec3(.66,.72,.88),ao);}}
if(mouth>.5){ // \u53E3\u306E\u4E2D\uFF1A\u5965\u306F\u6697\u304F\u3001\u4E0A\u306E\u6B6F\u304C\u5C11\u3057\u898B\u3048\u308B
 float w=clamp(vMo.y,0.,1.);b=mix(vec3(.42,.13,.14),vec3(.86,.42,.40),smoothstep(-.0035,-.0105,vMo.z));b=mix(b,vec3(.98,.97,.96),step(.4,w)*smoothstep(-.0037+vMo.x*vMo.x*10.,-.0031+vMo.x*vMo.x*10.,vMo.z)*step(abs(vMo.x),.0165));b=mix(uSkin*vec3(.74,.40,.37),b,uOpen);} // \u53E3\u3092\u3068\u3058\u3066\u3044\u308B\u6642\u306F\u3001\u304F\u3061\u3073\u308B\u306E\u5408\u308F\u305B\u76EE\u306E\u8272\u3060\u3051
vec3 L=amb+uSunC*.82+lamp,D=amb*.98+uSunC*.50+lamp*.9;if(skin>.5){lit=mix(lit,smoothstep(-.35,.75,d+(head>.5?.30:0.))*sh,.45);lit=mix(lit,.10,ud);b=mix(b,min(vec3(1.),uSkin)*vec3(1.,.972,.955),.20)*vec3(1.,.985,.975);{vec3 hv=normalize(uSun+v);float h=max(0.,dot(n,hv));gloss=gloss*(.35+.65*uMark.w)+vec3(1.,.96,.92)*(max(0.,uMark.w-1.)*(.10*pow(h,14.)+.07*pow(h,60.))*(1.-ud));}}vec3 c=b*mix(D*tint,L,lit);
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
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function vp(i,t,e,n,s,r=.5){let a=mp[i],o={uFold:{value:new Qt(...a.fold||[0,0,0,0])},uSeam:{value:new Qt(...a.seam||[0,0,0,0])},uGap:{value:a.gap??1},uOpen:{value:0},uGrip:{value:0},uFig:hp(i),uCast:{value:Is(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new st(1,1,1)},uSkSh:{value:new st(1,1,1)},uMole:{value:new Qt(9,9,9,9)},uMark:{value:new Qt},uLn0:{value:new Qt},uLn1:{value:new Qt},uLn2:{value:new Qt},uLn3:{value:new Qt},uLn4:{value:new Qt(.1,0,0,0)},uTip:{value:Is(a.tip)},uShine:{value:Is(a.shine)},uGaze:{value:new st},uFace:{value:new Qt},uLipC:{value:new Qt},uChk:{value:new Qt},uLid:{value:new Qt},uAtF:{value:new Qt(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};Tu(o,i,"bare"),Eu(o,i),Ru(o,"none");let c=`uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}
`,l=f=>f.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+(");return{mat:new _e({uniforms:Object.assign({},t.uniforms,pe,e,o),side:he,fragmentShader:BM,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;`+yp(l(t.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${a.lipY.toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:o}}var NM=up+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,yp=i=>i.replace("vec3 place(){",NM+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function Mp(i,t){let e=i.attributes.glow,n=[];for(let a=0;a<e.count;a+=3){let o=e.getX(a);o>.06&&o<.1&&n.push(a,a+1,a+2)}let s=new Ne;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new de(s,new _e({uniforms:t.mat.uniforms,side:he,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+t.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+t.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function _p(i,t,e,n=1,s={}){let r=i.material,a=new de(i.geometry,new _e({side:Le,uniforms:Object.assign({},r.uniforms,pe,t,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+yp(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${e.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${Mi}${xp}uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var Tp=window.LightJoints,Cu=window.LightGait,Cr=window.LightStride,FM=window.LightStand,mc=window.LightWeight,Ls=window.LightPeople,Du=window.TriCore,oi=window.TriBike,Da=window.TriSwim,Na=window.TriBody,Yn=window.TriMuscle,UM={...Hd,...Jd},zM={...Gd,...Kd},OM={...Vd,...Zd},{clamp:Nn,mix:vc,ss:Pu,soft:w3,sub:Ba,add:Iu,len:gc,reach:kM,norm:wp,lerp:bp}=Du,HM={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...jd},Ap=[["L","left",1],["R","right",-1]],Lu=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s in t){let r=i[s],a=t[s];n[s]=r==null?a:typeof a=="number"?vc(r,a,e):a.map((o,c)=>vc(r[c],o,e))}return n};Ls.TABLE.asa=Ls.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in cc)Ls.TABLE[i]={body:{...cc[i]},...Qd[i]},Na.MADE[i]=qd[i];var Bu=i=>Object.assign({},Ls.get(i,"body"),Na.BASE,Na.MADE[i]);function Sp(i,t){let e=Object.assign(Bu(i),t||{});return Object.assign(Ls.TABLE[i].body,e,Na.girths(e)),Na.body(e)}async function Ep(i){let t=await Fd(i),e={};for(let n of t.ids)e[n]=Sp(n);return{ids:t.ids,body:n=>e[n],flesh:Bu,shape:(n,s)=>e[n]=Sp(n,s),make:n=>qM(t,n,e[n])}}var GM=(i,t,e,n,s,r)=>{if(!hc[i])return FM.joints(i==="asa"?"rina":i,t,e,n);let a=Ls.sway(r&&xu[i]?Object.assign({},hc[i],xu[i]):hc[i],i,n),o=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*e],br:.25*e});if(s){let c=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,l=s.f.shrug;o.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*l],o.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],o.pdrop=a.pdrop*(1+.25*c),o.hy=a.hy+s.hx,o.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let h of r?["aL","fL"]:["aL","aR","fL","fR"])o[h]=[a[h][0]*(1+.05*s.breath-.35*l),a[h][1],a[h][2]+.012*c+(h[0]==="f"?.12:.05)*l]}return Tp.joints({q:o,yaw:t,bank:0},[0,0,0])},VM=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,WM=`${Mi}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Ee?"":`{${VM}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,xc=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],XM=i=>{i=Nn(i,2,6.5);let t=0;for(;t<xc.length-2&&i>xc[t+1][0];)t++;let[e,n]=xc[t],[s,r]=xc[t+1];return Math.min(1,vc(n,r,(i-e)/(s-e))/Cr.stepLen(i))},YM=i=>(i.aR=wp(bp(i.aR,[-.34,-.9,-.26],.68)),i.fR=wp(bp(i.fR,[-.16,-.3,.94],.68)),i);function qM(i,t,e){let n=i.make(t),s=n.h,r=new Be,a=new Float32Array(Yn.N*2),o={uInk:{value:new ne(1,1,1)},uBg:pe.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new ne(1,.36,.12)},uAct:{value:a}},c=Bu(t),l=n.body.geometry.toNonIndexed(),h=l.attributes.position,f=h.count,u=l.attributes.si.array,m=l.attributes.sw.array,p=l.attributes.normal.array,y=l.attributes.mu.array,x=n.U.uLo.value,d=n.U.uSz.value,_=new Float32Array(f*3);for(let I=0;I<f;I++){let H=0;for(let rt=1;rt<4;rt++)m[I*4+rt]>m[I*4+H]&&(H=rt);let q=x.x+h.getX(I)*d.x,K=x.y+h.getY(I)*d.y,V=x.z+h.getZ(I)*d.z,$=l.attributes.sway.array[I]>0,[j,et]=$?[0,0]:Yn.where(q,K,V,p[I*3+2]/127,p[I*3+1]/127,wi[u[I*4+H]]);_[I*3]=I%3,_[I*3+1]=j+(q<0?Yn.N:0),_[I*3+2]=et,j===8&&et>0&&(y[I*4]=(q>0?0:4)+3,y[I*4+1]=Math.round(et*127))}l.setAttribute("cm",new Ge(_,3)),l.deleteAttribute("line");let D=n.body.material,S=gp(t)?vp(t,D,o,Yn.N*2,Tr[t]||.9,Nn(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,P=S?S.mat:new _e({uniforms:Object.assign({},D.uniforms,pe,o),side:he,fragmentShader:WM,vertexShader:`attribute vec3 cm;uniform float uAct[${Yn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+D.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Tr[t]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Tr[t]?".036":".055")+",q.z)*step("+(Tr[t]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),A=new de(l,P);A.frustumCulled=!1,r.add(A),S&&r.add(_p(n.line,{},Tr[t]||.9,S.U.uNape.value,S.U),Mp(l,S));let v=S?cp(t,t.charCodeAt(0)+t.length):null,E={color:new ne(1,1,1)},O=new wr(tp);r.add(O.mesh),O.mesh.visible=!1;let k=new ne,X=Cu.create({},s),Y=Cr.create(UM[t]||{},s),Q=mc.create(HM[t],Ls.get(t,"wear")),Z=Yn.create(),N=oi.create(zM[t],s),g=Da.create(OM[t],s),b=Y.st.len||1;Cr.stand(Y,0),Cr.go(Y);let R=0,C=2,z="",F=0,U={k:0},B=new st,M=I=>n.bone(I,B).toArray(),w=(I,H,q)=>Tp.joints({q:I,yaw:H,lo:I.lo,bank:-(q||0)},[0,0,0]),L=cc[t]?3:2;function T(I,H,q,K){let V=Iu(H,I.hiL.map((et,rt)=>(et+I.hiR[rt])/2*s)),$={dt:0,bb:q.bb,wind:q.wind,lid:q.lid,blink:q.blink,smile:q.smile},j=H;for(let et=0,rt=K?L:1;et<rt;et++){n.set(I,j,$);let ct=M("leftUpperLeg"),at=M("rightUpperLeg");if(j=j.map((xt,ft)=>xt+V[ft]-(ct[ft]+at[ft])/2),K)for(let[xt,ft]of Ap){let yt=M(ft+"UpperArm"),Lt=M(ft+"LowerArm"),Bt=M(ft+"Hand"),tt=V.map((ae,Gt)=>ae-(ct[Gt]+at[Gt])/2),bt=Iu(yt,tt),Tt=Ba(I["el"+xt],I["sh"+xt]),[kt,vt]=kM(bt,K[xt],gc(Ba(Lt,yt)),gc(Ba(Bt,Lt)),Tt);I["el"+xt]=Iu(I["sh"+xt],kt,.25),I["fd"+xt]=vt}}return n.set(I,j,q),j}{let I=[0,1].map(H=>{let q=oi.create({},s);for(let rt=0;rt<90;rt++)oi.step(q,{v:9,lean:H},.05);let K=oi.body(q,oi.pose(q),{unit:1,at:[0,0,0]});T(K,[0,0,0],{dt:0});let V=M("leftUpperArm"),$=M("rightUpperArm"),j=M("leftLowerArm"),et=M("leftHand");return{sh:[(V[0]-$[0])/2/s,((V[1]+$[1])/2-oi.GEOM.bb)/s,(V[2]+$[2])/2/s],ua:gc(Ba(j,V))/s,fa:gc(Ba(et,j))/s}});oi.tune(N,I[0].sh,I[1].sh,I[0].ua,I[0].fa)}return{id:t,root:r,look:o,bikeMat:E,dressy:!!S,makeup:I=>S&&Tu(S.U,t,I),skin:I=>S&&Eu(S.U,t,I),lens:I=>S&&Ru(S.U,I),body:e,act:Z.act,bike:N,run:Y,get hit(){return z},get stroke(){return g.ph},head:()=>n.bone("head"),bone:I=>n.bone(I),set(I,H,q){z="";let K=I.yaw,V=Math.sin(K),$=Math.cos(K),j=[I.x,I.y,I.z];R+=((I.air?1:0)-R)*(1-Math.exp(-q/.07)),(C-=q)<-.14&&(C=2+Math.random()*3);let et={dt:q,wind:[0,0,0],blink:C<0?1:0,lid:C<0?1:0,smile:I.joy?.7:.15,mouth:0,ef:0};if(O.mesh.visible=I.mode==="bike"&&!I.ride,v){let rt=null;if(I.look){let Lt=n.bone("head",B),Bt=I.look[0]-Lt.x,tt=I.look[1]-Lt.y-.06,bt=I.look[2]-Lt.z,Tt=Math.atan2(Bt*Math.cos(K)-bt*Math.sin(K),Bt*Math.sin(K)+bt*Math.cos(K));rt=[Nn(Tt,-.95,.95),Nn(Math.atan2(tt,Math.hypot(Bt,bt)),-.4,.4)]}let ct=v.step(q,I.feel,rt,I.v>.5?1:0),at=ct.f,xt=S.U;et.blink=et.lid=Math.max(ct.blink,.42*at.squint),et.smile=Math.max(ct.smile,I.joy?.85:0),et.bb=ct.breath*1.1;let ft=Nn((ct.x-ct.hx)*1.5,-1,1),yt=Nn((ct.y-ct.hy)*2.4,-1,1);xt.uGrip.value=I.hold?1:0,xt.uOpen.value=Nn((et.smile-.3)*4,0,1),xt.uGaze.value.set(.0046*ft,.003*yt,-.007*Nn(et.blink*2-1,0,1)),xt.uFace.value.set(at.brow-.35*at.squint+.06*ct.breath,at.knit+.3*at.squint,at.squint+.5*et.smile,at.sad)}if(I.ride){let rt=I.go||0;et.wind=[-V*rt*.035,.012*rt,-$*rt*.035],I.ride.kind==="scooter"?T(sp(Du,s,I),j,et,I.ride.hands):T(rp(Du,s,I),j,et),Yn.rest(Z,q)}else if(I.mode==="bike"){let rt=Math.tan(Nn(I.tilt||0,-1,1)),ct=!I.coast&&!I.air&&!I.dash&&rt>(U.k>.5?.04:.08)&&I.v<9&&I.v>.8?1:0;U.k=ct,oi.step(N,{v:I.v,lean:I.dash?1:0,stand:ct,coast:I.coast,air:I.air},q);let at=oi.pose(N),xt={yaw:K,bank:I.bank||0,slope:rt},ft=oi.body(N,at,{unit:1,at:[0,0,0],...xt}),yt=oi.parts(N,{at:j,...xt});et.wind=[-V*I.v*.035,.012*I.v,-$*I.v*.035],T(ft,j,et,{L:yt.wristL,R:yt.wristR}),Yn.rest(Z,q);let Lt=E.color.getRGB(k,He).toArray(),Bt=o.uInk.value.toArray();O.begin(),ep(O,yt,0,Lt,Bt.map((tt,bt)=>vc(tt,Lt[bt],.45)),!Ee),O.end()}else if(I.mode==="swim"){let rt=Math.sin(H*1.7)*.05;I.dash&&!g.one&&g.push<.6&&Da.pull(g),Da.step(g,{v:I.v,under:I.surf?0:1,push:I.dash?1:Nn(I.v/3.4,0,.85)},q);let ct=Pu(g.sp),at=Da.body(g,Da.pose(g,{}),{unit:1,at:[0,0,0],yaw:K,pitch:I.pitch||0,bank:I.bank||0});g.hit&&I.surf&&(z=g.hit),et.wind=[-V*I.v*.05+$*rt,.07*(1-ct)-(I.vy||0)*.05,-$*I.v*.05-V*rt],T(at,j,et),Yn.rest(Z,q)}else{let rt=I.v,ct=Pu((rt-1.9)/.9),at=q?(rt-F)/q:0;F=rt,Cu.step(X,Math.min(rt,2.4),q,I.slope||0),Y.st.len=b*XM(Math.max(rt,2.2)),Cr.step(Y,{v:Math.max(rt,2.2),a:Nn(I.acc==null?at:I.acc,-5,5),slope:I.slope||0},q),!I.air&&rt>.4&&(z=rt>2.2?Y.hit:X.hit);let xt=I.hold?YM:Bt=>Bt,ft=ct<1?w(xt(Cu.pose(X,Math.sin(H*1.7)*.4)),K):null;if(ct>0){let Bt=Cr.pose(Y,{dig:Nn((rt-4.5)/3.5,0,.55)});I.air&&(Y.load=0),mc.body(Q,Y,Bt,q);let tt=w(xt(Bt),K,I.bank);ft=ft?Lu(ft,tt,ct):tt}let yt=Nn(1-rt/.5,0,1);yt>0&&(ft=Lu(ft,GM(t,K,Math.sin(H*1.7),H,v,I.hold),yt)),R>.01&&(ft=Lu(ft,w(dc(I.vy||0,H),K),Pu(R))),I.air||ct<=0?Yn.rest(Z,q):Yn.step(Z,Y,q,{acc:I.acc||0,slope:I.slope||0});let Lt=Y.v;Y.v=rt/s,mc.soft(Q,Y,ft,K,q),Y.v=Lt,Ap.forEach(([Bt],tt)=>{let bt=Z.act[Bt],Tt=Q.mu,kt=mc.P.bulge;Tt[tt*4][0]=kt[0]*bt[1]*c.muL,Tt[tt*4+1][0]=kt[1]*bt[2]*c.muL,Tt[tt*4+2][0]=kt[2]*bt[3]*c.muL,Tt[tt*4+3][0]=.006*bt[8]*c.muU}),et.weight=Q,n.set(ft,j,et)}this.lid=et.lid,a.set(Z.act.L,0),a.set(Z.act.R,Yn.N)}}}var as=(i,t,e)=>Math.max(t,Math.min(e,i));function Rp(i,t,e,n,s,r){let a=Math.round((e-i)/s)+1,o=Math.round((n-t)/s)+1,c=new Float32Array(a*o);for(let f=0;f<o;f++)for(let u=0;u<a;u++)c[f*a+u]=r(i+u*s,t+f*s);let l=(f,u)=>{let m=as((f-i)/s,0,a-1.001),p=as((u-t)/s,0,o-1.001),y=m|0,x=p|0,d=m-y,_=p-x,D=x*a+y,S=c[D],P=c[D+1],A=c[D+a],v=c[D+a+1];return d+_<1?S+(P-S)*d+(A-S)*_:v+(A-v)*(1-d)+(P-v)*(1-_)},h={x0:i,z0:t,step:s,nx:a,nz:o,h:c,at:l};return l.field=h,h}function Cp(i){let t={g:i.g,drag:i.drag||0,at:i.at,solids:[],props:[],grid:new Map},e=(a,o,c,l)=>{let h=t.seen=(t.seen||0)+1;for(let f=Math.floor((a-c)/8);f<=Math.floor((a+c)/8);f++)for(let u=Math.floor((o-c)/8);u<=Math.floor((o+c)/8);u++)for(let m of t.grid.get(f+","+u)||[])m.seen!==h&&(m.seen=h,l(m))};t.solid=a=>{a.c=Math.cos(a.yaw||0),a.s=Math.sin(a.yaw||0);let o=a.r||Math.hypot(a.hx,a.hz);for(let c=Math.floor((a.x-o)/8);c<=Math.floor((a.x+o)/8);c++)for(let l=Math.floor((a.z-o)/8);l<=Math.floor((a.z+o)/8);l++){let h=c+","+l;t.grid.has(h)||t.grid.set(h,[]),t.grid.get(h).push(a)}return t.solids.push(a),a};let n=(a,o,c)=>{let l=o-a.x,h=c-a.z;return[l*a.c-h*a.s,l*a.s+h*a.c]},s=(a,o,c)=>[a.x+o*a.c+c*a.s,a.z-o*a.s+c*a.c],r=(a,o)=>a.y1+(a.slope?a.slope*as((o+a.hz)/(2*a.hz),0,1):0);return t.floor=(a,o,c,l)=>{let h=t.at(a,o),f=null;return e(a,o,.1,u=>{let m;if(u.r){if(Math.hypot(a-u.x,o-u.z)>u.r)return;m=u.y1}else{let[p,y]=n(u,a,o);if(Math.abs(p)>u.hx||Math.abs(y)>u.hz)return;m=r(u,y)}m>h&&m<=c+(l??.42)&&(h=m,f=u)}),t.on=f,h},t.push=(a,o,c,l)=>{let h=null,f=a.y+(l??.42),u=a.y+c;for(let m=0;m<2;m++)e(a.x,a.z,o+.1,p=>{if(p.r){if(p.y1<=f||p.y0>=u)return;let E=a.x-p.x,O=a.z-p.z,k=Math.hypot(E,O)||1e-4,X=p.r+o-k;X>0&&(a.x+=E/k*X,a.z+=O/k*X,h=[E/k,O/k]);return}let[y,x]=n(p,a.x,a.z);if(r(p,x)<=f||p.y0>=u)return;let d=as(y,-p.hx,p.hx),_=as(x,-p.hz,p.hz),D=y-d,S=x-_,P=Math.hypot(D,S);if(P>=o)return;if(P<1e-5){let E=p.hx-Math.abs(y),O=p.hz-Math.abs(x);E<O?(D=Math.sign(y)||1,S=0,P=-E):(D=0,S=Math.sign(x)||1,P=-O)}else D/=P,S/=P;let[A,v]=s(p,y+D*(o-P),x+S*(o-P));a.x=A,a.z=v,h=[D*p.c+S*p.s,-D*p.s+S*p.c]});return h},t.clear=(a,o)=>{for(let l=2;l<=18;l++){let h=l/18,f=a[0]+(o[0]-a[0])*h,u=a[1]+(o[1]-a[1])*h,m=a[2]+(o[2]-a[2])*h,p=u<t.at(f,m)+.2;if(p||e(f,m,.25,y=>{if(!(y.thin||p)&&!(u<y.y0||u>y.y1+Math.max(0,y.slope||0)))if(y.r)Math.hypot(f-y.x,m-y.z)<y.r+.2&&(p=!0);else{let[x,d]=n(y,f,m);Math.abs(x)<y.hx+.2&&Math.abs(d)<y.hz+.2&&(p=!0)}}),p)return Math.max(.12,(l-1.4)/18)}return 1},t.box=(a,o,c,l,h,f,u,m)=>{let p=(u||0)/2,y=Object.assign({hx:l,hy:h,hz:f,c:[a,o+h,c],rot:[0,Math.sin(p),0,Math.cos(p)],fric:.5,bounce:.1,R:Math.hypot(l,h,f)},m);return y.mass==null&&(y.mass=y.cone?3.2*l*l*h/.0144:l*h*f*8*24),y.home={c:y.c.slice(),rot:y.rot.slice()},t.props.push(y),y},t.ball=(a,o,c,l,h)=>{let f=Object.assign({r:l,c:[a,o+l,c],rot:[0,0,0,1],fric:.7,bounce:.6,R:l},h);return f.mass==null&&(f.mass=4*Math.PI*l*l*1.2),f.home={c:f.c.slice(),rot:f.rot.slice()},t.props.push(f),f},t.movers=[],t.mover=a=>(t.movers.push(a),a),t.basis=a=>{let[o,c,l,h]=a.rot;return[[1-2*(c*c+l*l),2*(o*c+l*h),2*(o*l-c*h)],[2*(o*c-l*h),1-2*(o*o+l*l),2*(c*l+o*h)],[2*(o*l+c*h),2*(c*l-o*h),1-2*(o*o+c*c)],a.c]},t}function Pp(i,t){let e=i.length,n=i[0].length,s=[],r=(h,f,u,m,p)=>.5*(2*f+(u-h)*p+(2*h-5*f+4*u-m)*p*p+(3*f-h-3*u+m)*p*p*p),a=h=>t?i[(h+e)%e]:i[as(h,0,e-1)],o=0;for(let h=0;h<(t?e:e-1);h++)for(let f=0;f<16;f++){let u=[];for(let m=0;m<n;m++)u.push(r(a(h-1)[m],a(h)[m],a(h+1)[m],a(h+2)[m],f/16));s.push(u)}return s.push(a(t?0:e-1).slice()),s.forEach((h,f)=>{f&&(o+=Math.hypot(h[0]-s[f-1][0],h[1]-s[f-1][1])),h.s=o}),{S:s,L:o,at:h=>{h=as(h,0,o);let f=0,u=s.length-1;for(;u-f>1;){let y=f+u>>1;s[y].s<=h?f=y:u=y}let m=(h-s[f].s)/(s[u].s-s[f].s||1),p=s[f].map((y,x)=>y+(s[u][x]-y)*m);return p.yaw=Math.atan2(s[u][0]-s[f][0],s[u][1]-s[f][1]),p},near:(h,f)=>{let u=1e9,m=0,p=null;for(let y=1;y<s.length;y++){let x=s[y-1],d=s[y],_=d[0]-x[0],D=d[1]-x[1],S=_*_+D*D||1,P=as(((h-x[0])*_+(f-x[1])*D)/S,0,1),A=(h-x[0]-_*P)**2+(f-x[1]-D*P)**2;A<u&&(u=A,m=x.s+(d.s-x.s)*P,p=x.map((v,E)=>v+(d[E]-v)*P))}return{d:Math.sqrt(u),s:m,p}}}}var Fa=8,Ip=26,yc=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Lp(i,t,e,n=Ip){e=e||[];let s=new Map;i.forEach((p,y)=>{p.P=Pp(p.pts),p.P.S.forEach(x=>{x[2]=p.h?p.h(x[0],x[1]):t(x[0],x[1])});for(let x=1;x<p.P.S.length;x++){let d=p.P.S[x-1],_=p.P.S[x],D=S=>Math.floor(S/Fa);for(let S=D(Math.min(d[0],_[0])-n);S<=D(Math.max(d[0],_[0])+n);S++)for(let P=D(Math.min(d[1],_[1])-n);P<=D(Math.max(d[1],_[1])+n);P++){let A=S*4096+P,v=s.get(A);v?v.push(y,x):s.set(A,[y,x])}}});for(let p of e)p.h==null&&(p.h=t(p.x,p.z));let r=(p,y,x)=>p.r?Math.max(0,Math.hypot(y-p.x,x-p.z)-p.r):Math.hypot(Math.max(0,Math.abs(y-p.x)-p.hx),Math.max(0,Math.abs(x-p.z)-p.hz));function a(p,y){let x=s.get(Math.floor(p/Fa)*4096+Math.floor(y/Fa)),d=[];if(!x)return d;let _=-1,D=1e9,S=0,P=0,A=()=>{let v=i[_].P.S[S-1],E=i[_].P.S[S];d.push({r:i[_],d:Math.sqrt(D),s:v.s+(E.s-v.s)*P,h:v[2]+(E[2]-v[2])*P})};for(let v=0;v<x.length;v+=2){x[v]!==_&&(_>=0&&A(),_=x[v],D=1e9);let E=i[_].P.S,O=E[x[v+1]-1],k=E[x[v+1]],X=k[0]-O[0],Y=k[1]-O[1],Q=Math.max(0,Math.min(1,((p-O[0])*X+(y-O[1])*Y)/(X*X+Y*Y||1))),Z=p-O[0]-X*Q,N=y-O[1]-Y*Q,g=Z*Z+N*N;g<D&&(D=g,S=x[v+1],P=Q)}return _>=0&&A(),d}function o(p,y,x){let d=s.get(Math.floor(p/Fa)*4096+Math.floor(y/Fa));if(!d)return!0;for(let _=0;_<d.length;_+=2){let D=i[d[_]].P.S,S=D[d[_+1]-1],P=D[d[_+1]],A=P[0]-S[0],v=P[1]-S[1],E=Math.max(0,Math.min(1,((p-S[0])*A+(y-S[1])*v)/(A*A+v*v||1))),O=p-S[0]-A*E,k=y-S[1]-v*E;if(O*O+k*k<=x*x)return!1}return!0}function c(p,y){let x={d:99,r:null};for(let d of a(p,y))d.d-d.r.w<x.d&&(x={d:d.d-d.r.w,r:d.r,s:d.s,h:d.h});return x}function l(p,y,x,d,_){let D=0,S=0,P=99,A=(v,E)=>{let O=1/(v+.5)**3;D+=O,S+=O*E,P=Math.min(P,v)};for(let v of a(p,y))A(Math.max(0,v.d-v.r.w),v.h);for(let v of e){let E=r(v,p,y);E<Ip&&A(E,v.h)}return D?S/D+(x-S/D)*yc((P-d)/_):x}let h=(p,y)=>e.reduce((x,d)=>Math.min(x,r(d,p,y)),99),f=null;function u(){f=[],i.forEach((p,y)=>{if(p.rail)return;let x=Math.max(1,Math.round(p.P.L/7)),d=null;for(let _=0;_<=x;_++){let D=p.P.at(p.P.L*_/x),S={x:D[0],y:D[2],z:D[1],n:y,e:[]};d&&(S.e.push(d),d.e.push(S)),f.push(S),d=S}});for(let p=0;p<f.length;p++)for(let y=p+1;y<f.length;y++)f[p].n!==f[y].n&&Math.hypot(f[p].x-f[y].x,f[p].z-f[y].z)<5&&(f[p].e.push(f[y]),f[y].e.push(f[p]))}function m(p,y){f||u();let x=v=>f.reduce((E,O)=>Math.hypot(O.x-v[0],O.z-v[1])<Math.hypot(E.x-v[0],E.z-v[1])?O:E),d=x(p),_=x(y),D=new Map([[d,0]]),S=new Map,P=new Set([d]);for(;P.size;){let v=null;for(let E of P)(!v||D.get(E)<D.get(v))&&(v=E);if(P.delete(v),v===_)break;for(let E of v.e){let O=D.get(v)+Math.hypot(E.x-v.x,E.z-v.z);(!D.has(E)||O<D.get(E)-1e-6)&&(D.set(E,O),S.set(E,v),P.add(E))}}let A=[];for(let v=_;v;v=S.get(v))A.unshift([v.x,v.y,v.z]);return D.has(_)?A:null}return{roads:i,pads:e,around:a,clear:o,near:c,ground:l,pad:h,way:m,by:p=>i.find(y=>y.id===p).P}}var Nu=(i,t,e)=>{let n=i.at(t);return{x:n[0]+Math.cos(n.yaw)*e,z:n[1]-Math.sin(n.yaw)*e,y:n[2],yaw:n.yaw}};function Dp(){let i=[],t=(n,s)=>{let r=[],a=Math.cos(n.yaw),o=Math.sin(n.yaw);for(let c of[-1,-.33,.33,1])for(let l of[-1,-.33,.33,1]){let h=c*(n.hx+s),f=l*(n.hz+s);r.push([n.x+h*a+f*o,n.z-h*o+f*a])}return r},e=(n,[s,r],a)=>{let o=s-n.x,c=r-n.z,l=Math.cos(n.yaw),h=Math.sin(n.yaw);return Math.abs(o*l-c*h)<n.hx+a&&Math.abs(o*h+c*l)<n.hz+a};return{L:i,pts:t,take:n=>(n.yaw=n.yaw||0,i.push(n),n),free:(n,s)=>{n.yaw=n.yaw||0;let r=Math.hypot(n.hx,n.hz),a=t(n,0);return!i.some(o=>Math.hypot(o.x-n.x,o.z-n.z)<r+Math.hypot(o.hx,o.hz)+s&&(a.some(c=>e(o,c,s))||t(o,0).some(c=>e(n,c,s))))},at:(n,s,r)=>i.some(a=>e(a,[n,s],r||0))}}function Bp(i,t,e,n,s,r,a){let o=i.wire;i.wire=!0,a=a||{};let[c,l,h,f]=e,u=t.at,m=a.up==null?.03:a.up,p=(y,x)=>{let d=0;for(;d<y;){let _=a.max||3;for(;_>1;_--){if(d+_>y)continue;let v=x(d),E=x(d+_),O=!0;for(let k=1;k<_*2&&O;k++){let X=k/(_*2),Y=v[0]+(E[0]-v[0])*X,Q=v[1]+(E[1]-v[1])*X;(Math.abs(u(Y,Q)-(u(...v)+(u(...E)-u(...v))*X))>.05||!r(Y,Q,u(Y,Q)))&&(O=!1)}if(O)break}let D=x(d),S=x(d+_),P=[(D[0]+S[0])/2,(D[1]+S[1])/2],A=r(P[0],P[1],u(P[0],P[1]));A&&(_>1||r(...D,u(...D))&&r(...S,u(...S)))&&i.line([D[0],u(...D)+m,D[1]],[S[0],u(...S)+m,S[1]],A,a.g,a.w),d+=_}};if(!a.only||a.only==="x")for(let y=l;y<=f+.01;y+=n)p(Math.round((h-c)/s),x=>[c+x*s,y]);if(!a.only||a.only==="z")for(let y=c;y<=h+.01;y+=a.gapZ||n)p(Math.round((f-l)/s),x=>[y,l+x*s]);i.wire=o}function Np(i,t,e,n){let s=i.fc,r=(a,o)=>[t.x0+a*t.step,t.h[o*t.nx+a],t.z0+o*t.step];for(let a=0;a<t.nz-1;a++)for(let o=0;o<t.nx-1;o++)e&&!e(t.x0+(o+.5)*t.step,t.z0+(a+.5)*t.step)||(n&&(i.fc=n(t.x0+(o+.5)*t.step,t.z0+(a+.5)*t.step,t.h[a*t.nx+o])),i.tri(r(o,a),r(o,a+1),r(o+1,a)).tri(r(o+1,a),r(o,a+1),r(o+1,a+1)));i.fc=s}function Fp(i,t,e,n,s){let r=t.P.L,a=Math.ceil(r/n),o=4,c=(h,f)=>{let u=Nu(t.P,r*h/a,t.w*(f/o*2-1));return[u.x,e(u.x,u.z)+s,u.z]},l=Array.from({length:o+1},(h,f)=>c(0,f));for(let h=1;h<=a;h++){let f=Array.from({length:o+1},(u,m)=>c(h,m));for(let u=0;u<o;u++)i.quad(l[u],f[u],f[u+1],l[u+1]);l=f}for(let h of t.P.close?[]:[0,r]){let f=t.P.at(h),u=Math.max(2,Math.ceil(t.w/n)),m=(p,y)=>{let x=t.w*p/u,d=y*Math.PI/8,_=f[0]+Math.cos(d)*x,D=f[1]+Math.sin(d)*x;return[_,e(_,D)+s,D]};for(let p=0;p<u;p++)for(let y=0;y<16;y++)i.quad(m(p,y),m(p,y+1),m(p+1,y+1),m(p+1,y))}}var Up=(i,t)=>i.map(e=>Math.max(0,Math.min(1,e*(1+t))));var QM={night:{bg:"#111a38",top:"#060a1d",ink:"#8ea4d8",dim:"#40507f",road:"#aebde6",lamp:"#ffc878",warm:"#ff9f55",sea:"#3f6fae",leaf:"#4b7f8a",sand:"#8f8a9a",hero:"#ffe9d2",fog:.0105,day:0},dawn:{bg:"#fdeedb",top:"#9fcdf0",ink:"#5b628c",dim:"#b9aeb8",road:"#8f86a0",lamp:"#e8721a",warm:"#e8622c",sea:"#4f97c8",leaf:"#7fb487",sand:"#e6bf86",hero:"#3a3550",fog:.007,day:1}},zp=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,Array.isArray(e)?e.map(sn):sn(e)])),jM={night:zp({walls:["#66739f","#7b7396","#5f7c94","#857a92","#6d6f8c"],blocks:["#6c7aa2","#7f7d9a","#5b7190"],roofs:["#2f3a66","#51395c","#2b4d62","#3d3553"],awns:["#b0603f","#3f7a86","#a8843f"],road:"#54565f",path:"#706e78",line:"#cdd4ea",grass:"#35605a",yard:"#5a6077",bed:"#4a4660",sand:"#7a7282",sea:"#1d4276",tree:"#2f6f63",trunk:"#54465a",glass:"#26305a",light:"#ffd08a",sign:"#ffb765",door:"#4a3a58",metal:"#8794bd",wood:"#7a6474",stone:"#6d7395",train:"#8fa0c8",trainTop:"#56618c",hull:"#5d6d98",tire:"#141a36",white:"#eef2ff",torii:"#d0583a",space:"#0d1430"}),dawn:zp({walls:["#f3e4cf","#e2cdbd","#d5dbdc","#efd5ae","#e6dccd"],blocks:["#e4ddd2","#cfd3d9","#ddc7b4"],roofs:["#a9543f","#5c6a88","#7a584b","#4b7674"],awns:["#d9573a","#3f8a8c","#e0a43a"],road:"#8a8796",path:"#c9b89f",line:"#fffaf0",grass:"#97bd80",yard:"#d5c29f",bed:"#a4947f",sand:"#ecd09a",sea:"#5ba3cb",tree:"#5b9a62",trunk:"#8a6a54",glass:"#7e98ad",light:"#fff0c4",sign:"#f2a23c",door:"#7a4f3c",metal:"#868ca2",wood:"#ae8258",stone:"#bdb3ab",train:"#eef0ee",trainTop:"#a9b0b8",hull:"#f2efe6",tire:"#3a3a48",white:"#ffffff",torii:"#d8432a",space:"#4a4458"})},os=[[-120,21],[-40,19],[0,17],[42,15.4],[82,12.2],[106,8.6],[134,6],[172,3.8],[200,2.7],[214,2.2],[240,2]],Op=(i,t,e,n,s,r)=>s*Math.exp(-((i-e)**2+(t-n)**2)/(r*r)),JM=i=>{if(i<=os[0][0])return os[0][1];for(let t=1;t<os.length;t++)if(i<os[t][0]){let[e,n]=os[t-1],[s,r]=os[t];return n+(r-n)*(i-e)/(s-e)}return os[os.length-1][1]},kp=(i,t)=>{let e=0;for(let n=-2;n<=2;n++)e+=JM(t+n*7)/5;return e+Op(i,t,-150,18,15,44)+Op(i,t,246,268,6,24)},Fn=[-176,-76,276],Ua=i=>240+52*Math.exp(-(((i-246)/32)**2)),rn=222,ze=2.2,KM=[["main",3,[[0,0],[0,42],[16,82],[48,100],[84,106],[106,134],[100,172],[72,200],[60,232],[60,246]]],["ue",2.6,[[0,42],[-40,48],[-84,44],[-118,58]]],["naka",2.4,[[16,82],[-30,96],[-78,100],[-124,112]]],["gakko",2.4,[[-78,100],[-74,140],[-66,178],[-60,214],[-60,238]]],["eki",3,[[84,106],[128,96],[176,92],[220,98]]],["umi",3,[[-150,208],[-60,210],[10,209],[72,200],[120,206],[176,207],[234,209]]],["mise",3,[[100,172],[140,166],[180,158],[214,150]]],["higashi",2.4,[[220,98],[226,126],[214,150],[218,182],[234,209],[241,236],[246,262]]],["kita",2.6,[[0,0],[46,-10],[96,2],[140,40],[176,92]]],["nishi",2.4,[[-118,58],[-124,112],[-140,162],[-150,208]]],["nami",2.2,[[-66,178],[-20,166],[30,160],[100,172]]],["ura",2,[[-30,96],[-24,130],[-20,166],[10,209]]],["saka",2,[[48,100],[42,130],[30,160]]],["yoko",2.2,[[0,42],[50,40],[100,50],[140,40]]],["hoso",1.8,[[50,40],[48,100]]],["koen",1.8,[[-40,48],[-30,96]]],["ekimae",3,[[140,166],[146,206]]]];function Fu(i){let t=Object.fromEntries(Object.entries(QM[i?"dawn":"night"]).map(([M,w])=>[M,typeof w=="string"?sn(w):w])),e=Z0(11),n=new nn,s=new nn,r=!!i,a=t.S=jM[i?"dawn":"night"],o=[];t.light=r?{sun:[-.45,.5,.62],c:[.56,.47,.36],sky:[.66,.68,.76],gnd:[.5,.47,.46]}:{sun:[-.5,.72,.42],c:[.4,.43,.54],sky:[.5,.53,.68],gnd:[.3,.31,.44]};for(let M of[n,s])M.sur=new Map([[t.ink,a.metal],[t.dim,a.wood],[t.road,a.stone],[t.leaf,a.tree],[t.sea,a.hull],[t.sand,a.sand]]),M.trunk=a.trunk;let c=[{id:"school",x:-48,z:137,hx:15,hz:27},{id:"park",x:27,z:60,r:10},{id:"station",x:146,z:213,hx:24,hz:4},{id:"shrine",x:-150,z:16,r:9},{id:"fair",x:188,z:184,r:15},{id:"home",x:0,z:-6,r:5},{id:"cape",x:246,z:266,r:6}],l=Lp([...KM.map(([M,w,L])=>({id:M,w,pts:L})),{id:"rail",rail:1,w:2.4,pts:[[-184,rn],[50,rn],[284,rn]],h:()=>ze}],kp,c),h=l.by("main"),f=M=>c.find(w=>w.id===M),u=(M,w)=>Math.sin(M*.07+1.3)*Math.cos(w*.055)*1.1+Math.sin(M*.023-w*.031)*1.6,m=(M,w)=>15*yc((Math.max(-150-M,M-252,-48-w)-4)/44),p=Rp(-200,-100,300,305,2.5,(M,w)=>{let L=Ua(M),T=yc((w-L+12)/18),I=l.ground(M,w,kp(M,w)+u(M,w)*(1-T)+m(M,w),2.6,15);return I+(-1.4-I)*(w>L-12?T:0)}),y=p.at,x=Cp({g:9.8,drag:.02,at:y}),d=Dp(),_=(M,w,L,T)=>x.solid(Object.assign({yaw:0,y0:w,y1:L},M,T?{thin:1}:{})),D=(M,w)=>w>196?3:M>70?2:1,S=(M,w,L)=>[M,w??y(M,L),L],P=(M,w,L,T)=>we(M,y(M,w)+(T||0),w,L),A=(M,w,L)=>{let T=Nu(M,w,L);return T.y=y(T.x,T.z),T};Np(n,p,(M,w)=>y(M,w)>-1.3||w<Ua(M)+14,(M,w,L)=>{let T=l.near(M,w);return T.d<.6&&T.r.rail?a.bed:T.d<-1.6?a.road:L<1.5?a.sand:l.pad(M,w)<1?a.yard:Up(a.grass,.06*Math.sin(M*.11)*Math.cos(w*.13)+.05*Math.sin(L*1.3))}),Bp(n,p,[-200,-100,300,300],10,5,(M,w,L)=>L<-.6||l.near(M,w).d<1.6||l.pad(M,w)<.5?null:t.dim,{max:2});for(let M=0;M<40;M++)for(let w=0;w<14;w++){let L=-260+M*16,T=236+w*16;T<Ua(L)-26||(Ce(n,[[L,0,T],[L,0,T+16],[L+16,0,T+16],[L+16,0,T]],a.sea,7),!(T<Ua(L)-4)&&(n.wire=!0,n.line([L,0,T],[L+16,0,T],t.sea,7,.8),w<13&&n.line([L,0,T],[L,0,T+16],t.sea,7,.6),n.wire=!1))}let v=(M,w,L)=>l.around(M,w).every(T=>T.r===L||T.d>T.r.w-.1);n.fc=a.road;for(let M of l.roads)M.rail||Fp(n,M,y,2,.03);n.fc=null;for(let M of l.roads){if(M.rail)continue;let w=M.P.L,L=3;for(let T of[1,-1])for(let I=0;I<w-.1;I+=L){let H=A(M.P,I,M.w*T),q=A(M.P,Math.min(w,I+L),M.w*T);if(v((H.x+q.x)/2,(H.z+q.z)/2,M)){un(n,()=>n.line([H.x,H.y+.05,H.z],[q.x,q.y+.05,q.z],t.road,0,1.2));for(let[K,V]of[[0,.5],[.5,1]]){let $=j=>{let et=A(M.P,Math.min(w,I+L*j),(M.w-.22)*T);return[et.x,et.y+.07,et.z]};ns(n,$(K),$(V),.13,a.line)}}}if(M.w>=2.6)for(let T=1;T<w-2;T+=5){let I=A(M.P,T,0),H=A(M.P,T+2.4,0);v(I.x,I.z,M)&&v(H.x,H.z,M)&&(un(n,()=>n.line([I.x,I.y+.05,I.z],[H.x,H.y+.05,H.z],t.road,0,1)),ns(n,[I.x,I.y+.07,I.z],[H.x,H.y+.07,H.z],.14,a.line))}}let E=(M,w)=>{for(let L=0;L<6;L++){let T=[[-1.4,0],[1.4,0],[1.4,.5],[-1.4,.5]].map(([I,H])=>{let q=A(l.by(M),w+I,-2.7+L*.98+H);return[q.x,q.y+.08,q.z]});Ce(n,T,a.line),n.poly(T,t.road,!0,0,.9)}};for(let[M,w]of[["main",50],["main",128],["main",176],["eki",40],["eki",88],["umi",150],["umi",296],["mise",40],["mise",82],["ekimae",32]])E(M,w);for(let M of[rn-.55,rn+.55])for(let w=-184;w<284;w+=9)n.line([w,ze+.12,M],[w+9,ze+.12,M],t.ink,0,1.3),Fe(n,[w,ze+.08,M],[w+9,ze+.08,M],.06,a.metal);for(let M=-183;M<284;M+=1.5)un(s,()=>s.line([M,ze+.05,rn-1],[M,ze+.05,rn+1],t.dim,0,1.1)),ns(s,[M,ze+.06,rn-1],[M,ze+.06,rn+1],.24,a.wood);for(let[M,w]of[[-184,1],[284,-1]]){let L=we(M,ze,rn,0);Pe(n,L,-w*5,0,0,9,7.4,9,t.ink);let T=[];for(let I=0;I<=12;I++){let H=Math.PI*I/12;T.push(L(-w*.45,2.6+Math.sin(H)*2.6,-Math.cos(H)*2.6))}Ce(n,[L(-w*.45,0,-2.6),...T,L(-w*.45,0,2.6)],a.space),n.poly([L(-w*.45,0,-2.6),...T,L(-w*.45,0,2.6)],t.lamp,!1,0,1.4),_({x:M-w*5,z:rn,hx:4.5,hz:4.5},0,ze+7.4)}let O=[[60.6,3],[-60,2.4],[237.6,2.4]];for(let[M,w]of O)for(let L of[1,-1]){let T=M+L*(w+.7),I=rn-L*3.6,H=we(T,y(T,I),I,0);qe(n,H,0,0,0,.09,.09,3.2,5,t.ink);for(let q of[1,-1]){let K=H(-.55,2.6-q*.35,-L*.14),V=H(.55,2.6+q*.35,-L*.14);n.line(K,V,t.lamp,0,1.8),Fe(n,K,V,.07,t.lamp)}_({x:T,z:I,r:.14},y(T,I)-1,y(T,I)+3.2,1)}let k=52,X=M=>{let w=Math.floor(M/k),L=M-w*k,T=w%2?-1:1,I=et=>1-(1-et)**2,H=146,q=T>0?-206:306,K=T>0?306:-206,V=Math.abs(H-q)/13.5,$=Math.abs(K-H)/13.5,j;if(L<V)j=q+(H-q)*(L/V<.8?L/V*.8/.72:.8/.9+(1-.8/.9)*I((L/V-.8)/.2));else if(L<V+8)j=H;else if(L<V+8+$){let et=(L-V-8)/$;j=H+(K-H)*(et<.2?et*et/.36:(.04+.4*(et-.2))/.36)}else return null;return{x:j,dir:T}};x.mover&&x.mover(M=>{let w=X(M);return w&&{x:w.x,y:ze,z:rn,hx:17.4,hy:1.6,hz:1.4,yaw:0}});{let M=f("station").h,w=we(146,M,214.6,Math.PI),L={x:146,z:226.6,hx:26,hz:1.7};Sa(n,s,w,{w:15,d:5,fl:1,kind:0,g:3,rise:.8},t,e),_({x:146,z:214.6,hx:7.5,hz:2.5},M-1,M+3.2),d.take({x:146,z:213.5,hx:9,hz:4.5}),Bi(n,(I,H)=>w(I,4.1+H,2.68),.55,16,a.light,0,1),Ar(n,(I,H)=>w(I,4.1+H,2.7),.55,16,t.lamp,0,1.5),Fe(n,w(0,4.1,2.72),w(0,4.5,2.72),.025,a.space),Fe(n,w(0,4.1,2.72),w(.28,4.1,2.72),.03,a.space),n.line(w(0,4.1,2.7),w(0,4.5,2.7),t.lamp).line(w(0,4.1,2.7),w(.28,4.1,2.7),t.lamp);let T=we(L.x,ze-1,L.z,0);Pe(n,T,0,0,0,52,1.35,3.4,t.road),un(n,()=>n.line(T(-26,1.37,-1.2),T(26,1.37,-1.2),t.lamp,0,1.4)),ns(n,T(-26,1.38,-1.2),T(26,1.38,-1.2),.3,t.lamp),ns(n,T(-26,1.38,-1.66),T(26,1.38,-1.66),.08,a.line),_(L,ze-1.5,ze+.35);for(let I of[-20,-7,7,20])qe(n,T,I,1.35,1.1,.1,.1,3,5,t.ink),_({x:146+I,z:L.z+1.1,r:.14},ze,ze+3.4,1);Pe(n,T,0,4.35,.3,44,.2,3.4,t.ink);for(let I of[-13,0,13])iu(n,Es(T,I,1.35,1,Math.PI),t.ink),_({x:146+I,z:L.z+1,hx:.85,hz:.3},ze+.3,ze+.8)}{let M=f("school"),w=M.h,L=we(M.x-8,w,M.z,Math.PI/2);Sa(n,s,L,{w:42,d:8,fl:3,kind:3,g:1},t,e),_({x:M.x-8,z:M.z,hx:21,hz:4,yaw:Math.PI/2},w-1,w+9.2),Pe(n,L,0,9.2,0,5,3.4,5,t.ink),Bi(n,(T,I)=>L(T,11+I,2.54),1.1,20,a.light,0,1),Ar(n,(T,I)=>L(T,11+I,2.55),1.1,20,t.lamp,0,1.5),Fe(n,L(0,11,2.58),L(0,11.8,2.58),.05,a.space),Fe(n,L(0,11,2.58),L(-.5,10.8,2.58),.06,a.space),n.line(L(0,11,2.55),L(0,11.8,2.55),t.lamp,0,1.5).line(L(0,11,2.55),L(-.5,10.8,2.55),t.lamp,0,1.5);for(let T of[0,1]){let I=[];for(let H=0;H<40;H++){let q=H/40*6.2832,K=Math.cos(q),V=Math.sin(q);I.push([M.x+6.5+K*(5+T),w+.06,M.z+V*(5+T)+Math.sign(V)*12])}un(n,()=>n.poly(I,t.road,!0)),I.forEach((H,q)=>ns(n,H,I[(q+1)%40],.12,a.line))}for(let T of[1,-1]){let I=we(M.x+6.5,w,M.z+T*10,0);for(let H of[-1.6,1.6])Fe(n,I(H,0,0),I(H,2,0),.05,a.white,0,5),n.line(I(H,0,0),I(H,2,0),t.ink,0,1.4).line(I(H,2,0),I(H,0,T),t.dim),_({x:M.x+6.5+H,z:M.z+T*10,r:.08},w,w+2,1);Fe(n,I(-1.6,2,0),I(1.6,2,0),.05,a.white,0,5),n.line(I(-1.6,2,0),I(1.6,2,0),t.ink,0,1.4)}d.take({x:M.x,z:M.z,hx:16,hz:28})}{let M=f("park"),w=we(M.x,M.h,M.z,.5),L=(T,I,H,q,K,V)=>{let $=w(T,0,I);_({x:$[0],z:$[2],hx:H,hz:q,yaw:.5+(V||0)},M.h-.5,M.h+K)};ad(n,Es(w,-4.5,0,-2,.2),3,.8,t.warm),L(-4.5,-2,1.2,1.2,2.4,.2),od(n,Es(w,3.5,0,-5,0),t.ink,t.dim);for(let T of[1.3,5.7])for(let I of[-6,-4]){let H=w(T,0,I);_({x:H[0],z:H[2],r:.08},M.h,M.h+2,1)}ld(n,Es(w,4,0,2,0),t.lamp),L(4,1.7,.4,.4,2.1);{let T=w(4,0,3.5);x.solid({x:T[0],z:T[2],hx:.4,hz:1.5,yaw:.5+Math.PI,y0:M.h-.5,y1:M.h+.3,slope:1.7})}Bi(n,(T,I)=>w(-3+T,.09,4.5+I),2,18,a.sand),Ni(n,(T,I,H)=>w(-3+T,.08+H,4.5+I),1.95,2.15,.16,18,a.stone),Ar(n,(T,I)=>w(-3+T,.12,4.5+I),2,18,t.dim);for(let[T,I,H]of[[-8,3,1.9],[0,8,3.1]])iu(n,Es(w,T,0,I,H),t.ink),L(T,I,.85,.3,.46,H);d.take({x:M.x,z:M.z,hx:9.5,hz:9.5})}let Y=f("shrine"),Q=(()=>{let M=[-119,56],w=[Y.x+6,Y.z+9],L=[];for(let T=0;T<=10;T++){let I=T/10;L.push([M[0]+(w[0]-M[0])*I,M[1]+(w[1]-M[1])*I])}return L})();{let[M,w]=[Q[0],Q[10]],L=Math.atan2(w[0]-M[0],w[1]-M[1]),T=Math.hypot(w[0]-M[0],w[1]-M[1]),I=Math.cos(L),H=Math.sin(L),q=(V,$)=>{let j=M[0]+H*V+I*$,et=M[1]+I*V-H*$;return[j,y(j,et)+.06,et]};for(let V=3;V<T;V+=1.1){let $=Math.min(T,V+1.1),j=(rt,ct)=>[rt[0],rt[1]+ct,rt[2]];for(let[rt,ct]of[[-1.6,0],[0,1.6]])Ce(n,[q(V,rt),q(V,ct),q($,ct),q($,rt)],a.path),Ce(n,[j(q(V,rt),.03),j(q(V,ct),.03),j(q(V+.3,ct),.03),j(q(V+.3,rt),.03)],a.stone);let et=Math.round(V/1.1)%2?s:n;un(et,()=>et.line(q(V,-1.6),q(V,1.6),t.road,0,.9))}for(let V of[-1.6,1.6])for(let $=3;$<T;$+=2.5){let j=q($,V),et=q(Math.min(T,$+2.5),V);un(n,()=>n.line(j,et,t.road)),Fe(n,j,et,.12,a.stone)}for(let V=0;V<5;V++){let $=q(5+V*(T-7)/4,0),j=we($[0],$[1]-.2,$[2],L);fn(n,a.torii,()=>$0(n,j,1.25,t.warm,1));for(let et of[-2.12,2.12]){let rt=j(et,0,0);_({x:rt[0],z:rt[2],r:.22},rt[1]-1,rt[1]+4,1)}}d.take({x:(M[0]+w[0])/2,z:(M[1]+w[1])/2,hx:3.4,hz:T/2,yaw:L});let K=we(Y.x-2,Y.h,Y.z-4,L+Math.PI);Pe(n,K,0,0,0,7,.35,5.4,t.ink),_({x:Y.x-2,z:Y.z-4,hx:3.5,hz:2.7,yaw:L+Math.PI},Y.h-1,Y.h+.35),Sa(n,s,Es(K,0,.35,-.6,0),{w:5,d:3,fl:1,kind:0,g:1,rise:1.4},t,e);{let V=K(0,0,-.6);_({x:V[0],z:V[2],hx:2.5,hz:1.5,yaw:L+Math.PI},Y.h,Y.h+3.5)}d.take({x:Y.x,z:Y.z,hx:9,hz:9})}{let M=f("cape"),w=249,L=270,T=y(w,L),I=we(w,T-.3,L,0);for(let H=0;H<5;H++)qe(n,I,0,H*2.6,0,2.4-.18*H,2.22-.18*H,2.6,12,0,{fc:H%2?a.torii:a.white});qe(n,I,0,0,0,2.4,1.5,13,12,t.ink,{open:1});for(let H=1;H<5;H++)Ar(n,(q,K)=>I(q,H*2.6,K),2.4-.9*H/5,12,t.dim);qe(n,I,0,13,0,2.2,2.2,.3,12,t.ink),fn(n,a.light,()=>qe(n,I,0,13.3,0,1.1,1.1,2.2,8,t.lamp,{w:1.4}),1),qe(n,I,0,15.5,0,1.5,.05,1.3,8,t.ink),_({x:w,z:L,r:2.4},T-2,T+17),d.take({x:w,z:L,hx:5,hz:5})}let Z=f("fair"),N={x:Z.x,y:Z.h+17,z:Z.z,r:14.5};{let M=we(Z.x,Z.h,Z.z,0);for(let w of[-2.4,2.4])for(let L of[1,-1])Fe(n,M(L*6,0,w),M(0,17,w),.28,a.metal,0,6,.18),n.line(M(L*6,0,w),M(0,17,w),t.ink,0,1.6),_({x:Z.x+L*6,z:Z.z+w,r:.3},Z.h-1,Z.h+3,1);Fe(n,M(0,17,-2.6),M(0,17,2.6),.5,t.lamp,0,8),n.line(M(0,17,-2.4),M(0,17,2.4),t.lamp,0,2),Pe(n,M,0,0,0,5,.35,4,t.road),_({x:Z.x,z:Z.z,hx:2.5,hz:2},Z.h-1,Z.h+.35),d.take({x:Z.x,z:Z.z,hx:15,hz:12})}{let M={x:-92,z:239.5,hx:42,hz:10.5},w=we(M.x,0,243,0);Pe(n,w,0,-2.5,-3.5,84,4.2,21,t.road),_(M,-3,1.7);for(let T=-36;T<=36;T+=12)qe(n,w,T,1.7,6.2,.22,.3,.5,6,t.ink),_({x:M.x+T,z:249.2,r:.3},1.6,2.2,1);for(let[T,I]of[[-30,1.3],[-14,1],[4,1.15],[20,.9],[34,1.25]])rd(n,we(M.x+T,0,254.4+I,Math.PI/2),I,t,7);let L=we(-134,0,262,0);Pe(n,L,0,-2.5,0,4.4,4.2,38,t.ink),_({x:-134,z:262,hx:2.2,hz:19},-3,1.7),qe(n,L,0,1.7,16.5,.7,.45,3.4,8,t.warm,{w:1.3}),_({x:-134,z:278.5,r:.7},1,5.1),d.take({x:-92,z:240,hx:46,hz:12})}let g=312;{let w=g-229,L=we(60,0,229+w/2,0);Pe(n,L,0,1.1,0,6.4,.3,w,t.road),_({x:60,z:229+w/2,hx:3.2,hz:w/2},.9,1.4);for(let I=231;I<g;I+=2)un(s,()=>s.line([56.8,1.42,I],[63.2,1.42,I],t.dim)),ns(s,[56.8,1.415,I],[63.2,1.415,I],.07,a.wood);for(let I=237;I<g;I+=8)for(let H of[57.2,62.8])qe(n,we(H,-3,I,0),0,0,0,.22,.22,4.1,5,t.dim,{nobase:1});let T=(I,H,q)=>{n.line([I,2.3,H],[I,2.3,q],t.ink).line([I,1.85,H],[I,1.85,q],t.dim);for(let K=H;K<=q;K+=4)n.line([I,1.4,K],[I,2.3,K],t.ink);_({x:I,z:(H+q)/2,hx:.06,hz:(q-H)/2},1.3,2.3,1)};T(56.9,256,g),T(63.1,256,276),T(63.1,282,g),n.line([56.9,2.3,g],[63.1,2.3,g],t.ink).line([56.9,1.85,g],[63.1,1.85,g],t.dim),_({x:60,z:g,hx:3.1,hz:.06},1.3,2.3,1),[[66,279],[68.9,281.6],[72.2,283.2],[75.4,285.6]].forEach(([I,H],q)=>{let K=1.15+q%2*.25,V=q===3?2.1:1.15;qe(n,we(I,-1.6,H,0),0,0,0,V*1.05,V,1.6+K,8,t.ink),_({x:I,z:H,r:V},-2,K)})}let b=[];{let M=Y.h,w=Y.x+2,L=Y.z+3;b.push({x:w,y:M,z:L,from:[...l.way([0,42],Q[0]),...Q.map(([T,I])=>[T,y(T,I),I])]})}{let M=l.by("mise"),w=M.near(166,161).s,L=A(M,w,15),T=L.yaw-Math.PI/2,I=L.y,H=we(L.x,I,L.z,T);for(let $ of[-3.4,3.4]){Pe(n,H,$,-1.5,1.5,.4,4.2,10,t.ink);let j=H($,0,1.5);_({x:j[0],z:j[2],hx:.2,hz:5,yaw:T},I-1.5,I+2.7)}{Pe(n,H,0,-1.5,-3.6,7.2,4.2,.4,t.ink);let $=H(0,0,-3.6);_({x:$[0],z:$[2],hx:3.6,hz:.2,yaw:T},I-1.5,I+2.7)}let q=H(0,0,-1.2),K=H(0,0,11),V=H(0,0,14.5);b.push({x:q[0],y:y(q[0],q[2]),z:q[2],from:[...l.way([100,172],[V[0],V[2]]),[V[0],y(V[0],V[2]),V[2]],[K[0],y(K[0],K[2]),K[2]],H(0,0,5)]});for(let $=0;$<3;$++)for(let j=0;j<6;j++){let et=H(-2.65+j*1.06+$%2*.1,0,4.4);x.box(et[0],y(et[0],et[2])+$*.92,et[2],.46,.45,.46,T,{col:t.warm})}d.take({x:L.x,z:L.z,hx:5,hz:8,yaw:T})}b.push({x:75.9,y:1.4,z:286,from:[[60,1.4,272],[62,1.4,278.4],[66,1.4,279],[68.9,1.4,281.6],[72.2,1.4,283.2]],back:[[72.2,1.4,283.2],[68.9,1.4,281.6],[66,1.4,279],[60,1.4,278]]});{let M=(L,T,I)=>{let H=h.near(T,I).p;return{name:L,x:T,y:y(T,I),z:I,from:[...l.way([H[0],H[1]],[T,I]),[T,y(T,I),I]]}},w=Object.assign(b[0],{name:"\u795E\u793E"});b.splice(0,3,M("\u99C5",152,206),w,M("\u5B66\u6821",-37,137))}let R=(M,w,L,T)=>{let I=T===3?12+e()*4:T===2?11:7+e()*2.4,H=T===3?10:T===2?8:6.6+e()*1.6,q=w+I/2,K=A(M.P,q,L*(M.w+1.9+H/2+e()*(T===1?.2:1.6))),V=K.yaw-L*Math.PI/2,$={x:K.x,z:K.z,hx:I/2,hz:H/2,yaw:V};if(q+I/2>M.P.L+2||K.z>Ua(K.x)-26||K.z>214&&K.z<230)return 0;let j=d.pts($,.4);if(j.some(([ft,yt])=>l.near(ft,yt).d<1.3)||l.pad(K.x,K.z)<1||!d.free($,1))return 0;let et=j.map(([ft,yt])=>y(ft,yt)),rt=Math.min(...et)-.3,ct=Math.max(...et)-rt;if(ct>4)return 0;let at=T===3?4+(e()*4|0):T===2?3+(e()*2|0):e()<.15?1:2,xt=Sa(n,s,we(K.x,rt,K.z,V),{w:I,d:H,fl:at,kind:T,lift:ct,g:D(K.x,K.z),pane:()=>e()<(r?.6:.42)?"off":e()<.4?0:D(K.x,K.z)},t,e);return _({x:K.x,z:K.z,hx:I/2,hz:H/2,yaw:V},rt-1,rt+xt+(T<2?.8:.6)),T===1&&_({x:K.x+Math.sin(V)*(H/2+.65),z:K.z+Math.cos(V)*(H/2+.65),hx:I/2,hz:.65,yaw:V,slope:-.5},rt+ct+2.05,rt+ct+2.65),d.take($),I};for(let M of l.roads){if(M.rail)continue;let w=M.id==="mise"?.85:M.id==="ekimae"||M.id==="main"?.3:.08,L=M.id==="eki"||M.id==="ekimae"?.4:0;for(let T of[1,-1]){let I=5;for(;I<M.P.L-6;){let H=e(),q=H<w?1:H<w+L?3:H<w+L+.12?2:0,K=R(M,I,T,q);I+=K?K+1.4+e()*3.2:2.5}}}let C=(M,w,L)=>!d.at(M,w,L)&&l.near(M,w).d>.35&&l.pad(M,w)>0;for(let M of l.roads)if(!M.rail)for(let w=9;w<M.P.L-4;w+=25){let L=M.id==="main"||Math.round(w/25)%2?1:-1,T=A(M.P,w,L*(M.w+.8));if(!C(T.x,T.z,.3)||T.y<1)continue;let I=we(T.x,T.y,T.z,L>0?T.yaw:T.yaw+Math.PI);o.push(td(n,s,I,t,e()<.35?0:D(T.x,T.z),H=>[H[0],y(H[0],H[2])+.06,H[2]])),_({x:T.x,z:T.z,r:.1},T.y-1,T.y+5,1)}for(let M of["main","eki","umi","ue","kita"]){let w=l.roads.find(T=>T.id===M),L=null;for(let T=14;T<w.P.L-6;T+=28){let I=A(w.P,T,-(w.w+1));if(!C(I.x,I.z,.3)||I.y<1.2){L=null;continue}let H=we(I.x,I.y,I.z,I.yaw);qe(n,H,0,0,0,.13,.1,8,5,t.ink,{nobase:1}),n.line(H(-.9,7.4,0),H(.9,7.4,0),t.ink).line(H(-.7,6.8,0),H(.7,6.8,0),t.ink),_({x:I.x,z:I.z,r:.16},I.y-1,I.y+8,1);let q=[-.8,0,.8].map(K=>H(K,7.45,0));L&&q.forEach((K,V)=>su(n,L[V],K,.8,6,t.dim,0,.8)),L=q}}let z=0;for(let M=0;M<260&&z<16;M++){let w=l.roads[e()*(l.roads.length-1)|0],L=e()<.5?1:-1,T=A(w.P,e()*w.P.L,L*(w.w+1.25)),I={x:T.x,z:T.z,hx:.95,hz:2.2,yaw:T.yaw};w.rail||T.z>214||d.pts(I,.2).some(([H,q])=>l.near(H,q).d<.15)||!d.free(I,.5)||Math.abs(y(T.x+Math.sin(T.yaw)*2,T.z+Math.cos(T.yaw)*2)-y(T.x-Math.sin(T.yaw)*2,T.z-Math.cos(T.yaw)*2))>.5||(nd(n,s,we(T.x,T.y,T.z,T.yaw),[t.ink,t.warm,t.sea][z%3],t),_(I,T.y-.5,T.y+1.45),d.take(I),z++)}let F=0;for(let M=0;M<200&&F<9;M++){let w=l.roads[e()*(l.roads.length-1)|0],L=e()<.5?1:-1,T=A(w.P,e()*w.P.L,L*(w.w+.9)),I={x:T.x,z:T.z,hx:.5,hz:.35,yaw:T.yaw-L*Math.PI/2};w.rail||T.z>214||d.pts(I,.1).some(([H,q])=>l.near(H,q).d<.3)||!d.free(I,.4)||(id(n,s,we(T.x,T.y,T.z,I.yaw),t),_(I,T.y-.5,T.y+1.85),d.take(I),F++)}{let M=null;for(let[w,L]of[[-96,-30],[-20,-52],[60,-56],[140,-34],[208,24]]){let T=y(w,L),I=sd(n,we(w,T-.3,L,Math.atan2(1,.2)),27,t.ink);_({x:w,z:L,r:2.6},T-2,T+24),d.take({x:w,z:L,hx:3.5,hz:3.5}),M&&I.forEach((H,q)=>su(n,M[q],H,5,10,t.dim,5,.8)),M=I}}for(let M=0,w=0;M<1500&&w<330;M++){let L=-190+e()*480,T=-92+e()*320,I=l.near(L,T).d,H=y(L,T),q=Math.max(-154-L,L-256,-40-T)>0;if(I<3||H<1.6||d.at(L,T,1.6)||l.pad(L,T)<1.5||T>212&&T<232||!q&&e()<.35)continue;let K=4+e()*3.4;ed(n,we(L,H-.15,T,e()*6),K,t.leaf),_({x:L,z:T,r:.24},H-1,H+K*.9,1),d.take({x:L,z:T,hx:.5,hz:.5}),w++}{let M=(w,L)=>{let T=Math.hypot(L[0]-w[0],L[1]-w[1]),I=Math.round(T/6),H=Math.atan2(L[0]-w[0],L[1]-w[1]),q=null;for(let K=0;K<=I;K++){let V=w[0]+(L[0]-w[0])*K/I,$=w[1]+(L[1]-w[1])*K/I,j=y(V,$);if(j<.6||Math.abs($-rn)<5){q=null;continue}if(n.line([V,j,$],[V,j+1.15,$],t.ink,0,1.3),Fe(n,[V,j-.2,$],[V,j+1.15,$],.09,a.wood),q){for(let et of[.5,1])n.line([q[0],q[1]+et,q[2]],[V,j+et,$],t.ink),Fe(n,[q[0],q[1]+et,q[2]],[V,j+et,$],.055,a.wood);_({x:(q[0]+V)/2,z:(q[2]+$)/2,hx:.08,hz:T/I/2+.05,yaw:H},Math.min(q[1],j)-1,Math.max(q[1],j)+1.15,1)}q=[V,j,$]}};M([Fn[0],236],[Fn[0],Fn[1]]),M([Fn[0],Fn[1]],[Fn[2],Fn[1]]),M([Fn[2],Fn[1]],[Fn[2],286])}for(let[M,w]of[[34,1.2],[36,.2],[38,-.8],[118,-1.4],[120,-.4],[122,.7],[205,1.5],[207,.5]]){let L=A(h,M,w);x.box(L.x,L.y,L.z,.2,.36,.2,L.yaw,{cone:1,col:t.warm,kick:.9})}for(let[M,w,L]of[[-36,130,.11],[-40,146,.11],[-38,120,.33],[30,66,.33],[24,53,.2],[55,100,.3],[100,160,.33]])x.ball(M,y(M,w),w,L,{col:t.lamp,bounce:.62,kick:1.1});for(let[M,w,L]of[[-104,240,6],[-78,246,4],[198,176,3],[60,302,3],[6,8,2]])for(let T=0;T<L;T++){let I=M+T%3*1,H=w+T%3*.1,q=x.floor(I,H,9e3,0);x.box(I,q+(T/3|0)*.72,H,.38,.35,.38,.1*(T%3),{col:a.wood})}if(r){let M=(w,L)=>[60+w,40+L,520];Bi(n,M,32,40,a.sign,5,1),n.ring(M,32,48,t.warm,5,2.4),n.ring(M,26,48,t.lamp,5,1.4);for(let w=0;w<24;w++){let L=w/24*6.283,T=w%2?43:51;Ce(n,[M(Math.cos(L-.03)*37,Math.sin(L-.03)*37),M(Math.cos(L)*T,Math.sin(L)*T),M(Math.cos(L+.03)*37,Math.sin(L+.03)*37)],a.sign,5,1),n.line(M(Math.cos(L)*37,Math.sin(L)*37),M(Math.cos(L)*T,Math.sin(L)*T),t.lamp,5,1.6)}}else{for(let L=0;L<300;L++){let T=e()*6.283,I=.1+e()*1.3,H=420,q=Math.sin(T)*Math.cos(I)*H+50,K=Math.sin(I)*H,V=Math.cos(T)*Math.cos(I)*H+100,$=.5+e()*1.1;Ce(n,[[q-$,K,V],[q,K-$,V],[q+$,K,V],[q,K+$,V]],a.white,5,1),n.line([q-$,K,V],[q+$,K,V],t.road,5,1).line([q,K-$,V],[q,K+$,V],t.road,5,1)}let M=(L,T)=>[-90+L,150+T,480],w=[];for(let L=0;L<=20;L++){let T=-1.57+L/20*Math.PI;w.push(M(Math.cos(T)*20,Math.sin(T)*20))}for(let L=20;L>=0;L--){let T=-1.57+L/20*Math.PI;w.push(M(Math.cos(T)*11,Math.sin(T)*20))}for(let L=0;L<20;L++)Ce(n,[w[L],w[L+1],w[40-L],w[41-L]],t.lamp,5,1);n.poly(w,t.lamp,!0,5,1.6)}let U=A(h,h.near(100,172).s,0),B=i?{x:60,y:1.4,z:300,yaw:Math.PI}:{x:0,y:y(0,3),z:3,yaw:0};return{mode:"run",P:x,pal:t,W:h,frame:n,fine:s,land:p,net:l,lights:i?[]:b,lamps:r?[]:o,props:x.props,start:B,gate:i?{x:U.x,y:U.y,z:U.z,yaw:U.yaw,r:2.3}:{x:60,y:1.4,z:306,yaw:0,r:2.3},water:0,sound:i?"home":"real",center:[46,6,104],span:165,bound:M=>{let w=Math.max(Fn[0]+.4,Math.min(Fn[2]-.4,M.x)),L=Math.max(Fn[1]+.4,Math.min(g-.4,M.z));w===M.x&&L===M.z||(M.x=w,M.z=L,M.y=Math.max(M.y,y(w,L)))},places:[["\u5742\u306E\u4E0A",0,-4,0,4],["\u795E\u793E",-148,19,-140,32],["\u516C\u5712",27,60,27,68],["\u5B66\u6821",-48,137,-38,137],["\u99C5",146,214,146,207],["\u5546\u5E97\u8857",180,158,184,157],["\u89B3\u89A7\u8ECA",188,184,188,200],["\u706F\u53F0",249,270,244,258],["\u685F\u6A4B",60,290,60,250],["\u6E2F",-92,244,-60,244],["\u9244\u5854",60,-56,56,-46]].map(([M,w,L,T,I])=>({name:M,x:w,z:L,at:[T,I],r:M==="\u685F\u6A4B"?26:M==="\u6E2F"?32:20,h:M==="\u89B3\u89A7\u8ECA"?34:M==="\u706F\u53F0"?20:M==="\u9244\u5854"?28:12})),draw(M,w,L,T){let I=(ct,at,xt,ft)=>M.line(ct,at,xt,ft),H=X(w),q=1e9;if(H){for(let ct of[-8.7,8.7]){let at=H.x+ct;if(at>-190&&at<290){let xt=we(at,ze,rn,0);hd(T.fill,xt,t),T.dev&&cd(I,xt,t.ink,t.lamp)}}q=H.x}for(let[ct,at]of O){let xt=H?(q-ct)*H.dir:99,ft=xt>-75&&xt<22,yt=ft?.02:1.25;for(let Lt of[1,-1]){let Bt=ct+Lt*(at+.7),tt=rn-Lt*3.6,bt=y(Bt,tt)+.9,Tt=6,kt=vt=>[Bt-Lt*Math.cos(yt)*(at*2+.4)*vt/Tt,bt+Math.sin(yt)*(at*2+.4)*vt/Tt,tt];for(let vt=0;vt<Tt;vt++)Fe(T.fill,kt(vt),kt(vt+1),.05,vt%2?a.space:t.lamp);if(T.dev&&I(kt(0),kt(Tt),t.warm,1.8),ft){for(let vt of[0,1])if(Math.floor(w*2.4)%2===vt){let ae=(Gt,Ot)=>[Bt+(vt?.4:-.4)+Gt,bt+1.1+Ot,tt-Lt*.15];Bi(T.shine,ae,.16,10,t.warm),T.dev&&T.ring(ae,.16,8,t.warm,2.4)}}}}let{x:K,y:V,z:$,r:j}=N,et=w*.06,rt=12;for(let ct of[-1.4,1.4]){let at=(xt,ft,yt)=>[K+xt,V+ft,$+ct+(yt||0)];Ni(T.fill,at,j-.18,j+.18,.24,36,t.lamp),Ni(T.fill,at,j*.62-.08,j*.62+.08,.12,24,a.metal),T.dev&&(T.ring(at,j,36,t.lamp,1.4),T.ring(at,j*.62,24,t.ink,.9))}for(let ct=0;ct<rt;ct++){let at=et+ct/rt*6.2832,xt=Math.cos(at),ft=Math.sin(at),yt=Tt=>[K+xt*j,V+ft*j,$+Tt];Fe(T.fill,yt(-1.4),yt(1.4),.09,t.lamp);for(let Tt of[-1.4,1.4])Fe(T.fill,[K,V,$+Tt],yt(Tt),.07,a.metal),T.dev&&I([K,V,$+Tt],yt(Tt),t.ink,.9);let Lt=K+xt*j,Bt=V+ft*j-.4,tt=[a.torii,t.lamp,a.awns[1]][ct%3],bt=[[-.8,0,-.8],[.8,0,-.8],[.8,0,.8],[-.8,0,.8],[-1,-1.7,-.8],[1,-1.7,-.8],[1,-1.7,.8],[-1,-1.7,.8]].map(([Tt,kt,vt])=>[Lt+Tt,Bt+kt,$+vt]);fn(T.fill,tt,()=>{for(let[Tt,kt,vt,ae]of[[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[1,2,6,5],[3,0,4,7]])T.fill.quad(bt[Tt],bt[kt],bt[vt],bt[ae])});for(let Tt of[-.83,.83])Ce(T.shine,[[-.72,-.2],[.72,-.2],[.8,-.85],[-.8,-.85]].map(([kt,vt])=>[Lt+kt,Bt+vt,$+Tt]),a.light);if(T.dev)for(let Tt of[-.8,.8])M.poly([[Lt-.8,Bt,$+Tt],[Lt+.8,Bt,$+Tt],[Lt+1,Bt-1.7,$+Tt],[Lt-1,Bt-1.7,$+Tt]],ct%2?t.warm:t.road,1,1);if(T.dev)for(let[Tt,kt]of[[-.8,0],[.8,0],[1,-1.7],[-1,-1.7]])I([Lt+Tt,Bt+kt,$-.8],[Lt+Tt,Bt+kt,$+.8],ct%2?t.warm:t.road,1)}if(!r&&T.dev){let ct=w*.5,at=249,xt=270,ft=y(249,270)+14.2;for(let yt of[0,Math.PI])for(let Lt of[-.05,0,.05])I([at,ft,xt],[at+Math.sin(ct+yt+Lt)*90,ft+1+Lt*40,xt+Math.cos(ct+yt+Lt)*90],T.mix(t.bg,t.lamp,.4),1)}},route:(M,w)=>{let L=[],T=Math.sign(w-M)||1;for(let I=M+4*T;(w-I)*T>0;I+=5*T){let H=h.at(I);L.push([H[0],H[2],H[1]])}return L}}}var yn=(i,t)=>i*60+(t||0),za={nagi:{name:"\u30CD\u30BB\u30DE",home:"nagi",wake:yn(5,10),bed:yn(22,30),think:2.6,early:6,walk:1.35,run:3.4,ride:!1,needs:{energy:1,food:1,water:1,people:.8,play:.9,quiet:1.2},taste:{swim:.5,sea:.35,run:.12,sit:.2,plant:.15,read:0,ball:-.1,explore:0,shrine:.1},work:{act:"keep",days:[0,1,3,4,5],from:yn(9),to:yn(14),pay:3},want:["seed","mugicha","tenugui"],habit:{act:"run",from:yn(5),to:yn(6)}},ren:{name:"\u30D3\u30E2\u30CA",home:"ren",wake:yn(4,40),bed:yn(21,50),think:.9,early:2,walk:1.6,run:4.2,ride:!0,needs:{energy:1,food:1.1,water:1.1,people:1.35,play:1.2,quiet:.8},taste:{swim:-.35,sea:.05,run:.05,sit:-.05,plant:-.05,read:.25,ball:.2,explore:.45,shrine:0},work:{act:"train",days:[0,1,2,3,4],from:yn(5,30),to:yn(14,30),pay:3,away:!0},want:["bell","mugicha","lace"]},kaya:{name:"\u30AB\u30D4\u30DE",home:"kaya",wake:yn(5,20),bed:yn(22),think:1.4,early:22,walk:1.5,run:4.6,ride:!1,needs:{energy:.95,food:1.1,water:1.15,people:1,play:1.1,quiet:.9},taste:{swim:.05,sea:.1,run:.5,sit:.05,plant:.1,read:.1,ball:.1,explore:.05,shrine:.25},work:{act:"carry",days:[0,1,2,4,5],from:yn(10),to:yn(15),pay:3},want:["lace","mugicha","tenugui"]}};var Hp=[{id:"mugicha",name:"\u3080\u304E\u8336",yen:100,use:"drink"},{id:"lace",name:"\u304F\u3064\u3072\u3082",yen:200,use:"color"},{id:"seed",name:"\u82B1\u306E\u7A2E",yen:200,use:"plant"},{id:"tenugui",name:"\u624B\u306C\u3050\u3044",yen:400,use:"wear"},{id:"bell",name:"\u81EA\u8EE2\u8ECA\u306E\u30D9\u30EB",yen:600,use:"sound"}],Gp=300,Vp=300;var Uu=i=>za[i].name+"\u306E\u5BB6",ZM=[{id:"nagi",name:Uu("nagi"),tags:["home"],road:["naka",62,1]},{id:"ren",name:Uu("ren"),tags:["home"],road:["eki",62,1]},{id:"kaya",name:Uu("kaya"),tags:["home"],road:["ue",52,1]},{id:"shop",name:"\u99C5\u524D\u306E\u68DA",tags:["shop"],road:["ekimae",22,1],cap:4},{id:"station",name:"\u99C5",tags:["station","read","meet"],at:[146,207],look:[146,214],cap:4},{id:"bench",name:"\u99C5\u524D\u306E\u30D9\u30F3\u30C1",tags:["sit","meet"],at:[156,206.5],look:[156,200],seat:!0,cap:3},{id:"park",name:"\u516C\u5712",tags:["sit","plant","ball","meet"],at:[27,68],look:[27,60],seat:!0,cap:4},{id:"school",name:"\u6821\u5EAD",tags:["ball","run","meet"],at:[-37,137],look:[-48,137],cap:4},{id:"shrine",name:"\u795E\u793E",tags:["shrine","sit","read"],at:[-140,32],look:[-150,16],seat:!0,cap:4},{id:"pier",name:"\u685F\u6A4B",tags:["sea","sit","meet"],at:[59,262],look:[40,300],seat:!0,cap:4},{id:"cape",name:"\u706F\u53F0",tags:["sea","far"],at:[244,258],look:[262,290],cap:3},{id:"port",name:"\u6E2F",tags:["sea","read","far"],at:[-60,244],look:[-70,262],cap:3},{id:"fair",name:"\u89B3\u89A7\u8ECA",tags:["far","read"],at:[188,200],look:[188,184],cap:3},{id:"hill",name:"\u5742\u306E\u4E0A",tags:["sit","far"],at:[0,4],look:[30,120],seat:!0,cap:3},{id:"cove",name:"\u6D77",tags:["swim"],at:[46,240],via:[[60.6,226.5],[53.5,227.5]],look:[38,270],cap:3,loop:[[46,258],[30,262],[22,272],[34,281],[48,272]]}];function Wp(i){let t=i.lives||ZM,e={};for(let n of t){let s={cap:2,tags:[],...n};if(s.road){let[r,a,o]=s.road,c=i.net.by(r),l=i.net.roads.find(p=>p.id===r),h=c.at(a),f=o*(l.w+.5),u=Math.cos(h.yaw),m=Math.sin(h.yaw);s.at=[h[0]+u*f,h[1]-m*f],s.look=s.look||[h[0]-u*f,h[1]+m*f]}e[s.id]=s}return e}var Ou=["energy","food","water","people","play","quiet"],_c=(i,t,e)=>Math.max(t,Math.min(e,i)),Mc=i=>1-(1-_c(i,0,1))**2.4,$M={energy:1.2,food:1.3,water:.9,people:1,play:.9,quiet:.8},Ai=i=>(i%1440+1440)%1440,zu=i=>Math.floor(i/1440)%7,dn={eat:{name:"\u3054\u306F\u3093\u3092\u98DF\u3079\u308B",home:1,dur:[25,40],gain:{food:.75,water:.4},again:1},water:{name:"\u6C34\u3092\u98F2\u3080",home:1,dur:[4,6],gain:{water:.7},again:1},rest:{name:"\u5BB6\u3067\u4F11\u3080",home:1,dur:[30,60],gain:{energy:.12,quiet:.5}},bath:{name:"\u304A\u3075\u308D\u306B\u5165\u308B",home:1,dur:[20,35],hours:[1110,1350],gain:{quiet:.35,energy:.08},once:1},radio:{name:"\u30E9\u30B8\u30AA\u3092\u805E\u304F",home:1,dur:[20,45],hours:[1080,1380],gain:{quiet:.2,play:.15}},picnic:{name:"\u5916\u3067\u304A\u306B\u304E\u308A\u3092\u98DF\u3079\u308B",tag:"sit",like:"sit",dur:[25,35],hours:[600,1110],gain:{food:.55,quiet:.2},again:1},tea:{name:"\u3080\u304E\u8336\u3092\u98F2\u3080",here:1,bag:"mugicha",dur:[4,6],gain:{water:.6},again:1},buy:{name:"\u8CB7\u3044\u7269\u3092\u3059\u308B",tag:"shop",dur:[6,11],hours:[420,1200],gain:{}},swim:{name:"\u6CF3\u3050",tag:"swim",like:"swim",dur:[30,50],hours:[330,1110],gain:{play:.65,quiet:.35,energy:-.12},sport:1},run:{name:"\u8D70\u308B",loop:1,like:"run",dur:[25,45],hours:[300,1200],gain:{play:.6,energy:-.12},sport:1},ride:{name:"\u81EA\u8EE2\u8ECA\u3067\u77E5\u3089\u306A\u3044\u9053\u3078\u884C\u304F",loop:1,like:"explore",dur:[35,60],hours:[330,1200],gain:{play:.6,energy:-.1},sport:1},sea:{name:"\u6D77\u3092\u898B\u308B",tag:"sea",like:"sea",dur:[20,40],hours:[300,1230],gain:{quiet:.45,play:.12}},sit:{name:"\u30D9\u30F3\u30C1\u3067\u4F11\u3080",tag:"sit",like:"sit",dur:[15,30],hours:[360,1260],gain:{quiet:.32,energy:.06}},read:{name:"\u306F\u308A\u7D19\u3092\u8AAD\u3080",tag:"read",like:"read",dur:[8,15],hours:[360,1200],gain:{play:.18}},ball:{name:"\u30DC\u30FC\u30EB\u3067\u904A\u3076",tag:"ball",like:"ball",dur:[18,35],hours:[420,1110],gain:{play:.45,energy:-.06},sport:1},shrine:{name:"\u795E\u793E\u3078\u884C\u304F",tag:"shrine",like:"shrine",dur:[10,18],hours:[330,1140],gain:{quiet:.28}},view:{name:"\u9AD8\u3044\u6240\u304B\u3089\u753A\u3092\u898B\u308B",tag:"far",like:"explore",dur:[12,25],hours:[330,1230],gain:{quiet:.25,play:.15}},plant:{name:"\u82B1\u306E\u7A2E\u3092\u307E\u304F",tag:"plant",like:"plant",bag:"seed",dur:[12,18],hours:[360,1140],gain:{play:.25}},tend:{name:"\u82B1\u306B\u6C34\u3092\u3084\u308B",tag:"plant",like:"plant",dur:[6,10],hours:[330,1140],gain:{play:.15}},visit:{name:"\u4F1A\u3044\u306B\u884C\u304F",friend:1,dur:[6,12],hours:[420,1230],gain:{people:.45},again:1},sleep:{name:"\u7720\u308B",home:1,dur:[60,600],gain:{},again:1},keep:{name:"\u68DA\u306E\u5E97\u756A\u3092\u3059\u308B",tag:"shop",job:1},train:{name:"\u96FB\u8ECA\u3067\u4ED5\u4E8B\u3078\u884C\u304F",tag:"station",job:1},carry:{name:"\u8377\u7269\u3092\u304F\u3070\u308B",tag:"shop",job:1},meet:{name:"\u7D04\u675F\u306E\u5834\u6240\u3078\u884C\u304F",job:1},asked:{name:"\u6C17\u306B\u306A\u3063\u305F\u6240\u3078\u884C\u304F"},wait:{name:"\u7ACB\u3061\u6B62\u307E\u308B"},talk:{name:"\u8A71\u3059"}},Ds={run:{name:"\u3044\u3063\u3057\u3087\u306B\u8D70\u308B",like:"run"},sea:{name:"\u3044\u3063\u3057\u3087\u306B\u6D77\u3092\u898B\u308B",like:"sea",dur:35},ball:{name:"\u3044\u3063\u3057\u3087\u306B\u30DC\u30FC\u30EB\u3067\u904A\u3076",like:"ball",dur:30},swim:{name:"\u3044\u3063\u3057\u3087\u306B\u6CF3\u3050",like:"swim",dur:35},tea:{name:"\u3044\u3063\u3057\u3087\u306B\u3080\u304E\u8336\u3092\u98F2\u3080",like:"sit",dur:25}},Oa=(i,t)=>{let e=i.D.work,n=Math.floor(t/1440);return e&&e.days.includes(zu(t))?{kind:"work",act:e.act,at:n*1440+e.from,to:n*1440+e.to,id:"w"+n}:null};function ls(i,t){let e=i.dates.filter(n=>n.who.includes(t.id)&&!n.end&&i.min<n.at+60).map(n=>({kind:"date",act:"meet",at:n.at,to:n.at+n.dur,id:n.id,date:n}));for(let n of[i.min,i.min+1440]){let s=Oa(t,n);s&&i.min<s.to-30&&!t.done.includes(s.id)&&e.push(s)}return e.sort((n,s)=>n.at-s.at)}var ku=(i,t,e)=>e.kind==="date"?e.date.spot:i.byTag(dn[e.act].tag)[0].id,Bs=(i,t,e)=>e.at-i.travel(t,ku(i,t,e),!0)-(e.kind==="date"?t.D.early:Math.min(12,t.D.early));function Hu(i,t,e){let n=t.seen[e.id];if(n&&i.min-n.at<45&&!n.gone)return{spot:n.spot,sure:.75};let s=e.D.work,r=Ai(i.min);return s&&!s.away&&s.act==="keep"&&s.days.includes(zu(i.min))&&r>s.from+10&&r<s.to-20?{spot:i.byTag("shop")[0].id,sure:.85}:n&&n.gone&&i.min-n.gone<240?null:r>420&&r<1230&&!(s&&s.away&&s.days.includes(zu(i.min))&&r<s.to+30)?{spot:e.D.home,sure:.4}:null}function Gu(i,t){let e=Ai(i.min),n=[],s=t.D,r=t.need,a=ls(i,t)[0],o=a?Bs(i,t,a):1e12,c=e>s.bed||e<s.wake-20,l=(u,m,p)=>{let y=dn[u],x=m&&i.S[m],d=[],_=(Y,Q)=>{Q&&d.push({why:Y,v:Q})};if(p=p||{},y.hours&&(e<y.hours[0]||e>y.hours[1])||y.bag&&!t.bag[y.bag]||x&&x.id!==s.home&&i.crowd(x.id,t.id)>=x.cap)return;let D=m?i.travel(t,m):0,S=y.dur[0]+i.rand()*(y.dur[1]-y.dur[0]),P=o-i.min-D;if(u!=="sleep"&&P<S){if(P<y.dur[0]*.7)return;S=P}if(y.sport&&(r.energy<.3||r.food<.2)||y.gain&&y.gain.food&&r.food>.6||y.once&&t.last[u]!=null&&i.min-t.last[u]<720||c&&!y.home&&!y.here)return;for(let Y in y.gain){let Q=y.gain[Y],Z=(Mc(r[Y]+Q)-Mc(r[Y]))*$M[Y]*(p.sure||1);_(Y,Z)}if(y.like&&_("like",(s.taste[y.like]||0)*(s.taste[y.like]<0?1:.55)),p.parts)for(let Y of p.parts)_(...Y);if(!y.home&&!y.here&&!y.friend){let Y=x?t.went[x.id]:t.last[u];_("new",.2*(Y==null?1:_c((i.min-Y)/(3*1440),0,1)))}(u==="sea"||u==="view")&&e>1e3&&e<1130&&_("evening",.2),(u==="run"||u==="swim")&&e<450&&_("morning",.16),s.habit&&s.habit.act===u&&e>s.habit.from&&e<s.habit.to&&_("habit",.35),i.hot()>.6&&(u==="swim"||u==="tea"||u==="water")&&_("hot",.12*i.hot()),i.hot()>.7&&(u==="run"||u==="ball")&&_("hot",-.2),_("far",-.0055*Math.min(60,D));let A=t.last[u]==null?1e9:i.min-t.last[u],v=A<(y.friend?60:45)&&!(y.friend&&t.act&&t.act.with!==p.with),E=v?0:y.again?1:A<240?.25:A<720?.6:1,O=t.last[u+"@"+m],k=y.home||y.here||y.again||y.friend||O==null||i.min-O>1800?1:.6,X=d.reduce((Y,Q)=>Y+Q.v,0)*E*k*(p.mul||1);X>.015&&n.push({id:u,spot:m,dur:S,parts:d,mul:E*k,v:X,rank:p.rank||0,...p.with?{with:p.with}:{},...p.item?{item:p.item}:{}})};for(let u in dn){let m=dn[u];if(!(m.job||!m.dur||u==="sleep"))if(m.here)l(u,null);else if(m.friend){for(let p of i.all)if(p!==t){let y=t.rel[p.id],x=Hu(i,t,p);if(!x||i.min-y.last<100)continue;let d=t.later.find(D=>D.to===p.id&&D.at<=i.min),_=[["friend",.22*y.near]];d&&_.push(["later",.35*(.4+y.near)*_c((i.min-d.at)/600+.5,.5,1.4)]),l(u,x.spot,{with:p.id,sure:x.sure,parts:_,mul:x.sure})}}else if(u==="buy"){let p=t_(i,t);p&&l(u,i.byTag("shop")[0].id,{item:p.id,parts:[["want",p.v]]})}else{if(u==="ride"&&!s.ride)continue;if(u==="tend"){let p=new Set(i.plants.filter(y=>y.by===t.id&&i.min-y.wet>900).map(y=>y.spot));for(let y of p)l(u,y,{parts:[["flower",.3]]})}else if(m.loop)l(u,null);else if(m.home)l(u,s.home,u==="eat"&&r.food<.12?{rank:2}:{});else for(let p of i.byTag(m.tag))l(u,p.id)}}let h=_c((e>720?e-s.bed:e+1440-s.bed)/90,-9,1);return(e>1140||e<s.wake-40)&&(h>-.8||r.energy<.25)?n.push({id:"sleep",spot:s.home,dur:600,mul:1,v:.5+h,rank:h>.3||r.energy<.15?3:0,parts:[{why:"energy",v:Mc(1)-Mc(r.energy)},{why:"night",v:.5+Math.max(0,h)}]}):r.energy<.12&&n.push({id:"rest",spot:s.home,dur:90,mul:1,v:1,rank:3,parts:[{why:"energy",v:1}]}),a&&i.min>=o-1&&n.push({id:a.act,spot:ku(i,t,a),dur:a.to-a.at,mul:1,v:1,rank:5,duty:a,parts:[{why:a.kind==="date"?"date":"work",v:1}]}),n}function t_(i,t){let e=null;for(let n of i.goods){if(n.yen>t.yen)continue;let s=t.D.want.indexOf(n.id),r=t.bag[n.id]||0,a=n.id==="mugicha"?r?0:.08+.4*(1-t.need.water):s<0||t.own.includes(n.id)||r?0:.34-.06*s;n.id==="seed"&&i.plants.some(o=>o.by===t.id)&&(a=0),a>0&&(!e||a>e.v)&&(e={id:n.id,v:a})}return e}function Vu(i){if(!i.length)return[];let t=Math.max(...i.map(a=>a.rank)),e=i.filter(a=>a.rank===t),n=Math.max(...e.map(a=>a.v)),s=e.filter(a=>a.v>=n*.55),r=s.reduce((a,o)=>a+o.v**3,0);return s.map(a=>({o:a,p:a.v**3/r})).sort((a,o)=>o.p-a.p)}var Xp=i=>{let t=i.parts.filter(e=>e.v>0).sort((e,n)=>n.v-e.v);return t.filter((e,n)=>n<2&&e.v>t[0].v*.45).map(e=>e.why)};function Yp(i,t){let e=Vu(Gu(i,t));if(!e.length){let a=ls(i,t)[0],o=a?Bs(i,t,a)-i.min:1e9;return o<14?{id:a.act,spot:ku(i,t,a),dur:a.to-a.at,duty:a,parts:[],v:1,rank:5,why:[a.kind==="date"?"date":"work"],also:[]}:{id:"rest",spot:t.D.home,dur:Math.min(40,Math.max(8,o-i.travel(t,t.D.home)*2)),parts:[],v:.1,rank:0,why:["quiet"],also:[]}}let n=i.rand(),s=0;for(;s<e.length-1&&(n-=e[s].p)>0;)s++;let r=e[s].o;return{...r,why:Xp(r),p:e[s].p,also:e.filter(a=>a.o.id!==r.id).slice(0,2).map(a=>({id:a.o.id,spot:a.o.spot,p:a.p,why:Xp(a.o)}))}}var Wu={nagi:{food:["\u2026\u2026\u304A\u306A\u304B\u3001\u3059\u3044\u3066\u305F\u3093\u3060","\u3055\u3063\u304D\u304B\u3089\u3001\u304A\u306A\u304B\u304C\u9CF4\u3063\u3066\u308B"],water:["\u306E\u3069\u3001\u304B\u308F\u3044\u3066\u305F","\u6C34\u3001\u98F2\u3082\u3046"],energy:["\u2026\u2026\u3064\u304B\u308C\u3066\u305F\u307F\u305F\u3044","\u3061\u3087\u3063\u3068\u3001\u6A2A\u306B\u306A\u308D\u3046"],people:["\u3060\u308C\u304B\u306E\u58F0\u3001\u805E\u304D\u305F\u3044\u306A","\u2026\u2026\u3055\u307F\u3057\u3044\u306E\u304B\u3082"],play:["\u4F53\u3001\u52D5\u304B\u3057\u305F\u3044","\u3058\u3063\u3068\u3057\u3059\u304E\u305F"],quiet:["\u3057\u305A\u304B\u306A\u6240\u304C\u3044\u3044\u306A","\u5C11\u3057\u3001\u3072\u3068\u308A\u3067"],like:["\u3053\u3053\u3001\u597D\u304D\u306A\u3093\u3060\u3088\u306D","\u2026\u2026\u3046\u3093\u3001\u3053\u308C\u306B\u3057\u3088\u3046"],new:["\u3057\u3070\u3089\u304F\u884C\u3063\u3066\u306A\u3044\u306A","\u305F\u307E\u306B\u306F\u3001\u3042\u3063\u3061"],evening:["\u7A7A\u306E\u8272\u3001\u5909\u308F\u3063\u3066\u304D\u305F"],morning:["\u671D\u306E\u7A7A\u6C17\u3001\u3044\u3044\u306A"],habit:["\u671D\u306F\u3001\u8D70\u308B","\u2026\u2026\u8D77\u304D\u305F\u3002\u8D70\u308D\u3046"],hot:["\u6691\u3044\u306A\u3002\u2026\u2026\u4ECA\u3054\u308D\u6C17\u3065\u3044\u305F"],want:["\u3042\u308C\u3001\u307B\u3057\u304B\u3063\u305F\u3093\u3060"],friend:["\u3069\u3046\u3057\u3066\u308B\u304B\u306A","\u9854\u3001\u898B\u306B\u884C\u3053\u3046\u304B\u306A"],later:["\u3042\u306E\u8FD4\u4E8B\u3001\u3044\u307E\u601D\u3044\u3064\u3044\u305F","\u2026\u2026\u8A00\u3044\u306B\u884C\u3053\u3046"],flower:["\u82B1\u3001\u306E\u3069\u304B\u308F\u3044\u3066\u308B\u304B\u3082"],date:["\u7D04\u675F\u306E\u6642\u9593\u3060","\u305D\u308D\u305D\u308D\u3001\u884C\u3053\u3046"],work:["\u5E97\u756A\u3001\u884C\u304B\u306A\u304D\u3083"],night:["\u2026\u2026\u306D\u3080\u3044","\u3082\u3046\u3001\u5BDD\u3088\u3046"]},ren:{food:["\u304A\u306A\u304B\u3059\u3044\u305F\uFF01","\u306A\u306B\u98DF\u3079\u3088\u3063\u304B\u306A"],water:["\u306E\u3069\u304B\u308F\u3044\u305F\uFF01"],energy:["\u3061\u3087\u3063\u3068\u4F11\u3082","\u8DB3\u304C\u91CD\u3044\u3084"],people:["\u3060\u308C\u304B\u3044\u306A\u3044\u304B\u306A","\u3057\u3083\u3079\u308A\u305F\u3044\uFF01"],play:["\u52D5\u304D\u305F\u3044\uFF01","\u3058\u3063\u3068\u3057\u3066\u308B\u306E\u3001\u3080\u308A"],quiet:["\u305F\u307E\u306B\u306F\u3001\u3072\u3068\u308A\u3067","\u3061\u3087\u3063\u3068\u3001\u307C\u30FC\u3063\u3068\u3057\u3088"],like:["\u3088\u3057\u3001\u3053\u308C\u3060","\u3053\u308C\u3001\u697D\u3057\u3044\u3093\u3060\u3088\u306D"],new:["\u3042\u3063\u3061\u3001\u307E\u3060\u884C\u3063\u3066\u306A\u3044","\u77E5\u3089\u306A\u3044\u9053\u3001\u767A\u898B"],evening:["\u7A7A\u3001\u3059\u3054\u3044\u8272"],morning:["\u671D\u30A4\u30C1\u3001\u6C17\u6301\u3061\u3044\u3044"],hot:["\u3042\u3063\u3064\uFF01"],want:["\u3042\u308C\u3001\u898B\u306B\u884C\u3053"],friend:["\u9854\u3001\u51FA\u3057\u306B\u884C\u3053","\u5143\u6C17\u3057\u3066\u308B\u304B\u306A"],later:["\u7D9A\u304D\u3001\u8A00\u3063\u3066\u306A\u304B\u3063\u305F"],flower:["\u82B1\u3001\u898B\u3066\u3053\u3088"],date:["\u7D04\u675F\u3001\u7D04\u675F\uFF01","\u3088\u3057\u3001\u884C\u3053"],work:["\u59CB\u767A\u3001\u4E57\u3089\u306A\u304D\u3083","\u4ED5\u4E8B\u3001\u884C\u3063\u3066\u304D\u307E\u3059"],night:["\u306D\u3080\u2026\u2026","\u3042\u3057\u305F\u65E9\u3044\u3093\u3060\u3063\u305F"]},kaya:{food:["\u304A\u306A\u304B\u3059\u3044\u305F\u3002\u4F55\u304B\u98DF\u3079\u3088\u3046","\u8D70\u308B\u524D\u306B\u3001\u98DF\u3079\u3066\u304A\u3053\u3046"],water:["\u304A\u8336\u3001\u98F2\u3082\u3046"],energy:["\u8DB3\u304C\u91CD\u3044\u3002\u4F11\u3082\u3046","\u5C11\u3057\u3060\u3051\u3001\u5EA7\u308D\u3046"],people:["\u3060\u308C\u304B\u3068\u8A71\u3057\u305F\u3044\u306A","\u307F\u3093\u306A\u3001\u3069\u3053\u306B\u3044\u308B\u3093\u3060\u308D\u3046"],play:["\u8D70\u308A\u305F\u304F\u306A\u3063\u3066\u304D\u305F","\u4F53\u3001\u52D5\u304B\u305D\u3046"],quiet:["\u9759\u304B\u306A\u6240\u3001\u884C\u3053\u3046","\u3061\u3087\u3063\u3068\u3001\u3072\u3068\u606F"],like:["\u3084\u3063\u3071\u308A\u3001\u3053\u308C","\u3046\u3093\u3001\u597D\u304D\u3060\u306A"],new:["\u4E45\u3057\u3076\u308A\u306B\u3001\u884C\u3063\u3066\u307F\u3088\u3046","\u3042\u3063\u3061\u3001\u3057\u3070\u3089\u304F\u898B\u3066\u306A\u3044"],evening:["\u5915\u713C\u3051\u3001\u9593\u306B\u5408\u3044\u305D\u3046"],morning:["\u671D\u306E\u9053\u3001\u597D\u304D\u3060\u306A"],hot:["\u65E5\u304B\u3052\u3001\u3069\u3053\u3060\u308D\u3046"],want:["\u3042\u308C\u3001\u307E\u3060\u3042\u308B\u3068\u3044\u3044\u306A"],friend:["\u4F1A\u3044\u306B\u884C\u3063\u3066\u307F\u3088\u3046","\u5BC4\u3063\u3066\u3044\u3053\u3046"],later:["\u8A00\u3048\u306A\u304B\u3063\u305F\u3053\u3068\u3001\u8A00\u304A\u3046"],flower:["\u82B1\u3001\u898B\u306B\u884C\u3053\u3046"],date:["\u65E9\u3081\u306B\u51FA\u3088\u3046","\u5F85\u305F\u305B\u305F\u304F\u306A\u3044\u304B\u3089"],work:["\u8377\u7269\u3001\u304F\u3070\u308A\u306B\u884C\u3053\u3046"],night:["\u3082\u3046\u5BDD\u3088\u3046\u3002\u3042\u3057\u305F\u3001\u65E9\u304F\u51FA\u305F\u3044\u3057"]}},Xu={swim:"\u6CF3\u3044\u3067\u304D\u305F",run:"\u8D70\u3063\u3066\u304D\u305F",ride:"\u77E5\u3089\u306A\u3044\u9053\u3092\u898B\u3064\u3051\u305F",sea:"\u6D77\u3001\u898B\u3066\u304D\u305F",ball:"\u30DC\u30FC\u30EB\u3067\u904A\u3093\u3067\u305F",shrine:"\u795E\u793E\u306B\u884C\u3063\u3066\u304D\u305F",view:"\u9AD8\u3044\u6240\u304B\u3089\u753A\u3092\u898B\u3066\u305F",plant:"\u82B1\u306E\u7A2E\u3001\u307E\u3044\u305F\u3093\u3060",tend:"\u82B1\u306B\u6C34\u3092\u3084\u3063\u3066\u304D\u305F",buy:"\u68DA\u3067\u8CB7\u3044\u7269\u3057\u3066\u304D\u305F",read:"\u306F\u308A\u7D19\u3001\u8AAD\u3093\u3067\u304D\u305F",picnic:"\u5916\u3067\u304A\u306B\u304E\u308A\u98DF\u3079\u305F",radio:"\u30E9\u30B8\u30AA\u3001\u304A\u3082\u3057\u308D\u304B\u3063\u305F",keep:"\u4ECA\u65E5\u306F\u5E97\u756A\u3060\u3063\u305F",train:"\u96FB\u8ECA\u3001\u6DF7\u3093\u3067\u305F",carry:"\u8377\u7269\u3001\u304F\u3070\u3063\u3066\u304D\u305F",sit:"\u30D9\u30F3\u30C1\u3067\u98A8\u306B\u5F53\u305F\u3063\u3066\u305F",rest:"\u4ECA\u65E5\u306F\u3086\u3063\u304F\u308A\u3057\u3066\u305F"},wc={hi:{nagi:["\u2026\u2026\u3042\u3001{to}","{to}\u3002\u65E9\u3044\u306D","{to}\u3060"],ren:["{to}\uFF01","\u304A\u3001{to}\u3060\uFF01"],kaya:["{to}\u3001\u3044\u305F","{to}\u3002\u3088\u304B\u3063\u305F\u3001\u4F1A\u3048\u305F","\u3042\u3001{to}"]},hear:{nagi:["\u3046\u3093","\u3044\u3044\u306D","\u305D\u3046\u306A\u3093\u3060"],ren:["\u3044\u3044\u306D\uFF01\u3000\u305D\u308C\u3067\uFF1F","\u3048\u3001\u3044\u3044\u306A\u3042","\u3069\u3046\u3060\u3063\u305F\uFF1F"],kaya:["\u3044\u3044\u306A","\u3078\u3048\u3001\u3088\u304B\u3063\u305F\u306D","\u697D\u3057\u305D\u3046"]},ask:{nagi:["{to}\u306F\u3001\u4F55\u3057\u3066\u305F\u306E"],ren:["{to}\u306F\uFF1F\u3000\u4ECA\u65E5\u306A\u306B\u3057\u3066\u305F\uFF1F"],kaya:["{to}\u306F\u3001\u3069\u3046\u3057\u3066\u305F\uFF1F"]},end:{nagi:["\u3058\u3083\u3042\u3001\u307E\u305F","\u2026\u2026\u307E\u305F\u306D"],ren:["\u3058\u3083\u3001\u307E\u305F\u306D\uFF01","\u3042\u3001\u3082\u3046\u884C\u304F\u306D\uFF01\u3000\u307E\u305F\u306D"],kaya:["\u3058\u3083\u3042\u3001\u307E\u305F","\u307E\u305F\u306D\u3002\u6B21\u306F\u3001\u3086\u3063\u304F\u308A\u6B69\u304F\u306D"]},again:{ren:["\u3042\u3001\u3053\u306E\u8A71\u3001\u524D\u3082\u3057\u305F\u3063\u3051"]},heard:{nagi:["\u3046\u3093\u3002\u540C\u3058\u306E\u304C\u3044\u3044"],kaya:["\u305D\u306E\u8A71\u3001\u3082\u3046\u4E00\u56DE\u805E\u304D\u305F\u3044"]},later:{nagi:["\u3053\u306E\u524D\u306E\u8A71\u3001\u3046\u308C\u3057\u304B\u3063\u305F","\u3053\u306E\u524D\u3001\u7B11\u3044\u305F\u304B\u3063\u305F\u3093\u3060","\u3053\u306E\u524D\u306E\u8FD4\u4E8B\u3001\u3044\u307E\u8A00\u3063\u3066\u3044\u3044\uFF1F"]},got:{ren:["\u3044\u307E\u5C4A\u3044\u305F\u306E\uFF1F\u3000\u3046\u308C\u3057\u3044\uFF01","\u3042\u306F\u306F\u3001\u304A\u305D\u3063\u3002\u3042\u308A\u304C\u3068"],kaya:["\u3046\u3093\u3002\u5F85\u3063\u3066\u305F","\u3088\u304B\u3063\u305F\u3002\u805E\u3051\u3066"]},invite:{nagi:["{when}\u3001{what}"],ren:["{when}\u3055\u3001{what}\uFF01"],kaya:["{when}\u3001{what}\u3002\u308F\u305F\u3057\u3082\u3001\u884C\u304F"]},yes:{nagi:["\u3046\u3093\u3001\u884C\u304F"],ren:["\u884C\u304F\u884C\u304F\uFF01"],kaya:["\u884C\u3051\u305F\u3089\u3001\u884C\u304F\u306D"]},sure:{kaya:["\u884C\u304F\u3002\u305C\u3063\u305F\u3044"]},no:{nagi:["\u305D\u306E\u65E5\u306F\u3001\u3061\u3087\u3063\u3068"],ren:["\u3054\u3081\u3093\u3001\u305D\u306E\u65E5\u306F\u3060\u3081\uFF01"],kaya:["\u3054\u3081\u3093\u3001\u305D\u306E\u65E5\u306F\u884C\u3051\u306A\u3044"]},gift:{nagi:["\u3053\u308C\u3001\u3042\u3052\u308B"],ren:["\u3053\u308C\u3001\u3069\u3046\u305E\uFF01"],kaya:["\u3088\u304B\u3063\u305F\u3089\u3001\u3053\u308C"]},thank:{nagi:["\u2026\u2026\u3042\u308A\u304C\u3068\u3046"],ren:["\u3048\u3063\u3001\u3044\u3044\u306E\uFF01\u3000\u3042\u308A\u304C\u3068\u3046"],kaya:["\u308F\u3001\u3046\u308C\u3057\u3044"]},wave:{nagi:["\u2026\u2026\u3042"],ren:["\u304A\u30FC\u3044\uFF01"],kaya:["\uFF08\u624B\u3092\u3075\u308B\uFF09"]},gone:{nagi:["\u3044\u306A\u3044\u3002\u2026\u2026\u307E\u305F\u306B\u3057\u3088\u3046"],ren:["\u3042\u308C\u3001\u3044\u306A\u3044\u3084"],kaya:["\u3044\u306A\u304B\u3063\u305F\u3002\u307E\u305F\u6765\u3088\u3046"]},wait:{nagi:["\u307E\u3060\u304B\u306A\u3002\u2026\u2026\u79C1\u304C\u65E9\u3044\u306E\u304B"],ren:["\u7740\u3044\u305F\uFF01\u3000\u307E\u3060\u304B\u306A"],kaya:["\u65E9\u304F\u7740\u3044\u3061\u3083\u3063\u305F"]},miss:{nagi:["\u6765\u306A\u304B\u3063\u305F\u306A\u3002\u4F55\u304B\u3042\u3063\u305F\u304B\u306A"],ren:["\u3042\u308C\u3001\u65E5\u306B\u3061\u307E\u3061\u304C\u3048\u305F\uFF1F"],kaya:["\u6765\u306A\u3044\u306A\u3002\u89D2\u307E\u3067\u3001\u898B\u3066\u3053\u3088\u3046"]},front:{kaya:["\u3042\u3001\u307E\u305F\u5148\u306B\u6765\u3061\u3083\u3063\u305F"]}},qp={run:"\u3044\u3063\u3057\u3087\u306B\u8D70\u308D\u3046",sea:"\u6D77\u3001\u898B\u306B\u884C\u3053\u3046",ball:"\u6821\u5EAD\u3067\u904A\u307C\u3046",swim:"\u6CF3\u304E\u306B\u884C\u3053\u3046",tea:"\u3080\u304E\u8336\u3001\u98F2\u3082\u3046"};var Yu=(i,t,e)=>Math.max(t,Math.min(e,i)),bc=(i,t)=>{let e=(t-i)%6.283185;return e>3.141593&&(e-=6.283185),e<-3.141593&&(e+=6.283185),e};var Ir={bike:5.6,swim:1.05,near:24},e_=.9;function Ac(i,t,e){return{x:i,y:0,z:t,yaw:e||0,v:0,mode:"run",path:null,s:0,end:null,side:0,px:0,pz:0,bank:0}}function qu(i,t){let e=i.filter((r,a)=>!a||Math.hypot(r[0]-i[a-1][0],r[1]-i[a-1][1])>.3),n=[],s=0;return e.forEach((r,a)=>{let o=e[Math.max(0,a-1)],c=e[Math.min(e.length-1,a+1)],l=Math.hypot(c[0]-o[0],c[1]-o[1])||1,h=a<2||a>e.length-3?0:t,f=r[0]+(c[1]-o[1])/l*h,u=r[1]-(c[0]-o[0])/l*h;n.length&&(s+=Math.hypot(f-n[n.length-1][0],u-n[n.length-1][1])),n.push([f,u,s])}),n.L=s,n}function n_(i,t,e){if(Math.hypot(t[0]-e[0],t[1]-e[1])<9||!i.net||!i.net.way)return[t,e];let s=i.net.way(t,e);if(!s)return[t,e];let r=s.map(o=>[o[0],o[2]]),a=(o,c)=>Math.hypot(o[0]-c[0],o[1]-c[1]);for(;r.length>1&&a(t,r[1])<a(r[0],r[1]);)r.shift();for(;r.length>1&&a(e,r[r.length-2])<a(r[r.length-1],r[r.length-2]);)r.pop();return[t,...r,e]}var Qu=(i,t,e,n,s,r)=>{let a=s?s.slice().reverse():[],o=r||[],c=a.length?a[a.length-1]:[t.x,t.z],l=o[0]||e;t.path=qu([...a.length?[[t.x,t.z],...a.slice(0,-1)]:[],...n_(i,c,l),...o.slice(1),...o.length?[e]:[]],n??e_),t.s=0},jp=(i,t)=>{i.path=qu([[i.x,i.z],...t],0),i.s=0},Qp=(i,t)=>{let e=1;for(;e<i.length-1&&i[e][2]<t;)e++;let n=i[e-1],s=i[e],r=Yu((t-n[2])/(s[2]-n[2]||1),0,1);return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r]};function Lr(i,t,e,n,s){if(!t.path)return t.v=0,!0;let r=t.path,a=r.L-t.s,o=t.mode==="bike"?2.4:5,c=Math.min(e,Math.sqrt(2*o*.5*Math.max(0,a))+.25);if(n>.2?t.v=e:t.v+=Yu(c-t.v,-o*1.6*n,o*n),t.s+=t.v*n,t.s>=r.L-.02){let p=r[r.length-1];return t.x=p[0],t.z=p[1],t.path=null,t.v=0,t.side=0,Pr(i,t,n),!0}let l=Qp(r,t.s),h=Qp(r,Math.min(r.L,t.s+.5+t.v*.25)),f=Math.hypot(h[0]-l[0],h[1]-l[1])>.02?Math.atan2(h[0]-l[0],h[1]-l[1]):t.yaw,u=0;if(n<=.2&&s)for(let p of s){let y=p.x-l[0],x=p.z-l[1],d=y*Math.sin(f)+x*Math.cos(f),_=y*Math.cos(f)-x*Math.sin(f);d>-.3&&d<3&&Math.abs(_)<.8&&(u=_>0?_-.85:_+.85)}a<3&&(u=0),t.side+=(u-t.side)*Math.min(1,n*3),n>.2&&(t.side=0),t.x=l[0]+Math.cos(f)*t.side,t.z=l[1]-Math.sin(f)*t.side;let m=t.yaw;return t.yaw+=n>.2?bc(t.yaw,f):bc(t.yaw,f)*Math.min(1,n*(t.mode==="swim"?2.5:7)),t.bank+=(Yu(bc(m,t.yaw)/Math.max(n,.001)*t.v*.035,-.35,.35)-t.bank)*Math.min(1,n*6),Pr(i,t,n),!1}function Pr(i,t,e){if(t.mode==="swim"){t.px=t.pz=0,t.y=(i.water||0)+.24;return}let n={x:t.x,y:i.P.floor(t.x,t.z,1e4,0),z:t.z};n.y>i.P.at(t.x,t.z)+.6&&(n.y=i.P.floor(t.x,t.z,t.y+.3)),i.P.push(n,.28,1.6);let s=e&&e<=.2?Math.min(1,e*9):1;t.px+=(n.x-t.x-t.px)*s,t.pz+=(n.z-t.z-t.pz)*s,t.x+=t.px,t.z+=t.pz,t.y=n.y}var cs=(i,t,e,n)=>{Math.hypot(t-i.x,e-i.z)>.2&&(i.yaw+=bc(i.yaw,Math.atan2(t-i.x,e-i.z))*Math.min(1,n*3.5))};function Jp(i,t,e,n,s,r){let a=e.x-t.x,o=e.z-t.z,c=Math.hypot(a,o),l=c-s;if(l<.05)return t.v=0,!0;let h=Math.min(n,l*2+.3),f=Math.min(l,h*r);return t.v=r>.2?0:h,t.x+=a/c*f,t.z+=o/c*f,cs(t,e.x,e.z,r),Pr(i,t,r),!1}function ju(i){let t=i.path;if(!t)return;let e=t.filter(s=>s[2]>i.s+2.5).map(s=>[s[0],s[1]]),n=t[t.length-1];i.path=qu([[i.x,i.z],...e.length?e:[[n[0],n[1]]]],0),i.s=0,i.side=0}var Un=(i,t,e)=>Math.max(t,Math.min(e,i)),Ns=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),s_={energy:.046,food:.12,water:.115,people:.06,play:.075,quiet:.02},ka={rate:12,ask:.5,refuse:3,meet:6,see:22},Sc=i=>{let t=Ai(i);return`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`},Kp="\u6708\u706B\u6C34\u6728\u91D1\u571F\u65E5",r_=i=>i<600?"\u671D\u306E":i<960?"\u663C\u306E":"\u5915\u65B9\u306E";function Zp(i){let t=i.w,e={min:i.min==null?300:i.min,sec:0,rate:i.rate||ka.rate,S:Wp(t),goods:i.goods||Hp,dates:[],plants:[],talks:[],log:[],all:[],by:{},n:1,seed:(i.seed||1)>>>0};e.rand=()=>{let g=e.seed=e.seed+1831565813>>>0;return g=Math.imul(g^g>>>15,g|1),g^=g+Math.imul(g^g>>>7,g|61),((g^g>>>14)>>>0)/4294967296};let n=e.seed,s=g=>(n=Math.imul(n,1664525)+1013904223>>>0,g[Math.floor(n/4294967296*g.length)]),r=Object.values(e.S),a={};e.byTag=g=>r.filter(b=>b.tags.includes(g)),e.hot=()=>Un(1-Math.abs(Ai(e.min)-800)/330,0,1),e.crowd=(g,b)=>e.all.filter(R=>R.id!==b&&R.act&&R.act.spot===g&&R.act.phase!=="think").length,e.near=(g,b)=>e.byTag(b).reduce((R,C)=>!R||Math.hypot(C.at[0]-g.b.x,C.at[1]-g.b.z)<Math.hypot(R.at[0]-g.b.x,R.at[1]-g.b.z)?C:R,null).id;let o=(g,b)=>{let R=g+">"+b;if(a[R]==null){let C=Ac(...e.S[g].at);Qu(t,C,e.S[b].at,0,e.S[g].via,e.S[b].via),a[R]=a[b+">"+g]=C.path.L}return a[R]},c=(g,b,R)=>g.D.ride&&b>90?Ir.bike:R&&b>Ir.near||b>170?g.D.run:g.D.walk;e.travel=(g,b,R)=>{let C=e.S[b],z=g.at&&g.at!==b&&e.S[g.at]?o(g.at,b):g.at===b?0:Math.hypot(C.at[0]-g.b.x,C.at[1]-g.b.z)*1.35;return z/c(g,z,R)*e.rate/60};for(let g of i.who||Object.keys(za)){let b=za[g],R=e.S[b.home].at,C={id:g,D:b,b:Ac(R[0],R[1],0),need:{energy:.95,food:.5,water:.55,people:.45+e.rand()*.2,play:.4+e.rand()*.2,quiet:.7},yen:Vp,bag:{},own:[],act:null,at:b.home,in:!0,gone:!1,held:!1,talk:null,say:null,mem:[],last:{},went:{},seen:{},rel:{},later:[],done:[],ask:{n:0,day:-1,last:null,t:-9},sign:null,joy:0};Pr(t,C.b),e.all.push(C),e.by[g]=C}for(let g of e.all)for(let b of e.all)g!==b&&(g.rel[b.id]={near:.3+e.rand()*.1,last:-9999,met:-9999,told:[]});let l=(g,b,R)=>{b&&(g.say={text:b,t:R||1.6+b.length*.13})},h=(g,b,R)=>{let C=wc[g][b];return C?s(C).replace(/\{(\w+)\}/g,(z,F)=>R[F]):""},f=(g,b,R,C)=>{g.last[b]=e.min,R&&(g.went[R]=g.last[b+"@"+R]=e.min),g.mem.push({n:e.n++,act:b,spot:R,min:Math.round(e.min),...C}),g.mem.length>24&&g.mem.shift()},u=(g,b)=>{g.in=b};function m(g,b){let R=b||Yp(e,g);if(g.act={id:R.id,spot:R.spot,dur:R.dur,why:R.why||R.parts.map(C=>C.why),also:R.also||[],rank:R.rank||0,phase:"think",t:0,hurry:!!R.duty,with:R.with,item:R.item,duty:R.duty?{id:R.duty.id,at:R.duty.at,to:R.duty.to,kind:R.duty.kind,date:R.duty.date?R.duty.date.id:null}:null,gain:R.duty?{}:dn[R.id].gain||{},p:R.p==null?1:R.p},!b||R.why){let C=Wu[g.id]&&Wu[g.id][g.act.why[0]];if(C&&!(g.in&&!R.spot)){let z=s(C);(z!==g.lastSay||C.length===1)&&l(g,z),g.lastSay=z}}return e.log.push({min:Math.round(e.min),who:g.id,act:g.act.id,spot:g.act.spot||null,why:g.act.why,p:+g.act.p.toFixed(2),also:g.act.also,with:g.act.with}),e.log.length>(i.keep||300)&&e.log.shift(),g.act}e.decide=m;let p=(g,b)=>{let R=e.S[b.spot];if(!R)return[g.b.x,g.b.z];if(R.id===g.D.home)return R.at;let C=[0,1,-1,2,-2][e.all.filter(B=>B!==g&&B.act&&B.act.spot===b.spot&&B.act.phase!=="think"&&!B.in&&B.act.slot!=null).map(B=>B.act.slot).reduce((B,M,w,L)=>L.includes(B)?B+1:B,0)%5];b.slot=[0,1,-1,2,-2].indexOf(C);let[z,F]=R.look||[R.at[0],R.at[1]+1],U=Math.hypot(z-R.at[0],F-R.at[1])||1;return[R.at[0]+(F-R.at[1])/U*C*.95,R.at[1]-(z-R.at[0])/U*C*.95]},y=(g,b,R,C)=>{let z=g.at&&e.S[g.at],F=R&&e.S[R];Qu(t,g.b,b,C,z&&z!==F&&z.via,F&&z!==F&&F.via),g.at=null};function x(g){let b=g.act,R=g.in,C=b.spot;u(g,!1),g.b.mode="run";let z=p(g,b),F=z;if(b.id==="meet"&&g.id==="kaya"&&!e.dates.find(B=>B.id===b.duty.date).in.length){let B=e.S[b.spot],M=g.b.x-z[0],w=g.b.z-z[1],L=Math.hypot(M,w)||1;L>8&&B&&(F=[z[0]+M/L*3.2,z[1]+w/L*3.2])}if(Math.hypot(g.b.x-F[0],g.b.z-F[1])<.4){g.b.path=null,R&&b.spot===g.D.home&&u(g,!0);return}y(g,F,C),b.fast=c(g,g.b.path.L,b.hurry),g.b.mode=b.fast===Ir.bike?"bike":"run"}function d(g){let b=r.filter(F=>!F.tags.includes("home")&&F.id!=="cove"&&Math.hypot(F.at[0]-g.b.x,F.at[1]-g.b.z)>25),R=b.map(F=>{let U=g.went[F.id],B=Math.hypot(F.at[0]-g.b.x,F.at[1]-g.b.z);return(.25+(U==null?1:Un((e.min-U)/1440,0,1)))*(g.D.ride?1:60/(60+B))}),C=e.rand()*R.reduce((F,U)=>F+U,0),z=0;for(;z<b.length-1&&(C-=R[z])>0;)z++;return b[z]}function _(g){let b=g.act,R=b.spot&&e.S[b.spot],C=b.duty&&b.duty.date&&e.dates.find(z=>z.id===b.duty.date);if(b.phase="do",b.t=0,R&&(g.at=R.id,R.id===g.D.home&&b.id!=="visit"&&u(g,!0)),g.b.mode="run",b.until=b.duty?b.duty.to:e.min+b.dur,b.from=e.min,b.id==="swim"&&(g.b.mode="swim",D(g)),b.id==="train"&&(b.phase="do",g.gone=!0,g.talk=null),b.id==="sleep"){let z=ls(e,g)[0],F=Math.floor(e.min/1440)*1440+g.D.wake+(Ai(e.min)>720?1440:0),U=!Oa(g,F);b.until=Math.min(F+(U?20+e.rand()*60:e.rand()*15),z?Bs(e,g,z)-30:1e12),b.until<e.min+5&&(b.until=e.min+60)}if(C&&(C.in.includes(g.id)||C.in.push(g.id),C.in.length<2?l(g,h("wait",g.id,{})):P(C)),b.id==="visit"){let z=e.by[b.with];z.in&&z.at===b.spot&&z.act&&z.act.id!=="sleep"&&!z.talk?(u(z,!1),O(g,z)):(!v(z)||Ns(g.b,z.b)>14||!O(g,z))&&(g.seen[z.id]={...g.seen[z.id]||{at:-9999},gone:e.min},l(g,h("gone",g.id,{})),b.until=e.min+1,b.miss=!0)}}let D=g=>{let b=e.S[g.act.spot].loop||[],R=g.id.charCodeAt(0)%2?1:1.12,C=b.reduce((z,F)=>[z[0]+F[0]/b.length,z[1]+F[1]/b.length],[0,0]);b.length&&jp(g.b,b.map(z=>[C[0]+(z[0]-C[0])*R,C[1]+(z[1]-C[1])*R]))};function S(g){let b=g.act;if(b){if(b.phase==="do"&&!b.miss){if(b.id==="buy"){let R=e.goods.find(C=>C.id===b.item);R&&g.yen>=R.yen&&(g.yen-=R.yen,g.bag[R.id]=(g.bag[R.id]||0)+1,R.use!=="drink"&&R.use!=="plant"&&g.own.push(R.id))}if(b.id==="tea"&&g.bag.mugicha&&g.bag.mugicha--,b.id==="plant"&&g.bag.seed&&(g.bag.seed--,e.plants.push({id:e.n++,by:g.id,spot:b.spot,x:g.b.x+Math.sin(g.b.yaw),z:g.b.z+Math.cos(g.b.yaw),born:e.min,wet:e.min,water:1})),b.id==="tend")for(let R of e.plants)R.by===g.id&&R.spot===b.spot&&(R.wet=e.min,R.water++);b.duty&&b.duty.kind==="work"&&(g.yen+=Gp*g.D.work.pay,g.done.push(b.duty.id),g.done.length>9&&g.done.shift()),f(g,b.id,b.spot,b.with?{with:b.with}:{})}if(b.id==="visit"&&(g.last.visit=e.min),g.gone){g.gone=!1;for(let R of e.all)R.seen[g.id]={...R.seen[g.id]||{spot:"station",at:-9999},gone:0}}g.b.mode="run",g.act=null}}function P(g){g.on=e.min,g.to=e.min+(Ds[g.act].dur||30);for(let b of g.who){let R=e.by[b],C=R.act;C.joint=g.id,C.until=g.to-(b==="ren"&&R.rel[g.who.find(z=>z!==b)].near<.6?g.dur*.25:0),C.gain={...dn[g.act].gain||{},people:.45},C.dur=Math.max(5,C.until-e.min),C.lap=0,C.wait=!0,g.act==="swim"&&(R.b.mode="swim")}if(g.act==="run"){g.way=[];let b={b:{x:e.S[g.spot].at[0],z:e.S[g.spot].at[1]},went:{},D:{ride:!1}};for(let R=0;R<3;R++){let C=d(b);g.way.push(C.id),b={...b,b:{x:C.at[0],z:C.at[1]}}}}O(e.by[g.who[0]],e.by[g.who[1]],!0)}function A(g,b){let R=g.act,C=dn[R.id],z=R.joint&&e.dates.find(U=>U.id===R.joint),F=e.all.filter(U=>U!==g&&!U.in&&!U.gone).map(U=>U.b);if(R.t+=b,!g.talk){if(z&&z.act==="run"){let U=e.by[z.who.find(B=>B!==g.id)];if(R.wait){let B=U.act&&U.act.joint===z.id&&U.act.lap>=R.lap&&Ns(g.b,U.b)<12;cs(g.b,U.b.x,U.b.z,b),B||b>.2?(R.wait=!1,e.min<R.until-2&&R.lap<z.way.length?(g.b.mode="run",y(g,e.S[z.way[R.lap]].at,z.way[R.lap],.5+.6*z.who.indexOf(g.id))):R.until=e.min):g.id==="kaya"&&!R.front&&Ns(g.b,U.b)>14&&(R.front=!0,l(g,h("front","kaya",{})))}else Lr(t,g.b,g.D.run,b,F)&&(R.lap++,R.wait=!0,g.at=null)}else if(g.b.mode==="swim")Lr(t,g.b,Ir.swim,b)&&D(g);else if(C.loop||R.id==="carry"&&!R.joint){if(!g.b.path&&!(R.rest>0)){if(R.id==="carry"&&R.out)R.out=!1,y(g,e.S[R.spot].at,R.spot);else{let U=d(g);if(R.out=!0,R.to=U.id,C.loop&&e.min>R.until-4){R.until=e.min;return}y(g,U.at,U.id)}g.b.mode=R.id==="ride"?"bike":"run",g.at=null}if(R.rest>0)R.rest-=b;else if(Lr(t,g.b,R.id==="ride"?Ir.bike*.85:R.id==="run"?g.D.run:g.D.walk*1.15,b,F)){R.rest=R.id==="carry"?12:3;let U=R.id==="carry"&&!R.out?R.spot:R.to;g.at=U,g.went[U]=e.min}}else if(g.b.path)Lr(t,g.b,g.D.walk,b);else if(R.spot&&e.S[R.spot].look&&!g.in){let U=z&&z.in.length>1?null:z;if(U&&g.id!=="nagi"){let B=e.by[U.who.find(M=>M!==g.id)];if(!B.gone&&Ns(g.b,B.b)<30){cs(g.b,B.b.x,B.b.z,b);return}}cs(g.b,...e.S[R.spot].look,b)}}}let v=g=>g&&!g.talk&&!g.gone&&!g.in&&!g.held&&g.act&&g.act.id!=="sleep"&&g.b.mode==="run"&&!g.act.joint,E=g=>{let b=ls(e,g)[0];return!b||g.act&&g.act.duty&&g.act.duty.id===b.id&&g.act.phase==="do"?60:Bs(e,g,b)-e.min};function O(g,b,R){if(!R&&(E(g)<3||E(b)<3))return!1;let C=[],z={[g.id]:{to:b.D.name},[b.id]:{to:g.D.name}},F=(q,K,V)=>{let $=h(K,q.id,z[q.id]);$&&C.push({who:q.id,text:$,ev:V})},U=q=>{let K=q===g?b:g,V=q.rel[K.id],$=q.mem.filter(ct=>Xu[ct.act]&&e.min-ct.min<1500&&ct.with!==K.id),j=$.filter(ct=>!V.told.includes(ct.n)),et=$.filter(ct=>V.told.includes(ct.n)),rt=V.near>.5&&et.length&&wc.heard[K.id]&&(!j.length||e.rand()<.25)?et[0]:null;return{r:V,y:K,e:rt||j[j.length-1]||null,old:!!rt}},B=q=>{let{r:K,y:V,e:$,old:j}=U(q);return $?(j&&q.id==="ren"&&F(q,"again"),C.push({who:q.id,text:Xu[$.act]+(q.id==="ren"?"\uFF01":""),ev:{told:$.n,to:V.id,old:j}}),j&&wc.heard[V.id]?C.push({who:V.id,text:h("heard",V.id,{}),ev:{warm:q.id}}):F(V,"hear",{hear:q.id,about:$.act}),K.told.push($.n),K.told.length>40&&K.told.shift(),!0):!1},M=(q,K)=>E(q)<12||q.id==="ren"&&q.rel[K.id].near<.55?1:1+(q.need.people<.6?1:0)+(e.rand()<q.rel[K.id].near?1:0),w=M(g,b),L=M(b,g),T=Math.min(w,L);R||(F(g,"hi"),F(b,"hi"));for(let[q,K]of[[g,b],[b,g]]){let V=q.later.find($=>$.to===K.id&&$.at<=e.min);V&&(F(q,"later",{said:V.n}),F(K,"got",{warm:q.id}))}let I=B(g);(T>1||!I)&&(F(g,"ask"),I=B(b)||I),T>2&&B(g);for(let[q,K]of[[g,b],[b,g]]){let V=["mugicha","seed"].find($=>q.bag[$]>($==="seed"?0:1)||$==="mugicha"&&q.bag[$]&&K.need.water<.35);if(V&&e.rand()<.3+q.rel[K.id].near*.5){F(q,"gift",{gift:V,to:K.id}),F(K,"thank",{warm:q.id});break}}if(!R&&!e.dates.some(q=>!q.end&&q.who.includes(g.id)&&q.who.includes(b.id))){let q=g.id==="kaya"?b:g,K=q===g?b:g;($=>$.id!=="kaya"||$.rel[($===g?b:g).id].near>.6)(q)&&e.rand()<.3+q.rel[K.id].near*.6&&k(q,K,C)}if(!R){let q=w<=L?g:b;F(q,"end",{bye:1}),F(q===g?b:g,"end")}if(C.length<1)return!1;let H={a:g.id,b:b.id,i:-1,t:0,R:C,topics:T,joint:!!R};e.talks.push(H),g.talk=b.talk=H;for(let q of[g,b]){let K=q===g?b:g;q.rel[K.id].last=e.min,q.rel[K.id].met=e.min,q.say=null}return!0}function k(g,b,R){let C=Object.keys(Ds).filter(q=>(g.D.taste[Ds[q].like]||0)>=0);if(!C.length)return;let z=C[Math.floor(e.rand()*C.length)],F=z==="tea"||z==="sea"?[960,1020]:z==="swim"?[540,960]:[480,960,1020],U=Math.floor(e.min/1440),B=null;for(let q=U;q<U+4&&B==null;q++)for(let K of F){let V=q*1440+K;if(V<e.min+120)continue;let $=j=>{let et=Oa(j,V),rt=Oa(j,V);return et&&V>et.at-70&&V<rt.to+45||e.dates.some(ct=>!ct.end&&ct.who.includes(j.id)&&Math.abs(ct.at-V)<150)};if(!$(g)&&!$(b)){B=V;break}}if(B==null)return;let M=Math.floor(B/1440)-U,w=Ai(B),L=(M===0?"\u4ECA\u65E5\u306E":M===1?"\u3042\u3057\u305F\u306E":Kp[Math.floor(B/1440)%7]+"\u66DC\u306E")+r_(w).replace("\u306E","")+(w/60>12?w/60-12:w/60)+"\u6642",T=b.rel[g.id].near;if(R.push({who:g.id,text:h("invite",g.id,{when:L,what:qp[z]})}),!((b.D.taste[Ds[z].like]||0)>-.2&&e.rand()<.75+T*.3)){R.push({who:b.id,text:h("no",b.id,{})});return}let H=z==="run"?e.byTag("meet"):z==="swim"?[e.S.pier||e.byTag("meet")[0]]:z==="tea"?e.byTag("sit").filter(q=>q.tags.includes("meet")):e.byTag(z).filter(q=>q.tags.includes("meet"));H.length&&R.push({who:b.id,text:b.id==="kaya"&&T>.6?h("sure",b.id,{}):h("yes",b.id,{}),ev:{date:{act:z,at:B,spot:H[Math.floor(e.rand()*H.length)].id,who:[g.id,b.id],dur:Ds[z].dur||40}}})}function X(g,b){let R=e.by[g.a],C=e.by[g.b];for(let[z,F]of[[R,C],[C,R]])z.b.mode!=="swim"&&!z.held&&(z.act&&z.act.phase==="do"&&["keep","meet"].includes(z.act.id)||g.joint?cs(z.b,F.b.x,F.b.z,b):Jp(t,z.b,F.b,z.D.walk,1.25,b)?cs(z.b,F.b.x,F.b.z,b):z.off=!0);if(!(g.i<0&&!g.joint&&(g.far=(g.far||0)+b)<6&&Ns(R.b,C.b)>2.2))for(g.t-=b;g.t<=0;){g.i++;let z=g.R[g.i];if(!z){g.over=!0,R.talk=C.talk=null;for(let L of[R,C]){let T=L.act;L.off&&(L.off=!1,ju(L.b)),T&&T.id==="visit"&&T.phase==="do"&&(T.until=Math.min(T.until,e.min+.5)),L.at===L.D.home&&T&&T.spot===L.at&&T.phase==="do"&&T.id!=="visit"&&u(L,!0)}return}let F=e.by[z.who],U=F===R?C:R,B=z.ev||{},M=1.3+z.text.length*.12;g.t+=M+(g.R[g.i+1]&&g.R[g.i+1].who==="nagi"?.9:.25),F.say={text:z.text,t:M,to:U.id};let w=(L,T,I)=>{let H=L.rel[T.id];H.near=Un(H.near+1.6*I*(1-H.near)**2,0,1)};F.need.people=Un(F.need.people+.05,0,1),U.need.people=Un(U.need.people+.05,0,1),B.told&&(w(F,U,.006),w(U,F,.006),U.id==="nagi"&&U.later.length<3&&e.rand()<.55&&U.later.push({n:e.n++,to:F.id,at:e.min+240+e.rand()*3*1440*(1-U.rel[F.id].near*.6)})),B.old&&w(F,U,.04),B.warm&&(w(F,U,.015),w(U,F,.015),U.joy=1.5,F.joy=1.5),B.said&&(F.later=F.later.filter(L=>L.n!==B.said)),B.gift&&F.bag[B.gift]&&(F.bag[B.gift]--,U.bag[B.gift]=(U.bag[B.gift]||0)+1),B.date&&e.dates.push({id:"d"+e.n++,in:[],...B.date})}}function Y(){for(let g=0;g<e.all.length;g++)for(let b=g+1;b<e.all.length;b++){let R=e.all[g],C=e.all[b];if(R.gone||C.gone||R.in||C.in)continue;let z=Ns(R.b,C.b);if(z>ka.see||(R.seen[C.id]={spot:C.at||e.near(C,"meet"),at:e.min},C.seen[R.id]={spot:R.at||e.near(R,"meet"),at:e.min},z>ka.meet))continue;let F=w=>w.act&&w.act.phase==="go"&&(w.act.with===C.id||w.act.with===R.id);if(F(R)||F(C)){let w=F(R)?R:C,L=w===R?C:R;w.act.with===L.id&&v(w)&&v(L)&&O(w,L)&&(w.act.phase="do",w.act.until=e.min+60,w.act.from=e.min,w.b.path=null);continue}let U=R.rel[C.id];if(e.min-U.met<40)continue;U.met=C.rel[R.id].met=e.min;let B=v(R)&&v(C)&&e.min-U.last>110&&Math.min(E(R),E(C))>8,M=.15+(2-R.need.people-C.need.people)*.55+U.near*.25;if(!(B&&e.rand()<M&&O(R,C)))for(let[w,L]of[[R,C],[C,R]])!w.held&&!w.talk&&w.b.mode!=="swim"&&!(w.act&&w.act.joint)&&(w.sign={id:"wave",to:L.id,t:1.4},e.rand()<.6&&l(w,h("wave",w.id,{})))}}function Q(g,b){let R=b/60,C=g.act,z=g.D,F=g.need,U=C&&C.id==="sleep"&&C.phase==="do",B=C&&C.phase==="do"&&(dn[C.id].sport||C.joint)?1.4:1,M=e.all.some(w=>w!==g&&!w.in&&!w.gone&&!g.gone&&!g.in&&Ns(g.b,w.b)<7);for(let w of Ou){let L=-s_[w]*(z.needs[w]||1);U?L=w==="energy"?.125:w==="food"||w==="water"?L*.3:w==="quiet"?.05:0:(w==="food"||w==="water"||w==="energy")&&(L*=B),w==="water"&&!U&&(L*=1+.5*e.hot()),w==="people"&&(M||g.gone)&&(L=.02),w==="quiet"&&(M||g.gone)&&(L=-.09*z.needs.quiet),F[w]=Un(F[w]+L*R,0,1)}if(C&&C.phase==="do"&&!C.miss){if(C.duty&&C.duty.kind==="work"){F.water=Un(F.water+.12*R,0,1);let w=C.duty.to-C.duty.at,L=w>420?[.12,.62]:[.4],T=C.ate||0;T<L.length&&e.min>C.duty.at+w*L[T]&&(C.ate=T+1,F.food=Un(F.food+.6,0,1)),C.id!=="carry"?F.people=Un(F.people+.03*R,0,1):F.play=Un(F.play+.12*R,0,1)}else if(!C.duty||C.joint){let w=Math.min(1,b/Math.max(1,C.dur));for(let L in C.gain)F[L]=Un(F[L]+C.gain[L]*w,0,1)}}}function Z(g,b){let R=g.b;if(g.say&&(g.say.t-=b)<=0&&(g.say=null),g.sign&&(g.sign.t-=b)<=0&&(g.sign=null),g.joy=Math.max(0,g.joy-b),g.held)return;g.act||(m(g),(g.act.id==="sleep"||g.in)&&(g.act.t=9));let C=g.act;if(g.tick=(g.tick||0)-b*e.rate/60,g.tick<=0&&!g.talk){g.tick=1;let z=ls(e,g)[0];if(z&&!(C.duty&&C.duty.id===z.id)&&!C.joint&&e.min>=Bs(e,g,z)){S(g),m(g);return}if(!["sleep","rest","bath"].includes(C.id)&&!C.duty&&g.need.energy<.06){S(g),m(g);return}}if(C.phase==="think"){C.t+=b;let z=g.in?.4:C.hurry?.5:g.D.think;if(g.talk)return;C.spot&&!g.in&&e.S[C.spot]&&cs(R,...e.S[C.spot].at,b),C.t>=z&&(dn[C.id].here?(C.phase="do",C.until=e.min+C.dur,C.from=e.min):C.spot?(x(g),C.phase="go",C.t=0):(u(g,!1),_(g)))}else if(C.phase==="go"){if(C.t+=b,g.talk)return;let z=C.id==="meet"&&g.id==="ren"?C.fast*1.05:C.fast||g.D.walk;Lr(t,R,z,b,e.all.filter(F=>F!==g&&!F.in&&!F.gone).map(F=>F.b).concat(e.guest||[]))&&_(g)}else{if(A(g,b),g.talk)return;let z=C.duty&&C.duty.date&&e.dates.find(F=>F.id===C.duty.date);if(z&&!C.joint){(e.min>z.at+35||z.end)&&(z.end=z.end||"miss",l(g,h("miss",g.id,{})),f(g,"miss",C.spot),C.miss=!0,S(g));return}if(e.min>=C.until){if(C.id==="visit"&&g.talk)return;if(z){z.end="ok";let F=e.by[z.who.find(B=>B!==g.id)],U=g.rel[F.id];U.near=Un(U.near+.05*(1-U.near)**2,0,1),U.last=e.min,f(g,z.act,C.spot,{with:F.id}),F.act&&F.act.joint===z.id&&l(g,h("end",g.id,{})),C.miss=!0}S(g)}}}e.step=g=>{let b=g,R=i.cut||Math.max(.5,60/e.rate);for(;b>1e-9;){let C=Math.min(R,b);b-=C,e.sec+=C;let z=C*e.rate/60;e.min+=z;for(let F of e.all)Q(F,z);for(let F of e.talks)X(F,C);e.talks.some(F=>F.over)&&(e.talks=e.talks.filter(F=>!F.over));for(let F of e.all)Z(F,C);e.eye=(e.eye||0)-C,e.eye<=0&&(e.eye=.5,Y())}e.dates.length>12&&(e.dates=e.dates.filter(C=>!C.end||e.min-C.at<1440))},e.skip=g=>e.step(g*60/e.rate),e.hold=g=>{let b=e.by[g];if(b.talk){b.talk.over=!0;let R=e.by[b.talk.a===g?b.talk.b:b.talk.a];b.talk=R.talk=null,R.off&&(R.off=!1,ju(R.b)),e.talks=e.talks.filter(C=>!C.over)}b.act&&(b.act.miss=!0,S(b)),b.b.path=null,b.b.mode="run",u(b,!1),b.gone=!1,b.held=!0,b.at=null},e.put=(g,b)=>{let R=e.by[g].b;R.x=b.x,R.y=b.y,R.z=b.z,R.yaw=b.yaw,R.v=b.v||0,R.mode=b.mode||"run"},e.free=g=>{let b=e.by[g];b.held=!1,b.act=null},e.ask=(g,b,R)=>{let C=e.by[g],z=C.ask,F=Math.floor(e.min/1440);if(e.sec-z.t<ka.ask)return{ok:!1,how:"soon"};z.t=e.sec,z.day!==F&&(z.day=F,z.n=0),C.held&&e.free(g);let U=z.last&&(b.wait?z.last.wait:z.last.go&&b.go&&Math.hypot(z.last.go[0]-b.go[0],z.last.go[1]-b.go[1])<6)&&e.sec-z.last.t<60,B=()=>{if(C.act&&(C.act.miss=!0,S(C)),(C.gone||C.in)&&(C.gone=!1,u(C,!1)),z.last=null,b.wait)return C.b.path=null,C.act={id:"wait",spot:null,phase:"do",t:0,dur:4,from:e.min,until:e.min+20*e.rate/60,why:["whim"],also:[],gain:{},p:1},{ok:!0,how:"wait"};C.b.mode="run",y(C,b.go);let T=C.b.path.L;return C.act={id:"asked",spot:null,phase:"go",t:0,dur:3,fast:T>25?C.D.run:C.D.walk,why:["whim"],also:[],gain:{},p:1},{ok:!0,how:"go"}};if(R||U||z.n>=ka.refuse||b.wait)return B();let M=ls(e,C)[0],w=C.need.energy<.15,L=M&&Bs(e,C,M)-e.min<8;return!w&&!L?B():(z.n++,z.last={...b,t:e.sec},C.act&&C.act.phase==="do"&&C.act.duty?{ok:!1,how:"other",act:C.act.id,why:C.act.why}:(C.act&&S(C),m(C,L?null:{id:"sit",spot:e.near(C,"sit"),dur:12,why:["energy"],parts:[],v:1,rank:1}),{ok:!1,how:"other",act:C.act.id,why:C.act.why}))};let N={squint:0,knit:0,brow:0,sad:0,smile:0,shrug:0,tire:0};return e.pose=g=>{let b=e.by[g],R=b.b,C=b.act,z=b.talk?e.by[b.talk.a===g?b.talk.b:b.talk.a]:b.sign?e.by[b.sign.to]:null,F=C&&C.spot&&e.S[C.spot],U=null;return z?U=[z.b.x,z.b.y+1.45,z.b.z]:C&&C.phase==="think"&&F?U=[F.at[0],R.y+1.4,F.at[1]]:C&&C.phase==="do"&&F&&F.look&&!R.path&&(U=[F.look[0],R.y+1.2,F.look[1]]),{mode:R.mode,x:R.x,y:R.y,z:R.z,yaw:R.yaw,v:R.v,vy:0,air:!1,slope:0,bank:R.mode==="bike"?R.bank:0,pitch:0,tilt:0,dash:!1,coast:R.v<.3,joy:b.joy>0,surf:R.mode==="swim"?1:0,look:U,feel:{...N,tire:Un((.45-b.need.energy)/.45,0,1),smile:b.joy>0?.8:b.talk?.35:0,squint:.4*e.hot()},act:C&&C.phase==="do"&&!R.path&&!b.talk&&R.mode==="run"?F&&F.seat&&["sit","picnic","sea","tea"].includes(C.joint?e.dates.find(B=>B.id===C.joint)?.act:C.id)?"sit":C.id:b.sign?b.sign.id:null,hide:b.in||b.gone}},e.clock=()=>Sc(e.min),e.day=()=>Kp[Math.floor(e.min/1440)%7],e.name=g=>(g.joint?Ds[e.dates.find(b=>b.id===g.joint)?.act]?.name:null)||dn[g.id].name,e.plan=g=>ls(e,e.by[g]),e.think=g=>Vu(Gu(e,e.by[g])),e.guess=(g,b)=>Hu(e,e.by[g],e.by[b]),e.save=()=>JSON.parse(JSON.stringify({v:1,min:e.min,seed:e.seed,n:e.n,dates:e.dates,plants:e.plants,who:Object.fromEntries(e.all.map(g=>{let{id:b,D:R,b:C,talk:z,say:F,sign:U,held:B,...M}=g;return[b,{...M,b:{x:C.x,y:C.y,z:C.z,yaw:C.yaw,mode:C.mode}}]}))})),e.load=g=>{try{if(!g||g.v!==1||!(g.min>0))return!1;for(let b of e.all){let R=g.who[b.id];if(!R||!Ou.every(C=>Number.isFinite(R.need[C]))||!Number.isFinite(R.b.x+R.b.z))return!1}g=JSON.parse(JSON.stringify(g)),e.min=g.min,e.seed=g.seed>>>0,e.n=g.n,e.dates=g.dates,e.plants=g.plants,e.talks=[];for(let b of e.all){let R=g.who[b.id],C=R.b,z=R.act;Object.assign(b,R,{b:Object.assign(Ac(C.x,C.z,C.yaw),{mode:C.mode}),talk:null,say:null,sign:null,held:!1}),z&&z.phase==="go"&&(z.phase="think",z.t=9,z.spot||(b.act=null)),z&&z.phase==="do"&&C.mode==="swim"&&D(b),Pr(t,b.b)}return!0}catch{return!1}},e}var Ie=i=>document.getElementById(i),qn=new URLSearchParams(location.search),om="triathlon-live-v1",a_=i=>`rgb(${i.map(t=>Math.round(t*255)).join(" ")})`,Us=(i,t,e)=>Math.max(t,Math.min(e,i)),Tc=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Rc=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255),$p={food:"\u304A\u306A\u304B\u304C\u3059\u3044\u305F",water:"\u306E\u3069\u304C\u304B\u308F\u3044\u305F",energy:"\u3064\u304B\u308C\u305F",people:"\u3060\u308C\u304B\u3068\u8A71\u3057\u305F\u3044",play:"\u4F53\u3092\u52D5\u304B\u3057\u305F\u3044",quiet:"\u3072\u3068\u308A\u3067\u9759\u304B\u306B\u3057\u305F\u3044",like:"\u597D\u304D\u3060\u304B\u3089",new:"\u3057\u3070\u3089\u304F\u884C\u3063\u3066\u3044\u306A\u3044",evening:"\u5915\u65B9\u306E\u7A7A\u304C\u898B\u305F\u3044",morning:"\u671D\u306E\u7A7A\u6C17\u304C\u597D\u304D",habit:"\u6BCE\u671D\u306E\u7FD2\u6163",hot:"\u6691\u3044",want:"\u307B\u3057\u3044\u7269\u304C\u3042\u308B",friend:"\u4EF2\u304C\u3044\u3044\u304B\u3089",later:"\u3042\u3068\u304B\u3089\u6C17\u6301\u3061\u304C\u5C4A\u3044\u305F",flower:"\u82B1\u304C\u6C17\u306B\u306A\u308B",date:"\u7D04\u675F\u3057\u305F",work:"\u4ED5\u4E8B\u306E\u6642\u9593",night:"\u306D\u3080\u3044",whim:"\u3075\u3068\u3001\u305D\u3046\u3057\u305F\u304F\u306A\u3063\u305F"},o_={food:"\u304A\u306A\u304B",water:"\u306E\u3069",energy:"\u5143\u6C17",people:"\u4EBA\u3068\u8A71\u3059",play:"\u904A\u3073",quiet:"\u9759\u3051\u3055"},an=wd(Ie("cv")),Mn=bd(),Xe={who:"nagi",speed:1};try{Object.assign(Xe,JSON.parse(localStorage.getItem(om))||{})}catch{}qn.get("who")&&(Xe.who=qn.get("who"));qn.get("speed")&&(Xe.speed=+qn.get("speed"));var fe=null,tm=null,Je={},Cc=null,Ha=0,$u=0,jn=!1,em=0,Os=[1,1],zs=[0,0],Fs=1,nm=0,Qn={},_n={w:null,b:null,space:{time:0,sight:()=>1}},Ju={},lm=i=>i<295||i>1125,cm=()=>fe.by[Xe.who],Ku={bg:"#dcecf2",top:"#6fb2e6",L:{sun:[.3,.86,.42],c:[.52,.5,.44],sky:[.68,.73,.8],gnd:[.5,.49,.47]}},im={bg:"#f3b98f",top:"#7d86bd",L:{sun:[-.72,.3,.5],c:[.62,.42,.27],sky:[.6,.57,.66],gnd:[.44,.39,.42]}};function l_(i){if(Cc)return;let t=_n.w.pal,e=Je.base,n=Je.L,s=Us((i-400)/130,0,1),r=Us((i-960)/130,0,1),a=c=>Tc(Tc(e[c],Rc(Ku[c]),s),Rc(im[c]),r),o={};t.bg=a("bg"),t.top=a("top");for(let c in Ku.L)o[c]=Tc(Tc(n[c],Ku.L[c],s),im.L[c],r);an.light(o)}function ef(i){Cc=i;let t=i?Je.night:Je.day;_n.w=t,i||(t.pal.bg=Je.base.bg.slice(),t.pal.top=Je.base.top.slice()),an.world(_n),document.documentElement.classList.toggle("dark",i),hm()}var hm=()=>{let i=_n.w.pal;document.querySelector("meta[name=theme-color]").content=a_(c_());for(let t in Qn){let e=Qn[t],n=e.look;n.uInk&&n.uInk.value.setRGB(...i.hero),n.uTint&&(n.uTint.value=i.day?.25:1),e.bikeMat.color.setRGB(...i.lamp,He)}},c_=()=>Rc(Cc?"#111a38":"#fdeedb");function tf(){let i=innerWidth,t=innerHeight,e=i>820,n=Ie("panel").getBoundingClientRect(),s=Math.max(80,e?i-n.width:i),r=Math.max(80,e?t:t-n.height);Os[0]===s&&Os[1]===r||(Os=[s,r],an.size(s,r,2),Ie("cv").style.width=s+"px",Ie("cv").style.height=r+"px")}function Pc(){let i=fe.by[Xe.who].b;return{mode:i.path&&i.mode==="bike"?"bike":"run",x:i.x,y:i.y,z:i.z,yaw:i.yaw,v:Math.min(i.v,8),air:!1}}var h_={x:0,y:0},Dr=new st;function nf(i){let t=Pc(),e=cm();_n.b=t;for(let s in Qn){let r=fe.pose(s),a=Qn[s];a.root.visible=!r.hide,r.hide||a.set({...r,v:Math.min(r.v,7)},Ha,Math.max(i,.001))}if(e.talk&&!jn){let s=fe.by[e.talk.a].b,r=fe.by[e.talk.b].b;Mn.mid={x:(s.x+r.x)/2,y:Math.max(s.y,r.y),z:(s.z+r.z)/2},Mn.on!==e.talk&&(Mn.on=e.talk,Mn.yaw=Math.atan2(r.x-s.x,r.z-s.z)+1.25,Mn.pitch=.05)}else Mn.mid=null,Mn.on=null;if(Mn.step(t,t.v>.3?{x:0,y:1}:h_,i),Mn.place(an.cam,_n,i,!1,Ha),jn){let s=330*Fs*Math.max(1,1.15/an.cam.aspect),r=46+zs[0],a=104+zs[1];an.cam.fov=50,an.cam.position.set(r,8+s,a+s*.62),an.cam.lookAt(r,0,a),an.cam.updateProjectionMatrix()}let n=_n.w.pal.fog;jn&&(_n.w.pal.fog=6e-4),an.draw(_n,{lit:[]},Ha,i),_n.w.pal.fog=n,u_()}var sm=(i,t,e)=>(Dr.set(i,t,e).project(an.cam),Dr.z<1&&Math.abs(Dr.x)<1.1&&Math.abs(Dr.y)<1.1?[(Dr.x+1)/2*Os[0],(1-Dr.y)/2*Os[1]]:null);function rm(i,t){if(Ju[i])return Ju[i];let e=document.createElement("div");return e.className="tag "+(t||""),e.innerHTML="<q hidden></q><b></b>",Ie("tags").append(e),Ju[i]=e}function u_(){let i=(t,e)=>{if(t.hidden=!e,!e)return;let n=t.offsetWidth/2,s=Us(e[0],n+4,Os[0]-n-4);t.style.transform=`translate(${s-n}px,${Math.max(60,e[1]-t.offsetHeight)}px)`};for(let t of fe.all){let e=rm(t.id),n=t.b,s=jn||Math.hypot(n.x-an.cam.position.x,n.z-an.cam.position.z)<45,r=s&&(!t.in||jn||t.id===Xe.who)&&!t.gone?sm(n.x,n.y+(t.in?2.6:1.95),n.z):null,a=e.firstChild;a.hidden=!t.say,t.say&&a.textContent!==t.say.text&&(a.textContent=t.say.text),e.lastChild.textContent=t.D.name+(t.in?"\uFF08\u5BB6\u306E\u4E2D\uFF09":""),i(e,r)}for(let t of Object.values(fe.S)){let e=rm("s-"+t.id,"spot");e.lastChild.textContent=t.name,i(e,jn&&!t.tags.includes("home")?sm(t.at[0],_n.w.P.at(...t.at)+4,t.at[1]):null)}}var am=i=>{let t=i.act;if(i.talk)return`${fe.by[i.talk.a===i.id?i.talk.b:i.talk.a].D.name}\u3068\u8A71\u3057\u3066\u3044\u308B`;if(!t)return"\u8003\u3048\u3066\u3044\u308B";if(i.gone)return"\u96FB\u8ECA\u3067\u4ED5\u4E8B\u3078\u884C\u3063\u3066\u3044\u308B";let e=t.spot&&fe.S[t.spot],n=fe.name(t),s=e?e.name:"";return t.phase==="think"?`\u6B21\uFF1A${n}`:t.phase==="go"?t.with?`${fe.by[t.with].D.name}\u3092\u3055\u304C\u3057\u3066\u3001${s}\u3078\u884C\u304F`:`${s}\u3078\u884C\u304F\uFF08${n}\uFF09`:n},f_=i=>{let t=Math.floor(i.at/1440)-Math.floor(fe.min/1440);return`${t===0?"\u4ECA\u65E5":t===1?"\u3042\u3057\u305F":"\u6708\u706B\u6C34\u6728\u91D1\u571F\u65E5"[Math.floor(i.at/1440)%7]+"\u66DC"} ${Sc(i.at)}`},Ec=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Br=(i,t)=>{Ie(i).dataset.h!==t&&(Ie(i).dataset.h=t,Ie(i).innerHTML=t)};function Ga(){let i=cm(),t=i.act;Ie("clock").textContent=`${fe.day()}\u66DC ${fe.clock()}`;for(let n of Ie("people").children){let s=fe.by[n.dataset.v];n.setAttribute("aria-pressed",s===i);let r=am(s);n.lastChild.textContent!==r&&(n.lastChild.textContent=r)}Br("now",`${i.D.name}\uFF1A${Ec(am(i))}`),Br("why",t&&!i.talk&&t.why.length?`\u7406\u7531\uFF1A${t.why.map(n=>$p[n]).join("\u3001")}`:""),Br("also",t&&!i.talk&&t.phase!=="do"&&t.also.length?`\u8FF7\u3063\u305F\u3053\u3068\uFF1A${t.also.map(n=>dn[n.id].name).filter((n,s,r)=>r.indexOf(n)===s).join("\u3001")}`:""),Br("feel",Object.entries(o_).map(([n,s])=>{let r=i.need[n];return`<div class="${r<.3?"low":""}"><dt>${s}</dt><dd>${r>.7?"\u5341\u5206":r>.3?"\u3075\u3064\u3046":"\u8DB3\u308A\u306A\u3044"}</dd></div>`}).join("")),Br("plan",fe.plan(i.id).slice(0,3).map(n=>Ec(`${f_(n)} ${n.kind==="date"?`${fe.by[n.date.who.find(s=>s!==i.id)].D.name}\u3068\u7D04\u675F\uFF08${fe.S[n.date.spot].name}\uFF09`:dn[n.act].name}`)).join("<br>")||"\u3044\u307E\u306E\u3068\u3053\u308D\u3001\u306A\u3057");let e=Math.floor((fe.min-240)/1440);Br("log",fe.log.filter(n=>n.who===i.id&&Math.floor((n.min-240)/1440)===e).slice(-14).reverse().map(n=>`<li><time>${Sc(n.min)}</time><span>${Ec(dn[n.act].name)}${n.with?`\uFF08${fe.by[n.with].D.name}\uFF09`:""}\u3002${Ec(n.why.map(s=>$p[s]).join("\u3001"))}</span></li>`).join(""))}var sf=()=>{for(let i of Ie("speed").children)i.setAttribute("aria-pressed",+i.dataset.v===Xe.speed);Ie("over").setAttribute("aria-pressed",jn)},rf=()=>{try{localStorage.setItem(om,JSON.stringify({...Xe,town:fe.save()}))}catch{}};function um(i){fe=Zp({w:Je.day,seed:qn.has("seed")?+qn.get("seed"):Math.random()*1e9|0,min:qn.has("min")?+qn.get("min"):300}),i&&fe.load(i),window.__live={L:fe,get V(){return an},C:Mn,run:af,draw:nf,panel:Ga,turn:ef,G:_n}}function af(i){Ha+=i;let t=i*Xe.speed;t&&fe.step(t),_n.space.time=Ha;let e=Ai(fe.min),n=lm(e);n!==Cc&&ef(n),l_(e),(em-=i)<=0&&(em=.25,Ga()),(nm+=i)>5&&(nm=0,qn.has("seed")||rf())}function fm(i){requestAnimationFrame(fm);let t=Math.min(.05,(i-$u)/1e3);$u=i,!document.hidden&&(af(t),nf(t))}Ie("people").addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;Xe.who=t.dataset.v;let e=Pc();Mn.reset(e),Qn[Xe.who]&&an.setHero(Qn[Xe.who]),dm(),Ga()});Ie("speed").addEventListener("click",i=>{let t=i.target.closest("button");t&&(Xe.speed=+t.dataset.v,sf())});Ie("over").addEventListener("click",()=>{jn=!jn,zs=[0,0],Fs=1,sf()});Ie("again").addEventListener("click",()=>{um();for(let i of fe.all)fe.pose(i.id);Mn.reset(Pc()),rf(),Ga()});{let i=new Map,t=Ie("cv"),e=0;t.addEventListener("pointerdown",n=>{t.setPointerCapture(n.pointerId),i.set(n.pointerId,[n.clientX,n.clientY]),e=0}),t.addEventListener("pointermove",n=>{let s=i.get(n.pointerId);if(!s)return;let r=n.clientX-s[0],a=n.clientY-s[1];if(s[0]=n.clientX,s[1]=n.clientY,i.size===2){let[o,c]=[...i.values()],l=Math.hypot(o[0]-c[0],o[1]-c[1]);e&&jn&&(Fs=Us(Fs*e/l,.2,1.3)),e=l;return}if(jn){let o=330*Fs/Os[1]*1.1;zs[0]=Us(zs[0]-r*o,-260,260),zs[1]=Us(zs[1]-a*o*1.15,-220,220)}else Mn.look(-r*.006,a*.004)});for(let n of["pointerup","pointercancel"])t.addEventListener(n,s=>{i.delete(s.pointerId),e=0});t.addEventListener("wheel",n=>{n.preventDefault(),jn&&(Fs=Us(Fs*Math.exp(n.deltaY*.001),.2,1.3))},{passive:!1})}addEventListener("resize",tf);addEventListener("pagehide",()=>{fe&&!qn.has("seed")&&rf()});var Zu=null,dm=()=>{Zu=Qn[Xe.who].root.parent;for(let i in Qn)Qn[i].root.parent!==Zu&&Zu.add(Qn[i].root);hm()};(async()=>{Je.day=Fu(!0),Je.night=Fu(!1);for(let t of[Je.day,Je.night])t.lights=[],t.gate={...t.gate,hide:!0};Je.base={bg:Je.day.pal.bg.slice(),top:Je.day.pal.top.slice()},Je.L=Je.day.pal.light,["nagi","ren","kaya"].includes(Xe.who)||(Xe.who="nagi");let i=Xe.town;delete Xe.town,um(qn.has("seed")?null:i),Ie("people").innerHTML=fe.all.map(t=>`<button data-v="${t.id}"><b>${t.D.name}</b><span></span></button>`).join("");try{tm=await Ep("frame.bin?v=14")}catch(t){Ie("msg").textContent="\u30AD\u30E3\u30E9\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(t);return}for(let t of fe.all)Qn[t.id]=tm.make(t.id);_n.w=Je.day,ef(lm(Ai(fe.min))),an.setHero(Qn[Xe.who]),dm(),Ie("msg").hidden=!0,Ie("head").hidden=Ie("panel").hidden=!1,sf(),Ga(),tf(),new ResizeObserver(tf).observe(Ie("panel")),Mn.reset(Pc()),window.__ready=!0,qn.has("still")?(af(0),nf(1/60)):requestAnimationFrame(t=>{$u=t,fm(t)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
