(()=>{var J0=Object.create;var Lh=Object.defineProperty;var j0=Object.getOwnPropertyDescriptor;var K0=Object.getOwnPropertyNames;var Z0=Object.getPrototypeOf,$0=Object.prototype.hasOwnProperty;var Ph=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var gn=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ed=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of K0(e))!$0.call(i,s)&&s!==t&&Lh(i,s,{get:()=>e[s],enumerable:!(n=j0(e,s))||n.enumerable});return i};var vn=(i,e,t)=>(t=i!=null?J0(Z0(i)):{},ed(e||!i||!i.__esModule?Lh(t,"default",{value:i,enumerable:!0}):t,i));var Xo=gn((Sb,Wo)=>{(function(i){"use strict";let e=(u,g,x)=>u.map((T,y)=>T+g[y]*(x??1)),t=(u,g)=>u.map((x,T)=>x-g[T]),n=(u,g)=>u[0]*g[0]+u[1]*g[1]+u[2]*g[2],s=u=>{let g=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/g,u[1]/g,u[2]/g]},r=(u,g)=>[u[1]*g[2]-u[2]*g[1],u[2]*g[0]-u[0]*g[2],u[0]*g[1]-u[1]*g[0]],a=(u,g,x)=>u.map((T,y)=>T+(g[y]-T)*x),o=(u,g,x)=>u+(g-u)*x,c=(u,g,x)=>Math.max(g,Math.min(x,u)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function d(u,g,x){let T=s(a(g,s(e(u,g,.42)),x)),y=n(T,u),h=c(y,-.342,.588),_=s(r(u,[1,0,0])),S=t(T,u.map(L=>L*y)),A=n(S,_)>.02?s(S):_;return s(e(A.map(L=>L*Math.sqrt(1-h*h)),u,h))}function m(u,g){let x=u.q,T=s(x.sp),y=(O,F,k)=>{let V=[Math.cos(F),k||0,-Math.sin(F)],j=n(O,V);return s(t(V,[O[0]*j,O[1]*j,O[2]*j]))},h=s([Math.cos(x.pt||0),x.pdrop||0,-Math.sin(x.pt||0)]),_=y(T,x.pt||0,(x.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=e(S.pel,T,l.lo);let A=s(x.ch),L=y(A,x.tw||0,-(x.pdrop||0)*.5),b=r(L,A),p=s(x.hd);S.che=e(S.wai,A,l.up),S.nec=e(e(S.che,s(a(A,p,.4)),l.neck),b,.008),S.hea=e(e(S.nec,p,l.head*.92),[0,0,1],.012);for(let[O,F]of[["L",1],["R",-1]]){let k=x["g"+O]||0,V=s(x["a"+O]),j=Math.max(0,V[1]+.25);S["sh"+O]=e(e(e(S.che,L,(l.sh-j*.022)*F),A,-.034+j*.05+(x.br||0)*.02),b,k),S["el"+O]=e(S["sh"+O],V,l.ua);let J=s(x["f"+O]);S["wr"+O]=e(S["el"+O],J,l.fa),S["fd"+O]=J,S["ha"+O]=e(S["wr"+O],J,.075),S["hi"+O]=e(e(S.pel,h,l.hip*F),T,-.03);let z=s(x["t"+O]),K=s(x["s"+O]);S["kn"+O]=e(S["hi"+O],z,l.thigh),S["an"+O]=e(S["kn"+O],K,l.shin);let ie=x["p"+O],re=x["y"+O]||0,Y=[Math.sin(re),0,Math.cos(re)],se=s(t(Y,[K[0]*n(Y,K)*.3,K[1]*n(Y,K)*.3,K[2]*n(Y,K)*.3])),Q=x["d"+O]?s(x["d"+O]):d(K,Y,c(ie,0,1)),ne=s(r([1,0,0],Q));!x["d"+O]&&ne[1]>0&&Math.abs(ne[1])>.02&&ie<.2&&ne.forEach((be,ue)=>ne[ue]=-be);let fe=n(ne,K)<0?ne.map(be=>-be):ne;S["fw"+O]=Q,S["so"+O]=fe,S["tw"+O]=x["e"+O]?s(x["e"+O]):s(e(Q,fe,-.62*c(ie,0,1)*(K[2]<-.1&&K[1]<-.5?1:.25))),S["he"+O]=e(e(S["an"+O],Q,-.052),fe,l.ank),S["ba"+O]=e(e(S["an"+O],Q,.098),fe,l.ank),S["to"+O]=e(S["ba"+O],S["tw"+O],.062),S["b0"+O]=S["he"+O],S["b1"+O]=e(S["ba"+O],fe,.004),S["b2"+O]=S["to"+O]}let w=9;for(let O of["b0L","b1L","b2L","b0R","b1R","b2R"])w=Math.min(w,S[O][1]);u.lo!=null&&(w=u.lo);let B=x.w>=0?o(S.anL[2],S.anR[2],x.w):0,f=Math.cos(u.yaw),v=Math.sin(u.yaw),M=Math.cos(u.bank||0),R=Math.sin(u.bank||0),D=O=>{let F=O[1]-w,k=O[0]*M-F*R,V=O[0]*R+F*M,j=O[2]-B;return[k*f+j*v+g[0],V,-k*v+j*f+g[2]]},C=D([0,0,0]),P=O=>t(D(O),C),N={},G=/^(so|fw|tw|fd)[LR]$/;for(let O in S)N[O]=G.test(O)?P(S[O]):D(S[O]);N.low=w,N.up=P(T),N.left=P(_),N.cu=P(A),N.cl=P(L),N.cf=P(b),N.pf=P(r(_,T)),N.hu=P(p);let H=x.hy||0,X=[Math.sin(H),0,Math.cos(H)],Z=n(p,X);return N.hf=P(s(t(X,p.map(O=>O*Z)))),N.bodyL=P([1,0,0]),N.ground=[g[0],0,g[2]],N}i.LightJoints={L:l,joints:m},typeof Wo<"u"&&Wo.exports&&(Wo.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var yf=gn((Tb,Yo)=>{(function(i){"use strict";let e={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},t={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof Ph<"u"&&Xo();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(e[r]||e.rina,r,c):e[r]||e.rina,d=o||0,m=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*d],br:.25*d});return n.joints({q:m,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(e),joints:s,smile:r=>t[r]||0},typeof Yo<"u"&&Yo.exports&&(Yo.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var _f=gn((Cb,qo)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,d=.062,m=(F,k,V)=>Math.max(k,Math.min(V,F)),u=(F,k,V)=>F+(k-F)*V,g=F=>(F=m(F,0,1),F*F*(3-2*F)),x=F=>(F%1+1)%1,T=F=>{let k=Math.hypot(...F)||1;return F.map(V=>V/k)},y=(F,k,V)=>T(F.map((j,J)=>u(j,k[J],V)));function h(F,k){let V=0;for(;V<F.length-2&&F[V+1][0]<=k;)V++;let j=F[V],J=F[V+1],z=F[V-1]||[2*j[0]-J[0],j[1]],K=F[V+2]||[2*J[0]-j[0],J[1]],ie=J[0]-j[0],re=m((k-j[0])/ie,0,1),Y=(J[1]-z[1])/(J[0]-z[0])*ie,se=(K[1]-j[1])/(K[0]-j[0])*ie,Q=re*re,ne=Q*re;return(2*ne-3*Q+1)*j[1]+(ne-2*Q+re)*Y+(-2*ne+3*Q)*J[1]+(ne-Q)*se}let _={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=F=>Math.min(.62+.205*F,1.6+.051*F),A=F=>Math.min(.95,.59+.055*F),L=5.4,b=(n+s)*.997,p=64,w=.17,B=-.27,f=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function v(F,k){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},_,F),size:k||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:w,b:2,g:!0},R:{z:B,b:22,g:!0}}}}function M(F,k){let V=f[0],j=f[1],J=g(k),z=u(V.px,j.px,J);F.on=!1,F.set=J,F.f.L.z=w-z,F.f.R.z=B-z,F.slope=0,F.load=1,F.f.L.b=u(V.bL,j.bL,J),F.f.R.b=u(V.bR,j.bR,J),F.px=z*F.size}function R(F){F.on=!0,F.t=0,F.ph=.5,F.acc=.9,F.f.L.g=!0,F.f.R.g=!1,F.f.L.len=F.f.L.z+.5,F.f.L.z0=F.f.L.z,F.f.R.u0=.5,F.f.L.b0=null}let D=(F,k,V,j)=>4+1.55*Math.max(0,F-5.5)+Math.atan(k/c)/e+Math.atan(.0049*V*Math.abs(V)/c)/e+j*(j>0?26:17),C=F=>-.05-.27*Math.max(0,F.acc)+.16*Math.max(0,-F.acc)+(F.CL||A(F.v))*.47,P=F=>g(Math.max(0,F.acc)/.5),N=3.9;function G(F,k,V){let j=Math.max(0,k.v)/F.size;F.t+=V,F.v=j,F.acc+=(m((k.a||0)/L,-.6,1)-F.acc)*(1-Math.exp(-V/.1)),F.slope+=((k.slope||0)-F.slope)*(1-Math.exp(-V/.15)),F.tired=k.tired||0;let J=F.slope;F.SL=u(S(j),Math.min(S(j),Math.max(.6,j/N)),F.on?P(F):0)*F.st.len*(1-.6*J)*(1-.22*m((Math.abs(k.bend||0)-.35)/.65,0,1)),F.CL=A(j)*(1+1.2*J)*(1+.1*F.tired),F.sd=m(F.CL/(2*F.SL),.12,.42);let z=j*V,K=F.ph;F.hit="";let ie=k.hop;if(F.pre=0,F.leap){let re=F.leap;F.sd=re.c2/2,F.ph+=V*(1-re.c2)/2/re.tf,Math.floor(F.ph*2)>re.n&&(F.leap=null,F.abs=1,F.absT=re.tf)}else{let re=m(F.sd*2,.05,.98),Y=x(F.ph*2);if(F.abs&&Y>re&&(F.abs=0),ie&&ie.id!==F.did&&F.on){let Q=ie.d/F.size,ne=x(re-Y),fe=Math.max(0,Math.round(Q/F.SL-ne)),be=(ne+fe)*F.SL;be>.12&&(F.SL*=m(Q/be,.84,1.18)),fe===0&&Y<re&&(F.pre=1,F.preT=ie.tf)}F.ph+=z/(2*F.SL);let se=x(F.ph*2);F.pre&&se>=re&&(F.leap={tf:ie.tf,c2:re,n:Math.floor(F.ph*2)},F.did=ie.id,F.pre=0)}for(let re of["R","L"]){let Y=re==="R"?0:.5,se=x(F.ph+Y),Q=x(K+Y),ne=F.f[re];se<Q&&(ne.g=!0,ne.out=!1,ne.z=C(F),ne.z0=ne.z,ne.len=F.CL,F.hit=re==="R"?"right":"left",F.n++),ne.g&&(ne.z-=z,ne.s=m((ne.z0-ne.z)/ne.len,0,1),(ne.out||ne.z<=ne.z0-ne.len||se>=Math.max(F.sd,.44))&&(ne.g=!1,ne.u0=Math.min(se,.6)))}}let H=(F,k)=>(k*15+4*(1-g(F/.25)))*(1-g((F-.3)/.2))+(58+8*k)*Math.pow(g((F-.34)/.86),1.05);function X(F,k,V,j,J){let z=Math.atan(J||0);j-=F*(J||0);let K,ie,re,Y;do K=k*e-z,ie=F-o*Math.cos(K)+a*Math.sin(K)-V,re=j-(o*Math.sin(K)+a*Math.cos(K)+.004),Y=Math.hypot(ie,re),k+=.4;while(Y>b&&ie<0&&k<p);let se=Y>b;return Y=m(Y,.3,b),{th:(Math.atan2(ie,re)+Math.acos(m((n*n+Y*Y-s*s)/(2*n*Y),-1,1)))/e,out:se,kn:180-Math.acos(m((n*n+s*s-Y*Y)/(2*n*s),-1,1))/e,b:K}}function Z(F,k){k=k||{};let V=F.st,j=F.v,J=Math.max(0,F.acc),z=Math.max(0,-F.acc),K=k.tired||0,ie=F.on&&k.dig||0,re=ie*(1-K*.28),Y=P(F),se=F.on?g((ie-.62)/.34)*(1-K*.25)*(1-.6*Y):0,Q=k.br||0,ne=F.slope,fe=F.sd,be=m(j/6.5,0,1.1),ue=x(F.ph),Ee=f[0],ge=f[1],Te=V.rd||{},He=Xe=>u(Ee[Xe],ge[Xe]+(Te[Xe]||0),F.set),Oe=F.on?g(F.t/.42):0,W=Math.cos(t*2*ue),Pe=F.on?m(.35+j/4,0,1):0,Ve=D(j*F.size,F.acc*L*F.size,k.wind==null?j*F.size:k.wind,ne)+V.lean+15*Y+2.2*W*be,je=Ve*.93-3*W*be+K*4+re*1.5-Q*2.2,Ce=Math.min(Ve*.42,22)-4+K*2.5*(1+Math.sin(t*2*ue)*.8)-Q*1.5*(ie+K)+V.head,de=.17*Pe*V.twist*Math.cos(t*(ue-.8))*(1+J*.5+re*.2),xe=-de*(1.75+.95*re+.45*se+.4*K),Re=F.SL/Math.max(1.2,j),U=x(ue*2),E=m(fe*2,.05,.98),te=Re*E,ve=F.leap?F.leap.tf:Re-te,pe=F.leap?Math.sin(Math.PI*m((U-E)/(1-E),0,1)):0,_e=c*ve/2,ye=.835-.085*J-.012*K,oe=(U-E)/(1-E)*ve,he=Xe=>Math.min(.1,c*Xe/2*te/Math.PI*1.1),Ae=Math.min(.05,_e*te/Math.PI*1.25+.006)*V.bounce*(1+K*.3),Ie=g(U/E),q=F.pre?u(Ae,Math.max(Ae,he(F.preT)),Ie):F.abs?u(Math.max(Ae,he(F.absT)),Ae,Ie):Ae,me=Math.sin(Math.PI*m(U/E,0,1));F.load=F.on?U<E?1+q*Math.pow(Math.PI/te,2)/c*me:0:1;let Se=U<E?ye-q*me:ye+(_e*oe-c*oe*oe/2)*(F.leap?1:V.bounce);Ve+=3*pe,je-=2*pe,Oe<1&&(Ve=u(He("sp"),Ve,Oe),je=u(He("ch"),je,Oe),Ce=u(He("hd"),Ce,Oe),de=u(He("pt"),de,Oe),xe=u(He("tw"),xe,Oe),Se=u(He("Y"),Se,Oe));let Le=U<E?Math.sin(Math.PI*U/E):0,Be=ue<.5?-1:1,Ne=Be*(.022*Le*be+.03*K*Math.sin(Math.PI*U))*Oe,Ze=Be*.07*Le*be*Oe,Me={w:-1,hy:0,ph:ue,amp:1,roll:0,pt:de,tw:xe,pdrop:Ze,px:F.on?0:F.px||0},it=(Xe,ut)=>[Xe,-Math.cos(ut),Math.sin(ut)],Qe=(25+5.6*Math.min(j,7.6))*V.knee*(1-K*.13)+J*6+re*(19-15*Y)+se*9+ne*90,Ue=(52+10*Math.min(j,7.4))*V.kick*(1-K*.07)-J*24+re*8+se*6;for(let[Xe,ut,Qt]of[["R",-1,0],["L",1,.5]]){let dt=F.f[Xe],Ti=x(ue+Qt),Zi=[Math.sin(ut*.05),0,Math.cos(.05)],$i=-.03*Math.sin(Ve*e)-Math.sin(de)*r*ut,es=Se-.03*Math.cos(Ve*e),It,nn,sn;Me["y"+Xe]=ut*.05;let ts=Rt=>[Zi[0]*Math.cos(Rt),-Math.sin(Rt),Math.cos(Rt)];if(dt.g){F.on&&(dt.b=F.n<1&&Xe==="L"?u(dt.b0=dt.b0==null?dt.b:dt.b0,62,g((dt.s||0)/.95)):H(dt.s||0,J)+60*ne*(1-g((dt.s||0)/.3)));let Rt=X(dt.z,dt.b,$i,es,ne);It=Rt.th,nn=Rt.kn,sn=ts(Rt.b),dt.th=It,dt.kn=nn,dt.ba=Rt.b,dt.out=Rt.out&&F.on&&dt.z<0,Me["e"+Xe]=[Zi[0],ne-.02,1],Me["p"+Xe]=m(Rt.b/1.1,0,1)}else{let Rt=dt.u=m((Ti-(dt.u0||0))/(1-(dt.u0||0)),0,1),I=.17*Pe*V.twist*Math.cos(t*(Qt-.8+(ut<0,0)))*(1+J*.5),$=X(C(F),H(0,J)+60*ne,-.03*Math.sin(Ve*e)-Math.sin(I)*r*ut,ye-.03,ne),ce={th:dt.th,kn:dt.kn};if(ce.th==null){let st=X(dt.z,dt.b,$i,es,ne);ce.th=dt.th=st.th,ce.kn=dt.kn=st.kn}let ae=Math.max(Qe,$.th+8),le=Math.max(Ue,ce.kn+10);It=h([[-.1,ce.th+7],[0,ce.th],[.1,ce.th+1-6*se],[.3,u(ce.th,ae,.36-.05*se)],[.55,ae*.94],[.68,ae],[.84,u(ae,$.th,.45)],[1,$.th],[1.1,$.th-9]],Rt),nn=h([[-.1,ce.kn-4],[0,ce.kn],[.14,u(ce.kn,le,.6-.12*se)],[.36,le],[.56,le*.9],[.76,u(le,$.kn,.55)],[.92,Math.max(9,u(le,$.kn,.97))],[1,$.kn],[1.1,$.kn+6]],Rt),pe&&(Ti>.5?(It+=20*pe,nn=Math.max(8,nn-6*pe)):(It-=9*pe,nn+=16*pe));let De=dt.ba==null?dt.b*e:dt.ba,We=$.b,Fe=.045*Math.sin(Math.PI*m(Rt,0,1)),ke=0,Je,Ke;do{let st=(It-nn)*e,Ye=st+(88-36*Math.exp(-Rt*9))*e;sn=y(y([Zi[0]*.8,-Math.cos(Ye),Math.sin(Ye)],ts(De),1-g(Rt/.22)),ts(We),g((Rt-.66)/.34)),Ke=y([Zi[0],ne-.02,1],sn,g(Rt/.16));let rt=es-n*Math.cos(It*e)-s*Math.cos(st),bt=Math.hypot(sn[0],sn[2]),gt=-a*bt*(sn[2]<0?-1:1);Je=Math.min(rt+gt-l*sn[1],rt+gt+o*sn[1],rt+gt+o*sn[1]+d*Ke[1])-Fe-ne*($i+n*Math.sin(It*e)+s*Math.sin(st)),Je<0&&(It+=Math.min(3,-Je*90),nn+=Math.min(6,-Je*180))}while(Je<-.001&&++ke<14);Me["p"+Xe]=.2,Me["e"+Xe]=Ke}Me["d"+Xe]=sn,Me["t"+Xe]=it(-ut*.05+ut*.03*K,It*e),Me["s"+Xe]=it(-ut*.015,(It-nn)*e);let ci=Math.cos(t*(Ti-.29)),mn=ci*(1+.3*re*(1-ci*ci)),Ei=-ut*(k.bend||0),Ci=(14+26*be+J*15+re*25+se*12)*V.arm*(1-K*.16)*(Ei>0?1+.22*Ei:1+.32*Ei),Vs=O(F,Xe),Jn=-13-27*Y+Ci*(1-.24*Y)*mn+(mn>0?3:0)-4*re,ns=93+V.elbow+(11+24*re)*Math.max(0,mn)+11*Math.min(0,mn)-14*Math.exp(-Math.pow((mn+.1)/.35,2))-K*6-re*10*Math.max(0,-mn),Ws=.16+.12*Math.max(0,-mn)+K*.16+V.out+.12*Math.max(0,Ei)+.2*pe,is=F.on?g(F.t/.3):0;Jn=u(Vs[0],Jn,is),Ws=u(Vs[1],Ws,is),ns=u(Vs[2],ns,is);let kr=(Jn+ns)*e;Jn*=e,Me["a"+Xe]=[ut*Ws,-Math.cos(Jn),Math.sin(Jn)],Me["f"+Xe]=[-ut*u(.05,.42,m(.5+mn*.5,0,1))*u(.3,1,is),-Math.cos(kr),Math.sin(kr)],Me["g"+Xe]=mn*.03*be}return Me.br=Q*.9+K*.7+ie*.25,Me.lo=-Se,Me.sp=[Ne,Math.cos(Ve*e),Math.sin(Ve*e)],Me.ch=[-Ne*.7+(k.turn||0),Math.cos(je*e),Math.sin(je*e)],Me.hd=[Ne*.3+Math.sin(t*ue)*(.03*K+.05*K*ie),Math.cos(Ce*e),Math.sin(Ce*e)],Me}let O=(F,k)=>f[0].arm["a"+k].map((V,j)=>u(V,f[1].arm["a"+k][j]+(F.st.rd&&j!==1?j?F.st.rd.el||0:(k==="L"?-1:1)*(F.st.rd.arm||0):0),F.set));i.LightStride={create:v,stand:M,go:R,step:G,pose:Z,STYLE:_,AMAX:L,stepLen:S,contact:A,lean:D},typeof qo<"u"&&qo.exports&&(qo.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var Mf=gn((Rb,Qo)=>{(function(i){"use strict";let e={wait:[142,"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",15],joy:[171,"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",30],up:[186,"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",30]},t=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=t.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(e[c][1]):Buffer.from(e[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let d=a(c),m=e[c][0],u=Math.max(0,Math.min(m-1.001,l*e[c][2])),g=Math.floor(u),x=u-g,T=h=>(d[g*s+h]+(d[(g+1)*s+h]-d[g*s+h])*x)/126,y={pL:0,pR:0};return t.forEach((h,_)=>{y[h]=[T(_*3),T(_*3+1),T(_*3+2)]}),n.forEach((h,_)=>{y[h]=T(t.length*3+_)*2}),y}i.LightActs={at:o,secs:c=>e[c][0]/e[c][2]},typeof Qo<"u"&&Qo.exports&&(Qo.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var bf=gn((Lb,Jo)=>{(function(i){"use strict";let e={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},t={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,_)=>Object.assign({},_==="body"?e:_==="wear"?n:t,(s[h]||{})[_]);function a(h,_){let S=Math.pow(h.H/159,.35),A=_.leftUpperLeg[1],L=_.leftFoot[1],b=_.leftLowerLeg[1],p=_.neck[1],w=_.head[1],B=(h.H/100-S*(1.59-w)-L*S)/((b-L)*h.leg*h.shin+(A-b)*h.leg+(p-A)*h.tor+(w-p)*h.nk),f=(S+B)/2,v={hips:[B*h.hi*1.045,B*h.tor,B*(1+(h.hi-1)*.8)],spine:[B*h.wa*1.03,B*h.tor,B*(1+(h.wa-1)*.9)],chest:[B*(h.wa+h.ch)/2*1.05,B*h.tor,B*h.ch*1.05],upperChest:[B*h.ch*1.05,B*h.tor,B*h.ch*1.05],neck:[B*(1+(h.ch-1)*.4),B*h.nk,B],head:[S,S,S]};for(let M of["left","right"])v[M+"Shoulder"]=[B*(1+(h.sh-h.ch)*2.2+(h.ch-1)),B,B],v[M+"UpperArm"]=[B*h.arm,B*h.gA,B*h.gA],v[M+"LowerArm"]=[B*h.arm,B*h.gF,B*h.gF],v[M+"Hand"]=[f,f,f],v[M+"UpperLeg"]=[B*h.gT,B*h.leg,B*h.gT],v[M+"LowerLeg"]=[B*h.gC,B*h.leg*h.shin,B*h.gC],v[M+"Foot"]=v[M+"Toes"]=[S,S,S];return v}let o=(h,_,S)=>{let A=a(r(h,"body"),_),L=_.leftUpperLeg[1],b=_.leftLowerLeg[1],p=_.leftFoot[1];return((L-b)*A.leftUpperLeg[1]+(b-p)*A.leftLowerLeg[1]+p*A.leftFoot[1])/L/S};function c(h,_,S,A,L){let b=a(r(h,"body"),A),p=o(h,A,L),w=_.length,B={},f=[],v=[];_.forEach((Z,O)=>{B[Z]=O,f[O]=S[Z]==null?-1:B[S[Z]],v[O]=b[Z].map(F=>F/L)});let M=_.map(Z=>A[Z]),R=_.map(()=>[0,0,0]),D=["left","right"].map(Z=>({u:B[Z+"UpperLeg"],l:B[Z+"LowerLeg"],f:B[Z+"Foot"],t:B[Z+"Toes"],b:[A[Z+"Toes"][0],0,A[Z+"Toes"][2]]})),C=(Z,O,F)=>{let k=O*12,V=[0,0,0];for(let j=0;j<3;j++)V[j]=Z[k+j*4]*F[0]+Z[k+j*4+1]*F[1]+Z[k+j*4+2]*F[2]+Z[k+j*4+3];return V},P=(Z,O,F)=>{let k=O*12,V=M[O];for(let j=0;j<3;j++)Z[k+j*4+3]=F[j]-(Z[k+j*4]*V[0]+Z[k+j*4+1]*V[1]+Z[k+j*4+2]*V[2])},N=(Z,O,F,k)=>{let V=O*12,j=F[1]*k[2]-F[2]*k[1],J=F[2]*k[0]-F[0]*k[2],z=F[0]*k[1]-F[1]*k[0],K=F[0]*k[0]+F[1]*k[1]+F[2]*k[2],ie=1/(1+K),re=[K+j*j*ie,j*J*ie-z,j*z*ie+J,j*J*ie+z,K+J*J*ie,J*z*ie-j,j*z*ie-J,J*z*ie+j,K+z*z*ie];for(let Y=0;Y<3;Y++){let se=Z[V+Y],Q=Z[V+4+Y],ne=Z[V+8+Y];for(let fe=0;fe<3;fe++)Z[V+fe*4+Y]=re[fe*3]*se+re[fe*3+1]*Q+re[fe*3+2]*ne}},G=(Z,O)=>[Z[0]-O[0],Z[1]-O[1],Z[2]-O[2]],H=Z=>Math.hypot(Z[0],Z[1],Z[2]),X=Z=>{let O=H(Z)||1;return[Z[0]/O,Z[1]/O,Z[2]/O]};return Z=>{let O=D.map(V=>C(Z,V.u,M[V.u])),F=D.map(V=>C(Z,V.f,V.b));for(let V=0;V<w;V++){let j=V*12,J=f[V],z=M[V],K=R[V];if(J<0){let ie=C(Z,V,z);K[0]=ie[0],K[1]=ie[1],K[2]=ie[2]}else{let ie=J*12,re=M[J];for(let Y=0;Y<3;Y++)K[Y]=R[J][Y]+Z[ie+Y*4]*(z[0]-re[0])+Z[ie+Y*4+1]*(z[1]-re[1])+Z[ie+Y*4+2]*(z[2]-re[2])}for(let ie=0;ie<3;ie++)for(let re=0;re<3;re++)Z[j+ie*4+re]*=v[V][re];P(Z,V,K)}let k=[0,1,2].map(V=>(p*(O[0][V]+O[1][V])-R[D[0].u][V]-R[D[1].u][V])/2);for(let V=0;V<w;V++)for(let j=0;j<3;j++)R[V][j]+=k[j],Z[V*12+j*4+3]+=k[j];return D.forEach((V,j)=>{let J=R[V.u],z=R[V.l],K=R[V.f],ie=C(Z,V.f,V.b),re=H(G(z,J)),Y=H(G(K,z)),se=[0,1,2].map(W=>p*F[j][W]+K[W]-ie[W]),Q=G(se,J),ne=Math.min(H(Q),(re+Y)*.9998),fe=X(Q),be=G(z,J),ue=be[0]*fe[0]+be[1]*fe[1]+be[2]*fe[2],Ee=X(be.map((W,Pe)=>W-fe[Pe]*ue)),ge=(re*re+ne*ne-Y*Y)/(2*ne),Te=Math.sqrt(Math.max(0,re*re-ge*ge)),He=J.map((W,Pe)=>W+fe[Pe]*ge+Ee[Pe]*Te),Oe=J.map((W,Pe)=>W+fe[Pe]*ne);N(Z,V.u,X(G(z,J)),X(G(He,J))),N(Z,V.l,X(G(K,z)),X(G(Oe,He))),P(Z,V.u,J),P(Z,V.l,He);for(let W of[V.f,V.t])for(let Pe=0;Pe<3;Pe++)Z[W*12+Pe*4+3]+=Oe[Pe]-K[Pe]}),Z}}let l=h=>{let _=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/_,h[1]/_,h[2]/_]},d=(h,_,S)=>l(h.map((A,L)=>A+(_[L]-A)*S));function m(h,_){let S=r(_,"move"),A=Object.assign({},h),L=Math.PI/180;for(let[w,B]of[["L",1],["R",-1]])A["a"+w]=d([B*.2,-.97,.05],h["a"+w],S.arm),A["f"+w]=d([B*.05,-.96,.27],h["f"+w],S.arm);A.sp=d([0,1,0],h.sp,S.body),A.ch=d([0,1,0],h.ch,S.body),A.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*S.turn;let b=S.head*L,p=A.hy;A.hd=l(h.hd.map((w,B)=>w+[Math.sin(p),0,Math.cos(p)][B]*Math.tan(b)));{let w=Math.hypot(A.hd[0],A.hd[2]),B=Math.atan2(w,A.hd[1]),f=26*L,v=f*Math.tanh(B/f),M=w>1e-4?Math.sin(v)/w:0;A.hd=[A.hd[0]*M,Math.cos(v),A.hd[2]*M]}return A}let u=h=>Math.atan2(Math.sin(h),Math.cos(h)),g=(h,_,S)=>{let A=Object.assign({},h);for(let L in _){let b=_[L],p=h[L];A[L]=Array.isArray(b)?Array.isArray(p)?l(p.map((w,B)=>w+(b[B]-w)*S)):b:typeof p=="number"||p==null?(p||0)+(L==="hy"||L==="pt"||L==="tw"?u(b-(p||0)):b-(p||0))*S:b}return A},x={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},T=null;function y(h,_,S){let A=i.LightActs,L=r(_,"move"),b=A.secs("wait"),p=1.6,w=(S*L.tempo+40-L.late)%(b+p),B=Math.min(1,w/1.2,Math.max(0,b-w)/1.2);if(B<=0)return h;let f=B*B*(3-2*B),v=A.at("wait",w),M=Object.assign({},h);T=T||A.at("wait",0);for(let R in x){let D=f*x[R]*(R==="sp"||R==="ch"?L.body:R==="hd"?1:L.arm);M[R]=l(h[R].map((C,P)=>C+(v[R][P]-T[R][P])*D))}return M.hy=(h.hy||0)+.5*Math.tanh(u(v.hy-T.hy)*L.turn/.5)*f,M.tw=(h.tw||0)+u(v.tw-T.tw)*f*L.body*.6,M}i.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:m,blend:g,sway:y},typeof Jo<"u"&&Jo.exports&&(Jo.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var wf=gn((Pb,jo)=>{(function(i){"use strict";let t=Math.PI*2,n=(h,_,S)=>Math.max(_,Math.min(S,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,_)=>({wear:_||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(h,_)=>{let S=Math.cos(_),A=Math.sin(_),L=h[1]*S-h[2]*A;h[2]=h[1]*A+h[2]*S,h[1]=L};function d(h,_,S,A){let L=Math.max(1,Math.ceil(A/.006)),b=A/L,p=t*a.f,w=_.on&&_.v>.8?n(_.load,0,4)-1:0,B=_.tired||0;for(let D=0;D<L;D++)h.sv+=(w*9.8-p*p*h.s-2*a.z*(1-B*.3)*p*h.sv)*b,h.s+=h.sv*b,h.h+=(h.s-h.h)*(1-Math.exp(-b/.045));let f=Math.PI/180,v=n(h.s,-.035,.045),M=n(h.h,-.035,.045),R=1+B*.4;l(S.ch,v*a.chest*R*f),l(S.hd,M*a.nod*R*f);for(let D of r)S["f"+D][1]-=v*a.arm;return h.br=-v*a.sh,S}function m(h,_,S,A,L){let b=h.o,p=b.l;h.a||(h.a=_.slice());let w=Math.max(1,Math.ceil(L/.008)),B=L/w,f=h.a,v=0;for(let M=0;M<3;M++)v=Math.max(v,Math.abs(_[M]-f[M]));if(v>.5){h.a=_.slice();return}h.w||(h.w=h.x.map(M=>M.map((R,D)=>R+f[D])));for(let M=1;M<=w;M++){let R=_.map((C,P)=>f[P]+(C-f[P])*M/w),D=R;for(let C=0;C<2;C++){let P=h.w[C],N=h.v[C],G=P.slice();for(let X=0;X<3;X++){let Z=R[X]-(X===1?p*(C+1):0),O=(X===1?-9.8:0)+S[X]*b.drag*(1+C*.35)-A[X]-b.c*N[X]-b.k*(P[X]-Z);N[X]+=O*B,P[X]+=N[X]*B}let H=Math.hypot(P[0]-D[0],P[1]-D[1],P[2]-D[2])||1;if(H>p)for(let X=0;X<3;X++)P[X]=D[X]+(P[X]-D[X])*p/H;for(let X=0;X<3;X++)N[X]=n((P[X]-G[X])/B,-9,9);D=P}}h.a=_.slice();for(let M=0;M<2;M++)for(let R=0;R<3;R++)h.out[M][R]=h.w[M][R]-_[R]+(R===1?p*(M+1):0)}let u=(h,_)=>h>0?_*Math.tanh(h/_):h;function g(h,_,S){h.out.forEach((A,L)=>{let b=h.o.l/.17*(L+1),p=A[0]*_+A[2]*S,w=A[0]*S-A[2]*_,B=u(p,.022*b),f=Math.sign(w)*u(Math.abs(w),.055*b);A[0]=B*_+f*S,A[2]=B*S-f*_,A[1]=u(A[1],.03*b+.6*Math.max(0,-B))})}let x={max:.075,half:45,idle:1.1,wave:[3,3.2]};function T(h,_,S,A){let L=Math.max(S,x.idle),b=Math.hypot(_[0],_[2]),p=Math.min(1,A*6),w=h.flow;if(b>.05){w[0]+=(_[0]/b-w[0])*p,w[1]+=(_[2]/b-w[1])*p;let f=Math.hypot(w[0],w[1])||1;w[0]/=f,w[1]/=f}w[2]=(w[2]+A*(x.wave[0]+x.wave[1]*L)/Math.sqrt(h.wear.topW))%(t*100);let B=f=>x.max*L*L/(L*L+x.half*f);h.flap[0]+=(B(h.wear.topW)-h.flap[0])*p,h.flap[1]+=(B(h.wear.legW)*.8-h.flap[1])*p,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function y(h,_,S,A,L,b){if(!L)return h;let p=_.v*(_.size||1),w=Math.sin(A),B=Math.cos(A),f=_.wf==null?p:_.wf,v=_.ws||0,M=Math.hypot(f,v),R=M*f,D=M*v,C=[-w*R+B*D,.1*R,-B*R-w*D],P=(_.acc||0)*5.4,N=_.al||0,G=[w*P+B*N,0,B*P-w*N],H=h.tm=(h.tm||Math.random()*9)+L,X=M*M*.055*(Math.sin(H*31)+.6*Math.sin(H*47+1));if(C[1]+=X,C[0]+=B*X*.6,C[2]-=w*X*.6,m(h.hair,S.hea,C,G,L),g(h.hair,w,B),m(h.cloth,S.pel,C,G,L),T(h,C,M,L),b===0)return h;let Z=_.tired||0,O=_.slope||0,F=n(_.load||0,0,4)/3.4,k=_.on&&p>.5?1:0;return r.forEach((V,j)=>{let J=_.f[V],z=J.g&&k,K=J.s||0,ie=J.u||0,re=h.act[V],Y=h.sh[V],se=(Ee,ge,Te)=>s((Te-Ee)/(ge-Ee)),Q=1+.3*Math.max(0,_.acc),ne=k?z?[F*(1.05-se(.4,.95,K))*Q+Math.max(0,-O)*2.5,.6*(1-se(.1,.6,K)),F*(.35+.75*se(.15,.55,K))*Q+Math.max(0,O)*2.5]:[.3*se(.6,.85,ie)+.2*(1-se(.1,.4,ie)),.85*se(.6,.85,ie),.35*se(.8,1,ie)]:[_.set*.6,_.set*.3,_.set*.6];for(let Ee=0;Ee<3;Ee++){let ge=n(ne[Ee],0,1.15);re[Ee]+=(ge-re[Ee])*(1-Math.exp(-L/(ge>re[Ee]?.022:.05)))}if(z&&!h.was[V]){let Ee=a.shake[2]*n(p/6.5,0,1.2)*(1+Z*.25-O*2);Y[1]-=Ee,Y[3]-=Ee*.8}h.was[V]=z;let fe=Math.max(1,Math.ceil(L/.004)),be=L/fe;for(let Ee=0;Ee<fe;Ee++)for(let ge of[0,2]){let Te=ge?re[2]:Math.max(re[0],re[1]),He=t*(a.shake[0]+4*Te);Y[ge+1]+=(-He*He*Y[ge]-2*(a.shake[1]+.2*Te)*He*Y[ge+1])*be,Y[ge]+=Y[ge+1]*be}let ue=b??1;for(let Ee=0;Ee<3;Ee++){let ge=h.mu[j*4+Ee],Te=Y[Ee===2?2:0]*ue;ge[0]=a.bulge[Ee]*re[Ee]*ue,ge[1]=w*Te*-.35,ge[2]=Te,ge[3]=B*Te*-.35}}),h}i.LightWeight={create:c,body:d,soft:y,P:a,F:x},typeof jo<"u"&&jo.exports&&(jo.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var Af=gn((Ib,Ko)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,d=.62,m=(w,B,f)=>Math.max(B,Math.min(f,w)),u=(w,B,f)=>w+(B-w)*f,g=w=>(w=m(w,0,1),w*w*(3-2*w)),x=w=>(w%1+1)%1;function T(w,B){let f=0;for(;f<w.length-2&&w[f+1][0]<=B;)f++;let v=w[f],M=w[f+1],R=w[f-1]||[2*v[0]-M[0],v[1]],D=w[f+2]||[2*M[0]-v[0],M[1]],C=M[0]-v[0],P=m((B-v[0])/C,0,1),N=(M[1]-R[1])/(M[0]-R[0])*C,G=(D[1]-v[1])/(D[0]-v[0])*C,H=P*P,X=H*P;return(2*X-3*H+1)*v[1]+(X-2*H+P)*N+(-2*X+3*H)*M[1]+(X-H)*G}let y={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=w=>.36+.24*w,_=(w,B)=>({ph:.1,k:0,v:0,SL:.6,size:B||1,st:Object.assign({},y,w),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(w,B,f,v){B=Math.max(0,B)/w.size,w.v=B,w.k+=((B>.12?1:0)-w.k)*(1-Math.exp(-f/.22)),w.slope+=((v||0)-w.slope)*(1-Math.exp(-f/.3)),w.SL=h(B)*w.st.len*(1-.5*Math.abs(w.slope));let M=w.ph;w.ph+=B*f/(2*w.SL),w.hit="";for(let[R,D]of[["right",0],["left",.5]])x(w.ph+D)<x(M+D)&&(w.hit=R)}let A=w=>w<.09?-17*(1-g(w/.09)):w<.36?0:52*Math.pow(g((w-.36)/.36),1.15);function L(w,B){let f=B*e;return f<0?[w-c+c*Math.cos(f)+a*Math.sin(f),a*Math.cos(f)-c*Math.sin(f)]:[w+o-o*Math.cos(f)+a*Math.sin(f),o*Math.sin(f)+a*Math.cos(f)]}function b(w,B,f,v){let M=w-f,R=v-B,D=Math.hypot(M,R);return D=m(D,.3,l),{th:(Math.atan2(M,R)+Math.acos(m((n*n+D*D-s*s)/(2*n*D),-1,1)))/e,kn:180-Math.acos(m((n*n+s*s-D*D)/(2*n*s),-1,1))/e}}function p(w,B){let f=w.st,v=w.k,M=x(w.ph),R=2*w.SL,D=w.slope,C=Math.cos(t*M),P=B||0,N=u(.862,.853+.021*f.bounce*Math.cos(t*2*(M-.31))-Math.max(0,D)*.05,v),G=.085*f.twist*v*Math.cos(t*(M-.98)),H=-G*.9,X=f.sp+2.2*v+D*40,Z=X*.6-1.2*P,O=-.017*v*Math.sin(t*(M+0)),F=.05*v*Math.sin(t*(M-.04)),k={w:-1,hy:0,ph:M,amp:1,roll:0,pt:G,tw:H,pdrop:-F,px:0},V=(K,ie)=>[K,-Math.cos(ie),Math.sin(ie)],j=N-.03,J=.5*d*R*.98;w.load=1;for(let[K,ie,re]of[["R",-1,0],["L",1,.5]]){let Y=x(M+re),se=-Math.sin(G)*r*ie-.03*Math.sin(X*e),Q=w.f[K],ne,fe,be,ue=W=>{let Pe=A(W),Ve=L(J-W*R-.035,Pe),je=D*Ve[0];return Object.assign(b(Ve[0],Ve[1]+je,se,j),{b:Pe})};if(Q.g=Y<d,Y<d){let W=ue(Y);ne=W.th,fe=W.kn,be=W.b,Q.s=Y/d}else{let W=(Y-d)/(1-d),Pe=ue(d),Ve=ue(d-.03),je=ue(0),Ce=L(J-.035,-17),de=(Pe.kn-Ve.kn)/.03*(1-d),xe=(Pe.th-Ve.th)/.03*(1-d),Re=Math.max(60,Pe.kn+14)+Math.max(0,D)*90;fe=T([[-.12,Pe.kn-de*.12],[0,Pe.kn],[.32,Re],[.55,Re*.78],[.8,u(Re,je.kn,.72)],[1,je.kn],[1.1,je.kn+2]],W),ne=T([[-.12,Pe.th-xe*.12],[0,Pe.th],[.32,u(Pe.th,je.th+6,.62)],[.62,je.th+6+Math.max(0,D)*60],[.85,je.th+3],[1,je.th],[1.1,je.th-2]],W),be=u(u(Pe.b,4,g(W/.5)),-17,g((W-.45)/.5)),Q.s=1,Q.u=W}let Ee=b(-.02+ie*.012,a,se,j);ne=u(Ee.th,ne,v),fe=u(Ee.kn,fe,v),be=u(0,be,v);let ge=be*e-Math.atan(D)*(Y<d?1:.5);k["t"+K]=V(ie*u(.03,-.045,v)-O*.4,ne*e),k["s"+K]=V(ie*-.012*v-O*.4,(ne-fe)*e),k["d"+K]=[Math.sin(ie*.09)*Math.cos(ge),-Math.sin(ge),Math.cos(ge)];{let W=Y<d?1-g((be-2)/-6):1-g((Y-d)/.12),Pe=k["d"+K];k["e"+K]=[u(Pe[0],ie*.09,W),u(Pe[1],D,W),u(Pe[2],1,W)]}k["p"+K]=0,k["y"+K]=ie*.09;let Te=Math.cos(t*(Y-.52)),He=(Te>0?17:21)*Te*f.arm*v-3,Oe=14+f.elbow+(Te>0?17:5)*Te*v*f.arm+3;k["a"+K]=[ie*(.15+f.out),-Math.cos(He*e),Math.sin(He*e)],k["f"+K]=[ie*-.02,-Math.cos((He+Oe)*e),Math.sin((He+Oe)*e)],k["g"+K]=.01*Te*v}k.br=P*.35,k.lo=-N,k.sp=[O,Math.cos(X*e),Math.sin(X*e)],k.ch=[-O*.9,Math.cos(Z*e),Math.sin(Z*e)];let z=f.hd+1.2*v*Math.cos(t*2*(M-.1));return k.hd=[O*.3,Math.cos(z*e),Math.sin(z*e)],k}i.LightGait={create:_,step:S,pose:p,stepLen:h,SD:d},typeof Ko<"u"&&Ko.exports&&(Ko.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Lr=gn((zb,nl)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=typeof nl<"u"&&nl.exports,s=n?Xo():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(C,P){let N=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(C,P)}finally{Object.assign(s.L,N)}}let o=(C,P,N)=>Math.max(P,Math.min(N,C)),c=(C,P,N)=>C+(P-C)*N,l=C=>(C=o(C,0,1),C*C*(3-2*C)),d=C=>(C%1+1)%1,m=(C,P)=>1-Math.exp(-C/P);function u(C,P,N,G,H){let X=2/G,Z=X*H,O=1/(1+Z+.48*Z*Z+.235*Z*Z*Z),F="~"+P,k=C[P]-N,V=((C[F]||0)+X*k)*H;C[F]=((C[F]||0)-X*V)*O,C[P]=N+(k+V)*O}let g=(C,P,N)=>C.map((G,H)=>G+P[H]*(N??1)),x=(C,P)=>C.map((N,G)=>N-P[G]),T=(C,P)=>C[0]*P[0]+C[1]*P[1]+C[2]*P[2],y=C=>Math.hypot(C[0],C[1],C[2]),h=C=>{let P=y(C)||1;return C.map(N=>N/P)},_=(C,P)=>[C[1]*P[2]-C[2]*P[1],C[2]*P[0]-C[0]*P[2],C[0]*P[1]-C[1]*P[0]],S=(C,P,N)=>C.map((G,H)=>G+(P[H]-G)*N);function A(C,P){P=d(P);let N=C.length,G=N-1;for(let Q=0;Q<N;Q++)C[Q][0]<=P&&(G=Q);P<C[0][0]&&(G=N-1);let H=Q=>{let ne=Math.floor(Q/N),fe=C[(Q%N+N)%N];return[fe,fe[0]+ne]},[X,Z]=H(G),[O,F]=H(G+1),[k,V]=H(G-1),[j,J]=H(G+2),z=P<Z?P+1:P,K=F-Z,ie=(z-Z)/K,re=ie*ie,Y=re*ie,se=[];for(let Q=1;Q<X.length;Q++){let ne=(X[Q]-k[Q])/(Z-V),fe=(O[Q]-X[Q])/K,be=(j[Q]-O[Q])/(J-F),ue=(Te,He,Oe,W)=>Te*He<=0?0:(Oe+W)*3/((2*W+Oe)/Te+(W+2*Oe)/He),Ee=ue(ne,fe,Z-V,K)*K,ge=ue(fe,be,K,J-F)*K;se.push((2*Y-3*re+1)*X[Q]+(Y-2*re+ie)*Ee+(-2*Y+3*re)*O[Q]+(Y-re)*ge)}return se}function L(C,P,N,G,H){let X=x(P,C),Z=h(X),O=o(y(X),Math.abs(N-G)+.02,(N+G)*.9995),F=(N*N+O*O-G*G)/(2*N*O),k=Math.sqrt(Math.max(0,1-F*F)),V=h(x(H,Z.map(K=>K*T(H,Z)))),j=g(Z.map(K=>K*F),V,k),J=j.map(K=>K*N),z=Z.map(K=>K*O);return[j,h(x(z,J))]}let b=(C,P,N)=>{let G=[Math.cos(P),N||0,-Math.sin(P)];return h(x(G,C.map(H=>H*T(C,G))))};function p(C,P,N){let G=h(C.sp),H=h(C.ch),X=b(H,C.tw||0,-(C.pdrop||0)*.5),Z=_(X,H),O=Math.max(0,N[1]+.25);return g(g(g(g(G.map(F=>F*r.lo),H,r.up),X,(r.sh-O*.022)*P),H,-.034+O*.05+(C.br||0)*.02),Z,C[P>0?"gL":"gR"]||0)}function w(C,P){let N=h([Math.cos(C.pt||0),C.pdrop||0,-Math.sin(C.pt||0)]);return g(N.map(G=>G*r.hip*P),h(C.sp),-.03)}function B(C,P,N,G){let H=h(x(N,[P*.15,.35,0])),X=H;for(let Z=0;Z<4;Z++)[H,X]=L(p(C,P,H),N,r.ua,r.fa,G);return[H,X]}function f(C,P,N){if(N<=0)return C;if(N>=1)return P;let G=Object.assign({},C);for(let H in P){let X=C[H],Z=P[H];G[H]=Array.isArray(Z)?Array.isArray(X)?h(S(X,Z,N)):Z:typeof Z=="number"?c(typeof X=="number"?X:Z,Z,N):Z}return G}let v=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,M=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function R(C){let P=C.size||1,N=C.off||[0,0,0],G=C.tip||0,H=C.bank||0,X=Math.atan(C.slope||0),Z=C.yaw||0,O=C.at||[0,0,0],F=Math.cos(G),k=Math.sin(G),V=Math.cos(H),j=Math.sin(H),J=Math.cos(X),z=Math.sin(X),K=Math.cos(Z),ie=Math.sin(Z),re=Y=>{let[se,Q,ne]=Y;return[Q,ne]=[Q*F-ne*k,Q*k+ne*F],[se,Q]=[se*V+Q*j,Q*V-se*j],[Q,ne]=[Q*J+ne*z,ne*J-Q*z],[se*K+ne*ie,Q,ne*K-se*ie]};return{dir:re,pt:Y=>g(re([(Y[0]+N[0])*P,(Y[1]+N[1])*P,(Y[2]+N[2])*P]),O)}}function D(C,P){let N=a({q:C,yaw:0,lo:0,bank:0},[0,0,0]),G={};for(let H in N)G[H]=M.test(H)?P.pt(N[H]):v.test(H)?P.dir(N[H]):N[H];return G}i.TriCore={D:e,TAU:t,L:r,clamp:o,mix:c,ss:l,cyc:d,ease:m,soft:u,add:g,sub:x,dot:T,len:y,norm:h,cross:_,lerp:S,loop:A,reach:L,arm:B,hip:w,shoulder:p,blend:f,frame:R,place:D,joints:a},n&&(nl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var If=gn((Hb,il)=>{(function(i){"use strict";let e=typeof il<"u"&&il.exports,t={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(L,b)=>{let p=n[b],w=L.frame*L.frame,B=r[b]?L.muU:L.muL,f=Math.max(.25,L.fat*(1+L.low*s[b]));return[p[0]*w,p[1]*B,p[2]*f,p[3]*(.75+.25*w)]},d=L=>L.reduce((b,p)=>b+p,0),m=L=>L[0]*t.bone+L[1]*t.mus+L[2]*t.fat+L[3]*t.org,u=L=>{L=Object.assign({},a,L);let b={};for(let p in n)b[p]=Math.sqrt(d(l(L,p))/d(n[p]))*(p==="hi"&&L.pel||1);return b},g={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},x={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},T={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},y=[.4151,.5754,.4559,.3612,.4416];function h(L){L=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,L);let b=L.H/c,p={nk:1,tor:L.tor,arm:L.arm,leg:L.leg,shin:L.leg*L.shin},w={},B=[0,0,0,0],f=0,v=0,M=x[L.sex],R=T[L.sex]||y;for(let k in g){let[V,j,J]=g[k],z=M?M[k]:V,K=j?j.split(" "):null,ie=K?K.map(ne=>l(L,ne)):[[.15,.25,.12,.48]],re=K?K.map(ne=>n[ne]):ie,Y=d(re.map(m)),se=(k==="head"?Math.pow(b,1.05):b*b*b)*p[J]*(k==="trunk"?.6+.4*L.sh:1),Q=o*z/100*se*d(ie.map(m))/Y;w[k]=Q,f+=Q,[t.bone,t.mus,t.fat,t.org].forEach((ne,fe)=>{let be=o*z/100*se*d(ie.map(ue=>ue[fe]))*ne/Y;B[fe]+=be,fe===1&&(k==="thigh"||k==="shank")&&(v+=be)})}let D=.353*L.leg,C=.415*L.leg*L.shin,P=.101,N=.47*L.tor,G=L.H/100/(1.59+(D+C-.768)+(N-.47)),H=(P+C+D)*G,X=H+N*G,Z={head:X+.17*G,trunk:X-R[0]*(N+.03)*G,upperArm:X-(.05+R[1]*.22*L.arm)*G,foreArm:X-(.05+.22*L.arm+R[2]*.215*L.arm)*G,hand:X-(.05+.435*L.arm+.05)*G,thigh:H-R[3]*D*G,shank:(P+C*(1-R[4]))*G,foot:.04},O=0;for(let k in w)O+=w[k]*Z[k];let F=v/(.55*b);return{mass:f,height:L.H/100,bmi:f/Math.pow(L.H/100,2),com:O/f,leg:H,radius:.19*b*L.sh,fat:B[2]/f,muscle:B[1]/f,power:F/f,parts:w,tissue:{bone:B[0],muscle:B[1],fat:B[2],other:B[3]}}}let _=h({}).power,S=L=>{let b=h(L);return b.power/=_,b},A={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:S,MADE:A,DEN:t},e&&(il.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var Df=gn((Gb,sl)=>{(function(i){"use strict";let e=typeof sl<"u"&&sl.exports,t=e?Lr():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=t,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,d={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},m=3.2,u=(S,A)=>S<A?S/A*l:l+(S-A)/(1-A)*(1-l),g=(S,A,L)=>r(d[S],u(s(A),L))[0]/m,x=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function T(S,A,L,b){b=b||{};let p=A.v*(A.size||1),w=A.on&&p>.5?a((p-.5)/1.8):0,B=n(.62+.13*p,.6,1.5)*.92,f=n((b.acc||0)/4,-1,1),v=b.slope||0;for(let[M,R]of[["R",0],["L",.5]]){let D=s(A.ph+R),C=A.sd||.3,P=D>.8||D<.2?B:.55+.45*B,N=S.act[M],G=F=>g(F,D,C)*P,H=Math.cos(t.TAU*(D-.29)),X=-Math.sin(t.TAU*(D-.29)),Z=D<C?Math.sin(Math.PI*D/C):0,O=[G("glut")*(1+.4*Math.max(0,f)+2.5*Math.max(0,v)),G("quad")*(1+.35*Math.max(0,-f)+1.5*Math.abs(v)),G("ham")*(1+.3*Math.max(0,f)),G("calf")*(1+.35*Math.max(0,f)+1.8*Math.max(0,v)),G("shin"),G("psoas")*(1+.3*Math.max(0,f)),.12+.38*B*Math.max(0,X-.3*H),.12+.45*B*Math.max(0,-X+.3*H),.28+.18*B*Math.max(0,H),.1+.25*B*Math.max(0,-X),.18+.4*B*Z,.15+.35*B*Math.max(0,Math.sin(t.TAU*D))];for(let F=0;F<c;F++){let k=n(O[F],0,1)*w+.04*(1-w);N[F]+=(k-N[F])*(1-Math.exp(-L/(k>N[F]?.02:.045)))}}return S}let y=(S,A)=>{for(let L of["L","R"])for(let b=0;b<c;b++)S.act[L][b]+=(.04-S.act[L][b])*(1-Math.exp(-A/.15))},h=(S,A,L)=>{let b=n(1-Math.abs(S-A)/L,0,1);return b*b*(3-2*b)};function _(S,A,L,b,p,w){let B=Math.abs(S),f=a(b*1.1+.4),v=a(-b*1.1+.4);if(/UpperLeg$/.test(w)&&A<.8){let M=(.868-A)/.353,R=h(M,.55,.52);return f>v?[1,R*f]:[2,R*v]}if(/LowerLeg$/.test(w)){let M=(.515-A)/.415;return v>f*.9?[3,h(M,.3,.42)*v]:[4,h(M,.36,.4)*f]}if(/^hips$|UpperLeg$/.test(w))return b<0?[0,h(A,.865,.11)*v]:[5,h(A,.86,.09)*f*(B>.03?1:.3)];if(/UpperArm$/.test(w)){let M=(B-.109)/.22;return M<.32?[b>0?6:7,h(M,.1,.34)]:p>-.1&&b>-.3?[8,h(M,.62,.38)]:[9,h(M,.58,.42)]}return/Shoulder$/.test(w)?[b>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(w)?b<-.25?[10,h(A,1.12,.2)*v*(B<.11?1:.5)]:B>.055?[11,h(A,1.05,.12)]:[11,.35*h(A,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:o,N:c,EMG:d,at:g,create:x,step:T,rest:y,where:_},e&&(sl.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var Ff=gn((Vb,rl)=>{(function(i){"use strict";let e=typeof rl<"u"&&rl.exports,t=e?Lr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:d,soft:m,add:u,sub:g,norm:x,lerp:T,reach:y,arm:h}=t,_={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,A=78*n,L=.012,b=.105,p=.336,w=.268,B=.405,f=.575,v=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([Y,se])=>Y/se),M=Y=>Y,R=(Y,se)=>15+18*Math.cos(s*(Y-.75))+(se?se.heel:0),D=(Y,se)=>[0,S*Math.cos(s*Y),S*Math.sin(s*Y)].map((Q,ne)=>Q+se[ne]),C=(Y,se,Q)=>{let ne=se*n,fe=[Math.sin(Q)*Math.cos(ne),-Math.sin(ne),Math.cos(Q)*Math.cos(ne)],be=[0,-Math.cos(ne),-Math.sin(ne)];return[u(u(Y,fe,-.098),be,-(r.ank+L)),fe]},P=(Y,se)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(Y[1]-se[1],Y[2]-se[2]),2))/(2*r.thigh*r.shin),-1,1))/n,N={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},G=(Y,se)=>{let Q=ne=>[0,Math.cos(ne*n),Math.sin(ne*n)];Y.sp=Q(se[0]),Y.ch=Q(se[1]),Y.hd=Q(se[2])},H=(()=>{let Y={pt:0,tw:0,pdrop:0};G(Y,N.lo);let se=t.hip(Y,1),Q=.5,ne=1,fe=Ee=>{let ge=180;for(let Te=0;Te<60;Te++)ge=Math.min(ge,P([0,Ee*Math.sin(A)+se[1],-Ee*Math.cos(A)+se[2]],C(D(Te/60,[0,0,0]),R(Te/60),0)[0]));return ge};for(let Ee=0;Ee<40;Ee++){let ge=(Q+ne)/2;fe(ge)>37?Q=ge:ne=ge}let be=[0,Q*Math.sin(A),-Q*Math.cos(A)],ue=Object.assign({},Y);return G(ue,N.aero),{pel:be,lo:u(be,t.shoulder(Y,1,[0,-.6,.8])),aero:u(be,t.shoulder(ue,1,[0,-.9,.3]))}})();function X(Y,se,Q,ne){let fe=(Q+ne)/(r.ua+r.fa),be=.422*fe,ue=-.3*fe,Ee=[.17,Y[1]+ue,Y[2]+Math.sqrt(be*be-ue*ue-.03*.03)],ge=u(se,[-.03,-Q*Math.cos(20*n),Q*Math.sin(20*n)]);return{hood:Ee,pad:ge,bar:u(ge,[-.03,.035,ne*.98])}}let Z=Object.assign({crank:S,seat:u(H.pel,[0,-.098,-.015]),foot:b,wheel:p,bb:w},X(H.lo,H.aero,r.ua,r.fa)),O=(Y,se,Q,ne,fe)=>{Y.G=Object.assign({},Z,X(se,Q,ne,fe))},F=(Y,se)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},_,Y),up:0,hover:0,stop:1,on:0,G:Z,size:se||1});function k(Y,se,Q){let ne=Math.max(0,se.v||0),fe=(Oe,W,Pe)=>m(Y,Oe,W,Pe*1.6,Q);Y.v=ne,Y.w+=ne*Q/p,Y.gt-=Q;let be=Oe=>ne/(s*p*v[Oe])*60,ue=78*Y.st.cad*(se.stand>.5?.82:1),Ee=96*Y.st.cad;Y.gt<=0&&(be(Y.g)>Ee&&Y.g<v.length-1?(Y.g++,Y.gt=.45):be(Y.g)<ue&&Y.g>0&&(Y.g--,Y.gt=.45));let ge=ne<.35;fe("stop",ge?1:0,.22);let Te=se.coast||se.air||ge,He=Te?0:be(Y.g)/60;if(Te){let Oe=ge?0:.25,W=ge?1:.5,Pe=l((Oe-Y.ph)/W)*W;Y.cad=Math.min(Y.cad+Q*2,Pe<.004?0:Math.max(.12,Math.min(1.6,Pe*5))),Y.ph+=Math.min(Pe,Y.cad*Q),Pe<.004&&(Y.cad=0)}else fe("cad",He,.12),Y.ph+=Y.cad*Q;fe("lean",a(se.lean||0,0,1),.3),fe("hover",se.air?1:0,.1),fe("up",a(Math.max(se.stand||0,se.air?.55:0),0,1),.22),fe("on",Te?0:1,.2)}let V=Y=>.07*Y.st.sway*c(Y.up)*Y.on*Math.sin(s*Y.ph)+.07*c(Y.stop),j=Y=>w/Y.size;function J(Y){let se=V(Y),Q=Math.cos(se),ne=Math.sin(se),fe=j(Y);return be=>{let ue=be[0],Ee=be[1]+fe;return[ue*Q+Ee*ne,Ee*Q-ue*ne,be[2]]}}function z(Y){let se=Y.G,Q=c(Y.up),ne=c(Y.lean)*(1-Q),fe=c(Y.stop),be=c(Y.hover),ue={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(Y.w*.05),pt:0,tw:0,gL:0,gR:0},Ee=Y.ph,ge=Math.sin(s*Ee),Te=Y.on,He=Y.st,Oe=Re=>o(o(o(N.lo[Re],N.aero[Re],ne),N.up[Re],Q),[16,24,4][Re],fe)+(Re===2?He.head:0)+(Re<2?6*be:0);G(ue,[Oe(0)+Q*Te*2*Math.cos(s*2*Ee),Oe(1),Oe(2)]),ue.pt=.035*Te*(1+Q)*Math.cos(s*Ee),ue.tw=-.03*Te*(1+1.6*Q)*Math.cos(s*Ee),ue.pdrop=.03*Te*ge*(1+Q);let W=j(Y),Pe=u(H.pel,[0,W,0]),Ve=[0,W+H.pel[1]+.02+.022*Math.cos(s*2*(Ee-.14))*Te-.05*be,o(-.06,-.12,be)],je=[.03,.845,.03],Ce=T(T(Pe,Ve,Q),je,fe);Ce[0]+=-.028*Q*Te*ge,Y.pel=Ce;let de=J(Y),xe=Re=>g(de(Re),Ce);for(let[Re,U,E]of[["R",-1,0],["L",1,.5]]){let te=l(Ee+E),ve=U*.06,pe=o(R(te,He),14,1-Te)+7*Q*Te+be*4,_e=xe(u(D(te,[0,0,0]),[U*b,0,0])),[ye,oe]=C(_e,pe,ve);if(U>0&&fe>0){let[Se,Le]=C([.2-Ce[0],L*0-Ce[1],.1-Ce[2]],2,.16);ye=T(ye,Se,fe),ye[1]+=.1*Math.sin(Math.PI*fe),oe=x(T(oe,Le,fe))}let[he,Ae]=y(t.hip(ue,U),ye,r.thigh,r.shin,[U*(.05+He.knee)+U*.03*Q,.35,1]);ue["t"+Re]=he,ue["s"+Re]=Ae,ue["d"+Re]=oe,ue["e"+Re]=oe,ue["p"+Re]=0,ue["y"+Re]=ve;let Ie=T(se.hood,se.bar,ne);Ie[1]+=.05*Math.sin(Math.PI*ne),Y.hand=Ie;let q=xe([U*Ie[0],Ie[1],Ie[2]]),me=T([U*.75,-1,-.3],[U*.35,-1,.1],ne);[ue["a"+Re],ue["f"+Re]]=h(ue,U,q,me)}return ue.lo=-Ce[1],ue}let K=(Y,se,Q)=>t.frame({size:se.unit?1:Y.size,off:Q,bank:se.bank,slope:se.slope,yaw:se.yaw,at:se.at}),ie=(Y,se,Q)=>t.place(se,K(Y,Q,Y.pel||u(H.pel,[0,j(Y),0])));function re(Y,se){let Q=Y.G,ne=J(Y),fe=K(Y,se),be=Y.size,ue=(W,Pe,Ve)=>fe.pt(ne([W,Pe,Ve])),Ee=p/be,ge=Ee-w/be,Te={size:be,radius:p,spin:Y.w},He=Q.hood[2]-.115,Oe=Q.hood[1]-.045;Te.bb=ue(0,0,0),Te.rear=ue(0,ge,-B),Te.front=ue(0,ge,Math.max(f,(p+.27)/be)),Te.seat=ue(0,Q.seat[1],Q.seat[2]),Te.nose=ue(0,Q.seat[1]-.005,Q.seat[2]+.16),Te.tail=ue(0,Q.seat[1]+.012,Q.seat[2]-.1),Te.tailL=ue(.068,Q.seat[1]+.01,Q.seat[2]-.085),Te.tailR=ue(-.068,Q.seat[1]+.01,Q.seat[2]-.085),Te.seatTop=ue(0,Q.seat[1]*.8,Q.seat[2]*.8),Te.headTop=ue(0,Oe-.05,He-.075),Te.headLow=ue(0,Oe-.17,He-.035),Te.stem=ue(0,Oe,He);for(let[W,Pe]of[["L",1],["R",-1]]){let Ve=Y.hand||Q.hood;Te["wrist"+W]=ue(Pe*Ve[0],Ve[1],Ve[2]),Te["bar"+W]=ue(Pe*Q.hood[0],Oe,He),Te["hood"+W]=ue(Pe*Q.hood[0],Q.hood[1]-.02,Q.hood[2]+.02),Te["lever"+W]=ue(Pe*Q.hood[0],Q.hood[1]+.045,Q.hood[2]+.075),Te["drop1"+W]=ue(Pe*Q.hood[0],Q.hood[1]-.12,Q.hood[2]-.005),Te["drop2"+W]=ue(Pe*Q.hood[0],Q.hood[1]-.145,Q.hood[2]-.12),Te["pad"+W]=ue(Pe*Q.pad[0],Q.pad[1]-.035,Q.pad[2]),Te["aero"+W]=ue(Pe*Q.bar[0],Q.bar[1]-.03,Q.bar[2]+.03),Te["tip"+W]=ue(Pe*Q.bar[0],Q.bar[1]+.03,Q.bar[2]+.1);let je=Y.ph+(Pe>0?.5:0),Ce=D(je,[0,0,0]);Te["arm"+W]=ue(Pe*.055,Ce[1],Ce[2]),Te["ped"+W]=ue(Pe*b,Ce[1],Ce[2]),Te["pedal"+W]=ue(Pe*(b+.045),Ce[1],Ce[2]),Te["bb"+W]=ue(Pe*.055,0,0)}return Te.dir=W=>fe.dir(((Pe,Ve,je)=>[W[0]*Ve+W[1]*je,W[1]*Ve-W[0]*je,W[2]])(0,Math.cos(V(Y)),Math.sin(V(Y)))),Te}i.TriBike={create:F,step:k,pose:z,body:ie,parts:re,GEOM:Z,tune:O,TRUNK:N,STYLE:_,GEAR:v,pitch:R,bend:P,tilt:V},e&&(rl.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var Bf=gn((Wb,al)=>{(function(i){"use strict";let e=typeof al<"u"&&al.exports,t=e?Lr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:d,soft:m,add:u,norm:g,loop:x,arm:T,blend:y}=t,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},_=.13,S=O=>O<1.3?o(.4,.61,a((O-.7)/.6,0,1)):.61+(O-1.3)*.596,A=(O,F)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:F||1,st:Object.assign({},h,O)}),L=O=>{O.one||(O.one=1)};function b(O,F,k){let V=Math.max(0,F.v||0)/O.size,j=O.ph;m(O,"v",V,.6,k),m(O,"un",a(F.under||0,0,1),.6,k),m(O,"sp",O.v>.25||F.push>.05||O.one?1:0,.75,k),O.hit="",m(O,"push",F.push==null?a(O.v/1.3,0,1):a(F.push,0,1),.45,k),O.ph+=S(O.v)*O.st.rate*k,O.fp+=k*.55,Math.floor(O.ph)!==Math.floor(j)&&(O.hit="left",O.n++),Math.floor(O.ph+.5)!==Math.floor(j+.5)&&(O.hit="right",O.n++);let J=O.push>.08||O.one,z=O.up;if((J||l(O.up)>.22)&&(O.up+=k*o(.42,.72,O.push)),Math.floor(O.up)!==Math.floor(z)&&(O.one=0,J||(O.up=Math.floor(O.up))),O.kp+=O.un<.5?(O.ph-j)*3:k*o(1.1,2.1,O.push),O.un<.5){let K=O.ph*3-O.kp;O.kp+=(K-Math.round(K))*d(k,.4)}}let p=(r.ua+r.fa)/.475,w=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],B=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],f=[.785,1],v=.875,M=(O,F)=>O<F?O/F*.43:.43+(O-F)/(1-F)*.57,R=(O,F)=>O<.43?O/.43*F:F+(O-.43)/.57*(1-F),D=O=>a(.43-a((O.v-1.3)/.52,0,1)*.13+O.st.glide,.25,.55);function C(O,F,k,V,j,J){for(let[z,K,ie]of[["L",1,0],["R",-1,.5]]){let re=s*(F+ie),Y=(J||0)+k*Math.sin(re),se=Math.pow(.5+.5*Math.cos(re+.35),1.4),Q=4+V*se,ne=Y-Q,fe=24+11*Math.cos(re),be=j*.6,ue=(Ee,ge)=>[K*Ee+Math.sin(be)*Math.sin(ge*n),-Math.cos(ge*n),Math.cos(be)*Math.sin(ge*n)];O["t"+z]=g(ue(-.045,Y)),O["s"+z]=g(ue(-.03,ne)),O["d"+z]=g(ue(-.1,ne+fe)),O["e"+z]=g(ue(-.1,ne+fe-6)),O["p"+z]=0,O["y"+z]=0}}let P=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function N(O,F){let k=O.st,V=P(),j=D(O),J=R(v,j),z=a((O.v-.7)/1.1,0,1),K=l(O.ph),ie=0,re=Math.floor(O.ph);if(k.breath)for(let[be,ue]of[[1,0],[-1,.5]]){let Ee=O.ph+ue,ge=Math.floor(Ee-J+.5),Te=ge*2+(be<0?-1:0),He=k.breath===2?be===k.side:(Te%k.breath+k.breath)%k.breath===0,Oe=Ee-ge-J+.085;He&&(ie+=be*(1-c((Math.abs(Oe)-.055)/.135)))}O.br=Math.abs(ie);let Y=(52+9*Math.abs(ie))*k.roll,se=Math.cos(s*(K-J));V.tw=Y*n*se,V.pt=25*n*k.roll*Math.cos(s*(K-J-.03)),V.hy=ie*88*n,V.br=O.br*.6;let Q=F.sight||0,ne=-12-k.head-48*Q,fe=-4-10*Q;V.sp=[0,1,0],V.ch=[0,Math.cos(fe*n),Math.sin(fe*n)],V.hd=g([ie*.03,Math.cos(ne*n*(1-.6*O.br)),Math.sin(ne*n*(1-.6*O.br))]);for(let[be,ue,Ee]of[["L",1,0],["R",-1,.5]]){let ge=M(l(K+Ee),j),[Te,He,Oe,W,Pe,Ve]=x(w,ge),je=t.shoulder(V,ue,[0,o(-.9,.7,c((He+.45)/.9)),0]),Ce=ge>.4&&ge<.7?1-Math.abs(ge-.55)/.15:0;V["g"+be]=0,[V["a"+be],V["f"+be]]=T(V,ue,u(je,[ue*Te,He,Oe].map(de=>de*p)),[ue*W*o(1,k.elbow,Ce),Pe,Ve])}return C(V,O.kp+.12,o(6,10,z)*k.kick,o(17,30,z)*k.kick,V.pt,11),V}function G(O){let F=P(),k=l(O.up),V=Math.sin(s*(k-.42))*o(2,5,O.push),j=-6-16*c((k-.45)/.2)*(1-c((k-.8)/.18));F.sp=[0,Math.cos(V*.6*n),Math.sin(V*.6*n)],F.ch=[0,Math.cos(-V*n),Math.sin(-V*n)],F.hd=[0,Math.cos(j*n),Math.sin(j*n)],F.pt=.05*Math.sin(s*O.kp);for(let[J,z]of[["L",1],["R",-1]]){let[K,ie,re,Y,se,Q]=x(B,k),ne=t.shoulder(F,z,[0,o(-.9,.9,c((ie+.45)/.9)),0]);F["g"+J]=0,[F["a"+J],F["f"+J]]=T(F,z,u(ne,[z*K,ie,re].map(fe=>fe*p)),[z*Y,se,Q])}return C(F,O.kp,o(7,14,O.push)*O.st.kick,o(22,46,O.push)*O.st.kick,0,1),F}function H(O){let F=P(),k=O.fp,V=Math.sin(s*k*.4);F.sp=[0,Math.cos(5*n),Math.sin(5*n)],F.ch=[.02*V,Math.cos(3*n),Math.sin(3*n)],F.hd=[0,1,-.03],F.br=.3*V,F.tw=.05*V;for(let[j,J,z]of[["L",1,0],["R",-1,.08]]){let K=s*(k+z),ie=t.shoulder(F,J,[0,-.5,0]);F["g"+j]=0,[F["a"+j],F["f"+j]]=T(F,J,u(ie,[J*(.19+.11*Math.sin(K)),-.2+.035*Math.cos(K),.27-.06*Math.sin(K)]),[J*.8,-.6,-.4])}for(let[j,J,z]of[["L",1,0],["R",-1,.5]]){let K=s*(k*.9+z),ie=34+17*Math.sin(K),re=50+24*Math.cos(K-.3),Y=(se,Q)=>g([J*se,-Math.cos(Q*n),Math.sin(Q*n)]);F["t"+j]=Y(.14,ie),F["s"+j]=Y(.02,ie-re),F["d"+j]=Y(.05,ie-re+42+10*Math.sin(K)),F["e"+j]=F["d"+j],F["p"+j]=0,F["y"+j]=0}return F}function X(O,F){F=F||{};let k=c(O.sp),V=c(O.un),j=null;if(k>0&&V<1&&(j=N(O,F)),k>0&&V>0){let J=G(O);j=j?y(j,J,V):J}if(k<1){let J=H(O);j=j?y(J,j,k):J}return j.lay=k,j}function Z(O,F,k){let V=F.lay==null?1:F.lay,j=c(O.un),J=o(82*n,o(6.5*n,0,j)+(k.pitch||0),V),z=k.at||[0,0,0],K=k.unit?1:O.size,ie=.008*Math.sin(s*2*O.ph)*V*(1-j),re=(o(-.62,-_,V)+ie)*K*(1-j)+.015*Math.sin(s*O.fp*.4)*(1-V);return t.place(F,t.frame({size:K,tip:Math.PI/2-J,yaw:k.yaw,bank:k.bank,at:[z[0],z[1]+re,z[2]]}))}i.TriSwim={create:A,step:b,pose:X,body:Z,pull:L,rate:S,glide:D,crawl:N,STYLE:h,DEEP:_,REC:f,warp:M,unwarp:R},e&&(al.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var nu=0,$l=1,iu=2;var mr=1,su=2,Cs=3,_i=0,Tt=1,Et=2,Oi=0,Rs=1,ec=2,tc=3,nc=4,Xa=5;var ki=100,ru=101,au=102,ou=103,lu=104,Ya=200,qa=201,cu=202,hu=203,ic=204,sc=205,Qa=206,Ja=207,uu=208,fu=209,du=210,pu=211,mu=212,gu=213,vu=214,pa=0,ma=1,ga=2,xs=3,ys=4,va=5,_s=6,xa=7,rc=0,xu=1,yu=2,Vn=0,ac=1,oc=2,lc=3,cc=4,hc=5,uc=6,fc=7;var dc=300,ii=301,Mi=302,gr=303,vr=304,ya=1e3,kn=1001,_a=1002,wt=1003,ja=1004;var pc=1005;var qt=1006,_u=1007;var si=1008;var hn=1009,mc=1010,gc=1011,Ls=1012,Ka=1013,Ln=1014,Mn=1015,Pn=1016,Za=1017,$a=1018,zi=1020,vc=35902,xc=35899,yc=1021,_c=1022,In=1023,Hn=1026,Wn=1027,Mc=1028,eo=1029,bi=1030,to=1031;var no=1033,xr=33776,yr=33777,_r=33778,Mr=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37488,uo=37489,br=37490,fo=37491,po=37808,mo=37809,go=37810,vo=37811,xo=37812,yo=37813,_o=37814,Mo=37815,bo=37816,wo=37817,Ao=37818,So=37819,To=37820,Eo=37821,Co=36492,Ro=36494,Lo=36495,Po=36283,Io=36284,wr=36285,Do=36286;var Js=2300,Ma=2301,fa=2302,ql=2303,Ql=2400,Jl=2401,jl=2402;var Mu=3200;var bc=0,bu=1,un="",Xt="srgb",js="srgb-linear",Ks="linear",vt="srgb";var da=7680;var wu=519,Au=512,Su=513,Tu=514,wc=515,Eu=516,Cu=517,Ac=518,Sc=519,Ru=35044,Tc=35048;var Ec="300 es",yn=2e3,Zs=2001;function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nd.Float16Array=Float16Array);function id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lu(){let i=$s("canvas");return i.style.display="block",i}var Ih={},Ms=null;function Cc(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Pu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Pu(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Pu(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zn(...i){let e=i.join(" ");e in Ih||(Ih[e]=!0,et(...i))}function Iu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Du={[pa]:pa,[ga]:_s,[ys]:ys,[xs]:va,[ma]:ma,[_s]:ga,[xa]:xa,[va]:xs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,ba=180/Math.PI;function Ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function sd(i,e){return(i%e+e)%e}function Sl(i,e,t){return(1-t)*i+t*e}function Fo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fc=class Fc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fc.prototype.isVector2=!0;var tt=Fc,_n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],m=n[s+3],u=r[a+0],g=r[a+1],x=r[a+2],T=r[a+3];if(m!==T||c!==u||l!==g||d!==x){let y=c*u+l*g+d*x+m*T;y<0&&(u=-u,g=-g,x=-x,T=-T,y=-y);let h=1-o;if(y<.9995){let _=Math.acos(y),S=Math.sin(_);h=Math.sin(h*_)/S,o=Math.sin(o*_)/S,c=c*h+u*o,l=l*h+g*o,d=d*h+x*o,m=m*h+T*o}else{c=c*h+u*o,l=l*h+g*o,d=d*h+x*o,m=m*h+T*o;let _=1/Math.sqrt(c*c+l*l+d*d+m*m);c*=_,l*=_,d*=_,m*=_}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],m=r[a],u=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+d*m+c*g-l*u,e[t+1]=c*x+d*u+l*m-o*g,e[t+2]=l*x+d*g+o*u-c*m,e[t+3]=d*x-o*m-c*u-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),m=o(r/2),u=c(n/2),g=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*d*m+l*g*x,this._y=l*g*m-u*d*x,this._z=l*d*x+u*g*m,this._w=l*d*m-u*g*x;break;case"YXZ":this._x=u*d*m+l*g*x,this._y=l*g*m-u*d*x,this._z=l*d*x-u*g*m,this._w=l*d*m+u*g*x;break;case"ZXY":this._x=u*d*m-l*g*x,this._y=l*g*m+u*d*x,this._z=l*d*x+u*g*m,this._w=l*d*m-u*g*x;break;case"ZYX":this._x=u*d*m-l*g*x,this._y=l*g*m+u*d*x,this._z=l*d*x-u*g*m,this._w=l*d*m+u*g*x;break;case"YZX":this._x=u*d*m+l*g*x,this._y=l*g*m+u*d*x,this._z=l*d*x-u*g*m,this._w=l*d*m-u*g*x;break;case"XZY":this._x=u*d*m-l*g*x,this._y=l*g*m-u*d*x,this._z=l*d*x+u*g*m,this._w=l*d*m+u*g*x;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],m=t[10],u=n+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-l)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(d-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+l)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-l)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+l)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bc=class Bc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+c*l+a*m-o*d,this.y=n+c*d+o*l-r*m,this.z=s+c*m+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bc.prototype.isVector3=!0;var ee=Bc,Tl=new ee,Dh=new _n,Nc=class Nc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],m=n[7],u=n[2],g=n[5],x=n[8],T=s[0],y=s[3],h=s[6],_=s[1],S=s[4],A=s[7],L=s[2],b=s[5],p=s[8];return r[0]=a*T+o*_+c*L,r[3]=a*y+o*S+c*b,r[6]=a*h+o*A+c*p,r[1]=l*T+d*_+m*L,r[4]=l*y+d*S+m*b,r[7]=l*h+d*A+m*p,r[2]=u*T+g*_+x*L,r[5]=u*y+g*S+x*b,r[8]=u*h+g*A+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],m=d*a-o*l,u=o*c-d*r,g=l*r-a*c,x=t*m+n*u+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return e[0]=m*T,e[1]=(s*l-d*n)*T,e[2]=(o*n-s*a)*T,e[3]=u*T,e[4]=(d*t-s*c)*T,e[5]=(s*r-o*t)*T,e[6]=g*T,e[7]=(n*c-l*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nc.prototype.isMatrix3=!0;var nt=Nc,El=new nt,Fh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===un?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:e,whitePoint:n,transfer:Ks,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var ct=od();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=$s("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cl(s[a].image)):r.push(Cl(s[a]))}else r=Cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var cd=0,Rl=new ee,Ut=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=qt,a=si,o=In,c=hn,l=i.DEFAULT_ANISOTROPY,d=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Ar(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=dc;Ut.DEFAULT_ANISOTROPY=1;var Uc=class Uc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],m=c[8],u=c[1],g=c[5],x=c[9],T=c[2],y=c[6],h=c[10];if(Math.abs(d-u)<.01&&Math.abs(m-T)<.01&&Math.abs(x-y)<.01){if(Math.abs(d+u)<.1&&Math.abs(m+T)<.1&&Math.abs(x+y)<.1&&Math.abs(l+g+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,A=(g+1)/2,L=(h+1)/2,b=(d+u)/4,p=(m+T)/4,w=(x+y)/4;return S>A&&S>L?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=p/n):A>L?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=b/s,r=w/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=p/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((y-x)*(y-x)+(m-T)*(m-T)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(y-x)/_,this.y=(m-T)/_,this.z=(u-d)/_,this.w=Math.acos((l+g+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uc.prototype.isVector4=!0;var Ge=Uc,Aa=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ut({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wa=class Wa{constructor(e,t,n,s,r,a,o,c,l,d,m,u,g,x,T,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,m,u,g,x,T,y)}set(e,t,n,s,r,a,o,c,l,d,m,u,g,x,T,y){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=m,h[14]=u,h[3]=g,h[7]=x,h[11]=T,h[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=a*d,g=a*m,x=o*d,T=o*m;t[0]=c*d,t[4]=-c*m,t[8]=l,t[1]=g+x*l,t[5]=u-T*l,t[9]=-o*c,t[2]=T-u*l,t[6]=x+g*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*d,g=c*m,x=l*d,T=l*m;t[0]=u+T*o,t[4]=x*o-g,t[8]=a*l,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=g*o-x,t[6]=T+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*d,g=c*m,x=l*d,T=l*m;t[0]=u-T*o,t[4]=-a*m,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*d,t[9]=T-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*d,g=a*m,x=o*d,T=o*m;t[0]=c*d,t[4]=x*l-g,t[8]=u*l+T,t[1]=c*m,t[5]=T*l+u,t[9]=g*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,g=a*l,x=o*c,T=o*l;t[0]=c*d,t[4]=T-u*m,t[8]=x*m+g,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=g*m+x,t[10]=u-T*m}else if(e.order==="XZY"){let u=a*c,g=a*l,x=o*c,T=o*l;t[0]=c*d,t[4]=-m,t[8]=l*d,t[1]=u*m+T,t[5]=a*d,t[9]=g*m-x,t[2]=x*m-g,t[6]=o*d,t[10]=T*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hd,e,ud)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ui.crossVectors(n,rn),ui.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ui.crossVectors(n,rn)),ui.normalize(),Hr.crossVectors(rn,ui),s[0]=ui.x,s[4]=Hr.x,s[8]=rn.x,s[1]=ui.y,s[5]=Hr.y,s[9]=rn.y,s[2]=ui.z,s[6]=Hr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],m=n[5],u=n[9],g=n[13],x=n[2],T=n[6],y=n[10],h=n[14],_=n[3],S=n[7],A=n[11],L=n[15],b=s[0],p=s[4],w=s[8],B=s[12],f=s[1],v=s[5],M=s[9],R=s[13],D=s[2],C=s[6],P=s[10],N=s[14],G=s[3],H=s[7],X=s[11],Z=s[15];return r[0]=a*b+o*f+c*D+l*G,r[4]=a*p+o*v+c*C+l*H,r[8]=a*w+o*M+c*P+l*X,r[12]=a*B+o*R+c*N+l*Z,r[1]=d*b+m*f+u*D+g*G,r[5]=d*p+m*v+u*C+g*H,r[9]=d*w+m*M+u*P+g*X,r[13]=d*B+m*R+u*N+g*Z,r[2]=x*b+T*f+y*D+h*G,r[6]=x*p+T*v+y*C+h*H,r[10]=x*w+T*M+y*P+h*X,r[14]=x*B+T*R+y*N+h*Z,r[3]=_*b+S*f+A*D+L*G,r[7]=_*p+S*v+A*C+L*H,r[11]=_*w+S*M+A*P+L*X,r[15]=_*B+S*R+A*N+L*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],m=e[6],u=e[10],g=e[14],x=e[3],T=e[7],y=e[11],h=e[15],_=c*g-l*u,S=o*g-l*m,A=o*u-c*m,L=a*g-l*d,b=a*u-c*d,p=a*m-o*d;return t*(T*_-y*S+h*A)-n*(x*_-y*L+h*b)+s*(x*S-T*L+h*p)-r*(x*A-T*b+y*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],m=e[9],u=e[10],g=e[11],x=e[12],T=e[13],y=e[14],h=e[15],_=t*o-n*a,S=t*c-s*a,A=t*l-r*a,L=n*c-s*o,b=n*l-r*o,p=s*l-r*c,w=d*T-m*x,B=d*y-u*x,f=d*h-g*x,v=m*y-u*T,M=m*h-g*T,R=u*h-g*y,D=_*R-S*M+A*v+L*f-b*B+p*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/D;return e[0]=(o*R-c*M+l*v)*C,e[1]=(s*M-n*R-r*v)*C,e[2]=(T*p-y*b+h*L)*C,e[3]=(u*b-m*p-g*L)*C,e[4]=(c*f-a*R-l*B)*C,e[5]=(t*R-s*f+r*B)*C,e[6]=(y*A-x*p-h*S)*C,e[7]=(d*p-u*A+g*S)*C,e[8]=(a*M-o*f+l*w)*C,e[9]=(n*f-t*M-r*w)*C,e[10]=(x*b-T*A+h*_)*C,e[11]=(m*A-d*b-g*_)*C,e[12]=(o*B-a*v-c*w)*C,e[13]=(t*v-n*B+s*w)*C,e[14]=(T*S-x*L-y*_)*C,e[15]=(d*L-m*S+u*_)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,m=o+o,u=r*l,g=r*d,x=r*m,T=a*d,y=a*m,h=o*m,_=c*l,S=c*d,A=c*m,L=n.x,b=n.y,p=n.z;return s[0]=(1-(T+h))*L,s[1]=(g+A)*L,s[2]=(x-S)*L,s[3]=0,s[4]=(g-A)*b,s[5]=(1-(u+h))*b,s[6]=(y+_)*b,s[7]=0,s[8]=(x+S)*p,s[9]=(y-_)*p,s[10]=(1-(u+T))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),c=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let l=1/a,d=1/o,m=1/c;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=d,Sn.elements[5]*=d,Sn.elements[6]*=d,Sn.elements[8]*=m,Sn.elements[9]*=m,Sn.elements[10]*=m,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=yn,c=!1){let l=this.elements,d=2*r/(t-e),m=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),x,T;if(c)x=r/(a-r),T=a*r/(a-r);else if(o===yn)x=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===Zs)x=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=m,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yn,c=!1){let l=this.elements,d=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),x,T;if(c)x=1/(a-r),T=a/(a-r);else if(o===yn)x=-2/(a-r),T=-(a+r)/(a-r);else if(o===Zs)x=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=m,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wa.prototype.isMatrix4=!0;var xt=Wa,rs=new ee,Sn=new xt,hd=new ee(0,0,0),ud=new ee(1,1,1),ui=new ee,Hr=new ee,rn=new ee,Nh=new xt,Uh=new _n,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],m=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,Oh=new ee,as=new _n,jn=new xt,Gr=new ee,Xs=new ee,dd=new ee,pd=new _n,kh=new ee(1,0,0),zh=new ee(0,1,0),Hh=new ee(0,0,1),Gh={type:"added"},md={type:"removed"},os={type:"childadded",child:null},Ll={type:"childremoved",child:null},Pl=!0,Il=!0,ln=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ee,t=new mi,n=new _n,s=new ee(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new nt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Pl,this.matrixWorldAutoUpdate=Il,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(kh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Xs,Gr,this.up):jn.lookAt(Gr,Xs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(jn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gh),os.child=e,this.dispatchEvent(os),os.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gh),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let m=c[l];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),m=a(e.shapes),u=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il=e}};ln.DEFAULT_UP=new ee(0,1,0);var Jt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},gd={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let T of e.hand.values()){let y=t.getJointPose(T,n),h=this._getHandJoint(l,T);y!==null&&(h.matrix.fromArray(y.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=y.radius),h.visible=y!==null}let d=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],u=d.position.distanceTo(m.position),g=.02,x=.005;l.inputState.pinching&&u>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function Dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=sd(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dl(a,r,e+1/3),this.g=Dl(a,r,e),this.b=Dl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return ct.workingToColorSpace(Gt.copy(this),e),Math.round(ht(Gt.r*255,0,255))*65536+Math.round(ht(Gt.g*255,0,255))*256+Math.round(ht(Gt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=d<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Xt){ct.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Pi),Tn.s===0&&(Tn.h=Pi.h),Pi.s===0&&(Pi.h=Tn.h);let n=Sl(Tn.h,Pi.h,t),s=Sl(Tn.s,Pi.s,t),r=Sl(Tn.l,Pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new at;at.NAMES=Fu;var nr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new ee,Kn=new ee,Fl=new ee,Zn=new ee,ls=new ee,cs=new ee,Vh=new ee,Bl=new ee,Nl=new ee,Ul=new ee,Ol=new Ge,kl=new Ge,zl=new Ge,ir=class i{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),Kn.subVectors(n,t),Fl.subVectors(e,t);let a=En.dot(En),o=En.dot(Kn),c=En.dot(Fl),l=Kn.dot(Kn),d=Kn.dot(Fl),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(l*c-o*d)*u,x=(a*d-o*c)*u;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(a,Zn.y),c.addScaledVector(o,Zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ol.setScalar(0),kl.setScalar(0),zl.setScalar(0),Ol.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,n),zl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(kl,r.y),a.addScaledVector(zl,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),Kn.subVectors(e,t),En.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),En.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),Bl.subVectors(e,n);let c=ls.dot(Bl),l=cs.dot(Bl);if(c<=0&&l<=0)return t.copy(n);Nl.subVectors(e,s);let d=ls.dot(Nl),m=cs.dot(Nl);if(d>=0&&m<=d)return t.copy(s);let u=c*m-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(ls,a);Ul.subVectors(e,r);let g=ls.dot(Ul),x=cs.dot(Ul);if(x>=0&&g<=x)return t.copy(r);let T=g*l-c*x;if(T<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(cs,o);let y=d*x-g*m;if(y<=0&&m-d>=0&&g-x>=0)return Vh.subVectors(r,s),o=(m-d)/(m-d+(g-x)),t.copy(s).addScaledVector(Vh,o);let h=1/(y+T+u);return a=T*h,o=u*h,t.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ys),Wr.subVectors(this.max,Ys),hs.subVectors(e.a,Ys),us.subVectors(e.b,Ys),fs.subVectors(e.c,Ys),!Hl(vd,hs,us,fs,Wr)))return!1;fi.subVectors(us,hs),di.subVectors(fs,us),Ii.subVectors(hs,fs);let t=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Ii.z,Ii.y,fi.z,0,-fi.x,di.z,0,-di.x,Ii.z,0,-Ii.x,-fi.y,fi.x,0,-di.y,di.x,0,-Ii.y,Ii.x,0];return Hl(t,hs,us,fs,Wr)?(Xr.crossVectors(fi,di),t=[Xr.x,Xr.y,Xr.z],Hl(t,hs,us,fs,Wr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Cn=new ee,Vr=new gi,hs=new ee,us=new ee,fs=new ee,fi=new ee,di=new ee,Ii=new ee,Ys=new ee,Wr=new ee,Xr=new ee,Di=new ee,vd=[1,0,0,0,1,0,0,0,1];function Hl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=e.dot(Di),l=t.dot(Di),d=n.dot(Di);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Lt=new ee,Yr=new tt,xd=0,Ct=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}};var sr=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var jt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},yd=new gi,qs=new ee,Gl=new ee,As=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);let t=qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(Gl)),this.expandByPoint(qs.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_d=0,xn=new xt,Vl=new ln,ds=new ee,an=new gi,Qs=new gi,Un=new ee,qr=new ee,Qr=new ee,Ot=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(qr.addVectors(this.boundingBox.min,an.min),Qr.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(qr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(qr.addVectors(an.min,Qs.min),Qr.addVectors(an.max,Qs.max),an.expandByPoint(qr),an.expandByPoint(Qr)):(an.expandByPoint(Qs.min),an.expandByPoint(Qs.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Un.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(e,l),Un.add(ds)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new ee,c[B]=new ee;let d=new ee,m=new ee,u=new ee,g=new tt,x=new tt,T=new tt,y=new ee,h=new ee;function _(B,f,v){l[B]=l[f]=l[v]=1,d.fromBufferAttribute(n,B),m.fromBufferAttribute(n,f),u.fromBufferAttribute(n,v),g.fromBufferAttribute(r,B),x.fromBufferAttribute(r,f),T.fromBufferAttribute(r,v),m.sub(d),u.sub(d),x.sub(g),T.sub(g);let M=1/(x.x*T.y-T.x*x.y);isFinite(M)&&(y.copy(m).multiplyScalar(T.y).addScaledVector(u,-x.y).multiplyScalar(M),h.copy(u).multiplyScalar(x.x).addScaledVector(m,-T.x).multiplyScalar(M),o[B].add(y),o[f].add(y),o[v].add(y),c[B].add(h),c[f].add(h),c[v].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let B=0,f=S.length;B<f;++B){let v=S[B],M=v.start,R=v.count;for(let D=M,C=Math.min(e.count,M+R);D<C;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let A=new ee,L=new ee,b=new ee,p=new ee;function w(B){b.fromBufferAttribute(s,B),p.copy(b);let f=o[B];A.copy(f),A.sub(b.multiplyScalar(b.dot(f))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),L.crossVectors(p,f);let M=L.dot(c[B])<0?-1:1;a.setXYZW(B,A.x,A.y,A.z,M)}for(let B=0,f=n.count;B<f;++B)l[B]&&w(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new ee,r=new ee,a=new ee,o=new ee,c=new ee,l=new ee,d=new ee,m=new ee;if(e)for(let u=0,g=e.count;u<g;u+=3){let x=e.getX(u+0),T=e.getX(u+1),y=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,y),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,y),o.add(d),c.add(d),l.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,m=o.normalized,u=new l.constructor(c.length*d),g=0,x=0;for(let T=0,y=c.length;T<y;T++){o.isInterleavedBufferAttribute?g=c[T]*o.data.stride+o.offset:g=c[T]*d;for(let h=0;h<d;h++)u[x++]=l[g++]}return new Ct(u,d,m)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,m=l.length;d<m;d++){let u=l[d],g=e(u,n);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let m=0,u=l.length;m<u;m++){let g=l[m];d.push(g.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],m=r[l];for(let u=0,g=m.length;u<g;u++)d.push(m[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wl=new ee,Md=new ee,bd=new nt,Rn=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wl.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),s=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wd=0,Ni=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Rs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ei=new ee,Xl=new ee,Jr=new ee,jr=new ee,Ta=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xl.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),jr.copy(this.origin).sub(Xl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jr),o=jr.dot(this.direction),c=-jr.dot(Jr),l=jr.lengthSq(),d=Math.abs(1-a*a),m,u,g,x;if(d>0)if(m=a*c-o,u=a*o-c,x=r*d,m>=0)if(u>=-x)if(u<=x){let T=1/d;m*=T,u*=T,g=m*(m+a*u+2*o)+u*(a*m+u+2*c)+l}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*c)+l;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*c)+l;else u<=-x?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-c),r),g=-m*m+u*(u+2*c)+l):u<=x?(m=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+l):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-c),r),g=-m*m+u*(u+2*c)+l);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Xl).addScaledVector(Jr,u),g}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-u.z)*m,c=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,c=(e.min.z-u.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,m=e.x-a.x,u=e.y-a.y,g=e.z-a.z,x=t.x-a.x,T=t.y-a.y,y=t.z-a.z,h=n.x-a.x,_=n.y-a.y,S=n.z-a.z,A=Math.abs(c),L=Math.abs(l),b=Math.abs(d),p,w,B,f,v,M,R,D,C,P,N,G;if(A>=L&&A>=b?(B=c,M=m,C=x,G=h,c>=0?(p=l,w=d,f=u,v=g,R=T,D=y,P=_,N=S):(p=d,w=l,f=g,v=u,R=y,D=T,P=S,N=_)):L>=b?(B=l,M=u,C=T,G=_,l>=0?(p=d,w=c,f=g,v=m,R=y,D=x,P=S,N=h):(p=c,w=d,f=m,v=g,R=x,D=y,P=h,N=S)):(B=d,M=g,C=y,G=S,d>=0?(p=c,w=l,f=m,v=u,R=x,D=T,P=h,N=_):(p=l,w=c,f=u,v=m,R=T,D=x,P=_,N=h)),B===0)return null;let H=p/B,X=w/B,Z=1/B,O=f-H*M,F=v-X*M,k=R-H*C,V=D-X*C,j=P-H*G,J=N-X*G,z=j*V-J*k,K=O*J-F*j,ie=k*F-V*O;if(s){if(z<0||K<0||ie<0)return null}else if((z<0||K<0||ie<0)&&(z>0||K>0||ie>0))return null;let re=z+K+ie;if(re===0)return null;let Y=Z*(z*M+K*C+ie*G);return(re>0?Y<0:Y>0)?null:this.at(Y/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ea=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wh=new xt,Fi=new Ta,Kr=new As,Xh=new ee,Zr=new ee,$r=new ee,ea=new ee,Yh=new ee,qh=new ee,Qh=new ee,ta=new tt,na=new tt,ia=new tt,Yl=new Ge,sa=new Ge,Jh=new ee,ra=new ee,At=class extends ln{constructor(e=new Ot,t=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){sa.setScalar(0);for(let l=0,d=a.length;l<d;l++){let m=c[l];m!==0&&(Yl.fromBufferAttribute(a[l],t),o?sa.addScaledVector(Yl,m):sa.addScaledVector(Yl.sub(n),m))}n.add(sa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(Kr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Kr,Xh)===null||Fi.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(Wh.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Wh),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,T=u.length;x<T;x++){let y=u[x],h=a[y.materialIndex],_=Math.max(y.start,g.start),S=Math.min(o.count,Math.min(y.start+y.count,g.start+g.count));for(let A=_,L=S;A<L;A+=3){let b=o.getX(A),p=o.getX(A+1),w=o.getX(A+2);s=aa(this,h,e,n,l,d,m,b,p,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),T=Math.min(o.count,g.start+g.count);for(let y=x,h=T;y<h;y+=3){let _=o.getX(y),S=o.getX(y+1),A=o.getX(y+2);s=aa(this,a,e,n,l,d,m,_,S,A),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,T=u.length;x<T;x++){let y=u[x],h=a[y.materialIndex],_=Math.max(y.start,g.start),S=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let A=_,L=S;A<L;A+=3){let b=A,p=A+1,w=A+2;s=aa(this,h,e,n,l,d,m,b,p,w),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),T=Math.min(c.count,g.start+g.count);for(let y=x,h=T;y<h;y+=3){let _=y,S=y+1,A=y+2;s=aa(this,a,e,n,l,d,m,_,S,A),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Ad(i,e,t,n,s,r,a,o){let c;if(e.side===Tt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===_i,o),c===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ra);return l<t.near||l>t.far?null:{distance:l,point:ra.clone(),object:i}}function aa(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Zr),i.getVertexAttribute("position",c,$r),i.getVertexAttribute("position",l,ea);let d=Ad(i,e,t,n,Zr,$r,ea,Jh);if(d){let m=new ee;ir.getBarycoord(Jh,Zr,$r,ea,m),s&&(i.getVertexAttribute("uv",o,ta),i.getVertexAttribute("uv",c,na),i.getVertexAttribute("uv",l,ia),d.uv=new tt().addScaledVector(ta,m.x).addScaledVector(na,m.y).addScaledVector(ia,m.z)),r&&(i.getVertexAttribute("uv1",o,ta),i.getVertexAttribute("uv1",c,na),i.getVertexAttribute("uv1",l,ia),d.uv1=new tt().addScaledVector(ta,m.x).addScaledVector(na,m.y).addScaledVector(ia,m.z)),a&&(i.getVertexAttribute("normal",o,Yh),i.getVertexAttribute("normal",c,qh),i.getVertexAttribute("normal",l,Qh),d.normal=new ee().addScaledVector(Yh,m.x).addScaledVector(qh,m.y).addScaledVector(Qh,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new ee,materialIndex:0};ir.getNormal(Zr,$r,ea,u.normal),d.face=u,d.barycoord=m}return d}var Ss=class extends Ut{constructor(e=null,t=1,n=1,s,r,a,o,c,l=wt,d=wt,m,u){super(null,a,o,c,l,d,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Bi=new As,Sd=new tt(.5,.5),oa=new ee,Ui=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],m=r[5],u=r[6],g=r[7],x=r[8],T=r[9],y=r[10],h=r[11],_=r[12],S=r[13],A=r[14],L=r[15];if(s[0].setComponents(l-a,g-d,h-x,L-_).normalize(),s[1].setComponents(l+a,g+d,h+x,L+_).normalize(),s[2].setComponents(l+o,g+m,h+T,L+S).normalize(),s[3].setComponents(l-o,g-m,h-T,L-S).normalize(),n)s[4].setComponents(c,u,y,A).normalize(),s[5].setComponents(l-c,g-u,h-y,L-A).normalize();else if(s[4].setComponents(l-c,g-u,h-y,L-A).normalize(),t===yn)s[5].setComponents(l+c,g+u,h+y,L+A).normalize();else if(t===Zs)s[5].setComponents(c,u,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);let t=Sd.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new xt,Ca=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var or=class extends Ut{constructor(e=[],t=ii,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lr=class extends Ut{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends Ut{constructor(e,t,n=Ln,s,r,a,o=wt,c=wt,l,d=Hn,m=1){if(d!==Hn&&d!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cr=class extends ni{constructor(e,t=Ln,n=ii,s,r,a=wt,o=wt,c,l=Hn){let d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hr=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],m=[],u=0,g=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(m,2));function x(T,y,h,_,S,A,L,b,p,w,B){let f=A/p,v=L/w,M=A/2,R=L/2,D=b/2,C=p+1,P=w+1,N=0,G=0,H=new ee;for(let X=0;X<P;X++){let Z=X*v-R;for(let O=0;O<C;O++){let F=O*f-M;H[T]=F*_,H[y]=Z*S,H[h]=D,l.push(H.x,H.y,H.z),H[T]=0,H[y]=0,H[h]=b>0?1:-1,d.push(H.x,H.y,H.z),m.push(O/p),m.push(1-X/w),N+=1}}for(let X=0;X<w;X++)for(let Z=0;Z<p;Z++){let O=u+Z+C*X,F=u+Z+C*(X+1),k=u+(Z+1)+C*(X+1),V=u+(Z+1)+C*X;c.push(O,F,V),c.push(F,k,V),G+=6}o.addGroup(g,G,B),g+=G,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ur=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,m=e/o,u=t/c,g=[],x=[],T=[],y=[];for(let h=0;h<d;h++){let _=h*u-a;for(let S=0;S<l;S++){let A=S*m-r;x.push(A,-_,0),T.push(0,0,1),y.push(S/o),y.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<o;_++){let S=_+l*h,A=_+l*(h+1),L=_+1+l*(h+1),b=_+1+l*h;g.push(S,A,b),g.push(A,L,b)}this.setIndex(g),this.setAttribute("position",new jt(x,3)),this.setAttribute("normal",new jt(T,3)),this.setAttribute("uv",new jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Kh(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=Hi(i[t]);for(let s in n)e[s]=n[s]}return e}function Kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Td(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Bu={clone:Hi,merge:Vt},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=Td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ra=class extends St{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pa=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,o=2*t-n;break;case jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:a=e,c=2*n-t;break;case jl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),T=x*x,y=T*x,h=-u*y+2*u*T-u*x,_=(1+u)*y+(-1.5-2*u)*T+(-.5+u)*x+1,S=(-1-g)*y+(1.5+g)*T+.5*x,A=g*y-g*T;for(let L=0;L!==o;++L)r[L]=h*a[d+L]+_*a[l+L]+S*a[c+L]+A*a[m+L];return r}},Da=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),m=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*m+a[c+u]*d;return r}},Fa=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ba=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(n-t)/(s-t),T=1-x;for(let y=0;y!==o;++y)r[y]=a[l+y]*T+a[c+y]*x;return r}let u=o*2,g=e-1;for(let x=0;x!==o;++x){let T=a[l+x],y=a[c+x],h=g*u+x*2,_=m[h],S=m[h+1],A=e*u+x*2,L=d[A],b=d[A+1],p=Ld(n,t,_,L,s);r[x]=Nu(p,T,S,b,y)}return r}};function Nu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Rd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ld(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Nu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Rd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),la(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break;case ql:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;la(this.settings)&&(Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;la(this.settings)&&($h(this.settings.inTangents,e),$h(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&id(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let m=o*n,u=m-n,g=m+n;for(let x=0;x!==n;++x){let T=t[m+x];if(T!==t[u+x]||T!==t[g+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*n,u=a*n;for(let g=0;g!==n;++g)t[u+g]=t[m+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Ma;var xi=class extends cn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Js;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="number";var Oa=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)_n.slerpFlat(r,0,a,l-o,a,l,c);return r}},fr=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends cn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Js;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="vector";var za=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,m){return l.push(d,m),this},this.removeHandler=function(d){let m=l.indexOf(d);return m!==-1&&l.splice(m,2),this},this.getHandler=function(d){for(let m=0,u=l.length;m<u;m+=2){let g=l[m],x=l[m+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uu=new za,Ha=class{constructor(e){this.manager=e!==void 0?e:Uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=new ee,ha=new _n,On=new ee,dr=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ca,ha,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ca,ha,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new ee,eu=new tt,tu=new tt,Yt=class extends dr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,eu,tu),t.subVectors(tu,eu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Al*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ga=class extends dr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var pr=class extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ms=-90,gs=1,Es=class extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Yt(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new Yt(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Yt(ms,gs,e,t);o.layers=this.layers,this.add(o);let c=new Yt(ms,gs,e,t);c.layers=this.layers,this.add(c);let l=new Yt(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,u,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Va=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pc="\\[\\]\\.:\\/",Pd=new RegExp("["+Pc+"]","g"),Ic="[^"+Pc+"]",Id="[^"+Pc.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",Ic),Fd=/(WCOD+)?/.source.replace("WCOD",Id),Bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),Ud=new RegExp("^"+Dd+Fd+Bd+Nd+"$"),Od=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],Kl=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pd,"")}static parseTrackName(e){let t=Ud.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(t.objectIndex)||ua.includes(s)||ua.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Kl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kx=new Float32Array(1);var Oc=class Oc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Oc.prototype.isMatrix2=!0;var Zl=Oc;function Dc(i,e,t,n){let s=kd(n);switch(t){case yc:return i*e;case Mc:return i*e/s.components*s.byteLength;case eo:return i*e/s.components*s.byteLength;case bi:return i*e*2/s.components*s.byteLength;case to:return i*e*2/s.components*s.byteLength;case _c:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case no:return i*e*4/s.components*s.byteLength;case xr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _r:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(e,8)/4;case io:case ro:return Math.max(i,8)*Math.max(e,8)/2;case oo:case lo:case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case br:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Co:case Ro:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Po:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wr:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kd(i){switch(i){case hn:case mc:return{byteLength:1,components:1};case Ls:case gc:case Pn:return{byteLength:2,components:1};case Za:case $a:return{byteLength:2,components:4};case Ln:case Ka:case Mn:return{byteLength:4,components:1};case vc:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function af(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gd(i){let e=new WeakMap;function t(c,l){let d=c.array,m=c.usage,u=d.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,d,m),c.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,d){let m=l.array,u=l.updateRanges;if(i.bindBuffer(d,c),u.length===0)i.bufferSubData(d,0,m);else{u.sort(s);let g=0;for(let x=1;x<u.length;x++){let T=u[g],y=u[x];y.start<=T.start+T.count+1?T.count=Math.max(T.count,y.start+y.count-T.start):(++g,u[g]=y)}u.length=g+1;for(let x=0,T=u.length;x<T;x++){let y=u[x];i.bufferSubData(d,y.start*m.BYTES_PER_ELEMENT,m,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,l),d.version=c.version}}return{get:r,remove:a,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,np=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ANISOTROPY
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,zp=`uniform sampler2D dfgLUT;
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
}`,Hp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS )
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
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform float backgroundBlurriness;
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
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Vd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:Yd,alphatest_fragment:qd,alphatest_pars_fragment:Qd,aomap_fragment:Jd,aomap_pars_fragment:jd,batching_pars_vertex:Kd,batching_vertex:Zd,begin_vertex:$d,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:ap,clipping_planes_vertex:op,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:up,common:fp,defaultnormal_vertex:dp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:vp,colorspace_fragment:xp,colorspace_pars_fragment:yp,envmap_fragment:_p,envmap_common_pars_fragment:Mp,envmap_pars_fragment:bp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ap,fog_vertex:Sp,fog_pars_vertex:Tp,fog_fragment:Ep,fog_pars_fragment:Cp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Dp,lights_toon_fragment:Bp,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:Op,lights_physical_fragment:kp,lights_physical_pars_fragment:zp,lights_fragment_begin:Hp,lights_fragment_maps:Gp,lights_fragment_end:Vp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Qp,map_fragment:Jp,map_pars_fragment:jp,map_particle_fragment:Kp,map_particle_pars_fragment:Zp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:em,morphinstance_vertex:tm,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:am,normal_fragment_maps:om,normal_pars_fragment:lm,normal_pars_vertex:cm,normal_vertex:hm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:vm,premultiplied_alpha_fragment:xm,project_vertex:ym,dithering_fragment:_m,dithering_pars_fragment:Mm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Sm,shadowmap_vertex:Tm,shadowmask_pars_fragment:Em,skinbase_vertex:Cm,skinning_pars_vertex:Rm,skinning_vertex:Lm,skinnormal_vertex:Pm,specularmap_fragment:Im,specularmap_pars_fragment:Dm,tonemapping_fragment:Fm,tonemapping_pars_fragment:Bm,transmission_fragment:Nm,transmission_pars_fragment:Um,uv_pars_fragment:Om,uv_pars_vertex:km,uv_vertex:zm,worldpos_vertex:Hm,background_vert:Gm,background_frag:Vm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:Ym,cube_frag:qm,depth_vert:Qm,depth_frag:Jm,distance_vert:jm,distance_frag:Km,equirect_vert:Zm,equirect_frag:$m,linedashed_vert:eg,linedashed_frag:tg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:og,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:fg,meshphysical_frag:dg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:vg,shadow_vert:xg,shadow_frag:yg,sprite_vert:_g,sprite_frag:Mg},Er=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Oi});r.uniforms.tEquirect.value=t;let a=new At(s,r),o=t.minFilter;return t.minFilter===si&&(t.minFilter=qt),new Es(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Es(1,10,null),this._boxMesh=new At(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ii||e.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oo(i,e,t){return new Er(i,{minFilter:si,generateMipmaps:e,type:Pn,colorSpace:js,depthBuffer:t})}function Is(i,e,t){return new St({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Tt,blending:Oi,depthTest:!1,depthWrite:!1})}function Ou(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ku(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bg=256,zu=256,wg=512,Hc=class{constructor(e){this._cubeMapGenerator=new Uo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fo(6/r),16),bg),o=Math.min(2*a,zu),c=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oo(a,!1,!1),n.texture.minFilter=qt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ag());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ii||e.mapping===Mi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Fo(s),zu),wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ag(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Yn={basic:{uniforms:Vt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Vt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Vt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Vt([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Vt([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new at(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Vt([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Vt([ze.points,ze.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Vt([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Vt([ze.common,ze.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Vt([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Vt([ze.sprite,ze.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Vt([ze.common,ze.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Vt([ze.lights,ze.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Yn.physical={uniforms:Vt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Bo={r:0,b:0,g:0},Sg=new xt,of=new nt;of.set(-1,0,0,0,1,0,0,0,1);function Tg(i,e,t,n,s,r){let a=new at(0),o=s===!0?0:1,c,l,d=null,m=0,u=null,g=new WeakMap,x=null;function T(L){let b=L.isScene===!0?L.background:null;if(b&&b.isTexture){let p=b.mapping;(p===ii||p===Mi||p===gr||p===vr)&&L.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=y(L):b=e.get(b)}return b}function y(L){let b=L.background,p=g.get(L);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(L,p));let w=L.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==w){let B=b.image;if(!(B&&(b.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;x===null&&(x=new Hc(i)),p.renderTarget=x.fromTexture(b,w,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function h(L){let b=!1,p=T(L);p===null?S(a,o):p&&p.isColor&&(S(p,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(L,b){let p=T(b);p&&p.isCubeTexture?(l===void 0&&(l=new At(new Ts(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Hi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,B,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(of),l.material.toneMapped=ct.getTransfer(p.colorSpace)!==vt,(d!==p||m!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=p,m=p.version,u=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new At(new ur(2,2),new St({name:"BackgroundMaterial",uniforms:Hi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ct.getTransfer(p.colorSpace)!==vt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||m!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,m=p.version,u=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null))}function S(L,b){L.getRGB(Bo,Lc(i)),t.buffers.color.setClear(Bo.r,Bo.g,Bo.b,b,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(L,b=1){a.set(L),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,S(a,o)},render:h,addToRenderList:_,dispose:A}}function Eg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(v,M,R,D,C){let P=!1,N=m(v,D,R,M);r!==N&&(r=N,l(r.object)),P=g(v,D,R,C),P&&x(v,D,R,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,A(v,M,R,D),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function d(v){return i.deleteVertexArray(v)}function m(v,M,R,D){let C=D.wireframe===!0,P=n[M.id];P===void 0&&(P={},n[M.id]=P);let N=v.isInstancedMesh===!0?v.id:0,G=P[N];G===void 0&&(G={},P[N]=G);let H=G[R.id];H===void 0&&(H={},G[R.id]=H);let X=H[C];return X===void 0&&(X=u(c()),H[C]=X),X}function u(v){let M=[],R=[],D=[];for(let C=0;C<t;C++)M[C]=0,R[C]=0,D[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:R,attributeDivisors:D,object:v,attributes:{},index:null}}function g(v,M,R,D){let C=r.attributes,P=M.attributes,N=0,G=R.getAttributes();for(let H in G)if(G[H].location>=0){let Z=C[H],O=P[H];if(O===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),Z===void 0||Z.attribute!==O||O&&Z.data!==O.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function x(v,M,R,D){let C={},P=M.attributes,N=0,G=R.getAttributes();for(let H in G)if(G[H].location>=0){let Z=P[H];Z===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));let O={};O.attribute=Z,Z&&Z.data&&(O.data=Z.data),C[H]=O,N++}r.attributes=C,r.attributesNum=N,r.index=D}function T(){let v=r.newAttributes;for(let M=0,R=v.length;M<R;M++)v[M]=0}function y(v){h(v,0)}function h(v,M){let R=r.newAttributes,D=r.enabledAttributes,C=r.attributeDivisors;R[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),C[v]!==M&&(i.vertexAttribDivisor(v,M),C[v]=M)}function _(){let v=r.newAttributes,M=r.enabledAttributes;for(let R=0,D=M.length;R<D;R++)M[R]!==v[R]&&(i.disableVertexAttribArray(R),M[R]=0)}function S(v,M,R,D,C,P,N){N===!0?i.vertexAttribIPointer(v,M,R,C,P):i.vertexAttribPointer(v,M,R,D,C,P)}function A(v,M,R,D){T();let C=D.attributes,P=R.getAttributes(),N=M.defaultAttributeValues;for(let G in P){let H=P[G];if(H.location>=0){let X=C[G];if(X===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){let Z=X.normalized,O=X.itemSize,F=e.get(X);if(F===void 0)continue;let k=F.buffer,V=F.type,j=F.bytesPerElement,J=V===i.INT||V===i.UNSIGNED_INT||X.gpuType===Ka;if(X.isInterleavedBufferAttribute){let z=X.data,K=z.isInterleavedBuffer===!0?z.stride:z.itemSize,ie=X.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)h(H.location+re,z.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let re=0;re<H.locationSize;re++)y(H.location+re);i.bindBuffer(i.ARRAY_BUFFER,k);for(let re=0;re<H.locationSize;re++)S(H.location+re,O/H.locationSize,V,Z,K*j,(ie+O/H.locationSize*re)*j,J)}else{if(X.isInstancedBufferAttribute){for(let z=0;z<H.locationSize;z++)h(H.location+z,X.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let z=0;z<H.locationSize;z++)y(H.location+z);i.bindBuffer(i.ARRAY_BUFFER,k);for(let z=0;z<H.locationSize;z++)S(H.location+z,O/H.locationSize,V,Z,O*j,O/H.locationSize*z*j,J)}}else if(N!==void 0){let Z=N[G];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(H.location,Z);break;case 3:i.vertexAttrib3fv(H.location,Z);break;case 4:i.vertexAttrib4fv(H.location,Z);break;default:i.vertexAttrib1fv(H.location,Z)}}}}_()}function L(){B();for(let v in n){let M=n[v];for(let R in M){let D=M[R];for(let C in D){let P=D[C];for(let N in P)d(P[N].object),delete P[N];delete D[C]}}delete n[v]}}function b(v){if(n[v.id]===void 0)return;let M=n[v.id];for(let R in M){let D=M[R];for(let C in D){let P=D[C];for(let N in P)d(P[N].object),delete P[N];delete D[C]}}delete n[v.id]}function p(v){for(let M in n){let R=n[M];for(let D in R){let C=R[D];if(C[v.id]===void 0)continue;let P=C[v.id];for(let N in P)d(P[N].object),delete P[N];delete C[v.id]}}}function w(v){for(let M in n){let R=n[M],D=v.isInstancedMesh===!0?v.id:0,C=R[D];if(C!==void 0){for(let P in C){let N=C[P];for(let G in N)d(N[G].object),delete N[G];delete C[P]}delete R[D],Object.keys(R).length===0&&delete n[M]}}}function B(){f(),a=!0,r!==s&&(r=s,l(r.object))}function f(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:f,dispose:L,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:T,enableAttribute:y,disableUnusedAttributes:_}}function Cg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let g=0;g<d;g++)u+=l[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==In&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==hn&&p!==Mn&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(et("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:y,maxAttributes:h,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:A,maxSamples:L,samples:b}}function Lg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=d(m,u,0)},this.setState=function(m,u,g){let x=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,h=i.get(m);if(!s||x===null||x.length===0||r&&!y)r?d(null):l();else{let _=r?0:n,S=_*4,A=h.clippingState||null;c.value=A,A=d(x,u,S,g);for(let L=0;L!==S;++L)A[L]=t[L];h.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(m,u,g,x){let T=m!==null?m.length:0,y=null;if(T!==0){if(y=c.value,x!==!0||y===null){let h=g+T*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(y===null||y.length<h)&&(y=new Float32Array(h));for(let S=0,A=g;S!==T;++S,A+=4)a.copy(m[S]).applyMatrix4(_,o),a.normal.toArray(y,A),y[A+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}var Hu=256,Pg=3,Ig=20,lf=256,cf=16,Dg=3,Fg=new ee,Bg=new at,ko=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Fg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,T=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(e.background=c.getClearColor(Bg));let y=new Es(n,s,d);return y.position.copy(o),y.update(c,e),c.autoClear=m,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=x,e.background=T,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hu,Fo(e))}_fromTexture(e,t){e.mapping===ii||e.mapping===Mi?this._setSize(e.image.length===0?Hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Oo(e,!1,!1),n=Math.log2(e)-Pg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ng(),this._integrationMaterial=Ug());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Dg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ng(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function Ug(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function Og(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ig}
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
	`)}function kg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===gr||g===vr)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let T=new Er(x.height);return T.fromEquirectangularTexture(i,u),e.set(u,T),u.addEventListener("dispose",l),o(T.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,x=g===gr||g===vr,T=g===ii||g===Mi;if(x||T){let y=t.get(u),h=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new ko(i)),y=x?n.fromEquirectangular(u,y):n.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),y.texture;if(y!==void 0)return y.texture;{let _=u.image;return x&&_&&_.height>0||T&&_&&c(_)?(n===null&&(n=new ko(i)),y=x?n.fromEquirectangular(u):n.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),u.addEventListener("dispose",d),y.texture):null}}}return u}function o(u,g){return g===gr?u.mapping=ii:g===vr&&(u.mapping=Mi),u}function c(u){let g=0,x=6;for(let T=0;T<x;T++)u[T]!==void 0&&g++;return g===x}function l(u){let g=u.target;g.removeEventListener("dispose",l);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(u){let g=u.target;g.removeEventListener("dispose",d);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function zg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Hg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let y in x.attributes)e.remove(x.attributes[y]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let T=r.get(x);T&&(e.remove(T),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function d(x){let T=x.attributes;for(let y in T)e.update(T[y],i.ARRAY_BUFFER)}function m(x){let T=x.index,y=x.attributes.position,h=0;if(y===void 0)return;let _=T!==null?T.count:y.count-1,S=y.count>=65535?rr:sr,A=new S(Math.ceil(_/3)*6,1),L=A.array;if(T!==null){let p=T.array;h=T.version;for(let w=0,B=0;w<_;w+=3){let f=p[w+0],v=p[w+1],M=p[w+2];L[B++]=f,L[B++]=v,L[B++]=v,L[B++]=M,L[B++]=M,L[B++]=f}}else{h=y.version;for(let p=0,w=0;p<_;p+=3){let B=p+0,f=p+1,v=p+2;L[w++]=B,L[w++]=f,L[w++]=f,L[w++]=v,L[w++]=v,L[w++]=B}}A.version=h;let b=r.get(x);b&&e.remove(b),r.set(x,A)}function u(x){let T=r.get(x);if(T){let y=x.index;y!==null&&T.version<y.version&&m(x)}else m(x);return r.get(x)}function g(){for(let x in s){let T=s[x].deref();T!==void 0&&c(T)}}return{get:l,update:d,getWireframeAttribute:u,dispose:g}}function Gg(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,u){i.drawElements(n,u,r,m*a),t.update(u,n,1)}function l(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),t.update(u,n,g))}function d(m,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let T=0;for(let y=0;y<g;y++)T+=u[y];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wg(i,e,t){let n=new WeakMap,s=new Ge;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==m){let B=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;g===!0&&(S=1),x===!0&&(S=2),T===!0&&(S=3);let A=o.attributes.position.count*S,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let b=new Float32Array(A*L*4*m),p=new er(b,A,L,m);p.type=Mn,p.needsUpdate=!0;let w=S*4;for(let f=0;f<m;f++){let v=y[f],M=h[f],R=_[f],D=A*L*4*f;for(let C=0;C<v.count;C++){let P=C*w;g===!0&&(s.fromBufferAttribute(v,C),b[D+P+0]=s.x,b[D+P+1]=s.y,b[D+P+2]=s.z,b[D+P+3]=0),x===!0&&(s.fromBufferAttribute(M,C),b[D+P+4]=s.x,b[D+P+5]=s.y,b[D+P+6]=s.z,b[D+P+7]=0),T===!0&&(s.fromBufferAttribute(R,C),b[D+P+8]=s.x,b[D+P+9]=s.y,b[D+P+10]=s.z,b[D+P+11]=R.itemSize===4?s.w:1)}}u={count:m,texture:p,size:new tt(A,L)},n.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let T=0;T<l.length;T++)g+=l[T];let x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Xg(i,e,t,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,m=l.geometry,u=e.get(l,m);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return u}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Yg={[ac]:"LINEAR_TONE_MAPPING",[oc]:"REINHARD_TONE_MAPPING",[lc]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[hc]:"CUSTOM_TONE_MAPPING"};function qg(i,e,t,n,s,r){let a=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Ot;d.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new jt([0,2,0,0,2,0],2));let m=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new At(d,m),g=new Ga(-1,1,1,-1,0,1),x=null,T=null,y=!1,h,_=null,S=[],A=!1,L=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),c!==null&&c.setSize(b,p);for(let w=0;w<S.length;w++){let B=S[w];B.setSize&&B.setSize(b,p)}},this.setEffects=function(b){S=b,A=S.length>0&&S[0].isRenderPass===!0;let p=a.width,w=a.height;S.length>0&&o===null&&(o=new on(p,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new on(p,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&S.some(f=>f.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&l===null&&(l=new ni(p,w),r===!0&&(l.format=Wn,l.type=zi)),a.dispose(),a.depthTexture=B?l:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let f=0;f<S.length;f++){let v=S[f];v.setSize&&v.setSize(p,w),B&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(l)}},this.begin=function(b,p){if(y||b.toneMapping===Vn&&S.length===0)return!1;if(_=p,p!==null){let w=p.width,B=p.height;(a.width!==w||a.height!==B)&&this.setSize(w,B)}return A===!1&&b.setRenderTarget(a),h=b.toneMapping,b.toneMapping=Vn,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=h,y=!0;let p=performance.now(),w=(p-L)/1e3;L=p;let B=a,f=o;for(let v=0;v<S.length;v++){let M=S[v];M.enabled!==!1&&(M.render(b,f,B,w),M.needsSwap!==!1&&(B=f,f=f===o?c:o))}if(x!==b.outputColorSpace||T!==b.toneMapping){x=b.outputColorSpace,T=b.toneMapping,m.defines={},ct.getTransfer(x)===vt&&(m.defines.SRGB_TRANSFER="");let v=Yg[T];v&&(m.defines[v]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=B.texture,b.setRenderTarget(_),b.render(u,g),_=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),m.dispose()}}var hf=new Ut,uf=new ni(1,1),ff=new cr(1),df=new er,pf=new Sa,mf=new or,Gu=[],Vu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),Yu=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ho(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),Bt(t,n)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),Bt(t,n)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),Bt(t,n)}}function t1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function r1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Go(i){return i.version===0&&(i.compareFunction=Sc,i.needsUpdate=!0),i}function c1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Go(uf):r=hf,t.setTexture2D(e||r,s)}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pf,s)}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Go(ff):r=mf,t.setTextureCube(e||r,s)}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||df,s)}function d1(i){switch(i){case 5126:return Qg;case 35664:return Jg;case 35665:return jg;case 35666:return Kg;case 35674:return Zg;case 35675:return $g;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(i,e){i.uniform1fv(this.addr,e)}function m1(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function g1(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function v1(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function x1(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y1(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _1(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M1(i,e){i.uniform1iv(this.addr,e)}function b1(i,e){i.uniform2iv(this.addr,e)}function w1(i,e){i.uniform3iv(this.addr,e)}function A1(i,e){i.uniform4iv(this.addr,e)}function S1(i,e){i.uniform1uiv(this.addr,e)}function T1(i,e){i.uniform2uiv(this.addr,e)}function E1(i,e){i.uniform3uiv(this.addr,e)}function C1(i,e){i.uniform4uiv(this.addr,e)}function R1(i,e,t){let n=this.cache,s=e.length,r=Ho(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Go(uf):a=hf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function L1(i,e,t){let n=this.cache,s=e.length,r=Ho(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pf,r[a])}function P1(i,e,t){let n=this.cache,s=e.length,r=Ho(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Go(ff):a=mf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function I1(i,e,t){let n=this.cache,s=e.length,r=Ho(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||df,r[a])}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return x1;case 35675:return y1;case 35676:return _1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return w1;case 35669:case 35673:return A1;case 5125:return S1;case 36294:return T1;case 36295:return E1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},Wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function qu(i,e){i.seq.push(e),i.map[e.id]=e}function F1(i,e,t){let n=i.name,s=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),a=kc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qu(t,l===void 0?new Gc(o,i,e):new Vc(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new Wc(o),qu(t,m)),t=m}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);F1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var B1=37297,N1=0;function U1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ju=new nt;function O1(i){ct._getMatrix(Ju,ct.workingColorSpace,i);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ks:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U1(i.getShaderSource(e),o)}else return r}function k1(i,e){let t=O1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z1={[ac]:"Linear",[oc]:"Reinhard",[lc]:"Cineon",[cc]:"ACESFilmic",[uc]:"AgX",[fc]:"Neutral",[hc]:"Custom"};function H1(i,e){let t=z1[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new ee;function G1(){ct.getLuminanceCoefficients(No);let i=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function W1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Tr(i){return i!==""}function Ku(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(Y1,q1)}function q1(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(Q1,J1)}function J1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var j1={[mr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function K1(i){return j1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z1={[Mi]:"ENVMAP_MODE_REFRACTION"};function $1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[rc]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=K1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=$1(t),m=tv(t),u=V1(t),g=W1(r),x=s.createProgram(),T,y,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),T.length>0&&(T+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),y.length>0&&(y+=`
`)):(T=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),y=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Vn?H1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,k1("linearToOutputTexel",t.outputColorSpace),G1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),a=Xc(a),a=Ku(a,t),a=Zu(a,t),o=Xc(o),o=Ku(o,t),o=Zu(o,t),a=$u(a),o=$u(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,y=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=h+T+a,S=h+y+o,A=Qu(s,s.VERTEX_SHADER,_),L=Qu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,A),s.attachShader(x,L),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(f){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(x)||"",M=s.getShaderInfoLog(A)||"",R=s.getShaderInfoLog(L)||"",D=v.trim(),C=M.trim(),P=R.trim(),N=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,L);else{let H=ju(s,A,"vertex"),X=ju(s,L,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+D+`
`+H+`
`+X)}else D!==""?et("WebGLProgram: Program Info Log:",D):(C===""||P==="")&&(G=!1);G&&(f.diagnostics={runnable:N,programLog:D,vertexShader:{log:C,prefix:T},fragmentShader:{log:P,prefix:y}})}s.deleteShader(A),s.deleteShader(L),p=new Ps(s,x),w=X1(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(x,B1)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=L,this}var iv=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qc(e),t.set(e,n)),n}},qc=class{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}};function sv(i){return i===bi||i===br||i===wr}function rv(i,e,t,n,s,r){let a=new tr,o=new Yc,c=new Set,l=[],d=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,w,B,f,v,M){let R=f.fog,D=v.geometry,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?f.environment:null,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,N=e.get(p.envMap||C,P),G=u[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&et("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=X!==void 0?X.length:0,O=0;D.morphAttributes.position!==void 0&&(O=1),D.morphAttributes.normal!==void 0&&(O=2),D.morphAttributes.color!==void 0&&(O=3);let F,k,V,j;if(G){let Ue=Yn[G];F=Ue.vertexShader,k=Ue.fragmentShader}else{F=p.vertexShader,k=p.fragmentShader;let Ue=o.getVertexShaderStage(p),Xe=o.getFragmentShaderStage(p);o.update(p,Ue,Xe),V=Ue.id,j=Xe.id}let J=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),K=v.isInstancedMesh===!0,ie=v.isBatchedMesh===!0,re=!!p.map,Y=!!p.matcap,se=!!N,Q=se&&N.isPMREMTexture===!0,ne=!!p.aoMap,fe=!!p.lightMap,be=!!p.bumpMap&&p.wireframe===!1,ue=!!p.normalMap,Ee=!!p.displacementMap,ge=!!p.emissiveMap,Te=!!p.metalnessMap,He=!!p.roughnessMap,Oe=p.anisotropy>0,W=p.clearcoat>0,Pe=p.diffuseRoughness>0,Ve=p.dispersion>0,je=p.retroreflectivity>0,Ce=p.iridescence>0,de=p.sheen>0,xe=p.transmission>0,Re=Oe&&!!p.anisotropyMap,U=W&&!!p.clearcoatMap,E=W&&!!p.clearcoatNormalMap,te=W&&!!p.clearcoatRoughnessMap,ve=Pe&&!!p.diffuseRoughnessMap,pe=Ce&&!!p.iridescenceMap,_e=Ce&&!!p.iridescenceThicknessMap,ye=de&&!!p.sheenColorMap,oe=de&&!!p.sheenRoughnessMap,he=!!p.specularMap,Ae=!!p.specularColorMap,Ie=!!p.specularIntensityMap,q=xe&&!!p.transmissionMap,me=xe&&!!p.thicknessMap,Se=!!p.gradientMap,Le=!!p.alphaMap,Be=p.alphaTest>0,Ne=!!p.alphaHash,Ze=!!p.extensions,Me=Vn;p.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Me=i.toneMapping);let it=Q?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Qe={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:F,fragmentShader:k,defines:p.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:ie,batchingColor:ie&&v._colorsTexture!==null,instancing:K,instancingColor:K&&v.instanceColor!==null,instancingMorph:K&&v.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:re,matcap:Y,envMap:se,envMapMode:se&&N.mapping,envMapPMREM:Q,envMapMaxLod:Q?it.length-1:null,envMapSize:Q?it[0].width:null,aoMap:ne,lightMap:fe,bumpMap:be,normalMap:ue,displacementMap:Ee,emissiveMap:ge,normalMapObjectSpace:ue&&p.normalMapType===bu,normalMapTangentSpace:ue&&p.normalMapType===bc,packedNormalMap:ue&&p.normalMapType===bc&&sv(p.normalMap.format),metalnessMap:Te,roughnessMap:He,anisotropy:Oe,anisotropyMap:Re,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:E,clearcoatRoughnessMap:te,diffuseRoughness:Pe,diffuseRoughnessMap:ve,dispersion:Ve,retroreflection:je,iridescence:Ce,iridescenceMap:pe,iridescenceThicknessMap:_e,sheen:de,sheenColorMap:ye,sheenRoughnessMap:oe,specularMap:he,specularColorMap:Ae,specularIntensityMap:Ie,transmission:xe,transmissionMap:q,thicknessMap:me,gradientMap:Se,opaque:p.transparent===!1&&p.blending===Rs&&p.alphaToCoverage===!1,alphaMap:Le,alphaTest:Be,alphaHash:Ne,combine:p.combine,mapUv:re&&g(p.map.channel),aoMapUv:ne&&g(p.aoMap.channel),lightMapUv:fe&&g(p.lightMap.channel),bumpMapUv:be&&g(p.bumpMap.channel),normalMapUv:ue&&g(p.normalMap.channel),displacementMapUv:Ee&&g(p.displacementMap.channel),emissiveMapUv:ge&&g(p.emissiveMap.channel),metalnessMapUv:Te&&g(p.metalnessMap.channel),roughnessMapUv:He&&g(p.roughnessMap.channel),anisotropyMapUv:Re&&g(p.anisotropyMap.channel),clearcoatMapUv:U&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:oe&&g(p.sheenRoughnessMap.channel),specularMapUv:he&&g(p.specularMap.channel),specularColorMapUv:Ae&&g(p.specularColorMap.channel),specularIntensityMapUv:Ie&&g(p.specularIntensityMap.channel),transmissionMapUv:q&&g(p.transmissionMap.channel),thicknessMapUv:me&&g(p.thicknessMap.channel),alphaMapUv:Le&&g(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ue||Oe),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!D.attributes.uv&&(re||Le),fog:!!R,useFog:p.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&ue===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:z,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:O,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:M.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:re&&p.map.isVideoTexture===!0&&ct.getTransfer(p.map.colorSpace)===vt,decodeVideoTextureEmissive:ge&&p.emissiveMap.isVideoTexture===!0&&ct.getTransfer(p.emissiveMap.colorSpace)===vt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Et,flipSided:p.side===Tt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ze&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&p.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function T(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let B in p.defines)w.push(B),w.push(p.defines[B]);return p.isRawShaderMaterial===!1&&(y(w,p),h(w,p)),w.push(p.customProgramCacheKey),w.join()}function y(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function h(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let w=u[p.type],B;if(w){let f=Yn[w];B=Bu.clone(f.uniforms)}else B=p.uniforms;return B}function S(p,w){let B=d.get(w);return B!==void 0?++B.usedTimes:(B=new nv(i,w,p,s),l.push(B),d.set(w,B)),B}function A(p){if(--p.usedTimes===0){let w=l.indexOf(p);l[w]=l[l.length-1],l.pop(),d.delete(p.cacheKey),p.destroy()}}function L(p){o.remove(p)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:_,acquireProgram:S,releaseProgram:A,releaseShaderCache:L,programs:l,dispose:b}}function av(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,x,T,y,h){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:g,material:x,materialVariant:a(u),groupOrder:T,renderOrder:u.renderOrder,z:y,group:h},i[e]=_):(_.id=u.id,_.object=u,_.geometry=g,_.material=x,_.materialVariant=a(u),_.groupOrder=T,_.renderOrder=u.renderOrder,_.z=y,_.group=h),e++,_}function c(u,g,x,T,y,h,_){_.reversedDepth===!0&&(y=-y);let S=o(u,g,x,T,y,h);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function l(u,g,x,T,y,h){let _=o(u,g,x,T,y,h);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function d(u,g){t.length>1&&t.sort(u||ov),n.length>1&&n.sort(g||tf),s.length>1&&s.sort(g||tf)}function m(){for(let u=e,g=i.length;u<g;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:d}}function lv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nf,i.set(n,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new at};break;case"SpotLight":t={position:new ee,direction:new ee,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return i[e.id]=t,t}}}function hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uv=0;function fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dv(i){let e=new cv,t=hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ee,r=new xt,a=new xt;function o(l){let d=0,m=0,u=0,g=0,x=0,T=0,y=0,h=0,_=0,S=0,A=0,L=0,b=0,p=0,w=0,B=0;l.sort(fv);for(let v=0,M=l.length;v<M;v++){let R=l[v],D=R.color,C=R.intensity,P=R.distance,N=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===bi?N=R.shadow.map.texture:N=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)d+=D.r*C,m+=D.g*C,u+=D.b*C;else if(R.isSunLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[x]=X,n.sunShadowMap[x]=N;let Z=H.getViewportCount();for(let O=0;O<Z;O++)n.sunShadowMatrix[T+O]=H.getMatrix(O),n.sunShadowCascade[T+O]=H._cascadeData[O];T+=Z,x++}n.sun[g]=G,g++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[y]=X,n.directionalShadowMap[y]=N,n.directionalShadowMatrix[y]=R.shadow.matrix,L++}n.directional[y]=G,y++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(D).multiplyScalar(C),G.distance=P,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[_]=G;let H=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,H.updateMatrices(R),R.castShadow&&B++),n.spotLightMatrix[_]=H.matrix,R.castShadow){let X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=N,p++}_++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(D).multiplyScalar(C),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=G,S++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let H=R.shadow,X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[h]=X,n.pointShadowMap[h]=N,n.pointShadowMatrix[h]=R.shadow.matrix,b++}n.point[h]=G,h++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(C),G.groundColor.copy(R.groundColor).multiplyScalar(C),n.hemi[A]=G,A++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=u;let f=n.hash;(f.sunLength!==g||f.directionalLength!==y||f.pointLength!==h||f.spotLength!==_||f.rectAreaLength!==S||f.hemiLength!==A||f.numSunShadows!==x||f.numDirectionalShadows!==L||f.numPointShadows!==b||f.numSpotShadows!==p||f.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=y,n.spot.length=_,n.rectArea.length=S,n.point.length=h,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-B,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=B,f.sunLength=g,f.directionalLength=y,f.pointLength=h,f.spotLength=_,f.rectAreaLength=S,f.hemiLength=A,f.numSunShadows=x,f.numDirectionalShadows=L,f.numPointShadows=b,f.numSpotShadows=p,f.numSpotMaps=w,n.version=uv++)}function c(l,d){let m=0,u=0,g=0,x=0,T=0,y=0,h=d.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let A=l[_];if(A.isSunLight){let L=n.sun[m];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(h),m++}else if(A.isDirectionalLight){let L=n.directional[u];L.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(h),u++}else if(A.isSpotLight){let L=n.spot[x];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(h),L.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(h),x++}else if(A.isRectAreaLight){let L=n.rectArea[T];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(h),a.identity(),r.copy(A.matrixWorld),r.premultiply(h),a.extractRotation(r),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),T++}else if(A.isPointLight){let L=n.point[g];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(h),g++}else if(A.isHemisphereLight){let L=n.hemi[y];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(h),y++}}}return{setup:o,setupView:c,state:n}}function sf(i){let e=new dv(i),t=[],n=[],s=[];function r(m){d.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function c(){e.setup(t),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function l(m){e.setupView(t,m)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function pv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sf(i),e.set(s,[o])):r>=a.length?(o=new sf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`,vv=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],xv=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],rf=new xt,Sr=new ee,zc=new ee;function yv(i,e,t){let n=new Ui,s=new tt,r=new tt,a=new Ge,o=new La,c=new Pa,l={},d=t.maxTextureSize,m={[_i]:Tt,[Tt]:_i,[Et]:Et},u=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ot;x.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new At(x,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let h=this.type;this.render=function(b,p,w){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||b.length===0)return;this.type===su&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let B=i.getRenderTarget(),f=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),M=i.state;M.setBlending(Oi),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let R=h!==this.type;R&&p.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(C=>C.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,C=b.length;D<C;D++){let P=b[D],N=P.shadow;if(N===void 0){et("WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let G=N.getFrameExtents();s.multiply(G),r.copy(N.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/G.y),s.y=r.y*G.y,N.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=H,N.map===null||R===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Cs){if(P.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new on(s.x,s.y,{format:bi,type:Pn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),N.map.texture.name=P.name+".shadowMap",N.map.depthTexture=new ni(s.x,s.y,Mn),N.map.depthTexture.name=P.name+".shadowMapDepth",N.map.depthTexture.format=Hn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=wt,N.map.depthTexture.magFilter=wt}else P.isPointLight?(N.map=new Er(s.x),N.map.depthTexture=new cr(s.x,Ln)):(N.map=new on(s.x,s.y),N.map.depthTexture=new ni(s.x,s.y,Ln)),N.map.depthTexture.name=P.name+".shadowMap",N.map.depthTexture.format=Hn,this.type===mr?(N.map.depthTexture.compareFunction=H?Ac:wc,N.map.depthTexture.minFilter=qt,N.map.depthTexture.magFilter=qt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=wt,N.map.depthTexture.magFilter=wt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let X=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();P.isPointLight!==!0&&N.updateMatrices(P,w);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let O=0;O<X;O++){let F=N.getCamera(O);if(P.isPointLight){let k=N.camera,V=N.matrix,j=P.distance||k.far;j!==k.far&&(k.far=j,k.updateProjectionMatrix()),Sr.setFromMatrixPosition(P.matrixWorld),k.position.copy(Sr),zc.copy(k.position),zc.add(vv[O]),k.up.copy(xv[O]),k.lookAt(zc),k.updateMatrixWorld(),V.makeTranslation(-Sr.x,-Sr.y,-Sr.z),rf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N._frustum.setFromProjectionMatrix(rf,k.coordinateSystem,k.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,O),i.clear();else{O===0&&(i.setRenderTarget(N.map),i.clear());let k=N.getViewport(O);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),M.viewport(a)}n=N.getFrustum(O),A(p,w,F,P,Z,this.type)}N.isPointLightShadow!==!0&&this.type===Cs&&_(N,w),N.needsUpdate=!1}h=this.type,y.needsUpdate=!1,i.setRenderTarget(B,f,v)};function _(b,p){let w=e.update(T);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new on(s.x,s.y,{format:bi,type:Pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,w,u,T,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,w,g,T,null)}function S(b,p,w,B){let f=null,v=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(v!==void 0)f=v;else if(f=w.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let M=f.uuid,R=p.uuid,D=l[M];D===void 0&&(D={},l[M]=D);let C=D[R];C===void 0&&(C=f.clone(),D[R]=C,p.addEventListener("dispose",L)),f=C}if(f.visible=p.visible,f.wireframe=p.wireframe,B===Cs?f.side=p.shadowSide!==null?p.shadowSide:p.side:f.side=p.shadowSide!==null?p.shadowSide:m[p.side],f.alphaMap=p.alphaMap,f.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,f.map=p.map,f.clipShadows=p.clipShadows,f.clippingPlanes=p.clippingPlanes,f.clipIntersection=p.clipIntersection,f.displacementMap=p.displacementMap,f.displacementScale=p.displacementScale,f.displacementBias=p.displacementBias,f.wireframeLinewidth=p.wireframeLinewidth,f.linewidth=p.linewidth,w.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let M=i.properties.get(f);M.light=w}return f}function A(b,p,w,B,f,v){if(b.visible===!1)return;if(b.layers.test(f)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===Cs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let D=e.update(b),C=b.material;if(Array.isArray(C)){let P=D.groups;for(let N=0,G=P.length;N<G;N++){let H=P[N],X=C[H.materialIndex];if(X&&X.visible){let Z=S(b,X,B,v);b.onBeforeShadow(i,b,p,w,D,Z,H),i.renderBufferDirect(w,null,D,Z,b,H),b.onAfterShadow(i,b,p,w,D,Z,H)}}}else if(C.visible){let P=S(b,C,B,v);b.onBeforeShadow(i,b,p,w,D,P,null),i.renderBufferDirect(w,null,D,P,b,null),b.onAfterShadow(i,b,p,w,D,P,null)}}let R=b.children;for(let D=0,C=R.length;D<C;D++)A(R[D],p,w,B,f,v)}function L(b){b.target.removeEventListener("dispose",L);for(let w in l){let B=l[w],f=b.target.uuid;f in B&&(B[f].dispose(),delete B[f])}}}function _v(i,e){function t(){let q=!1,me=new Ge,Se=null,Le=new Ge(0,0,0,0);return{setMask:function(Be){Se!==Be&&!q&&(i.colorMask(Be,Be,Be,Be),Se=Be)},setLocked:function(Be){q=Be},setClear:function(Be,Ne,Ze,Me,it){it===!0&&(Be*=Me,Ne*=Me,Ze*=Me),me.set(Be,Ne,Ze,Me),Le.equals(me)===!1&&(i.clearColor(Be,Ne,Ze,Me),Le.copy(me))},reset:function(){q=!1,Se=null,Le.set(-1,0,0,0)}}}function n(){let q=!1,me=!1,Se=null,Le=null,Be=null;return{setReversed:function(Ne){if(me!==Ne){let Ze=e.get("EXT_clip_control");Ne?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),me=Ne;let Me=Be;Be=null,this.setClear(Me)}},getReversed:function(){return me},setTest:function(Ne){Ne?z(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Ne){Se!==Ne&&!q&&(i.depthMask(Ne),Se=Ne)},setFunc:function(Ne){if(me&&(Ne=Du[Ne]),Le!==Ne){switch(Ne){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case ys:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case _s:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=Ne}},setLocked:function(Ne){q=Ne},setClear:function(Ne){Be!==Ne&&(Be=Ne,me&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){q=!1,Se=null,Le=null,Be=null,me=!1}}}function s(){let q=!1,me=null,Se=null,Le=null,Be=null,Ne=null,Ze=null,Me=null,it=null;return{setTest:function(Qe){q||(Qe?z(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Qe){me!==Qe&&!q&&(i.stencilMask(Qe),me=Qe)},setFunc:function(Qe,Ue,Xe){(Se!==Qe||Le!==Ue||Be!==Xe)&&(i.stencilFunc(Qe,Ue,Xe),Se=Qe,Le=Ue,Be=Xe)},setOp:function(Qe,Ue,Xe){(Ne!==Qe||Ze!==Ue||Me!==Xe)&&(i.stencilOp(Qe,Ue,Xe),Ne=Qe,Ze=Ue,Me=Xe)},setLocked:function(Qe){q=Qe},setClear:function(Qe){it!==Qe&&(i.clearStencil(Qe),it=Qe)},reset:function(){q=!1,me=null,Se=null,Le=null,Be=null,Ne=null,Ze=null,Me=null,it=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,d={},m={},u={},g=new WeakMap,x=[],T=null,y=!1,h=null,_=null,S=null,A=null,L=null,b=null,p=null,w=new at(0,0,0),B=0,f=!1,v=null,M=null,R=null,D=null,C=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=G>=2);let X=null,Z={},O=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),k=new Ge().fromArray(O),V=new Ge().fromArray(F);function j(q,me,Se,Le){let Be=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(q,Ne),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<Se;Ze++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(me+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Ne}let J={};J[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(i.DEPTH_TEST),a.setFunc(xs),ue(!1),Ee($l),z(i.CULL_FACE),fe(Oi);function z(q){d[q]!==!0&&(i.enable(q),d[q]=!0)}function K(q){d[q]!==!1&&(i.disable(q),d[q]=!1)}function ie(q,me){return q===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===me&&u[i.READ_FRAMEBUFFER]===me?!1:(i.bindFramebuffer(i.FRAMEBUFFER,me),u[i.DRAW_FRAMEBUFFER]=me,u[i.READ_FRAMEBUFFER]=me,!0):u[q]===me?!1:(i.bindFramebuffer(q,me),u[q]=me,!0)}function re(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),u[q]||null}function Y(q,me){let Se=x,Le=!1;if(q){Se=g.get(me),Se===void 0&&(Se=[],g.set(me,Se));let Be=q.textures;if(Se.length!==Be.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,Ze=Be.length;Ne<Ze;Ne++)Se[Ne]=i.COLOR_ATTACHMENT0+Ne;Se.length=Be.length,Le=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Le=!0);Le&&i.drawBuffers(Se)}function se(q){return T!==q?(i.useProgram(q),T=q,!0):!1}let Q={[ki]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};Q[ou]=i.MIN,Q[lu]=i.MAX;let ne={[Ya]:i.ZERO,[qa]:i.ONE,[cu]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[Qa]:i.DST_ALPHA,[hu]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[Ja]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(q,me,Se,Le,Be,Ne,Ze,Me,it,Qe){if(q===Oi){y===!0&&(K(i.BLEND),y=!1);return}if(y===!1&&(z(i.BLEND),y=!0),q!==Xa){if(q!==h||Qe!==f){if((_!==ki||L!==ki)&&(i.blendEquation(i.FUNC_ADD),_=ki,L=ki),Qe)switch(q){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",q);break}else switch(q){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",q);break}S=null,A=null,b=null,p=null,w.set(0,0,0),B=0,h=q,f=Qe}return}Be=Be||me,Ne=Ne||Se,Ze=Ze||Le,(me!==_||Be!==L)&&(i.blendEquationSeparate(Q[me],Q[Be]),_=me,L=Be),(Se!==S||Le!==A||Ne!==b||Ze!==p)&&(i.blendFuncSeparate(ne[Se],ne[Le],ne[Ne],ne[Ze]),S=Se,A=Le,b=Ne,p=Ze),(Me.equals(w)===!1||it!==B)&&(i.blendColor(Me.r,Me.g,Me.b,it),w.copy(Me),B=it),h=q,f=!1}function be(q,me){q.side===Et?K(i.CULL_FACE):z(i.CULL_FACE);let Se=q.side===Tt;me&&(Se=!Se),ue(Se),q.blending===Rs&&q.transparent===!1?fe(Oi):fe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Le=q.stencilWrite;o.setTest(Le),Le&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Te(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(q){v!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),v=q)}function Ee(q){q!==nu?(z(i.CULL_FACE),q!==M&&(q===$l?i.cullFace(i.BACK):q===iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),M=q}function ge(q){q!==R&&(N&&i.lineWidth(q),R=q)}function Te(q,me,Se){q?(z(i.POLYGON_OFFSET_FILL),(D!==me||C!==Se)&&(D=me,C=Se,a.getReversed()&&(me=-me,Se=-Se),i.polygonOffset(me,Se))):K(i.POLYGON_OFFSET_FILL)}function He(q){q?z(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Oe(q){q===void 0&&(q=i.TEXTURE0+P-1),X!==q&&(i.activeTexture(q),X=q)}function W(q,me,Se){Se===void 0&&(X===null?Se=i.TEXTURE0+P-1:Se=X);let Le=Z[Se];Le===void 0&&(Le={type:void 0,texture:void 0},Z[Se]=Le),(Le.type!==q||Le.texture!==me)&&(X!==Se&&(i.activeTexture(Se),X=Se),i.bindTexture(q,me||J[q]),Le.type=q,Le.texture=me)}function Pe(){let q=Z[X];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(q){$e("WebGLState:",q)}}function je(){try{i.compressedTexImage3D(...arguments)}catch(q){$e("WebGLState:",q)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(q){$e("WebGLState:",q)}}function de(){try{i.texSubImage3D(...arguments)}catch(q){$e("WebGLState:",q)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(q){$e("WebGLState:",q)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(q){$e("WebGLState:",q)}}function U(){try{i.texStorage2D(...arguments)}catch(q){$e("WebGLState:",q)}}function E(){try{i.texStorage3D(...arguments)}catch(q){$e("WebGLState:",q)}}function te(){try{i.texImage2D(...arguments)}catch(q){$e("WebGLState:",q)}}function ve(){try{i.texImage3D(...arguments)}catch(q){$e("WebGLState:",q)}}function pe(q){return m[q]!==void 0?m[q]:i.getParameter(q)}function _e(q,me){m[q]!==me&&(i.pixelStorei(q,me),m[q]=me)}function ye(q){k.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),k.copy(q))}function oe(q){V.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),V.copy(q))}function he(q,me){let Se=l.get(me);Se===void 0&&(Se=new WeakMap,l.set(me,Se));let Le=Se.get(q);Le===void 0&&(Le=i.getUniformBlockIndex(me,q.name),i.uniformBlockBinding(me,Le,Le),Se.set(q,Le))}function Ae(q,me,Se){let Be=l.get(me).get(q);c[Be]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Be,Se),c[Be]=Se)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},X=null,Z={},u={},c={},g=new WeakMap,x=[],T=null,y=!1,h=null,_=null,S=null,A=null,L=null,b=null,p=null,w=new at(0,0,0),B=0,f=!1,v=null,M=null,R=null,D=null,C=null,k.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:K,bindFramebuffer:ie,getBoundFramebuffer:re,drawBuffers:Y,useProgram:se,setBlending:fe,setMaterial:be,setFlipSided:ue,setCullFace:Ee,setLineWidth:ge,setPolygonOffset:Te,setScissorTest:He,activeTexture:Oe,bindTexture:W,unbindTexture:Pe,compressedTexImage2D:Ve,compressedTexImage3D:je,texImage2D:te,texImage3D:ve,pixelStorei:_e,getParameter:pe,updateUBOMapping:he,uniformBlockBinding:Ae,texStorage2D:U,texStorage3D:E,texSubImage2D:Ce,texSubImage3D:de,compressedTexSubImage2D:xe,compressedTexSubImage3D:Re,scissor:ye,viewport:oe,reset:Ie}}function Mv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,d=new WeakMap,m=new Set,u,g=new WeakMap,x=new Set,T=new FinalizationRegistry(U=>x.delete(U)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(U,E){return y?new OffscreenCanvas(U,E):$s("canvas")}function _(U,E,te){let ve=1,pe=Re(U);if((pe.width>te||pe.height>te)&&(ve=te/Math.max(pe.width,pe.height)),ve<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let _e=Math.floor(ve*pe.width),ye=Math.floor(ve*pe.height);u===void 0&&(u=h(_e,ye));let oe=E?h(_e,ye):u;return oe.width=_e,oe.height=ye,oe.getContext("2d").drawImage(U,0,0,_e,ye),et("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+_e+"x"+ye+")."),oe}else return"data"in U&&et("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),U;return U}function S(U){return U.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function A(U){i.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,E,te,ve,pe,_e=!1){if(U!==null){if(i[U]!==void 0)return i[U];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ye;ve&&(ye=e.get("EXT_texture_norm16"),ye||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=E;if(E===i.RED&&(te===i.FLOAT&&(oe=i.R32F),te===i.HALF_FLOAT&&(oe=i.R16F),te===i.UNSIGNED_BYTE&&(oe=i.R8),te===i.UNSIGNED_SHORT&&ye&&(oe=ye.R16_EXT),te===i.SHORT&&ye&&(oe=ye.R16_SNORM_EXT)),E===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.R8UI),te===i.UNSIGNED_SHORT&&(oe=i.R16UI),te===i.UNSIGNED_INT&&(oe=i.R32UI),te===i.BYTE&&(oe=i.R8I),te===i.SHORT&&(oe=i.R16I),te===i.INT&&(oe=i.R32I)),E===i.RG&&(te===i.FLOAT&&(oe=i.RG32F),te===i.HALF_FLOAT&&(oe=i.RG16F),te===i.UNSIGNED_BYTE&&(oe=i.RG8),te===i.UNSIGNED_SHORT&&ye&&(oe=ye.RG16_EXT),te===i.SHORT&&ye&&(oe=ye.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RG8UI),te===i.UNSIGNED_SHORT&&(oe=i.RG16UI),te===i.UNSIGNED_INT&&(oe=i.RG32UI),te===i.BYTE&&(oe=i.RG8I),te===i.SHORT&&(oe=i.RG16I),te===i.INT&&(oe=i.RG32I)),E===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),te===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),te===i.UNSIGNED_INT&&(oe=i.RGB32UI),te===i.BYTE&&(oe=i.RGB8I),te===i.SHORT&&(oe=i.RGB16I),te===i.INT&&(oe=i.RGB32I)),E===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),te===i.UNSIGNED_INT&&(oe=i.RGBA32UI),te===i.BYTE&&(oe=i.RGBA8I),te===i.SHORT&&(oe=i.RGBA16I),te===i.INT&&(oe=i.RGBA32I)),E===i.RGB&&(te===i.UNSIGNED_SHORT&&ye&&(oe=ye.RGB16_EXT),te===i.SHORT&&ye&&(oe=ye.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),E===i.RGBA){let he=_e?Ks:ct.getTransfer(pe);te===i.FLOAT&&(oe=i.RGBA32F),te===i.HALF_FLOAT&&(oe=i.RGBA16F),te===i.UNSIGNED_BYTE&&(oe=he===vt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&ye&&(oe=ye.RGBA16_EXT),te===i.SHORT&&ye&&(oe=ye.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function p(U,E){let te;return U?E===null||E===Ln||E===zi?te=i.DEPTH24_STENCIL8:E===Mn?te=i.DEPTH32F_STENCIL8:E===Ls&&(te=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ln||E===zi?te=i.DEPTH_COMPONENT24:E===Mn?te=i.DEPTH_COMPONENT32F:E===Ls&&(te=i.DEPTH_COMPONENT16),te}function w(U,E){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==wt&&U.minFilter!==qt?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function B(U){let E=new WeakRef(U);n.get(U).__ref=E,x.add(E),T.register(U,E,E)}function f(U){let E=n.get(U).__ref;E!==void 0&&(x.delete(E),T.unregister(E))}function v(U){R(U.target)}function M(U){D(U.target)}function R(U){U.removeEventListener("dispose",v),f(U),P(U),U.isVideoTexture&&d.delete(U),U.isHTMLTexture&&m.delete(U)}function D(U){U.removeEventListener("dispose",M),f(U),G(U)}function C(){for(let U of x){let E=U.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):R(E))}x.clear(),m.clear()}function P(U){let E=n.get(U);if(E.__webglInit===void 0)return;let te=U.source,ve=g.get(te);if(ve){let pe=ve[E.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&N(U),Object.keys(ve).length===0&&g.delete(te)}n.remove(U)}function N(U){let E=n.get(U);i.deleteTexture(E.__webglTexture);let te=U.source,ve=g.get(te);delete ve[E.__cacheKey],a.memory.textures--}function G(U){let E=n.get(U);E.__depthDisposeCallback&&E.__depthDisposeCallback();let te=U.depthTexture;if(te&&te.renderTarget===U&&R(te),U.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(E.__webglFramebuffer[pe]))for(let _e=0;_e<E.__webglFramebuffer[pe].length;_e++)i.deleteFramebuffer(E.__webglFramebuffer[pe][_e]);else i.deleteFramebuffer(E.__webglFramebuffer[pe]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[pe])}else{if(Array.isArray(E.__webglFramebuffer))for(let pe=0;pe<E.__webglFramebuffer.length;pe++)i.deleteFramebuffer(E.__webglFramebuffer[pe]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let pe=0;pe<E.__webglColorRenderbuffer.length;pe++)E.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[pe]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ve=U.textures;for(let pe=0,_e=ve.length;pe<_e;pe++){let ye=n.get(ve[pe]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ve[pe])}n.remove(U)}let H=0;function X(){H=0}function Z(){return H}function O(U){H=U}function F(){let U=H;return U>=s.maxTextures&&et("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,U}function k(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.mipmapsAutoUpdate),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function V(U,E){let te=n.get(U);if(U.isVideoTexture&&de(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&te.__version!==U.version){let ve=U.image;if(ve===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(te,U,E);return}}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+E)}function j(U,E){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){fe(te,U,E);return}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+E)}function J(U,E){let te=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){fe(te,U,E);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+E)}function z(U,E){let te=n.get(U);if(U.version>0&&te.__version!==U.version){be(te,U,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+E)}let K={[ya]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},ie={[wt]:i.NEAREST,[ja]:i.NEAREST_MIPMAP_NEAREST,[pc]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[_u]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},re={[Au]:i.NEVER,[Sc]:i.ALWAYS,[Su]:i.LESS,[wc]:i.LEQUAL,[Tu]:i.EQUAL,[Ac]:i.GEQUAL,[Eu]:i.GREATER,[Cu]:i.NOTEQUAL};function Y(U,E){let te=E.magFilter,ve=E.minFilter;if(E.type===Mn&&E.format!==Hn&&E.format!==Wn&&e.has("OES_texture_float_linear")===!1&&((te!==wt||ve!==wt&&ve!==ja)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=wt,ve=ve!==wt&&ve!==qt&&E.mipmaps.length>0?ja:wt),i.texParameteri(U,i.TEXTURE_WRAP_S,K[E.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,K[E.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,K[E.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ie[te]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ie[ve]),E.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,re[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===wt||E.minFilter!==pc&&E.minFilter!==si||E.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function se(U,E){let te=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",v),B(E));let ve=E.source,pe=g.get(ve);pe===void 0&&(pe={},g.set(ve,pe));let _e=k(E);if(_e!==U.__cacheKey){pe[_e]===void 0&&(pe[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),pe[_e].usedTimes++;let ye=pe[U.__cacheKey];ye!==void 0&&(pe[U.__cacheKey].usedTimes--,ye.usedTimes===0&&N(E)),U.__cacheKey=_e,U.__webglTexture=pe[_e].texture}return te}function Q(U,E,te){return Math.floor(Math.floor(U/te)/E)}function ne(U,E,te,ve){let _e=U.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,te,ve,E.data);else{_e.sort((Ie,q)=>Ie.start-q.start);let ye=0;for(let Ie=1;Ie<_e.length;Ie++){let q=_e[ye],me=_e[Ie],Se=q.start+q.count,Le=Q(me.start,E.width,4),Be=Q(q.start,E.width,4);me.start<=Se+1&&Le===Be&&Q(me.start+me.count-1,E.width,4)===Le?q.count=Math.max(q.count,me.start+me.count-q.start):(++ye,_e[ye]=me)}_e.length=ye+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ie=0,q=_e.length;Ie<q;Ie++){let me=_e[Ie],Se=Math.floor(me.start/4),Le=Math.ceil(me.count/4),Be=Se%E.width,Ne=Math.floor(Se/E.width),Ze=Le,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,Be,Ne,Ze,Me,te,ve,E.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function fe(U,E,te){let ve=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ve=i.TEXTURE_3D);let pe=se(U,E),_e=E.source;t.bindTexture(ve,U.__webglTexture,i.TEXTURE0+te);let ye=n.get(_e);if(_e.version!==ye.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Me=ct.getPrimaries(ct.workingColorSpace),it=E.colorSpace===un?null:ct.getPrimaries(E.colorSpace),Qe=E.colorSpace===un||Me===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let he=_(E.image,!1,s.maxTextureSize);he=xe(E,he);let Ae=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),q=b(E.internalFormat,Ae,Ie,E.normalized,E.colorSpace,E.isVideoTexture);Y(ve,E);let me,Se=E.mipmaps,Le=E.isVideoTexture!==!0,Be=ye.__version===void 0||pe===!0,Ne=_e.dataReady,Ze=w(E,he);if(E.isDepthTexture)q=p(E.format===Wn,E.type),Be&&(Le?t.texStorage2D(i.TEXTURE_2D,1,q,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,q,he.width,he.height,0,Ae,Ie,null));else if(E.isDataTexture)if(Se.length>0){Le&&Be&&t.texStorage2D(i.TEXTURE_2D,Ze,q,Se[0].width,Se[0].height);for(let Me=0,it=Se.length;Me<it;Me++)me=Se[Me],Le?Ne&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,me.width,me.height,Ae,Ie,me.data):t.texImage2D(i.TEXTURE_2D,Me,q,me.width,me.height,0,Ae,Ie,me.data);E.generateMipmaps=!1}else Le?(Be&&t.texStorage2D(i.TEXTURE_2D,Ze,q,he.width,he.height),Ne&&ne(E,he,Ae,Ie)):t.texImage2D(i.TEXTURE_2D,0,q,he.width,he.height,0,Ae,Ie,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Le&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,q,Se[0].width,Se[0].height,he.depth);for(let Me=0,it=Se.length;Me<it;Me++)if(me=Se[Me],E.format!==In)if(Ae!==null)if(Le){if(Ne)if(E.layerUpdates.size>0){let Qe=Dc(me.width,me.height,E.format,E.type);for(let Ue of E.layerUpdates){let Xe=me.data.subarray(Ue*Qe/me.data.BYTES_PER_ELEMENT,(Ue+1)*Qe/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ue,me.width,me.height,1,Ae,Xe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,me.width,me.height,he.depth,Ae,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,q,me.width,me.height,he.depth,0,me.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,me.width,me.height,he.depth,Ae,Ie,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,q,me.width,me.height,he.depth,0,Ae,Ie,me.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Le&&Be&&t.texStorage2D(i.TEXTURE_2D,Ze,q,Se[0].width,Se[0].height);for(let Me=0,it=Se.length;Me<it;Me++)me=Se[Me],E.format!==In?Ae!==null?Le?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,me.width,me.height,Ae,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,q,me.width,me.height,0,me.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?Ne&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,me.width,me.height,Ae,Ie,me.data):t.texImage2D(i.TEXTURE_2D,Me,q,me.width,me.height,0,Ae,Ie,me.data)}else if(E.isDataArrayTexture)if(Le){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,q,he.width,he.height,he.depth),Ne)if(E.layerUpdates.size>0){let Me=Dc(he.width,he.height,E.format,E.type);for(let it of E.layerUpdates){let Qe=he.data.subarray(it*Me/he.data.BYTES_PER_ELEMENT,(it+1)*Me/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,he.width,he.height,1,Ae,Ie,Qe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,Ie,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,he.width,he.height,he.depth,0,Ae,Ie,he.data);else if(E.isData3DTexture)Le?(Be&&t.texStorage3D(i.TEXTURE_3D,Ze,q,he.width,he.height,he.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,Ie,he.data)):t.texImage3D(i.TEXTURE_3D,0,q,he.width,he.height,he.depth,0,Ae,Ie,he.data);else if(E.isFramebufferTexture){if(Be)if(Le)t.texStorage2D(i.TEXTURE_2D,Ze,q,he.width,he.height);else{let Me=he.width,it=he.height;for(let Qe=0;Qe<Ze;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,q,Me,it,0,Ae,Ie,null),Me>>=1,it>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==Me){Me.appendChild(he),m.add(E),Me.onpaint=Xe=>{let ut=Xe.changedElements;for(let Qt of m)ut.includes(Qt.image)&&(Qt.needsUpdate=!0)},Me.requestPaint();return}let it;try{it=Me.getElementImageDefaultSize(he)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;Me.requestPaint();return}let Qe=Math.ceil(it.width),Ue=Math.ceil(it.height);if(Qe===0||Ue===0)return;(Be||U.__width!==Qe||U.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Qe,U.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,he,{width:Qe,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Le&&Be){let Me=Re(Se[0]);t.texStorage2D(i.TEXTURE_2D,Ze,q,Me.width,Me.height)}for(let Me=0,it=Se.length;Me<it;Me++)me=Se[Me],Le?Ne&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ae,Ie,me):t.texImage2D(i.TEXTURE_2D,Me,q,Ae,Ie,me);E.generateMipmaps=!1}else if(Le){if(Be){let Me=Re(he);t.texStorage2D(i.TEXTURE_2D,Ze,q,Me.width,Me.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ie,he)}else t.texImage2D(i.TEXTURE_2D,0,q,Ae,Ie,he);S(E)&&E.mipmapsAutoUpdate===!0&&A(ve),ye.__version=_e.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function be(U,E,te){if(E.image.length!==6)return;let ve=se(U,E),pe=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+te);let _e=n.get(pe);if(pe.version!==_e.__version||ve===!0){t.activeTexture(i.TEXTURE0+te);let ye=ct.getPrimaries(ct.workingColorSpace),oe=E.colorSpace===un?null:ct.getPrimaries(E.colorSpace),he=E.colorSpace===un||ye===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ae=E.isCompressedTexture||E.image[0].isCompressedTexture,Ie=E.image[0]&&E.image[0].isDataTexture,q=[];for(let Ue=0;Ue<6;Ue++)!Ae&&!Ie?q[Ue]=_(E.image[Ue],!0,s.maxCubemapSize):q[Ue]=Ie?E.image[Ue].image:E.image[Ue],q[Ue]=xe(E,q[Ue]);let me=q[0],Se=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),Be=b(E.internalFormat,Se,Le,E.normalized,E.colorSpace),Ne=E.isVideoTexture!==!0,Ze=_e.__version===void 0||ve===!0,Me=pe.dataReady,it=w(E,me);Y(i.TEXTURE_CUBE_MAP,E);let Qe;if(E.isDepthTexture){if(Be=p(E.format===Wn,E.type),Ze)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,me.width,me.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Be,me.width,me.height,0,Se,Le,null)}else if(Ae){Ne&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Be,me.width,me.height);for(let Ue=0;Ue<6;Ue++){Qe=q[Ue].mipmaps;for(let Xe=0;Xe<Qe.length;Xe++){let ut=Qe[Xe];E.format!==In?Se!==null?Ne?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Xe,0,0,ut.width,ut.height,Se,ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Xe,Be,ut.width,ut.height,0,ut.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Xe,0,0,ut.width,ut.height,Se,Le,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Xe,Be,ut.width,ut.height,0,Se,Le,ut.data)}}}else{if(Qe=E.mipmaps,Ne&&Ze){Qe.length>0&&it++;let Ue=Re(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Be,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(Ie){Ne?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,q[Ue].width,q[Ue].height,Se,Le,q[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Be,q[Ue].width,q[Ue].height,0,Se,Le,q[Ue].data);for(let Xe=0;Xe<Qe.length;Xe++){let Qt=Qe[Xe].image[Ue].image;Ne?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Xe+1,0,0,Qt.width,Qt.height,Se,Le,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Xe+1,Be,Qt.width,Qt.height,0,Se,Le,Qt.data)}}else{Ne?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Se,Le,q[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Be,Se,Le,q[Ue]);for(let Xe=0;Xe<Qe.length;Xe++){let ut=Qe[Xe];Ne?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Xe+1,0,0,Se,Le,ut.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Xe+1,Be,Se,Le,ut.image[Ue])}}}S(E)&&E.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),_e.__version=pe.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function ue(U,E,te,ve,pe,_e){let ye=r.convert(te.format,te.colorSpace),oe=r.convert(te.type),he=b(te.internalFormat,ye,oe,te.normalized,te.colorSpace),Ae=n.get(E),Ie=n.get(te);if(Ie.__renderTarget=E,!Ae.__hasExternalTextures){let q=Math.max(1,E.width>>_e),me=Math.max(1,E.height>>_e);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,_e,he,q,me,E.depth,0,ye,oe,null):t.texImage2D(pe,_e,he,q,me,0,ye,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Ce(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,pe,Ie.__webglTexture,0,je(E)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,pe,Ie.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(U,E,te){if(i.bindRenderbuffer(i.RENDERBUFFER,U),E.depthBuffer){let ve=E.depthTexture,pe=ve&&ve.isDepthTexture?ve.type:null,_e=p(E.stencilBuffer,pe),ye=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(E),_e,E.width,E.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(E),_e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,U)}else{let ve=E.textures;for(let pe=0;pe<ve.length;pe++){let _e=ve[pe],ye=r.convert(_e.format,_e.colorSpace),oe=r.convert(_e.type),he=b(_e.internalFormat,ye,oe,_e.normalized,_e.colorSpace);Ce(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(E),he,E.width,E.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(E),he,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,he,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(U,E,te){let ve=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(E.depthTexture);pe.__renderTarget=E;let _e=ve?E.depthTexture.image[0]:E.depthTexture.image;(!pe.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),ve?z(E.depthTexture,0):V(E.depthTexture,0);let ye=pe.__webglTexture,oe=je(E),he=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,Ae=E.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hn)Ce(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,he,ye,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,he,ye,0);else if(E.depthTexture.format===Wn)Ce(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,he,ye,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,he,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(U){let E=n.get(U),te=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let ve=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ve){let pe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ve.removeEventListener("dispose",pe)};ve.addEventListener("dispose",pe),E.__depthDisposeCallback=pe}E.__boundDepthTexture=ve}if(U.depthTexture&&!E.__autoAllocateDepthBuffer)if(te)for(let ve=0;ve<6;ve++)ge(E.__webglFramebuffer[ve],U,ve);else U.texture.mipmaps.length>0?ge(E.__webglFramebuffer[0],U,0):ge(E.__webglFramebuffer,U,0);else if(te){E.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ve]),E.__webglDepthbuffer[ve]===void 0)E.__webglDepthbuffer[ve]=i.createRenderbuffer(),Ee(E.__webglDepthbuffer[ve],U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,_e)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ee(E.__webglDepthbuffer,U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(U,E,te){let ve=n.get(U);E!==void 0&&ue(ve.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&Te(U)}function Oe(U){let E=U.texture,te=n.get(U),ve=n.get(E);U.addEventListener("dispose",M),B(U);let pe=U.textures,_e=U.isWebGLCubeRenderTarget===!0,ye=pe.length>1;if(ye||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=E.version,a.memory.textures++),_e){te.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0){te.__webglFramebuffer[oe]=[];for(let he=0;he<E.mipmaps.length;he++)te.__webglFramebuffer[oe][he]=i.createFramebuffer()}else te.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(E.mipmaps.length>0){te.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)te.__webglFramebuffer[oe]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(ye)for(let oe=0,he=pe.length;oe<he;oe++){let Ae=n.get(pe[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Ce(U)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let oe=0;oe<pe.length;oe++){let he=pe[oe];te.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[oe]);let Ae=r.convert(he.format,he.colorSpace),Ie=r.convert(he.type),q=b(he.internalFormat,Ae,Ie,he.normalized,he.colorSpace,U.isXRRenderTarget===!0),me=je(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,q,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,te.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(te.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Y(i.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)ue(te.__webglFramebuffer[oe][he],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,he);else ue(te.__webglFramebuffer[oe],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);S(E)?A(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let oe=0,he=pe.length;oe<he;oe++){let Ae=pe[oe],Ie=n.get(Ae),q=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(q=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,Ie.__webglTexture),Y(q,Ae),ue(te.__webglFramebuffer,U,Ae,i.COLOR_ATTACHMENT0+oe,q,0),S(Ae)&&A(q)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(oe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,ve.__webglTexture),Y(oe,E),E.mipmaps.length>0)for(let he=0;he<E.mipmaps.length;he++)ue(te.__webglFramebuffer[he],U,E,i.COLOR_ATTACHMENT0,oe,he);else ue(te.__webglFramebuffer,U,E,i.COLOR_ATTACHMENT0,oe,0);S(E)?A(oe):E.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Te(U)}function W(U){let E=U.textures;for(let te=0,ve=E.length;te<ve;te++){let pe=E[te];if(S(pe)&&pe.mipmapsAutoUpdate===!0){let _e=L(U),ye=n.get(pe).__webglTexture;t.bindTexture(_e,ye),A(_e),t.unbindTexture()}}}let Pe=[];function Ve(U){if(U.samples>0){if(Ce(U)===!1){let E=U.textures,te=U.width,ve=U.height,pe=i.COLOR_BUFFER_BIT,_e=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(U),oe=E.length>1;if(oe)for(let Ae=0;Ae<E.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<E.length;Ae++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let Ie=n.get(E[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,te,ve,0,0,te,ve,pe,i.NEAREST),c===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+Ae),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Pe.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<E.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let Ie=n.get(E[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let E=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function je(U){return Math.min(s.maxSamples,U.samples)}function Ce(U){let E=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function de(U){let E=a.render.frame;d.get(U)!==E&&(d.set(U,E),U.update())}function xe(U,E){let te=U.colorSpace,ve=U.format,pe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||te!==js&&te!==un&&(ct.getTransfer(te)===vt?(ve!==In||pe!==hn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",te)),E}function Re(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=X,this.getTextureUnits=Z,this.setTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=J,this.setTextureCube=z,this.rebindTextures=He,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ce,this.dispose=C}function bv(i,e){function t(n,s=un){let r,a=ct.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mc)return i.BYTE;if(n===gc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===yc)return i.ALPHA;if(n===_c)return i.RGB;if(n===In)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===bi)return i.RG;if(n===to)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===xr||n===yr||n===_r||n===Mr)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===br||n===fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===br)return r.COMPRESSED_RG11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===po||n===mo||n===go||n===vo||n===xo||n===yo||n===_o||n===Mo||n===bo||n===wo||n===Ao||n===So||n===To||n===Eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===Ro||n===Lo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Io||n===wr||n===Do)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:wv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,m=null,u=null,g=null,x=null,T=typeof XRWebGLBinding<"u",y=new Qc,h={},_=t.getContextAttributes(),S=null,A=null,L=[],b=[],p=new tt,w=null,B=null,f=new Yt;f.viewport=new Ge;let v=new Yt;v.viewport=new Ge;let M=[f,v],R=new Va,D=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let V=L[k];return V===void 0&&(V=new ws,L[k]=V),V.getTargetRaySpace()},this.getControllerGrip=function(k){let V=L[k];return V===void 0&&(V=new ws,L[k]=V),V.getGripSpace()},this.getHand=function(k){let V=L[k];return V===void 0&&(V=new ws,L[k]=V),V.getHandSpace()};function P(k){let V=b.indexOf(k.inputSource);if(V===-1)return;let j=L[V];j!==void 0&&(j.update(k.inputSource,k.frame,l||a),j.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let k=0;k<L.length;k++){let V=b[k];V!==null&&(b[k]=null,L[k].disconnect(V))}D=null,C=null,y.reset();for(let k in h)delete h[k];if(e.setRenderTarget(S),g=null,u=null,m=null,s=null,A=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(p.width,p.height,!1),B!==null){let k=B.camera;k.fov=B.fov,k.zoom=B.zoom,k.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(p),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,J=null,z=null;_.depth&&(z=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=_.stencil?Wn:Hn,J=_.stencil?zi:Ln);let K={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(K),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new on(u.textureWidth,u.textureHeight,{format:In,type:hn,depthTexture:new ni(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new on(g.framebufferWidth,g.framebufferHeight,{format:In,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(k){for(let V=0;V<k.removed.length;V++){let j=k.removed[V],J=b.indexOf(j);J>=0&&(b[J]=null,L[J].disconnect(j))}for(let V=0;V<k.added.length;V++){let j=k.added[V],J=b.indexOf(j);if(J===-1){for(let K=0;K<L.length;K++)if(K>=b.length){b.push(j),J=K;break}else if(b[K]===null){b[K]=j,J=K;break}if(J===-1)break}let z=L[J];z&&z.connect(j)}}function H(k,V){V===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(V.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let V=k.near,j=k.far;y.texture!==null&&(y.depthNear>0&&(V=y.depthNear),y.depthFar>0&&(j=y.depthFar)),R.near=v.near=f.near=V,R.far=v.far=f.far=j,(D!==R.near||C!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,C=R.far),R.layers.mask=k.layers.mask|6,f.layers.mask=R.layers.mask&-5,v.layers.mask=R.layers.mask&-3;let J=k.parent,z=R.cameras;H(R,J);for(let K=0;K<z.length;K++)H(z[K],J);R.projectionMatrix.copy(f.projectionMatrix),R.projectionMatrixInverse.copy(f.projectionMatrixInverse),B===null&&k.isPerspectiveCamera&&(B={camera:k,fov:k.fov,zoom:k.zoom}),X(k,R,J)};function X(k,V,j){j===null?k.matrix.copy(V.matrixWorld):(k.matrix.copy(j.matrixWorld),k.matrix.invert(),k.matrix.multiply(V.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(V.projectionMatrix),k.projectionMatrixInverse.copy(V.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ba*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=k)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(R)},this.getCameraTexture=function(k){return h[k]};let Z=null;function O(k,V){if(d=V.getViewerPose(l||a),x=V,d!==null){let j=d.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let J=!1;j.length!==R.cameras.length&&(R.cameras.length=0,J=!0);for(let re=0;re<j.length;re++){let Y=j[re],se=null;if(g!==null)se=g.getViewport(Y);else{let ne=m.getViewSubImage(u,Y);se=ne.viewport,re===0&&(e.setRenderTargetTextures(A,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(A))}let Q=M[re];Q===void 0&&(Q=new Yt,Q.layers.enable(re),Q.viewport=new Ge,M[re]=Q),Q.matrix.fromArray(Y.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Y.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(se.x,se.y,se.width,se.height),re===0&&(R.matrix.copy(Q.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),J===!0&&R.cameras.push(Q)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=n.getBinding();let re=m.getDepthInformation(j[0]);re&&re.isValid&&re.texture&&y.init(re,s.renderState)}if(z&&z.includes("camera-access")&&T){e.state.unbindTexture(),m=n.getBinding();for(let re=0;re<j.length;re++){let Y=j[re].camera;if(Y){let se=h[Y];se||(se=new hr,h[Y]=se);let Q=m.getCameraImage(Y);se.sourceTexture=Q}}}}for(let j=0;j<L.length;j++){let J=b[j],z=L[j];J!==null&&z!==void 0&&z.update(J,V,l||a)}Z&&Z(k,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),x=null}let F=new af;F.setAnimationLoop(O),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}},Sv=new xt,gf=new nt;gf.set(-1,0,0,0,1,0,0,0,1);function Tv(i,e){function t(y,h){y.matrixAutoUpdate===!0&&y.updateMatrix(),h.value.copy(y.matrix)}function n(y,h){h.color.getRGB(y.fogColor.value,Lc(i)),h.isFog?(y.fogNear.value=h.near,y.fogFar.value=h.far):h.isFogExp2&&(y.fogDensity.value=h.density)}function s(y,h,_,S,A){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(y,h):h.isMeshLambertMaterial?(r(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(y,h),m(y,h)):h.isMeshPhongMaterial?(r(y,h),d(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(y,h),u(y,h),h.isMeshPhysicalMaterial&&g(y,h,A)):h.isMeshMatcapMaterial?(r(y,h),x(y,h)):h.isMeshDepthMaterial?r(y,h):h.isMeshDistanceMaterial?(r(y,h),T(y,h)):h.isMeshNormalMaterial?r(y,h):h.isLineBasicMaterial?(a(y,h),h.isLineDashedMaterial&&o(y,h)):h.isPointsMaterial?c(y,h,_,S):h.isSpriteMaterial?l(y,h):h.isShadowMaterial?(y.color.value.copy(h.color),y.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(y,h){y.opacity.value=h.opacity,h.color&&y.diffuse.value.copy(h.color),h.emissive&&y.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.bumpMap&&(y.bumpMap.value=h.bumpMap,t(h.bumpMap,y.bumpMapTransform),y.bumpScale.value=h.bumpScale,h.side===Tt&&(y.bumpScale.value*=-1)),h.normalMap&&(y.normalMap.value=h.normalMap,t(h.normalMap,y.normalMapTransform),y.normalScale.value.copy(h.normalScale),h.side===Tt&&y.normalScale.value.negate()),h.displacementMap&&(y.displacementMap.value=h.displacementMap,t(h.displacementMap,y.displacementMapTransform),y.displacementScale.value=h.displacementScale,y.displacementBias.value=h.displacementBias),h.emissiveMap&&(y.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,y.emissiveMapTransform)),h.specularMap&&(y.specularMap.value=h.specularMap,t(h.specularMap,y.specularMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest);let _=e.get(h),S=_.envMap,A=_.envMapRotation;S&&(y.envMap.value=S,y.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(A)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(gf),y.reflectivity.value=h.reflectivity,y.ior.value=h.ior,y.refractionRatio.value=h.refractionRatio),h.lightMap&&(y.lightMap.value=h.lightMap,y.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,y.lightMapTransform)),h.aoMap&&(y.aoMap.value=h.aoMap,y.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,y.aoMapTransform))}function a(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform))}function o(y,h){y.dashSize.value=h.dashSize,y.totalSize.value=h.dashSize+h.gapSize,y.scale.value=h.scale}function c(y,h,_,S){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.size.value=h.size*_,y.scale.value=S*.5,h.map&&(y.map.value=h.map,t(h.map,y.uvTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function l(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.rotation.value=h.rotation,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function d(y,h){y.specular.value.copy(h.specular),y.shininess.value=Math.max(h.shininess,1e-4)}function m(y,h){h.gradientMap&&(y.gradientMap.value=h.gradientMap)}function u(y,h){y.metalness.value=h.metalness,h.metalnessMap&&(y.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,y.metalnessMapTransform)),y.roughness.value=h.roughness,h.roughnessMap&&(y.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,y.roughnessMapTransform)),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)}function g(y,h,_){y.ior.value=h.ior,h.diffuseRoughness>0&&(y.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),h.sheen>0&&(y.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),y.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(y.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,y.sheenColorMapTransform)),h.sheenRoughnessMap&&(y.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,y.sheenRoughnessMapTransform))),h.clearcoat>0&&(y.clearcoat.value=h.clearcoat,y.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(y.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,y.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(y.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Tt&&y.clearcoatNormalScale.value.negate())),h.dispersion>0&&(y.dispersion.value=h.dispersion),h.retroreflectivity>0&&(y.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(y.iridescence.value=h.iridescence,y.iridescenceIOR.value=h.iridescenceIOR,y.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(y.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,y.iridescenceMapTransform)),h.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),h.transmission>0&&(y.transmission.value=h.transmission,y.transmissionSamplerMap.value=_.texture,y.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(y.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,y.transmissionMapTransform)),y.thickness.value=h.thickness,h.thicknessMap&&(y.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=h.attenuationDistance,y.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(y.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(y.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=h.specularIntensity,y.specularColor.value.copy(h.specularColor),h.specularColorMap&&(y.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,y.specularColorMapTransform)),h.specularIntensityMap&&(y.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,h){h.matcap&&(y.matcap.value=h.matcap)}function T(y,h){let _=e.get(h).light;y.referencePosition.value.setFromMatrixPosition(_.matrixWorld),y.nearDistance.value=_.shadow.camera.near,y.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ev(i,e,t,n){let s={},r={};function a(_,S){let A=S.program;n.uniformBlockBinding(_,A,s[_.id])}function o(_,S){let A=s[_.id];A===void 0&&(x(_),A=c(_),s[_.id]=A,_.addEventListener("dispose",y));let L=S.program;n.updateUBOMapping(_,L);let b=e.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let S=i.createBuffer(),A=_.__size,L=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,L),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],A=_.uniforms,L=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,p=A.length;b<p;b++){let w=A[b];if(Array.isArray(w))for(let B=0,f=w.length;B<f;B++)d(w[B],b,B,L);else d(w,b,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,S,A,L){if(u(_,S,A,L)===!0){let b=_.__offset,p=_.value;if(Array.isArray(p)){let w=0;for(let B=0;B<p.length;B++){let f=p[B],v=T(f,!0);m(f,_.__data,w),w+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function m(_,S,A){typeof _=="number"||typeof _=="boolean"?S[A]=_:_.isMatrix3?(S[A]=_.elements[0],S[A+1]=_.elements[1],S[A+2]=_.elements[2],S[A+3]=0,S[A+4]=_.elements[3],S[A+5]=_.elements[4],S[A+6]=_.elements[5],S[A+7]=0,S[A+8]=_.elements[6],S[A+9]=_.elements[7],S[A+10]=_.elements[8],S[A+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-A),A):_.toArray(S,A)}function u(_,S,A,L){let b=_.value,p=S+"_"+A;if(Array.isArray(b)){L[p]===void 0&&(L[p]=[]);let w=L[p],B=!1;for(let f=0;f<b.length;f++)g(b[f],w,f)===!0&&(B=!0);return B}return g(b,L,p)}function g(_,S,A){if(S[A]===void 0)return typeof _=="number"||typeof _=="boolean"?S[A]=_:ArrayBuffer.isView(_)?S[A]=_.slice():S[A]=_.clone(),!0;{let L=S[A];if(typeof _=="number"||typeof _=="boolean"){if(L!==_)return S[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(L.equals(_)===!1)return L.copy(_),!0}}return!1}function x(_){let S=_.uniforms,A=0,L=16;for(let p=0,w=S.length;p<w;p++){let B=Array.isArray(S[p])?S[p]:[S[p]];for(let f=0,v=B.length;f<v;f++){let M=B[f],R=Array.isArray(M.value)?M.value:[M.value],D=Array.isArray(S[p])||Array.isArray(M.value),C=A;for(let N=0,G=R.length;N<G;N++){let H=R[N],X=T(H,D),Z=A%L,O=Z%X.boundary,F=Z+O;A+=O,F!==0&&L-F<X.storage&&(A+=L-F),N===0&&(C=A),A+=X.storage}let P=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new P((A-C)/Float32Array.BYTES_PER_ELEMENT),M.__offset=C}}let b=A%L;return b>0&&(A+=L-b),_.__size=A,_.__cache={},this}function T(_,S){let A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=16,A.storage=48):_.isMatrix4?(A.boundary=16,A.storage=64):_.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(A.boundary=16,A.storage=_.byteLength):et("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function y(_){let S=_.target;S.removeEventListener("dispose",y),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:h}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function Rv(){return Xn===null&&(Xn=new Ss(Cv,16,16,bi,Pn),Xn.name="DFG_LUT",Xn.minFilter=qt,Xn.magFilter=qt,Xn.wrapS=kn,Xn.wrapT=kn,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var zo=class{constructor(e={}){let{canvas:t=Lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=hn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let T=g,y=new Set([no,to,eo]),h=new Set([hn,Ln,Ls,zi,Za,$a]),_=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,b=null,p=[],w=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let f=this,v=!1,M=null,R=null,D=null,C=null;this._outputColorSpace=Xt;let P=0,N=0,G=null,H=-1,X=null,Z=new Ge,O=new Ge,F=null,k=new at(0),V=0,j=t.width,J=t.height,z=1,K=null,ie=null,re=new Ge(0,0,j,J),Y=new Ge(0,0,j,J),se=!1,Q=new Ui,ne=new Ca,fe=!1,be=!1,ue=new xt,Ee=new ee,ge=new Ge,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Oe(){return G===null?z:1}let W=n;function Pe(I,$){return t.getContext(I,$)}let Ve,je,Ce,de,xe,Re,U,E,te,ve,pe,_e,ye,oe,he,Ae,Ie,q,me,Se,Le,Be,Ne;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),W===null){let $="webgl2";if(W=Pe($,I),W===null)throw Pe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(I){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),$e("WebGLRenderer: "+I.message),I}function Ze(){Ve=new zg(W),Ve.init(),Le=new bv(W,Ve),je=new Rg(W,Ve,e,Le),Ce=new _v(W,Ve),je.reversedDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),R=W.createFramebuffer(),D=W.createFramebuffer(),C=W.createFramebuffer(),de=new Vg(W),xe=new av,Re=new Mv(W,Ve,Ce,xe,je,Le,de),U=new kg(f),E=new Gd(W),Be=new Eg(W,E),te=new Hg(W,E,de,Be),ve=new Xg(W,te,E,Be,de),q=new Wg(W,je,Re),he=new Lg(xe),pe=new rv(f,U,Ve,je,Be,he),_e=new Tv(f,xe),ye=new lv,oe=new pv(Ve),Ie=new Tg(f,U,Ce,ve,x,c),Ae=new yv(f,ve,je),Ne=new Ev(W,de,je,Ce),me=new Cg(W,Ve,de),Se=new Gg(W,Ve,de),de.programs=pe.programs,f.capabilities=je,f.extensions=Ve,f.properties=xe,f.renderLists=ye,f.shadowMap=Ae,f.state=Ce,f.info=de}T!==hn&&(B=new qg(T,t.width,t.height,o,s,r));let Me=new Jc(f,W);this.xr=Me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let I=Ve.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ve.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I===void 0||I===z||(z=I,this.setSize(j,J,!1))},this.getSize=function(I){return I.set(j,J)},this.setSize=function(I,$,ce=!0){if(Me.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}j=I,J=$,t.width=Math.floor(I*z),t.height=Math.floor($*z),ce===!0&&(t.style.width=I+"px",t.style.height=$+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(j*z,J*z).floor()},this.setDrawingBufferSize=function(I,$,ce){j=I,J=$,z=ce,t.width=Math.floor(I*ce),t.height=Math.floor($*ce),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,I,$)},this.setEffects=function(I){if(T===hn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let $=0;$<I.length;$++)if(I[$].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Z)},this.getViewport=function(I){return I.copy(re)},this.setViewport=function(I,$,ce,ae){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,$,ce,ae),Ce.viewport(Z.copy(re).multiplyScalar(Oe()).round())},this.getScissor=function(I){return I.copy(Y)},this.setScissor=function(I,$,ce,ae){I.isVector4?Y.set(I.x,I.y,I.z,I.w):Y.set(I,$,ce,ae),Ce.scissor(O.copy(Y).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(I){Ce.setScissorTest(se=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){ie=I},this.getClearColor=function(I){return I.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,ce=!0){let ae=0;if(I){let le=!1;if(G!==null){let De=G.texture.format;le=y.has(De)}if(le){let De=G.texture.type,We=h.has(De),Fe=Ie.getClearColor(),ke=Ie.getClearAlpha(),Je=Fe.r,Ke=Fe.g,st=Fe.b;We?(_[0]=Je,_[1]=Ke,_[2]=st,_[3]=ke,W.clearBufferuiv(W.COLOR,0,_)):(S[0]=Je,S[1]=Ke,S[2]=st,S[3]=ke,W.clearBufferiv(W.COLOR,0,S))}else ae|=W.COLOR_BUFFER_BIT}$&&(ae|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ae|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&W.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),M=I},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),B!==null&&B.dispose(),Ie.dispose(),ye.dispose(),oe.dispose(),Re.dispose(),xe.dispose(),U.dispose(),ve.dispose(),te.dispose(),Be.dispose(),Ne.dispose(),pe.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",$i),Me.removeEventListener("sessionend",es),It.stop()};function it(I){I.preventDefault(),Cc("WebGLRenderer: Context Lost."),v=!0}function Qe(){Cc("WebGLRenderer: Context Restored."),v=!1;let I=de.autoReset,$=Ae.enabled,ce=Ae.autoUpdate,ae=Ae.needsUpdate,le=Ae.type;Ze(),de.autoReset=I,Ae.enabled=$,Ae.autoUpdate=ce,Ae.needsUpdate=ae,Ae.type=le}function Ue(I){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Xe(I){let $=I.target;$.removeEventListener("dispose",Xe),ut($)}function ut(I){Qt(I),xe.remove(I)}function Qt(I){let $=xe.get(I).programs;$!==void 0&&($.forEach(function(ce){pe.releaseProgram(ce)}),(I.isShaderMaterial||I.isNodeMaterial)&&pe.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,ce,ae,le,De){$===null&&($=Te);let We=le.isMesh&&le.matrixWorld.determinantAffine()<0,Fe=Ws(I,$,ce,ae,le);Ce.setMaterial(ae,We);let ke=ce.index,Je=1;if(ae.wireframe===!0){if(ke=te.getWireframeAttribute(ce),ke===void 0)return;Je=2}let Ke=ce.drawRange,st=ce.attributes.position,Ye=Ke.start*Je,rt=(Ke.start+Ke.count)*Je;De!==null&&(Ye=Math.max(Ye,De.start*Je),rt=Math.min(rt,(De.start+De.count)*Je)),ke!==null?(Ye=Math.max(Ye,0),rt=Math.min(rt,ke.count)):st!=null&&(Ye=Math.max(Ye,0),rt=Math.min(rt,st.count));let bt=rt-Ye;if(bt<0||bt===1/0)return;Be.setup(le,ae,Fe,ce,ke);let gt,yt=me;if(ke!==null&&(gt=E.get(ke),yt=Se,yt.setIndex(gt)),le.isMesh)ae.wireframe===!0?(Ce.setLineWidth(ae.wireframeLinewidth*Oe()),yt.setMode(W.LINES)):yt.setMode(W.TRIANGLES);else if(le.isLine){let kt=ae.linewidth;kt===void 0&&(kt=1),Ce.setLineWidth(kt*Oe()),le.isLineSegments?yt.setMode(W.LINES):le.isLineLoop?yt.setMode(W.LINE_LOOP):yt.setMode(W.LINE_STRIP)}else le.isPoints?yt.setMode(W.POINTS):le.isSprite&&yt.setMode(W.TRIANGLES);if(le.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))yt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let kt=le._multiDrawStarts,qe=le._multiDrawCounts,Wt=le._multiDrawCount,pt=ke?E.get(ke).bytesPerElement:1,Ri=xe.get(ae).currentProgram.getUniforms();for(let zt=0;zt<Wt;zt++)Ri.setValue(W,"_gl_DrawID",zt),yt.render(kt[zt]/pt,qe[zt])}else if(le.isInstancedMesh)yt.renderInstances(Ye,bt,le.count);else if(ce.isInstancedBufferGeometry){let kt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,qe=Math.min(ce.instanceCount,kt);yt.renderInstances(Ye,bt,qe)}else yt.render(Ye,bt)};function dt(I,$,ce,ae){M!==null&&I.isNodeMaterial&&M.setObject(ae,I),fe===!0&&he.setState(I,ce,!1),I.transparent===!0&&I.side===Et&&I.forceSinglePass===!1?(I.side=Tt,I.needsUpdate=!0,Ci(I,$,ae),I.side=_i,I.needsUpdate=!0,Ci(I,$,ae),I.side=Et):Ci(I,$,ae)}this.compile=function(I,$,ce=null){ce===null&&(ce=I),M!==null&&M.renderStart(I,$,ce),b=oe.get(ce),b.init($),w.push(b),ce.traverseVisible(function(le){le.isLight&&le.layers.test($.layers)&&(b.pushLight(le),le.castShadow&&b.pushShadow(le))}),I!==ce&&I.traverseVisible(function(le){le.isLight&&le.layers.test($.layers)&&(b.pushLight(le),le.castShadow&&b.pushShadow(le))}),b.setupLights(),M!==null&&M.updateLights(b.state.lightsArray),be=this.localClippingEnabled,fe=he.init(this.clippingPlanes,be),fe===!0&&he.setGlobalState(this.clippingPlanes,$),M!==null&&Ae.render(b.state.shadowsArray,ce,$);let ae=new Set;return I.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let De=le.material;if(De)if(Array.isArray(De))for(let We=0;We<De.length;We++){let Fe=De[We];dt(Fe,ce,$,le),ae.add(Fe)}else dt(De,ce,$,le),ae.add(De)}),b=w.pop(),M!==null&&M.renderEnd(),ae},this.compileAsync=function(I,$,ce=null){let ae=this.compile(I,$,ce);return new Promise(le=>{function De(){if(ae.forEach(function(We){let ke=xe.get(We).currentProgram;(ke===void 0||ke.isReady())&&ae.delete(We)}),ae.size===0){le(I);return}setTimeout(De,10)}Ve.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ti=null;function Zi(I){Ti&&Ti(I)}function $i(){It.stop()}function es(){It.start()}let It=new af;It.setAnimationLoop(Zi),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(I){Ti=I,Me.setAnimationLoop(I),I===null?It.stop():It.start()},Me.addEventListener("sessionstart",$i),Me.addEventListener("sessionend",es),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;M!==null&&M.renderStart(I,$);let ce=Me.enabled===!0&&Me.isPresenting===!0,ae=B!==null&&(G===null||ce)&&B.begin(f,G);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera($),$=Me.getCamera()),I.isScene===!0&&I.onBeforeRender(f,I,$,G),b=oe.get(I,w.length),b.init($),b.state.textureUnits=Re.getTextureUnits(),w.push(b),ue.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ne.setFromArrayCamera($):Q.setFromProjectionMatrix(ue,yn,$.reversedDepth),be=this.localClippingEnabled,fe=he.init(this.clippingPlanes,be),L=ye.get(I,p.length),L.init(),p.push(L),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let We=f.xr.getDepthSensingMesh();We!==null&&nn(We,$,-1/0,f.sortObjects)}nn(I,$,0,f.sortObjects),L.finish(),M!==null&&M.updateLights(b.state.lightsArray),f.sortObjects===!0&&L.sort(K,ie),He=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,He&&Ie.addToRenderList(L,I),this.info.autoReset===!0&&this.info.reset(),fe===!0&&he.beginShadows();let le=b.state.shadowsArray;if(Ae.render(le,I,$),fe===!0&&he.endShadows(),(ae&&B.hasRenderPass())===!1){let We=L.opaque,Fe=L.transmissive;if(b.setupLights(),$.isArrayCamera){let ke=$.cameras;if(Fe.length>0)for(let Je=0,Ke=ke.length;Je<Ke;Je++){let st=ke[Je];ts(We,Fe,I,st)}He&&Ie.render(I);for(let Je=0,Ke=ke.length;Je<Ke;Je++){let st=ke[Je];sn(L,I,st,st.viewport)}}else Fe.length>0&&ts(We,Fe,I,$),He&&Ie.render(I),sn(L,I,$)}G!==null&&N===0&&(Re.updateMultisampleRenderTarget(G),Re.updateRenderTargetMipmap(G)),ae&&B.end(f),I.isScene===!0&&I.onAfterRender(f,I,$),Be.resetDefaultState(),H=-1,X=null,w.pop(),w.length>0?(b=w[w.length-1],Re.setTextureUnits(b.state.textureUnits),fe===!0&&he.setGlobalState(f.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?L=p[p.length-1]:L=null,M!==null&&M.renderEnd()};function nn(I,$,ce,ae){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let We=$.isArrayCamera?ne:Q;if(!I.frustumCulled||I.intersectsFrustum(We)){ae&&ge.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ue);let Fe=ve.update(I),ke=I.material;ke.visible&&L.push(I,Fe,ke,ce,ge.z,null,$)}}else if(I.isMesh||I.isLine||I.isPoints){let We=$.isArrayCamera?ne:Q;if(!I.frustumCulled||I.intersectsFrustum(We)){let Fe=ve.update(I),ke=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ge.copy(I.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),ge.copy(Fe.boundingSphere.center)),ge.applyMatrix4(I.matrixWorld).applyMatrix4(ue)),Array.isArray(ke)){let Je=Fe.groups;for(let Ke=0,st=Je.length;Ke<st;Ke++){let Ye=Je[Ke],rt=ke[Ye.materialIndex];rt&&rt.visible&&L.push(I,Fe,rt,ce,ge.z,Ye,$)}}else ke.visible&&L.push(I,Fe,ke,ce,ge.z,null,$)}}}let De=I.children;for(let We=0,Fe=De.length;We<Fe;We++)nn(De[We],$,ce,ae)}function sn(I,$,ce,ae){let{opaque:le,transmissive:De,transparent:We}=I;b.setupLightsView(ce),fe===!0&&he.setGlobalState(f.clippingPlanes,ce),ae&&Ce.viewport(Z.copy(ae)),le.length>0&&ci(le,$,ce),De.length>0&&ci(De,$,ce),We.length>0&&ci(We,$,ce),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function ts(I,$,ce,ae){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ae.id]===void 0){let Ye=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ae.id]=new on(1,1,{generateMipmaps:!0,type:Ye?Pn:hn,minFilter:si,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let De=b.state.transmissionRenderTarget[ae.id],We=ae.viewport||Z;De.setSize(We.z*f.transmissionResolutionScale,We.w*f.transmissionResolutionScale);let Fe=f.getRenderTarget(),ke=f.getActiveCubeFace(),Je=f.getActiveMipmapLevel();f.setRenderTarget(De),f.getClearColor(k),V=f.getClearAlpha(),V<1&&f.setClearColor(16777215,.5),f.clear(),He&&Ie.render(ce);let Ke=f.toneMapping;f.toneMapping=Vn;let st=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),b.setupLightsView(ae),fe===!0&&he.setGlobalState(f.clippingPlanes,ae),ci(I,ce,ae),Re.updateMultisampleRenderTarget(De),Re.updateRenderTargetMipmap(De),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let rt=0,bt=$.length;rt<bt;rt++){let gt=$[rt],{object:yt,geometry:kt,material:qe,group:Wt}=gt;if(qe.side===Et&&yt.layers.test(ae.layers)){let pt=qe.side;qe.side=Tt,qe.needsUpdate=!0,mn(yt,ce,ae,kt,qe,Wt),qe.side=pt,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Re.updateMultisampleRenderTarget(De),Re.updateRenderTargetMipmap(De))}f.setRenderTarget(Fe,ke,Je),f.setClearColor(k,V),st!==void 0&&(ae.viewport=st),f.toneMapping=Ke}function ci(I,$,ce){let ae=$.isScene===!0?$.overrideMaterial:null;for(let le=0,De=I.length;le<De;le++){let We=I[le],{object:Fe,geometry:ke,group:Je}=We,Ke=We.material;Ke.allowOverride===!0&&ae!==null&&(Ke=ae),Fe.layers.test(ce.layers)&&mn(Fe,$,ce,ke,Ke,Je)}}function mn(I,$,ce,ae,le,De){M!==null&&le.isNodeMaterial&&M.setObject(I,le),I.onBeforeRender(f,$,ce,ae,le,De),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),le.onBeforeRender(f,$,ce,ae,I,De),le.transparent===!0&&le.side===Et&&le.forceSinglePass===!1?(le.side=Tt,le.needsUpdate=!0,f.renderBufferDirect(ce,$,ae,le,I,De),le.side=_i,le.needsUpdate=!0,f.renderBufferDirect(ce,$,ae,le,I,De),le.side=Et):f.renderBufferDirect(ce,$,ae,le,I,De),I.onAfterRender(f,$,ce,ae,le,De)}function Ei(I){let $=0;for(let ce of I)ce.texture!==null&&$++;return $}function Ci(I,$,ce){$.isScene!==!0&&($=Te);let ae=xe.get(I),le=b.state.lights,De=b.state.shadowsArray,We=le.state.version,Fe=pe.getParameters(I,le.state,De,$,ce,b.state.lightProbeGridArray),ke=pe.getProgramCacheKey(Fe),Je=ae.programs;ae.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?$.environment:null,ae.fog=$.fog;let Ke=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ae.envMap=U.get(I.envMap||ae.environment,Ke),ae.envMapRotation=ae.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,Je===void 0&&(I.addEventListener("dispose",Xe),Je=new Map,ae.programs=Je,ae.programVariants=new Map);let st=Je.get(ke);if(st!==void 0){if(ae.currentProgram===st&&ae.lightsStateVersion===We)return ns(I,Fe),st}else Fe.uniforms=pe.getUniforms(I),M!==null&&I.isNodeMaterial&&M.build(I,ce,Fe),I.onBeforeCompile(Fe,f),st=pe.acquireProgram(Fe,ke),Je.set(ke,st),ae.uniforms=Fe.uniforms;let Ye=ae.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=he.uniform),ns(I,Fe),ae.needsLights=kr(I),ae.lightsStateVersion=We,ae.needsLights&&(Ye.ambientLightColor.value=le.state.ambient,Ye.sunLights.value=le.state.sun,Ye.sunLightShadows.value=le.state.sunShadow,Ye.directionalLights.value=le.state.directional,Ye.directionalLightShadows.value=le.state.directionalShadow,Ye.spotLights.value=le.state.spot,Ye.spotLightShadows.value=le.state.spotShadow,Ye.rectAreaLights.value=le.state.rectArea,Ye.ltc_1.value=le.state.rectAreaLTC1,Ye.ltc_2.value=le.state.rectAreaLTC2,Ye.pointLights.value=le.state.point,Ye.pointLightShadows.value=le.state.pointShadow,Ye.hemisphereLights.value=le.state.hemi,Ye.sunShadowMatrix.value=le.state.sunShadowMatrix,Ye.sunShadowCascade.value=le.state.sunShadowCascade,Ye.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Ye.spotLightMatrix.value=le.state.spotLightMatrix,Ye.spotLightMap.value=le.state.spotLightMap,Ye.pointShadowMatrix.value=le.state.pointShadowMatrix),ae.numLightProbeGrids=Ei(b.state.lightProbeGridArray),ae.currentProgram=st,ae.uniformsList=null,st}function Vs(I,$,ce,ae,le){let De=xe.get(I),We=De.currentProgram.id+","+ae+","+le,Fe=De.programVariants.get(We);return Fe===void 0?(Fe=Ci(I,$,ce),De.programVariants.set(We,Fe)):(De.currentProgram=Fe,De.uniformsList=null,De.outputColorSpace=ae,De.toneMapping=le),Fe}function Jn(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=Ps.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function ns(I,$){let ce=xe.get(I);ce.outputColorSpace=$.outputColorSpace,ce.batching=$.batching,ce.batchingColor=$.batchingColor,ce.instancing=$.instancing,ce.instancingColor=$.instancingColor,ce.instancingMorph=$.instancingMorph,ce.skinning=$.skinning,ce.morphTargets=$.morphTargets,ce.morphNormals=$.morphNormals,ce.morphColors=$.morphColors,ce.morphTargetsCount=$.morphTargetsCount,ce.numClippingPlanes=$.numClippingPlanes,ce.numIntersection=$.numClipIntersection,ce.vertexAlphas=$.vertexAlphas,ce.vertexTangents=$.vertexTangents,ce.toneMapping=$.toneMapping}function Ws(I,$,ce,ae,le){$.isScene!==!0&&($=Te),Re.resetTextureUnits();let De=$.fog,We=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?$.environment:null,Fe=G===null?f.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ct.workingColorSpace,ke=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Je=U.get(ae.envMap||We,ke),Ke=ae.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,st=!!ce.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ye=!!ce.morphAttributes.position,rt=!!ce.morphAttributes.normal,bt=!!ce.morphAttributes.color,gt=Vn;ae.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(gt=f.toneMapping);let yt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,kt=yt!==void 0?yt.length:0,qe=xe.get(ae),Wt=b.state.lights;if(fe===!0&&(be===!0||I!==X)){let _t=I===X&&ae.id===H;he.setState(ae,I,_t)}let pt=!1,Ri=!1;ae.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Wt.state.version||le.isBatchedMesh&&qe.batching===!1||!le.isBatchedMesh&&qe.batching===!0||le.isBatchedMesh&&qe.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&qe.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&qe.instancing===!1||!le.isInstancedMesh&&qe.instancing===!0||le.isSkinnedMesh&&qe.skinning===!1||!le.isSkinnedMesh&&qe.skinning===!0||le.isInstancedMesh&&qe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&qe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&qe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&qe.instancingMorph===!1&&le.morphTexture!==null||qe.envMap!==Je||ae.fog===!0&&qe.fog!==De||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==he.numPlanes||qe.numIntersection!==he.numIntersection)||qe.vertexAlphas!==Ke||qe.vertexTangents!==st||qe.morphTargets!==Ye||qe.morphNormals!==rt||qe.morphColors!==bt||qe.morphTargetsCount!==kt||qe.numLightProbeGrids!==Ei(b.state.lightProbeGridArray)?pt=!0:(qe.outputColorSpace!==Fe||qe.toneMapping!==gt)&&(Ri=!0):(pt=!0,qe.__version=ae.version);let zt=qe.currentProgram;(pt===!0||Ri===!0)&&(zt=Ri===!0?Vs(ae,$,le,Fe,gt):Ci(ae,$,le),M&&ae.isNodeMaterial&&M.onUpdateProgram(ae,zt,qe));let zr=!1,hi=!1,Li=!1,ft=zt.getUniforms(),Nt=qe.uniforms;if(Ce.useProgram(zt.program)&&(zr=!0,hi=!0,Li=!0),ae.id!==H&&(H=ae.id,hi=!0),zr||X!==I){Ce.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ft.setValue(W,"projectionMatrix",I.projectionMatrix),ft.setValue(W,"viewMatrix",I.matrixWorldInverse);let Dt=ft.map.cameraPosition;Dt!==void 0&&Dt.setValue(W,Ee.setFromMatrixPosition(I.matrixWorld)),je.logarithmicDepthBuffer&&ft.setValue(W,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&ft.setValue(W,"isOrthographic",I.isOrthographicCamera===!0),X!==I&&(X=I,hi=!0,Li=!0)}if(qe.needsLights&&(Wt.state.sunShadowMap.length>0&&ft.setValue(W,"sunShadowMap",Wt.state.sunShadowMap,Re),Wt.state.directionalShadowMap.length>0&&ft.setValue(W,"directionalShadowMap",Wt.state.directionalShadowMap,Re),Wt.state.spotShadowMap.length>0&&ft.setValue(W,"spotShadowMap",Wt.state.spotShadowMap,Re),Wt.state.pointShadowMap.length>0&&ft.setValue(W,"pointShadowMap",Wt.state.pointShadowMap,Re)),le.isSkinnedMesh){ft.setOptional(W,le,"bindMatrix"),ft.setOptional(W,le,"bindMatrixInverse");let _t=le.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),ft.setValue(W,"boneTexture",_t.boneTexture,Re))}le.isBatchedMesh&&(ft.setOptional(W,le,"batchingTexture"),ft.setValue(W,"batchingTexture",le._matricesTexture,Re),ft.setOptional(W,le,"batchingIdTexture"),ft.setValue(W,"batchingIdTexture",le._indirectTexture,Re),ft.setOptional(W,le,"batchingColorTexture"),le._colorsTexture!==null&&ft.setValue(W,"batchingColorTexture",le._colorsTexture,Re));let An=ce.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&q.update(le,ce,zt),(hi||qe.receiveShadow!==le.receiveShadow)&&(qe.receiveShadow=le.receiveShadow,ft.setValue(W,"receiveShadow",le.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&$.environment!==null&&(Nt.envMapIntensity.value=$.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Rv()),hi){if(ft.setValue(W,"toneMappingExposure",f.toneMappingExposure),qe.needsLights&&is(Nt,Li),De&&ae.fog===!0&&_e.refreshFogUniforms(Nt,De),_e.refreshMaterialUniforms(Nt,ae,z,J,b.state.transmissionRenderTarget[I.id]),qe.needsLights&&qe.numLightProbeGrids>0){let _t=A,Dt=0;for(let Nn of b.state.lightProbeGridArray)Nn.texture!==null&&(_t.textures[Dt]=Nn.texture,_t.min[Dt]=Nn.boundingBox.min,_t.max[Dt]=Nn.boundingBox.max,_t.resolution[Dt]=Nn.resolution,_t.intensity[Dt]=Nn.intensity,Dt++);for(let Nn in _t)_t[Nn].length=Dt;Nt.probesSH.value=_t.textures,Nt.probesMin.value=_t.min,Nt.probesMax.value=_t.max,Nt.probesResolution.value=_t.resolution,Nt.probesIntensity.value=_t.intensity}Ps.upload(W,Jn(qe),Nt,Re)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ps.upload(W,Jn(qe),Nt,Re),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&ft.setValue(W,"center",le.center),ft.setValue(W,"modelViewMatrix",le.modelViewMatrix),ft.setValue(W,"normalMatrix",le.normalMatrix),ft.setValue(W,"modelMatrix",le.matrixWorld),ae.uniformsGroups!==void 0){let _t=ae.uniformsGroups;for(let Dt=0,Nn=_t.length;Dt<Nn;Dt++){let Rh=_t[Dt];Ne.update(Rh,zt),Ne.bind(Rh,zt)}}return zt}function is(I,$){I.ambientLightColor.needsUpdate=$,I.sunLights.needsUpdate=$,I.sunLightShadows.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function kr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(I,$,ce){let ae=xe.get(I);ae.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),xe.get(I.texture).__webglTexture=$,xe.get(I.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ce,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let ce=xe.get(I);ce.__webglFramebuffer=$,ce.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,ce=0){G=I,P=$,N=ce;let ae=null,le=!1,De=!1;if(I){let Fe=xe.get(I);if(Fe.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(W.FRAMEBUFFER,Fe.__webglFramebuffer),Z.copy(I.viewport),O.copy(I.scissor),F=I.scissorTest,Ce.viewport(Z),Ce.scissor(O),Ce.setScissorTest(F),H=-1;return}else if(Fe.__webglFramebuffer===void 0)Re.setupRenderTarget(I);else if(Fe.__hasExternalTextures)Re.rebindTextures(I,xe.get(I.texture).__webglTexture,xe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if(Fe.__boundDepthTexture!==Ke){if(Ke!==null&&xe.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(I)}}let ke=I.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(De=!0);let Je=xe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?ae=Je[$][ce]:ae=Je[$],le=!0):I.samples>0&&Re.useMultisampledRTT(I)===!1?ae=xe.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?ae=Je[ce]:ae=Je,Z.copy(I.viewport),O.copy(I.scissor),F=I.scissorTest}else Z.copy(re).multiplyScalar(z).round(),O.copy(Y).multiplyScalar(z).round(),F=se;if(ce!==0&&(ae=R),Ce.bindFramebuffer(W.FRAMEBUFFER,ae)&&Ce.drawBuffers(I,ae),Ce.viewport(Z),Ce.scissor(O),Ce.setScissorTest(F),le){let Fe=xe.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+$,Fe.__webglTexture,ce)}else if(De){let Fe=$;for(let ke=0;ke<I.textures.length;ke++){let Je=xe.get(I.textures[ke]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ke,Je.__webglTexture,ce,Fe)}}else if(I!==null&&ce!==0){let Fe=xe.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Fe.__webglTexture,ce)}H=-1};function Rt(I){let $=xe.get(I);return($.__readFormat!==I.format||$.__readType!==I.type)&&($.__readFormat=I.format,$.__readType=I.type,$.__formatReadable=je.textureFormatReadable(I.format),$.__typeReadable=je.textureTypeReadable(I.type)),$}this.readRenderTargetPixels=function(I,$,ce,ae,le,De,We,Fe=0){if(!(I&&I.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke){let Je=Ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,ke);try{let Ke=I.textures[Fe],st=Ke.format,Ye=Ke.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe);let rt=Rt(Ke);if(rt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-ae&&ce>=0&&ce<=I.height-le&&W.readPixels($,ce,ae,le,Le.convert(st),Le.convert(Ye),De)}finally{Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(I,$,ce,ae,le,De,We,Fe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke)if($>=0&&$<=I.width-ae&&ce>=0&&ce<=I.height-le){let Je=Ce.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,ke);let Ke=I.textures[Fe],st=Ke.format,Ye=Ke.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Fe);let rt=Rt(Ke);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,bt),W.bufferData(W.PIXEL_PACK_BUFFER,De.byteLength,W.STREAM_READ),W.readPixels($,ce,ae,le,Le.convert(st),Le.convert(Ye),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(W.READ_FRAMEBUFFER,Je);let gt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Iu(W,gt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,bt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,De),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(bt),W.deleteSync(gt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,ce=0){let ae=Math.pow(2,-ce),le=Math.floor(I.image.width*ae),De=Math.floor(I.image.height*ae),We=$!==null?$.x:0,Fe=$!==null?$.y:0;Re.setTexture2D(I,0),Ce.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ce,0,0,We,Fe,le,De),Ce.unbindTexture()},this.copyTextureToTexture=function(I,$,ce=null,ae=null,le=0,De=0){let We,Fe,ke,Je,Ke,st,Ye,rt,bt,gt=I.isCompressedTexture?I.mipmaps[De]:I.image;if(ce!==null)We=ce.max.x-ce.min.x,Fe=ce.max.y-ce.min.y,ke=ce.isBox3?ce.max.z-ce.min.z:1,Je=ce.min.x,Ke=ce.min.y,st=ce.isBox3?ce.min.z:0;else{let ft=Math.pow(2,-le);We=Math.floor(I.width*ft),Fe=Math.floor(I.height*ft),I.isDataArrayTexture?ke=gt.depth:I.isData3DTexture?ke=Math.floor(gt.depth*ft):ke=1,Je=0,Ke=0,st=0}ae!==null?(Ye=ae.x,rt=ae.y,bt=ae.z):(Ye=0,rt=0,bt=0);let yt=Le.convert($.format),kt=Le.convert($.type),qe;$.isData3DTexture?(Re.setTexture3D($,0),qe=W.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Re.setTexture2DArray($,0),qe=W.TEXTURE_2D_ARRAY):(Re.setTexture2D($,0),qe=W.TEXTURE_2D),Ce.activeTexture(W.TEXTURE0),Ce.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),Ce.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ce.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment);let Wt=Ce.getParameter(W.UNPACK_ROW_LENGTH),pt=Ce.getParameter(W.UNPACK_IMAGE_HEIGHT),Ri=Ce.getParameter(W.UNPACK_SKIP_PIXELS),zt=Ce.getParameter(W.UNPACK_SKIP_ROWS),zr=Ce.getParameter(W.UNPACK_SKIP_IMAGES);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,gt.width),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,gt.height),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,Je),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,Ke),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,st);let hi=I.isDataArrayTexture||I.isData3DTexture,Li=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let ft=xe.get(I),Nt=xe.get($),An=xe.get(ft.__renderTarget),_t=xe.get(Nt.__renderTarget);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,An.__webglFramebuffer),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Dt=0;Dt<ke;Dt++)hi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xe.get(I).__webglTexture,le,st+Dt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xe.get($).__webglTexture,De,bt+Dt)),W.blitFramebuffer(Je,Ke,Je+We,Ke+Fe,Ye,rt,Ye+We,rt+Fe,W.DEPTH_BUFFER_BIT,W.NEAREST);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(le!==0||I.isRenderTargetTexture||xe.has(I)){let ft=xe.get(I),Nt=xe.get($);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,D),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,C);for(let An=0;An<ke;An++)hi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.__webglTexture,le,st+An):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ft.__webglTexture,le),Li?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Nt.__webglTexture,De,bt+An):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Nt.__webglTexture,De),le!==0?W.blitFramebuffer(Je,Ke,Je+We,Ke+Fe,Ye,rt,Ye+We,rt+Fe,W.COLOR_BUFFER_BIT,W.NEAREST):Li?W.copyTexSubImage3D(qe,De,Ye,rt,bt+An,Je,Ke,We,Fe):W.copyTexSubImage2D(qe,De,Ye,rt,Je,Ke,We,Fe);Ce.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Li?I.isDataTexture||I.isData3DTexture?W.texSubImage3D(qe,De,Ye,rt,bt,We,Fe,ke,yt,kt,gt.data):$.isCompressedArrayTexture?W.compressedTexSubImage3D(qe,De,Ye,rt,bt,gt.width,gt.height,ke,yt,gt.data):W.texSubImage3D(qe,De,Ye,rt,bt,We,Fe,ke,yt,kt,gt):I.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,De,Ye,rt,We,Fe,yt,kt,gt.data):I.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,De,Ye,rt,gt.width,gt.height,yt,gt.data):W.texSubImage2D(W.TEXTURE_2D,De,Ye,rt,We,Fe,yt,kt,gt);Ce.pixelStorei(W.UNPACK_ROW_LENGTH,Wt),Ce.pixelStorei(W.UNPACK_IMAGE_HEIGHT,pt),Ce.pixelStorei(W.UNPACK_SKIP_PIXELS,Ri),Ce.pixelStorei(W.UNPACK_SKIP_ROWS,zt),Ce.pixelStorei(W.UNPACK_SKIP_IMAGES,zr),De===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&W.generateMipmap(qe),Ce.unbindTexture()},this.initRenderTarget=function(I){xe.get(I).__webglFramebuffer===void 0&&Re.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Re.setTextureCube(I,0):I.isData3DTexture?Re.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Re.setTexture2DArray(I,0):Re.setTexture2D(I,0),Ce.unbindTexture()},this.resetState=function(){P=0,N=0,G=null,Ce.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Fs=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Cr=(i,e,t)=>({value:new ee(i,e,t)}),vf=new Ss(new Uint8Array([255,255,255,255]),1,1);vf.needsUpdate=!0;var xf={uT:{value:0},uRes:{value:new tt(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new at},uTop:{value:new at},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Cr(.4,.8,.45),uSunC:Cr(.6,.6,.6),uSkyC:Cr(.5,.5,.5),uGndC:Cr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new Ge(0,-999,0,0))},uLampC:Cr(1,.72,.4),uSh:{value:vf},uShM:{value:new xt},uShOn:{value:0}},Gi=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var Pt=xf;var Lv="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var Pv=()=>new St({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},xf),side:Et,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Lv}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Fs?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var Vo=class{constructor(e){this.max=e;let t=this.geo=new pr;t.setAttribute("position",new jt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new ar(new Float32Array(e*s),s);r.setUsage(Tc),t.setAttribute(n,r)}this.mesh=new At(t,Pv()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(e,t,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(e,r*3),a.iB.array.set(t,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(e,t,n,s){for(let r=0;r<e.length-(n?0:1);r++)this.line(e[r],e[(r+1)%e.length],t,s)}end(){this.geo.instanceCount=this.n;for(let e of["iA","iB","iC","iG"])this.geo.attributes[e].needsUpdate=!0}};var f2=vn(Xo()),d2=vn(yf()),p2=vn(_f()),m2=vn(Mf()),g2=vn(bf()),v2=vn(wf()),x2=vn(Af());var Zo=i=>new ee(i[0],i[1],i[2]),fn=(i,e,t,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new xt().makeBasis(o,c,new ee().crossVectors(o,c))};return new _n().setFromRotationMatrix(s(Zo(t),Zo(n)).multiply(s(Zo(i),Zo(e)).transpose()))};function Sf(i){let e=i.humanoid,t=_=>e.getNormalizedBoneNode(_),n=_=>e.getRawBoneNode(_),s=_=>_.getWorldPosition(new ee);i.scene.updateMatrixWorld(!0);let r={};for(let _ of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[_]=s(n(_));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=t("hips").position.clone(),c={},l=(_,S,A)=>{c[_]=S;let L=t(_);L&&L.quaternion.copy(A?c[A].clone().invert().multiply(S):S)},d=[1,0,0],m=[0,1,0],u=[0,0,1],g=_=>_.map(S=>-S),x=(_,S,A)=>_.map((L,b)=>L+(S[b]-L)*A),T=(_,S)=>_.map((A,L)=>A-S[L]),y=(_,S)=>[_[1]*S[2]-_[2]*S[1],_[2]*S[0]-_[0]*S[2],_[0]*S[1]-_[1]*S[0]];function h(_,S){l("hips",fn(m,d,_.up,_.left)),l("spine",fn(m,d,x(_.up,_.cu,.4),x(_.left,_.cl,.35)),"hips"),l("chest",fn(m,d,x(_.up,_.cu,.8),x(_.left,_.cl,.7)),"spine"),l("upperChest",fn(m,d,_.cu,_.cl),"chest");let A=y(_.hu,_.hf);l("neck",fn(m,d,x(_.cu,_.hu,.5),x(_.cl,A,.5)),"upperChest"),l("head",fn(m,d,_.hu,A),"neck");for(let[b,p,w]of[["left","L",1],["right","R",-1]]){let B=T(_["kn"+p],_["hi"+p]),f=T(_["an"+p],_["kn"+p]),v=_.left,M=g(m);l(b+"UpperLeg",fn(M,d,B,v),"hips"),l(b+"LowerLeg",fn(M,d,f,v),b+"UpperLeg"),l(b+"Foot",fn(u,m,_["fw"+p],g(_["so"+p])),b+"LowerLeg"),l(b+"Toes",fn(u,m,_["tw"+p],x(g(_["so"+p]),m,.2)),b+"Foot");let R=T(_["el"+p],_["sh"+p]),D=_["fd"+p],C=[w,0,0],P=[0,-w,0],N=y(R,D);Math.hypot(...N)<.04&&(N=y(R,_.cf));let G=Math.max(0,R[1]/.25+.2)*.45,H=T(_["sh"+p],_.che),X=H[0]*_.cf[0]+H[1]*_.cf[1]+H[2]*_.cf[2],Z=x(x(_.cl.map(j=>j*w),_.cu,G-.06+(S.br||0)*.1),_.cf,X*3.2);l(b+"Shoulder",fn(C,u,Z,_.cf),"upperChest"),l(b+"UpperArm",fn(C,P,R,N),b+"Shoulder"),l(b+"LowerArm",fn(C,P,D,N),b+"UpperArm"),l(b+"Hand",c[b+"LowerArm"].clone(),b+"LowerArm");let O=S.open?.12:1;for(let j of["Index","Middle","Ring","Little"])for(let[J,z]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let K=t(b+j+J);K&&K.rotation.set(0,0,-w*z*O)}let F=t(b+"ThumbMetacarpal"),k=t(b+"ThumbProximal"),V=t(b+"ThumbDistal");F&&F.rotation.set(0,w*.35*O,-w*.25*O),k&&k.rotation.set(0,w*.55*O,0),V&&V.rotation.set(0,w*.6*O,0)}let L=((_.hiL[1]+_.hiR[1])/2-.07)*a+r.leftFoot.y;t("hips").position.set(o.x+_.pel[0]*a,o.y+L-r.leftUpperLeg.y,o.z+_.pel[2]*a)}return{N:t,RAW:n,wp:s,rest:r,legS:a,pose:h}}var Tf=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};var Iv=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Dv=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Fv=(i,e)=>{let t=0;for(let[n,s,r,a,o,c]of Iv){let l=Math.abs(e-n);l>180&&(l=360-l),t+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return t};var Ef=(i,e,t)=>{if(e<.1||e>.63)return 0;let n=Fv(e,Math.atan2(Math.abs(i)-.077,t-Dv(e))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*Tf(.16,.26,e)*(1-Tf(.56,.63,e))};var jc=Math.PI/2,Fn=(i,e,t)=>Math.max(e,Math.min(t,i)),Vi=(i,e,t)=>(t=Fn((t-i)/(e-i),0,1),t*t*(3-2*t)),el=(i,e)=>Math.exp(-i*i/(2*e*e)),ri=(i,e,t,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],d=Math.hypot(c,l)||1e-9,m=e[0]-i[0],u=e[1]-i[1],g=Math.hypot(m,u),x=Math.acos(Fn((c*m+l*u)/(d*g),-1,1))*57.3;if(x>=n||d>=g*s)return[0,0,0];let T=Math.cos(x/n*jc)**2,y=T*(d<g?Math.sin(d/g*jc)**1.5:Math.cos((d-g)/(g*(s-1))*jc)**1.2)*t*.001;return[-c/d*y,-l/d*y,d<g?r*.001*T*Math.sin(d/g*Math.PI):0]},Kt=(i,e,t,n)=>(s,r)=>{let a=el(s-i[0],e)*el(r-i[1],t)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},wi=(...i)=>(e,t)=>{let n=[0,0,0];for(let s of i){let r=s(e,t);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},Bv={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},oi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],$o=oi.length,ai=Object.fromEntries(oi.map((i,e)=>[i,e])),Kc=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Nv=([i,e,t,n,s,r,a,o,c,l])=>{let d=Math.min(12.5,s*1e3),m=x=>1+s*1.6/Math.hypot(s-x[0],r-x[1]),u=[.06,e-.016],g=[.058,r+.002];return{frontM:ri([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:ri([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:wi(ri([.002,o-.02],[a+.01,o],5.2,42,1.55),Kt([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:wi(ri([.002,e-.012],[a*.55,o-.006],3.2,34,1.5),Kt([.004,e+.006],.006,.006,[0,0,.8])),palp:wi(Kt([i,e-n*.95],t*.75,n*.62,[0,2.2,0]),Kt([i,e+n*1.05],t*.8,n*.55,[0,-1.5,0])),orb:wi(Kt([i+.004,e-n-.014],.02,.0105,[-.3,3.6,1.6]),Kt([i,e-n*.95],t*.8,n*.6,[0,1.8,0]),Kt([i+t*1.15,e+.004],.01,.014,[-1.6,.2,.4]),Kt([c,l],.014,.008,[-.4,-1,0])),lev:Kt([i,e+n],t*.85,n*.55,[0,2.8,0]),zyg:wi(ri(u,[s,r],d*.62,40,m(u),1.2),Kt([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:wi(ri([.02,e-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),Kt([.01,1.409],.006,.007,[1,1.6,.3])),ris:ri(g,[s,r],d*.42,30,m([.058,r])),dep:ri([s+.012,r-.034],[s,r],d*.36,24,1.25),depL:ri([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:wi(Kt([0,r-.02],.012,.008,[0,3.4,1]),Kt([0,r-.004],.01,.004,[0,1.3,.6])),oris:(x,T)=>{let y=1-Vi(.012,.03,Math.hypot(x,(T-r)*1.6));return[-x*.3*y,-(T-r)*.18*y,1.6*.001*y*el(x,.012)]},mass:wi(Kt([.052,r+.004],.01,.014,[1.3,.2,.6]),(x,T)=>{let y=(1-Vi(.01,.022,Math.abs(x)))*el(T-r,.007);return[0,-(T-r)*.38*y,-.4*.001*y]}),jaw:(x,T)=>{let y=Vi(r-.002,r-.03,T)*(1-Vi(.045,.07,Math.abs(x)));return[0,-6*.001*y,-1.2*.001*y]}}},Uv={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Ov(i,e){let t=1-Fn(i.mouth*1.6,0,1),n=Math.max(Vi(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);e.fill(0);let r=(a,o)=>{e[ai[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*t)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*t),r("oris",.3*n*t),r("jaw",Fn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),e}var Rr=(i,e,t,n,s)=>Math.abs(i[e*3]-t)+Math.abs(i[e*3+1]-n)+Math.abs(i[e*3+2]-s)<9;function Cf(i,e,t){let n=Bv[i.id],s=Uv[i.id];if(!n)return null;let r=i.n,a=e.attributes.position.array,o=e.attributes.normal.array,c=e.attributes.shade.array,l=e.attributes.si.array,d=e.attributes.mb.array,m=e.attributes.ma.array,u=e.attributes.sway.array,g=[],x=[];for(let J=0;J<r;J++){if(l[J*4]!==5||u[J])continue;let z=Rr(c,J,255,210,200)?0:Rr(c,J,220,211,220)?1:Rr(c,J,255,255,255)?2:Rr(c,J,200,154,154)?3:Rr(c,J,240,232,232)?4:-1;z>=0&&(g.push(J),x.push(z))}let T=g.length;if(!T)return null;let y=(J,z)=>i.lo[z]+a[J*3+z]/65535*(i.hi[z]-i.lo[z]),h=g.map(J=>y(J,0)),_=g.map(J=>y(J,1)),S=g.map(J=>y(J,2)),A=[];for(let J=0;J<T;J++)!x[J]&&S[J]>-.02&&o[g[J]*3+2]>20&&A.push(J);let L=(J,z)=>{let K=0,ie=0;for(let re of A){let Y=(h[re]-J)**2+(_[re]-z)**2+4e-6,se=1/(Y*Y);K+=se*S[re],ie+=se}return K/ie},b=.004,p=Nv(n),w=oi.map(()=>[]);for(let J=0;J<T;J++){let z=h[J],K=_[J],ie=S[J];if(ie<-.045||x[J]===4)continue;let re=Vi(-.045,-.01,ie),Y=null,se=0;oi.forEach((Q,ne)=>{if(!(x[J]===1&&Q!=="palp"&&Q!=="orb"&&Q!=="lev"))for(let fe of[1,-1]){let be=Vi(-.004,.004,fe*z)*re;if(!be)continue;let ue=p[Q](fe*z,K),Ee=ue[0]*fe*be*Kc[ne],ge=ue[1]*be*Kc[ne];Math.abs(Ee)+Math.abs(ge)+Math.abs(ue[2])<2e-5||(Y===null&&(Y=ie>0?(L(z+b,K)-L(z-b,K))/(2*b):0,se=ie>0?(L(z,K+b)-L(z,K-b))/(2*b):0),w[ne].push(J,fe>0?0:1,Ee,ge,ue[2]*be*Kc[ne]+Fn(Y,-1.5,1.5)*Ee+Fn(se,-1.5,1.5)*ge))}})}let B=w.map(J=>Float32Array.from(J)),f=new Float32Array(T*3),v=new Float32Array(T*3);g.forEach((J,z)=>{for(let K=0;K<3;K++)f[z*3+K]=d[J*3+K]/127*i.mo,v[z*3+K]=m[J*3+K]/127*i.mo});let M=new t(new Float32Array(r*3),3);M.setUsage(35048),e.setAttribute("mb",M);let R=[];{let J=g[0],z=J;for(let K of g)K>z+40&&(R.push([J*3,(z-J+1)*3]),J=K),z=K;R.push([J*3,(z-J+1)*3])}let D=new Float32Array($o),C=new Float32Array($o),P=new Float32Array(T*3),N={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},G=Math.min(1,(n[3]/.014)**1.5),H=oi.map(J=>(s.g[J]||1)*(J==="palp"?G:1)),X=oi.map(J=>s.r[J]||0),Z=oi.map(J=>s.lr&&s.lr[J]||[1,1]),O=s.r.close||0,F=oi.map(J=>s.e&&s.e[J]||0),k=r*7%10,V=0,j=(J,z)=>{P.fill(0);let K=[0,0],ie=1-V;for(let se=0;se<2;se++)K[se]=Fn(O*ie+J[ai.orb]*.42+J[ai.palp]*.22-J[ai.lev]*.15,-.12,1)*(1-z)+z;let re=J[ai.jaw]*.84;for(let se=0;se<T;se++){let Q=h[se]>0?K[0]:K[1];for(let ne=0;ne<3;ne++)P[se*3+ne]=f[se*3+ne]*Q+v[se*3+ne]*re;x[se]===4&&(P[se*3+2]=-.0024-.0016*Math.max(0,Q))}for(let se=0;se<$o;se++){let Q=J[se];if(Q<.004)continue;let ne=B[se],fe=Math.min(1.5,Q*Z[se][0]),be=Math.min(1.5,Q*Z[se][1]);for(let ue=0;ue<ne.length;ue+=5){let Ee=ne[ue]*3,ge=ne[ue+1]?be:fe;P[Ee]+=ne[ue+2]*ge,P[Ee+1]+=ne[ue+3]*ge,P[Ee+2]+=ne[ue+4]*ge}}let Y=M.array;for(let se=0;se<T;se++){let Q=g[se]*3;Y[Q]=P[se*3],Y[Q+1]=P[se*3+1],Y[Q+2]=P[se*3+2]}M.clearUpdateRanges();for(let[se,Q]of R)M.addUpdateRange(se,Q);M.needsUpdate=!0};return{now:C,count:T,names:oi,write:j,drive(J,z){for(let ie in N)N[ie]=Fn(J[ie]||0,0,1);Ov(N,D),k+=z,V+=(Fn(N.ef*1.3+N.joy+N.grit+N.wow,0,1)-V)*(z>0?Math.min(1,z*4):1);let K=1+.07*Math.sin(k*31)*N.ef;for(let ie=0;ie<$o;ie++){let re=Fn((D[ie]*H[ie]+F[ie]*N.ef)*1.2*(ie===ai.mass||ie===ai.palp?K:1)+X[ie]*(1-.6*V)*(ie===ai.zyg?1-N.ef:1),0,1.4),Y=re>C[ie];C[ie]+=(re-C[ie])*(z>0?Math.min(1,z*(ie===ai.jaw?22:Y?12:4)):1)}j(C,Fn(J.blink||0,0,1))}}}var qn=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let e of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])qn.push(i+e);var tl=qn.length,Ai={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Ai[i+"Shoulder"]="upperChest",Ai[i+"UpperLeg"]="hips";for(let[e,t]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Ai[i+e]=i+t}function kv(i){let e={},t=new ln;for(let s of qn){let r=e[s]=new ln,a=i[s],o=Ai[s]?i[Ai[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(Ai[s]?e[Ai[s]]:t).add(r)}let n=Sf({scene:t,humanoid:{getNormalizedBoneNode:s=>e[s]||null,getRawBoneNode:s=>e[s]}});return(s,r,a)=>{n.pose(s,r),t.updateMatrixWorld(!0),qn.forEach((o,c)=>{let l=e[o].matrixWorld.elements,d=i[o],m=c*12;for(let u=0;u<3;u++){let g=l[u],x=l[4+u],T=l[8+u];a[m+u*4]=g,a[m+u*4+1]=x,a[m+u*4+2]=T,a[m+u*4+3]=l[12+u]-(g*d[0]+x*d[1]+T*d[2])}})}}var $c=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${tl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,Rf=$c+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,zv=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Lf=zv+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Hv=$c+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",Gv="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Vv={uKey:{value:new ee(-.38,.66,.65)},uKeyC:{value:new ee(.86,.8,.8)},uAmb:{value:new ee(.2,.2,.27)},uRim:{value:new ee(.1,.12,.3)},uFog:{value:0},uFogC:{value:new ee},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new xt},uSd:{value:null},uSdM:{value:new xt}},Wv=["haru","mio","tou"];function Xv(i,e){let t=e.n,n=new Int8Array(t*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,d=g=>(g=Math.max(0,Math.min(1,g)),g*g*(3-2*g)),m=(g,x,T,y)=>d(1-Math.abs(g-x)/(g<x?T:y)),u=e.joints;for(let g=0;g<t;g++){if(c[g]||l[g]>50)continue;let x=e.lo[1]+s[g*3+1]/65535*(e.hi[1]-e.lo[1]),T=r[g*3+2]/127;["left","right"].forEach((y,h)=>{let _=qn.indexOf(y+"UpperLeg"),S=_+1,A=0;for(let v=0;v<4;v++)(a[g*4+v]===_||a[g*4+v]===S)&&(A+=o[g*4+v]/255);if(A<.3)return;let L=e.lo[0]+s[g*3]/65535*(e.hi[0]-e.lo[0]),b=e.lo[2]+s[g*3+2]/65535*(e.hi[2]-e.lo[2]);n[g*4+3]=Math.round(Wv.includes(e.id)?0:Ef(L,x,b)*127);let p=u[y+"UpperLeg"][1],w=u[y+"LowerLeg"][1],B=u[y+"Foot"][1];[v=>m((p-v)/(p-w),.52,.42,.4)*d(T*.9+.45),v=>m((p-v)/(p-w),.6,.28,.34)*d(-T*.9+.35),v=>m((w-v)/(w-B),.27,.22,.42)*d(-T*.8+.5)].forEach((v,M)=>{let R=v(x)*A;R>n[g*4+1]/127&&(n[g*4]=h*4+M,n[g*4+1]=Math.round(Math.min(1,R)*127),n[g*4+2]=Math.round(Math.max(-1,Math.min(1,(v(x+.01)-v(x-.01))/.02*A/20))*127))})})}return n}function Yv(i,e){let t=e.n,n=new Int8Array(t*2),s=b=>i.attributes[b].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),d=s("sway"),m=s("glow"),u=b=>(b=Math.max(0,Math.min(1,b)),b*b*(3-2*b)),g=globalThis.LightPeople&&globalThis.LightPeople.get(e.id,"wear");if(!g)return n;let x=(b,p)=>e.lo[p]+r[b*3+p]/65535*(e.hi[p]-e.lo[p]),T=b=>l[b*3]<<16|l[b*3+1]<<8|l[b*3+2],y=new Uint8Array(t),h=new Map;for(let b=0;b<t;b++){let p=0;for(let M=1;M<4;M++)c[b*4+M]>c[b*4+p]&&(p=M);let w=y[b]=o[b*4+p],B=x(b,1);if(d[b]||m[b]||l[b*3]>250&&l[b*3+1]<216)continue;let f=T(b),v=h.get(f)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(f,v),w===3&&v.chest++,v.y1=Math.max(v.y1,B),B>.3&&B<.5&&v.shin++,B>.3&&(v.y0=Math.min(v.y0,B)),w>5&&w<9&&(v.x1=Math.max(v.x1,Math.abs(x(b,0))))}let _=[...h.entries()].sort((b,p)=>p[1].chest-b[1].chest)[0];if(!_)return n;let S=_[1],A=b=>b>5&&b<9||b>13&&b<17,L=b=>b===10||b===11||b===18||b===19;for(let b=0;b<t;b++){let p=h.get(T(b)),w=y[b];if(!p||d[b]||m[b])continue;let B=x(b,0),f=x(b,1),v=a[b*3+2]/127,M=T(b)===_[0],R=0,D=0;if(A(w)){let C=Math.max(0,Math.min(1,(Math.abs(B)-.17)/(S.x1-.17)));R=(S.x1>.42?Math.sin(Math.PI*C):C)*g.top,D=B>0?1:-1}else if(M&&w<4)R=(.3+.7*u((1.15-f)/.32))*u((1.34-f)/.1)*(1-u(v*2)*u((f-.95)/.08))*g.top;else if(p.y1>.8&&(!M||S.shin>9)&&(L(w)||w===0)&&f>.03){let C=p.shin>9?.1:p.y0;R=(p.shin>9?.55:.25+.75*u((.8-f)/Math.max(.05,.8-C)))*u((.74-f)/.14)*u((f-.08)/.1)*g.leg,D=.5}n[b*2]=Math.round(Math.min(1,R)*127),n[b*2+1]=Math.round(D*127)}return n}var Zc={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function Pf(i,e){let t={},n=null;async function s(c,l,d){let m=await fetch(c);if(!m.ok)throw new Error("lite.bin "+m.status);let u=new Uint8Array(await m.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let g=new DataView(u.buffer),x=g.getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(u.subarray(4,4+x))),y=4+x;for(let h of T){let _=u.slice(y+h.at,y+h.at+h.bin).buffer,S=0,A=(R,D)=>{let C=new R(_,S,D);return S+=C.byteLength,C},L=new Ot,b=h.n,p=(R,D,C,P)=>L.setAttribute(R,new Ct(D,C,P)),w=A(Uint16Array,h.ni);L.setIndex(new Ct(w,1)),p("position",A(Uint16Array,b*3),3,!0),p("uv",A(Uint16Array,b*2),2,!0),p("normal",A(Int8Array,b*3),3,!0);let B=A(Int8Array,b*12);["mb","ma","mh","ms"].forEach((R,D)=>{let C=new Int8Array(b*3);for(let P=0;P<b;P++)for(let N=0;N<3;N++)C[P*3+N]=B[P*12+D*3+N];p(R,C,3,!0)}),p("sway",A(Uint8Array,b),1,!0),p("shade",A(Uint8Array,b*3),3,!0),p("line",A(Uint8Array,b*3),3,!0),p("glow",A(Uint8Array,b),1,!0),p("si",A(Uint8Array,b*4),4,!1),p("sw",A(Uint8Array,b*4),4,!0),L.setAttribute("mu",new Ct(Xv(L,h),4,!0)),L.setAttribute("fl",new Ct(Yv(L,h),2,!0));let f=Cf(h,L,Ct),v=await createImageBitmap(new Blob([u.slice(y+h.at+h.bin,y+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),M=new Ut(v);M.flipY=!1,M.colorSpace=un,M.anisotropy=4,M.generateMipmaps=!0,M.minFilter=si,M.needsUpdate=!0,t[l||h.id]={h,g:L,t:M,face:f},n=n||kv(h.joints),d&&d(Object.keys(t).length/T.length)}return T}let r=await s(i,"",e),a=$c+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,d){let m=Object.assign({},c.U,{uK:{value:l},uLn:{value:d}});return new St({uniforms:m,vertexShader:a,fragmentShader:o,side:d?Tt:Et})},has:c=>!!t[c],add:(c,l)=>s(c,l),drop(c){let l=t[c];l&&(l.g.dispose(),l.t.dispose(),delete t[c])},make(c){let{h:l,g:d,t:m,face:u}=t[c],g=l.id,x=globalThis.LightPeople?globalThis.LightPeople.shaper(g,qn,Ai,l.joints,l.h):null,T=Array.from({length:tl*3},()=>new Ge),y=new Float32Array(tl*12),h=Array.from({length:4},()=>new Ge(0,0,0,.112)),_=[new Ge,new Ge],S=(P,N)=>{let G=qn.indexOf(P)*12,H=l.joints[P],X=y,Z=O=>X[G+O*4]*H[0]+X[G+O*4+1]*H[1]+X[G+O*4+2]*H[2]+X[G+O*4+3];N.x=Z(0),N.y=Z(1),N.z=Z(2)},A=Object.assign({map:{value:m},uB:{value:T},uLo:{value:new ee(...l.lo)},uSz:{value:new ee(...l.hi.map((P,N)=>P-l.lo[N]))},uSw:{value:new ee},uAt:{value:new ee},uGr:{value:0},uWf:{value:0},uLm:{value:new ee},uMo:{value:new Ge},uSm:{value:new ee},uCm:{value:new ee},uCt:{value:new ee},uMu:{value:Array.from({length:8},()=>new Ge(0,0,0,0))},uTeam:{value:new ee(1,1,1)},uFlu:{value:new Ge(...Zc[g]||Zc.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new Ge},uSoft:{value:l.soft||0},uMir:{value:new ee},uLg:{value:h},uFw:{value:new Ge(0,1,0,0)},uFa:{value:new ee},uTo:{value:_}},Vv),L=P=>new St(Object.assign({uniforms:A},P)),b=new Jt,p=new Ot;for(let P in d.attributes)p.setAttribute(P,d.attributes[P]);p.setIndex(d.index),p.setDrawRange(0,l.nl);let w=new At(d,L({vertexShader:Rf,fragmentShader:Lf,side:Et})),B=new At(p,L({vertexShader:Hv,fragmentShader:Gv,side:Tt}));for(let P of[w,B])P.frustumCulled=!1,b.add(P);w.renderOrder=1,B.renderOrder=2;let f=new At(d,L({vertexShader:Rf,fragmentShader:Lf,side:Et,defines:{MIR:1},depthWrite:!1,depthFunc:_s,blending:Xa,blendSrc:Ja,blendDst:Qa,blendSrcAlpha:Ya,blendDstAlpha:qa}));f.frustumCulled=!1,f.renderOrder=.5,f.visible=!1,b.add(f);let v=new ee,M=new ee,R=new ee,D=null,C=0;return{id:g,G:b,body:w,mir:f,face:u,h:l.h*(x?globalThis.LightPeople.legs(g,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:B,U:A,bone:(P,N)=>{let G=qn.indexOf(P)*12,H=l.joints[P],X=y,Z=O=>(X[G+O*4]*H[0]+X[G+O*4+1]*H[1]+X[G+O*4+2]*H[2]+X[G+O*4+3])*l.h;return(N||new ee).set(Z(0),Z(1),Z(2)).add(A.uAt.value)},set(P,N,G){let H=G.weight;{let V=Zc[g];if(V){let j=Math.min(1,.45*(G.ef||0)+.7*(G.tire||0))*V[4];A.uFlk.value+=(j-A.uFlk.value)*Math.min(1,(G.dt||0)/V[5])}}n(P,{open:!1,br:(G.br||0)-.3+(H&&H.br||0)},y),x&&x(y);for(let V=0;V<tl*3;V++)T[V].fromArray(y,V*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((V,j)=>S(V,h[j])),S("spine",_[0]),S("upperChest",_[1]),A.uAt.value.set(N[0],N[1],N[2]);{let V=G.bb||0,j=G.ex||0;A.uBr.value.set(.009*V,.02*V,.0042*V-.003*j,.0035*V)}if(u?(A.uMo.value.set(1,0,0,0),G.near===!1?u.skip=1:(u.drive({ef:G.ef||0,tire:G.tire||0,mouth:G.mouth,joy:G.smile,grit:G.grit||0,wow:G.wow||0,blink:G.lid===void 0?G.blink:G.lid},u.skip?0:Math.min(.05,G.dt||0)),u.skip=0)):A.uMo.value.set((G.blink||0)*l.mo,(G.mouth||0)*l.mo,(G.smile||0)*l.mo,(G.fight||0)*l.mo),H){A.uSm.value.fromArray(H.hair.out[0]),A.uSw.value.fromArray(H.hair.out[1]),A.uCm.value.fromArray(H.cloth.out[0]),A.uCt.value.fromArray(H.cloth.out[1]),H.mu.forEach((V,j)=>A.uMu.value[j].fromArray(V)),A.uFw.value.fromArray(H.flow),A.uFa.value.fromArray(H.flap);return}let X=Math.min(.05,G.dt||0),Z=P.pel[1];if(D!=null&&X){let V=(Z-D)/X;R.set(0,-(V-C)*.012,0),C+=(V-C)*Math.min(1,X*20)}else R.set(0,0,0);D=Z,R.y=Math.max(-.12,Math.min(.12,R.y-C*.05));let O=G.wind||[0,0,0];R.x+=O[0],R.y+=O[1],R.z+=O[2],M.addScaledVector(R.sub(v).multiplyScalar(130).addScaledVector(M,-12),X),v.addScaledVector(M,X),v.length()>.6&&v.setLength(.6),A.uSw.value.copy(v),A.uSm.value.copy(v).multiplyScalar(.39),A.uSm.value.y-=.03*Math.hypot(v.x,v.z),A.uSw.value.y-=.12*Math.hypot(v.x,v.z),A.uCm.value.copy(A.uSm.value),A.uCt.value.copy(A.uSw.value)}}}}}var _2=vn(Lr()),M2=vn(If()),b2=vn(Df()),w2=vn(Ff()),A2=vn(Bf());var Nf={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Uf={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Of={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var kf={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},zf=(i,e)=>{let t={H:e.H};for(let n in kf[i])t[n]=+(kf[i][n]*(e[n]||1)).toFixed(4);return t};var qv=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],Qv=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],eh=i=>qv.includes(i)?"m":Qv.includes(i)?"f":"";var Hf={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:1.03,nk:1.06},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},ol=Object.fromEntries(Object.keys(Hf).map(i=>[i,zf(eh(i),Hf[i])])),Gf={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:.96,muU:1.02,muL:1.46,fat:.95,low:.05},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:1,muU:.9,muL:1.08,fat:.84,low:-.15},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.96,muU:1.14,muL:1.08,fat:.9,low:0},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.95,frame:1,muU:1.48,muL:1.32,fat:.62,low:-.25},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.97,frame:1.08,muU:1.16,muL:1.14,fat:.58,low:-.4},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.99,frame:1,muU:1.5,muL:1.06,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},th={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},Vf={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},Wf={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Xf={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Yf={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},qf={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},Zt={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Qn=(i,e,t)=>({tL:[i,-1,.01],sL:[e,-1,-.07],dL:[t,0,.98],eL:[t,0,.98],tR:[-i,-1,.01],sR:[-e,-1,-.07],dR:[-t,0,.98],eR:[-t,0,.98]}),ll={taku:{...Zt,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Qn(.13,.1,.26)},sou:{...Zt,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Qn(.09,.06,.2)},kai:{...Zt,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Qn(.13,.1,.24)},nagi:{...Zt,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...Zt,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...Zt,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...Zt,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...Zt,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Qn(.09,.06,.2)},mio:{...Zt,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Qn(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...Zt,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Qn(.1,.07,.2)},tomo:{...Zt,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Qn(.08,.05,.22)},shino:{...Zt,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Qn(.05,.03,.16)},ritsu:{...Zt,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Qn(.08,.05,.16)},maki:{...Zt,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Qn(.14,.11,.26)}},nh={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},Bs={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.845,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Ns=Math.PI*2;var Qf=(i,e)=>i.map((t,n)=>t-e[n]),Jv=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],ih=i=>{let e=Math.hypot(...i)||1;return i.map(t=>t/e)},Jf=240,cl=44,jv=[.13,.14,.17],Kv=[.62,.65,.7];function jf(i,e,t,n,s,r){r&&(s=n,n=jv);let a=r?.64:1,o=r?Kv:n,c=r?.16:.55,l=(u,g,x,T)=>i.line(u,g,T||n,(x||1)*a),d=e.dir([1,0,0]),m=(u,g)=>u.map((x,T)=>x+d[T]*g);for(let u of[e.rear,e.front]){let g=e.dir([0,1,0]),x=e.dir([0,0,1]),T=(y,h,_)=>u.map((S,A)=>S+(g[A]*Math.cos(y)+x[A]*Math.sin(y))*h+d[A]*_);for(let y=0;y<cl;y++){let h=y/cl*Ns,_=(y+1)/cl*Ns;l(T(h,e.radius,0),T(_,e.radius,0),1.7),y%2===0&&l(T(h,e.radius-.045,0),T(_+Ns/cl,e.radius-.045,0),.7,o)}for(let y=0;y<10;y++){let h=e.spin+y/10*Ns,_=y%2?.03:-.03;l(T(h,.02,_),T(h,e.radius-.045,0),c,o)}}for(let[u,g]of[[e.bb,e.seatTop],[e.seatTop,e.headTop],[e.bb,e.headLow],[e.headTop,e.headLow]])l(u,g,2.4,s);l(e.seatTop,e.tail.map((u,g)=>(u+e.nose[g])/2),1.6);for(let u of[.045,-.045])l(m(e.bb,u*.7),m(e.rear,u),1.2,s),l(m(e.seatTop,u*.4),m(e.rear,u),1.2,s),l(m(e.headLow,u*.8),m(e.front,u),1.4,s);i.poly([e.nose,e.tailL,e.tail,e.tailR],n,!0,r?2:1.5),l(e.headTop,e.stem,1.8),l(e.barL,e.barR,1.7);for(let u of["L","R"])l(e["bar"+u],e["hood"+u],1.9),l(e["hood"+u],e["lever"+u],1.9),l(e["lever"+u],e["drop1"+u],1.2),l(e["drop1"+u],e["drop2"+u],1.7),l(e.stem,e["pad"+u],.9),l(e["pad"+u],e["aero"+u],1.3),l(e["aero"+u],e["tip"+u],1.3);{let u=ih(Qf(e.armL,e.armR)),g=ih(Jv(d,u)),x=.082,T=m(e.bb,-.05);for(let y=0;y<16;y++){let h=_=>T.map((S,A)=>{let L=ih(Qf(u,d.map(b=>b*u.reduce((p,w,B)=>p+w*d[B],0))));return S+(L[A]*Math.cos(_)+g[A]*Math.sin(_))*x});l(h(y/16*Ns),h((y+1)/16*Ns),1)}l(T,m(e.rear,-.05),.6)}for(let u of["L","R"])l(e["bb"+u],e["arm"+u],2),l(e["arm"+u],e["pedal"+u],2.2);l(e.bbL,e.bbR,1.6)}var hl=Math.PI/180,Zv=(i,e,t)=>Math.max(e,Math.min(t,i)),$t=(i,e,t)=>i+(e-i)*t,$v=i=>(i=Zv(i,0,1),i*i*(3-2*i)),Pr=i=>{let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},sh=i=>[0,Math.cos(i*hl),Math.sin(i*hl)];function ul(i,e){let t=$v((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:sh($t(3,9,t)),ch:sh($t(1,7,t)),hd:sh($t(10,-3,t)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*hl),Math.sin(o*hl)],r={L:[$t(24,74,t),$t(30,86,t)],R:[$t(6,-24,t),$t(26,40,t)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],d=s(o,c-l+72-20*t);n["t"+a]=Pr(s(o,c)),n["s"+a]=Pr(s(o,c-l)),n["d"+a]=n["e"+a]=Pr(d),n["p"+a]=0,n["y"+a]=0;let m=Math.sin(e*9+o)*.06*(1-t);n["a"+a]=Pr([o*$t(.85,.42,t),$t(.12,-.75,t)+m,o>0?$t(0,-.5,t):$t(.1,.6,t)]),n["f"+a]=Pr([o*$t(.7,.05,t),$t(.3,-.05,t),$t(.35,.9,t)]),n["g"+a]=0}return n}var Kf={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var Wi=Kf.scooter,Zf=Wi.half[1],$f=Math.PI/180,rh=i=>[0,Math.cos(i*$f),Math.sin(i*$f)];function e0(i,e,t){let{L:n}=i,s=1/e,r=[Wi.seat[0]*s,(Wi.seat[1]+Zf)*s,Wi.seat[2]*s],a=i.clamp((t.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:rh(9+4*a),ch:rh(16+5*a),hd:rh(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let d=[l*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[m,u]=i.reach(i.hip(o,l),d,n.thigh,n.shin,[l*.1,1,.9]),g=i.norm([l*.12,.02,1]);o["t"+c]=m,o["s"+c]=u,o["d"+c]=o["e"+c]=g,o["p"+c]=0,o["y"+c]=l*.12;let x=[l*Wi.hands[0]*s-r[0],(Wi.hands[1]+Zf)*s-r[1],Wi.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=i.arm(o,l,x,[l*.7,-1,-.2])}return o.lo=-r[1],i.place(o,i.frame({size:1,off:r,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}function t0(i,e,t){let{L:n}=i,s=t.ride,r=i.ss((t.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),d={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(t.bank||0)*.6,1,o+.03+.05*r]),ch:i.norm([c*.6-(t.bank||0)*.8,1,o*.7+.02+.04*r]),hd:i.norm([a-(t.bank||0),1,.05])},m=[c*.8,n.ank+n.thigh+n.shin+.03-l,o*.8+.01];for(let[g,x]of[["L",1],["R",-1]]){let T=[x*(.1+.04*r)-m[0],n.ank-m[1],(x>0?.05+.06*r:-.03-.07*r)-m[2]],[y,h]=i.reach(i.hip(d,x),T,n.thigh,n.shin,[x*.25,0,1]),_=i.norm([x*.28,0,1]);d["t"+g]=y,d["s"+g]=h,d["d"+g]=d["e"+g]=_,d["p"+g]=0,d["y"+g]=x*.28;let S=.2+.2*r+x*c*1.5;d["a"+g]=i.norm([x*S,-1,-.06-o]),d["f"+g]=i.norm([x*(S*.7),-1,.22+.2*r-o])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return d.lo=-m[1],i.place(u>.01?i.blend(d,{...ul(1.5,s.t),lo:d.lo},u*.8):d,i.frame({size:1,off:m,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}var t2=Math.PI*2,n0=(i,e,t)=>i+(e-i)*t,s0=(i,e,t)=>Math.max(e,Math.min(t,i)),fl=i=>(i=s0(i,0,1),i*i*(3-2*i)),ex={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},tx={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},i0=["squint","knit","brow","sad","smile","shrug","tire"];function r0(i,e){let t={...tx,...ex[i]},n=(e||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(i0.map(y=>[y,0]))},a=0,o=0,c=1,l=1.5,d=-1,m=0,u=0,g=0,x=0,T=4;return r.step=(y,h,_,S=0)=>{if(h=h||{},(c-=y)<0){let B=s()<.45,f=t.wide*(1-.8*S);a=B?0:(s()-.5)*1*f,o=B?0:(s()-.55)*.35*f,c=t.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&d<0&&(d=0)}let A=_?_[0]:a,L=_?_[1]:o,b=1-Math.exp(-y/.035),p=1-Math.exp(-y/.32);r.x+=(A-r.x)*b,r.y+=(L-r.y)*b,r.hx+=(A*.55-r.hx)*p,r.hy+=(L*.5-r.hy)*p,d<0&&(l-=y)<0&&(d=0,m=s()<.18?1:0,l=t.blink*(.4+1.2*s())),d>=0&&(d+=y,r.blink=d<.07?fl(d/.07):d<.1?1:1-fl((d-.1)/.15),d>.27&&(r.blink=0,d=m?-0:-1,m&&(m=0,d=0))),(T-=y)<0&&(x=s()<.5?0:.35+.5*s(),T=3+4*s()),g+=(x-g)*(1-Math.exp(-y/.7));for(let B of i0){let f=B==="squint"||B==="shrug"?.12:B==="smile"||B==="sad"?t.late:.3;r.f[B]+=((h[B]||0)-r.f[B])*(1-Math.exp(-y/f))}u=(u+y*n0(t.breath,38,r.f.tire)/60)%1;let w=u<.4?fl(u/.4):1-fl((u-.4)/.5);return r.breath=(w-.45)*n0(1,1.8,r.f.tire),r.wake+=y,r.smile=s0(t.smile+.35*g+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var dl=5,a0=i=>{let e=th[i]||th[eh(i)]||[],t=[];for(let n=0;n<dl;n++){let[s,r,a,o,c]=e[n]||[0,1,0,0,0];t.push(new Ge(s,1/r,a,o),new Ge(c,0,0,0))}return{value:t}},o0=()=>({value:Array.from({length:dl*2},(i,e)=>new Ge(0,e%2?0:1,0,0))}),pl=`uniform vec4 uFig[${dl*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${dl};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var nx=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),bn={base:{n:"\u4E0B\u5730\u3068\u7C89",of:{veil:{n:"\u3057\u305A\u304F\u306E\u4E0B\u5730",say:"\u8D64\u307F\u306E\u3080\u3089\u3092\u306A\u3089\u3057\u3001\u5C11\u3057\u3064\u3084\u3092\u8DB3\u3059",even:.55,dew:.35},cloud:{n:"\u96F2\u306E\u7C89",say:"\u3066\u304B\u308A\u3092\u304A\u3055\u3048\u3066\u3001\u3055\u3089\u3055\u3089\u306B",even:.7,matte:.9},pearl:{n:"\u6C34\u7389\u30AF\u30C3\u30B7\u30E7\u30F3",say:"\u3080\u3089\u3092\u306A\u3089\u3057\u3066\u3001\u306C\u308C\u305F\u3088\u3046\u306A\u3064\u3084\u306B",even:.85,dew:1},shade:{n:"\u6728\u304B\u3052\u306E\u7C89",say:"\u307B\u304A\u306E\u4E0B\u3068\u9F3B\u306E\u6A2A\u306B\u3001\u3046\u3059\u3044\u5F71\u3092\u8DB3\u3059",even:.4,matte:.3,con:.9}}},cheek:{n:"\u307B\u304A\u7D05",of:{coral:{n:"\u3055\u3093\u3054",say:"\u307B\u304A\u306E\u771F\u3093\u4E2D\u306B\u3001\u4E38\u304F",c:"#f07c66",k:.5,at:[.046,0,.015,.0085],tilt:0},rose:{n:"\u3070\u3089",say:"\u307B\u304A\u9AA8\u306B\u305D\u3063\u3066\u3001\u306A\u306A\u3081\u4E0A\u3078",c:"#dd6a78",k:.52,at:[.052,.003,.02,.007],tilt:.5},sunny:{n:"\u65E5\u3060\u307E\u308A",say:"\u9F3B\u306E\u4E0A\u307E\u3067\u3001\u6A2A\u306B\u5E83\u304F",c:"#ee8a5a",k:.46,at:[.042,.004,.02,.0075],tilt:.05,nose:.6},plum:{n:"\u3059\u3082\u3082",say:"\u6FC3\u3044\u808C\u306B\u3082\u306F\u3063\u304D\u308A\u51FA\u308B\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#c04a68",k:.55,at:[.05,.002,.018,.008],tilt:.35}}},lid:{n:"\u30A2\u30A4\u30B7\u30E3\u30C9\u30A6",of:{sand:{n:"\u7802\u6D5C",say:"\u808C\u306B\u306A\u3058\u3080\u3001\u3046\u3059\u3044\u8336",c:"#c89272",k:.6,out:["#9a644a",.45],under:["#e0a88c",.3]},dusk:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u304B\u3089\u3001\u76EE\u3058\u308A\u306E\u8D64\u8336\u3078",c:"#e0824c",k:.75,out:["#9c3f34",.75],under:["#e08a5c",.45]},rain:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306B\u3001\u7D30\u304B\u3044\u5149",c:"#6cb6c8",k:.75,out:["#2f6f8c",.65],under:["#9fd4dc",.4],spark:.5},violet:{n:"\u3059\u307F\u308C",say:"\u3046\u3059\u3080\u3089\u3055\u304D\u306B\u3001\u76EE\u3058\u308A\u3060\u3051\u6FC3\u304F",c:"#a98ac8",k:.7,out:["#6a4a8c",.65],under:["#c8a8d8",.35],spark:.25},smoke:{n:"\u591C\u9053",say:"\u7070\u307F\u306E\u8336\u3092\u3001\u76EE\u306E\u307E\u308F\u308A\u5168\u4F53\u306B",c:"#6a5048",k:.85,out:["#33262a",.85],under:["#6a5048",.6]},lamp:{n:"\u706F\u306E\u91D1",say:"\u91D1\u306E\u7C92\u304C\u3001\u5411\u304D\u3092\u5909\u3048\u308B\u3068\u5149\u308B",c:"#d8a050",k:.7,out:["#8a5530",.6],under:["#f0cc80",.45],spark:1}}},line:{n:"\u30A2\u30A4\u30E9\u30A4\u30F3",of:{ink:{n:"\u3059\u307F",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u76EE\u3058\u308A\u3067\u5C11\u3057\u306F\u306D\u4E0A\u3052\u308B",c:"#120c10",k:.9,wing:.5,low:.25},wing:{n:"\u3064\u3070\u3081",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u9577\u304F\u306F\u306D\u4E0A\u3052\u308B",c:"#0e0a0e",k:1,wing:1.25,low:.45},tea:{n:"\u3053\u3052\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336\u306E\u7DDA\u3002\u76EE\u3058\u308A\u306F\u4E0B\u3052\u304E\u307F",c:"#4a2a1e",k:.95,wing:.25,low:.35},navy:{n:"\u591C\u306E\u7D3A",say:"\u8FD1\u304F\u3067\u898B\u308B\u3068\u9752\u3044\u7DDA",c:"#152052",k:1,wing:.7,low:.5},wine:{n:"\u3076\u3069\u3046\u9152",say:"\u8D64\u3080\u3089\u3055\u304D\u306E\u7DDA\u3092\u3001\u4E0B\u307E\u3076\u305F\u306B\u3082",c:"#4e1428",k:1,wing:.6,low:.8}}},lash:{n:"\u307E\u3064\u3052",of:{soft:{n:"\u7D30\u3044\u304F\u3057",say:"1\u672C\u305A\u3064\u3001\u77ED\u304F\u3068\u304B\u3059",len:.55},long:{n:"\u9577\u3044\u304F\u3057",say:"\u76EE\u3058\u308A\u3078\u5411\u304B\u3063\u3066\u9577\u304F",len:1},both:{n:"\u4E0A\u4E0B\u306E\u304F\u3057",say:"\u4E0B\u306E\u307E\u3064\u3052\u3082\u3001\u306F\u3063\u304D\u308A",len:.95,low:1}}},brow:{n:"\u307E\u3086",of:{ash:{n:"\u7070\u8336",say:"\u8D64\u307F\u3092\u304A\u3055\u3048\u305F\u8336",c:"#5c5048",k:.85},warm:{n:"\u660E\u308B\u3044\u8336",say:"\u9AEA\u3088\u308A\u5C11\u3057\u660E\u308B\u304F",c:"#8a5c3c",k:.85},black:{n:"\u3059\u307F\u8272",say:"\u306F\u3063\u304D\u308A\u6FC3\u304F",c:"#1c1718",k:.9},red:{n:"\u308C\u3093\u304C",say:"\u8D64\u307F\u306E\u8336",c:"#7c3a2e",k:.85}}},lip:{n:"\u53E3\u7D05\u3068\u3064\u3084",of:{beige:{n:"\u6728\u306E\u5B9F",say:"\u843D\u3061\u7740\u3044\u305F\u3001\u3046\u3059\u3044\u8336",c:"#c07a66",k:.75,gloss:.7},vermil:{n:"\u6731",say:"\u306F\u3063\u304D\u308A\u3057\u305F\u6731\u8272",c:"#dc3c28",k:.95,gloss:.8},berry:{n:"\u306B\u3058\u3080\u5B9F",say:"\u5185\u304C\u308F\u307B\u3069\u6FC3\u3044\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#b02448",k:.95,gloss:.9,grad:1},brick:{n:"\u308C\u3093\u304C",say:"\u3064\u3084\u306E\u306A\u3044\u3001\u6DF1\u3044\u8D64\u8336",c:"#96382c",k:1,gloss:0,matte:1},water:{n:"\u6C34\u306E\u3064\u3084",say:"\u8272\u306F\u305D\u306E\u307E\u307E\u3001\u3064\u3084\u3060\u3051",c:"#e08f86",k:.45,gloss:2.6},peach:{n:"\u6843\u306E\u3064\u3084",say:"\u7D30\u304B\u3044\u5149\u306E\u5165\u3063\u305F\u6843\u8272",c:"#ee7f74",k:.75,gloss:2,spark:.8}}},glow:{n:"\u5149\u306E\u7C89",of:{pearl:{n:"\u771F\u73E0",say:"\u307B\u304A\u9AA8\u3068\u9F3B\u3059\u3058\u306B\u3001\u767D\u3044\u5149",c:"#fff4ee",k:.6},honey:{n:"\u306F\u3061\u307F\u3064",say:"\u91D1\u8272\u306E\u5149",c:"#ffd890",k:.65,spark:.3},shell:{n:"\u685C\u8C9D",say:"\u6843\u8272\u306E\u5149\u306B\u3001\u7D30\u304B\u3044\u7C92",c:"#ffc4c8",k:.65,spark:.7}}},nail:{n:"\u722A\u306E\u8272",wait:!0,of:{clear:{n:"\u900F\u660E",say:"\u3064\u3084\u3060\u3051",c:"#f6c8bc",k:.45},vermil:{n:"\u6731",say:"1\u8272\u3067\u3001\u306F\u3063\u304D\u308A",c:"#d8362a",k:1},rain:{n:"\u96E8\u306E\u3057\u305A\u304F",say:"\u5148\u3078\u884C\u304F\u307B\u3069\u3001\u9752\u304F",c:"#cfe8ec",c2:"#2f86a4",k:1,style:2},moon:{n:"\u4E09\u65E5\u6708",say:"\u5148\u3060\u3051\u767D\u304F",c:"#f2c0b2",c2:"#ffffff",k:.9,style:1},night:{n:"\u591C\u306E\u753A",say:"\u7D3A\u306B\u3001\u706F\u306E\u3088\u3046\u306A\u7C92",c:"#1c2650",c2:"#ffd070",k:1,style:3},tea:{n:"\u30DF\u30EB\u30AF\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336",c:"#b98468",k:1}}}},Us={none:{n:"\u7D20\u9854",say:"\u4F55\u3082\u3064\u3051\u306A\u3044",of:{}},morning:{n:"\u671D\u306E\u753A",say:"\u306A\u3058\u3080\u8272\u3060\u3051\u3067\u3001\u624B\u65E9\u304F",of:{base:"veil",cheek:"coral",lid:"sand",line:"tea",lash:"soft",brow:"ash",lip:"beige",nail:"clear"}},after:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306E\u307E\u3076\u305F\u3068\u3001\u306C\u308C\u305F\u3064\u3084",of:{base:"pearl",cheek:"rose",lid:"rain",line:"navy",lash:"long",lip:"peach",glow:"pearl",nail:"rain"}},sunset:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u3068\u6731\u3092\u3001\u5E83\u304F",of:{base:"veil",cheek:"sunny",lid:"dusk",line:"tea",lash:"both",brow:"warm",lip:"vermil",glow:"honey",nail:"vermil"}},night:{n:"\u706F\u306E\u591C",say:"\u591C\u9053\u306E\u76EE\u3082\u3068\u306B\u3001\u91D1\u306E\u5149",of:{base:"shade",cheek:"plum",lid:"smoke",line:"wing",lash:"both",brow:"black",lip:"brick",glow:"honey",nail:"night"}}},li={lotion:{n:"\u3057\u305A\u304F\u306E\u5316\u7CA7\u6C34",say:"\u808C\u306B\u3046\u308B\u304A\u3044\u3002\u671D\u304B\u3089\u5915\u65B9\u307E\u3067",moist:1,eye:.1,half:6},cream:{n:"\u591C\u306E\u30AF\u30EA\u30FC\u30E0",say:"\u3057\u3063\u3068\u308A\u3057\u305F\u3064\u3084\u304C\u3001\u9577\u304F\u3064\u3065\u304F",moist:1.15,blood:.25,eye:.15,half:14},sun:{n:"\u3072\u306A\u305F\u306E\u65E5\u713C\u3051\u6B62\u3081",say:"\u65E5\u306A\u305F\u306B\u3044\u3066\u3082\u3001\u8D64\u304F\u306A\u308A\u306B\u304F\u3044",guard:.88,moist:.2,half:4},pack:{n:"\u96E8\u3050\u3082\u306E\u30D1\u30C3\u30AF",say:"\u3044\u3061\u3070\u3093\u3046\u308B\u304A\u3046\u3002\u3088\u304F\u4F11\u3093\u3060\u9854\u306B",moist:1.6,blood:.35,eye:.35,half:9},warm:{n:"\u76EE\u3082\u3068\u306E\u6E29\u3081\u5E03",say:"\u76EE\u306E\u4E0B\u306E\u304F\u307E\u304C\u3001\u3046\u3059\u304F\u306A\u308B",eye:.8,blood:.3,half:8},cheek:{n:"\u307B\u304A\u306E\u6E29\u3081\u30B8\u30A7\u30EB",say:"\u307B\u304A\u306B\u8840\u8272\u304C\u3082\u3069\u308B",blood:1.35,moist:.3,half:3},hair:{n:"\u3064\u3070\u304D\u8272\u306E\u9AEA\u6CB9",say:"\u9AEA\u306E\u3064\u3084\u306E\u5E2F\u304C\u3001\u306F\u3063\u304D\u308A\u3059\u308B",hair:1.5,half:16},lip:{n:"\u307F\u3064\u308D\u3046\u306E\u68D2",say:"\u304F\u3061\u3073\u308B\u306E\u3001\u304B\u3055\u3064\u304D\u304C\u6D88\u3048\u308B",lip:1.2,half:4}},ix=["moist","blood","eye","hair","lip","guard"],ah={moist:-.85,blood:-.7,eye:.85,hair:-.8,lip:-.8,guard:0};function oh(i={}){let e=new Map,t={burn:i.burn||0,base:{moist:0,blood:0,eye:0,hair:0,lip:0,guard:0,...i}};return t.use=n=>(li[n]&&e.set(n,1),t),t.step=(n,s=0)=>{let r=Math.max(1,Math.ceil(n*4));for(let a=0;a<r;a++){t.burn=Math.max(0,Math.min(1.2,t.burn+(s*(1-t.now().guard)*.2-.01)*n/r));for(let[o,c]of e){let l=c*.5**(n/r/li[o].half);l<.02?e.delete(o):e.set(o,l)}}return t},t.now=()=>{let n={...t.base};for(let[s,r]of e)for(let a of ix)li[s][a]&&(n[a]=a==="eye"?n[a]*(1-Math.min(1,li[s][a]*r)):a==="guard"?Math.max(n[a],li[s][a]*Math.min(1,r*1.6)):n[a]+li[s][a]*r*(n[a]<0?1:.75));return n.moist=Math.min(1.1,n.moist),n.blood=Math.min(1,n.blood),n.hair=Math.min(1,n.hair),n.lip=Math.min(1,n.lip),n.burn=t.burn,n},t}var en=()=>({value:new Ge}),l0=()=>({uBase:en(),uCare:en(),uCare2:en(),uChkS:{value:new Ge(.047,0,.0145,.008)},uChkT:en(),uLidO:en(),uLidU:en(),uSpk:en(),uLine:en(),uLineS:en(),uLashS:en(),uBrowC:en(),uLipF:{value:new Ge(1,0,0,0)},uHi:en(),uNail:en(),uNail2:en()}),lh=(i,e)=>{let t=g=>bn[g].of[e[g]]||null,n=(g,x,T)=>i[g].value.set(...x?nx(x):[0,0,0],T||0),s=t("base")||{},r=t("cheek"),a=t("lid"),o=t("line"),c=t("lash")||{},l=t("brow"),d=t("lip"),m=t("glow")||{},u=t("nail")||{};i.uBase.value.set(s.even||0,s.matte||0,s.con||0,s.dew||0),r?(n("uChk",r.c,r.k),i.uChkS.value.set(r.at[0],r.at[1],r.at[2],r.at[3]),i.uChkT.value.set(r.tilt||0,r.nose||0,0,0)):(i.uChkS.value.set(.047,0,.0145,.008),i.uChkT.value.set(0,0,0,0)),a&&n("uLid",a.c,a.k),n("uLidO",a&&a.out[0],a&&a.out[1]),n("uLidU",a&&a.under[0],a&&a.under[1]),n("uLine",o&&o.c,o&&o.k),i.uLineS.value.set(o?o.wing:0,o?o.low:0,0,0),i.uLashS.value.set(c.len||0,c.low||0,0,0),n("uBrowC",l&&l.c,l&&l.k),d?(n("uLipC",d.c,d.k),i.uLipF.value.set(d.gloss==null?1:d.gloss,d.grad||0,d.matte||0,d.spark||0)):i.uLipF.value.set(1,0,0,0),n("uHi",m.c,m.k),i.uSpk.value.set(a&&a.spark||0,m.spark||0,u.style||0,0),n("uNail",u.c,u.k),n("uNail2",u.c2||u.c,0)},c0=(i,e)=>{i.uCare.value.set(e.moist||0,e.blood||0,e.eye||0,e.hair||0),i.uCare2.value.set(e.lip||0,e.burn||0,0,0)},h0="uniform vec4 uBase,uCare,uCare2,uChkS,uChkT,uLidO,uLidU,uSpk,uLine,uLineS,uLashS,uBrowC,uLipF,uHi,uNail,uNail2,uLow;",u0=`float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// \u8272\u3092\u3001\u4E0B\u306E\u808C\u306E\u660E\u308B\u3055\u306B\u5408\u308F\u305B\u3066\u306E\u305B\u308B
vec3 dye(vec3 b,vec3 c,float k){float l=dot(b,vec3(.4,.45,.15));return mix(b,mix(b*c*1.10,c*(l*.95+.08),.55),clamp(k,0.,1.));}
// \u5149\u306E\u7C92\uFF1A\u5C0F\u3055\u306A\u56DB\u89D2\u3054\u3068\u306B\u3001\u5411\u304D\u304C\u3061\u304C\u3046
float spark(vec2 q,float s,vec3 v,float dens){vec2 c=floor(q/s),f=fract(q/s)-.5;float r=h2(c),a=h2(c+7.)*6.283;vec3 n=normalize(vec3(cos(a)*.55,sin(a)*.55,1.));return step(1.-dens,r)*smoothstep(.42,.10,length(f))*pow(max(0.,dot(n,normalize(vec3(v.x*1.4,v.y*1.4,v.z)))),18.);}
float curve(vec4 k,float a){float u=(a-.04475)/.02178;return k.x+u*(k.y+u*(k.z+u*k.w));}
// 1\u5217\u306E\u7D30\u3044\u6BDB\uFF1A\u6839\u3082\u3068 h=0 \u304B\u3089\u5148 h=len \u3078\u7D30\u304F\u306A\u308B\u3002\u5916\u3078\u884C\u304F\u307B\u3069\u3001\u5916\u3078\u305F\u304A\u308C\u308B
float hairs(float u,float h,float len,float n,float lean){float t=h/len;if(t<0.||t>1.)return 0.;float x=u*n-t*lean*(u+.35),f=abs(fract(x)-.5),w=.20*(1.-t)+.015,e=fwidth(x);return smoothstep(w+e,w-e*.5,f)*step(e,.6);}
`,f0=`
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
`;var sx={nagi:{k:1,r:[.0128,.0138],col:[[.11,.06,.045],[.43,.25,.15],[.85,.62,.36],[1,.85,.62]]},ren:{k:2,r:[.0107,.0115],col:[[.05,.09,.06],[.2,.33,.22],[.56,.7,.4],[.9,.94,.66]]},kaya:{k:3,r:[.0113,.0122],col:[[.08,.05,.1],[.3,.22,.34],[.66,.52,.7],[.92,.8,.94]]}},d0=i=>{let e=sx[i];return{uIr:{value:e?e.k:0},uIrL:{value:new tt},uIrR:{value:new tt(...e?e.r:[1,1])},...Object.fromEntries([0,1,2,3].map(t=>[`uIr${t}`,{value:new ee(...e?e.col[t]:[0,0,0])}]))}},p0="uniform float uIr;uniform vec2 uIrL,uIrR;uniform vec3 uIr0,uIr1,uIr2,uIr3;varying vec2 vEv;",m0="vEv=vec2(dot(bone(vec3(1.,0.,0.),0.),normalize(cameraPosition-vP)),dot(bone(vec3(0.,1.,0.),0.),normalize(cameraPosition-vP)));",g0=`if(eye>.5&&vGw>.1&&uIr>.5){vec2 e0=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/uIrR,e=e0+clamp(-vEv*.42,-.28,.28)*max(0.,1.-dot(e0,e0)),h=e0-uIrL;float r=length(e),re=length(e0),an=atan(e.y,e.x),w=0.;vec3 dk=uIr0,md=uIr1,lt=uIr2,gw=uIr3,g;
 #define DOT(c,rx,ry) smoothstep(1.08,.92,length((h-(c))/vec2(rx,ry)))
 if(uIr<1.5){g=mix(lt,dk,smoothstep(-.65,.45,e.y));g=mix(g,gw,.28*pow(.5+.5*sin(an*30.),3.)*smoothstep(.36,.55,r)*smoothstep(.85,.6,r)*smoothstep(.3,-.2,e.y));g=mix(g,dk,smoothstep(.40,.32,length(e-vec2(0.,.06))));g=mix(g,gw,smoothstep(.13,.07,abs(length(e-vec2(0.,-.02))-.64))*smoothstep(-.12,-.46,e.y));w=max(max(DOT(vec2(-.36,.38),.22,.27),DOT(vec2(.38,-.30),.11,.11)),max(DOT(vec2(.54,-.04),.065,.065),DOT(vec2(.18,-.52),.055,.055)));}
 else if(uIr<2.5){g=mix(lt,md,smoothstep(-.3,.6,e.y));g=mix(g,gw,pow(.5+.5*cos(an*14.),5.)*smoothstep(.24,.34,r)*smoothstep(.80,.50,r));g=mix(g,gw,.9*smoothstep(.55,.1,length((e-vec2(0.,-.55))/vec2(1.5,1.))));g=mix(g,dk,smoothstep(.29,.22,r));w=max(DOT(vec2(-.36,.38),.20,.20),DOT(vec2(.38,-.32),.12,.12));}
 else{g=mix(md*.85,dk,smoothstep(-.3,.25,e.y));g=mix(g,lt,.5*smoothstep(.5,.1,length((e-vec2(0.,-.6))/vec2(1.3,1.))));g=mix(g,dk,smoothstep(.38,.31,r));w=DOT(vec2(-.28,.16),.26,.085);}
 float rg=smoothstep(.28,.45,r)*smoothstep(.95,.62,r);g*=1.+(.16*sin(an*23.+r*9.)+.10*sin(an*57.-r*17.))*rg;g+=gw*(uIr<1.5?.24:uIr<2.5?.14:.30)*rg*smoothstep(.1,.9,dot(e/max(r,.001),normalize(vec2(.4,-.45))));
 g=mix(g,dk,smoothstep(.80,.93,re));b=mix(g,vec3(1.),w);}
`,v0=`if(eye>.5&&uIr>.5&&(vGw<.06||vGw>.1)){float ir=step(.1,vGw),ex=abs(abs(vH.x)-.0411),yo=uFold.x>0.?curve(uFold,abs(vH.x)):1.4545;c*=mix(vec3(1.),vec3(.66,.62,.76),smoothstep(-.0095,-.0005,vH.y-yo)*.75);c*=mix(vec3(1.),vec3(.82,.78,.84),(1.-ir)*smoothstep(.0105,.0215,ex));if(uLow.x>0.)c+=vec3(.20,.17,.16)*exp(-pow((vH.y-curve(uLow,abs(vH.x))-.0011)/.0006,2.))*smoothstep(.017,.006,ex);}
`;var _0={nagi:{lipY:1.37992,mouthW:.01187,bow:12.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],low:[1.42894,89e-5,.01117,.00239],seam:[1.43165,.00185,.00385,.00109],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.37527,mouthW:.01194,bow:10.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.45251,23e-5,-.00821,.00237],low:[1.43261,.00151,.00852,.00153],seam:[1.43462,.00192,.00308,8e-4],tip:"#d08a4e",shine:"#f3cfa6",cast:"#4a2b22",nape:0},kaya:{lipY:1.37794,mouthW:.0109,bow:8.3,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,gap:0,fold:[1.45217,78e-5,-.0073,.00216],low:[1.43186,.0019,.00729,.0015],seam:[1.434,.0026,.00248,66e-5],tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},rx={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},ax={ren:{bare:{cheek:["#eaa294",.1],lip:["#cf7a70",.5]},day:{cheek:["#e8937f",.17]}}},M0=i=>!!_0[i]&&!Fs,Xi=i=>new ee(...[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255)),ch=([i,e])=>{let t=Xi(i);return new Ge(t.x,t.y,t.z,e)};function gl(i,e,t){let n={...rx[t],...(ax[e]||{})[t]||{}};i.uLipC.value.copy(ch(n.lip)),i.uChk.value.copy(ch(n.cheek)),i.uLid.value.copy(ch(n.lid)),lh(i,{})}function b0(i,e,t={}){gl(i,e,"bare"),lh(i,t)}var w0=c0,Ir={fair:{name:"\u3059\u304D\u3068\u304A\u308B\u767D",tone:"#fcebe2",sh:[.99,1,1.03],dew:1.2,mark:[0,0,.12]},rose:{name:"\u8D64\u307F\u306E\u767D",tone:"#fbdcd6",sh:[1,.98,1.01],dew:1,mark:[0,0,.3]},base:{name:"\u307E\u3093\u4E2D\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f9e0d4",sh:[1,1,1],dew:1,mark:[0,0,0]},warm:{name:"\u9EC4\u307F\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f3d2b8",sh:[1.02,.99,.97],dew:.8,mark:[0,0,0]},peach:{name:"\u3064\u3084\u306E\u3042\u308B\u6843\u8272",tone:"#f8d3c2",sh:[1.02,.98,.99],dew:2.2,mark:[0,0,.22]},freckle:{name:"\u305D\u3070\u304B\u3059",tone:"#f8dac8",sh:[1.01,.99,.98],dew:.7,mark:[.15,1.1,.12]},mole:{name:"\u307B\u304F\u308D",tone:"#f8dfd0",sh:[1,.99,1],dew:1,mark:[0,0,.05],mole:[.0405,1.4275,-.0205,1.3775]},tan:{name:"\u590F\u306E\u65E5\u3084\u3051",tone:"#f2cfb8",sh:[.99,.98,.97],dew:1.1,mark:[1,.3,.16]},olive:{name:"\u30AA\u30EA\u30FC\u30D6",tone:"#dfbd97",sh:[1.02,1,.94],dew:.7,mark:[0,0,0]},wheat:{name:"\u3055\u3089\u3055\u3089\u306E\u5C0F\u9EA6\u8272",tone:"#d6a47f",sh:[.99,.98,.98],dew:.1,mark:[0,0,.04]},deep:{name:"\u3064\u3084\u306E\u3042\u308B\u6FC3\u3044\u5C0F\u9EA6\u8272",tone:"#bd8563",sh:[.95,.97,1],dew:1.8,mark:[0,0,0]},brown:{name:"\u6DF1\u3044\u8336",tone:"#8d5b44",sh:[.92,.95,1.02],dew:2,mark:[0,0,0]}},ox={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#f8dccb",mark:[.2,0,.02]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function fh(i,e,t){let n=Ir[t]||ox[e]||Ir.base,s=Xi(n.tone),r=Xi(Ir.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,n.dew==null?1:n.dew),i.uSkSh.value.set(...n.sh||[1,1,1]),i.uMole.value.set(...n.mole||[9,9,9,9])}var ml={none:{name:"\u3064\u3051\u306A\u3044",k:0},brown:{name:"\u306A\u3058\u3080\u8336",ring:"#24140f",mid:"#7a4a2c",lit:"#c98d58",edge:[.5,.12],ray:[0,0],size:1.02,k:.9},rim:{name:"\u9ED2\u3075\u3061",ring:"#120d12",mid:"#6b4230",lit:"#d39a63",edge:[1,.24],ray:[0,0],size:1.06,k:.9},honey:{name:"\u306F\u3061\u307F\u3064",ring:"#5a2f12",mid:"#c98426",lit:"#ffd977",in:["#8a4a18",.5],edge:[.35,.1],ray:[.5,1],size:1.02,k:1},hazel:{name:"\u30D8\u30FC\u30BC\u30EB",ring:"#2b2a18",mid:"#77803c",lit:"#cfcf86",in:["#a4602a",.9],edge:[.6,.13],ray:[.4,1],size:1.02,k:1},green:{name:"\u7070\u307F\u306E\u7DD1",ring:"#16302b",mid:"#5b8f7c",lit:"#c3e2cb",in:["#8a7a4a",.5],edge:[.7,.14],ray:[.45,1],size:1.03,k:1},gray:{name:"\u30B0\u30EC\u30FC",ring:"#23262e",mid:"#7d8894",lit:"#d8e0e6",in:["#6e5a4e",.45],edge:[.75,.15],ray:[.35,1],size:1.03,k:1},blue:{name:"\u96E8\u306E\u9752",ring:"#14284a",mid:"#4a86b8",lit:"#b5e2f4",edge:[.8,.14],ray:[.5,1],size:1.03,k:1},aqua:{name:"\u6C34\u8272",ring:"#0f4a5a",mid:"#3fb3bd",lit:"#c6f7ee",in:["#e2e08c",.45],edge:[.6,.12],ray:[.7,2],size:1.04,k:1},violet:{name:"\u3059\u307F\u308C",ring:"#2a1a4a",mid:"#8468b4",lit:"#dccbf4",edge:[.8,.15],ray:[.6,2],size:1.04,k:1},pink:{name:"\u3055\u304F\u3089\u8336",ring:"#4a1f28",mid:"#b56a72",lit:"#ffd0c8",in:["#8a4a36",.6],edge:[.55,.13],ray:[.5,3],size:1.04,k:1},gold:{name:"\u4E8C\u8272\u306E\u91D1\u3068\u9752",ring:"#132b4c",mid:"#3d7fae",lit:"#aee0f0",in:["#f0b43c",1],edge:[.9,.16],ray:[.8,1],size:1.05,k:1}};function dh(i,e){let t=ml[e]||ml.none,n=s=>Xi(s||"#000000");i.uLn0.value.set(...n(t.ring),t.k),i.uLn1.value.set(...n(t.mid),(t.size||1)-1),i.uLn2.value.set(...n(t.lit),(t.edge||[0])[0]),i.uLn3.value.set(...n((t.in||[])[0]),(t.in||[0,0])[1]),i.uLn4.value.set((t.edge||[0,.1])[1],...t.ray||[0,0],0)}var A0=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,hh=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],uh=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],x0=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],y0=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],lx=i=>i.toFixed(4),Os=(i,e,t,n)=>`const vec${n-t} ${i}[${e.length}]=vec${n-t}[${e.length}](${e.map(s=>`vec${n-t}(${s.slice(t,n).map(lx).join(",")})`).join(",")});`,cx=`${Os("LA",hh,0,3)}${Os("LB",hh,3,6)}${Os("RA",uh,0,3)}${Os("RB",uh,3,6)}${Os("FO",x0,0,4)}${Os("PA",y0,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${hh.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${uh.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${x0.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${y0.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,hx=`${Gi}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uBow,uFull,uGap,uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;${h0}${p0}varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${A0}
${cx}
float gs(float x,float w){x/=w;return exp(-x*x);}
${u0}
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
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*(1.-step(.001,uLidO.a))*smoothstep(1.,.2,dot(e,e)));${f0}}}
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
${g0}if(eye>.5&&vGw>.1&&uLn0.a>0.){ // \u30AB\u30E9\u30FC\u30B3\u30F3\u30BF\u30AF\u30C8\uFF1A\u3082\u3068\u306E\u7D75\u306E\u660E\u308B\u3055\u3092\u3001\u30EC\u30F3\u30BA\u306E\u8272\u306B\u304A\u304D\u304B\u3048\u308B
 vec2 e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x),lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.62,.80,min(b.r,min(b.g,b.b))),pu=smoothstep(.36,.42,length(e*vec2(1.05,.88)-vec2(0.,.02)));
 vec3 g=mix(uLn0.rgb,uLn1.rgb,smoothstep(.10,.42,lu));g=mix(g,uLn2.rgb,smoothstep(.42,.82,lu));g=mix(g,uLn3.rgb*(.55+.9*lu),uLn3.a*smoothstep(.72,.40,r));
 float w=uLn4.z<1.5?pow(.5+.5*sin(an*26.+2.*sin(an*7.)),2.)*smoothstep(.40,.62,r):uLn4.z<2.5?smoothstep(.10,-.02,abs(r-(.60+.13*abs(sin(an*4.))))-.03):smoothstep(.30,.12,length(vec2(fract(an*2.8648)-.5,(r-.70)*5.)));
 g=mix(g,uLn2.rgb*(.55+.6*lu),uLn4.y*w*.55*smoothstep(1.,.8,r)*(1.-.7*smoothstep(.0,.6,e.y)));g=mix(g,uLn0.rgb,uLn2.a*smoothstep(1.-uLn4.x*1.8,1.-uLn4.x*.5,r));b=mix(b,g,uLn0.a*(1.-wh)*pu);}
if(vGw>.06&&vGw<.1)b=vH.y>1.4650?mix(b,uBrowC.rgb,uBrowC.a):mix(b,uLine.rgb,uLine.a);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
${v0}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function S0(i,e,t,n,s,r=.5){let a=_0[i],o={...l0(),...d0(i),uLow:{value:new Ge(...a.low||[0,0,0,0])},uFold:{value:new Ge(...a.fold||[0,0,0,0])},uSeam:{value:new Ge(...a.seam||[0,0,0,0])},uGap:{value:a.gap??1},uOpen:{value:0},uSmile:{value:0},uBow:{value:a.bow??6},uFull:{value:a.full??1},uGrip:{value:0},uFig:a0(i),uCast:{value:Xi(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new ee(1,1,1)},uSkSh:{value:new ee(1,1,1)},uMole:{value:new Ge(9,9,9,9)},uMark:{value:new Ge},uLn0:{value:new Ge},uLn1:{value:new Ge},uLn2:{value:new Ge},uLn3:{value:new Ge},uLn4:{value:new Ge(.1,0,0,0)},uTip:{value:Xi(a.tip)},uShine:{value:Xi(a.shine)},uGaze:{value:new ee},uFace:{value:new Ge},uLipC:{value:new Ge},uChk:{value:new Ge},uLid:{value:new Ge},uAtF:{value:new Ge(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};gl(o,i,"bare"),fh(o,i),dh(o,"none");let c=`uniform float uSmile;uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);{float cm1=exp(-dot(m/.0075,m/.0075));o.y+=cm1*(uSmile*.0042-uFace.w*.0034);o.x+=s*cm1*uSmile*.0014;o.z-=cm1*uSmile*.0008;}return o*${s.toFixed(4)};}uniform vec4 uLineS;vec3 wing(){if(glow<.07||glow>.1||uLineS.x<.001)return vec3(0.);vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471);float k=max(0.,abs(q.x)-.0672);return q.y>1.4640?vec3(0.):vec3(sign(q.x)*.95,.62,-.75)*k*uLineS.x*${s.toFixed(4)};}
`,l=m=>m.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+wing()+(");return{mat:new St({uniforms:Object.assign({},e.uniforms,Pt,t,o),side:Et,fragmentShader:hx,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;varying vec2 vEv;`+T0(l(e.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${(a.lipY+.0018).toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`).replace(/\}\s*$/,m0+"}")}),U:o}}var ux=pl+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,T0=i=>i.replace("vec3 place(){",ux+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function E0(i,e){let t=i.attributes.glow,n=[];for(let a=0;a<t.count;a+=3){let o=t.getX(a);o>.06&&o<.1&&n.push(a,a+1,a+2)}let s=new Ot;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new At(s,new St({uniforms:e.mat.uniforms,side:Et,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+e.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+e.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function C0(i,e,t,n=1,s={}){let r=i.material,a=new At(i.geometry,new St({side:Tt,uniforms:Object.assign({},r.uniforms,Pt,e,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+T0(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${t.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${Gi}${A0}uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;if(vT<0.&&vH.z>.04&&(abs(vH.x)<.021&&abs(vH.y-1.380)<.013||abs(abs(vH.x)-.041)<.0245&&abs(vH.y-1.441)<.0135))discard;${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var D0=window.LightJoints,ph=window.LightGait,ks=window.LightStride,fx=window.LightStand,vl=window.LightWeight,Yi=window.LightPeople,xh=window.TriCore,Bn=window.TriBike,Dr=window.TriSwim,Br=window.TriBody,wn=window.TriMuscle,dx={...Nf,...Xf},px={...Uf,...Yf},mx={...Of,...qf},{clamp:tn,mix:_l,ss:mh,soft:D2,sub:Fr,add:gh,len:xl,reach:gx,norm:R0,lerp:L0}=xh,vx={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Wf},P0=[["L","left",1],["R","right",-1]],vh=(i,e,t)=>{if(t<=0)return i;if(t>=1)return e;let n={};for(let s in e){let r=i[s],a=e[s];n[s]=r==null?a:typeof a=="number"?_l(r,a,t):a.map((o,c)=>_l(r[c],o,t))}return n};Yi.TABLE.asa=Yi.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in ol)Yi.TABLE[i]={body:{...ol[i]},...Vf[i]},Br.MADE[i]=Gf[i];var yh=i=>Object.assign({},Yi.get(i,"body"),Br.BASE,Br.MADE[i]);function I0(i,e){let t=Object.assign(yh(i),e||{});return Object.assign(Yi.TABLE[i].body,t,Br.girths(t)),Br.body(t)}async function F0(i){let e=await Pf(i),t={};for(let n of e.ids)t[n]=I0(n);return{ids:e.ids,body:n=>t[n],flesh:yh,shape:(n,s)=>t[n]=I0(n,s),make:n=>wx(e,n,t[n])}}var xx=(i,e,t,n,s,r)=>{if(!ll[i])return fx.joints(i==="asa"?"rina":i,e,t,n);let a=Yi.sway(r&&nh[i]?Object.assign({},ll[i],nh[i]):ll[i],i,n),o=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*t],br:.25*t});if(s){let c=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,l=s.f.shrug;o.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*l],o.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],o.pdrop=a.pdrop*(1+.25*c),o.hy=a.hy+s.hx,o.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let d of r?["aL","fL"]:["aL","aR","fL","fR"])o[d]=[a[d][0]*(1+.05*s.breath-.35*l),a[d][1],a[d][2]+.012*c+(d[0]==="f"?.12:.05)*l]}return D0.joints({q:o,yaw:e,bank:0},[0,0,0])},yx=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,_x=`${Gi}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Fs?"":`{${yx}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,yl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],Mx=i=>{i=tn(i,2,6.5);let e=0;for(;e<yl.length-2&&i>yl[e+1][0];)e++;let[t,n]=yl[e],[s,r]=yl[e+1];return Math.min(1,_l(n,r,(i-t)/(s-t))/ks.stepLen(i))},bx=i=>(i.aR=R0(L0(i.aR,[-.34,-.9,-.26],.68)),i.fR=R0(L0(i.fR,[-.16,-.3,.94],.68)),i);function wx(i,e,t){let n=i.make(e),s=n.h,r=new Jt,a=new Float32Array(wn.N*2),o={uInk:{value:new at(1,1,1)},uBg:Pt.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new at(1,.36,.12)},uAct:{value:a}},c=yh(e),l=n.body.geometry.toNonIndexed(),d=l.attributes.position,m=d.count,u=l.attributes.si.array,g=l.attributes.sw.array,x=l.attributes.normal.array,T=l.attributes.mu.array,y=n.U.uLo.value,h=n.U.uSz.value,_=new Float32Array(m*3);for(let z=0;z<m;z++){let K=0;for(let fe=1;fe<4;fe++)g[z*4+fe]>g[z*4+K]&&(K=fe);let ie=y.x+d.getX(z)*h.x,re=y.y+d.getY(z)*h.y,Y=y.z+d.getZ(z)*h.z,se=l.attributes.sway.array[z]>0,[Q,ne]=se?[0,0]:wn.where(ie,re,Y,x[z*3+2]/127,x[z*3+1]/127,qn[u[z*4+K]]);_[z*3]=z%3,_[z*3+1]=Q+(ie<0?wn.N:0),_[z*3+2]=ne,Q===8&&ne>0&&(T[z*4]=(ie>0?0:4)+3,T[z*4+1]=Math.round(ne*127))}l.setAttribute("cm",new Ct(_,3)),l.deleteAttribute("line");let S=n.body.material,A=M0(e)?S0(e,S,o,wn.N*2,Bs[e]||.9,tn(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,L=A?A.mat:new St({uniforms:Object.assign({},S.uniforms,Pt,o),side:Et,fragmentShader:_x,vertexShader:`attribute vec3 cm;uniform float uAct[${wn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Bs[e]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Bs[e]?".036":".055")+",q.z)*step("+(Bs[e]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),b=new At(l,L);b.frustumCulled=!1,r.add(b),A&&r.add(C0(n.line,{},Bs[e]||.9,A.U.uNape.value,A.U),E0(l,A));let p=A?r0(e,e.charCodeAt(0)+e.length):null,w={color:new at(1,1,1)},B=new Vo(Jf);r.add(B.mesh),B.mesh.visible=!1;let f=new at,v=ph.create({},s),M=ks.create(dx[e]||{},s),R=vl.create(vx[e],Yi.get(e,"wear")),D=wn.create(),C=Bn.create(px[e],s),P=Dr.create(mx[e],s),N=M.st.len||1;ks.stand(M,0),ks.go(M);let G=0,H=2,X="",Z=0,O={k:0},F=new ee,k=z=>n.bone(z,F).toArray(),V=(z,K,ie)=>D0.joints({q:z,yaw:K,lo:z.lo,bank:-(ie||0)},[0,0,0]),j=ol[e]?3:2;function J(z,K,ie,re){let Y=gh(K,z.hiL.map((ne,fe)=>(ne+z.hiR[fe])/2*s)),se={dt:0,bb:ie.bb,wind:ie.wind,lid:ie.lid,blink:ie.blink,smile:ie.smile},Q=K;for(let ne=0,fe=re?j:1;ne<fe;ne++){n.set(z,Q,se);let be=k("leftUpperLeg"),ue=k("rightUpperLeg");if(Q=Q.map((Ee,ge)=>Ee+Y[ge]-(be[ge]+ue[ge])/2),re)for(let[Ee,ge]of P0){let Te=k(ge+"UpperArm"),He=k(ge+"LowerArm"),Oe=k(ge+"Hand"),W=Y.map((de,xe)=>de-(be[xe]+ue[xe])/2),Pe=gh(Te,W),Ve=Fr(z["el"+Ee],z["sh"+Ee]),[je,Ce]=gx(Pe,re[Ee],xl(Fr(He,Te)),xl(Fr(Oe,He)),Ve);z["el"+Ee]=gh(z["sh"+Ee],je,.25),z["fd"+Ee]=Ce}}return n.set(z,Q,ie),Q}{let z=[0,1].map(K=>{let ie=Bn.create({},s);for(let fe=0;fe<90;fe++)Bn.step(ie,{v:9,lean:K},.05);let re=Bn.body(ie,Bn.pose(ie),{unit:1,at:[0,0,0]});J(re,[0,0,0],{dt:0});let Y=k("leftUpperArm"),se=k("rightUpperArm"),Q=k("leftLowerArm"),ne=k("leftHand");return{sh:[(Y[0]-se[0])/2/s,((Y[1]+se[1])/2-Bn.GEOM.bb)/s,(Y[2]+se[2])/2/s],ua:xl(Fr(Q,Y))/s,fa:xl(Fr(ne,Q))/s}});Bn.tune(C,z[0].sh,z[1].sh,z[0].ua,z[0].fa)}return{id:e,root:r,look:o,bikeMat:w,dressy:!!A,makeup:z=>A&&gl(A.U,e,z),skin:z=>A&&fh(A.U,e,z),lens:z=>A&&dh(A.U,z),cosme:z=>A&&b0(A.U,e,z),care:z=>A&&w0(A.U,z),body:t,act:D.act,bike:C,run:M,get hit(){return X},get stroke(){return P.ph},head:()=>n.bone("head"),bone:z=>n.bone(z),set(z,K,ie){X="";let re=z.yaw,Y=Math.sin(re),se=Math.cos(re),Q=[z.x,z.y,z.z];G+=((z.air?1:0)-G)*(1-Math.exp(-ie/.07)),(H-=ie)<-.14&&(H=2+Math.random()*3);let ne={dt:ie,wind:[0,0,0],blink:H<0?1:0,lid:H<0?1:0,smile:z.joy?.7:.15,mouth:0,ef:0};if(B.mesh.visible=z.mode==="bike"&&!z.ride,p){let fe=null;if(z.look){let He=n.bone("head",F),Oe=z.look[0]-He.x,W=z.look[1]-He.y-.06,Pe=z.look[2]-He.z,Ve=Math.atan2(Oe*Math.cos(re)-Pe*Math.sin(re),Oe*Math.sin(re)+Pe*Math.cos(re));fe=[tn(Ve,-.95,.95),tn(Math.atan2(W,Math.hypot(Oe,Pe)),-.4,.4)]}let be=p.step(ie,z.feel,fe,z.v>.5?1:0),ue=be.f,Ee=A.U;ne.blink=ne.lid=Math.max(be.blink,.42*ue.squint);{let He=Math.max(be.smile,z.joy?.85:0),Oe=tn((He-.45)/.35,0,1),W=Oe*Oe*(3-2*Oe);Ee.uSmile.value=He*(1-W)*1.5,ne.smile=He*W}ne.bb=be.breath*1.1;let ge=tn((be.x-be.hx)*1.5,-1,1),Te=tn((be.y-be.hy)*2.4,-1,1);Ee.uGrip.value=z.hold?1:0;{let He=.02+.09*ue.sad;Ee.uIrL.value.set(He*Math.sin(K*1.1),.5*He*Math.cos(K*1.7))}Ee.uOpen.value=tn(ne.smile*4,0,1),Ee.uGaze.value.set(.0046*ge,.003*Te,-.007*tn(ne.blink*2-1,0,1)),Ee.uFace.value.set(ue.brow-.35*ue.squint+.06*be.breath,ue.knit+.3*ue.squint,ue.squint+.5*ne.smile,ue.sad)}if(z.ride){let fe=z.go||0;ne.wind=[-Y*fe*.035,.012*fe,-se*fe*.035],z.ride.kind==="scooter"?J(e0(xh,s,z),Q,ne,z.ride.hands):J(t0(xh,s,z),Q,ne),wn.rest(D,ie)}else if(z.mode==="bike"){let fe=Math.tan(tn(z.tilt||0,-1,1)),be=!z.coast&&!z.air&&!z.dash&&fe>(O.k>.5?.04:.08)&&z.v<9&&z.v>.8?1:0;O.k=be,Bn.step(C,{v:z.v,lean:z.dash?1:0,stand:be,coast:z.coast,air:z.air},ie);let ue=Bn.pose(C),Ee={yaw:re,bank:z.bank||0,slope:fe},ge=Bn.body(C,ue,{unit:1,at:[0,0,0],...Ee}),Te=Bn.parts(C,{at:Q,...Ee});ne.wind=[-Y*z.v*.035,.012*z.v,-se*z.v*.035],J(ge,Q,ne,{L:Te.wristL,R:Te.wristR}),wn.rest(D,ie);let He=w.color.getRGB(f,Xt).toArray(),Oe=o.uInk.value.toArray();B.begin(),jf(B,Te,0,He,Oe.map((W,Pe)=>_l(W,He[Pe],.45)),!Fs),B.end()}else if(z.mode==="swim"){let fe=Math.sin(K*1.7)*.05;z.dash&&!P.one&&P.push<.6&&Dr.pull(P),Dr.step(P,{v:z.v,under:z.surf?0:1,push:z.dash?1:tn(z.v/3.4,0,.85)},ie);let be=mh(P.sp),ue=Dr.body(P,Dr.pose(P,{}),{unit:1,at:[0,0,0],yaw:re,pitch:z.pitch||0,bank:z.bank||0});P.hit&&z.surf&&(X=P.hit),ne.wind=[-Y*z.v*.05+se*fe,.07*(1-be)-(z.vy||0)*.05,-se*z.v*.05-Y*fe],J(ue,Q,ne),wn.rest(D,ie)}else{let fe=z.v,be=mh((fe-1.9)/.9),ue=ie?(fe-Z)/ie:0;Z=fe,ph.step(v,Math.min(fe,2.4),ie,z.slope||0),M.st.len=N*Mx(Math.max(fe,2.2)),ks.step(M,{v:Math.max(fe,2.2),a:tn(z.acc==null?ue:z.acc,-5,5),slope:z.slope||0},ie),!z.air&&fe>.4&&(X=fe>2.2?M.hit:v.hit);let Ee=z.hold?bx:Oe=>Oe,ge=be<1?V(Ee(ph.pose(v,Math.sin(K*1.7)*.4)),re):null;if(be>0){let Oe=ks.pose(M,{dig:tn((fe-4.5)/3.5,0,.55)});z.air&&(M.load=0),vl.body(R,M,Oe,ie);let W=V(Ee(Oe),re,z.bank);ge=ge?vh(ge,W,be):W}let Te=tn(1-fe/.5,0,1);Te>0&&(ge=vh(ge,xx(e,re,Math.sin(K*1.7),K,p,z.hold),Te)),G>.01&&(ge=vh(ge,V(ul(z.vy||0,K),re),mh(G))),z.air||be<=0?wn.rest(D,ie):wn.step(D,M,ie,{acc:z.acc||0,slope:z.slope||0});let He=M.v;M.v=fe/s,vl.soft(R,M,ge,re,ie),M.v=He,P0.forEach(([Oe],W)=>{let Pe=D.act[Oe],Ve=R.mu,je=vl.P.bulge;Ve[W*4][0]=je[0]*Pe[1]*c.muL,Ve[W*4+1][0]=je[1]*Pe[2]*c.muL,Ve[W*4+2][0]=je[2]*Pe[3]*c.muL,Ve[W*4+3][0]=.006*Pe[8]*c.muU}),ne.weight=R,n.set(ge,Q,ne)}this.lid=ne.lid,a.set(D.act.L,0),a.set(D.act.R,wn.N)}}}var Ax={none:0,poplin:1,jersey:2,linen:3,denim:4,rib:5,organza:6,tights:7,skin:8,leather:9,rubber:10,wood:11,mesh:12,seer:13},Sx=`${pl}attribute vec4 si,sw;attribute vec3 ex;uniform vec4 uB[66];uniform vec4 uBr;uniform vec3 uLo,uSz,uAt,uSway,uHip;uniform vec4 uStick;uniform vec3 uAim;uniform vec3 uGrip,uHang[2],uJ[6],uArm[6];uniform float uSink,uDent,uH,uGrow,uPad,uEdge,uCape;uniform vec2 uLift,uSheet,uTuck,uDrape;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY,vS;uniform float uDen;
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
float kick(int i){vec2 s=uJ[i+2].xz-uJ[i+1].xz;float l=length(s);return smoothstep(.17,.34,l)*smoothstep(.12,.3,dot(uJ[i+2].xz-uHip.xz,s/max(l,.01)));}
vec3 legAt(int i,float y){vec3 a=uJ[i],k=uJ[i+1],n=mix(uJ[i+2],k,.5*kick(i));return y>k.y?mix(k,a,clamp((y-k.y)/max(.02,a.y-k.y),0.,1.)):mix(k,n,clamp((k.y-y)/max(.02,k.y-n.y),0.,1.));}
// \u9577\u3044\u3059\u305D\uFF1A\u4E21\u811A\u3092\u3064\u3064\u3080\u8F2A\u3088\u308A\u5185\u304C\u308F\u3078\u306F\u5165\u3089\u306A\u3044\u3002\u811A\u304C\u524D\u3078\u51FA\u308B\u3068\u3001\u5E03\u306F\u4E21\u811A\u306E\u3042\u3044\u3060\u306B\u3082\u5F35\u308B
float reach(vec2 c,vec2 d,float y){float need=0.,t=mix(.066,.094,smoothstep(.35,.8,y))+uPad;
  for(int i=0;i<6;i+=3){vec3 q=legAt(i,y),g=uJ[i+1]-uJ[i],k=uJ[i+1];float up=max(.3,-g.y/length(g));vec2 e=g.xz/max(.02,length(g.xz));/* \u3082\u3082\u304C\u524D\u3078\u4E0A\u304C\u308B\u3068\u3001\u540C\u3058\u9AD8\u3055\u3067\u5207\u3063\u305F\u592A\u3055\u306F\u3001\u524D\u3078\u306E\u3073\u308B */
    need=max(need,dot(q.xz-c,d)+t*(1.+(min(1./up,uDrape.x)-1.)*max(0.,dot(d,e))*smoothstep(0.,.12,y-k.y)));/* \u3072\u3056\u304B\u3089\u4E0B\u306F\u3001\u3059\u306D\u306B\u5F35\u308A\u3064\u304B\u305A\u3001\u3072\u3056\u304B\u3089\u305F\u308C\u308B */if(y<k.y)need=max(need,dot(k.xz-c,d)+t-(k.y-y)*.5);}return need;}
vec3 drape(vec3 p,float w,vec3 sw){vec2 c=uHip.xz,d=p.xz-c;float r=length(d);d/=max(r,.001);/* \u8170\u304C\u4E0B\u304C\u3063\u305F\u5206\u3060\u3051\u3001\u3059\u305D\u3082\u4E0A\u3052\u3066\u3001\u5730\u9762\u306B\u3082\u3050\u3089\u305B\u306A\u3044\u3002\u6A2A\u306B\u5E83\u304C\u3063\u305F\u5206\u3082\u4E0A\u304C\u308B */
  float y=p.y<uHip.y?uHip.y+(p.y-uHip.y)*mix(1.,clamp(uHip.y/.868,.6,1.),w*uDrape.y):p.y;y+=min(.12,max(0.,reach(c,d,y)-r)*.4)*w*uDrape.y*smoothstep(uHip.y+.01,uHip.y-.17,p.y);float need=reach(c,d,y),k=.03,h=clamp(.5+.5*(r-need)/k,0.,1.);r=mix(r,mix(need,r,h)+k*h*(1.-h),w);/* \u98A8\u3067\u5F8C\u308D\u3078\u6D41\u308C\u3066\u3082\u3001\u811A\u3088\u308A\u5185\u304C\u308F\u3078\u306F\u5165\u3089\u306A\u3044 */float back=dot(sw.xz,d);r+=w*max(0.,-back-max(0.,r-need-.012));vec3 o=vec3(c.x+d.x*r,y,c.y+d.y*r)+sw;
  // \u3051\u308A\u4E0A\u3052\u305F\u3059\u306D\uFF1A\u5E03\u306F\u3059\u306D\u306E\u4E0A\u306B\u306E\u308A\u3001\u3059\u305D\u306E\u5148\u304B\u3089\u8DB3\u304C\u51FA\u308B\uFF08\u5E03\u3092\u7A81\u304D\u306C\u3051\u306A\u3044\uFF09
  for(int i=0;i<6;i+=3){float g=kick(i);if(g<.01)continue;vec3 a=uJ[i+1],s=normalize(uJ[i+2]-a);vec2 e=normalize(s.xz);float dn=a.y-p.y,sd=(p.x-a.x)*e.y-(p.z-a.z)*e.x,m=g*w*smoothstep(.04,.2,dot(p.xz-c,e))*(1.-smoothstep(.05,.26,abs(sd)))*smoothstep(-.12,.04,dn);if(m<.001)continue;vec3 up=normalize(vec3(0.,1.,0.)-s*s.y);o=mix(o,a+s*max(dn,0.)+up*(.075-sd*sd*3.)+vec3(e.y,0.,-e.x)*sd,m);}
  return o;}
// \u524D\u8155\u304C\u3001\u3069\u308C\u3060\u3051\u6C34\u5E73\u304B\uFF08\u4E0B\u308D\u3057\u3066\u3044\u308B\u6642\u306F0\uFF09
float up(int i){vec3 s=uArm[i+2]-uArm[i+1];return smoothstep(.2,.5,1.+s.y/max(.02,length(s)));}
// \u30B9\u30AB\u30FC\u30C8\u306B\u5165\u308C\u308B\u3059\u305D\uFF1AuTuck\uFF1D(\u9AD8\u3055, \u3069\u308C\u3060\u3051\u7D30\u304F\u3059\u308B\u304B)\u3002\u305D\u306E\u4E0A\u3067\u5E03\u304C\u5C11\u3057\u3075\u304F\u3089\u3080
vec3 put(vec3 q){if(uTuck.y>0.){vec2 c=vec2(0.,.004);q.xz=c+(q.xz-c)*(1.-uTuck.y*smoothstep(uTuck.x+.075,uTuck.x+.004,q.y));}float hg=ex.z*.4;q.y+=hg;float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(q.y-1.13)/.105,b1=(q.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,q.z);q.x*=1.+tw*uBr.x*rb;q.z+=tw*((q.z-.005)*uBr.y*rb+fr*uBr.z*be);q.y+=tw*uBr.w*smoothstep(1.08,1.26,q.y);}
  vec3 p=bone(uCape>0.||uStick.w>.5?q:fig(q),1.);if(hg>.001)p+=uHang[q.x>0.?0:1]*hg;vec3 sw=uSway*(ex.y*ex.y);if(ex.x>.004)p=drape(p,ex.x,sw);else p+=sw;
  // \u30B1\u30FC\u30D7\uFF1A\u8155\u306E\u4E0A\u306B\u306E\u3063\u3066\u3001\u8155\u306E\u5148\u304B\u3089\u305F\u308C\u308B\uFF08\u8155\u304C\u5E03\u3092\u7A81\u304D\u306C\u3051\u306A\u3044\uFF09
  if(uCape>0.){vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y)),d=p.xz-c;float r=length(d),r0=r,need=0.;d/=max(r,.001);
    // \u524D\u3084\u5F8C\u308D\u3078\u51FA\u3057\u305F\u624B\uFF1A\u3059\u305D\u304C\u524D\u8155\u306E\u4E0A\u306B\u306E\u3063\u3066\u6301\u3061\u4E0A\u304C\u308A\u3001\u624B\u306F\u305D\u306E\u4E0B\u304B\u3089\u51FA\u308B
    for(int i=0;i<6;i+=3){vec3 e=uArm[i+1],m=uArm[i+2]+(uArm[i+2]-e)*.6;vec2 o=m.xz-c;float am=length(o);vec2 u=o/max(am,.001);float ae=dot(e.xz-c,u),t=clamp((r0-ae)/max(.02,am-ae),0.,1.),yt=mix(e.y,m.y,t)+.05,g=0.;for(int k=0;k<4;k++){vec2 x=normalize(mix(mix(e,m,min(t+.12,1.)),m,float(k)/3.).xz-c);float sd=x.x*d.y-x.y*d.x;g=max(g,exp(-sd*sd*6.)*step(0.,dot(x,d)));}g*=smoothstep(0.,.09,am-r0)*up(i);float hc=dot(normalize(vec2(q.x,q.z+.005)),vec2(.7513,.66)),hm=.965-.12*hc-.09*pow(max(0.,hc),5.);/* \u30B1\u30FC\u30D7\u306E\u3059\u305D\u306E\u9AD8\u3055\uFF08hero.mjs \u306E hem \u3068\u540C\u3058\u5F0F\uFF09\u3002\u3075\u3061\u3069\u308A\u306E\u5E45\u306F\u3001\u3061\u3062\u3081\u306A\u3044 */if(p.y<yt)p.y=yt-(yt-p.y)*(1.-.93*g)-.93*g*max(0.,.013-max(0.,q.y-hm));}
    for(int i=0;i<6;i+=3)for(int k=0;k<9;k++){float t=float(k)/5.;vec3 s=k<6?mix(uArm[i],uArm[i+1],t):mix(uArm[i+1],uArm[i+2],t-1.);vec2 o=s.xz-c;float al=dot(o,d),sd=o.x*d.y-o.y*d.x,h=p.y-s.y;if(al<0.)continue;if(k>5)al=min(al,r0+.01+.4*(1.-up(i)));need=max(need,al+uCape-sd*sd*11.-max(0.,h)*.85-max(0.,-h)*.16);}float k=.03,h=clamp(.5+.5*(r-need)/k,0.,1.);r=mix(need,r,h)+k*h*(1.-h)+.006*min(0.,dot(normal.xz,normalize(q.xz)));/* \u6298\u308A\u8FD4\u3057\u306E\u5185\u304C\u308F\u306F\u3001\u5FC5\u305A\u8868\u3088\u308A\u5185 */p.xz=c+d*r;}
  // \u4E0B\u308D\u3057\u305F\u8155\u3068\u624B\u304C\u5F53\u305F\u308B\u6240\u306F\u3001\u5E03\u304C\u5185\u304C\u308F\u3078\u3078\u3053\u3080\uFF08\u8155\u304C\u670D\u306E\u4E2D\u3078\u3001\u3082\u3050\u3063\u3066\u898B\u3048\u306A\u3044\uFF09\u3002\u4E0A\u8155\u306F\u3001\u305D\u3067\u306A\u3057\u306E\u670D\u3060\u3051
  if(uDent>0.&&q.y<1.2&&abs(q.x)<.4&&hg<.001)for(int i=0;i<6;i+=3)for(int j=0;j<2;j++){if(j==0&&uDent<.048)continue;vec3 a=uArm[i+j],b=uArm[i+j+1]-a,o=p-a;float t=clamp(dot(o,b)/dot(b,b),.1,j==0?1.:1.5);float h=max(0.,uDent-length(o-b*t));if(h>0.){vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y))-p.xz;p.xz+=normalize(c)*h;p+=normalize(bone(normal,0.))*min(h,.003);/* \u3059\u305D\u306E\u6298\u308A\u8FD4\u3057\u306F\u3001\u3046\u3089\u3078 */}}
  // \u8155\u304C\u3001\u307E\u308B\u3054\u3068\u670D\u306E\u4E2D\u306B\u5165\u3063\u3066\u3044\u308B\u6642\uFF1A\u305D\u306E\u5411\u304D\u306E\u5E03\u3092\u3001\u8155\u3088\u308A\u5185\u304C\u308F\u307E\u3067\u5F15\u304F
  if(uDent>0.&&q.y<1.2&&abs(q.x)<.4&&hg<.001)for(int i=0;i<6;i+=3){vec3 e=uArm[i+1],w=uArm[i+2],m=w+(w-e)*.42;if(e.y-m.y<.16)continue;float t=clamp((e.y-p.y)/(e.y-m.y),0.,1.);vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y)),d=p.xz-c,o=mix(e,m,t).xz-c;float r=length(d);d/=max(r,.001);float al=dot(o,d);if(al<.06)continue;float side=abs(o.x*d.y-o.y*d.x),lim=max(.07,al-uDent+side*side*24.+max(0.,m.y-p.y)*1.3+max(0.,p.y-e.y)*1.3),h=clamp(.5+.5*(r-lim)/.02,0.,1.);p.xz=c+d*(mix(r,lim+.35*clamp(r-lim,0.,.012),h)-.02*h*(1.-h));/* \u91CD\u306D\u305F\u3048\u308A\u3084\u5E03\u304C\u3001\u540C\u3058\u6240\u307E\u3067\u3078\u3053\u3093\u3067\u6D88\u3048\u306A\u3044\u3088\u3046\u306B\u3001\u539A\u307F\u3092\u5C11\u3057\u6B8B\u3059 */}
  return p;}
void main(){vU=uv;vM=uv*uSheet;vec3 q=uLo+position*uSz+normal*uGrow,p=put(q),n=normalize(bone(uCape>0.?normal:fign(q,normal),0.));if(uStick.w>.5){/* \u624B\u306B\u6301\u3064\u9577\u3044\u7269\uFF1A\u306B\u304E\u308B\u6240\u304B\u3089\u3001uStick \u306E\u5411\u304D\u3078\u307E\u3063\u3059\u3050 */vec3 d=uStick.xyz,a=normalize(cross(uAim,d)),b=cross(d,a);p=uGrip-d*q.y+a*q.x+b*q.z;n=normalize(-d*normal.y+a*normal.x+b*normal.z);}vY=q.y;
  if(ex.x>.004||ex.z>.004||uCape>0.){vec3 a=normalize(abs(normal.y)>.9?cross(normal,vec3(1.,0.,0.)):cross(normal,vec3(0.,1.,0.))),b=cross(normal,a);float ee=mix(.004,.014,ex.x);/* \u9577\u3044\u3059\u305D\u306F\u3001\u5E83\u3081\u306B\u898B\u3066\u3001\u5F71\u306E\u3055\u304B\u3044\u3092\u306A\u3081\u3089\u304B\u306B */vec3 m=cross(put(q+a*ee)-p,put(q+b*ee)-p);float l=length(m);if(l>1e-7){m/=l;float far=smoothstep(.3,.8,ex.x);/* \u5927\u304D\u304F\u6301\u3061\u4E0A\u304C\u3063\u305F\u5E03\u306F\u3001\u9AA8\u306E\u5411\u304D\u304C\u3042\u3066\u306B\u306A\u3089\u306A\u3044\uFF1A\u3044\u307E\u306E\u5E03\u306E\u9762\u306E\u5411\u304D\u3092\u305D\u306E\u307E\u307E\u4F7F\u3046 */n=normalize(mix(n,far<.5&&dot(m,n)<0.?-m:m,mix(.85,1.,far)));}}
  p+=n*.0045*ex.x;/* \u3059\u305D\u306E\u6298\u308A\u8FD4\u3057\u306E\u5185\u3068\u5916\u304C\u3001\u540C\u3058\u5834\u6240\u306B\u91CD\u306A\u3089\u306A\u3044\u3088\u3046\u306B */
  /* \u30B1\u30FC\u30D7\u306E\u5F71\u304C\u3001\u89D2\u3070\u3063\u305F\u304B\u305F\u307E\u308A\u306B\u306A\u3089\u306A\u3044\u3088\u3046\u306B\uFF1A\u9762\u306E\u5411\u304D\u3092\u3001\u4F53\u306E\u307E\u308F\u308A\u306E\u306A\u3081\u3089\u304B\u306A\u4E38\u307F\u3078\u5BC4\u305B\u308B */if(uCape>0.){vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y));vec3 o=normalize(vec3(normalize(p.xz-c),.30)).xzy;n=normalize(mix(n,dot(o,n)<0.?-o:o,.93*smoothstep(1.27,1.20,q.y)));}
  /* \u30BF\u30A4\u30C4\u306E\u7CF8\u306E\u6DF7\u307F\u3050\u3042\u3044\uFF1A\u592A\u3044\u6240\u307B\u3069\u306E\u3073\u3066\u3001\u3046\u3059\u3044\u3002\u8DB3\u9996\u306F\u6DF7\u3080\u3002\u3072\u3056\u3092\u66F2\u3052\u308B\u3068\u3001\u524D\u306F\u306E\u3073\u3066\u3046\u3059\u304F\u3001\u3046\u3089\u306F\u5BC4\u3063\u3066\u6FC3\u3044 */vS=1.;if(uDen>0.){int i=q.x>0.?0:3;vec3 a=normalize(uJ[i+1]-uJ[i]),b=normalize(uJ[i+2]-uJ[i+1]);float bend=clamp(1.-dot(a,b),0.,1.),k=(q.y-.47)/.075,near=exp(-k*k)*bend,ank=exp(-pow((q.y-.12)/.03,2.));vS=mix(1.3,.84,smoothstep(.13,.68,q.y))*(1.+ank*.3)*(1.+near*(normal.z>0.?-.45:.8));}
  vN=n;vP=p*uH+uAt;/* \u8F2A\u90ED\u7DDA\uFF1A\u5916\u3078\u5C11\u3057\u3075\u304F\u3089\u307E\u305B\u305F\u88CF\u306E\u9762 */if(uEdge>0.)vP+=n*max(.0004,distance(cameraPosition,vP)*uEdge);vec4 e=viewMatrix*vec4(vP,1.);gl_Position=projectionMatrix*e;/* \u5916\u306E\u670D\u307B\u3069\u3001\u5965\u884C\u304D\u3060\u3051\u5C11\u3057\u624B\u524D\u306B\u7F6E\u304F\uFF1A\u91CD\u306A\u308A\u304C\u3074\u3063\u305F\u308A\u306E\u6240\u3067\u3001\u4E0B\u306E\u670D\u3084\u808C\u304C\u3061\u3089\u3064\u304B\u306A\u3044 */e.z+=mix(uLift.x,uLift.y,smoothstep(1.19,1.25,q.y))-(uEdge>0.?uCape*.12:0.);/* y\uFF1D\u80A9\u3072\u3082\u306E\u6240 */e.z-=uSink*smoothstep(.185,.135,abs(q.x))*smoothstep(1.1,1.16,q.y);/* \u8155\u3092\u4E0B\u308D\u3059\u3068\u3001\u80A9\u306E\u808C\u304C\u524D\u3078\u3075\u304F\u3089\u3080\uFF1A\u305D\u3067\u3050\u308A\u306E\u6240\u306F\u3001\u5E03\u3092\u624B\u524D\u306B\u898B\u305B\u308B */if(uEdge>0.&&abs(q.x)<.06&&q.y>.7&&q.y<.93)e.z-=.03;/* \u307E\u305F\u306E\u6298\u308A\u76EE\u3067\u3001\u8F2A\u90ED\u7DDA\u304C\u9ED2\u3044\u7A74\u306B\u898B\u3048\u306A\u3044\u3088\u3046\u306B */vec4 g=projectionMatrix*e;gl_Position.z=g.z/g.w*gl_Position.w;}`,Tx=`${Gi}
uniform sampler2D map;uniform vec4 uBack;uniform vec3 uTone,uUnder,uBase;uniform float uEdge,uToon,uWeave,uAmt,uAlpha,uDen,uGloss,uScale,uDepth;uniform vec2 uClip;uniform vec4 uFine;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY,vS;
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
  vec3 n0=n;vec3 b=t.rgb*uTone;float skin=step(7.5,uWeave)*step(uWeave,8.5),fine=0.,hgt=.5;
  // \u7E54\u308A\u76EE\uFF1A1\u76EE\u304C\u753B\u9762\u306E1\u70B9\u3088\u308A\u7D30\u304B\u304F\u306A\u3063\u305F\u3089\u6D88\u3059
  if(uAmt>0.&&vM.x>=uFine.x&&vM.y>=uFine.y&&vM.x<=uFine.x+uFine.z&&vM.y<=uFine.y+uFine.w){float px=max(length(dFdx(vM)),length(dFdy(vM)))*uScale;float per=uWeave>11.5&&uWeave<12.5?.0053:uWeave>12.5?.0146:uWeave<1.5?.0016:.0021;fine=uAmt*(1.-smoothstep(per*.15,per*.36,px));if(fine>.01){hgt=weave(vM);vec3 e1=dFdx(vP),e2=dFdy(vP);float h1=dFdx(hgt),h2=dFdy(hgt);vec3 r1=cross(e2,n),r2=cross(n,e1);float dt=dot(e1,r1);vec3 g=sign(dt)*(h1*r1+h2*r2);vec3 nn=abs(dt)*n-g*.00026*fine;if(length(nn)>0.)n=normalize(nn);b*=mix(1.,.86+.24*hgt,fine);}}
  if(uToon>0.){n.y=max(n.y,-.12);n=normalize(n);}/* \u4E0B\u3092\u5411\u3044\u305F\u9762\uFF08\u307E\u305F\u306E\u4E0B\u3001\u3059\u305D\u306E\u3046\u3089\uFF09\u304C\u3001\u9ED2\u3044\u3057\u307F\u306B\u898B\u3048\u306A\u3044\u3088\u3046\u306B */
  float nv=max(0.,dot(n,v)),a=uAlpha;
  // \u30BF\u30A4\u30C4\uFF1A\u3046\u3059\u3044\u307B\u3069\u3001\u6B63\u9762\u306F\u808C\u306E\u8272\u304C\u307E\u3056\u308A\u3001\u307E\u308B\u307F\u306E\u306F\u3057\u307B\u3069\u6FC3\u3044\uFF08\u7CF8\u3092\u6A2A\u304B\u3089\u898B\u308B\u305F\u3081\uFF09
  if(uDen>0.){float k=1.-pow(1.-uDen,vS/max(.16,nv));/* \u67C4\u306E\u7CF8\u306F\u3001\u5730\u3088\u308A\u539A\u3044 */k=max(k,smoothstep(.03,.12,distance(t.rgb,uBase))*.94);b=mix(uUnder,b,clamp(k,0.,1.));}
  float d=dot(mix(n0,n,.25),uSun),sh=shadow(vP,n0);/* \u5F71\u306E\u3055\u304B\u3044\u306F\u3001\u7E54\u308A\u76EE\u306E\u3067\u3053\u307C\u3053\u3067\u70B9\u3005\u306B\u3057\u306A\u3044 */if(!gl_FrontFacing&&skin<.5){d=min(d,-.1);b=mix(b*.72,uBack.rgb,uBack.a);}/* uBack\uFF1D\u3046\u3089\u5730\u306E\u8272 */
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
  gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),a);}`;function _h(i,e,t,n){let s=o=>{let c=new ee(1,1,1);return o&&c.set(...[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)/255)),c},r=Object.assign({},Pt,i,{map:{value:t},uLo:{value:new ee(...e.lo)},uSz:{value:new ee(...e.hi.map((o,c)=>o-e.lo[c]))},uSheet:{value:new tt(...e.size)},uBack:{value:new Ge(...n.back?s(n.back).toArray():[0,0,0],n.back?1:0)},uTone:{value:n.tone&&n.tone.isVector3?n.tone:s(n.tone)},uBase:{value:s(n.base)},uUnder:{value:n.under&&n.under.isVector3?n.under:s(n.under)},uWeave:{value:Ax[n.weave||"none"]},uAmt:{value:n.amt==null?n.weave&&n.weave!=="none"?1:0:n.amt},uAlpha:{value:n.alpha==null?1:n.alpha},uDen:{value:n.den||0},uGloss:{value:n.gloss||0},uScale:{value:n.scale||1},uGrow:{value:n.grow||0},uDepth:{value:0},uStick:{value:n.stick||new Ge(0,0,0,0)},uAim:{value:n.aim||new ee(0,0,1)},uGrip:{value:n.grip||new ee},uCape:{value:n.cape||0},uEdge:{value:n.edge||0},uToon:{value:n.toon||0},uDrape:{value:new tt(...n.drape||[2.2,1])},uDent:{value:n.dent||0},uSink:{value:n.sink||0},uFine:{value:new Ge(...n.fine?n.fine.slice(0,4):[-9,-9,99,99])},uPad:{value:n.pad||0},uLift:{value:new tt(n.lift||0,n.strap||n.lift||0)},uTuck:{value:new tt(...n.tuck||[0,0])},uClip:{value:new tt(...n.clip||[-9,9])}}),a=o=>new St(Object.assign({uniforms:r,vertexShader:Sx,fragmentShader:Tx,side:Et},o));return n.edge?[a({side:Tt})]:n.alpha<1?[a({colorWrite:!1,depthWrite:!0}),a({transparent:!0,depthWrite:!1,depthFunc:ys})]:[a({})]}var Ex=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),wh=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),Cx=i=>"#"+i.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join(""),qi=(i,e,t)=>{let n=wh(i),s=wh(e);return Cx(n.map((r,a)=>r+(s[a]-r)*t))},lt=Math.PI*2,zs=(i,e,t,n)=>{let[s,r,a,o]=i,c=0;for(let l=r-e;l<r+o+e;l+=e*.86,c++)for(let d=s-e+c%2*e/2;d<s+a+e;d+=e)n(d+(t()-.5)*e*.34,l+(t()-.5)*e*.34,t)},Mh=(i,e)=>{i.beginPath();let t=e.length,n=(r,a)=>[(r[0]+a[0])/2,(r[1]+a[1])/2],s=n(e[t-1],e[0]);i.moveTo(...s);for(let r=0;r<t;r++)i.quadraticCurveTo(...e[r],...n(e[r],e[(r+1)%t]));i.fill()},bh={none(){},stripe(i,e,t){i.fillStyle=t.c;for(let n=Math.ceil(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)t.from!=null&&n<t.from||t.to!=null&&n>t.to||(i.fillRect(e[0],n,e[2],t.w),t.twin&&i.fillRect(e[0],n+t.w*2.1,e[2],t.w))},pin(i,e,t){i.fillStyle=t.c;let n=Math.ceil(e[2]/2/t.g);for(let s=-n;s<=n;s++){let r=s*t.g+(t.off||0);i.fillRect(r-t.w/2,e[1],t.w,e[3]),t.twin&&i.fillRect(r+t.w*1.6,e[1],t.w,e[3]),t.c2&&(i.fillStyle=t.c2,i.fillRect(r+t.g/2-t.w*.2,e[1],t.w*.4,e[3]),i.fillStyle=t.c)}},gingham(i,e,t){i.fillStyle=t.c,i.globalAlpha=.5;for(let n=Math.floor(e[0]/t.g)*t.g;n<e[0]+e[2];n+=t.g)i.fillRect(n,e[1],t.g/2,e[3]);for(let n=Math.floor(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)i.fillRect(e[0],n,e[2],t.g/2);i.globalAlpha=1},madras(i,e,t){let n=[[0,.5,t.c],[.62,.06,t.c2],[.76,.14,t.c3||t.c2],[.94,.03,t.c2]];for(let s of[0,1])for(let[r,a,o]of n){i.fillStyle=o,i.globalAlpha=.42;let c=e[s],l=c+e[2+s];for(let d=Math.floor(c/t.g)*t.g+r*t.g;d<l;d+=t.g)s?i.fillRect(e[0],d,e[2],a*t.g):i.fillRect(d,e[1],a*t.g,e[3])}i.globalAlpha=1},dots(i,e,t,n){i.fillStyle=t.c;let s=t.g,r=0;for(let a=Math.floor(e[1]/s)*s;a<e[1]+e[3]+s;a+=s*.5,r++)for(let o=Math.floor(e[0]/s)*s+r%2*s/2;o<e[0]+e[2]+s;o+=s)i.beginPath(),i.arc(o,a,t.w,0,lt),i.fill()},leaf(i,e,t,n){zs(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*lt);let o=t.g*(.42+.16*a());if(a()<.62){i.fillStyle=a()<.5?t.c:t.c2;for(let c=-4;c<=4;c++)i.save(),i.rotate(c*.3),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.12,o*.5,0,o*(1-Math.abs(c)*.09)),i.quadraticCurveTo(-o*.12,o*.5,0,0),i.fill(),i.restore()}else{i.fillStyle=t.c3;for(let c=0;c<5;c++)i.save(),i.rotate(c*lt/5),Mh(i,[[0,0],[o*.3,o*.22],[o*.26,o*.56],[0,o*.5],[-o*.26,o*.56],[-o*.3,o*.22]]),i.restore();i.fillStyle=t.c4||t.c,i.beginPath(),i.arc(0,0,o*.1,0,lt),i.fill()}i.restore()})},floret(i,e,t,n){zs(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*lt);let o=t.g*(.17+.07*a());i.strokeStyle=t.c2,i.lineWidth=t.g*.03,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.8,-o*1.1,o*.4,-o*2.3),i.stroke(),i.fillStyle=t.c2,Mh(i,[[o*.5,-o*1.2],[o*1.5,-o*1.1],[o*1.1,-o*1.8]]),i.fillStyle=a()<.7?t.c:t.c3||t.c;for(let c=0;c<5;c++)i.beginPath(),i.arc(Math.cos(c*lt/5)*o*.62,Math.sin(c*lt/5)*o*.62,o*.46,0,lt),i.fill();i.fillStyle=t.c4||"#f6d670",i.beginPath(),i.arc(0,0,o*.32,0,lt),i.fill(),i.restore()})},ripple(i,e,t,n){zs(e,t.g,n,(s,r,a)=>{let o=3+Math.floor(a()*3),c=a()*lt,l=t.g*(.08+.03*a());i.strokeStyle=a()<.75?t.c:t.c2;for(let d=1;d<=o;d++)i.lineWidth=t.g*.022*(1.4-d/o*.7),i.beginPath(),i.ellipse(s,r,l*d*1.35,l*d*.8,0,c+d*.7,c+d*.7+lt*(.62+.3*a())),i.stroke();a()<.3&&(i.fillStyle=t.c3,i.beginPath(),i.arc(s+l,r+l*.4,t.g*.03,0,lt),i.fill())})},pinwheel(i,e,t,n){zs(e,t.g,n,(s,r,a)=>{let o=t.g*(.24+.12*a()),c=[t.c,t.c2,t.c3];i.save(),i.translate(s,r),i.rotate(a()*lt);let l=Math.floor(a()*3);for(let d=0;d<4;d++)i.save(),i.rotate(d*lt/4),i.fillStyle=c[(l+d%2)%3],i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.quadraticCurveTo(o*.9,o*.62,o*.42,o*.46),i.closePath(),i.fill(),i.restore();i.fillStyle=t.c4||"#fff",i.beginPath(),i.arc(0,0,o*.13,0,lt),i.fill(),i.restore()})},asagao(i,e,t,n){zs(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate((a()-.5)*1.2);let o=t.g*(.2+.07*a()),c=a()<.6?t.c:t.c2;i.strokeStyle=t.c3,i.lineWidth=t.g*.018,i.beginPath(),i.moveTo(-o*.6,-o*2),i.bezierCurveTo(o*1.4,-o*1.6,-o*1.3,-o*.7,0,0),i.stroke(),i.fillStyle=t.c3;for(let l of[-1,1])i.save(),i.translate(l*o*.7,-o*1.15),i.rotate(l*.7),Mh(i,[[0,-o*.5],[o*.42,-o*.05],[o*.2,o*.42],[0,o*.2],[-o*.2,o*.42],[-o*.42,-o*.05]]),i.restore();i.fillStyle=c,i.beginPath();for(let l=0;l<=40;l++){let d=l/40*lt,m=o*(1+.05*Math.cos(d*5));i.lineTo(Math.cos(d)*m,Math.sin(d)*m)}i.fill(),i.fillStyle="rgba(255,255,255,.86)";for(let l=0;l<5;l++)i.save(),i.rotate(l*lt/5),i.beginPath(),i.moveTo(-o*.05,0),i.lineTo(0,o*.86),i.lineTo(o*.05,0),i.fill(),i.restore();i.beginPath(),i.arc(0,0,o*.27,0,lt),i.fill(),i.restore()})},flock(i,e,t,n){i.fillStyle=t.c,zs(e,t.g,n,(s,r,a)=>{i.beginPath();for(let o=0;o<6;o++){let c=o/6*lt;i.moveTo(s,r),i.arc(s+Math.cos(c)*t.w,r+Math.sin(c)*t.w,t.w*.5,0,lt)}i.fill()})},drops(i,e,t,n){for(let s=0;s<(t.n||420);s++){let r=t.bot+(t.top-t.bot)*n()**1.9,a=e[0]+e[2]*n(),o=.0012+.0042*n()**3;i.fillStyle=t.c2,i.globalAlpha=.5,i.beginPath(),i.ellipse(a+o*.25,r-o*.3,o,o*1.25,0,0,lt),i.fill(),i.globalAlpha=.95,i.fillStyle=t.c,i.beginPath(),i.ellipse(a,r,o*.86,o*1.08,0,0,lt),i.fill()}i.globalAlpha=1},dip(i,e,t){let n=i.createLinearGradient(0,t.from,0,t.to);n.addColorStop(0,t.c),n.addColorStop(1,t.c+"00"),i.fillStyle=n,i.fillRect(...e)},block(i,e,t){for(let[n,s,r]of t.b)i.fillStyle=r,i.fillRect(e[0],n,e[2],s-n)}},Rx={wave(i,e){i.strokeStyle=e.c,i.lineCap="round";for(let t=0;t<4;t++){i.lineWidth=.0075-t*.0012,i.beginPath();for(let n=0;n<=60;n++){let s=(n/60-.5)*e.s*(1-t*.13),r=-t*e.s*.115+Math.sin(n/60*lt*2.5+t*1.1)*e.s*.036;n?i.lineTo(s,r):i.moveTo(s,r)}i.stroke()}},two(i,e){i.fillStyle=e.c,i.fillRect(-e.s/2,.004,e.s,e.w||.012),i.fillStyle=e.c2||e.c,i.fillRect(-e.s/2,-.004-(e.w||.012),e.s,e.w||.012)},sun(i,e){i.fillStyle=e.c,i.beginPath(),i.arc(0,0,e.s*.3,0,lt),i.fill(),i.lineWidth=e.s*.055,i.strokeStyle=e.c2,i.lineCap="round";for(let t=0;t<14;t++){let n=t/14*lt;i.beginPath(),i.moveTo(Math.cos(n)*e.s*.39,Math.sin(n)*e.s*.39),i.lineTo(Math.cos(n)*e.s*(.47+.05*(t%2)),Math.sin(n)*e.s*(.47+.05*(t%2))),i.stroke()}},wheel(i,e){i.strokeStyle=e.c,i.lineWidth=e.s*.05;for(let t of[-.27,.27])i.beginPath(),i.arc(t*e.s,0,e.s*.2,0,lt),i.stroke();i.lineWidth=e.s*.04,i.lineJoin="round",i.beginPath(),i.moveTo(-.27*e.s,0),i.lineTo(-.1*e.s,.23*e.s),i.lineTo(.17*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.closePath(),i.moveTo(-.1*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.moveTo(.27*e.s,0),i.lineTo(.14*e.s,.32*e.s),i.lineTo(.21*e.s,.35*e.s),i.stroke()}};function B0(i,e,t){let[n,s]=i.size,r=document.createElement("canvas");r.width=Math.round(n*t),r.height=Math.round(s*t);let a=r.getContext("2d"),o=e.c||"#ffffff",c=e.edge||qi(o,"#1c1830",.28),l=[...i.name+o].reduce((f,v)=>f*31+v.charCodeAt(0)>>>0,7),d=e.alpha<1;a.fillStyle=o,a.fillRect(0,0,r.width,r.height);let m=(f,v)=>{let M=i.panels[f];if(!M)return;let[R,D,C,P,N,G]=M;a.save(),a.beginPath(),a.rect((R-.005)*t,(D-.005)*t,(C+.01)*t,(P+.01)*t),a.clip(),a.setTransform(t,0,0,-t,(R-N)*t,(D+P+G)*t),v(a,[N-.01,G-.01,C+.02,P+.02],f),a.restore()},u=(f,v)=>f.forEach(M=>m(M,v)),g=(f,v,M,R)=>{a.strokeStyle=R||"#2a2444",a.lineCap="round",a.lineJoin="round";for(let D=5;D>0;D--)a.globalAlpha=M/5,a.lineWidth=v*D/5,a.beginPath(),f.length===4?(a.moveTo(...f[0]),a.bezierCurveTo(...f[1],...f[2],...f[3])):f.forEach((C,P)=>P?a.lineTo(...C):a.moveTo(...C)),a.stroke();a.globalAlpha=1},x=(f,v,M)=>{a.strokeStyle=v||c,a.lineWidth=M||.0016,a.setLineDash([.006,.0032]),a.beginPath(),f.forEach((R,D)=>D?a.lineTo(...R):a.moveTo(...R)),a.stroke(),a.setLineDash([])},T=(f,v,M)=>{a.strokeStyle=M||c,a.lineWidth=v||.002,a.beginPath(),f.forEach((R,D)=>D?a.lineTo(...R):a.moveTo(...R)),a.stroke()},y=["front","back","sleeve","sfront","sback","collar","pocket","eri","upper"].filter(f=>i.panels[f]),h=[].concat(e.print||[]);for(let f of h)u(f.on||y.filter(v=>v!=="eri"&&v!=="upper"),(v,M,R)=>bh[f.p](v,M,f,Ex(l+R.length*977+R.charCodeAt(1))));e.sleeve&&m("sleeve",(f,v)=>{f.fillStyle=e.sleeve,f.fillRect(...v)});for(let[f,v]of Object.entries(e.parts||{}))m(f,(M,R)=>{M.fillStyle=v,M.fillRect(...R)});for(let f of e.mark||[])m(f.on,v=>{v.save(),v.translate(f.u,f.v),f.rot&&v.rotate(f.rot),Rx[f.m](v,f),v.restore()});let _=d?.4:1,S=i.name,A=i.panels.front?i.panels.front[5]+.03:0;if(/tee|singlet|camp|over|blouse|sheer|veil/.test(S)){for(let f of["front","back"])m(f,()=>{for(let v of[1,-1])g([[v*.215,1.15],[v*.17,1.135],[v*.12,1.11],[v*.07,1.1]],.02,.066*_),g([[v*.21,1.12],[v*.17,1.08],[v*.13,1.02],[v*.115,.95]],.02,.054*_),g([[v*.2,1],[v*.16,.985],[v*.1,.995],[v*.05,.98]],.02,.038*_),g([[v*.13,A+0],[v*.125,A+.06],[v*.14,A+.1],[v*.15,A+.15]],.024,.041*_)});m("sleeve",()=>{for(let f of[-.14,-.02,.1])g([[f,.17],[f+.02,.21],[f-.01,.25],[f+.015,i.hide.arm||.3]],.02,.046*_)})}if(/wide|shorts|runner/.test(S))for(let f of["front","back"])m(f,()=>{for(let v of[1,-1])g([[v*.02,.8],[v*.06,.825],[v*.1,.83],[v*.16,.86]],.022,.066),g([[v*.025,.78],[v*.06,.77],[v*.1,.745],[v*.14,.75]],.02,.05),g([[v*.11,.72],[v*.1,.6],[v*.115,.45],[v*.105,A]],.034,.041)});let L=wh(o).reduce((f,v)=>f+v,0)<330,b=e.fold?e.fold:L?qi(o,"#060a1c",.5):qi(o,"#1b2c5e",.34),p=(f,v,M,R,D=.62)=>{let C=[],P=[];for(let N=0;N<=14;N++){let G=N/14,H=1-G,X=H*H*f[0]+2*H*G*v[0]+G*G*M[0],Z=H*H*f[1]+2*H*G*v[1]+G*G*M[1],O=2*H*(v[0]-f[0])+2*G*(M[0]-v[0]),F=2*H*(v[1]-f[1])+2*G*(M[1]-v[1]),k=Math.hypot(O,F)||1,V=R*Math.sin(Math.PI*G**.7)*.5;C.push([X-F/k*V,Z+O/k*V]),P.unshift([X+F/k*V*.35,Z-O/k*V*.35])}a.fillStyle=b,a.globalAlpha=D,a.beginPath(),[...C,...P].forEach((N,G)=>G?a.lineTo(...N):a.moveTo(...N)),a.fill(),a.globalAlpha=1},w=f=>{f(1),f(-1)};if(S==="slim")for(let f of["front","back"])m(f,()=>w(v=>{let M=v*.072;e.press&&(T([[M+v*.0025,.9],[M+v*.0025,.3]],.0022,e.press+"55"),T([[M,.9],[M,.3]],.0018,b+"66")),T([[v*.2,.98],[v*.2,.18]],.0016,b),x([[v*.1965,.98],[v*.1965,.18]],c,.0012),p([v*.012,.8],[v*.05,.812],[v*.1,.835],.006,.26),v>0?(p([.13,.545],[.1,.52],[.06,.528],.007,.34),p([.035,.7],[.07,.66],[.085,.6],.007,.26)):p([-.12,.49],[-.09,.478],[-.05,.492],.006,.3),p([v*.055,.985],[v*.06,.95],[v*.063,.9],.006);for(let[R,D,C,P]of[[.03,.3,.12,.009],[.16,.275,.07,.01],[.035,.25,.13,.009],[.15,.232,.06,.008],[.04,.215,.14,.007]])p([v*R,D+.012],[v*(R+C)/2,D-.012],[v*C,D+.004],P,.5)}));if(S==="cape"&&e.bind)for(let f of["front","back"])m(f,(v,M)=>{let R=C=>.965-.12*Math.cos(C-.85)-.09*Math.max(0,Math.cos(C-.85))**5;v.fillStyle=e.bind,v.beginPath();let D=[];for(let C=0;C<=160;C++){let P=M[0]+M[2]*C/160,N=f==="front"?P/.24:-Math.sign(P||1)*(Math.PI-Math.abs(P)/.24);D.push([P,R(N)+.011])}v.moveTo(M[0],M[1]),D.forEach(C=>v.lineTo(...C)),v.lineTo(M[0]+M[2],M[1]),v.fill()});if(S==="cape")for(let f of["front","back"])m(f,()=>{for(let[v,M,R]of[[-.3,.98,.022],[-.19,.9,.026],[-.08,.86,.02],[.04,.8,.026],[.14,.86,.02],[.25,.84,.028],[.34,.98,.02]])p([v*.62,1.27],[v*.92,1.12],[v*1.06,M],R)});if(S==="kachi"&&(m("front",()=>{for(let[f,v,M,R,D]of[[[.085,1.2],[.06,1.1],[-.09,1.012],.012,.42],[[.13,1.13],[.07,1.05],[-.08,1.004],.012,.42],[[.14,1.06],[.06,1.015],[-.075,.998],.009,.36],[[-.13,1.1],[-.125,1.05],[-.11,1.01],.009,.36],[[-.1,.965],[0,.93],[.1,.8],.016,.4],[[-.1,.96],[-.03,.86],[.02,.66],.018,.4],[[-.105,.96],[-.1,.85],[-.07,.6],.014,.34],[[-.12,.96],[-.2,.85],[-.24,.62],.014,.34],[[.17,.95],[.21,.8],[.24,.55],.016,.3]])p(f,v,M,R,D)}),m("back",()=>{for(let[f,v,M,R,D]of[[[-.1,1.2],[-.09,1.1],[-.06,1.01],.01,.34],[[.1,1.2],[.09,1.1],[.05,1.01],.01,.34],[[-.08,.96],[-.12,.8],[-.17,.5],.018,.34],[[.02,.96],[.02,.8],[.05,.42],.018,.34],[[.11,.96],[.15,.8],[.22,.5],.018,.34]])p(f,v,M,R,D)}),m("sash",(f,v)=>{f.strokeStyle=b,f.globalAlpha=.5,f.lineWidth=.0016;for(let M of[.02,.031,.041])f.beginPath(),f.moveTo(v[0],M),f.lineTo(v[0]+v[2],M+.002),f.stroke();f.globalAlpha=1})),S==="strawhat"){let f=v=>{for(let M=0;M<46;M++){let R=M/46;v(R,M)}};m("brim",v=>{f((M,R)=>{let D=.31*M;v.strokeStyle=R%2?"#dfc288":"#efdbae",v.lineWidth=.007,v.beginPath(),v.ellipse(0,0,D+.001,D+.02*M+.001,0,0,lt),v.stroke(),v.strokeStyle="#b58b4c",v.globalAlpha=.55,v.lineWidth=9e-4,v.beginPath(),v.ellipse(0,0,D+.0035,D+.02*M+.0035,0,0,lt),v.stroke(),v.globalAlpha=.4;let C=Math.max(8,Math.round(D*lt/.0075));for(let P=0;P<C;P++){let N=P/C*lt,G=(P+R)%2?1:-1;v.beginPath(),v.moveTo(Math.cos(N)*(D-.003),Math.sin(N)*(D+.02*M-.003)),v.lineTo(Math.cos(N+G*.0035/Math.max(D,.01))*(D+.003),Math.sin(N+G*.0035/Math.max(D,.01))*(D+.02*M+.003)),v.stroke()}v.globalAlpha=1})}),m("crown",(v,M)=>{for(let R=1.48,D=0;R<1.65;R+=.0067,D++){v.fillStyle=D%2?"#dfc288":"#efdbae",v.fillRect(M[0],R,M[2],.0067),v.fillStyle="#b58b4c88",v.fillRect(M[0],R,M[2],9e-4),v.strokeStyle="#b58b4c66",v.lineWidth=9e-4;for(let C=-.45;C<.45;C+=.0075)v.beginPath(),v.moveTo(C,R),v.lineTo(C+(D%2?.0035:-.0035),R+.0067),v.stroke()}})}if(S==="midriff"&&(m("front",()=>{g([[0,1.1],[6e-4,1.07],[-6e-4,1.035],[0,1]],.012,.1,"#b0705c"),g([[0,1.0005],[4e-4,.9985],[0,.9965],[0,.995]],.006,.5,"#8a4a3c")}),m("back",()=>g([[0,1.18],[0,1.1],[0,1.03],[0,.96]],.016,.14,"#b0705c"))),S==="maki"&&(m("front",()=>{for(let[f,v,M,R,D,C]of[[-.1,.96,-.16,.45,.018,.34],[-.03,.96,-.05,.4,.018,.34],[.05,.96,.06,.62,.014,.4],[-.17,.92,-.27,.5,.016,.3],[.09,.965,0,.84,.01,.4],[.09,.97,-.08,.93,.008,.4]])p([f,v],[(f+M)/2,(v+R)/2+.03],[M,R],D,C)}),m("back",()=>{for(let f of[-.13,-.07,-.01,.06,.12])p([f,.96],[f*1.4,.75],[f*2.1,.4],.018,.34)})),S==="bando"&&m("front",()=>w(f=>{for(let[v,M,R]of[[1.185,1.15,.009],[1.155,1.14,.008],[1.12,1.13,.008]])p([f*.13,v],[f*.07,(v+M)/2],[f*.006,M],R,.36)})),S==="kazenuno")for(let f of["back"])m(f,()=>w(v=>{for(let[M,R,D,C,P]of[[.02,1.2,.03,.6,.014],[.06,1.2,.09,.6,.014],[.1,1.15,.16,.62,.014]])p([v*M,R],[v*(M+D)/2,(R+C)/2],[v*D,C],P,.3)}));if(S==="dogi")for(let f of["front","back"])m(f,()=>w(v=>{p([v*.1,.96],[v*.115,.85],[v*.12,.66],.013,.34),p([v*.165,.86],[v*.17,.75],[v*.165,.62],.012,.3)}));if(/^(halter|bando|yback|maki|kumiobi)$/.test(S)&&(m("band",(f,v)=>{f.fillStyle=e.band||o,f.fillRect(...v),e.band2&&(f.fillStyle=e.band2,f.fillRect(v[0],.008,v[2],.0035))}),m("obi",(f,v)=>{for(let M of[.967,.972,.977,.987,.992,.997])T([[v[0],M],[v[0]+v[2],M]],9e-4,c)}),m("end",(f,v)=>{for(let M of[-.009,-.0045,0,.0045,.009])T([[M,v[1]],[M,v[1]+v[3]]],9e-4,c)})),S==="yback"&&e.wing&&u(["front","back"],f=>w(v=>{f.fillStyle=e.wing,f.beginPath(),f.moveTo(v*.2,1.06),f.lineTo(v*.105,1.06),f.quadraticCurveTo(v*.1,1.13,v*.135,1.2),f.lineTo(v*.2,1.24),f.fill(),f.strokeStyle=e.wing2,f.lineWidth=.003,f.beginPath(),f.moveTo(v*.105,1.06),f.quadraticCurveTo(v*.1,1.13,v*.135,1.2),f.stroke()})),S==="handwrap"&&m("cloth",(f,v)=>{f.strokeStyle=c,f.lineWidth=9e-4;for(let M=.4;M<.66;M+=.0085)f.beginPath(),f.moveTo(v[0],M),f.lineTo(v[0]+v[2],M+.012),f.stroke()}),S==="watch"&&m("face",(f,v)=>{f.fillStyle=e.dial,f.fillRect(...v),f.strokeStyle=e.mark,f.lineCap="round";for(let M=0;M<12;M++){let R=M/12*lt,D=M%3?.0105:.0095;f.lineWidth=M%3?6e-4:.0012,f.beginPath(),f.moveTo(Math.cos(R)*D,.02+Math.sin(R)*D),f.lineTo(Math.cos(R)*.0117,.02+Math.sin(R)*.0117),f.stroke()}f.lineWidth=.0012,f.beginPath(),f.moveTo(0,.02),f.lineTo(.004,.0255),f.moveTo(0,.02),f.lineTo(-.0065,.0225),f.stroke()}),S==="visor"&&e.band2&&m("band",(f,v)=>{f.fillStyle=e.band2,f.fillRect(v[0],1.4985,v[2],.004)}),/^(flow|linenpant)$/.test(S))for(let f of["front","back"])m(f,()=>w(v=>{T([[v*.075,.99],[v*.082,.7],[v*.09,A]],.0016,b+"88");for(let[M,R,D,C,P]of[[.05,.93,.05,.5,.013],[.12,.95,.14,.42,.015],[.03,.62,.045,A+.04,.014],[.17,.7,.18,A+.05,.016]])p([v*M,R],[v*(M+D)/2+v*.008,(R+C)/2],[v*D,C],P,.3)}));if(S==="haori"){for(let f of["front","back"])m(f,()=>w(v=>{for(let[M,R,D,C,P]of[[.1,1.2,.13,.7,.016],[.15,1.1,.24,.5,.02],[.2,.95,.36,.42,.02],[.05,1,.07,.45,.016]])p([v*M,R],[v*(M+D)/2,(R+C)/2-.05],[v*D,C],P,.3)}));m("sleeve",()=>{for(let f of[-.2,-.08,.05,.18])p([f,.17],[f+.02,.28],[f-.01,.42],.012,.3)})}/^(vtop|vback)$/.test(S)&&(m("front",()=>w(f=>{p([f*.14,1.07],[f*.11,1.02],[f*.1,.98],.009,.32),p([f*.05,1.08],[f*.045,1.03],[f*.05,.98],.008,.26)})),m("back",()=>w(f=>{p([f*.14,1.12],[f*.1,1.06],[f*.08,.98],.009,.3)}))),S==="obisash"&&m("sash",(f,v)=>{for(let M=0;M<9;M++){f.fillStyle=M%2?b:qi(o,"#ffffff",.25),f.globalAlpha=.35,f.beginPath();for(let R=0;R<=60;R++){let D=v[0]+v[2]*R/60;f.lineTo(D,.985+M*.0088+.003*Math.sin(D*22+M*2))}for(let R=60;R>=0;R--){let D=v[0]+v[2]*R/60;f.lineTo(D,.988+M*.0088+.003*Math.sin(D*22+M*2)+.0014*Math.sin(D*40))}f.fill()}f.globalAlpha=1}),S==="basket"&&m("weave",(f,v)=>{for(let R=0,D=v[1];D<v[1]+v[3];D+=.0115,R++)for(let C=0,P=v[0];P<v[0]+v[2];P+=.0115*1.6,C++){let N=(C+R)%2;f.fillStyle=N?o:qi(o,c,.4),f.fillRect(P,D,.0115*1.6,.0115),f.fillStyle=c,f.globalAlpha=.6,N?(f.fillRect(P,D,.0115*1.6,.0012),f.fillRect(P,D+.0115*.5,.0115*1.6,7e-4)):(f.fillRect(P,D,.0014,.0115),f.fillRect(P+.0115*.8,D,7e-4,.0115)),f.globalAlpha=1}e.band&&(f.fillStyle=e.band,f.fillRect(v[0],-.222,v[2],.024))}),S==="scarf"&&m("silk",(f,v)=>{f.fillStyle=e.c2,f.fillRect(v[0],.0125,v[2],.0022),f.fillRect(v[0],-.0147,v[2],.0022),f.strokeStyle=e.c2,f.lineWidth=.0013;for(let M=v[0];M<v[0]+v[2];M+=.022)for(let R of[.004,.0072])f.beginPath(),f.arc(M,-.004,R,0,Math.PI),f.stroke()});let B=e.stitch===void 0?c:e.stitch;if(i.panels.front&&B&&(u(["front","back"],(f,v)=>{if(!/yukata|vtop|vback/.test(S))for(let M of[.016,.0185])x([[v[0],A+M+(S==="blouse"?.02:0)],[v[0]+v[2],A+M+(S==="blouse"?.02:0)]],B)}),m("sleeve",(f,v)=>{let M=v[1]+v[3]-.04;x([[v[0],M-.016],[v[0]+v[2],M-.016]],B)})),/wide|shorts|runner|slim|flow|linenpant/.test(S)&&(m("front",()=>{T([[0,.99],[0,.8]],.0016),/runner|flow|linenpant/.test(S)||(a.strokeStyle=c,a.lineWidth=.0016,a.beginPath(),a.moveTo(.022,.97),a.lineTo(.022,.88),a.quadraticCurveTo(.018,.862,0,.855),a.stroke());for(let f of[1,-1])a.strokeStyle=c,a.lineWidth=.0022,a.beginPath(),a.moveTo(f*.105,.965),a.quadraticCurveTo(f*.12,.9,f*.2,.885),a.stroke()}),m("back",()=>{if(T([[0,.99],[0,.8]],.0016),!/runner|flow|linenpant/.test(S))for(let f of[1,-1]){let v=f*.095;T([[v-.045,.915],[v+.045,.915],[v+.045,.835],[v,.815],[v-.045,.835],[v-.045,.915]],.0018)}}),e.side&&u(["front","back"],(f,v,M)=>{f.fillStyle=e.side;for(let R of[1,-1])f.fillRect(R>0?.212:-.4,v[1],.188,v[3])}),m("rib",(f,v)=>{f.fillStyle=e.waist||o,f.fillRect(...v),e.cord&&(f.strokeStyle=e.cord,f.lineWidth=.004)})),m("rib",(f,v)=>{e.rib&&(f.fillStyle=e.rib,f.fillRect(...v))}),m("pocket",(f,v)=>{T([[v[0]+.02,v[1]+v[3]-.042],[v[0]+v[2]-.02,v[1]+v[3]-.042]],.0018)}),m("collar",()=>{}),m("button",(f,v)=>{f.fillStyle=e.button||qi(o,"#ffffff",.6),f.fillRect(...v),f.fillStyle="rgba(30,20,40,.55)";for(let[M,R]of[[-1,-1],[1,1],[-1,1],[1,-1]])f.beginPath(),f.arc(M*.0011,.01+R*.0011,7e-4,0,lt),f.fill()}),S==="yukata"&&(m("front",(f,v)=>g([[-.03,.9],[-.05,.7],[-.045,.4],[-.06,.1]],.016,.16)),m("back",()=>T([[0,.08],[0,1.4]],.0016)),u(["sfront","sback"],(f,v)=>{g([[.2,1.2],[.24,1.1],[.23,1],[.27,.93]],.016,.13),g([[.36,1.2],[.34,1.1],[.38,1],[.36,.93]],.016,.11)}),m("eri",(f,v)=>{f.fillStyle=e.eri||o,f.fillRect(...v)}),m("obi",(f,v)=>{f.fillStyle=e.obi,f.fillRect(...v),bh.stripe(f,v,{w:.0035,g:.027,c:e.obi2}),f.fillStyle=e.obi3||e.obi2,f.fillRect(v[0],1.044,v[2],.009)}),m("knot",(f,v)=>{f.fillStyle=e.obi,f.fillRect(...v),bh.stripe(f,v,{w:.0035,g:.027,c:e.obi2}),g([[-.17,.05],[-.1,.02],[-.05,.02],[-.02,.012]],.013,.3),g([[.17,.05],[.1,.02],[.05,.02],[.02,.012]],.013,.3)})),i.kind==="shoe"){let f=e.sole||"#f6f3ea",v=i.panels.upper&&(M=>m("upper",(R,D)=>{for(let C of[0,.16])R.save(),R.beginPath(),R.rect(D[0],C?.158:-.02,D[2],C?.2:.178),R.clip(),R.translate(0,C),M(R,D),R.restore()}));m("sole",(M,R)=>{if(M.fillStyle=f,M.fillRect(...R),e.sole2&&(M.fillStyle=e.sole2,M.fillRect(R[0],S==="canvas"?.014:-.02,R[2],S==="canvas"?.004:.027)),S==="espa")for(let D=0;D<90;D++)M.fillStyle=D%2?"#c79a5a":"#e4c48a",M.save(),M.translate(-.15+D*.0037,0),M.transform(1,0,.6,1,0,0),M.fillRect(0,-.02,.0037,.06),M.restore()}),S==="racer"&&v(M=>{M.fillStyle=e.c2,M.beginPath(),M.moveTo(-.11,0),M.lineTo(-.045,0),M.quadraticCurveTo(-.045,.06,-.07,.125),M.lineTo(-.12,.125),M.fill(),M.beginPath(),M.moveTo(.145,0),M.lineTo(.09,0),M.quadraticCurveTo(.098,.028,.08,.08),M.lineTo(.15,.08),M.fill(),M.strokeStyle=e.c3,M.lineWidth=.007,M.lineCap="round";for(let R of[0,.014])M.beginPath(),M.moveTo(-.034+R,.028),M.quadraticCurveTo(.012+R,.034,.036+R,.062),M.stroke()}),S==="canvas"&&v(M=>{x([[-.03,.02],[-.028,.1]],e.c3||c),x([[.022,.02],[.03,.05],[.02,.09]],e.c3||c),M.fillStyle=e.c2||c,M.fillRect(-.105,.05,.022,.06)}),m("cap",(M,R)=>{M.fillStyle=f,M.fillRect(...R)}),m("lace",(M,R)=>{M.fillStyle=e.lace||"#ffffff",M.fillRect(...R)}),S==="wedge"&&m("sole",(M,R)=>{for(let D=0;D<6;D++)for(let C=0;C<95;C++)M.fillStyle=(D+C)%2?"#c79a5a":"#e4c48a",M.save(),M.translate(-.16+C*.0038,-.034+D*.0068),M.transform(1,0,D%2?.5:-.5,1,0,0),M.fillRect(0,0,.0038,.0068),M.restore()}),S==="sport"&&v(M=>{M.fillStyle=e.c2||c,M.fillRect(-.15,.046,.32,.0014),M.fillRect(-.15,.053,.32,.0014)}),m("buckle",(M,R)=>{M.fillStyle=e.metal||"#e6d3a0",M.fillRect(...R)}),m("wood",(M,R)=>{M.fillStyle=e.wood||"#d9b07c",M.fillRect(...R),e.top&&(M.fillStyle=e.top,M.fillRect(R[0],.0065,R[2],.02))}),m("strap",(M,R)=>{if(M.fillStyle=e.strap||"#c8354a",M.fillRect(...R),e.strap2){M.fillStyle=e.strap2;for(let D=0;D<26;D++)M.beginPath(),M.arc(-.1+D*.008,.03+D%2*.004-.002,.0011,0,lt),M.fill()}})}return/legs|ankles/.test(S)&&e.leg&&m("skin",(f,v)=>{let M=e.leg;if(M.p==="dots"){f.fillStyle=M.c;for(let C=0,P=.1;P<.8;P+=.02,C++)for(let N=-.36+C%2*.0125;N<.36;N+=.025)f.beginPath(),f.arc(N,P,.0034,0,lt),f.fill()}let R=.3456,D=C=>{for(let P of[-.18,.18])f.save(),f.beginPath(),f.rect(P-.178,0,.356,.9),f.clip(),f.translate(P,0),C(),f.restore()};if(M.p==="ribs"&&D(()=>{let C=R/36;for(let P=-19;P<=19;P++)f.fillStyle=M.c,f.fillRect((P+.5)*C-C*.2,0,C*.4,.9),f.fillStyle=M.c2,f.fillRect(P*C-C*.14,0,C*.28,.9)}),M.p==="cable"&&D(()=>{let C=R/6,P=.036,N=.0112;for(let G=-3;G<=3;G++){let H=G*C;for(let X of[-.5,-.4,.4,.5])f.fillStyle=M.c,f.fillRect(H+X*C-.0011,0,.0022,.9);f.fillStyle=qi(o,M.c,.45),f.fillRect(H-N*1.55,0,N*3.1,.9);for(let X=-P;X<.9;X+=P/2)for(let[Z,O]of[[.0118,M.c],[.0088,o],[.0036,M.c2]])f.strokeStyle=O,f.lineWidth=Z,f.lineCap="round",f.beginPath(),f.moveTo(H-N*.78,X),f.bezierCurveTo(H-N*.78,X+P*.3,H+N*.78,X+P*.22,H+N*.78,X+P*.52),f.stroke()}}),M.p==="net"&&D(()=>{let C=R/34,P=C*1.35;f.strokeStyle=f.fillStyle=M.c,f.lineWidth=M.w||.0014;for(let N=-100;N<40;N++)for(let G of[1,-1])f.beginPath(),f.moveTo(G*N*C,0),f.lineTo(G*(N*C+.9/P*C),.9),f.stroke();for(let N=0;N*P/2<.9;N++)for(let G=-18;G<=18;G++)f.beginPath(),f.arc((G+N%2/2)*C,N*P/2,.0013,0,lt),f.fill()}),M.p==="argyle"&&D(()=>{let C=R/6,P=.098;for(let N=-1;N*P/2<.95;N++)for(let G=-4;G<=4;G++){let H=(G+(N&1)/2)*C,X=N*P/2;f.fillStyle=N&1?M.c:M.c2,f.beginPath(),f.moveTo(H,X-P/2),f.lineTo(H+C/2,X),f.lineTo(H,X+P/2),f.lineTo(H-C/2,X),f.fill()}f.strokeStyle=M.c3,f.lineWidth=.0013,f.setLineDash([.004,.002]);for(let N=-30;N<30;N++)for(let G of[1,-1])f.beginPath(),f.moveTo((N+.25)*C*G,0),f.lineTo((N+.25+.9/P)*C*G,.9),f.stroke();f.setLineDash([])}),M.p==="flora"&&D(()=>{let C=R/4;f.fillStyle=f.strokeStyle=M.c,f.lineCap="round";for(let P=-3;P<=3;P++){let N=P*C,G=(P&1)*.06;f.lineWidth=.0016,f.beginPath();for(let H=0;H<=.9;H+=.006){let X=N+Math.sin((H+G)/.12*lt)*C*.2;H?f.lineTo(X,H):f.moveTo(X,H)}f.stroke();for(let H=-.12+G;H<.95;H+=.06){let X=Math.round((H-G)/.06),Z=X%2?1:-1,O=N+Z*C*.2;f.save(),f.translate(O+Z*.006,H+.03-.03*(X%2,0));for(let F=0;F<5;F++)f.save(),f.rotate(F*lt/5+X),f.beginPath(),f.ellipse(0,.0082,.0046,.0066,0,0,lt),f.fill(),f.restore();f.restore();for(let F of[-1,1])f.save(),f.translate(N-Z*C*.12,H+.012*F),f.rotate(Z*(.9+.5*F)),f.beginPath(),f.ellipse(0,.007,.0028,.0075,0,0,lt),f.fill(),f.restore()}}}),M.p==="rib"){f.fillStyle=M.c;for(let C=-.36;C<.36;C+=.0125)f.fillRect(C,0,.0036,.9)}if(M.p==="seam"){f.fillStyle=M.c;for(let C of[-.18,.18])f.fillRect(C+Math.sign(C)*.079,0,.007,.9)}if(M.p==="panel"){f.fillStyle=M.c;for(let C of[-1,1])f.beginPath(),f.moveTo(C*.235,.8),f.bezierCurveTo(C*.235,.6,C*.27,.5,C*.25,.3),f.lineTo(C*.262,.1),f.lineTo(C*.285,.1),f.bezierCurveTo(C*.275,.3,C*.3,.5,C*.262,.8),f.fill()}if(M.p==="diamond"){f.strokeStyle=M.c,f.lineWidth=.0016;let C=.03;for(let P=-1.2;P<1.2;P+=C)f.beginPath(),f.moveTo(P,0),f.lineTo(P+.42,.9),f.moveTo(P,0),f.lineTo(P-.42,.9),f.stroke()}}),r}var Qi={weave:"poplin"},Nr={weave:"jersey"},dn={weave:"linen"},Lx={weave:"denim"};var k2={nagi:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u80CC\u4E2D\u3060\u3051\u306B\u3001\u6CE2\u306E\u3057\u3057\u3085\u3046",wear:[["tee",{...Nr,c:"#eef1ee",rib:"#dfe5e3",mark:[{on:"back",m:"wave",u:0,v:1.13,s:.2,c:"#2f7f95"}]}],["wide",{...dn,c:"#39607c",edge:"#22415a",waist:"#33566f"}]],shoe:["canvas",{c:"#e9e4d6",c2:"#39607c",lace:"#ffffff",sole2:"#39607c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u8272\u306E\u30B7\u30A2\u30FC\u30B7\u30E3\u30C4\u3092\u3001\u767D\u3044\u30BF\u30F3\u30AF\u30C8\u30C3\u30D7\u306B\u91CD\u306D\u308B",wear:[["singlet",{...Nr,c:"#f6f3ea"}],["shorts",{...dn,c:"#2f4f6b",waist:"#2f4f6b"}],["sheer",{weave:"organza",c:"#8fd3e8",alpha:.4,edge:"#4f9db8",button:"#ffffff"}]],shoe:["strappy",{c:"#8a6a4c",sole:"#c9a57c"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"3\u6BB5\u306E\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u4E0B\u3078\u884C\u304F\u307B\u3069\u3001\u8272\u304C\u6DF1\u3044",wear:[["dress",{weave:"poplin",c:"#dcecee",edge:"#7fa9b4",print:[{p:"block",b:[[.2,.488,"#5f9fb4"],[.488,.738,"#9cc8d2"]]}]}]],shoe:["espa",{...dn,c:"#f4efe2"}]},{id:"run",n:"\u904B\u52D5",say:"\u8EFD\u3044\u7DE8\u307F\u76EE\u306E\u30B7\u30E3\u30C4\u3068\u3001\u3072\u3056\u4E0B\u307E\u3067\u306E\u904B\u52D5\u7528\u30BF\u30A4\u30C4",wear:[["singlet",{weave:"mesh",c:"#2a8c9c",edge:"#17606e",mark:[{on:"back",m:"two",u:0,v:1.12,s:.16,w:.02,c:"#f2b84a",c2:"#dff0ee"}]}],["runner",{weave:"poplin",c:"#1f3344",side:"#dff0ee",waist:"#16283a"}]],tights:{c:"#22313f",den:.985,hem:.3,foot:0,leg:{p:"panel",c:"#2f5e70"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#f2b84a",c2:"#e08a2c",c3:"#ffffff",sole:"#ffffff",sole2:"#2a8c9c"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u767D\u5730\u306B\u3001\u85CD\u306E\u6C34\u306E\u8F2A",wear:[["yukata",{...Qi,c:"#f3f4ef",edge:"#c9d3d6",eri:"#f3f4ef",print:[{p:"ripple",g:.135,c:"#27517e",c2:"#5d9bb8",c3:"#d9604f"}],obi:"#27517e",obi2:"#4b7ba6",obi3:"#e8c56a"}]],shoe:["geta",{wood:"#c99a64",strap:"#27517e",strap2:"#ffffff"}]}],ren:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u5927\u304D\u306A\u8449\u306E\u958B\u895F\u30B7\u30E3\u30C4",wear:[["camp",{weave:"poplin",c:"#f4c23a",edge:"#b9841c",button:"#fff6dc",print:[{p:"leaf",g:.125,c:"#1f5f58",c2:"#2f8a6c",c3:"#e4503f",c4:"#fbe7a6"}]}],["shorts",{...Lx,c:"#34507e",edge:"#d99a4a",stitch:"#d99a4a",waist:"#34507e"}]],shoe:["sport",{c:"#e4503f",c2:"#f7d9a0",sole:"#2a2f3c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u7389\u306E\u30C1\u30E5\u30FC\u30EB\u3092\u3001\u8D64\u3044\u30B9\u30AB\u30FC\u30C8\u306B\u91CD\u306D\u308B",wear:[["tee",{...Nr,c:"#fbf7ec",rib:"#e4503f",hemTuck:1,print:[{p:"stripe",w:.009,g:.034,c:"#26304a",from:.9,to:1.2}]}],["skirt",{...Qi,c:"#d8463c",waist:"#d8463c",rib:"#26304a"}],["tulle",{weave:"organza",c:"#ffc9bd",alpha:.26,edge:"#f2a497",stitch:null,print:[{p:"dots",g:.085,w:.0062,c:"#26304a"}]}]],tights:{c:"#26304a",den:.72,leg:{p:"dots",c:"#141a2c"}},shoe:["canvas",{c:"#e4503f",c2:"#26304a",lace:"#ffffff",sole2:"#26304a"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u683C\u5B50\u306E\u30B7\u30E3\u30C4\u3092\u7FBD\u304A\u308B",wear:[["tee",{...Nr,c:"#26304a",rib:"#26304a",mark:[{on:"front",m:"sun",u:0,v:1.1,s:.15,c:"#f4c23a",c2:"#f4c23a"}]}],["shorts",{...dn,c:"#f1e6cc",waist:"#f1e6cc"}],["over",{...dn,c:"#fbf3df",edge:"#c96f4a",print:[{p:"madras",g:.105,c:"#e8743c",c2:"#2b8c8c",c3:"#f4c23a"}]}]],shoe:["espa",{...Qi,c:"#e8743c"}]},{id:"run",n:"\u904B\u52D5",say:"\u5927\u304D\u306A\u6C34\u7389\u3068\u3001\u5DE6\u53F3\u3067\u8272\u306E\u3061\u304C\u3046\u305D\u3067",wear:[["tee",{weave:"mesh",c:"#f4c23a",rib:"#26304a",sleeve:"#26304a",edge:"#b9841c",print:[{p:"dots",g:.13,w:.026,c:"#fff1c4",on:["front","back"]},{p:"block",b:[[.8,.9,"#e4503f"]],on:["front","back"]}]}],["runner",{weave:"poplin",c:"#26304a",side:"#e4503f",waist:"#26304a"}]],tights:{c:"#1c2233",den:.985,hem:.12,foot:0,leg:{p:"panel",c:"#e4503f"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#e4503f",c2:"#a92c2c",c3:"#ffe08a",sole:"#ffffff",sole2:"#26304a"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u7D3A\u5730\u306B\u3001\u56DE\u308B\u98A8\u8ECA",wear:[["yukata",{...Qi,c:"#232c4c",edge:"#131a33",eri:"#232c4c",print:[{p:"pinwheel",g:.135,c:"#f4c23a",c2:"#e4503f",c3:"#f6efe0",c4:"#232c4c"}],obi:"#f4c23a",obi2:"#e39a2a",obi3:"#e4503f"}]],shoe:["geta",{wood:"#7a4a32",strap:"#e4503f",strap2:"#ffe9b8"}]}],kaya:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"2\u672C\u305A\u3064\u306A\u3089\u3076\u3001\u7D30\u3044\u3057\u307E",wear:[["blouse",{...Qi,c:"#fbf8f0",edge:"#cfc4c4",rib:"#fbf8f0",button:"#e2dccb",print:[{p:"pin",w:.0028,g:.032,twin:1,c:"#7f6aa0"}]}],["skirt",{...dn,c:"#5c4674",rib:"#4d3a63"}]],tights:{c:"#2b2336",den:.62},shoe:["strappy",{c:"#3a2c3f",sole:"#6b5148",gloss:.3}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u82B1\u3092\u6563\u3089\u3057\u305F\u30B7\u30A2\u30FC\u306E\u7FBD\u7E54\u308A",wear:[["tee",{...Nr,c:"#f7f2ea",rib:"#efe7dc",mark:[{on:"front",m:"two",u:0,v:1.09,s:.1,w:.005,c:"#d9553f",c2:"#7f6aa0"}]}],["wide",{...dn,c:"#efe9dd",waist:"#efe9dd",edge:"#c4b9a8"}],["veil",{weave:"organza",c:"#c9b3df",alpha:.42,edge:"#9c80ba",stitch:null,print:[{p:"flock",g:.07,w:.0052,c:"#f8f1ff"}]}]],shoe:["strappy",{c:"#c9a06a",sole:"#e2c79c",gloss:.3}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u6731\u8272\u306E\u5C0F\u82B1\u306E\u30EF\u30F3\u30D4\u30FC\u30B9",wear:[["dress",{...Qi,c:"#fbf4ea",edge:"#d8a493",print:[{p:"floret",g:.062,c:"#d9553f",c2:"#7a8f62",c3:"#8d74ae"}]}]],shoe:["espa",{...dn,c:"#d9553f"}]},{id:"run",n:"\u904B\u52D5",say:"\u80F8\u306B2\u672C\u306E\u7DDA\u3002\u3059\u305D\u306B\u5207\u308C\u3053\u307F",wear:[["singlet",{weave:"mesh",c:"#e4553c",edge:"#a8331f",print:[{p:"stripe",w:.014,g:9,twin:1,c:"#fff6ea"},{p:"block",b:[[1.075,1.089,"#fff6ea"],[1.103,1.117,"#fff6ea"]]}]}],["runner",{weave:"poplin",c:"#2c2440",waist:"#2c2440"}]],tights:{c:"#2c2440",den:.985,hem:.46,foot:0,gloss:.12},shoe:["racer",{weave:"mesh",c:"#fbf6ec",c2:"#e4553c",c3:"#2c2440",sole:"#ffffff",sole2:"#e4553c"}]},{id:"yukata",n:"\u6D74\u8863",say:"2\u672C\u306E\u3057\u307E\u306B\u3001\u671D\u9854",wear:[["yukata",{...Qi,c:"#4a3a66",edge:"#2e2244",eri:"#4a3a66",print:[{p:"pin",w:.004,g:.052,twin:1,c:"#6b5890"},{p:"asagao",g:.17,c:"#e98fa6",c2:"#a9c4ee",c3:"#7fae8c"}],obi:"#f0e2c4",obi2:"#d9b98a",obi3:"#d9553f"}]],shoe:["geta",{wood:"#3b2a2c",strap:"#e98fa6",strap2:"#ffffff"}]}]};var N0={nagi:[{id:"cape",line:34e-5,toon:1,n:"\u96E8\u4E0A\u304C\u308A\u306E\u30B1\u30FC\u30D7",say:"\u5DE6\u306E\u524D\u304C\u9577\u3044\u3001\u306A\u306A\u3081\u306E\u3059\u305D\u3002\u96E8\u306E\u8272\u306E\u3001\u3046\u3059\u3044\u5E03",wear:[["knit",{weave:"none",c:"#343b45",edge:"#20252d",rib:"#343b45",print:[{p:"pin",w:.0022,g:.0085,c:"#2a3039"}]}],["slim",{weave:"denim",amt:.6,c:"#7f92a4",edge:"#4c5e72",waist:"#7f92a4",fold:"#223044",press:"#a9bac8",print:[{p:"dip",c:"#2b3a4b",from:.2,to:.86}]}],["cape",{weave:"none",c:"#a9dbe0",edge:"#6fb3bd",back:"#4d8f9e",gloss:.35,bind:"#2f7c8b",print:[{p:"drops",c:"#e4f7f8",c2:"#5fa9b5",top:1.2,bot:.74}],parts:{cord:"#e23b56"}}],["umbrella",{weave:"none",c:"#e23b56",parts:{wood:"#c79a62",metal:"#dfe5e8",strap:"#b02840"}}]],shoe:["rain",{weave:"none",c:"#f1f5f5",edge:"#b9c9cd",sole:"#2f7c8b",gloss:.5,parts:{lip:"#2f7c8b"}}]}]},z2=[{id:"nagi-no",who:"kaya",n:"\u51EA\u306E\u30AB\u30B7\u30E5\u30AF\u30FC\u30EB",say:"\u524D\u3067\u91CD\u306D\u3066\u53F3\u306E\u8170\u3067\u7D50\u3076\u3001\u9577\u3044\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u3059\u305D\u306F\u524D\u304C\u77ED\u304F\u3001\u5F8C\u308D\u304C\u9577\u3044",items:"\u9EA6\u308F\u3089\u5E3D\u5B50\u3001\u771F\u73E01\u7C92\u306E\u9996\u98FE\u308A\u3001\u91D1\u306E\u5E73\u3089\u306A\u30B5\u30F3\u30C0\u30EB",band:0,wear:[["kachi",{weave:"poplin",amt:.6,c:"#fbfcfa",edge:"#c9dde4",back:"#cfe6ee",stitch:null,fold:"#a9cbd9",print:[{p:"dip",c:"#a4d8e8",from:.2,to:.95}],parts:{trim:"#d9b25a",sash:"#f3f8f8"}}],["strawhat",{weave:"none",c:"#ead2a0",edge:"#b98f52",parts:{ribbon:"#5fa9c4",tail:"#5fa9c4"}}],["pearl",{weave:"none",c:"#fffaf2",gloss:.6,parts:{chain:"#d9b25a"}}]],shoe:["strappy",{c:"#d9b25a",sole:"#ecd9a8",gloss:.6}]},{id:"yubae",who:"kaya",band:0,n:"\u5915\u6620\u3048\u306EV\u30CD\u30C3\u30AF",say:"\u305D\u3067\u306E\u306A\u3044V\u30CD\u30C3\u30AF\u3068\u3001\u8170\u306E\u9AD8\u3044\u5E83\u3044\u30BA\u30DC\u30F3\u3002\u3046\u3059\u3044\u9577\u3044\u7FBD\u7E54\u308A\u3092\u91CD\u306D\u308B",items:"\u3057\u305A\u304F\u5F62\u306E\u91D1\u306E\u8033\u98FE\u308A\u3001\u7D30\u3044\u9769\u306E\u5E2F\u3001\u7DE8\u3093\u3060\u304B\u3054\u30D0\u30C3\u30B0",wear:[["vtop",{weave:"poplin",amt:.6,c:"#f08a72",back:"#e07c66",edge:"#c65a48",stitch:null,fold:"#b9474a",parts:{trim:"#fbd9b8"}}],["flow",{...dn,amt:.6,c:"#f9c9a8",back:"#eeb48e",edge:"#d99a78",waist:"#f9c9a8",fold:"#d08a62",print:[{p:"dip",c:"#ee9a72",from:.05,to:.55}]}],["haori",{weave:"organza",c:"#f7a58a",alpha:.42,edge:"#e2765c",stitch:null,fold:"#dc6f5a",print:[{p:"dip",c:"#ea7a80",from:.3,to:.95,on:["front","back"]}],parts:{trim:"#0f6b6b"}}],["belt",{weave:"leather",c:"#0f6b6b",gloss:.3,parts:{buckle:"#e6bd58"}}],["hoops",{weave:"none",c:"#e6bd58",gloss:.8}],["basket",{weave:"none",c:"#dcb277",edge:"#8f6233",band:"#0f6b6b",parts:{handle:"#8a5a34"}}]],shoe:["strappy",{c:"#0f6b6b",sole:"#d9b98a",gloss:.3}]},{id:"yoru",who:"kaya",band:0,n:"\u591C\u306E\u6D77\u306E\u30EA\u30CD\u30F3",say:"\u9EBB\u306E\u3001\u4E0A\u4E0B\u304C\u7D9A\u304F\u3064\u306A\u304E\u3002\u80CC\u4E2D\u3092\u5C11\u3057\u958B\u3051\u3001\u5E45\u306E\u5E83\u3044\u5E03\u3067\u8170\u3092\u3057\u3081\u308B",items:"\u7D79\u306E\u30B9\u30AB\u30FC\u30D5\u3001\u9280\u306E\u8155\u8F2A\u3001\u30B5\u30F3\u30B0\u30E9\u30B9\u3001\u9EBB\u3072\u3082\u306E\u539A\u5E95\u30B5\u30F3\u30C0\u30EB",wear:[["vback",{...dn,amt:.8,c:"#2b3b63",back:"#26345a",edge:"#141f3d",stitch:null,fold:"#17233f",parts:{trim:"#3c4f7d"}}],["linenpant",{...dn,amt:.8,c:"#2b3b63",edge:"#141f3d",waist:"#2b3b63",fold:"#17233f"}],["obisash",{...dn,amt:.5,c:"#efe6d2",edge:"#c9bb9c",fold:"#b6a684"}],["scarf",{weave:"none",c:"#e9edf2",c2:"#5e76ac",gloss:.5}],["bangle",{weave:"none",c:"#d7dde6",gloss:.9}],["shades",{weave:"none",c:"#2a2f3c",gloss:.7,parts:{lens:"#0c0f18",frame:"#c4ccd8"}}]],shoe:["wedge",{...dn,c:"#efe6d2",gloss:.05}]},{id:"namiuchi",who:"nagi",n:"\u6CE2\u3046\u3061\u304E\u308F\u306E\u30A2\u30B9\u30EA\u30FC\u30C8",say:"\u9996\u3067\u3068\u3081\u308B\u77ED\u3044\u4E0A\u7740\u3068\u3001\u308F\u304D\u306B\u5207\u308C\u3053\u307F\u306E\u3042\u308B\u8170\u306E\u9AD8\u3044\u30BA\u30DC\u30F3\u3002\u80CC\u4E2D\u306F\u3001\u3072\u3082\u304C\u4EA4\u308F\u308B",items:"\u7DE8\u307F\u3072\u3082\u306E\u5E2F\u3001\u30D0\u30A4\u30B6\u30FC\u3001\u9632\u6C34\u306E\u8155\u6642\u8A08\u3001\u8DB3\u9996\u306E\u3072\u3082\u3001\u6C34\u8FBA\u306E\u30B5\u30F3\u30C0\u30EB",wear:[["halter",{weave:"jersey",amt:.6,c:"#f2705a",back:"#d95a48",edge:"#c24a3a",stitch:null,band:"#ffffff",band2:"#0f6b6b",parts:{trim:"#ffffff"}}],["inner",{weave:"jersey",amt:.5,c:"#0f6b6b",edge:"#0a4a4c",waist:"#0f6b6b"}],["surf",{weave:"poplin",amt:.6,c:"#fbfaf5",back:"#e9e6dc",edge:"#c9cfcc",waist:"#f2705a",side:"#f2705a",fold:"#b9c6cc",parts:{trim:"#0f6b6b"}}],["braid",{weave:"none",c:"#ffffff",parts:{a:"#0f6b6b",b:"#fff6e6",c:"#f2b45a"}}],["visor",{weave:"none",c:"#fbfaf5",edge:"#c9cfcc",band2:"#f2705a",parts:{brim:"#f2705a"}}],["watch",{weave:"none",c:"#0f6b6b",gloss:.4,dial:"#12343a",mark:"#ffffff",parts:{strap:"#0f6b6b",case:"#d7dde6"}}],["anklet",{weave:"none",c:"#ffffff",parts:{cord:"#fff6e6",bead:"#0f6b6b"}}]],shoe:["sport",{c:"#0f6b6b",c2:"#f7d9a0",sole:"#f1ede0",sole2:"#f2705a"}]},{id:"kaze",who:"kaya",band:0,n:"\u7802\u306E\u98A8\u306E\u8E0A\u308A\u5B50",say:"\u80A9\u3092\u51FA\u3057\u305F\u5E2F\u306E\u4E0A\u7740\u3068\u3001\u7247\u304C\u308F\u304C\u958B\u304F\u5DFB\u304D\u30B9\u30AB\u30FC\u30C8\u3002\u5185\u304C\u308F\u306B\u3001\u540C\u3058\u8272\u306E\u77ED\u3044\u30BA\u30DC\u30F3\u3092\u306F\u304F",items:"\u98FE\u308A\u7389\u306E\u8170\u3072\u3082\u3001\u91CD\u306D\u305F\u8155\u8F2A\u3001\u65E5\u3088\u3051\u306E\u9577\u3044\u5E03\u3001\u7DE8\u307F\u4E0A\u3052\u306E\u30B5\u30F3\u30C0\u30EB",wear:[["bando",{weave:"poplin",amt:.5,c:"#a8482f",back:"#8f3b26",edge:"#7a2f1e",stitch:null,fold:"#6d2417",band:"#d9a441",parts:{trim:"#d9a441"}}],["inner",{weave:"jersey",amt:.5,c:"#a8482f",edge:"#7a2f1e",waist:"#a8482f"}],["maki",{weave:"poplin",amt:.5,c:"#e2c08e",back:"#cfa872",edge:"#b98d56",stitch:null,fold:"#b07a48",rib:"#a8482f",print:[{p:"dip",c:"#b4573a",from:.24,to:.74}],parts:{trim:"#d9a441"}}],["kazenuno",{weave:"organza",c:"#8fcbe0",alpha:.4,edge:"#4f9db8",stitch:null,fold:"#4f9db8",parts:{trim:"#d9a441"}}],["beads",{weave:"none",c:"#ffffff",gloss:.6,parts:{gold:"#e0b04a",sky:"#4fa9cc"}}],["stack",{weave:"none",c:"#ffffff",gloss:.7,parts:{gold:"#e0b04a",sky:"#4fa9cc"}}]],shoe:["laceup",{c:"#8a4a2c",sole:"#d9b98a",gloss:.2}]},{id:"asageiko",who:"ren",n:"\u671D\u7A3D\u53E4\u306E\u683C\u95D8\u5BB6",say:"\u534A\u305D\u3067\u306E\u9053\u7740\u306E\u4E0A\u7740\u3068\u3001\u308F\u304D\u306B\u5207\u308C\u3053\u307F\u306E\u3042\u308B\u3001\u3072\u3056\u4E0A\u306E\u30BA\u30DC\u30F3\u3002\u4E2D\u306B\u3001\u767D\u3044\u904B\u52D5\u7528\u306E\u4E0A\u7740\u3092\u7740\u308B",items:"\u6731\u306E\u5E2F\u3001\u624B\u3068\u624B\u9996\u306E\u5E03\u3001\u8DB3\u9996\u306E\u30B5\u30DD\u30FC\u30BF\u30FC\u3001\u9AEA\u3092\u307E\u3068\u3081\u308B\u3072\u3082",wear:[["yback",{weave:"jersey",amt:.6,c:"#fbf8f0",back:"#e6e0d2",edge:"#c9c1ae",stitch:null,band:"#fbf8f0",parts:{trim:"#d8452f"}}],["dogigi",{weave:"linen",amt:.9,scale:.8,c:"#efe6d2",back:"#d9ceb4",edge:"#c0b291",fold:"#b3a583",stitch:null,eri:"#24305a",parts:{eri:"#24305a",trim:"#24305a"}}],["inner",{weave:"jersey",amt:.5,c:"#24305a",edge:"#131b38",waist:"#24305a"}],["dogi",{weave:"linen",amt:.7,c:"#efe6d2",back:"#d9ceb4",edge:"#c0b291",waist:"#efe6d2",fold:"#b3a583",side:"#24305a",parts:{trim:"#24305a"}}],["kumiobi",{weave:"poplin",amt:.5,c:"#d8452f",edge:"#a92c1c"}],["handwrap",{weave:"linen",amt:.6,c:"#f3ecdc",edge:"#c0b291"}]],shoe:["support",{weave:"jersey",c:"#24305a",gloss:0}]}],Px=["tee","singlet","camp","over","blouse","dress","yukata","knit","kachi","vtop","vback","halter","bando","yback","dogigi"],Ix=["skirt","wide","shorts","runner","dress","yukata","slim","kachi","flow","linenpant","inner"];function U0(i){let e=i.wear.filter(([,n])=>!(n.alpha<1)).map(([n])=>n),t=[];return e.some(n=>Px.includes(n)&&n!=="over")||t.push("\u900F\u3051\u306A\u3044\u4E0A\u7740\u304C\u306A\u3044"),e.some(n=>Ix.includes(n))||t.push("\u900F\u3051\u306A\u3044\u30B9\u30AB\u30FC\u30C8\u304B\u30BA\u30DC\u30F3\u304C\u306A\u3044"),t}var Dx=/^slim$/,O0=[.941,.69,.643];async function k0(i){let e=await fetch(i);if(!e.ok)throw new Error("wear.bin "+e.status);let t=new Uint8Array(await e.arrayBuffer());t[0]===31&&t[1]===139&&(t=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let n=new DataView(t.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a={};for(let l of s)a[l.name]={h:l,make(){if(this.g)return this.g;let d=t.slice(r+l.at,r+l.at+l.bin).buffer,m=new Ot,u=l.n,g=0,x=(T,y)=>{let h=new T(d,g,y);return g+=h.byteLength,h};m.setIndex(new Ct(x(Uint16Array,l.ni),1));for(let[T,y,h,_]of[["position",Uint16Array,3,1],["uv",Uint16Array,2,1],["normal",Int8Array,3,1],["si",Uint8Array,4,0],["sw",Uint8Array,4,1],["ex",Uint8Array,3,1]])m.setAttribute(T,new Ct(x(y,u*h),h,!!_));return this.g=m}};let o=l=>{let d=l.geometry,m=d.attributes,u=l.material.uniforms,g=u.map.value.image,x=document.createElement("canvas");x.width=g.width,x.height=g.height;let T=x.getContext("2d",{willReadFrequently:!0});T.drawImage(g,0,0);let y=T.getImageData(0,0,x.width,x.height).data,h=[];for(let _=0;_<m.position.count;_++){if(m.sway.getX(_)>0||Math.hypot(...O0.map((b,p)=>m.shade.getComponent(_,p)-b))>.03)continue;let S=Math.abs(u.uLo.value.x+m.position.getX(_)*u.uSz.value.x),A=u.uLo.value.y+m.position.getY(_)*u.uSz.value.y;if(!(S>.5||A>1.31&&A<1.36&&S<.05))continue;let L=(Math.min(x.height-1,Math.floor(m.uv.getY(_)*x.height))*x.width+Math.min(x.width-1,Math.floor(m.uv.getX(_)*x.width)))*4;h.push([y[L],y[L+1],y[L+2]])}return h.length?(h.sort((_,S)=>_[0]+_[1]+_[2]-S[0]-S[1]-S[2]),h[Math.floor(h.length*.6)].map(_=>_/255)):[.95,.8,.7]};function c(l,d,m){m=m||{};let u=U0(d);if(u.length)throw new Error(d.id+"\uFF1A"+u.join("\u3001"));let g=l.root.children.find(de=>de.isMesh&&de.geometry.attributes.shade),x=g.material.uniforms,T=g.geometry,y=m.px||900,h=new Jt,_=[],S=o(g),A=new ee,L=()=>{if(!x.uSkin)return A.fromArray(S);A.fromArray(S).multiply(x.uSkin.value)};L();let b=d.wear.filter(([,de])=>!(de.alpha<1)).map(([de])=>a[de].h.hide),p=Math.max(0,...b.map(de=>de.arm||0)),w=x.uFig&&p>=.225,B=l.root.children.filter(de=>de.isMesh&&de.geometry.attributes.shade).map(de=>{let xe=de.geometry,Re=xe.attributes,U=xe.index,E=U?U.count:Re.position.count,te=U?_e=>U.getX(_e):_e=>_e,ve=[],pe=(_e,ye)=>d.band===0&&ye>1.4&&Math.hypot(...[.788,.737,.796].map((oe,he)=>Re.shade.getComponent(_e,he)-oe))<.012;for(let _e=0;_e<E;_e+=3){let ye=te(_e),oe=Math.abs(x.uLo.value.x+Re.position.getX(ye)*x.uSz.value.x),he=x.uLo.value.y+Re.position.getY(ye)*x.uSz.value.y,Ae=Re.sway.getX(ye)>0||Math.abs(Re.shade.getZ(ye)-.353)<.004,Ie=Math.hypot(...O0.map((q,me)=>Re.shade.getComponent(ye,me)-q))<.03;pe(ye,he)||(Ae||he>1.355||Ie&&(oe>(w&&he>1.1?p-.012:.53)||oe<.075&&he>1.308))&&ve.push(ye,te(_e+1),te(_e+2))}return xe.setIndex(ve),[xe,U]}),f=Array.from({length:6},()=>new ee),v=Array.from({length:6},()=>new ee),M={uB:x.uB,uFig:x.uFig||o0(),uBr:x.uBr,uH:x.uH,uAt:x.uAt,uSway:{value:new ee},uHip:{value:new ee},uHang:{value:[new ee(0,-1,0),new ee(0,-1,0)]},uJ:{value:f},uArm:{value:v}},R=(()=>{let de=document.createElement("canvas");de.width=de.height=4;let xe=de.getContext("2d");return xe.fillStyle="#fff",xe.fillRect(0,0,4,4),de})();function D(de,xe,Re){let U=a[de];if(!U)throw new Error("\u670D\u304C\u306A\u3044 "+de);let E=U.make(),te=new lr(xe?B0(U.h,xe,Math.min(xe.px||y,2048/Math.max(...U.h.size))):R);te.colorSpace=un,te.flipY=!1,te.anisotropy=8;let ve=d.line&&!(Re.alpha<1)?d.line:0,pe=_h(M,U.h,te,{toon:d.toon,...Re}).concat(ve?_h(M,U.h,te,{...Re,edge:ve}):[]),_e=pe.map((ye,oe)=>{let he=new At(E,ye);return he.frustumCulled=!1,he.renderOrder=Re.alpha<1?20+oe:0,h.add(he),he});return _.push({name:de,L:_e,t:te,g:E}),_e}let C=(de,xe)=>de.forEach(Re=>Re.geometry=xe),P=(de,xe)=>{let Re=a[de],U=Re.make().clone(),E=U.attributes.position,te=Re.h.lo,ve=Re.h.hi,pe=[];for(let _e=0;_e<U.index.count;_e+=3){let ye=[0,1,2].map(oe=>U.index.getX(_e+oe));ye.some(oe=>xe(Math.abs(te[0]+E.getX(oe)*(ve[0]-te[0])),te[1]+E.getY(oe)*(ve[1]-te[1])))&&pe.push(...ye)}return U.setIndex(pe),U},N=Math.min(9,...b.map(de=>de.leg||9)),G=a[d.shoe[0]].h.hide.foot,H=d.tights,X={weave:"skin",amt:0,tone:A};if(!w){let de=D("arms",null,{...X,sink:.035});p&&C(de,P("arms",xe=>xe>p))}d.wear.some(([de])=>/^(halter|bando|yback)$/.test(de))&&D("midriff",{c:"#ffffff"},X);{let de=D("chest",null,{...X,grow:-.0015});p&&C(de,P("chest",xe=>xe<.07))}let Z=H?{weave:H.weave||"tights",base:H.c,tone:null,under:A,den:H.den,gloss:H.gloss||0,amt:H.den<.9?.25:.5}:null,O=N>1?.8:N;(!H||H.hem)&&!a[d.shoe[0]].h.hide.shin&&C(D("legs",null,X),P("legs",(de,xe)=>xe<(H?H.hem+.02:O))),H&&C(D("legs",{c:H.c,leg:H.leg,px:H.leg?2200:0},{...Z,grow:.0016,lift:.001}),P("legs",(de,xe)=>xe<O&&xe>(H.hem||0))),G&&H&&H.foot!==0&&a.ankles&&D("ankles",{c:H.c,leg:H.leg,px:H.leg?2200:0},{...Z,grow:.0016,lift:.001}),G||(H&&H.foot!==0?D("feet",{c:H.c},{...Z,grow:4e-4}):D("feet",{c:"#ffffff",parts:{nail:"#ffd9d0"}},X));let F=new Ge(0,-1,0,1),k=new ee,V=new Ge(0,-1,0,1),j=new ee,J=new ee(0,0,1),z=.745,K=0,ie=de=>d.wear.some(([xe])=>xe===de),re=d.wear.filter(([de])=>a[de].h.hide.hem),Y=ie("skirt"),se=Y?9:Math.min(9,...re.filter(([de,xe])=>de!=="over"&&!(xe.alpha<1)).map(([de])=>a[de].h.hide.hem)),Q={tee:.013,singlet:.012,camp:.016,blouse:.014,over:.026,sheer:.025,veil:.03,tulle:.026,haori:.052},ne={knit:.005,taper:.01,slim:.01,barrel:.01,trail:.022,float:.03,bishop:.006,letter:.02,lapel:.026,belt:.016,post:.023,cape:.034,umbrella:.004,strawhat:.004,pearl:.012,kachi:.006,flow:.01,linenpant:.01,basket:.003,hoops:.004,scarf:.004,bangle:.003,shades:.014,obisash:.014,inner:.004,halter:.006,bando:.006,yback:.006,surf:.016,dogi:.008,maki:.016,braid:.022,beads:.022,kumiobi:.016,visor:.004,watch:.003,anklet:.003,stack:.003,handwrap:.004,dogigi:.011};for(let[de,xe]of d.wear){let Re=re.some(([E])=>E===de),U=Y&&Re&&!(xe.alpha<1);D(de,xe,{stick:de==="umbrella"?F:de==="basket"?V:null,grip:de==="basket"?j:k,aim:de==="basket"?J:null,back:xe.back,lift:ne[de]?ne[de]:xe.alpha<1?.045:de==="over"?.013:Re?.009:Y?.014:.004,strap:de==="yback"&&ie("dogigi")?.003:de==="singlet"||de==="dress"||de==="knit"?.034:/^(kachi|vtop|vback)$/.test(de)?.02:/^(halter|yback)$/.test(de)?.012:0,weave:xe.weave,base:xe.c,alpha:xe.alpha,gloss:xe.gloss,amt:xe.amt,scale:xe.scale,pad:U?0:Q[de],drape:Re?[1.5,0]:null,toon:de==="maki"?.05:/^(flow|linenpant|surf|dogi|inner)$/.test(de)?.3:d.toon&&Dx.test(de)?.45:d.toon,cape:de==="cape"?.043:0,dent:/^(cape|umbrella|strawhat|pearl|hoops|scarf|bangle|basket|shades|surf|dogi|braid|beads|kumiobi|visor|watch|anklet|stack|handwrap)$/.test(de)?0:de==="maki"?.026:de==="singlet"||de==="dress"||de==="kachi"||de==="vtop"||de==="vback"||de==="knit"?.05:.046,tuck:U?[.985,.19]:null,clip:de==="inner"?[-9,ie("maki")?.94:.87]:U?[.978,9]:!Re&&!/^(kumiobi|yback|handwrap)$/.test(de)&&se<9&&!(xe.alpha<1)?[-9,se+.03]:null}).forEach(E=>{de!=="over"&&Re&&ie("over")&&(E.geometry=P(de,(te,ve)=>te<(ve>1?.1:.15)))})}{let[de,xe]=d.shoe;D(de,xe,{lift:.003,fine:a[de].h.panels.upper,weave:xe.weave||(de==="strappy"?"leather":de==="geta"?"wood":de==="canvas"?"poplin":"none"),gloss:xe.gloss==null?.06:xe.gloss})}l.root.add(h);let fe=a[d.shoe[0]].h.lift*x.uH.value,be=de=>({p:de.clone(),v:new ee}),ue=be(new ee),Ee=[be(new ee(0,-1,0)),be(new ee(0,-1,0))],ge=new ee,Te=new ee,He=new ee,Oe=new ee,W=!0,Pe=(de,xe,Re,U)=>{for(let E=0,te=Math.max(1,Math.ceil(U/.008)),ve=U/te;E<te;E++)de.v.addScaledVector(ge.copy(Te).sub(de.p).multiplyScalar(xe).addScaledVector(de.v,-Re),ve),de.p.addScaledVector(de.v,ve)},Ve=(de,xe)=>(xe.copy(l.bone(de)).sub(x.uAt.value).divideScalar(x.uH.value),xe);function je(de,xe){xe=xe||{},L();let Re=xe.yaw||0,U=xe.v||0,E=x.uB.value,te=Math.sin(Re),ve=Math.cos(Re);["leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot"].forEach((_e,ye)=>Ve(_e,f[ye])),["leftUpperArm","leftLowerArm","leftHand","rightUpperArm","rightLowerArm","rightHand"].forEach((_e,ye)=>Ve(_e,v[ye]));{let _e=v[4],ye=v[5];k.copy(ye).addScaledVector(ge.copy(ye).sub(_e).normalize(),.075);let oe=Math.min(1,(k.y+fe/x.uH.value)/z),he=Math.sqrt(1-oe*oe),Ae=Math.cos(Re),Ie=Math.sin(Re);ge.set((-.8*Ae+.6*Ie)*he,-oe,(.8*Ie+.6*Ae)*he);let q=Math.max(0,Math.min(1,(U-.8)/1.2));K+=(q-K)*(W?1:1-Math.exp(-de/.18));let me=.42*Math.max(0,Math.min(1,((ye.x-(f[0].x+f[3].x)/2)*te+(ye.z-(f[0].z+f[3].z)/2)*ve)/.2));ge.lerp(Te.set(-te*me-Ae*.08,-.9,-ve*me+Ie*.08),K).normalize(),F.set(ge.x,ge.y,ge.z,1),k.addScaledVector(ge,-.035*K),k.x-=Ae*.02*K,k.z+=Ie*.02*K}if(xe.hold){let ye=(oe,he,Ae,Ie,q)=>q.set(E[51].x*oe+E[51].y*he+E[51].z*Ae+E[51].w*Ie,E[52].x*oe+E[52].y*he+E[52].z*Ae+E[52].w*Ie,E[53].x*oe+E[53].y*he+E[53].z*Ae+E[53].w*Ie);ye(-.6125,1.2475,-.025,1,k),ye(0,0,-1,0,ge).normalize(),ge.y-=.7*(1-.6*K),ge.normalize(),F.set(ge.x,ge.y,ge.z,1),k.addScaledVector(ge,-.03*K)}{let _e=v[1],ye=v[2],oe=Math.sin(Re),he=Math.cos(Re),Ae=Math.min(1,U/5);j.copy(ye).addScaledVector(ge.copy(ye).sub(_e).normalize(),.078),j.x+=he*.012,j.z-=oe*.012,ge.set(he*(.1+.16*Ae)-te*.24*Ae,-1,-oe*(.1+.16*Ae)-ve*.24*Ae).normalize(),V.set(ge.x,ge.y,ge.z,1),J.set(te,0,ve)}M.uHip.value.copy(f[0]).add(f[3]).multiplyScalar(.5);let pe=M.uHip.value;W&&He.copy(pe),Oe.copy(pe).sub(He).divideScalar(Math.max(de,.001)),He.copy(pe),Te.set(-te*Math.min(.09,U*.017)-Oe.x*.05,-Math.max(-.4,Math.min(.4,Oe.y))*.05,-ve*Math.min(.09,U*.017)-Oe.z*.05),W&&(ue.p.copy(Te),ue.v.set(0,0,0)),Pe(ue,90,11,Math.min(de,.05)),M.uSway.value.copy(ue.p),[["left",1],["right",-1]].forEach(([,_e],ye)=>{let oe=(ye?15:7)*3;Te.set(-E[oe].y,-E[oe+1].y,-E[oe+2].y).multiplyScalar(.22);let he=Math.max(0,-E[oe+1].x*_e),Ae=.3+.55*he+U*.05,Ie=.16+.1*he;Te.x+=Math.cos(Re)*_e*Ie-te*Ae,Te.z+=-Math.sin(Re)*_e*Ie-ve*Ae,Te.y-=1,Te.normalize(),W&&(Ee[ye].p.copy(Te),Ee[ye].v.set(0,0,0)),Pe(Ee[ye],70,9,Math.min(de,.05)),M.uHang.value[ye].copy(Ee[ye].p)}),W=!1}return{root:h,step:je,off:()=>{l.root.remove(h);for(let[de,xe]of B)de.setIndex(xe);for(let de of _){de.t.dispose();for(let xe of de.L)xe.material.dispose(),xe.geometry!==de.g&&xe.geometry.dispose()}},lift:fe,reset(){W=!0},tris:_.reduce((de,xe)=>de+xe.L[0].geometry.index.count/3,0)+T.index.count/3,draws:_.reduce((de,xe)=>de+xe.L.length,1),skin:A,U:M,made:_}}return{dress:c,items:a}}var mt=i=>document.getElementById(i),Ah=(i,e,t)=>Math.max(e,Math.min(t,i)),Si=new URLSearchParams(location.search),Ur=i=>Object.entries(i).map(([e,t])=>[e,t.name||t.n,t.say||""]),Gs={skin:[["","\u3082\u3068\u306E\u808C",""],...Ur(Ir)],lens:Ur(ml),set:Ur(Us),care:[...Ur(li),["all","\u305C\u3093\u3076","\u4E0A\u306E\u54C1\u3092\u3001\u5168\u90E8\u4F7F\u3063\u305F\u6642"]]};for(let i in bn)Gs[i]=[["","\u3064\u3051\u306A\u3044",""],...Ur(bn[i].of)];var G0=[["set","\u3072\u3068\u305D\u308D\u3044"],...Object.keys(bn).filter(i=>!bn[i].wait).map(i=>[i,bn[i].n])],Fx={make:"\u5316\u7CA7",care:"\u624B\u5165\u308C",skin:"\u808C",lens:"\u30B3\u30F3\u30BF\u30AF\u30C8"},V0={face:[-.22,.02,1,0,.86],eye:[-.12,.02,2,.002,1],lip:[.12,.02,2,-.05,.6],body:[-.5,.03,0,0,1]},Bx={lid:"eye",line:"eye",lash:"eye",brow:"eye",lip:"lip",warm:"eye",lens:"eye"},Nx={day:[[.5,.46,.38],[.66,.7,.76],[.5,.5,.48]],dusk:[[.62,.38,.22],[.5,.48,.62],[.42,.36,.36]],cloud:[[.14,.14,.14],[.8,.84,.88],[.6,.62,.64]]},W0=(i,e)=>Gs[i].some(([t])=>t===e),Ml=(i,e)=>W0(i,Si.get(i))?Si.get(i):e,we={tab:Fx[Si.get("tab")]?Si.get("tab"):"make",kind:G0.some(([i])=>i===Si.get("kind"))?Si.get("kind"):"set",skin:Ml("skin",""),lens:Ml("lens","none"),set:Ml("set","after"),sel:{},care:Ml("care","lotion"),hour:3,before:!1,light:"day",yaw:-.22,pitch:.02,near:1,dy:0,zoom:.86,to:null};Object.assign(we.sel,Us[we.set].of);for(let i in bn)W0(i,Si.get(i))&&(we.sel[i]=Si.get(i));var pn=null,z0=0,Sh=0,Hs=new zo({canvas:mt("cv"),antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),X0=new nr,Ji=new Yt(24,1,.02,60);Hs.setClearColor(0,0);Ji.layers.enable(1);Pt.uBg.value.setRGB(.9,.95,.97);Pt.uTop.value.setRGB(.8,.9,.96);Pt.uFog.value=0;Pt.uDay.value=1;Pt.uKeep.value=0;Pt.uSun.value.set(.5,.72,.62).normalize();var Th=()=>{let i=Nx[we.light];Pt.uSunC.value.set(...i[0]),Pt.uSkyC.value.set(...i[1]),Pt.uGndC.value.set(...i[2]),mt("stage").dataset.light=we.light},Or=()=>we.tab==="make"?we.kind:we.tab,Y0=(i=Or())=>bn[i]?we.sel[i]||"":we[i],Ux=(i,e)=>{let t=oh(ah),n=i==="sun"?1:0;if(i==="all")for(let s in li)t.use(s);else i&&t.use(i);return t.step(e,n).now()};function ji(){if(!pn)return;pn.skin(we.skin),pn.lens(we.lens);let i=Or(),e={...we.sel};we.tab==="care"?e={}:we.before&&(i==="set"?e={}:delete e[i]),pn.cosme(e),pn.care(we.tab!=="care"?{}:we.before?oh(ah).step(we.hour,we.care==="sun"?1:0).now():Ux(we.care,we.hour))}var Eh=i=>{z0+=i,pn.set({mode:"run",hold:!0,x:0,y:pn.w.lift,z:0,yaw:0,v:0,vy:0,bank:0,pitch:0,tilt:0,surf:0,coast:!1},z0,i),pn.w.step(i,{v:0,yaw:0,hold:1})};function Ch(){let i=mt("stage").clientWidth,e=mt("stage").clientHeight,t=Math.min(2,devicePixelRatio||1);if((Hs.domElement.width!==Math.floor(i*t)||Hs.domElement.height!==Math.floor(e*t))&&(Hs.setPixelRatio(t),Hs.setSize(i,e,!1),Pt.uRes.value.set(i/2,e/2),Pt.uPx.value=.62),!pn)return;let n=i/e,s=pn.head(),r=Math.min(1,we.near),a=Math.max(0,we.near-1),o=.8*(1-r)+(s.y+.02+.025*a)*r+we.dy,c=Math.max(1.86*(1-r)+(.38-.27*a)*r,(1.02*(1-r)+(.32-.16*a)*r)/n),l=c/2/Math.tan(Ji.fov*Math.PI/360)*we.zoom+.2*(1-r),d=Math.cos(we.pitch),m=s.x*r,u=s.z*r;Ji.aspect=n,Ji.position.set(m+Math.sin(we.yaw)*d*l,o+Math.sin(we.pitch)*l,u+Math.cos(we.yaw)*d*l),Ji.lookAt(m,o,u),Ji.updateProjectionMatrix(),Hs.render(X0,Ji)}function Ki(){let i=Or(),e=Gs[i],t=e.findIndex(([r])=>r===Y0(i)),n=we.tab==="care";for(let r of mt("tabs").children)r.setAttribute("aria-selected",r.dataset.v===we.tab);mt("kinds").hidden=we.tab!=="make";for(let r of mt("kinds").children){let a=r.dataset.v;r.setAttribute("aria-pressed",a===we.kind),r.classList.toggle("on",a!=="set"&&!!we.sel[a])}mt("what").textContent=t<0?"\u81EA\u5206\u3067\u5408\u308F\u305B\u305F\u5316\u7CA7":e[t][1],mt("say").textContent=t<0?"":e[t][2],mt("nth").textContent=t<0?"":`${t+1} / ${e.length}`,mt("ba").hidden=!(we.tab==="make"||n);for(let r of mt("ba").children)r.setAttribute("aria-pressed",r.dataset.v==="1"===we.before);mt("time").hidden=!n,mt("hour").value=we.hour,mt("hn").textContent=we.care==="sun"?`\u65E5\u306A\u305F\u3067 ${we.hour}\u6642\u9593`:`\u4F7F\u3063\u3066\u304B\u3089 ${we.hour}\u6642\u9593`,mt("fict").hidden=!(we.tab==="make"||n);let s=new URLSearchParams;if(we.skin&&s.set("skin",we.skin),we.lens!=="none"&&s.set("lens",we.lens),we.tab!=="make"&&s.set("tab",we.tab),n&&s.set("care",we.care),we.tab==="make"){we.kind!=="set"&&s.set("kind",we.kind),we.set&&s.set("set",we.set);let r=Us[we.set]?Us[we.set].of:{};for(let a in bn)(we.sel[a]||"")!==(r[a]||"")&&s.set(a,we.sel[a]||"")}history.replaceState(null,"",s.size?"?"+s:location.pathname)}function bl(i){let e=Or(),t=Gs[e],n=t.findIndex(([r])=>r===Y0(e)),s=t[(Math.max(n,0)+i+t.length)%t.length][0];we.before=!1,bn[e]?s?we.sel[e]=s:delete we.sel[e]:we[e]=s,e==="set"&&(we.sel={...Us[s].of}),e==="care"&&(we.hour=s==="sun"?6:3,wl()),ji(),Ki()}var q0=i=>{we.to=V0[i];for(let e of mt("views").children)e.dataset.v&&e.setAttribute("aria-pressed",e.dataset.v===i)},wl=()=>q0(Bx[we.tab==="care"?we.care:Or()]||"face");for(let[i,e]of G0){let t=document.createElement("button");t.dataset.v=i,t.textContent=e,mt("kinds").append(t)}mt("kinds").addEventListener("click",i=>{let e=i.target.closest("button");e&&(we.kind=e.dataset.v,we.before=!1,bn[we.kind]&&!we.sel[we.kind]&&(we.sel[we.kind]=Gs[we.kind][1][0]),e.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),ji(),Ki(),wl())});mt("ba").addEventListener("click",i=>{let e=i.target.closest("button");e&&(we.before=e.dataset.v==="1",ji(),Ki())});mt("hour").addEventListener("input",()=>{we.hour=+mt("hour").value,ji(),Ki()});mt("prev").addEventListener("click",()=>bl(-1));mt("next").addEventListener("click",()=>bl(1));mt("tabs").addEventListener("click",i=>{let e=i.target.closest("button");e&&(we.tab=e.dataset.v,we.before=!1,ji(),Ki(),wl())});var H0={day:"\u6674\u308C",dusk:"\u5915\u65B9",cloud:"\u304F\u3082\u308A"};mt("views").addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;if(e.dataset.v)return q0(e.dataset.v);let t=Object.keys(H0);we.light=t[(t.indexOf(we.light)+1)%t.length],mt("sun").textContent=H0[we.light],Th()});{let i=mt("cv"),e=new Map,t=0;i.addEventListener("pointerdown",n=>{i.setPointerCapture(n.pointerId),e.set(n.pointerId,[n.clientX,n.clientY]),t=0,we.to=null}),i.addEventListener("pointermove",n=>{let s=e.get(n.pointerId);if(s&&(e.size===1&&(we.yaw-=(n.clientX-s[0])*.008,we.pitch=Ah(we.pitch+(n.clientY-s[1])*.004,-.3,.7)),s[0]=n.clientX,s[1]=n.clientY,e.size===2)){let[r,a]=[...e.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);t&&(we.zoom=Ah(we.zoom*t/o,.3,1.8)),t=o}});for(let n of["pointerup","pointercancel"])i.addEventListener(n,s=>{e.delete(s.pointerId),t=0});i.addEventListener("wheel",n=>{n.preventDefault(),we.zoom=Ah(we.zoom*Math.exp(n.deltaY*.001),.3,1.8)},{passive:!1}),addEventListener("keydown",n=>{n.target.id!=="hour"&&(n.key==="ArrowLeft"?bl(-1):n.key==="ArrowRight"&&bl(1))})}function Q0(i){we.still||requestAnimationFrame(Q0);let e=Math.min(.05,(i-Sh)/1e3||0);if(Sh=i,!(document.hidden||!pn)){if(we.to){let t=1-Math.exp(-e*8),[n,s,r,a,o]=we.to;we.yaw+=(n-we.yaw)*t,we.pitch+=(s-we.pitch)*t,we.near+=(r-we.near)*t,we.dy+=(a-we.dy)*t,we.zoom+=(o-we.zoom)*t}Eh(e),Ch()}}window.__h={st:we,step:Eh,draw:Ch,wear:ji,show:Ki,light:Th,VIEW:V0,LIST:Gs,get now(){return pn}};we.care==="sun"&&(we.hour=6);Th();Ki();wl();{let i=mt("kinds").querySelector("[aria-pressed=true]");i&&i.scrollIntoView({inline:"center",block:"nearest"})}[we.yaw,we.pitch,we.near,we.dy,we.zoom]=we.to;(async()=>{let[i,e]=await Promise.all([F0("frame.bin?v=16"),k0("wear-hero.bin?v=1")]),t=i.make("nagi");t.look.uInk.value.setRGB(.14,.2,.29),t.look.uTint.value=1,t.look.uMus.value=0,t.w=e.dress(t,N0.nagi.at(-1),{px:innerWidth<800?700:900}),pn=t,X0.add(t.root),ji();for(let n=0;n<90;n++)Eh(1/60);mt("msg").hidden=!0,Ch(),requestAnimationFrame(n=>{Sh=n,Q0(n)})})().catch(i=>{console.error(i),mt("msg").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
