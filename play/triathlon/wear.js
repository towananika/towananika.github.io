(()=>{var Od=Object.create;var Dh=Object.defineProperty;var zd=Object.getOwnPropertyDescriptor;var kd=Object.getOwnPropertyNames;var Hd=Object.getPrototypeOf,Gd=Object.prototype.hasOwnProperty;var Fh=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var mn=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Vd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of kd(e))!Gd.call(i,s)&&s!==t&&Dh(i,s,{get:()=>e[s],enumerable:!(n=zd(e,s))||n.enumerable});return i};var gn=(i,e,t)=>(t=i!=null?Od(Hd(i)):{},Vd(e||!i||!i.__esModule?Dh(t,"default",{value:i,enumerable:!0}):t,i));var Yo=mn((lb,Xo)=>{(function(i){"use strict";let e=(u,m,v)=>u.map((T,x)=>T+m[x]*(v??1)),t=(u,m)=>u.map((v,T)=>v-m[T]),n=(u,m)=>u[0]*m[0]+u[1]*m[1]+u[2]*m[2],s=u=>{let m=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/m,u[1]/m,u[2]/m]},r=(u,m)=>[u[1]*m[2]-u[2]*m[1],u[2]*m[0]-u[0]*m[2],u[0]*m[1]-u[1]*m[0]],a=(u,m,v)=>u.map((T,x)=>T+(m[x]-T)*v),o=(u,m,v)=>u+(m-u)*v,c=(u,m,v)=>Math.max(m,Math.min(v,u)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function f(u,m,v){let T=s(a(m,s(e(u,m,.42)),v)),x=n(T,u),h=c(x,-.342,.588),_=s(r(u,[1,0,0])),S=t(T,u.map(E=>E*x)),w=n(S,_)>.02?s(S):_;return s(e(w.map(E=>E*Math.sqrt(1-h*h)),u,h))}function g(u,m){let v=u.q,T=s(v.sp),x=(O,D,z)=>{let G=[Math.cos(D),z||0,-Math.sin(D)],j=n(O,G);return s(t(G,[O[0]*j,O[1]*j,O[2]*j]))},h=s([Math.cos(v.pt||0),v.pdrop||0,-Math.sin(v.pt||0)]),_=x(T,v.pt||0,(v.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=e(S.pel,T,l.lo);let w=s(v.ch),E=x(w,v.tw||0,-(v.pdrop||0)*.5),M=r(E,w),d=s(v.hd);S.che=e(S.wai,w,l.up),S.nec=e(e(S.che,s(a(w,d,.4)),l.neck),M,.008),S.hea=e(e(S.nec,d,l.head*.92),[0,0,1],.012);for(let[O,D]of[["L",1],["R",-1]]){let z=v["g"+O]||0,G=s(v["a"+O]),j=Math.max(0,G[1]+.25);S["sh"+O]=e(e(e(S.che,E,(l.sh-j*.022)*D),w,-.034+j*.05+(v.br||0)*.02),M,z),S["el"+O]=e(S["sh"+O],G,l.ua);let J=s(v["f"+O]);S["wr"+O]=e(S["el"+O],J,l.fa),S["fd"+O]=J,S["ha"+O]=e(S["wr"+O],J,.075),S["hi"+O]=e(e(S.pel,h,l.hip*D),T,-.03);let k=s(v["t"+O]),Z=s(v["s"+O]);S["kn"+O]=e(S["hi"+O],k,l.thigh),S["an"+O]=e(S["kn"+O],Z,l.shin);let ie=v["p"+O],re=v["y"+O]||0,Y=[Math.sin(re),0,Math.cos(re)],se=s(t(Y,[Z[0]*n(Y,Z)*.3,Z[1]*n(Y,Z)*.3,Z[2]*n(Y,Z)*.3])),Q=v["d"+O]?s(v["d"+O]):f(Z,Y,c(ie,0,1)),ne=s(r([1,0,0],Q));!v["d"+O]&&ne[1]>0&&Math.abs(ne[1])>.02&&ie<.2&&ne.forEach((xe,ce)=>ne[ce]=-xe);let fe=n(ne,Z)<0?ne.map(xe=>-xe):ne;S["fw"+O]=Q,S["so"+O]=fe,S["tw"+O]=v["e"+O]?s(v["e"+O]):s(e(Q,fe,-.62*c(ie,0,1)*(Z[2]<-.1&&Z[1]<-.5?1:.25))),S["he"+O]=e(e(S["an"+O],Q,-.052),fe,l.ank),S["ba"+O]=e(e(S["an"+O],Q,.098),fe,l.ank),S["to"+O]=e(S["ba"+O],S["tw"+O],.062),S["b0"+O]=S["he"+O],S["b1"+O]=e(S["ba"+O],fe,.004),S["b2"+O]=S["to"+O]}let A=9;for(let O of["b0L","b1L","b2L","b0R","b1R","b2R"])A=Math.min(A,S[O][1]);u.lo!=null&&(A=u.lo);let F=v.w>=0?o(S.anL[2],S.anR[2],v.w):0,p=Math.cos(u.yaw),y=Math.sin(u.yaw),b=Math.cos(u.bank||0),P=Math.sin(u.bank||0),N=O=>{let D=O[1]-A,z=O[0]*b-D*P,G=O[0]*P+D*b,j=O[2]-F;return[z*p+j*y+m[0],G,-z*y+j*p+m[2]]},R=N([0,0,0]),I=O=>t(N(O),R),B={},H=/^(so|fw|tw|fd)[LR]$/;for(let O in S)B[O]=H.test(O)?I(S[O]):N(S[O]);B.low=A,B.up=I(T),B.left=I(_),B.cu=I(w),B.cl=I(E),B.cf=I(M),B.pf=I(r(_,T)),B.hu=I(d);let V=v.hy||0,X=[Math.sin(V),0,Math.cos(V)],K=n(d,X);return B.hf=I(s(t(X,d.map(O=>O*K)))),B.bodyL=I([1,0,0]),B.ground=[m[0],0,m[2]],B}i.LightJoints={L:l,joints:g},typeof Xo<"u"&&Xo.exports&&(Xo.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var bf=mn((cb,qo)=>{(function(i){"use strict";let e={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},t={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof Fh<"u"&&Yo();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(e[r]||e.rina,r,c):e[r]||e.rina,f=o||0,g=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*f],br:.25*f});return n.joints({q:g,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(e),joints:s,smile:r=>t[r]||0},typeof qo<"u"&&qo.exports&&(qo.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var Af=mn((ub,Qo)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,f=.062,g=(D,z,G)=>Math.max(z,Math.min(G,D)),u=(D,z,G)=>D+(z-D)*G,m=D=>(D=g(D,0,1),D*D*(3-2*D)),v=D=>(D%1+1)%1,T=D=>{let z=Math.hypot(...D)||1;return D.map(G=>G/z)},x=(D,z,G)=>T(D.map((j,J)=>u(j,z[J],G)));function h(D,z){let G=0;for(;G<D.length-2&&D[G+1][0]<=z;)G++;let j=D[G],J=D[G+1],k=D[G-1]||[2*j[0]-J[0],j[1]],Z=D[G+2]||[2*J[0]-j[0],J[1]],ie=J[0]-j[0],re=g((z-j[0])/ie,0,1),Y=(J[1]-k[1])/(J[0]-k[0])*ie,se=(Z[1]-j[1])/(Z[0]-j[0])*ie,Q=re*re,ne=Q*re;return(2*ne-3*Q+1)*j[1]+(ne-2*Q+re)*Y+(-2*ne+3*Q)*J[1]+(ne-Q)*se}let _={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=D=>Math.min(.62+.205*D,1.6+.051*D),w=D=>Math.min(.95,.59+.055*D),E=5.4,M=(n+s)*.997,d=64,A=.17,F=-.27,p=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function y(D,z){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},_,D),size:z||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:A,b:2,g:!0},R:{z:F,b:22,g:!0}}}}function b(D,z){let G=p[0],j=p[1],J=m(z),k=u(G.px,j.px,J);D.on=!1,D.set=J,D.f.L.z=A-k,D.f.R.z=F-k,D.slope=0,D.load=1,D.f.L.b=u(G.bL,j.bL,J),D.f.R.b=u(G.bR,j.bR,J),D.px=k*D.size}function P(D){D.on=!0,D.t=0,D.ph=.5,D.acc=.9,D.f.L.g=!0,D.f.R.g=!1,D.f.L.len=D.f.L.z+.5,D.f.L.z0=D.f.L.z,D.f.R.u0=.5,D.f.L.b0=null}let N=(D,z,G,j)=>4+1.55*Math.max(0,D-5.5)+Math.atan(z/c)/e+Math.atan(.0049*G*Math.abs(G)/c)/e+j*(j>0?26:17),R=D=>-.05-.27*Math.max(0,D.acc)+.16*Math.max(0,-D.acc)+(D.CL||w(D.v))*.47,I=D=>m(Math.max(0,D.acc)/.5),B=3.9;function H(D,z,G){let j=Math.max(0,z.v)/D.size;D.t+=G,D.v=j,D.acc+=(g((z.a||0)/E,-.6,1)-D.acc)*(1-Math.exp(-G/.1)),D.slope+=((z.slope||0)-D.slope)*(1-Math.exp(-G/.15)),D.tired=z.tired||0;let J=D.slope;D.SL=u(S(j),Math.min(S(j),Math.max(.6,j/B)),D.on?I(D):0)*D.st.len*(1-.6*J)*(1-.22*g((Math.abs(z.bend||0)-.35)/.65,0,1)),D.CL=w(j)*(1+1.2*J)*(1+.1*D.tired),D.sd=g(D.CL/(2*D.SL),.12,.42);let k=j*G,Z=D.ph;D.hit="";let ie=z.hop;if(D.pre=0,D.leap){let re=D.leap;D.sd=re.c2/2,D.ph+=G*(1-re.c2)/2/re.tf,Math.floor(D.ph*2)>re.n&&(D.leap=null,D.abs=1,D.absT=re.tf)}else{let re=g(D.sd*2,.05,.98),Y=v(D.ph*2);if(D.abs&&Y>re&&(D.abs=0),ie&&ie.id!==D.did&&D.on){let Q=ie.d/D.size,ne=v(re-Y),fe=Math.max(0,Math.round(Q/D.SL-ne)),xe=(ne+fe)*D.SL;xe>.12&&(D.SL*=g(Q/xe,.84,1.18)),fe===0&&Y<re&&(D.pre=1,D.preT=ie.tf)}D.ph+=k/(2*D.SL);let se=v(D.ph*2);D.pre&&se>=re&&(D.leap={tf:ie.tf,c2:re,n:Math.floor(D.ph*2)},D.did=ie.id,D.pre=0)}for(let re of["R","L"]){let Y=re==="R"?0:.5,se=v(D.ph+Y),Q=v(Z+Y),ne=D.f[re];se<Q&&(ne.g=!0,ne.out=!1,ne.z=R(D),ne.z0=ne.z,ne.len=D.CL,D.hit=re==="R"?"right":"left",D.n++),ne.g&&(ne.z-=k,ne.s=g((ne.z0-ne.z)/ne.len,0,1),(ne.out||ne.z<=ne.z0-ne.len||se>=Math.max(D.sd,.44))&&(ne.g=!1,ne.u0=Math.min(se,.6)))}}let V=(D,z)=>(z*15+4*(1-m(D/.25)))*(1-m((D-.3)/.2))+(58+8*z)*Math.pow(m((D-.34)/.86),1.05);function X(D,z,G,j,J){let k=Math.atan(J||0);j-=D*(J||0);let Z,ie,re,Y;do Z=z*e-k,ie=D-o*Math.cos(Z)+a*Math.sin(Z)-G,re=j-(o*Math.sin(Z)+a*Math.cos(Z)+.004),Y=Math.hypot(ie,re),z+=.4;while(Y>M&&ie<0&&z<d);let se=Y>M;return Y=g(Y,.3,M),{th:(Math.atan2(ie,re)+Math.acos(g((n*n+Y*Y-s*s)/(2*n*Y),-1,1)))/e,out:se,kn:180-Math.acos(g((n*n+s*s-Y*Y)/(2*n*s),-1,1))/e,b:Z}}function K(D,z){z=z||{};let G=D.st,j=D.v,J=Math.max(0,D.acc),k=Math.max(0,-D.acc),Z=z.tired||0,ie=D.on&&z.dig||0,re=ie*(1-Z*.28),Y=I(D),se=D.on?m((ie-.62)/.34)*(1-Z*.25)*(1-.6*Y):0,Q=z.br||0,ne=D.slope,fe=D.sd,xe=g(j/6.5,0,1.1),ce=v(D.ph),Se=p[0],Me=p[1],Te=G.rd||{},He=We=>u(Se[We],Me[We]+(Te[We]||0),D.set),ke=D.on?m(D.t/.42):0,W=Math.cos(t*2*ce),Ie=D.on?g(.35+j/4,0,1):0,oe=N(j*D.size,D.acc*E*D.size,z.wind==null?j*D.size:z.wind,ne)+G.lean+15*Y+2.2*W*xe,ye=oe*.93-3*W*xe+Z*4+re*1.5-Q*2.2,me=Math.min(oe*.42,22)-4+Z*2.5*(1+Math.sin(t*2*ce)*.8)-Q*1.5*(ie+Z)+G.head,Ge=.17*Ie*G.twist*Math.cos(t*(ce-.8))*(1+J*.5+re*.2),Pe=-Ge*(1.75+.95*re+.45*se+.4*Z),Ee=D.SL/Math.max(1.2,j),U=v(ce*2),C=g(fe*2,.05,.98),ee=Ee*C,pe=D.leap?D.leap.tf:Ee-ee,he=D.leap?Math.sin(Math.PI*g((U-C)/(1-C),0,1)):0,be=c*pe/2,Ae=.835-.085*J-.012*Z,de=(U-C)/(1-C)*pe,ge=We=>Math.min(.1,c*We/2*ee/Math.PI*1.1),Re=Math.min(.05,be*ee/Math.PI*1.25+.006)*G.bounce*(1+Z*.3),ze=m(U/C),q=D.pre?u(Re,Math.max(Re,ge(D.preT)),ze):D.abs?u(Math.max(Re,ge(D.absT)),Re,ze):Re,ve=Math.sin(Math.PI*g(U/C,0,1));D.load=D.on?U<C?1+q*Math.pow(Math.PI/ee,2)/c*ve:0:1;let we=U<C?Ae-q*ve:Ae+(be*de-c*de*de/2)*(D.leap?1:G.bounce);oe+=3*he,ye-=2*he,ke<1&&(oe=u(He("sp"),oe,ke),ye=u(He("ch"),ye,ke),me=u(He("hd"),me,ke),Ge=u(He("pt"),Ge,ke),Pe=u(He("tw"),Pe,ke),we=u(He("Y"),we,ke));let Ce=U<C?Math.sin(Math.PI*U/C):0,Fe=ce<.5?-1:1,Be=Fe*(.022*Ce*xe+.03*Z*Math.sin(Math.PI*U))*ke,Ke=Fe*.07*Ce*xe*ke,_e={w:-1,hy:0,ph:ce,amp:1,roll:0,pt:Ge,tw:Pe,pdrop:Ke,px:D.on?0:D.px||0},tt=(We,ut)=>[We,-Math.cos(ut),Math.sin(ut)],qe=(25+5.6*Math.min(j,7.6))*G.knee*(1-Z*.13)+J*6+re*(19-15*Y)+se*9+ne*90,Ne=(52+10*Math.min(j,7.4))*G.kick*(1-Z*.07)-J*24+re*8+se*6;for(let[We,ut,Jt]of[["R",-1,0],["L",1,.5]]){let dt=D.f[We],Si=v(ce+Jt),Zi=[Math.sin(ut*.05),0,Math.cos(.05)],$i=-.03*Math.sin(oe*e)-Math.sin(Ge)*r*ut,es=we-.03*Math.cos(oe*e),It,tn,nn;_e["y"+We]=ut*.05;let ts=Rt=>[Zi[0]*Math.cos(Rt),-Math.sin(Rt),Math.cos(Rt)];if(dt.g){D.on&&(dt.b=D.n<1&&We==="L"?u(dt.b0=dt.b0==null?dt.b:dt.b0,62,m((dt.s||0)/.95)):V(dt.s||0,J)+60*ne*(1-m((dt.s||0)/.3)));let Rt=X(dt.z,dt.b,$i,es,ne);It=Rt.th,tn=Rt.kn,nn=ts(Rt.b),dt.th=It,dt.kn=tn,dt.ba=Rt.b,dt.out=Rt.out&&D.on&&dt.z<0,_e["e"+We]=[Zi[0],ne-.02,1],_e["p"+We]=g(Rt.b/1.1,0,1)}else{let Rt=dt.u=g((Si-(dt.u0||0))/(1-(dt.u0||0)),0,1),L=.17*Ie*G.twist*Math.cos(t*(Jt-.8+(ut<0,0)))*(1+J*.5),$=X(R(D),V(0,J)+60*ne,-.03*Math.sin(oe*e)-Math.sin(L)*r*ut,Ae-.03,ne),ue={th:dt.th,kn:dt.kn};if(ue.th==null){let nt=X(dt.z,dt.b,$i,es,ne);ue.th=dt.th=nt.th,ue.kn=dt.kn=nt.kn}let ae=Math.max(qe,$.th+8),le=Math.max(Ne,ue.kn+10);It=h([[-.1,ue.th+7],[0,ue.th],[.1,ue.th+1-6*se],[.3,u(ue.th,ae,.36-.05*se)],[.55,ae*.94],[.68,ae],[.84,u(ae,$.th,.45)],[1,$.th],[1.1,$.th-9]],Rt),tn=h([[-.1,ue.kn-4],[0,ue.kn],[.14,u(ue.kn,le,.6-.12*se)],[.36,le],[.56,le*.9],[.76,u(le,$.kn,.55)],[.92,Math.max(9,u(le,$.kn,.97))],[1,$.kn],[1.1,$.kn+6]],Rt),he&&(Si>.5?(It+=20*he,tn=Math.max(8,tn-6*he)):(It-=9*he,tn+=16*he));let Le=dt.ba==null?dt.b*e:dt.ba,Ve=$.b,De=.045*Math.sin(Math.PI*g(Rt,0,1)),Ue=0,Qe,je;do{let nt=(It-tn)*e,Xe=nt+(88-36*Math.exp(-Rt*9))*e;nn=x(x([Zi[0]*.8,-Math.cos(Xe),Math.sin(Xe)],ts(Le),1-m(Rt/.22)),ts(Ve),m((Rt-.66)/.34)),je=x([Zi[0],ne-.02,1],nn,m(Rt/.16));let rt=es-n*Math.cos(It*e)-s*Math.cos(nt),At=Math.hypot(nn[0],nn[2]),mt=-a*At*(nn[2]<0?-1:1);Qe=Math.min(rt+mt-l*nn[1],rt+mt+o*nn[1],rt+mt+o*nn[1]+f*je[1])-De-ne*($i+n*Math.sin(It*e)+s*Math.sin(nt)),Qe<0&&(It+=Math.min(3,-Qe*90),tn+=Math.min(6,-Qe*180))}while(Qe<-.001&&++Ue<14);_e["p"+We]=.2,_e["e"+We]=je}_e["d"+We]=nn,_e["t"+We]=tt(-ut*.05+ut*.03*Z,It*e),_e["s"+We]=tt(-ut*.015,(It-tn)*e);let li=Math.cos(t*(Si-.29)),pn=li*(1+.3*re*(1-li*li)),Ti=-ut*(z.bend||0),Ei=(14+26*xe+J*15+re*25+se*12)*G.arm*(1-Z*.16)*(Ti>0?1+.22*Ti:1+.32*Ti),Xs=O(D,We),Qn=-13-27*Y+Ei*(1-.24*Y)*pn+(pn>0?3:0)-4*re,ns=93+G.elbow+(11+24*re)*Math.max(0,pn)+11*Math.min(0,pn)-14*Math.exp(-Math.pow((pn+.1)/.35,2))-Z*6-re*10*Math.max(0,-pn),Ys=.16+.12*Math.max(0,-pn)+Z*.16+G.out+.12*Math.max(0,Ti)+.2*he,is=D.on?m(D.t/.3):0;Qn=u(Xs[0],Qn,is),Ys=u(Xs[1],Ys,is),ns=u(Xs[2],ns,is);let kr=(Qn+ns)*e;Qn*=e,_e["a"+We]=[ut*Ys,-Math.cos(Qn),Math.sin(Qn)],_e["f"+We]=[-ut*u(.05,.42,g(.5+pn*.5,0,1))*u(.3,1,is),-Math.cos(kr),Math.sin(kr)],_e["g"+We]=pn*.03*xe}return _e.br=Q*.9+Z*.7+ie*.25,_e.lo=-we,_e.sp=[Be,Math.cos(oe*e),Math.sin(oe*e)],_e.ch=[-Be*.7+(z.turn||0),Math.cos(ye*e),Math.sin(ye*e)],_e.hd=[Be*.3+Math.sin(t*ce)*(.03*Z+.05*Z*ie),Math.cos(me*e),Math.sin(me*e)],_e}let O=(D,z)=>p[0].arm["a"+z].map((G,j)=>u(G,p[1].arm["a"+z][j]+(D.st.rd&&j!==1?j?D.st.rd.el||0:(z==="L"?-1:1)*(D.st.rd.arm||0):0),D.set));i.LightStride={create:y,stand:b,go:P,step:H,pose:K,STYLE:_,AMAX:E,stepLen:S,contact:w,lean:N},typeof Qo<"u"&&Qo.exports&&(Qo.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var wf=mn((fb,Jo)=>{(function(i){"use strict";let e={wait:[142,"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",15],joy:[171,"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",30],up:[186,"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",30]},t=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=t.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(e[c][1]):Buffer.from(e[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let f=a(c),g=e[c][0],u=Math.max(0,Math.min(g-1.001,l*e[c][2])),m=Math.floor(u),v=u-m,T=h=>(f[m*s+h]+(f[(m+1)*s+h]-f[m*s+h])*v)/126,x={pL:0,pR:0};return t.forEach((h,_)=>{x[h]=[T(_*3),T(_*3+1),T(_*3+2)]}),n.forEach((h,_)=>{x[h]=T(t.length*3+_)*2}),x}i.LightActs={at:o,secs:c=>e[c][0]/e[c][2]},typeof Jo<"u"&&Jo.exports&&(Jo.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var Sf=mn((db,jo)=>{(function(i){"use strict";let e={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},t={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,_)=>Object.assign({},_==="body"?e:_==="wear"?n:t,(s[h]||{})[_]);function a(h,_){let S=Math.pow(h.H/159,.35),w=_.leftUpperLeg[1],E=_.leftFoot[1],M=_.leftLowerLeg[1],d=_.neck[1],A=_.head[1],F=(h.H/100-S*(1.59-A)-E*S)/((M-E)*h.leg*h.shin+(w-M)*h.leg+(d-w)*h.tor+(A-d)*h.nk),p=(S+F)/2,y={hips:[F*h.hi*1.045,F*h.tor,F*(1+(h.hi-1)*.8)],spine:[F*h.wa*1.03,F*h.tor,F*(1+(h.wa-1)*.9)],chest:[F*(h.wa+h.ch)/2*1.05,F*h.tor,F*h.ch*1.05],upperChest:[F*h.ch*1.05,F*h.tor,F*h.ch*1.05],neck:[F*(1+(h.ch-1)*.4),F*h.nk,F],head:[S,S,S]};for(let b of["left","right"])y[b+"Shoulder"]=[F*(1+(h.sh-h.ch)*2.2+(h.ch-1)),F,F],y[b+"UpperArm"]=[F*h.arm,F*h.gA,F*h.gA],y[b+"LowerArm"]=[F*h.arm,F*h.gF,F*h.gF],y[b+"Hand"]=[p,p,p],y[b+"UpperLeg"]=[F*h.gT,F*h.leg,F*h.gT],y[b+"LowerLeg"]=[F*h.gC,F*h.leg*h.shin,F*h.gC],y[b+"Foot"]=y[b+"Toes"]=[S,S,S];return y}let o=(h,_,S)=>{let w=a(r(h,"body"),_),E=_.leftUpperLeg[1],M=_.leftLowerLeg[1],d=_.leftFoot[1];return((E-M)*w.leftUpperLeg[1]+(M-d)*w.leftLowerLeg[1]+d*w.leftFoot[1])/E/S};function c(h,_,S,w,E){let M=a(r(h,"body"),w),d=o(h,w,E),A=_.length,F={},p=[],y=[];_.forEach((K,O)=>{F[K]=O,p[O]=S[K]==null?-1:F[S[K]],y[O]=M[K].map(D=>D/E)});let b=_.map(K=>w[K]),P=_.map(()=>[0,0,0]),N=["left","right"].map(K=>({u:F[K+"UpperLeg"],l:F[K+"LowerLeg"],f:F[K+"Foot"],t:F[K+"Toes"],b:[w[K+"Toes"][0],0,w[K+"Toes"][2]]})),R=(K,O,D)=>{let z=O*12,G=[0,0,0];for(let j=0;j<3;j++)G[j]=K[z+j*4]*D[0]+K[z+j*4+1]*D[1]+K[z+j*4+2]*D[2]+K[z+j*4+3];return G},I=(K,O,D)=>{let z=O*12,G=b[O];for(let j=0;j<3;j++)K[z+j*4+3]=D[j]-(K[z+j*4]*G[0]+K[z+j*4+1]*G[1]+K[z+j*4+2]*G[2])},B=(K,O,D,z)=>{let G=O*12,j=D[1]*z[2]-D[2]*z[1],J=D[2]*z[0]-D[0]*z[2],k=D[0]*z[1]-D[1]*z[0],Z=D[0]*z[0]+D[1]*z[1]+D[2]*z[2],ie=1/(1+Z),re=[Z+j*j*ie,j*J*ie-k,j*k*ie+J,j*J*ie+k,Z+J*J*ie,J*k*ie-j,j*k*ie-J,J*k*ie+j,Z+k*k*ie];for(let Y=0;Y<3;Y++){let se=K[G+Y],Q=K[G+4+Y],ne=K[G+8+Y];for(let fe=0;fe<3;fe++)K[G+fe*4+Y]=re[fe*3]*se+re[fe*3+1]*Q+re[fe*3+2]*ne}},H=(K,O)=>[K[0]-O[0],K[1]-O[1],K[2]-O[2]],V=K=>Math.hypot(K[0],K[1],K[2]),X=K=>{let O=V(K)||1;return[K[0]/O,K[1]/O,K[2]/O]};return K=>{let O=N.map(G=>R(K,G.u,b[G.u])),D=N.map(G=>R(K,G.f,G.b));for(let G=0;G<A;G++){let j=G*12,J=p[G],k=b[G],Z=P[G];if(J<0){let ie=R(K,G,k);Z[0]=ie[0],Z[1]=ie[1],Z[2]=ie[2]}else{let ie=J*12,re=b[J];for(let Y=0;Y<3;Y++)Z[Y]=P[J][Y]+K[ie+Y*4]*(k[0]-re[0])+K[ie+Y*4+1]*(k[1]-re[1])+K[ie+Y*4+2]*(k[2]-re[2])}for(let ie=0;ie<3;ie++)for(let re=0;re<3;re++)K[j+ie*4+re]*=y[G][re];I(K,G,Z)}let z=[0,1,2].map(G=>(d*(O[0][G]+O[1][G])-P[N[0].u][G]-P[N[1].u][G])/2);for(let G=0;G<A;G++)for(let j=0;j<3;j++)P[G][j]+=z[j],K[G*12+j*4+3]+=z[j];return N.forEach((G,j)=>{let J=P[G.u],k=P[G.l],Z=P[G.f],ie=R(K,G.f,G.b),re=V(H(k,J)),Y=V(H(Z,k)),se=[0,1,2].map(W=>d*D[j][W]+Z[W]-ie[W]),Q=H(se,J),ne=Math.min(V(Q),(re+Y)*.9998),fe=X(Q),xe=H(k,J),ce=xe[0]*fe[0]+xe[1]*fe[1]+xe[2]*fe[2],Se=X(xe.map((W,Ie)=>W-fe[Ie]*ce)),Me=(re*re+ne*ne-Y*Y)/(2*ne),Te=Math.sqrt(Math.max(0,re*re-Me*Me)),He=J.map((W,Ie)=>W+fe[Ie]*Me+Se[Ie]*Te),ke=J.map((W,Ie)=>W+fe[Ie]*ne);B(K,G.u,X(H(k,J)),X(H(He,J))),B(K,G.l,X(H(Z,k)),X(H(ke,He))),I(K,G.u,J),I(K,G.l,He);for(let W of[G.f,G.t])for(let Ie=0;Ie<3;Ie++)K[W*12+Ie*4+3]+=ke[Ie]-Z[Ie]}),K}}let l=h=>{let _=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/_,h[1]/_,h[2]/_]},f=(h,_,S)=>l(h.map((w,E)=>w+(_[E]-w)*S));function g(h,_){let S=r(_,"move"),w=Object.assign({},h),E=Math.PI/180;for(let[A,F]of[["L",1],["R",-1]])w["a"+A]=f([F*.2,-.97,.05],h["a"+A],S.arm),w["f"+A]=f([F*.05,-.96,.27],h["f"+A],S.arm);w.sp=f([0,1,0],h.sp,S.body),w.ch=f([0,1,0],h.ch,S.body),w.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*S.turn;let M=S.head*E,d=w.hy;w.hd=l(h.hd.map((A,F)=>A+[Math.sin(d),0,Math.cos(d)][F]*Math.tan(M)));{let A=Math.hypot(w.hd[0],w.hd[2]),F=Math.atan2(A,w.hd[1]),p=26*E,y=p*Math.tanh(F/p),b=A>1e-4?Math.sin(y)/A:0;w.hd=[w.hd[0]*b,Math.cos(y),w.hd[2]*b]}return w}let u=h=>Math.atan2(Math.sin(h),Math.cos(h)),m=(h,_,S)=>{let w=Object.assign({},h);for(let E in _){let M=_[E],d=h[E];w[E]=Array.isArray(M)?Array.isArray(d)?l(d.map((A,F)=>A+(M[F]-A)*S)):M:typeof d=="number"||d==null?(d||0)+(E==="hy"||E==="pt"||E==="tw"?u(M-(d||0)):M-(d||0))*S:M}return w},v={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},T=null;function x(h,_,S){let w=i.LightActs,E=r(_,"move"),M=w.secs("wait"),d=1.6,A=(S*E.tempo+40-E.late)%(M+d),F=Math.min(1,A/1.2,Math.max(0,M-A)/1.2);if(F<=0)return h;let p=F*F*(3-2*F),y=w.at("wait",A),b=Object.assign({},h);T=T||w.at("wait",0);for(let P in v){let N=p*v[P]*(P==="sp"||P==="ch"?E.body:P==="hd"?1:E.arm);b[P]=l(h[P].map((R,I)=>R+(y[P][I]-T[P][I])*N))}return b.hy=(h.hy||0)+.5*Math.tanh(u(y.hy-T.hy)*E.turn/.5)*p,b.tw=(h.tw||0)+u(y.tw-T.tw)*p*E.body*.6,b}i.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:g,blend:m,sway:x},typeof jo<"u"&&jo.exports&&(jo.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var Tf=mn((pb,Ko)=>{(function(i){"use strict";let t=Math.PI*2,n=(h,_,S)=>Math.max(_,Math.min(S,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,_)=>({wear:_||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(h,_)=>{let S=Math.cos(_),w=Math.sin(_),E=h[1]*S-h[2]*w;h[2]=h[1]*w+h[2]*S,h[1]=E};function f(h,_,S,w){let E=Math.max(1,Math.ceil(w/.006)),M=w/E,d=t*a.f,A=_.on&&_.v>.8?n(_.load,0,4)-1:0,F=_.tired||0;for(let N=0;N<E;N++)h.sv+=(A*9.8-d*d*h.s-2*a.z*(1-F*.3)*d*h.sv)*M,h.s+=h.sv*M,h.h+=(h.s-h.h)*(1-Math.exp(-M/.045));let p=Math.PI/180,y=n(h.s,-.035,.045),b=n(h.h,-.035,.045),P=1+F*.4;l(S.ch,y*a.chest*P*p),l(S.hd,b*a.nod*P*p);for(let N of r)S["f"+N][1]-=y*a.arm;return h.br=-y*a.sh,S}function g(h,_,S,w,E){let M=h.o,d=M.l;h.a||(h.a=_.slice());let A=Math.max(1,Math.ceil(E/.008)),F=E/A,p=h.a,y=0;for(let b=0;b<3;b++)y=Math.max(y,Math.abs(_[b]-p[b]));if(y>.5){h.a=_.slice();return}h.w||(h.w=h.x.map(b=>b.map((P,N)=>P+p[N])));for(let b=1;b<=A;b++){let P=_.map((R,I)=>p[I]+(R-p[I])*b/A),N=P;for(let R=0;R<2;R++){let I=h.w[R],B=h.v[R],H=I.slice();for(let X=0;X<3;X++){let K=P[X]-(X===1?d*(R+1):0),O=(X===1?-9.8:0)+S[X]*M.drag*(1+R*.35)-w[X]-M.c*B[X]-M.k*(I[X]-K);B[X]+=O*F,I[X]+=B[X]*F}let V=Math.hypot(I[0]-N[0],I[1]-N[1],I[2]-N[2])||1;if(V>d)for(let X=0;X<3;X++)I[X]=N[X]+(I[X]-N[X])*d/V;for(let X=0;X<3;X++)B[X]=n((I[X]-H[X])/F,-9,9);N=I}}h.a=_.slice();for(let b=0;b<2;b++)for(let P=0;P<3;P++)h.out[b][P]=h.w[b][P]-_[P]+(P===1?d*(b+1):0)}let u=(h,_)=>h>0?_*Math.tanh(h/_):h;function m(h,_,S){h.out.forEach((w,E)=>{let M=h.o.l/.17*(E+1),d=w[0]*_+w[2]*S,A=w[0]*S-w[2]*_,F=u(d,.022*M),p=Math.sign(A)*u(Math.abs(A),.055*M);w[0]=F*_+p*S,w[2]=F*S-p*_,w[1]=u(w[1],.03*M+.6*Math.max(0,-F))})}let v={max:.075,half:45,idle:1.1,wave:[3,3.2]};function T(h,_,S,w){let E=Math.max(S,v.idle),M=Math.hypot(_[0],_[2]),d=Math.min(1,w*6),A=h.flow;if(M>.05){A[0]+=(_[0]/M-A[0])*d,A[1]+=(_[2]/M-A[1])*d;let p=Math.hypot(A[0],A[1])||1;A[0]/=p,A[1]/=p}A[2]=(A[2]+w*(v.wave[0]+v.wave[1]*E)/Math.sqrt(h.wear.topW))%(t*100);let F=p=>v.max*E*E/(E*E+v.half*p);h.flap[0]+=(F(h.wear.topW)-h.flap[0])*d,h.flap[1]+=(F(h.wear.legW)*.8-h.flap[1])*d,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function x(h,_,S,w,E,M){if(!E)return h;let d=_.v*(_.size||1),A=Math.sin(w),F=Math.cos(w),p=_.wf==null?d:_.wf,y=_.ws||0,b=Math.hypot(p,y),P=b*p,N=b*y,R=[-A*P+F*N,.1*P,-F*P-A*N],I=(_.acc||0)*5.4,B=_.al||0,H=[A*I+F*B,0,F*I-A*B],V=h.tm=(h.tm||Math.random()*9)+E,X=b*b*.055*(Math.sin(V*31)+.6*Math.sin(V*47+1));if(R[1]+=X,R[0]+=F*X*.6,R[2]-=A*X*.6,g(h.hair,S.hea,R,H,E),m(h.hair,A,F),g(h.cloth,S.pel,R,H,E),T(h,R,b,E),M===0)return h;let K=_.tired||0,O=_.slope||0,D=n(_.load||0,0,4)/3.4,z=_.on&&d>.5?1:0;return r.forEach((G,j)=>{let J=_.f[G],k=J.g&&z,Z=J.s||0,ie=J.u||0,re=h.act[G],Y=h.sh[G],se=(Se,Me,Te)=>s((Te-Se)/(Me-Se)),Q=1+.3*Math.max(0,_.acc),ne=z?k?[D*(1.05-se(.4,.95,Z))*Q+Math.max(0,-O)*2.5,.6*(1-se(.1,.6,Z)),D*(.35+.75*se(.15,.55,Z))*Q+Math.max(0,O)*2.5]:[.3*se(.6,.85,ie)+.2*(1-se(.1,.4,ie)),.85*se(.6,.85,ie),.35*se(.8,1,ie)]:[_.set*.6,_.set*.3,_.set*.6];for(let Se=0;Se<3;Se++){let Me=n(ne[Se],0,1.15);re[Se]+=(Me-re[Se])*(1-Math.exp(-E/(Me>re[Se]?.022:.05)))}if(k&&!h.was[G]){let Se=a.shake[2]*n(d/6.5,0,1.2)*(1+K*.25-O*2);Y[1]-=Se,Y[3]-=Se*.8}h.was[G]=k;let fe=Math.max(1,Math.ceil(E/.004)),xe=E/fe;for(let Se=0;Se<fe;Se++)for(let Me of[0,2]){let Te=Me?re[2]:Math.max(re[0],re[1]),He=t*(a.shake[0]+4*Te);Y[Me+1]+=(-He*He*Y[Me]-2*(a.shake[1]+.2*Te)*He*Y[Me+1])*xe,Y[Me]+=Y[Me+1]*xe}let ce=M??1;for(let Se=0;Se<3;Se++){let Me=h.mu[j*4+Se],Te=Y[Se===2?2:0]*ce;Me[0]=a.bulge[Se]*re[Se]*ce,Me[1]=A*Te*-.35,Me[2]=Te,Me[3]=F*Te*-.35}}),h}i.LightWeight={create:c,body:f,soft:x,P:a,F:v},typeof Ko<"u"&&Ko.exports&&(Ko.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var Ef=mn((mb,Zo)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,f=.62,g=(A,F,p)=>Math.max(F,Math.min(p,A)),u=(A,F,p)=>A+(F-A)*p,m=A=>(A=g(A,0,1),A*A*(3-2*A)),v=A=>(A%1+1)%1;function T(A,F){let p=0;for(;p<A.length-2&&A[p+1][0]<=F;)p++;let y=A[p],b=A[p+1],P=A[p-1]||[2*y[0]-b[0],y[1]],N=A[p+2]||[2*b[0]-y[0],b[1]],R=b[0]-y[0],I=g((F-y[0])/R,0,1),B=(b[1]-P[1])/(b[0]-P[0])*R,H=(N[1]-y[1])/(N[0]-y[0])*R,V=I*I,X=V*I;return(2*X-3*V+1)*y[1]+(X-2*V+I)*B+(-2*X+3*V)*b[1]+(X-V)*H}let x={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=A=>.36+.24*A,_=(A,F)=>({ph:.1,k:0,v:0,SL:.6,size:F||1,st:Object.assign({},x,A),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(A,F,p,y){F=Math.max(0,F)/A.size,A.v=F,A.k+=((F>.12?1:0)-A.k)*(1-Math.exp(-p/.22)),A.slope+=((y||0)-A.slope)*(1-Math.exp(-p/.3)),A.SL=h(F)*A.st.len*(1-.5*Math.abs(A.slope));let b=A.ph;A.ph+=F*p/(2*A.SL),A.hit="";for(let[P,N]of[["right",0],["left",.5]])v(A.ph+N)<v(b+N)&&(A.hit=P)}let w=A=>A<.09?-17*(1-m(A/.09)):A<.36?0:52*Math.pow(m((A-.36)/.36),1.15);function E(A,F){let p=F*e;return p<0?[A-c+c*Math.cos(p)+a*Math.sin(p),a*Math.cos(p)-c*Math.sin(p)]:[A+o-o*Math.cos(p)+a*Math.sin(p),o*Math.sin(p)+a*Math.cos(p)]}function M(A,F,p,y){let b=A-p,P=y-F,N=Math.hypot(b,P);return N=g(N,.3,l),{th:(Math.atan2(b,P)+Math.acos(g((n*n+N*N-s*s)/(2*n*N),-1,1)))/e,kn:180-Math.acos(g((n*n+s*s-N*N)/(2*n*s),-1,1))/e}}function d(A,F){let p=A.st,y=A.k,b=v(A.ph),P=2*A.SL,N=A.slope,R=Math.cos(t*b),I=F||0,B=u(.862,.853+.021*p.bounce*Math.cos(t*2*(b-.31))-Math.max(0,N)*.05,y),H=.085*p.twist*y*Math.cos(t*(b-.98)),V=-H*.9,X=p.sp+2.2*y+N*40,K=X*.6-1.2*I,O=-.017*y*Math.sin(t*(b+0)),D=.05*y*Math.sin(t*(b-.04)),z={w:-1,hy:0,ph:b,amp:1,roll:0,pt:H,tw:V,pdrop:-D,px:0},G=(Z,ie)=>[Z,-Math.cos(ie),Math.sin(ie)],j=B-.03,J=.5*f*P*.98;A.load=1;for(let[Z,ie,re]of[["R",-1,0],["L",1,.5]]){let Y=v(b+re),se=-Math.sin(H)*r*ie-.03*Math.sin(X*e),Q=A.f[Z],ne,fe,xe,ce=W=>{let Ie=w(W),oe=E(J-W*P-.035,Ie),ye=N*oe[0];return Object.assign(M(oe[0],oe[1]+ye,se,j),{b:Ie})};if(Q.g=Y<f,Y<f){let W=ce(Y);ne=W.th,fe=W.kn,xe=W.b,Q.s=Y/f}else{let W=(Y-f)/(1-f),Ie=ce(f),oe=ce(f-.03),ye=ce(0),me=E(J-.035,-17),Ge=(Ie.kn-oe.kn)/.03*(1-f),Pe=(Ie.th-oe.th)/.03*(1-f),Ee=Math.max(60,Ie.kn+14)+Math.max(0,N)*90;fe=T([[-.12,Ie.kn-Ge*.12],[0,Ie.kn],[.32,Ee],[.55,Ee*.78],[.8,u(Ee,ye.kn,.72)],[1,ye.kn],[1.1,ye.kn+2]],W),ne=T([[-.12,Ie.th-Pe*.12],[0,Ie.th],[.32,u(Ie.th,ye.th+6,.62)],[.62,ye.th+6+Math.max(0,N)*60],[.85,ye.th+3],[1,ye.th],[1.1,ye.th-2]],W),xe=u(u(Ie.b,4,m(W/.5)),-17,m((W-.45)/.5)),Q.s=1,Q.u=W}let Se=M(-.02+ie*.012,a,se,j);ne=u(Se.th,ne,y),fe=u(Se.kn,fe,y),xe=u(0,xe,y);let Me=xe*e-Math.atan(N)*(Y<f?1:.5);z["t"+Z]=G(ie*u(.03,-.045,y)-O*.4,ne*e),z["s"+Z]=G(ie*-.012*y-O*.4,(ne-fe)*e),z["d"+Z]=[Math.sin(ie*.09)*Math.cos(Me),-Math.sin(Me),Math.cos(Me)];{let W=Y<f?1-m((xe-2)/-6):1-m((Y-f)/.12),Ie=z["d"+Z];z["e"+Z]=[u(Ie[0],ie*.09,W),u(Ie[1],N,W),u(Ie[2],1,W)]}z["p"+Z]=0,z["y"+Z]=ie*.09;let Te=Math.cos(t*(Y-.52)),He=(Te>0?17:21)*Te*p.arm*y-3,ke=14+p.elbow+(Te>0?17:5)*Te*y*p.arm+3;z["a"+Z]=[ie*(.15+p.out),-Math.cos(He*e),Math.sin(He*e)],z["f"+Z]=[ie*-.02,-Math.cos((He+ke)*e),Math.sin((He+ke)*e)],z["g"+Z]=.01*Te*y}z.br=I*.35,z.lo=-B,z.sp=[O,Math.cos(X*e),Math.sin(X*e)],z.ch=[-O*.9,Math.cos(K*e),Math.sin(K*e)];let k=p.hd+1.2*y*Math.cos(t*2*(b-.1));return z.hd=[O*.3,Math.cos(k*e),Math.sin(k*e)],z}i.LightGait={create:_,step:S,pose:d,stepLen:h,SD:f},typeof Zo<"u"&&Zo.exports&&(Zo.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Ir=mn((Ab,il)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=typeof il<"u"&&il.exports,s=n?Yo():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(R,I){let B=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(R,I)}finally{Object.assign(s.L,B)}}let o=(R,I,B)=>Math.max(I,Math.min(B,R)),c=(R,I,B)=>R+(I-R)*B,l=R=>(R=o(R,0,1),R*R*(3-2*R)),f=R=>(R%1+1)%1,g=(R,I)=>1-Math.exp(-R/I);function u(R,I,B,H,V){let X=2/H,K=X*V,O=1/(1+K+.48*K*K+.235*K*K*K),D="~"+I,z=R[I]-B,G=((R[D]||0)+X*z)*V;R[D]=((R[D]||0)-X*G)*O,R[I]=B+(z+G)*O}let m=(R,I,B)=>R.map((H,V)=>H+I[V]*(B??1)),v=(R,I)=>R.map((B,H)=>B-I[H]),T=(R,I)=>R[0]*I[0]+R[1]*I[1]+R[2]*I[2],x=R=>Math.hypot(R[0],R[1],R[2]),h=R=>{let I=x(R)||1;return R.map(B=>B/I)},_=(R,I)=>[R[1]*I[2]-R[2]*I[1],R[2]*I[0]-R[0]*I[2],R[0]*I[1]-R[1]*I[0]],S=(R,I,B)=>R.map((H,V)=>H+(I[V]-H)*B);function w(R,I){I=f(I);let B=R.length,H=B-1;for(let Q=0;Q<B;Q++)R[Q][0]<=I&&(H=Q);I<R[0][0]&&(H=B-1);let V=Q=>{let ne=Math.floor(Q/B),fe=R[(Q%B+B)%B];return[fe,fe[0]+ne]},[X,K]=V(H),[O,D]=V(H+1),[z,G]=V(H-1),[j,J]=V(H+2),k=I<K?I+1:I,Z=D-K,ie=(k-K)/Z,re=ie*ie,Y=re*ie,se=[];for(let Q=1;Q<X.length;Q++){let ne=(X[Q]-z[Q])/(K-G),fe=(O[Q]-X[Q])/Z,xe=(j[Q]-O[Q])/(J-D),ce=(Te,He,ke,W)=>Te*He<=0?0:(ke+W)*3/((2*W+ke)/Te+(W+2*ke)/He),Se=ce(ne,fe,K-G,Z)*Z,Me=ce(fe,xe,Z,J-D)*Z;se.push((2*Y-3*re+1)*X[Q]+(Y-2*re+ie)*Se+(-2*Y+3*re)*O[Q]+(Y-re)*Me)}return se}function E(R,I,B,H,V){let X=v(I,R),K=h(X),O=o(x(X),Math.abs(B-H)+.02,(B+H)*.9995),D=(B*B+O*O-H*H)/(2*B*O),z=Math.sqrt(Math.max(0,1-D*D)),G=h(v(V,K.map(Z=>Z*T(V,K)))),j=m(K.map(Z=>Z*D),G,z),J=j.map(Z=>Z*B),k=K.map(Z=>Z*O);return[j,h(v(k,J))]}let M=(R,I,B)=>{let H=[Math.cos(I),B||0,-Math.sin(I)];return h(v(H,R.map(V=>V*T(R,H))))};function d(R,I,B){let H=h(R.sp),V=h(R.ch),X=M(V,R.tw||0,-(R.pdrop||0)*.5),K=_(X,V),O=Math.max(0,B[1]+.25);return m(m(m(m(H.map(D=>D*r.lo),V,r.up),X,(r.sh-O*.022)*I),V,-.034+O*.05+(R.br||0)*.02),K,R[I>0?"gL":"gR"]||0)}function A(R,I){let B=h([Math.cos(R.pt||0),R.pdrop||0,-Math.sin(R.pt||0)]);return m(B.map(H=>H*r.hip*I),h(R.sp),-.03)}function F(R,I,B,H){let V=h(v(B,[I*.15,.35,0])),X=V;for(let K=0;K<4;K++)[V,X]=E(d(R,I,V),B,r.ua,r.fa,H);return[V,X]}function p(R,I,B){if(B<=0)return R;if(B>=1)return I;let H=Object.assign({},R);for(let V in I){let X=R[V],K=I[V];H[V]=Array.isArray(K)?Array.isArray(X)?h(S(X,K,B)):K:typeof K=="number"?c(typeof X=="number"?X:K,K,B):K}return H}let y=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,b=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function P(R){let I=R.size||1,B=R.off||[0,0,0],H=R.tip||0,V=R.bank||0,X=Math.atan(R.slope||0),K=R.yaw||0,O=R.at||[0,0,0],D=Math.cos(H),z=Math.sin(H),G=Math.cos(V),j=Math.sin(V),J=Math.cos(X),k=Math.sin(X),Z=Math.cos(K),ie=Math.sin(K),re=Y=>{let[se,Q,ne]=Y;return[Q,ne]=[Q*D-ne*z,Q*z+ne*D],[se,Q]=[se*G+Q*j,Q*G-se*j],[Q,ne]=[Q*J+ne*k,ne*J-Q*k],[se*Z+ne*ie,Q,ne*Z-se*ie]};return{dir:re,pt:Y=>m(re([(Y[0]+B[0])*I,(Y[1]+B[1])*I,(Y[2]+B[2])*I]),O)}}function N(R,I){let B=a({q:R,yaw:0,lo:0,bank:0},[0,0,0]),H={};for(let V in B)H[V]=b.test(V)?I.pt(B[V]):y.test(V)?I.dir(B[V]):B[V];return H}i.TriCore={D:e,TAU:t,L:r,clamp:o,mix:c,ss:l,cyc:f,ease:g,soft:u,add:m,sub:v,dot:T,len:x,norm:h,cross:_,lerp:S,loop:w,reach:E,arm:F,hip:A,shoulder:d,blend:p,frame:P,place:N,joints:a},n&&(il.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var Bf=mn((wb,sl)=>{(function(i){"use strict";let e=typeof sl<"u"&&sl.exports,t={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(E,M)=>{let d=n[M],A=E.frame*E.frame,F=r[M]?E.muU:E.muL,p=Math.max(.25,E.fat*(1+E.low*s[M]));return[d[0]*A,d[1]*F,d[2]*p,d[3]*(.75+.25*A)]},f=E=>E.reduce((M,d)=>M+d,0),g=E=>E[0]*t.bone+E[1]*t.mus+E[2]*t.fat+E[3]*t.org,u=E=>{E=Object.assign({},a,E);let M={};for(let d in n)M[d]=Math.sqrt(f(l(E,d))/f(n[d]))*(d==="hi"&&E.pel||1);return M},m={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},v={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},T={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},x=[.4151,.5754,.4559,.3612,.4416];function h(E){E=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,E);let M=E.H/c,d={nk:1,tor:E.tor,arm:E.arm,leg:E.leg,shin:E.leg*E.shin},A={},F=[0,0,0,0],p=0,y=0,b=v[E.sex],P=T[E.sex]||x;for(let z in m){let[G,j,J]=m[z],k=b?b[z]:G,Z=j?j.split(" "):null,ie=Z?Z.map(ne=>l(E,ne)):[[.15,.25,.12,.48]],re=Z?Z.map(ne=>n[ne]):ie,Y=f(re.map(g)),se=(z==="head"?Math.pow(M,1.05):M*M*M)*d[J]*(z==="trunk"?.6+.4*E.sh:1),Q=o*k/100*se*f(ie.map(g))/Y;A[z]=Q,p+=Q,[t.bone,t.mus,t.fat,t.org].forEach((ne,fe)=>{let xe=o*k/100*se*f(ie.map(ce=>ce[fe]))*ne/Y;F[fe]+=xe,fe===1&&(z==="thigh"||z==="shank")&&(y+=xe)})}let N=.353*E.leg,R=.415*E.leg*E.shin,I=.101,B=.47*E.tor,H=E.H/100/(1.59+(N+R-.768)+(B-.47)),V=(I+R+N)*H,X=V+B*H,K={head:X+.17*H,trunk:X-P[0]*(B+.03)*H,upperArm:X-(.05+P[1]*.22*E.arm)*H,foreArm:X-(.05+.22*E.arm+P[2]*.215*E.arm)*H,hand:X-(.05+.435*E.arm+.05)*H,thigh:V-P[3]*N*H,shank:(I+R*(1-P[4]))*H,foot:.04},O=0;for(let z in A)O+=A[z]*K[z];let D=y/(.55*M);return{mass:p,height:E.H/100,bmi:p/Math.pow(E.H/100,2),com:O/p,leg:V,radius:.19*M*E.sh,fat:F[2]/p,muscle:F[1]/p,power:D/p,parts:A,tissue:{bone:F[0],muscle:F[1],fat:F[2],other:F[3]}}}let _=h({}).power,S=E=>{let M=h(E);return M.power/=_,M},w={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:S,MADE:w,DEN:t},e&&(sl.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var Nf=mn((Sb,rl)=>{(function(i){"use strict";let e=typeof rl<"u"&&rl.exports,t=e?Ir():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=t,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,f={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},g=3.2,u=(S,w)=>S<w?S/w*l:l+(S-w)/(1-w)*(1-l),m=(S,w,E)=>r(f[S],u(s(w),E))[0]/g,v=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function T(S,w,E,M){M=M||{};let d=w.v*(w.size||1),A=w.on&&d>.5?a((d-.5)/1.8):0,F=n(.62+.13*d,.6,1.5)*.92,p=n((M.acc||0)/4,-1,1),y=M.slope||0;for(let[b,P]of[["R",0],["L",.5]]){let N=s(w.ph+P),R=w.sd||.3,I=N>.8||N<.2?F:.55+.45*F,B=S.act[b],H=D=>m(D,N,R)*I,V=Math.cos(t.TAU*(N-.29)),X=-Math.sin(t.TAU*(N-.29)),K=N<R?Math.sin(Math.PI*N/R):0,O=[H("glut")*(1+.4*Math.max(0,p)+2.5*Math.max(0,y)),H("quad")*(1+.35*Math.max(0,-p)+1.5*Math.abs(y)),H("ham")*(1+.3*Math.max(0,p)),H("calf")*(1+.35*Math.max(0,p)+1.8*Math.max(0,y)),H("shin"),H("psoas")*(1+.3*Math.max(0,p)),.12+.38*F*Math.max(0,X-.3*V),.12+.45*F*Math.max(0,-X+.3*V),.28+.18*F*Math.max(0,V),.1+.25*F*Math.max(0,-X),.18+.4*F*K,.15+.35*F*Math.max(0,Math.sin(t.TAU*N))];for(let D=0;D<c;D++){let z=n(O[D],0,1)*A+.04*(1-A);B[D]+=(z-B[D])*(1-Math.exp(-E/(z>B[D]?.02:.045)))}}return S}let x=(S,w)=>{for(let E of["L","R"])for(let M=0;M<c;M++)S.act[E][M]+=(.04-S.act[E][M])*(1-Math.exp(-w/.15))},h=(S,w,E)=>{let M=n(1-Math.abs(S-w)/E,0,1);return M*M*(3-2*M)};function _(S,w,E,M,d,A){let F=Math.abs(S),p=a(M*1.1+.4),y=a(-M*1.1+.4);if(/UpperLeg$/.test(A)&&w<.8){let b=(.868-w)/.353,P=h(b,.55,.52);return p>y?[1,P*p]:[2,P*y]}if(/LowerLeg$/.test(A)){let b=(.515-w)/.415;return y>p*.9?[3,h(b,.3,.42)*y]:[4,h(b,.36,.4)*p]}if(/^hips$|UpperLeg$/.test(A))return M<0?[0,h(w,.865,.11)*y]:[5,h(w,.86,.09)*p*(F>.03?1:.3)];if(/UpperArm$/.test(A)){let b=(F-.109)/.22;return b<.32?[M>0?6:7,h(b,.1,.34)]:d>-.1&&M>-.3?[8,h(b,.62,.38)]:[9,h(b,.58,.42)]}return/Shoulder$/.test(A)?[M>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(A)?M<-.25?[10,h(w,1.12,.2)*y*(F<.11?1:.5)]:F>.055?[11,h(w,1.05,.12)]:[11,.35*h(w,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:o,N:c,EMG:f,at:m,create:v,step:T,rest:x,where:_},e&&(rl.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var Uf=mn((Tb,al)=>{(function(i){"use strict";let e=typeof al<"u"&&al.exports,t=e?Ir():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:f,soft:g,add:u,sub:m,norm:v,lerp:T,reach:x,arm:h}=t,_={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,w=78*n,E=.012,M=.105,d=.336,A=.268,F=.405,p=.575,y=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([Y,se])=>Y/se),b=Y=>Y,P=(Y,se)=>15+18*Math.cos(s*(Y-.75))+(se?se.heel:0),N=(Y,se)=>[0,S*Math.cos(s*Y),S*Math.sin(s*Y)].map((Q,ne)=>Q+se[ne]),R=(Y,se,Q)=>{let ne=se*n,fe=[Math.sin(Q)*Math.cos(ne),-Math.sin(ne),Math.cos(Q)*Math.cos(ne)],xe=[0,-Math.cos(ne),-Math.sin(ne)];return[u(u(Y,fe,-.098),xe,-(r.ank+E)),fe]},I=(Y,se)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(Y[1]-se[1],Y[2]-se[2]),2))/(2*r.thigh*r.shin),-1,1))/n,B={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},H=(Y,se)=>{let Q=ne=>[0,Math.cos(ne*n),Math.sin(ne*n)];Y.sp=Q(se[0]),Y.ch=Q(se[1]),Y.hd=Q(se[2])},V=(()=>{let Y={pt:0,tw:0,pdrop:0};H(Y,B.lo);let se=t.hip(Y,1),Q=.5,ne=1,fe=Se=>{let Me=180;for(let Te=0;Te<60;Te++)Me=Math.min(Me,I([0,Se*Math.sin(w)+se[1],-Se*Math.cos(w)+se[2]],R(N(Te/60,[0,0,0]),P(Te/60),0)[0]));return Me};for(let Se=0;Se<40;Se++){let Me=(Q+ne)/2;fe(Me)>37?Q=Me:ne=Me}let xe=[0,Q*Math.sin(w),-Q*Math.cos(w)],ce=Object.assign({},Y);return H(ce,B.aero),{pel:xe,lo:u(xe,t.shoulder(Y,1,[0,-.6,.8])),aero:u(xe,t.shoulder(ce,1,[0,-.9,.3]))}})();function X(Y,se,Q,ne){let fe=(Q+ne)/(r.ua+r.fa),xe=.422*fe,ce=-.3*fe,Se=[.17,Y[1]+ce,Y[2]+Math.sqrt(xe*xe-ce*ce-.03*.03)],Me=u(se,[-.03,-Q*Math.cos(20*n),Q*Math.sin(20*n)]);return{hood:Se,pad:Me,bar:u(Me,[-.03,.035,ne*.98])}}let K=Object.assign({crank:S,seat:u(V.pel,[0,-.098,-.015]),foot:M,wheel:d,bb:A},X(V.lo,V.aero,r.ua,r.fa)),O=(Y,se,Q,ne,fe)=>{Y.G=Object.assign({},K,X(se,Q,ne,fe))},D=(Y,se)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},_,Y),up:0,hover:0,stop:1,on:0,G:K,size:se||1});function z(Y,se,Q){let ne=Math.max(0,se.v||0),fe=(ke,W,Ie)=>g(Y,ke,W,Ie*1.6,Q);Y.v=ne,Y.w+=ne*Q/d,Y.gt-=Q;let xe=ke=>ne/(s*d*y[ke])*60,ce=78*Y.st.cad*(se.stand>.5?.82:1),Se=96*Y.st.cad;Y.gt<=0&&(xe(Y.g)>Se&&Y.g<y.length-1?(Y.g++,Y.gt=.45):xe(Y.g)<ce&&Y.g>0&&(Y.g--,Y.gt=.45));let Me=ne<.35;fe("stop",Me?1:0,.22);let Te=se.coast||se.air||Me,He=Te?0:xe(Y.g)/60;if(Te){let ke=Me?0:.25,W=Me?1:.5,Ie=l((ke-Y.ph)/W)*W;Y.cad=Math.min(Y.cad+Q*2,Ie<.004?0:Math.max(.12,Math.min(1.6,Ie*5))),Y.ph+=Math.min(Ie,Y.cad*Q),Ie<.004&&(Y.cad=0)}else fe("cad",He,.12),Y.ph+=Y.cad*Q;fe("lean",a(se.lean||0,0,1),.3),fe("hover",se.air?1:0,.1),fe("up",a(Math.max(se.stand||0,se.air?.55:0),0,1),.22),fe("on",Te?0:1,.2)}let G=Y=>.07*Y.st.sway*c(Y.up)*Y.on*Math.sin(s*Y.ph)+.07*c(Y.stop),j=Y=>A/Y.size;function J(Y){let se=G(Y),Q=Math.cos(se),ne=Math.sin(se),fe=j(Y);return xe=>{let ce=xe[0],Se=xe[1]+fe;return[ce*Q+Se*ne,Se*Q-ce*ne,xe[2]]}}function k(Y){let se=Y.G,Q=c(Y.up),ne=c(Y.lean)*(1-Q),fe=c(Y.stop),xe=c(Y.hover),ce={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(Y.w*.05),pt:0,tw:0,gL:0,gR:0},Se=Y.ph,Me=Math.sin(s*Se),Te=Y.on,He=Y.st,ke=Ee=>o(o(o(B.lo[Ee],B.aero[Ee],ne),B.up[Ee],Q),[16,24,4][Ee],fe)+(Ee===2?He.head:0)+(Ee<2?6*xe:0);H(ce,[ke(0)+Q*Te*2*Math.cos(s*2*Se),ke(1),ke(2)]),ce.pt=.035*Te*(1+Q)*Math.cos(s*Se),ce.tw=-.03*Te*(1+1.6*Q)*Math.cos(s*Se),ce.pdrop=.03*Te*Me*(1+Q);let W=j(Y),Ie=u(V.pel,[0,W,0]),oe=[0,W+V.pel[1]+.02+.022*Math.cos(s*2*(Se-.14))*Te-.05*xe,o(-.06,-.12,xe)],ye=[.03,.845,.03],me=T(T(Ie,oe,Q),ye,fe);me[0]+=-.028*Q*Te*Me,Y.pel=me;let Ge=J(Y),Pe=Ee=>m(Ge(Ee),me);for(let[Ee,U,C]of[["R",-1,0],["L",1,.5]]){let ee=l(Se+C),pe=U*.06,he=o(P(ee,He),14,1-Te)+7*Q*Te+xe*4,be=Pe(u(N(ee,[0,0,0]),[U*M,0,0])),[Ae,de]=R(be,he,pe);if(U>0&&fe>0){let[we,Ce]=R([.2-me[0],E*0-me[1],.1-me[2]],2,.16);Ae=T(Ae,we,fe),Ae[1]+=.1*Math.sin(Math.PI*fe),de=v(T(de,Ce,fe))}let[ge,Re]=x(t.hip(ce,U),Ae,r.thigh,r.shin,[U*(.05+He.knee)+U*.03*Q,.35,1]);ce["t"+Ee]=ge,ce["s"+Ee]=Re,ce["d"+Ee]=de,ce["e"+Ee]=de,ce["p"+Ee]=0,ce["y"+Ee]=pe;let ze=T(se.hood,se.bar,ne);ze[1]+=.05*Math.sin(Math.PI*ne),Y.hand=ze;let q=Pe([U*ze[0],ze[1],ze[2]]),ve=T([U*.75,-1,-.3],[U*.35,-1,.1],ne);[ce["a"+Ee],ce["f"+Ee]]=h(ce,U,q,ve)}return ce.lo=-me[1],ce}let Z=(Y,se,Q)=>t.frame({size:se.unit?1:Y.size,off:Q,bank:se.bank,slope:se.slope,yaw:se.yaw,at:se.at}),ie=(Y,se,Q)=>t.place(se,Z(Y,Q,Y.pel||u(V.pel,[0,j(Y),0])));function re(Y,se){let Q=Y.G,ne=J(Y),fe=Z(Y,se),xe=Y.size,ce=(W,Ie,oe)=>fe.pt(ne([W,Ie,oe])),Se=d/xe,Me=Se-A/xe,Te={size:xe,radius:d,spin:Y.w},He=Q.hood[2]-.115,ke=Q.hood[1]-.045;Te.bb=ce(0,0,0),Te.rear=ce(0,Me,-F),Te.front=ce(0,Me,Math.max(p,(d+.27)/xe)),Te.seat=ce(0,Q.seat[1],Q.seat[2]),Te.nose=ce(0,Q.seat[1]-.005,Q.seat[2]+.16),Te.tail=ce(0,Q.seat[1]+.012,Q.seat[2]-.1),Te.tailL=ce(.068,Q.seat[1]+.01,Q.seat[2]-.085),Te.tailR=ce(-.068,Q.seat[1]+.01,Q.seat[2]-.085),Te.seatTop=ce(0,Q.seat[1]*.8,Q.seat[2]*.8),Te.headTop=ce(0,ke-.05,He-.075),Te.headLow=ce(0,ke-.17,He-.035),Te.stem=ce(0,ke,He);for(let[W,Ie]of[["L",1],["R",-1]]){let oe=Y.hand||Q.hood;Te["wrist"+W]=ce(Ie*oe[0],oe[1],oe[2]),Te["bar"+W]=ce(Ie*Q.hood[0],ke,He),Te["hood"+W]=ce(Ie*Q.hood[0],Q.hood[1]-.02,Q.hood[2]+.02),Te["lever"+W]=ce(Ie*Q.hood[0],Q.hood[1]+.045,Q.hood[2]+.075),Te["drop1"+W]=ce(Ie*Q.hood[0],Q.hood[1]-.12,Q.hood[2]-.005),Te["drop2"+W]=ce(Ie*Q.hood[0],Q.hood[1]-.145,Q.hood[2]-.12),Te["pad"+W]=ce(Ie*Q.pad[0],Q.pad[1]-.035,Q.pad[2]),Te["aero"+W]=ce(Ie*Q.bar[0],Q.bar[1]-.03,Q.bar[2]+.03),Te["tip"+W]=ce(Ie*Q.bar[0],Q.bar[1]+.03,Q.bar[2]+.1);let ye=Y.ph+(Ie>0?.5:0),me=N(ye,[0,0,0]);Te["arm"+W]=ce(Ie*.055,me[1],me[2]),Te["ped"+W]=ce(Ie*M,me[1],me[2]),Te["pedal"+W]=ce(Ie*(M+.045),me[1],me[2]),Te["bb"+W]=ce(Ie*.055,0,0)}return Te.dir=W=>fe.dir(((Ie,oe,ye)=>[W[0]*oe+W[1]*ye,W[1]*oe-W[0]*ye,W[2]])(0,Math.cos(G(Y)),Math.sin(G(Y)))),Te}i.TriBike={create:D,step:z,pose:k,body:ie,parts:re,GEOM:K,tune:O,TRUNK:B,STYLE:_,GEAR:y,pitch:P,bend:I,tilt:G},e&&(al.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var Of=mn((Eb,ol)=>{(function(i){"use strict";let e=typeof ol<"u"&&ol.exports,t=e?Ir():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:f,soft:g,add:u,norm:m,loop:v,arm:T,blend:x}=t,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},_=.13,S=O=>O<1.3?o(.4,.61,a((O-.7)/.6,0,1)):.61+(O-1.3)*.596,w=(O,D)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:D||1,st:Object.assign({},h,O)}),E=O=>{O.one||(O.one=1)};function M(O,D,z){let G=Math.max(0,D.v||0)/O.size,j=O.ph;g(O,"v",G,.6,z),g(O,"un",a(D.under||0,0,1),.6,z),g(O,"sp",O.v>.25||D.push>.05||O.one?1:0,.75,z),O.hit="",g(O,"push",D.push==null?a(O.v/1.3,0,1):a(D.push,0,1),.45,z),O.ph+=S(O.v)*O.st.rate*z,O.fp+=z*.55,Math.floor(O.ph)!==Math.floor(j)&&(O.hit="left",O.n++),Math.floor(O.ph+.5)!==Math.floor(j+.5)&&(O.hit="right",O.n++);let J=O.push>.08||O.one,k=O.up;if((J||l(O.up)>.22)&&(O.up+=z*o(.42,.72,O.push)),Math.floor(O.up)!==Math.floor(k)&&(O.one=0,J||(O.up=Math.floor(O.up))),O.kp+=O.un<.5?(O.ph-j)*3:z*o(1.1,2.1,O.push),O.un<.5){let Z=O.ph*3-O.kp;O.kp+=(Z-Math.round(Z))*f(z,.4)}}let d=(r.ua+r.fa)/.475,A=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],F=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],p=[.785,1],y=.875,b=(O,D)=>O<D?O/D*.43:.43+(O-D)/(1-D)*.57,P=(O,D)=>O<.43?O/.43*D:D+(O-.43)/.57*(1-D),N=O=>a(.43-a((O.v-1.3)/.52,0,1)*.13+O.st.glide,.25,.55);function R(O,D,z,G,j,J){for(let[k,Z,ie]of[["L",1,0],["R",-1,.5]]){let re=s*(D+ie),Y=(J||0)+z*Math.sin(re),se=Math.pow(.5+.5*Math.cos(re+.35),1.4),Q=4+G*se,ne=Y-Q,fe=24+11*Math.cos(re),xe=j*.6,ce=(Se,Me)=>[Z*Se+Math.sin(xe)*Math.sin(Me*n),-Math.cos(Me*n),Math.cos(xe)*Math.sin(Me*n)];O["t"+k]=m(ce(-.045,Y)),O["s"+k]=m(ce(-.03,ne)),O["d"+k]=m(ce(-.1,ne+fe)),O["e"+k]=m(ce(-.1,ne+fe-6)),O["p"+k]=0,O["y"+k]=0}}let I=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function B(O,D){let z=O.st,G=I(),j=N(O),J=P(y,j),k=a((O.v-.7)/1.1,0,1),Z=l(O.ph),ie=0,re=Math.floor(O.ph);if(z.breath)for(let[xe,ce]of[[1,0],[-1,.5]]){let Se=O.ph+ce,Me=Math.floor(Se-J+.5),Te=Me*2+(xe<0?-1:0),He=z.breath===2?xe===z.side:(Te%z.breath+z.breath)%z.breath===0,ke=Se-Me-J+.085;He&&(ie+=xe*(1-c((Math.abs(ke)-.055)/.135)))}O.br=Math.abs(ie);let Y=(52+9*Math.abs(ie))*z.roll,se=Math.cos(s*(Z-J));G.tw=Y*n*se,G.pt=25*n*z.roll*Math.cos(s*(Z-J-.03)),G.hy=ie*88*n,G.br=O.br*.6;let Q=D.sight||0,ne=-12-z.head-48*Q,fe=-4-10*Q;G.sp=[0,1,0],G.ch=[0,Math.cos(fe*n),Math.sin(fe*n)],G.hd=m([ie*.03,Math.cos(ne*n*(1-.6*O.br)),Math.sin(ne*n*(1-.6*O.br))]);for(let[xe,ce,Se]of[["L",1,0],["R",-1,.5]]){let Me=b(l(Z+Se),j),[Te,He,ke,W,Ie,oe]=v(A,Me),ye=t.shoulder(G,ce,[0,o(-.9,.7,c((He+.45)/.9)),0]),me=Me>.4&&Me<.7?1-Math.abs(Me-.55)/.15:0;G["g"+xe]=0,[G["a"+xe],G["f"+xe]]=T(G,ce,u(ye,[ce*Te,He,ke].map(Ge=>Ge*d)),[ce*W*o(1,z.elbow,me),Ie,oe])}return R(G,O.kp+.12,o(6,10,k)*z.kick,o(17,30,k)*z.kick,G.pt,11),G}function H(O){let D=I(),z=l(O.up),G=Math.sin(s*(z-.42))*o(2,5,O.push),j=-6-16*c((z-.45)/.2)*(1-c((z-.8)/.18));D.sp=[0,Math.cos(G*.6*n),Math.sin(G*.6*n)],D.ch=[0,Math.cos(-G*n),Math.sin(-G*n)],D.hd=[0,Math.cos(j*n),Math.sin(j*n)],D.pt=.05*Math.sin(s*O.kp);for(let[J,k]of[["L",1],["R",-1]]){let[Z,ie,re,Y,se,Q]=v(F,z),ne=t.shoulder(D,k,[0,o(-.9,.9,c((ie+.45)/.9)),0]);D["g"+J]=0,[D["a"+J],D["f"+J]]=T(D,k,u(ne,[k*Z,ie,re].map(fe=>fe*d)),[k*Y,se,Q])}return R(D,O.kp,o(7,14,O.push)*O.st.kick,o(22,46,O.push)*O.st.kick,0,1),D}function V(O){let D=I(),z=O.fp,G=Math.sin(s*z*.4);D.sp=[0,Math.cos(5*n),Math.sin(5*n)],D.ch=[.02*G,Math.cos(3*n),Math.sin(3*n)],D.hd=[0,1,-.03],D.br=.3*G,D.tw=.05*G;for(let[j,J,k]of[["L",1,0],["R",-1,.08]]){let Z=s*(z+k),ie=t.shoulder(D,J,[0,-.5,0]);D["g"+j]=0,[D["a"+j],D["f"+j]]=T(D,J,u(ie,[J*(.19+.11*Math.sin(Z)),-.2+.035*Math.cos(Z),.27-.06*Math.sin(Z)]),[J*.8,-.6,-.4])}for(let[j,J,k]of[["L",1,0],["R",-1,.5]]){let Z=s*(z*.9+k),ie=34+17*Math.sin(Z),re=50+24*Math.cos(Z-.3),Y=(se,Q)=>m([J*se,-Math.cos(Q*n),Math.sin(Q*n)]);D["t"+j]=Y(.14,ie),D["s"+j]=Y(.02,ie-re),D["d"+j]=Y(.05,ie-re+42+10*Math.sin(Z)),D["e"+j]=D["d"+j],D["p"+j]=0,D["y"+j]=0}return D}function X(O,D){D=D||{};let z=c(O.sp),G=c(O.un),j=null;if(z>0&&G<1&&(j=B(O,D)),z>0&&G>0){let J=H(O);j=j?x(j,J,G):J}if(z<1){let J=V(O);j=j?x(J,j,z):J}return j.lay=z,j}function K(O,D,z){let G=D.lay==null?1:D.lay,j=c(O.un),J=o(82*n,o(6.5*n,0,j)+(z.pitch||0),G),k=z.at||[0,0,0],Z=z.unit?1:O.size,ie=.008*Math.sin(s*2*O.ph)*G*(1-j),re=(o(-.62,-_,G)+ie)*Z*(1-j)+.015*Math.sin(s*O.fp*.4)*(1-G);return t.place(D,t.frame({size:Z,tip:Math.PI/2-J,yaw:z.yaw,bank:z.bank,at:[k[0],k[1]+re,k[2]]}))}i.TriSwim={create:w,step:M,pose:X,body:K,pull:E,rate:S,glide:N,crawl:B,STYLE:h,DEEP:_,REC:p,warp:b,unwarp:P},e&&(ol.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var ru=0,tc=1,au=2;var gr=1,ou=2,Rs=3,yi=0,St=1,Tt=2,Oi=0,Cs=1,nc=2,ic=3,sc=4,Ya=5;var zi=100,lu=101,cu=102,hu=103,uu=104,qa=200,Qa=201,fu=202,du=203,rc=204,ac=205,Ja=206,ja=207,pu=208,mu=209,gu=210,vu=211,xu=212,yu=213,_u=214,ma=0,ga=1,va=2,xs=3,ys=4,xa=5,_s=6,ya=7,oc=0,Mu=1,bu=2,kn=0,lc=1,cc=2,hc=3,uc=4,fc=5,dc=6,pc=7;var mc=300,ni=301,_i=302,vr=303,xr=304,_a=1e3,Nn=1001,Ma=1002,wt=1003,Ka=1004;var gc=1005;var Qt=1006,Au=1007;var ii=1008;var cn=1009,vc=1010,xc=1011,Ps=1012,Za=1013,Rn=1014,_n=1015,Cn=1016,$a=1017,eo=1018,ki=1020,yc=35902,_c=35899,Mc=1021,bc=1022,Pn=1023,On=1026,Hn=1027,Ac=1028,to=1029,Mi=1030,no=1031;var io=1033,yr=33776,_r=33777,Mr=33778,br=33779,so=35840,ro=35841,ao=35842,oo=35843,lo=36196,co=37492,ho=37496,uo=37488,fo=37489,Ar=37490,po=37491,mo=37808,go=37809,vo=37810,xo=37811,yo=37812,_o=37813,Mo=37814,bo=37815,Ao=37816,wo=37817,So=37818,To=37819,Eo=37820,Ro=37821,Co=36492,Po=36494,Io=36495,Lo=36283,Do=36284,wr=36285,Fo=36286;var Ks=2300,ba=2301,da=2302,Jl=2303,jl=2400,Kl=2401,Zl=2402;var wu=3200;var wc=0,Su=1,hn="",Ut="srgb",Zs="srgb-linear",$s="linear",gt="srgb";var pa=7680;var Tu=519,Eu=512,Ru=513,Cu=514,Sc=515,Pu=516,Iu=517,Tc=518,Ec=519,Lu=35044,Rc=35048;var Cc="300 es",xn=2e3,er=2001;function Wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Xd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xd.Float16Array=Float16Array);function Yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Du(){let i=tr("canvas");return i.style.display="block",i}var Bh={},Ms=null;function Pc(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Fu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Fu(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Fu(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Un(...i){let e=i.join(" ");e in Bh||(Bh[e]=!0,$e(...i))}function Bu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nu={[ma]:ma,[va]:_s,[ys]:ys,[xs]:xa,[ga]:ga,[_s]:va,[ya]:ya,[xa]:xs},zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,Aa=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function qd(i,e){return(i%e+e)%e}function El(i,e,t){return(1-t)*i+t*e}function Bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Nc=class Nc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nc.prototype.isVector2=!0;var it=Nc,yn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],g=n[s+3],u=r[a+0],m=r[a+1],v=r[a+2],T=r[a+3];if(g!==T||c!==u||l!==m||f!==v){let x=c*u+l*m+f*v+g*T;x<0&&(u=-u,m=-m,v=-v,T=-T,x=-x);let h=1-o;if(x<.9995){let _=Math.acos(x),S=Math.sin(_);h=Math.sin(h*_)/S,o=Math.sin(o*_)/S,c=c*h+u*o,l=l*h+m*o,f=f*h+v*o,g=g*h+T*o}else{c=c*h+u*o,l=l*h+m*o,f=f*h+v*o,g=g*h+T*o;let _=1/Math.sqrt(c*c+l*l+f*f+g*g);c*=_,l*=_,f*=_,g*=_}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],g=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+f*g+c*m-l*u,e[t+1]=c*v+f*u+l*g-o*m,e[t+2]=l*v+f*m+o*u-c*g,e[t+3]=f*v-o*g-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),g=o(r/2),u=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*f*g+l*m*v,this._y=l*m*g-u*f*v,this._z=l*f*v+u*m*g,this._w=l*f*g-u*m*v;break;case"YXZ":this._x=u*f*g+l*m*v,this._y=l*m*g-u*f*v,this._z=l*f*v-u*m*g,this._w=l*f*g+u*m*v;break;case"ZXY":this._x=u*f*g-l*m*v,this._y=l*m*g+u*f*v,this._z=l*f*v+u*m*g,this._w=l*f*g-u*m*v;break;case"ZYX":this._x=u*f*g-l*m*v,this._y=l*m*g+u*f*v,this._z=l*f*v-u*m*g,this._w=l*f*g+u*m*v;break;case"YZX":this._x=u*f*g+l*m*v,this._y=l*m*g+u*f*v,this._z=l*f*v-u*m*g,this._w=l*f*g-u*m*v;break;case"XZY":this._x=u*f*g-l*m*v,this._y=l*m*g-u*f*v,this._z=l*f*v+u*m*g,this._w=l*f*g+u*m*v;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],g=t[10],u=n+o+g;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>g){let m=2*Math.sqrt(1+n-o-g);this._w=(f-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>g){let m=2*Math.sqrt(1+o-n-g);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+f)/m}else{let m=2*Math.sqrt(1+g-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uc=class Uc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+c*l+a*g-o*f,this.y=n+c*f+o*l-r*g,this.z=s+c*g+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uc.prototype.isVector3=!0;var te=Uc,Rl=new te,Nh=new yn,Oc=class Oc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],g=n[7],u=n[2],m=n[5],v=n[8],T=s[0],x=s[3],h=s[6],_=s[1],S=s[4],w=s[7],E=s[2],M=s[5],d=s[8];return r[0]=a*T+o*_+c*E,r[3]=a*x+o*S+c*M,r[6]=a*h+o*w+c*d,r[1]=l*T+f*_+g*E,r[4]=l*x+f*S+g*M,r[7]=l*h+f*w+g*d,r[2]=u*T+m*_+v*E,r[5]=u*x+m*S+v*M,r[8]=u*h+m*w+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],g=f*a-o*l,u=o*c-f*r,m=l*r-a*c,v=t*g+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=g*T,e[1]=(s*l-f*n)*T,e[2]=(o*n-s*a)*T,e[3]=u*T,e[4]=(f*t-s*c)*T,e[5]=(s*r-o*t)*T,e[6]=m*T,e[7]=(n*c-l*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var et=Oc,Cl=new et,Uh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:e,whitePoint:n,transfer:$s,toXYZ:Uh,fromXYZ:Oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Uh,fromXYZ:Oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var ct=jd();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=tr("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pl(s[a].image)):r.push(Pl(s[a]))}else r=Pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Zd=0,Il=new te,Ot=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=Qt,a=ii,o=Pn,c=cn,l=i.DEFAULT_ANISOTROPY,f=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Sr(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Il).x}get height(){return this.source.getSize(Il).y}get depth(){return this.source.getSize(Il).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _a:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _a:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=mc;Ot.DEFAULT_ANISOTROPY=1;var zc=class zc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],g=c[8],u=c[1],m=c[5],v=c[9],T=c[2],x=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(g-T)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(g+T)<.1&&Math.abs(v+x)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,w=(m+1)/2,E=(h+1)/2,M=(f+u)/4,d=(g+T)/4,A=(v+x)/4;return S>w&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=d/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=A/r),this.set(n,s,r,t),this}let _=Math.sqrt((x-v)*(x-v)+(g-T)*(g-T)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(x-v)/_,this.y=(g-T)/_,this.z=(u-f)/_,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zc.prototype.isVector4=!0;var Je=zc,Sa=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xa=class Xa{constructor(e,t,n,s,r,a,o,c,l,f,g,u,m,v,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,f,g,u,m,v,T,x)}set(e,t,n,s,r,a,o,c,l,f,g,u,m,v,T,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=g,h[14]=u,h[3]=m,h[7]=v,h[11]=T,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let u=a*f,m=a*g,v=o*f,T=o*g;t[0]=c*f,t[4]=-c*g,t[8]=l,t[1]=m+v*l,t[5]=u-T*l,t[9]=-o*c,t[2]=T-u*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,m=c*g,v=l*f,T=l*g;t[0]=u+T*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*g,t[5]=a*f,t[9]=-o,t[2]=m*o-v,t[6]=T+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,m=c*g,v=l*f,T=l*g;t[0]=u-T*o,t[4]=-a*g,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*f,t[9]=T-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,m=a*g,v=o*f,T=o*g;t[0]=c*f,t[4]=v*l-m,t[8]=u*l+T,t[1]=c*g,t[5]=T*l+u,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,m=a*l,v=o*c,T=o*l;t[0]=c*f,t[4]=T-u*g,t[8]=v*g+m,t[1]=g,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=m*g+v,t[10]=u-T*g}else if(e.order==="XZY"){let u=a*c,m=a*l,v=o*c,T=o*l;t[0]=c*f,t[4]=-g,t[8]=l*f,t[1]=u*g+T,t[5]=a*f,t[9]=m*g-v,t[2]=v*g-m,t[6]=o*f,t[10]=T*g+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,e0)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),hi.crossVectors(n,sn),hi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),hi.crossVectors(n,sn)),hi.normalize(),Gr.crossVectors(sn,hi),s[0]=hi.x,s[4]=Gr.x,s[8]=sn.x,s[1]=hi.y,s[5]=Gr.y,s[9]=sn.y,s[2]=hi.z,s[6]=Gr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],g=n[5],u=n[9],m=n[13],v=n[2],T=n[6],x=n[10],h=n[14],_=n[3],S=n[7],w=n[11],E=n[15],M=s[0],d=s[4],A=s[8],F=s[12],p=s[1],y=s[5],b=s[9],P=s[13],N=s[2],R=s[6],I=s[10],B=s[14],H=s[3],V=s[7],X=s[11],K=s[15];return r[0]=a*M+o*p+c*N+l*H,r[4]=a*d+o*y+c*R+l*V,r[8]=a*A+o*b+c*I+l*X,r[12]=a*F+o*P+c*B+l*K,r[1]=f*M+g*p+u*N+m*H,r[5]=f*d+g*y+u*R+m*V,r[9]=f*A+g*b+u*I+m*X,r[13]=f*F+g*P+u*B+m*K,r[2]=v*M+T*p+x*N+h*H,r[6]=v*d+T*y+x*R+h*V,r[10]=v*A+T*b+x*I+h*X,r[14]=v*F+T*P+x*B+h*K,r[3]=_*M+S*p+w*N+E*H,r[7]=_*d+S*y+w*R+E*V,r[11]=_*A+S*b+w*I+E*X,r[15]=_*F+S*P+w*B+E*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],g=e[6],u=e[10],m=e[14],v=e[3],T=e[7],x=e[11],h=e[15],_=c*m-l*u,S=o*m-l*g,w=o*u-c*g,E=a*m-l*f,M=a*u-c*f,d=a*g-o*f;return t*(T*_-x*S+h*w)-n*(v*_-x*E+h*M)+s*(v*S-T*E+h*d)-r*(v*w-T*M+x*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],g=e[9],u=e[10],m=e[11],v=e[12],T=e[13],x=e[14],h=e[15],_=t*o-n*a,S=t*c-s*a,w=t*l-r*a,E=n*c-s*o,M=n*l-r*o,d=s*l-r*c,A=f*T-g*v,F=f*x-u*v,p=f*h-m*v,y=g*x-u*T,b=g*h-m*T,P=u*h-m*x,N=_*P-S*b+w*y+E*p-M*F+d*A;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/N;return e[0]=(o*P-c*b+l*y)*R,e[1]=(s*b-n*P-r*y)*R,e[2]=(T*d-x*M+h*E)*R,e[3]=(u*M-g*d-m*E)*R,e[4]=(c*p-a*P-l*F)*R,e[5]=(t*P-s*p+r*F)*R,e[6]=(x*w-v*d-h*S)*R,e[7]=(f*d-u*w+m*S)*R,e[8]=(a*b-o*p+l*A)*R,e[9]=(n*p-t*b-r*A)*R,e[10]=(v*M-T*w+h*_)*R,e[11]=(g*w-f*M-m*_)*R,e[12]=(o*F-a*y-c*A)*R,e[13]=(t*y-n*F+s*A)*R,e[14]=(T*S-v*E-x*_)*R,e[15]=(f*E-g*S+u*_)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,g=o+o,u=r*l,m=r*f,v=r*g,T=a*f,x=a*g,h=o*g,_=c*l,S=c*f,w=c*g,E=n.x,M=n.y,d=n.z;return s[0]=(1-(T+h))*E,s[1]=(m+w)*E,s[2]=(v-S)*E,s[3]=0,s[4]=(m-w)*M,s[5]=(1-(u+h))*M,s[6]=(x+_)*M,s[7]=0,s[8]=(v+S)*d,s[9]=(x-_)*d,s[10]=(1-(u+T))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),c=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);let l=1/a,f=1/o,g=1/c;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=g,An.elements[9]*=g,An.elements[10]*=g,t.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=xn,c=!1){let l=this.elements,f=2*r/(t-e),g=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),v,T;if(c)v=r/(a-r),T=a*r/(a-r);else if(o===xn)v=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===er)v=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=g,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xn,c=!1){let l=this.elements,f=2/(t-e),g=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),v,T;if(c)v=1/(a-r),T=a/(a-r);else if(o===xn)v=-2/(a-r),T=-(a+r)/(a-r);else if(o===er)v=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=g,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xa.prototype.isMatrix4=!0;var vt=Xa,rs=new te,An=new vt,$d=new te(0,0,0),e0=new te(1,1,1),hi=new te,Gr=new te,sn=new te,zh=new vt,kh=new yn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],g=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t0=0,Hh=new te,as=new yn,Jn=new vt,Vr=new te,qs=new te,n0=new te,i0=new yn,Gh=new te(1,0,0),Vh=new te(0,1,0),Wh=new te(0,0,1),Xh={type:"added"},s0={type:"removed"},os={type:"childadded",child:null},Ll={type:"childremoved",child:null},Dl=!0,Fl=!0,on=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new te,t=new pi,n=new yn,s=new te(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new et}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Dl,this.matrixWorldAutoUpdate=Fl,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(qs,Vr,this.up):Jn.lookAt(Vr,qs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Jn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xh),os.child=e,this.dispatchEvent(os),os.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s0),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xh),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,n0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,i0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let g=c[l];r(e.shapes,g)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),g=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fl=e}};on.DEFAULT_UP=new te(0,1,0);var jt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},r0={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),h=this._getHandJoint(l,T);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let f=l.joints["index-finger-tip"],g=l.joints["thumb-tip"],u=f.position.distanceTo(g.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=qd(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bl(a,r,e+1/3),this.g=Bl(a,r,e),this.b=Bl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ct.workingToColorSpace(Wt.copy(this),e),Math.round(ht(Wt.r*255,0,255))*65536+Math.round(ht(Wt.g*255,0,255))*256+Math.round(ht(Wt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let g=a-o;switch(l=f<=.5?g/(a+o):g/(2-a-o),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Ut){ct.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Pi),wn.s===0&&(wn.h=Pi.h),Pi.s===0&&(Pi.h=wn.h);let n=El(wn.h,Pi.h,t),s=El(wn.s,Pi.s,t),r=El(wn.l,Pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new st;st.NAMES=Uu;var sr=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sn=new te,jn=new te,Nl=new te,Kn=new te,ls=new te,cs=new te,Yh=new te,Ul=new te,Ol=new te,zl=new te,kl=new Je,Hl=new Je,Gl=new Je,rr=class i{constructor(e=new te,t=new te,n=new te){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),jn.subVectors(n,t),Nl.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(jn),c=Sn.dot(Nl),l=jn.dot(jn),f=jn.dot(Nl),g=a*l-o*o;if(g===0)return r.set(0,0,0),null;let u=1/g,m=(l*c-o*f)*u,v=(a*f-o*c)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(o,Kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return kl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),kl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(Hl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),jn.subVectors(e,t),Sn.cross(jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Sn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),Ul.subVectors(e,n);let c=ls.dot(Ul),l=cs.dot(Ul);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,s);let f=ls.dot(Ol),g=cs.dot(Ol);if(f>=0&&g<=f)return t.copy(s);let u=c*g-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(n).addScaledVector(ls,a);zl.subVectors(e,r);let m=ls.dot(zl),v=cs.dot(zl);if(v>=0&&m<=v)return t.copy(r);let T=m*l-c*v;if(T<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(cs,o);let x=f*v-m*g;if(x<=0&&g-f>=0&&m-v>=0)return Yh.subVectors(r,s),o=(g-f)/(g-f+(m-v)),t.copy(s).addScaledVector(Yh,o);let h=1/(x+T+u);return a=T*h,o=u*h,t.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(e.matrixWorld),this.expandByPoint(Tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Tn),Tn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qs),Xr.subVectors(this.max,Qs),hs.subVectors(e.a,Qs),us.subVectors(e.b,Qs),fs.subVectors(e.c,Qs),!Vl(a0,hs,us,fs,Xr)))return!1;ui.subVectors(us,hs),fi.subVectors(fs,us),Ii.subVectors(hs,fs);let t=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ii.z,Ii.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ii.z,0,-Ii.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ii.y,Ii.x,0];return Vl(t,hs,us,fs,Xr)?(Yr.crossVectors(ui,fi),t=[Yr.x,Yr.y,Yr.z],Vl(t,hs,us,fs,Xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new te,new te,new te,new te,new te,new te,new te,new te],Tn=new te,Wr=new mi,hs=new te,us=new te,fs=new te,ui=new te,fi=new te,Ii=new te,Qs=new te,Xr=new te,Yr=new te,Li=new te,a0=[1,0,0,0,1,0,0,0,1];function Vl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);let o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=e.dot(Li),l=t.dot(Li),f=n.dot(Li);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Pt=new te,qr=new it,o0=0,Et=class extends zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?Ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.array)}};var ar=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Kt=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=new mi,Js=new te,Wl=new te,ws=class{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Wl)),this.expandByPoint(Js.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},c0=0,vn=new vt,Xl=new on,ds=new te,rn=new mi,js=new mi,Fn=new te,Qr=new te,Jr=new te,zt=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)?or:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qr.addVectors(this.boundingBox.min,rn.min),Jr.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Qr),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Qr.addVectors(rn.min,js.min),Jr.addVectors(rn.max,js.max),rn.expandByPoint(Qr),rn.expandByPoint(Jr)):(rn.expandByPoint(js.min),rn.expandByPoint(js.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Fn.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(e,l),Fn.add(ds)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new te,c[F]=new te;let f=new te,g=new te,u=new te,m=new it,v=new it,T=new it,x=new te,h=new te;function _(F,p,y){l[F]=l[p]=l[y]=1,f.fromBufferAttribute(n,F),g.fromBufferAttribute(n,p),u.fromBufferAttribute(n,y),m.fromBufferAttribute(r,F),v.fromBufferAttribute(r,p),T.fromBufferAttribute(r,y),g.sub(f),u.sub(f),v.sub(m),T.sub(m);let b=1/(v.x*T.y-T.x*v.y);isFinite(b)&&(x.copy(g).multiplyScalar(T.y).addScaledVector(u,-v.y).multiplyScalar(b),h.copy(u).multiplyScalar(v.x).addScaledVector(g,-T.x).multiplyScalar(b),o[F].add(x),o[p].add(x),o[y].add(x),c[F].add(h),c[p].add(h),c[y].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,p=S.length;F<p;++F){let y=S[F],b=y.start,P=y.count;for(let N=b,R=Math.min(e.count,b+P);N<R;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new te,E=new te,M=new te,d=new te;function A(F){M.fromBufferAttribute(s,F),d.copy(M);let p=o[F];w.copy(p),w.sub(M.multiplyScalar(M.dot(p))).normalize(),w.lengthSq()===0&&(Math.abs(d.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(d,w).normalize()),E.crossVectors(d,p);let b=E.dot(c[F])<0?-1:1;a.setXYZW(F,w.x,w.y,w.z,b)}for(let F=0,p=n.count;F<p;++F)l[F]&&A(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new te,r=new te,a=new te,o=new te,c=new te,l=new te,f=new te,g=new te;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),T=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,x),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,x),o.add(f),c.add(f),l.add(f),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,g=o.normalized,u=new l.constructor(c.length*f),m=0,v=0;for(let T=0,x=c.length;T<x;T++){o.isInterleavedBufferAttribute?m=c[T]*o.data.stride+o.offset:m=c[T]*f;for(let h=0;h<f;h++)u[v++]=l[m++]}return new Et(u,f,g)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,g=l.length;f<g;f++){let u=l[f],m=e(u,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let g=0,u=l.length;g<u;g++){let m=l[g];f.push(m.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],g=r[l];for(let u=0,m=g.length;u<m;u++)f.push(g[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let g=a[l];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yl=new te,h0=new te,u0=new et,En=class{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yl.subVectors(n,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u0.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},f0=0,Bi=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Cs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $n=new te,ql=new te,jr=new te,Kr=new te,Ea=class{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ql.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=Kr.dot(this.direction),c=-Kr.dot(jr),l=Kr.lengthSq(),f=Math.abs(1-a*a),g,u,m,v;if(f>0)if(g=a*c-o,u=a*o-c,v=r*f,g>=0)if(u>=-v)if(u<=v){let T=1/f;g*=T,u*=T,m=g*(g+a*u+2*o)+u*(a*g+u+2*c)+l}else u=r,g=Math.max(0,-(a*u+o)),m=-g*g+u*(u+2*c)+l;else u=-r,g=Math.max(0,-(a*u+o)),m=-g*g+u*(u+2*c)+l;else u<=-v?(g=Math.max(0,-(-a*r+o)),u=g>0?-r:Math.min(Math.max(-r,-c),r),m=-g*g+u*(u+2*c)+l):u<=v?(g=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(g=Math.max(0,-(a*r+o)),u=g>0?r:Math.min(Math.max(-r,-c),r),m=-g*g+u*(u+2*c)+l);else u=a>0?-r:r,g=Math.max(0,-(a*u+o)),m=-g*g+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(ql).addScaledVector(jr,u),m}intersectSphere(e,t){if(e.radius<0)return null;$n.subVectors(e.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-u.z)*g,c=(e.max.z-u.z)*g):(o=(e.max.z-u.z)*g,c=(e.min.z-u.z)*g),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,g=e.x-a.x,u=e.y-a.y,m=e.z-a.z,v=t.x-a.x,T=t.y-a.y,x=t.z-a.z,h=n.x-a.x,_=n.y-a.y,S=n.z-a.z,w=Math.abs(c),E=Math.abs(l),M=Math.abs(f),d,A,F,p,y,b,P,N,R,I,B,H;if(w>=E&&w>=M?(F=c,b=g,R=v,H=h,c>=0?(d=l,A=f,p=u,y=m,P=T,N=x,I=_,B=S):(d=f,A=l,p=m,y=u,P=x,N=T,I=S,B=_)):E>=M?(F=l,b=u,R=T,H=_,l>=0?(d=f,A=c,p=m,y=g,P=x,N=v,I=S,B=h):(d=c,A=f,p=g,y=m,P=v,N=x,I=h,B=S)):(F=f,b=m,R=x,H=S,f>=0?(d=c,A=l,p=g,y=u,P=v,N=T,I=h,B=_):(d=l,A=c,p=u,y=g,P=T,N=v,I=_,B=h)),F===0)return null;let V=d/F,X=A/F,K=1/F,O=p-V*b,D=y-X*b,z=P-V*R,G=N-X*R,j=I-V*H,J=B-X*H,k=j*G-J*z,Z=O*J-D*j,ie=z*D-G*O;if(s){if(k<0||Z<0||ie<0)return null}else if((k<0||Z<0||ie<0)&&(k>0||Z>0||ie>0))return null;let re=k+Z+ie;if(re===0)return null;let Y=K*(k*b+Z*R+ie*H);return(re>0?Y<0:Y>0)?null:this.at(Y/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ra=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qh=new vt,Di=new Ea,Zr=new ws,Qh=new te,$r=new te,ea=new te,ta=new te,Jh=new te,jh=new te,Kh=new te,na=new it,ia=new it,sa=new it,Ql=new Je,ra=new Je,Zh=new te,aa=new te,Mt=class extends on{constructor(e=new zt,t=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ra.setScalar(0);for(let l=0,f=a.length;l<f;l++){let g=c[l];g!==0&&(Ql.fromBufferAttribute(a[l],t),o?ra.addScaledVector(Ql,g):ra.addScaledVector(Ql.sub(n),g))}n.add(ra)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(Zr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Zr,Qh)===null||Di.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&(qh.copy(r).invert(),Di.copy(e.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,g=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,T=u.length;v<T;v++){let x=u[v],h=a[x.materialIndex],_=Math.max(x.start,m.start),S=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let w=_,E=S;w<E;w+=3){let M=o.getX(w),d=o.getX(w+1),A=o.getX(w+2);s=oa(this,h,e,n,l,f,g,M,d,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),T=Math.min(o.count,m.start+m.count);for(let x=v,h=T;x<h;x+=3){let _=o.getX(x),S=o.getX(x+1),w=o.getX(x+2);s=oa(this,a,e,n,l,f,g,_,S,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,T=u.length;v<T;v++){let x=u[v],h=a[x.materialIndex],_=Math.max(x.start,m.start),S=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let w=_,E=S;w<E;w+=3){let M=w,d=w+1,A=w+2;s=oa(this,h,e,n,l,f,g,M,d,A),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),T=Math.min(c.count,m.start+m.count);for(let x=v,h=T;x<h;x+=3){let _=x,S=x+1,w=x+2;s=oa(this,a,e,n,l,f,g,_,S,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function d0(i,e,t,n,s,r,a,o){let c;if(e.side===St?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===yi,o),c===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(aa);return l<t.near||l>t.far?null:{distance:l,point:aa.clone(),object:i}}function oa(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,$r),i.getVertexAttribute("position",c,ea),i.getVertexAttribute("position",l,ta);let f=d0(i,e,t,n,$r,ea,ta,Zh);if(f){let g=new te;rr.getBarycoord(Zh,$r,ea,ta,g),s&&(i.getVertexAttribute("uv",o,na),i.getVertexAttribute("uv",c,ia),i.getVertexAttribute("uv",l,sa),f.uv=new it().addScaledVector(na,g.x).addScaledVector(ia,g.y).addScaledVector(sa,g.z)),r&&(i.getVertexAttribute("uv1",o,na),i.getVertexAttribute("uv1",c,ia),i.getVertexAttribute("uv1",l,sa),f.uv1=new it().addScaledVector(na,g.x).addScaledVector(ia,g.y).addScaledVector(sa,g.z)),a&&(i.getVertexAttribute("normal",o,Jh),i.getVertexAttribute("normal",c,jh),i.getVertexAttribute("normal",l,Kh),f.normal=new te().addScaledVector(Jh,g.x).addScaledVector(jh,g.y).addScaledVector(Kh,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new te,materialIndex:0};rr.getNormal($r,ea,ta,u.normal),f.face=u,f.barycoord=g}return f}var Ss=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,c,l=wt,f=wt,g,u){super(null,a,o,c,l,f,s,r,g,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends Et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Fi=new ws,p0=new it(.5,.5),la=new te,Ni=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],g=r[5],u=r[6],m=r[7],v=r[8],T=r[9],x=r[10],h=r[11],_=r[12],S=r[13],w=r[14],E=r[15];if(s[0].setComponents(l-a,m-f,h-v,E-_).normalize(),s[1].setComponents(l+a,m+f,h+v,E+_).normalize(),s[2].setComponents(l+o,m+g,h+T,E+S).normalize(),s[3].setComponents(l-o,m-g,h-T,E-S).normalize(),n)s[4].setComponents(c,u,x,w).normalize(),s[5].setComponents(l-c,m-u,h-x,E-w).normalize();else if(s[4].setComponents(l-c,m-u,h-x,E-w).normalize(),t===xn)s[5].setComponents(l+c,m+u,h+x,E+w).normalize();else if(t===er)s[5].setComponents(c,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=p0.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$h=new vt,Ca=class i{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var cr=class extends Ot{constructor(e=[],t=ni,n,s,r,a,o,c,l,f){super(e,t,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hr=class extends Ot{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends Ot{constructor(e,t,n=Rn,s,r,a,o=wt,c=wt,l,f=On,g=1){if(f!==On&&f!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:g};super(u,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ur=class extends ti{constructor(e,t=Rn,n=ni,s,r,a=wt,o=wt,c,l=On){let f={width:e,height:e,depth:1},g=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,c,l),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fr=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],g=[],u=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(g,2));function v(T,x,h,_,S,w,E,M,d,A,F){let p=w/d,y=E/A,b=w/2,P=E/2,N=M/2,R=d+1,I=A+1,B=0,H=0,V=new te;for(let X=0;X<I;X++){let K=X*y-P;for(let O=0;O<R;O++){let D=O*p-b;V[T]=D*_,V[x]=K*S,V[h]=N,l.push(V.x,V.y,V.z),V[T]=0,V[x]=0,V[h]=M>0?1:-1,f.push(V.x,V.y,V.z),g.push(O/d),g.push(1-X/A),B+=1}}for(let X=0;X<A;X++)for(let K=0;K<d;K++){let O=u+K+R*X,D=u+K+R*(X+1),z=u+(K+1)+R*(X+1),G=u+(K+1)+R*X;c.push(O,D,G),c.push(D,z,G),H+=6}o.addGroup(m,H,F),m+=H,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ui=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,g=e/o,u=t/c,m=[],v=[],T=[],x=[];for(let h=0;h<f;h++){let _=h*u-a;for(let S=0;S<l;S++){let w=S*g-r;v.push(w,-_,0),T.push(0,0,1),x.push(S/o),x.push(1-h/c)}}for(let h=0;h<c;h++)for(let _=0;_<o;_++){let S=_+l*h,w=_+l*(h+1),E=_+1+l*(h+1),M=_+1+l*h;m.push(S,w,M),m.push(w,E,M)}this.setIndex(m),this.setAttribute("position",new Kt(v,3)),this.setAttribute("normal",new Kt(T,3)),this.setAttribute("uv",new Kt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(eu(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Hi(i[t]);for(let s in n)e[s]=n[s]}return e}function eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function m0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ou={clone:Hi,merge:Xt},g0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=m0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new te().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ia=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,o=2*t-n;break;case Zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,c=2*n-t;break;case Zl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),T=v*v,x=T*v,h=-u*x+2*u*T-u*v,_=(1+u)*x+(-1.5-2*u)*T+(-.5+u)*v+1,S=(-1-m)*x+(1.5+m)*T+.5*v,w=m*x-m*T;for(let E=0;E!==o;++E)r[E]=h*a[f+E]+_*a[l+E]+S*a[c+E]+w*a[g+E];return r}},Fa=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(s-t),g=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*g+a[c+u]*f;return r}},Ba=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends gi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,g=this.outTangents;if(!f||!g){let v=(n-t)/(s-t),T=1-v;for(let x=0;x!==o;++x)r[x]=a[l+x]*T+a[c+x]*v;return r}let u=o*2,m=e-1;for(let v=0;v!==o;++v){let T=a[l+v],x=a[c+v],h=m*u+v*2,_=g[h],S=g[h+1],w=e*u+v*2,E=f[w],M=f[w+1],d=y0(n,t,_,E,s);r[v]=zu(d,T,S,M,x)}return r}};function zu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function x0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function y0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=zu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=x0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ca(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break;case Jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ca(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ca(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Yd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let g=o*n,u=g-n,m=g+n;for(let v=0;v!==n;++v){let T=t[g+v];if(T!==t[u+v]||T!==t[m+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let g=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[g+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=ba;var vi=class extends ln{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ks;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var Oa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="number";var za=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)yn.slerpFlat(r,0,a,l-o,a,l,c);return r}},dr=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends ln{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Ks;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="vector";var Ha=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,g){return l.push(f,g),this},this.removeHandler=function(f){let g=l.indexOf(f);return g!==-1&&l.splice(g,2),this},this.getHandler=function(f){for(let g=0,u=l.length;g<u;g+=2){let m=l[g],v=l[g+1];if(m.global&&(m.lastIndex=0),m.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new Ha,Ga=class{constructor(e){this.manager=e!==void 0?e:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=new te,ua=new yn,Bn=new te,pr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,ua,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ha,ua,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},di=new te,iu=new it,su=new it,qt=class extends pr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,iu,su),t.subVectors(su,iu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Va=class extends pr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var mr=class extends zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ms=-90,gs=1,Es=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new qt(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new qt(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new qt(ms,gs,e,t);o.layers=this.layers,this.add(o);let c=new qt(ms,gs,e,t);c.layers=this.layers,this.add(c);let l=new qt(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,g=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(g,u,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Wa=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",_0=new RegExp("["+Dc+"]","g"),Fc="[^"+Dc+"]",M0="[^"+Dc.replace("\\.","")+"]",b0=/((?:WC+[\/:])*)/.source.replace("WC",Fc),A0=/(WCOD+)?/.source.replace("WCOD",M0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),T0=new RegExp("^"+b0+A0+w0+S0+"$"),E0=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],$l=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(e){let t=T0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(t.objectIndex)||fa.includes(s)||fa.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=$l;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var kc=class kc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};kc.prototype.isMatrix2=!0;var ec=kc;function Bc(i,e,t,n){let s=R0(n);switch(t){case Mc:return i*e;case Ac:return i*e/s.components*s.byteLength;case to:return i*e/s.components*s.byteLength;case Mi:return i*e*2/s.components*s.byteLength;case no:return i*e*2/s.components*s.byteLength;case bc:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case io:return i*e*4/s.components*s.byteLength;case yr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:case oo:return Math.max(i,16)*Math.max(e,8)/4;case so:case ao:return Math.max(i,8)*Math.max(e,8)/2;case lo:case co:case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case Ar:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Co:case Po:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wr:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R0(i){switch(i){case cn:case vc:return{byteLength:1,components:1};case Ps:case xc:case Cn:return{byteLength:2,components:1};case $a:case eo:return{byteLength:2,components:4};case Rn:case Za:case _n:return{byteLength:4,components:1};case yc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I0(i){let e=new WeakMap;function t(c,l){let f=c.array,g=c.usage,u=f.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,f,g),c.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=i.HALF_FLOAT;else if(f instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,f){let g=l.array,u=l.updateRanges;if(i.bindBuffer(f,c),u.length===0)i.bufferSubData(f,0,g);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let T=u[m],x=u[v];x.start<=T.start+T.count+1?T.count=Math.max(T.count,x.start+x.count-T.start):(++m,u[m]=x)}u.length=m+1;for(let v=0,T=u.length;v<T;v++){let x=u[v];i.bufferSubData(f,x.start*g.BYTES_PER_ELEMENT,g,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=e.get(c);(!g||g.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,F0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ap=`#ifdef USE_ANISOTROPY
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Pp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform float backgroundBlurriness;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,qm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:F0,alphamap_pars_fragment:B0,alphatest_fragment:N0,alphatest_pars_fragment:U0,aomap_fragment:O0,aomap_pars_fragment:z0,batching_pars_vertex:k0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:V0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:q0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:j0,color_fragment:K0,color_pars_fragment:Z0,color_pars_vertex:$0,color_vertex:ep,common:tp,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Ap,envmap_vertex:dp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:yp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Sp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Up,map_fragment:Op,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:Yp,morphtarget_pars_vertex:qp,morphtarget_vertex:Qp,normal_fragment_begin:Jp,normal_fragment_maps:jp,normal_pars_fragment:Kp,normal_pars_vertex:Zp,normal_vertex:$p,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:vm,skinning_pars_vertex:xm,skinning_vertex:ym,skinnormal_vertex:_m,specularmap_fragment:Mm,specularmap_pars_fragment:bm,tonemapping_fragment:Am,tonemapping_pars_fragment:wm,transmission_fragment:Sm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Pm,background_vert:Im,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Fm,cube_vert:Bm,cube_frag:Nm,depth_vert:Um,depth_frag:Om,distance_vert:zm,distance_frag:km,equirect_vert:Hm,equirect_frag:Gm,linedashed_vert:Vm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:Ym,meshlambert_vert:qm,meshlambert_frag:Qm,meshmatcap_vert:Jm,meshmatcap_frag:jm,meshnormal_vert:Km,meshnormal_frag:Zm,meshphong_vert:$m,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Rr=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ts(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:St,blending:Oi});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=Qt),new Es(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Oo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Es(1,10,null),this._boxMesh=new Mt(new Ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ni||e.mapping===_i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zo(i,e,t){return new Rr(i,{minFilter:ii,generateMipmaps:e,type:Cn,colorSpace:Zs,depthBuffer:t})}function Ls(i,e,t){return new bt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:St,blending:Oi,depthTest:!1,depthWrite:!1})}function Hu(i){return Ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(i){return Ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ug=256,Vu=256,fg=512,Vc=class{constructor(e){this._cubeMapGenerator=new Oo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bo(6/r),16),ug),o=Math.min(2*a,Vu),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zo(a,!1,!1),n.texture.minFilter=Qt);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dg());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(g.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ni||e.mapping===_i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Bo(s),Vu),fg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dg(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Vn={basic:{uniforms:Xt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Xt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Xt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Xt([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Xt([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new st(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Xt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Xt([Oe.points,Oe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Xt([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Xt([Oe.common,Oe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Xt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Xt([Oe.sprite,Oe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Xt([Oe.common,Oe.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Xt([Oe.lights,Oe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Vn.physical={uniforms:Xt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var No={r:0,b:0,g:0},pg=new vt,hf=new et;hf.set(-1,0,0,0,1,0,0,0,1);function mg(i,e,t,n,s,r){let a=new st(0),o=s===!0?0:1,c,l,f=null,g=0,u=null,m=new WeakMap,v=null;function T(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let d=M.mapping;(d===ni||d===_i||d===vr||d===xr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(E):M=e.get(M)}return M}function x(E){let M=E.background,d=m.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(E,d));let A=E.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==A){let F=M.image;if(!(F&&(M.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;v===null&&(v=new Vc(i)),d.renderTarget=v.fromTexture(M,A,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=A}return d.renderTarget.texture}function h(E){let M=!1,d=T(E);d===null?S(a,o):d&&d.isColor&&(S(d,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let d=T(M);d&&d.isCubeTexture?(l===void 0&&(l=new Mt(new Ts(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Hi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,F,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hf),l.material.toneMapped=ct.getTransfer(d.colorSpace)!==gt,(f!==d||g!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,g=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new Mt(new Ui(2,2),new bt({name:"BackgroundMaterial",uniforms:Hi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ct.getTransfer(d.colorSpace)!==gt,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||g!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=d,g=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function S(E,M){E.getRGB(No,Lc(i)),t.buffers.color.setClear(No.r,No.g,No.b,M,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:h,addToRenderList:_,dispose:w}}function gg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(y,b,P,N,R){let I=!1,B=g(y,N,P,b);r!==B&&(r=B,l(r.object)),I=m(y,N,P,R),I&&v(y,N,P,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,w(y,b,P,N),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function g(y,b,P,N){let R=N.wireframe===!0,I=n[b.id];I===void 0&&(I={},n[b.id]=I);let B=y.isInstancedMesh===!0?y.id:0,H=I[B];H===void 0&&(H={},I[B]=H);let V=H[P.id];V===void 0&&(V={},H[P.id]=V);let X=V[R];return X===void 0&&(X=u(c()),V[R]=X),X}function u(y){let b=[],P=[],N=[];for(let R=0;R<t;R++)b[R]=0,P[R]=0,N[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:N,object:y,attributes:{},index:null}}function m(y,b,P,N){let R=r.attributes,I=b.attributes,B=0,H=P.getAttributes();for(let V in H)if(H[V].location>=0){let K=R[V],O=I[V];if(O===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),K===void 0||K.attribute!==O||O&&K.data!==O.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function v(y,b,P,N){let R={},I=b.attributes,B=0,H=P.getAttributes();for(let V in H)if(H[V].location>=0){let K=I[V];K===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let O={};O.attribute=K,K&&K.data&&(O.data=K.data),R[V]=O,B++}r.attributes=R,r.attributesNum=B,r.index=N}function T(){let y=r.newAttributes;for(let b=0,P=y.length;b<P;b++)y[b]=0}function x(y){h(y,0)}function h(y,b){let P=r.newAttributes,N=r.enabledAttributes,R=r.attributeDivisors;P[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),R[y]!==b&&(i.vertexAttribDivisor(y,b),R[y]=b)}function _(){let y=r.newAttributes,b=r.enabledAttributes;for(let P=0,N=b.length;P<N;P++)b[P]!==y[P]&&(i.disableVertexAttribArray(P),b[P]=0)}function S(y,b,P,N,R,I,B){B===!0?i.vertexAttribIPointer(y,b,P,R,I):i.vertexAttribPointer(y,b,P,N,R,I)}function w(y,b,P,N){T();let R=N.attributes,I=P.getAttributes(),B=b.defaultAttributeValues;for(let H in I){let V=I[H];if(V.location>=0){let X=R[H];if(X===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){let K=X.normalized,O=X.itemSize,D=e.get(X);if(D===void 0)continue;let z=D.buffer,G=D.type,j=D.bytesPerElement,J=G===i.INT||G===i.UNSIGNED_INT||X.gpuType===Za;if(X.isInterleavedBufferAttribute){let k=X.data,Z=k.isInterleavedBuffer===!0?k.stride:k.itemSize,ie=X.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)h(V.location+re,k.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let re=0;re<V.locationSize;re++)x(V.location+re);i.bindBuffer(i.ARRAY_BUFFER,z);for(let re=0;re<V.locationSize;re++)S(V.location+re,O/V.locationSize,G,K,Z*j,(ie+O/V.locationSize*re)*j,J)}else{if(X.isInstancedBufferAttribute){for(let k=0;k<V.locationSize;k++)h(V.location+k,X.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let k=0;k<V.locationSize;k++)x(V.location+k);i.bindBuffer(i.ARRAY_BUFFER,z);for(let k=0;k<V.locationSize;k++)S(V.location+k,O/V.locationSize,G,K,O*j,O/V.locationSize*k*j,J)}}else if(B!==void 0){let K=B[H];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(V.location,K);break;case 3:i.vertexAttrib3fv(V.location,K);break;case 4:i.vertexAttrib4fv(V.location,K);break;default:i.vertexAttrib1fv(V.location,K)}}}}_()}function E(){F();for(let y in n){let b=n[y];for(let P in b){let N=b[P];for(let R in N){let I=N[R];for(let B in I)f(I[B].object),delete I[B];delete N[R]}}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let b=n[y.id];for(let P in b){let N=b[P];for(let R in N){let I=N[R];for(let B in I)f(I[B].object),delete I[B];delete N[R]}}delete n[y.id]}function d(y){for(let b in n){let P=n[b];for(let N in P){let R=P[N];if(R[y.id]===void 0)continue;let I=R[y.id];for(let B in I)f(I[B].object),delete I[B];delete R[y.id]}}}function A(y){for(let b in n){let P=n[b],N=y.isInstancedMesh===!0?y.id:0,R=P[N];if(R!==void 0){for(let I in R){let B=R[I];for(let H in B)f(B[H].object),delete B[H];delete R[I]}delete P[N],Object.keys(P).length===0&&delete n[b]}}}function F(){p(),a=!0,r!==s&&(r=s,l(r.object))}function p(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:p,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:x,disableUnusedAttributes:_}}function vg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let u=0;for(let m=0;m<f;m++)u+=l[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function xg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Pn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let A=d===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==cn&&d!==_n&&!A&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&($e("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:w,maxSamples:E,samples:M}}function yg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let m=g.length!==0||u||n!==0||s;return s=u,n=g.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){t=f(g,u,0)},this.setState=function(g,u,m){let v=g.clippingPlanes,T=g.clipIntersection,x=g.clipShadows,h=i.get(g);if(!s||v===null||v.length===0||r&&!x)r?f(null):l();else{let _=r?0:n,S=_*4,w=h.clippingState||null;c.value=w,w=f(v,u,S,m);for(let E=0;E!==S;++E)w[E]=t[E];h.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(g,u,m,v){let T=g!==null?g.length:0,x=null;if(T!==0){if(x=c.value,v!==!0||x===null){let h=m+T*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<h)&&(x=new Float32Array(h));for(let S=0,w=m;S!==T;++S,w+=4)a.copy(g[S]).applyMatrix4(_,o),a.normal.toArray(x,w),x[w+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}var Wu=256,_g=3,Mg=20,uf=256,ff=16,bg=3,Ag=new te,wg=new st,ko=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ag}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,T=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(e.background=c.getClearColor(wg));let x=new Es(n,s,f);return x.position.copy(o),x.update(c,e),c.autoClear=g,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=v,e.background=T,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wu,Bo(e))}_fromTexture(e,t){e.mapping===ni||e.mapping===_i?this._setSize(e.image.length===0?Wu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zo(e,!1,!1),n=Math.log2(e)-_g;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sg(),this._integrationMaterial=Tg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ff);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-bg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(uf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sg(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`)}function Tg(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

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
	`)}function Eg(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mg}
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
	`)}function Rg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===vr||m===xr)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let T=new Rr(v.height);return T.fromEquirectangularTexture(i,u),e.set(u,T),u.addEventListener("dispose",l),o(T.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===vr||m===xr,T=m===ni||m===_i;if(v||T){let x=t.get(u),h=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new ko(i)),x=v?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let _=u.image;return v&&_&&_.height>0||T&&_&&c(_)?(n===null&&(n=new ko(i)),x=v?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,m){return m===vr?u.mapping=ni:m===xr&&(u.mapping=_i),u}function c(u){let m=0,v=6;for(let T=0;T<v;T++)u[T]!==void 0&&m++;return m===v}function l(u){let m=u.target;m.removeEventListener("dispose",l);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(u){let m=u.target;m.removeEventListener("dispose",f);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Cg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Un("WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let T=r.get(v);T&&(e.remove(T),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function f(v){let T=v.attributes;for(let x in T)e.update(T[x],i.ARRAY_BUFFER)}function g(v){let T=v.index,x=v.attributes.position,h=0;if(x===void 0)return;let _=T!==null?T.count:x.count-1,S=x.count>=65535?or:ar,w=new S(Math.ceil(_/3)*6,1),E=w.array;if(T!==null){let d=T.array;h=T.version;for(let A=0,F=0;A<_;A+=3){let p=d[A+0],y=d[A+1],b=d[A+2];E[F++]=p,E[F++]=y,E[F++]=y,E[F++]=b,E[F++]=b,E[F++]=p}}else{h=x.version;for(let d=0,A=0;d<_;d+=3){let F=d+0,p=d+1,y=d+2;E[A++]=F,E[A++]=p,E[A++]=p,E[A++]=y,E[A++]=y,E[A++]=F}}w.version=h;let M=r.get(v);M&&e.remove(M),r.set(v,w)}function u(v){let T=r.get(v);if(T){let x=v.index;x!==null&&T.version<x.version&&g(v)}else g(v);return r.get(v)}function m(){for(let v in s){let T=s[v].deref();T!==void 0&&c(T)}}return{get:l,update:f,getWireframeAttribute:u,dispose:m}}function Ig(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function c(g,u){i.drawElements(n,u,r,g*a),t.update(u,n,1)}function l(g,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,g*a,m),t.update(u,n,m))}function f(g,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,m);let T=0;for(let x=0;x<m;x++)T+=u[x];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,e,t){let n=new WeakMap,s=new Je;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==g){let F=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;m===!0&&(S=1),v===!0&&(S=2),T===!0&&(S=3);let w=o.attributes.position.count*S,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*E*4*g),d=new nr(M,w,E,g);d.type=_n,d.needsUpdate=!0;let A=S*4;for(let p=0;p<g;p++){let y=x[p],b=h[p],P=_[p],N=w*E*4*p;for(let R=0;R<y.count;R++){let I=R*A;m===!0&&(s.fromBufferAttribute(y,R),M[N+I+0]=s.x,M[N+I+1]=s.y,M[N+I+2]=s.z,M[N+I+3]=0),v===!0&&(s.fromBufferAttribute(b,R),M[N+I+4]=s.x,M[N+I+5]=s.y,M[N+I+6]=s.z,M[N+I+7]=0),T===!0&&(s.fromBufferAttribute(P,R),M[N+I+8]=s.x,M[N+I+9]=s.y,M[N+I+10]=s.z,M[N+I+11]=P.itemSize===4?s.w:1)}}u={count:g,texture:d,size:new it(w,E)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let T=0;T<l.length;T++)m+=l[T];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Fg(i,e,t,n,s){let r=new WeakMap;function a(l){let f=s.render.frame,g=l.geometry,u=e.get(l,g);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Bg={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function Ng(i,e,t,n,s,r){let a=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new zt;f.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let g=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Mt(f,g),m=new Va(-1,1,1,-1,0,1),v=null,T=null,x=!1,h,_=null,S=[],w=!1,E=performance.now();this.setSize=function(M,d){a.setSize(M,d),o!==null&&o.setSize(M,d),c!==null&&c.setSize(M,d);for(let A=0;A<S.length;A++){let F=S[A];F.setSize&&F.setSize(M,d)}},this.setEffects=function(M){S=M,w=S.length>0&&S[0].isRenderPass===!0;let d=a.width,A=a.height;S.length>0&&o===null&&(o=new an(d,A,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new an(d,A,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&S.some(p=>p.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&l===null&&(l=new ti(d,A),r===!0&&(l.format=Hn,l.type=ki)),a.dispose(),a.depthTexture=F?l:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let p=0;p<S.length;p++){let y=S[p];y.setSize&&y.setSize(d,A),F&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(l)}},this.begin=function(M,d){if(x||M.toneMapping===kn&&S.length===0)return!1;if(_=d,d!==null){let A=d.width,F=d.height;(a.width!==A||a.height!==F)&&this.setSize(A,F)}return w===!1&&M.setRenderTarget(a),h=M.toneMapping,M.toneMapping=kn,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=h,x=!0;let d=performance.now(),A=(d-E)/1e3;E=d;let F=a,p=o;for(let y=0;y<S.length;y++){let b=S[y];b.enabled!==!1&&(b.render(M,p,F,A),b.needsSwap!==!1&&(F=p,p=p===o?c:o))}if(v!==M.outputColorSpace||T!==M.toneMapping){v=M.outputColorSpace,T=M.toneMapping,g.defines={},ct.getTransfer(v)===gt&&(g.defines.SRGB_TRANSFER="");let y=Bg[T];y&&(g.defines[y]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=F.texture,M.setRenderTarget(_),M.render(u,m),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),g.dispose()}}var df=new Ot,pf=new ti(1,1),mf=new ur(1),gf=new nr,vf=new Ta,xf=new cr,Xu=[],Yu=[],qu=new Float32Array(16),Qu=new Float32Array(9),Ju=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Go(i,e){let t=Yu[e];t===void 0&&(t=new Int32Array(e),Yu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Dt(t,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),Ft(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Dt(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),Ft(t,n)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Dt(t,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),Ft(t,n)}}function Wg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Vo(i){return i.version===0&&(i.compareFunction=Ec,i.needsUpdate=!0),i}function Zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vo(pf):r=df,t.setTexture2D(e||r,s)}function $g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vf,s)}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vo(mf):r=xf,t.setTextureCube(e||r,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gf,s)}function n1(i){switch(i){case 5126:return Ug;case 35664:return Og;case 35665:return zg;case 35666:return kg;case 35674:return Hg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return Yg;case 35669:case 35673:return qg;case 5125:return Qg;case 36294:return Jg;case 36295:return jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}function i1(i,e){i.uniform1fv(this.addr,e)}function s1(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function r1(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function a1(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function o1(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l1(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c1(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h1(i,e){i.uniform1iv(this.addr,e)}function u1(i,e){i.uniform2iv(this.addr,e)}function f1(i,e){i.uniform3iv(this.addr,e)}function d1(i,e){i.uniform4iv(this.addr,e)}function p1(i,e){i.uniform1uiv(this.addr,e)}function m1(i,e){i.uniform2uiv(this.addr,e)}function g1(i,e){i.uniform3uiv(this.addr,e)}function v1(i,e){i.uniform4uiv(this.addr,e)}function x1(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo(pf):a=df;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function y1(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vf,r[a])}function _1(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vo(mf):a=xf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function M1(i,e,t){let n=this.cache,s=e.length,r=Go(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gf,r[a])}function b1(i){switch(i){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return M1}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n1(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b1(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function ju(i,e){i.seq.push(e),i.map[e.id]=e}function A1(i,e,t){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ju(t,l===void 0?new Wc(o,i,e):new Xc(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Yc(o),ju(t,g)),t=g}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);A1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w1=37297,S1=0;function T1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zu=new et;function E1(i){ct._getMatrix(Zu,ct.workingColorSpace,i);let e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case $s:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+T1(i.getShaderSource(e),o)}else return r}function R1(i,e){let t=E1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C1={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[pc]:"Neutral",[fc]:"Custom"};function P1(i,e){let t=C1[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uo=new te;function I1(){ct.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function D1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Er(i){return i!==""}function ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B1=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(B1,N1)}function N1(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qc(t)}var U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(i){return i.replace(U1,O1)}function O1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z1={[gr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function k1(i){return z1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[_i]:"ENVMAP_MODE_REFRACTION"};function G1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V1={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Mu]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};function W1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":V1[i.combine]||"ENVMAP_BLENDING_NONE"}function X1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=k1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=G1(t),g=W1(t),u=L1(t),m=D1(r),v=s.createProgram(),T,x,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Er).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Er).join(`
`),x.length>0&&(x+=`
`)):(T=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),x=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?at.tonemapping_pars_fragment:"",t.toneMapping!==kn?P1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,R1("linearToOutputTexel",t.outputColorSpace),I1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),a=qc(a),a=ef(a,t),a=tf(a,t),o=qc(o),o=ef(o,t),o=tf(o,t),a=nf(a),o=nf(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",t.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=h+T+a,S=h+x+o,w=Ku(s,s.VERTEX_SHADER,_),E=Ku(s,s.FRAGMENT_SHADER,S);s.attachShader(v,w),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(p){if(i.debug.checkShaderErrors){let y=s.getProgramInfoLog(v)||"",b=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(E)||"",N=y.trim(),R=b.trim(),I=P.trim(),B=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,E);else{let V=$u(s,w,"vertex"),X=$u(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+p.name+`
Material Type: `+p.type+`

Program Info Log: `+N+`
`+V+`
`+X)}else N!==""?$e("WebGLProgram: Program Info Log:",N):(R===""||I==="")&&(H=!1);H&&(p.diagnostics={runnable:B,programLog:N,vertexShader:{log:R,prefix:T},fragmentShader:{log:I,prefix:x}})}s.deleteShader(w),s.deleteShader(E),d=new Is(s,v),A=F1(s,v)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(v,w1)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}var Y1=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=Y1++,this.code=e,this.usedTimes=0}};function q1(i){return i===Mi||i===Ar||i===wr}function Q1(i,e,t,n,s,r){let a=new ir,o=new Qc,c=new Set,l=[],f=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return c.add(d),d===0?"uv":`uv${d}`}function v(d,A,F,p,y,b){let P=p.fog,N=y.geometry,R=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?p.environment:null,I=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||R,I),H=u[d.type],V=n.precision;d.precision!==null&&(V=n.getMaxPrecision(d.precision),V!==d.precision&&$e("WebGLProgram.getParameters:",d.precision,"not supported, using",V,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=X!==void 0?X.length:0,O=0;N.morphAttributes.position!==void 0&&(O=1),N.morphAttributes.normal!==void 0&&(O=2),N.morphAttributes.color!==void 0&&(O=3);let D,z,G,j;if(H){let Ne=Vn[H];D=Ne.vertexShader,z=Ne.fragmentShader}else{D=d.vertexShader,z=d.fragmentShader;let Ne=o.getVertexShaderStage(d),We=o.getFragmentShaderStage(d);o.update(d,Ne,We),G=Ne.id,j=We.id}let J=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),Z=y.isInstancedMesh===!0,ie=y.isBatchedMesh===!0,re=!!d.map,Y=!!d.matcap,se=!!B,Q=se&&B.isPMREMTexture===!0,ne=!!d.aoMap,fe=!!d.lightMap,xe=!!d.bumpMap&&d.wireframe===!1,ce=!!d.normalMap,Se=!!d.displacementMap,Me=!!d.emissiveMap,Te=!!d.metalnessMap,He=!!d.roughnessMap,ke=d.anisotropy>0,W=d.clearcoat>0,Ie=d.diffuseRoughness>0,oe=d.dispersion>0,ye=d.retroreflectivity>0,me=d.iridescence>0,Ge=d.sheen>0,Pe=d.transmission>0,Ee=ke&&!!d.anisotropyMap,U=W&&!!d.clearcoatMap,C=W&&!!d.clearcoatNormalMap,ee=W&&!!d.clearcoatRoughnessMap,pe=Ie&&!!d.diffuseRoughnessMap,he=me&&!!d.iridescenceMap,be=me&&!!d.iridescenceThicknessMap,Ae=Ge&&!!d.sheenColorMap,de=Ge&&!!d.sheenRoughnessMap,ge=!!d.specularMap,Re=!!d.specularColorMap,ze=!!d.specularIntensityMap,q=Pe&&!!d.transmissionMap,ve=Pe&&!!d.thicknessMap,we=!!d.gradientMap,Ce=!!d.alphaMap,Fe=d.alphaTest>0,Be=!!d.alphaHash,Ke=!!d.extensions,_e=kn;d.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_e=i.toneMapping);let tt=Q?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,qe={shaderID:H,shaderType:d.type,shaderName:d.name,vertexShader:D,fragmentShader:z,defines:d.defines,customVertexShaderID:G,customFragmentShaderID:j,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:V,batching:ie,batchingColor:ie&&y._colorsTexture!==null,instancing:Z,instancingColor:Z&&y.instanceColor!==null,instancingMorph:Z&&y.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:re,matcap:Y,envMap:se,envMapMode:se&&B.mapping,envMapPMREM:Q,envMapMaxLod:Q?tt.length-1:null,envMapSize:Q?tt[0].width:null,aoMap:ne,lightMap:fe,bumpMap:xe,normalMap:ce,displacementMap:Se,emissiveMap:Me,normalMapObjectSpace:ce&&d.normalMapType===Su,normalMapTangentSpace:ce&&d.normalMapType===wc,packedNormalMap:ce&&d.normalMapType===wc&&q1(d.normalMap.format),metalnessMap:Te,roughnessMap:He,anisotropy:ke,anisotropyMap:Ee,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:ee,diffuseRoughness:Ie,diffuseRoughnessMap:pe,dispersion:oe,retroreflection:ye,iridescence:me,iridescenceMap:he,iridescenceThicknessMap:be,sheen:Ge,sheenColorMap:Ae,sheenRoughnessMap:de,specularMap:ge,specularColorMap:Re,specularIntensityMap:ze,transmission:Pe,transmissionMap:q,thicknessMap:ve,gradientMap:we,opaque:d.transparent===!1&&d.blending===Cs&&d.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Fe,alphaHash:Be,combine:d.combine,mapUv:re&&m(d.map.channel),aoMapUv:ne&&m(d.aoMap.channel),lightMapUv:fe&&m(d.lightMap.channel),bumpMapUv:xe&&m(d.bumpMap.channel),normalMapUv:ce&&m(d.normalMap.channel),displacementMapUv:Se&&m(d.displacementMap.channel),emissiveMapUv:Me&&m(d.emissiveMap.channel),metalnessMapUv:Te&&m(d.metalnessMap.channel),roughnessMapUv:He&&m(d.roughnessMap.channel),anisotropyMapUv:Ee&&m(d.anisotropyMap.channel),clearcoatMapUv:U&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:C&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:he&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:de&&m(d.sheenRoughnessMap.channel),specularMapUv:ge&&m(d.specularMap.channel),specularColorMapUv:Re&&m(d.specularColorMap.channel),specularIntensityMapUv:ze&&m(d.specularIntensityMap.channel),transmissionMapUv:q&&m(d.transmissionMap.channel),thicknessMapUv:ve&&m(d.thicknessMap.channel),alphaMapUv:Ce&&m(d.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ce||ke),vertexNormals:!!N.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!N.attributes.uv&&(re||Ce),fog:!!P,useFog:d.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||N.attributes.normal===void 0&&ce===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:k,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:O,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:b.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:re&&d.map.isVideoTexture===!0&&ct.getTransfer(d.map.colorSpace)===gt,decodeVideoTextureEmissive:Me&&d.emissiveMap.isVideoTexture===!0&&ct.getTransfer(d.emissiveMap.colorSpace)===gt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Tt,flipSided:d.side===St,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ke&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&d.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function T(d){let A=[];if(d.shaderID?A.push(d.shaderID):(A.push(d.customVertexShaderID),A.push(d.customFragmentShaderID)),d.defines!==void 0)for(let F in d.defines)A.push(F),A.push(d.defines[F]);return d.isRawShaderMaterial===!1&&(x(A,d),h(A,d)),A.push(d.customProgramCacheKey),A.join()}function x(d,A){d.push(A.precision),d.push(A.outputColorSpace),d.push(A.envMapMode),d.push(A.envMapPMREM),d.push(A.envMapMaxLod),d.push(A.envMapSize),d.push(A.mapUv),d.push(A.alphaMapUv),d.push(A.lightMapUv),d.push(A.aoMapUv),d.push(A.bumpMapUv),d.push(A.normalMapUv),d.push(A.displacementMapUv),d.push(A.emissiveMapUv),d.push(A.metalnessMapUv),d.push(A.roughnessMapUv),d.push(A.anisotropyMapUv),d.push(A.clearcoatMapUv),d.push(A.clearcoatNormalMapUv),d.push(A.clearcoatRoughnessMapUv),d.push(A.diffuseRoughnessMapUv),d.push(A.iridescenceMapUv),d.push(A.iridescenceThicknessMapUv),d.push(A.sheenColorMapUv),d.push(A.sheenRoughnessMapUv),d.push(A.specularMapUv),d.push(A.specularColorMapUv),d.push(A.specularIntensityMapUv),d.push(A.transmissionMapUv),d.push(A.thicknessMapUv),d.push(A.combine),d.push(A.fogExp2),d.push(A.sizeAttenuation),d.push(A.morphTargetsCount),d.push(A.numSunLights),d.push(A.numDirLights),d.push(A.numPointLights),d.push(A.numSpotLights),d.push(A.numSpotLightMaps),d.push(A.numHemiLights),d.push(A.numRectAreaLights),d.push(A.numSunLightShadows),d.push(A.numDirLightShadows),d.push(A.numPointLightShadows),d.push(A.numSpotLightShadows),d.push(A.numSpotLightShadowsWithMaps),d.push(A.numLightProbeGrids),d.push(A.shadowMapType),d.push(A.toneMapping),d.push(A.numClippingPlanes),d.push(A.numClipIntersection),d.push(A.depthPacking)}function h(d,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function _(d){let A=u[d.type],F;if(A){let p=Vn[A];F=Ou.clone(p.uniforms)}else F=d.uniforms;return F}function S(d,A){let F=f.get(A);return F!==void 0?++F.usedTimes:(F=new X1(i,A,d,s),l.push(F),f.set(A,F)),F}function w(d){if(--d.usedTimes===0){let A=l.indexOf(d);l[A]=l[l.length-1],l.pop(),f.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:M}}function J1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function j1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function af(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,T,x,h){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:T,renderOrder:u.renderOrder,z:x,group:h},i[e]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=v,_.materialVariant=a(u),_.groupOrder=T,_.renderOrder=u.renderOrder,_.z=x,_.group=h),e++,_}function c(u,m,v,T,x,h,_){_.reversedDepth===!0&&(x=-x);let S=o(u,m,v,T,x,h);v.transmission>0?n.push(S):v.transparent===!0?s.push(S):t.push(S)}function l(u,m,v,T,x,h){let _=o(u,m,v,T,x,h);v.transmission>0?n.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function f(u,m){t.length>1&&t.sort(u||j1),n.length>1&&n.sort(m||rf),s.length>1&&s.sort(m||rf)}function g(){for(let u=e,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:g,sort:f}}function K1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new af,i.set(n,[a])):s>=r.length?(a=new af,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new te,color:new st};break;case"SpotLight":t={position:new te,direction:new te,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new te,halfWidth:new te,halfHeight:new te};break}return i[e.id]=t,t}}}function $1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ev=0;function tv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nv(i){let e=new Z1,t=$1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new te,r=new vt,a=new vt;function o(l){let f=0,g=0,u=0,m=0,v=0,T=0,x=0,h=0,_=0,S=0,w=0,E=0,M=0,d=0,A=0,F=0;l.sort(tv);for(let y=0,b=l.length;y<b;y++){let P=l[y],N=P.color,R=P.intensity,I=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Mi?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=N.r*R,g+=N.g*R,u+=N.b*R;else if(P.isSunLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,X=t.get(P);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[v]=X,n.sunShadowMap[v]=B;let K=V.getViewportCount();for(let O=0;O<K;O++)n.sunShadowMatrix[T+O]=V.getMatrix(O),n.sunShadowCascade[T+O]=V._cascadeData[O];T+=K,v++}n.sun[m]=H,m++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,X=t.get(P);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[x]=X,n.directionalShadowMap[x]=B,n.directionalShadowMatrix[x]=P.shadow.matrix,E++}n.directional[x]=H,x++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(N).multiplyScalar(R),H.distance=I,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;let V=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,V.updateMatrices(P),P.castShadow&&F++),n.spotLightMatrix[_]=V.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=B,d++}_++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(N).multiplyScalar(R),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=H,S++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let V=P.shadow,X=t.get(P);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[h]=X,n.pointShadowMap[h]=B,n.pointShadowMatrix[h]=P.shadow.matrix,M++}n.point[h]=H,h++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(R),H.groundColor.copy(P.groundColor).multiplyScalar(R),n.hemi[w]=H,w++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=u;let p=n.hash;(p.sunLength!==m||p.directionalLength!==x||p.pointLength!==h||p.spotLength!==_||p.rectAreaLength!==S||p.hemiLength!==w||p.numSunShadows!==v||p.numDirectionalShadows!==E||p.numPointShadows!==M||p.numSpotShadows!==d||p.numSpotMaps!==A)&&(n.sun.length=m,n.directional.length=x,n.spot.length=_,n.rectArea.length=S,n.point.length=h,n.hemi.length=w,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+A-F,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=F,p.sunLength=m,p.directionalLength=x,p.pointLength=h,p.spotLength=_,p.rectAreaLength=S,p.hemiLength=w,p.numSunShadows=v,p.numDirectionalShadows=E,p.numPointShadows=M,p.numSpotShadows=d,p.numSpotMaps=A,n.version=ev++)}function c(l,f){let g=0,u=0,m=0,v=0,T=0,x=0,h=f.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let w=l[_];if(w.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(h),g++}else if(w.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),u++}else if(w.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),v++}else if(w.isRectAreaLight){let E=n.rectArea[T];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(h),a.identity(),r.copy(w.matrixWorld),r.premultiply(h),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),T++}else if(w.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(h),m++}else if(w.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(h),x++}}}return{setup:o,setupView:c,state:n}}function of(i){let e=new nv(i),t=[],n=[],s=[];function r(g){f.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function c(){e.setup(t),s.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function l(g){e.setupView(t,g)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function iv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new of(i),e.set(s,[o])):r>=a.length?(o=new of(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,av=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],ov=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],lf=new vt,Tr=new te,Gc=new te;function lv(i,e,t){let n=new Ni,s=new it,r=new it,a=new Je,o=new Ia,c=new La,l={},f=t.maxTextureSize,g={[yi]:St,[St]:yi,[Tt]:Tt},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new zt;v.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Mt(v,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let h=this.type;this.render=function(M,d,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===ou&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let F=i.getRenderTarget(),p=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),b=i.state;b.setBlending(Oi),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let P=h!==this.type;P&&d.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(R=>R.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,R=M.length;N<R;N++){let I=M[N],B=I.shadow;if(B===void 0){$e("WebGLShadowMap:",I,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let H=B.getFrameExtents();s.multiply(H),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,B.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=V,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Rs){if(I.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new an(s.x,s.y,{format:Mi,type:Cn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),B.map.texture.name=I.name+".shadowMap",B.map.depthTexture=new ti(s.x,s.y,_n),B.map.depthTexture.name=I.name+".shadowMapDepth",B.map.depthTexture.format=On,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt}else I.isPointLight?(B.map=new Rr(s.x),B.map.depthTexture=new ur(s.x,Rn)):(B.map=new an(s.x,s.y),B.map.depthTexture=new ti(s.x,s.y,Rn)),B.map.depthTexture.name=I.name+".shadowMap",B.map.depthTexture.format=On,this.type===gr?(B.map.depthTexture.compareFunction=V?Tc:Sc,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();I.isPointLight!==!0&&B.updateMatrices(I,A);let K=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:A.layers;for(let O=0;O<X;O++){let D=B.getCamera(O);if(I.isPointLight){let z=B.camera,G=B.matrix,j=I.distance||z.far;j!==z.far&&(z.far=j,z.updateProjectionMatrix()),Tr.setFromMatrixPosition(I.matrixWorld),z.position.copy(Tr),Gc.copy(z.position),Gc.add(av[O]),z.up.copy(ov[O]),z.lookAt(Gc),z.updateMatrixWorld(),G.makeTranslation(-Tr.x,-Tr.y,-Tr.z),lf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(lf,z.coordinateSystem,z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,O),i.clear();else{O===0&&(i.setRenderTarget(B.map),i.clear());let z=B.getViewport(O);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),b.viewport(a)}n=B.getFrustum(O),w(d,A,D,I,K,this.type)}B.isPointLightShadow!==!0&&this.type===Rs&&_(B,A),B.needsUpdate=!1}h=this.type,x.needsUpdate=!1,i.setRenderTarget(F,p,y)};function _(M,d){let A=e.update(T);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new an(s.x,s.y,{format:Mi,type:Cn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(d,null,A,u,T,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(d,null,A,m,T,null)}function S(M,d,A,F){let p=null,y=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(y!==void 0)p=y;else if(p=A.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let b=p.uuid,P=d.uuid,N=l[b];N===void 0&&(N={},l[b]=N);let R=N[P];R===void 0&&(R=p.clone(),N[P]=R,d.addEventListener("dispose",E)),p=R}if(p.visible=d.visible,p.wireframe=d.wireframe,F===Rs?p.side=d.shadowSide!==null?d.shadowSide:d.side:p.side=d.shadowSide!==null?d.shadowSide:g[d.side],p.alphaMap=d.alphaMap,p.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,p.map=d.map,p.clipShadows=d.clipShadows,p.clippingPlanes=d.clippingPlanes,p.clipIntersection=d.clipIntersection,p.displacementMap=d.displacementMap,p.displacementScale=d.displacementScale,p.displacementBias=d.displacementBias,p.wireframeLinewidth=d.wireframeLinewidth,p.linewidth=d.linewidth,A.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let b=i.properties.get(p);b.light=A}return p}function w(M,d,A,F,p,y){if(M.visible===!1)return;if(M.layers.test(p)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===Rs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let N=e.update(M),R=M.material;if(Array.isArray(R)){let I=N.groups;for(let B=0,H=I.length;B<H;B++){let V=I[B],X=R[V.materialIndex];if(X&&X.visible){let K=S(M,X,F,y);M.onBeforeShadow(i,M,d,A,N,K,V),i.renderBufferDirect(A,null,N,K,M,V),M.onAfterShadow(i,M,d,A,N,K,V)}}}else if(R.visible){let I=S(M,R,F,y);M.onBeforeShadow(i,M,d,A,N,I,null),i.renderBufferDirect(A,null,N,I,M,null),M.onAfterShadow(i,M,d,A,N,I,null)}}let P=M.children;for(let N=0,R=P.length;N<R;N++)w(P[N],d,A,F,p,y)}function E(M){M.target.removeEventListener("dispose",E);for(let A in l){let F=l[A],p=M.target.uuid;p in F&&(F[p].dispose(),delete F[p])}}}function cv(i,e){function t(){let q=!1,ve=new Je,we=null,Ce=new Je(0,0,0,0);return{setMask:function(Fe){we!==Fe&&!q&&(i.colorMask(Fe,Fe,Fe,Fe),we=Fe)},setLocked:function(Fe){q=Fe},setClear:function(Fe,Be,Ke,_e,tt){tt===!0&&(Fe*=_e,Be*=_e,Ke*=_e),ve.set(Fe,Be,Ke,_e),Ce.equals(ve)===!1&&(i.clearColor(Fe,Be,Ke,_e),Ce.copy(ve))},reset:function(){q=!1,we=null,Ce.set(-1,0,0,0)}}}function n(){let q=!1,ve=!1,we=null,Ce=null,Fe=null;return{setReversed:function(Be){if(ve!==Be){let Ke=e.get("EXT_clip_control");Be?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ve=Be;let _e=Fe;Fe=null,this.setClear(_e)}},getReversed:function(){return ve},setTest:function(Be){Be?k(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Be){we!==Be&&!q&&(i.depthMask(Be),we=Be)},setFunc:function(Be){if(ve&&(Be=Nu[Be]),Ce!==Be){switch(Be){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case va:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case ys:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _s:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Be}},setLocked:function(Be){q=Be},setClear:function(Be){Fe!==Be&&(Fe=Be,ve&&(Be=1-Be),i.clearDepth(Be))},reset:function(){q=!1,we=null,Ce=null,Fe=null,ve=!1}}}function s(){let q=!1,ve=null,we=null,Ce=null,Fe=null,Be=null,Ke=null,_e=null,tt=null;return{setTest:function(qe){q||(qe?k(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(qe){ve!==qe&&!q&&(i.stencilMask(qe),ve=qe)},setFunc:function(qe,Ne,We){(we!==qe||Ce!==Ne||Fe!==We)&&(i.stencilFunc(qe,Ne,We),we=qe,Ce=Ne,Fe=We)},setOp:function(qe,Ne,We){(Be!==qe||Ke!==Ne||_e!==We)&&(i.stencilOp(qe,Ne,We),Be=qe,Ke=Ne,_e=We)},setLocked:function(qe){q=qe},setClear:function(qe){tt!==qe&&(i.clearStencil(qe),tt=qe)},reset:function(){q=!1,ve=null,we=null,Ce=null,Fe=null,Be=null,Ke=null,_e=null,tt=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,f={},g={},u={},m=new WeakMap,v=[],T=null,x=!1,h=null,_=null,S=null,w=null,E=null,M=null,d=null,A=new st(0,0,0),F=0,p=!1,y=null,b=null,P=null,N=null,R=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=H>=2);let X=null,K={},O=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),z=new Je().fromArray(O),G=new Je().fromArray(D);function j(q,ve,we,Ce){let Fe=new Uint8Array(4),Be=i.createTexture();i.bindTexture(q,Be),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<we;Ke++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(ve+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Be}let J={};J[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(i.DEPTH_TEST),a.setFunc(xs),ce(!1),Se(tc),k(i.CULL_FACE),fe(Oi);function k(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function Z(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function ie(q,ve){return q===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ve&&u[i.READ_FRAMEBUFFER]===ve?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ve),u[i.DRAW_FRAMEBUFFER]=ve,u[i.READ_FRAMEBUFFER]=ve,!0):u[q]===ve?!1:(i.bindFramebuffer(q,ve),u[q]=ve,!0)}function re(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),u[q]||null}function Y(q,ve){let we=v,Ce=!1;if(q){we=m.get(ve),we===void 0&&(we=[],m.set(ve,we));let Fe=q.textures;if(we.length!==Fe.length||we[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,Ke=Fe.length;Be<Ke;Be++)we[Be]=i.COLOR_ATTACHMENT0+Be;we.length=Fe.length,Ce=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(we)}function se(q){return T!==q?(i.useProgram(q),T=q,!0):!1}let Q={[zi]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};Q[hu]=i.MIN,Q[uu]=i.MAX;let ne={[qa]:i.ZERO,[Qa]:i.ONE,[fu]:i.SRC_COLOR,[rc]:i.SRC_ALPHA,[gu]:i.SRC_ALPHA_SATURATE,[pu]:i.DST_COLOR,[Ja]:i.DST_ALPHA,[du]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[mu]:i.ONE_MINUS_DST_COLOR,[ja]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[xu]:i.ONE_MINUS_CONSTANT_COLOR,[yu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(q,ve,we,Ce,Fe,Be,Ke,_e,tt,qe){if(q===Oi){x===!0&&(Z(i.BLEND),x=!1);return}if(x===!1&&(k(i.BLEND),x=!0),q!==Ya){if(q!==h||qe!==p){if((_!==zi||E!==zi)&&(i.blendEquation(i.FUNC_ADD),_=zi,E=zi),qe)switch(q){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",q);break}else switch(q){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",q);break}S=null,w=null,M=null,d=null,A.set(0,0,0),F=0,h=q,p=qe}return}Fe=Fe||ve,Be=Be||we,Ke=Ke||Ce,(ve!==_||Fe!==E)&&(i.blendEquationSeparate(Q[ve],Q[Fe]),_=ve,E=Fe),(we!==S||Ce!==w||Be!==M||Ke!==d)&&(i.blendFuncSeparate(ne[we],ne[Ce],ne[Be],ne[Ke]),S=we,w=Ce,M=Be,d=Ke),(_e.equals(A)===!1||tt!==F)&&(i.blendColor(_e.r,_e.g,_e.b,tt),A.copy(_e),F=tt),h=q,p=!1}function xe(q,ve){q.side===Tt?Z(i.CULL_FACE):k(i.CULL_FACE);let we=q.side===St;ve&&(we=!we),ce(we),q.blending===Cs&&q.transparent===!1?fe(Oi):fe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),a.setFunc(q.depthFunc),a.setTest(q.depthTest),a.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ce=q.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Te(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(q){y!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),y=q)}function Se(q){q!==ru?(k(i.CULL_FACE),q!==b&&(q===tc?i.cullFace(i.BACK):q===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),b=q}function Me(q){q!==P&&(B&&i.lineWidth(q),P=q)}function Te(q,ve,we){q?(k(i.POLYGON_OFFSET_FILL),(N!==ve||R!==we)&&(N=ve,R=we,a.getReversed()&&(ve=-ve,we=-we),i.polygonOffset(ve,we))):Z(i.POLYGON_OFFSET_FILL)}function He(q){q?k(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function ke(q){q===void 0&&(q=i.TEXTURE0+I-1),X!==q&&(i.activeTexture(q),X=q)}function W(q,ve,we){we===void 0&&(X===null?we=i.TEXTURE0+I-1:we=X);let Ce=K[we];Ce===void 0&&(Ce={type:void 0,texture:void 0},K[we]=Ce),(Ce.type!==q||Ce.texture!==ve)&&(X!==we&&(i.activeTexture(we),X=we),i.bindTexture(q,ve||J[q]),Ce.type=q,Ce.texture=ve)}function Ie(){let q=K[X];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function me(){try{i.texSubImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function U(){try{i.texStorage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function C(){try{i.texStorage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function ee(){try{i.texImage2D(...arguments)}catch(q){Ze("WebGLState:",q)}}function pe(){try{i.texImage3D(...arguments)}catch(q){Ze("WebGLState:",q)}}function he(q){return g[q]!==void 0?g[q]:i.getParameter(q)}function be(q,ve){g[q]!==ve&&(i.pixelStorei(q,ve),g[q]=ve)}function Ae(q){z.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),z.copy(q))}function de(q){G.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),G.copy(q))}function ge(q,ve){let we=l.get(ve);we===void 0&&(we=new WeakMap,l.set(ve,we));let Ce=we.get(q);Ce===void 0&&(Ce=i.getUniformBlockIndex(ve,q.name),i.uniformBlockBinding(ve,Ce,Ce),we.set(q,Ce))}function Re(q,ve,we){let Fe=l.get(ve).get(q);c[Fe]!==we&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,we),c[Fe]=we)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},X=null,K={},u={},c={},m=new WeakMap,v=[],T=null,x=!1,h=null,_=null,S=null,w=null,E=null,M=null,d=null,A=new st(0,0,0),F=0,p=!1,y=null,b=null,P=null,N=null,R=null,z.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:Z,bindFramebuffer:ie,getBoundFramebuffer:re,drawBuffers:Y,useProgram:se,setBlending:fe,setMaterial:xe,setFlipSided:ce,setCullFace:Se,setLineWidth:Me,setPolygonOffset:Te,setScissorTest:He,activeTexture:ke,bindTexture:W,unbindTexture:Ie,compressedTexImage2D:oe,compressedTexImage3D:ye,texImage2D:ee,texImage3D:pe,pixelStorei:be,getParameter:he,updateUBOMapping:ge,uniformBlockBinding:Re,texStorage2D:U,texStorage3D:C,texSubImage2D:me,texSubImage3D:Ge,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ee,scissor:Ae,viewport:de,reset:ze}}function hv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,f=new WeakMap,g=new Set,u,m=new WeakMap,v=new Set,T=new FinalizationRegistry(U=>v.delete(U)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(U,C){return x?new OffscreenCanvas(U,C):tr("canvas")}function _(U,C,ee){let pe=1,he=Ee(U);if((he.width>ee||he.height>ee)&&(pe=ee/Math.max(he.width,he.height)),pe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let be=Math.floor(pe*he.width),Ae=Math.floor(pe*he.height);u===void 0&&(u=h(be,Ae));let de=C?h(be,Ae):u;return de.width=be,de.height=Ae,de.getContext("2d").drawImage(U,0,0,be,Ae),$e("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+be+"x"+Ae+")."),de}else return"data"in U&&$e("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),U;return U}function S(U){return U.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function w(U){i.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(U,C,ee,pe,he,be=!1){if(U!==null){if(i[U]!==void 0)return i[U];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ae;pe&&(Ae=e.get("EXT_texture_norm16"),Ae||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=C;if(C===i.RED&&(ee===i.FLOAT&&(de=i.R32F),ee===i.HALF_FLOAT&&(de=i.R16F),ee===i.UNSIGNED_BYTE&&(de=i.R8),ee===i.UNSIGNED_SHORT&&Ae&&(de=Ae.R16_EXT),ee===i.SHORT&&Ae&&(de=Ae.R16_SNORM_EXT)),C===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.R8UI),ee===i.UNSIGNED_SHORT&&(de=i.R16UI),ee===i.UNSIGNED_INT&&(de=i.R32UI),ee===i.BYTE&&(de=i.R8I),ee===i.SHORT&&(de=i.R16I),ee===i.INT&&(de=i.R32I)),C===i.RG&&(ee===i.FLOAT&&(de=i.RG32F),ee===i.HALF_FLOAT&&(de=i.RG16F),ee===i.UNSIGNED_BYTE&&(de=i.RG8),ee===i.UNSIGNED_SHORT&&Ae&&(de=Ae.RG16_EXT),ee===i.SHORT&&Ae&&(de=Ae.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.RG8UI),ee===i.UNSIGNED_SHORT&&(de=i.RG16UI),ee===i.UNSIGNED_INT&&(de=i.RG32UI),ee===i.BYTE&&(de=i.RG8I),ee===i.SHORT&&(de=i.RG16I),ee===i.INT&&(de=i.RG32I)),C===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(de=i.RGB16UI),ee===i.UNSIGNED_INT&&(de=i.RGB32UI),ee===i.BYTE&&(de=i.RGB8I),ee===i.SHORT&&(de=i.RGB16I),ee===i.INT&&(de=i.RGB32I)),C===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),ee===i.UNSIGNED_INT&&(de=i.RGBA32UI),ee===i.BYTE&&(de=i.RGBA8I),ee===i.SHORT&&(de=i.RGBA16I),ee===i.INT&&(de=i.RGBA32I)),C===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ae&&(de=Ae.RGB16_EXT),ee===i.SHORT&&Ae&&(de=Ae.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),C===i.RGBA){let ge=be?$s:ct.getTransfer(he);ee===i.FLOAT&&(de=i.RGBA32F),ee===i.HALF_FLOAT&&(de=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(de=ge===gt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ae&&(de=Ae.RGBA16_EXT),ee===i.SHORT&&Ae&&(de=Ae.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function d(U,C){let ee;return U?C===null||C===Rn||C===ki?ee=i.DEPTH24_STENCIL8:C===_n?ee=i.DEPTH32F_STENCIL8:C===Ps&&(ee=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Rn||C===ki?ee=i.DEPTH_COMPONENT24:C===_n?ee=i.DEPTH_COMPONENT32F:C===Ps&&(ee=i.DEPTH_COMPONENT16),ee}function A(U,C){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==wt&&U.minFilter!==Qt?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function F(U){let C=new WeakRef(U);n.get(U).__ref=C,v.add(C),T.register(U,C,C)}function p(U){let C=n.get(U).__ref;C!==void 0&&(v.delete(C),T.unregister(C))}function y(U){P(U.target)}function b(U){N(U.target)}function P(U){U.removeEventListener("dispose",y),p(U),I(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&g.delete(U)}function N(U){U.removeEventListener("dispose",b),p(U),H(U)}function R(){for(let U of v){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?N(C):P(C))}v.clear(),g.clear()}function I(U){let C=n.get(U);if(C.__webglInit===void 0)return;let ee=U.source,pe=m.get(ee);if(pe){let he=pe[C.__cacheKey];he.usedTimes--,he.usedTimes===0&&B(U),Object.keys(pe).length===0&&m.delete(ee)}n.remove(U)}function B(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let ee=U.source,pe=m.get(ee);delete pe[C.__cacheKey],a.memory.textures--}function H(U){let C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ee=U.depthTexture;if(ee&&ee.renderTarget===U&&P(ee),U.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(C.__webglFramebuffer[he]))for(let be=0;be<C.__webglFramebuffer[he].length;be++)i.deleteFramebuffer(C.__webglFramebuffer[he][be]);else i.deleteFramebuffer(C.__webglFramebuffer[he]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[he])}else{if(Array.isArray(C.__webglFramebuffer))for(let he=0;he<C.__webglFramebuffer.length;he++)i.deleteFramebuffer(C.__webglFramebuffer[he]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let he=0;he<C.__webglColorRenderbuffer.length;he++)C.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[he]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let pe=U.textures;for(let he=0,be=pe.length;he<be;he++){let Ae=n.get(pe[he]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(pe[he])}n.remove(U)}let V=0;function X(){V=0}function K(){return V}function O(U){V=U}function D(){let U=V;return U>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,U}function z(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function G(U,C){let ee=n.get(U);if(U.isVideoTexture&&Ge(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ee.__version!==U.version){let pe=U.image;if(pe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(ee,U,C);return}}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+C)}function j(U,C){let ee=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){fe(ee,U,C);return}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+C)}function J(U,C){let ee=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){fe(ee,U,C);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+C)}function k(U,C){let ee=n.get(U);if(U.version>0&&ee.__version!==U.version){xe(ee,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+C)}let Z={[_a]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},ie={[wt]:i.NEAREST,[Ka]:i.NEAREST_MIPMAP_NEAREST,[gc]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Au]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},re={[Eu]:i.NEVER,[Ec]:i.ALWAYS,[Ru]:i.LESS,[Sc]:i.LEQUAL,[Cu]:i.EQUAL,[Tc]:i.GEQUAL,[Pu]:i.GREATER,[Iu]:i.NOTEQUAL};function Y(U,C){let ee=C.magFilter,pe=C.minFilter;if(C.type===_n&&C.format!==On&&C.format!==Hn&&e.has("OES_texture_float_linear")===!1&&((ee!==wt||pe!==wt&&pe!==Ka)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=wt,pe=pe!==wt&&pe!==Qt&&C.mipmaps.length>0?Ka:wt),i.texParameteri(U,i.TEXTURE_WRAP_S,Z[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Z[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Z[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ie[ee]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ie[pe]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,re[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===wt||C.minFilter!==gc&&C.minFilter!==ii||C.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function se(U,C){let ee=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",y),F(C));let pe=C.source,he=m.get(pe);he===void 0&&(he={},m.set(pe,he));let be=z(C);if(be!==U.__cacheKey){he[be]===void 0&&(he[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),he[be].usedTimes++;let Ae=he[U.__cacheKey];Ae!==void 0&&(he[U.__cacheKey].usedTimes--,Ae.usedTimes===0&&B(C)),U.__cacheKey=be,U.__webglTexture=he[be].texture}return ee}function Q(U,C,ee){return Math.floor(Math.floor(U/ee)/C)}function ne(U,C,ee,pe){let be=U.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ee,pe,C.data);else{be.sort((ze,q)=>ze.start-q.start);let Ae=0;for(let ze=1;ze<be.length;ze++){let q=be[Ae],ve=be[ze],we=q.start+q.count,Ce=Q(ve.start,C.width,4),Fe=Q(q.start,C.width,4);ve.start<=we+1&&Ce===Fe&&Q(ve.start+ve.count-1,C.width,4)===Ce?q.count=Math.max(q.count,ve.start+ve.count-q.start):(++Ae,be[Ae]=ve)}be.length=Ae+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let ze=0,q=be.length;ze<q;ze++){let ve=be[ze],we=Math.floor(ve.start/4),Ce=Math.ceil(ve.count/4),Fe=we%C.width,Be=Math.floor(we/C.width),Ke=Ce,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Be,Ke,_e,ee,pe,C.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function fe(U,C,ee){let pe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pe=i.TEXTURE_3D);let he=se(U,C),be=C.source;t.bindTexture(pe,U.__webglTexture,i.TEXTURE0+ee);let Ae=n.get(be);if(be.version!==Ae.__version||he===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let _e=ct.getPrimaries(ct.workingColorSpace),tt=C.colorSpace===hn?null:ct.getPrimaries(C.colorSpace),qe=C.colorSpace===hn||_e===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let ge=_(C.image,!1,s.maxTextureSize);ge=Pe(C,ge);let Re=r.convert(C.format,C.colorSpace),ze=r.convert(C.type),q=M(C.internalFormat,Re,ze,C.normalized,C.colorSpace,C.isVideoTexture);Y(pe,C);let ve,we=C.mipmaps,Ce=C.isVideoTexture!==!0,Fe=Ae.__version===void 0||he===!0,Be=be.dataReady,Ke=A(C,ge);if(C.isDepthTexture)q=d(C.format===Hn,C.type),Fe&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,q,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,q,ge.width,ge.height,0,Re,ze,null));else if(C.isDataTexture)if(we.length>0){Ce&&Fe&&t.texStorage2D(i.TEXTURE_2D,Ke,q,we[0].width,we[0].height);for(let _e=0,tt=we.length;_e<tt;_e++)ve=we[_e],Ce?Be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ve.width,ve.height,Re,ze,ve.data):t.texImage2D(i.TEXTURE_2D,_e,q,ve.width,ve.height,0,Re,ze,ve.data);C.generateMipmaps=!1}else Ce?(Fe&&t.texStorage2D(i.TEXTURE_2D,Ke,q,ge.width,ge.height),Be&&ne(C,ge,Re,ze)):t.texImage2D(i.TEXTURE_2D,0,q,ge.width,ge.height,0,Re,ze,ge.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ce&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,q,we[0].width,we[0].height,ge.depth);for(let _e=0,tt=we.length;_e<tt;_e++)if(ve=we[_e],C.format!==Pn)if(Re!==null)if(Ce){if(Be)if(C.layerUpdates.size>0){let qe=Bc(ve.width,ve.height,C.format,C.type);for(let Ne of C.layerUpdates){let We=ve.data.subarray(Ne*qe/ve.data.BYTES_PER_ELEMENT,(Ne+1)*qe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Ne,ve.width,ve.height,1,Re,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ve.width,ve.height,ge.depth,Re,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,q,ve.width,ve.height,ge.depth,0,ve.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ve.width,ve.height,ge.depth,Re,ze,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,q,ve.width,ve.height,ge.depth,0,Re,ze,ve.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Ce&&Fe&&t.texStorage2D(i.TEXTURE_2D,Ke,q,we[0].width,we[0].height);for(let _e=0,tt=we.length;_e<tt;_e++)ve=we[_e],C.format!==Pn?Re!==null?Ce?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,ve.width,ve.height,Re,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,q,ve.width,ve.height,0,ve.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ve.width,ve.height,Re,ze,ve.data):t.texImage2D(i.TEXTURE_2D,_e,q,ve.width,ve.height,0,Re,ze,ve.data)}else if(C.isDataArrayTexture)if(Ce){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,q,ge.width,ge.height,ge.depth),Be)if(C.layerUpdates.size>0){let _e=Bc(ge.width,ge.height,C.format,C.type);for(let tt of C.layerUpdates){let qe=ge.data.subarray(tt*_e/ge.data.BYTES_PER_ELEMENT,(tt+1)*_e/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ge.width,ge.height,1,Re,ze,qe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,ze,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,q,ge.width,ge.height,ge.depth,0,Re,ze,ge.data);else if(C.isData3DTexture)Ce?(Fe&&t.texStorage3D(i.TEXTURE_3D,Ke,q,ge.width,ge.height,ge.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,ze,ge.data)):t.texImage3D(i.TEXTURE_3D,0,q,ge.width,ge.height,ge.depth,0,Re,ze,ge.data);else if(C.isFramebufferTexture){if(Fe)if(Ce)t.texStorage2D(i.TEXTURE_2D,Ke,q,ge.width,ge.height);else{let _e=ge.width,tt=ge.height;for(let qe=0;qe<Ke;qe++)t.texImage2D(i.TEXTURE_2D,qe,q,_e,tt,0,Re,ze,null),_e>>=1,tt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==_e){_e.appendChild(ge),g.add(C),_e.onpaint=We=>{let ut=We.changedElements;for(let Jt of g)ut.includes(Jt.image)&&(Jt.needsUpdate=!0)},_e.requestPaint();return}let tt;try{tt=_e.getElementImageDefaultSize(ge)}catch(We){if(We.name!=="InvalidStateError")throw We;_e.requestPaint();return}let qe=Math.ceil(tt.width),Ne=Math.ceil(tt.height);if(qe===0||Ne===0)return;(Fe||U.__width!==qe||U.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=qe,U.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ge,{width:qe,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(Ce&&Fe){let _e=Ee(we[0]);t.texStorage2D(i.TEXTURE_2D,Ke,q,_e.width,_e.height)}for(let _e=0,tt=we.length;_e<tt;_e++)ve=we[_e],Ce?Be&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Re,ze,ve):t.texImage2D(i.TEXTURE_2D,_e,q,Re,ze,ve);C.generateMipmaps=!1}else if(Ce){if(Fe){let _e=Ee(ge);t.texStorage2D(i.TEXTURE_2D,Ke,q,_e.width,_e.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,ze,ge)}else t.texImage2D(i.TEXTURE_2D,0,q,Re,ze,ge);S(C)&&C.mipmapsAutoUpdate===!0&&w(pe),Ae.__version=be.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function xe(U,C,ee){if(C.image.length!==6)return;let pe=se(U,C),he=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ee);let be=n.get(he);if(he.version!==be.__version||pe===!0){t.activeTexture(i.TEXTURE0+ee);let Ae=ct.getPrimaries(ct.workingColorSpace),de=C.colorSpace===hn?null:ct.getPrimaries(C.colorSpace),ge=C.colorSpace===hn||Ae===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Re=C.isCompressedTexture||C.image[0].isCompressedTexture,ze=C.image[0]&&C.image[0].isDataTexture,q=[];for(let Ne=0;Ne<6;Ne++)!Re&&!ze?q[Ne]=_(C.image[Ne],!0,s.maxCubemapSize):q[Ne]=ze?C.image[Ne].image:C.image[Ne],q[Ne]=Pe(C,q[Ne]);let ve=q[0],we=r.convert(C.format,C.colorSpace),Ce=r.convert(C.type),Fe=M(C.internalFormat,we,Ce,C.normalized,C.colorSpace),Be=C.isVideoTexture!==!0,Ke=be.__version===void 0||pe===!0,_e=he.dataReady,tt=A(C,ve);Y(i.TEXTURE_CUBE_MAP,C);let qe;if(C.isDepthTexture){if(Fe=d(C.format===Hn,C.type),Ke)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,ve.width,ve.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Fe,ve.width,ve.height,0,we,Ce,null)}else if(Re){Be&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Fe,ve.width,ve.height);for(let Ne=0;Ne<6;Ne++){qe=q[Ne].mipmaps;for(let We=0;We<qe.length;We++){let ut=qe[We];C.format!==Pn?we!==null?Be?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,We,0,0,ut.width,ut.height,we,ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,We,Fe,ut.width,ut.height,0,ut.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,We,0,0,ut.width,ut.height,we,Ce,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,We,Fe,ut.width,ut.height,0,we,Ce,ut.data)}}}else{if(qe=C.mipmaps,Be&&Ke){qe.length>0&&tt++;let Ne=Ee(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Fe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(ze){Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,q[Ne].width,q[Ne].height,we,Ce,q[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Fe,q[Ne].width,q[Ne].height,0,we,Ce,q[Ne].data);for(let We=0;We<qe.length;We++){let Jt=qe[We].image[Ne].image;Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,We+1,0,0,Jt.width,Jt.height,we,Ce,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,We+1,Fe,Jt.width,Jt.height,0,we,Ce,Jt.data)}}else{Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,we,Ce,q[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Fe,we,Ce,q[Ne]);for(let We=0;We<qe.length;We++){let ut=qe[We];Be?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,We+1,0,0,we,Ce,ut.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,We+1,Fe,we,Ce,ut.image[Ne])}}}S(C)&&C.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),be.__version=he.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ce(U,C,ee,pe,he,be){let Ae=r.convert(ee.format,ee.colorSpace),de=r.convert(ee.type),ge=M(ee.internalFormat,Ae,de,ee.normalized,ee.colorSpace),Re=n.get(C),ze=n.get(ee);if(ze.__renderTarget=C,!Re.__hasExternalTextures){let q=Math.max(1,C.width>>be),ve=Math.max(1,C.height>>be);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,be,ge,q,ve,C.depth,0,Ae,de,null):t.texImage2D(he,be,ge,q,ve,0,Ae,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,he,ze.__webglTexture,0,ye(C)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,he,ze.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(U,C,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let pe=C.depthTexture,he=pe&&pe.isDepthTexture?pe.type:null,be=d(C.stencilBuffer,he),Ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(C),be,C.width,C.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(C),be,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,be,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,U)}else{let pe=C.textures;for(let he=0;he<pe.length;he++){let be=pe[he],Ae=r.convert(be.format,be.colorSpace),de=r.convert(be.type),ge=M(be.internalFormat,Ae,de,be.normalized,be.colorSpace);me(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(C),ge,C.width,C.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(C),ge,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ge,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(U,C,ee){let pe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(C.depthTexture);he.__renderTarget=C;let be=pe?C.depthTexture.image[0]:C.depthTexture.image;(!he.__webglTexture||be.width!==C.width||be.height!==C.height)&&(be.width=C.width,be.height=C.height,C.depthTexture.needsUpdate=!0),pe?k(C.depthTexture,0):G(C.depthTexture,0);let Ae=he.__webglTexture,de=ye(C),ge=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Re=C.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===On)me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ge,Ae,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ge,Ae,0);else if(C.depthTexture.format===Hn)me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ge,Ae,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ge,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(U){let C=n.get(U),ee=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let pe=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pe){let he=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pe.removeEventListener("dispose",he)};pe.addEventListener("dispose",he),C.__depthDisposeCallback=he}C.__boundDepthTexture=pe}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(ee)for(let pe=0;pe<6;pe++)Me(C.__webglFramebuffer[pe],U,pe);else U.texture.mipmaps.length>0?Me(C.__webglFramebuffer[0],U,0):Me(C.__webglFramebuffer,U,0);else if(ee){C.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[pe]),C.__webglDepthbuffer[pe]===void 0)C.__webglDepthbuffer[pe]=i.createRenderbuffer(),Se(C.__webglDepthbuffer[pe],U,!1);else{let he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=C.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,be)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Se(C.__webglDepthbuffer,U,!1);else{let he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(U,C,ee){let pe=n.get(U);C!==void 0&&ce(pe.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Te(U)}function ke(U){let C=U.texture,ee=n.get(U),pe=n.get(C);U.addEventListener("dispose",b),F(U);let he=U.textures,be=U.isWebGLCubeRenderTarget===!0,Ae=he.length>1;if(Ae||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=C.version,a.memory.textures++),be){ee.__webglFramebuffer=[];for(let de=0;de<6;de++)if(C.mipmaps.length>0){ee.__webglFramebuffer[de]=[];for(let ge=0;ge<C.mipmaps.length;ge++)ee.__webglFramebuffer[de][ge]=i.createFramebuffer()}else ee.__webglFramebuffer[de]=i.createFramebuffer()}else{if(C.mipmaps.length>0){ee.__webglFramebuffer=[];for(let de=0;de<C.mipmaps.length;de++)ee.__webglFramebuffer[de]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let de=0,ge=he.length;de<ge;de++){let Re=n.get(he[de]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&me(U)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let de=0;de<he.length;de++){let ge=he[de];ee.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[de]);let Re=r.convert(ge.format,ge.colorSpace),ze=r.convert(ge.type),q=M(ge.internalFormat,Re,ze,ge.normalized,ge.colorSpace,U.isXRRenderTarget===!0),ve=ye(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,q,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ee.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(ee.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Y(i.TEXTURE_CUBE_MAP,C);for(let de=0;de<6;de++)if(C.mipmaps.length>0)for(let ge=0;ge<C.mipmaps.length;ge++)ce(ee.__webglFramebuffer[de][ge],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ge);else ce(ee.__webglFramebuffer[de],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);S(C)?w(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let de=0,ge=he.length;de<ge;de++){let Re=he[de],ze=n.get(Re),q=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(q=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ze.__webglTexture),Y(q,Re),ce(ee.__webglFramebuffer,U,Re,i.COLOR_ATTACHMENT0+de,q,0),S(Re)&&w(q)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,pe.__webglTexture),Y(de,C),C.mipmaps.length>0)for(let ge=0;ge<C.mipmaps.length;ge++)ce(ee.__webglFramebuffer[ge],U,C,i.COLOR_ATTACHMENT0,de,ge);else ce(ee.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,de,0);S(C)?w(de):C.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Te(U)}function W(U){let C=U.textures;for(let ee=0,pe=C.length;ee<pe;ee++){let he=C[ee];if(S(he)&&he.mipmapsAutoUpdate===!0){let be=E(U),Ae=n.get(he).__webglTexture;t.bindTexture(be,Ae),w(be),t.unbindTexture()}}}let Ie=[];function oe(U){if(U.samples>0){if(me(U)===!1){let C=U.textures,ee=U.width,pe=U.height,he=i.COLOR_BUFFER_BIT,be=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(U),de=C.length>1;if(de)for(let Re=0;Re<C.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Re=0;Re<C.length;Re++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);let ze=n.get(C[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,ee,pe,0,0,ee,pe,he,i.NEAREST),c===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Re),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ie.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Re=0;Re<C.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);let ze=n.get(C[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ye(U){return Math.min(s.maxSamples,U.samples)}function me(U){let C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ge(U){let C=a.render.frame;f.get(U)!==C&&(f.set(U,C),U.update())}function Pe(U,C){let ee=U.colorSpace,pe=U.format,he=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ee!==Zs&&ee!==hn&&(ct.getTransfer(ee)===gt?(pe!==Pn||he!==cn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",ee)),C}function Ee(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=X,this.getTextureUnits=K,this.setTextureUnits=O,this.setTexture2D=G,this.setTexture2DArray=j,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=He,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=R}function uv(i,e){function t(n,s=hn){let r,a=ct.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vc)return i.BYTE;if(n===xc)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===bc)return i.RGB;if(n===Pn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===to)return i.RED_INTEGER;if(n===Mi)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===yr||n===_r||n===Mr||n===br)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===Ar||n===po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===co)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ho)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===uo)return r.COMPRESSED_R11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mo||n===go||n===vo||n===xo||n===yo||n===_o||n===Mo||n===bo||n===Ao||n===wo||n===So||n===To||n===Eo||n===Ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===go)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ro)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Co||n===Po||n===Io)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Co)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===Do||n===wr||n===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:fv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,g=null,u=null,m=null,v=null,T=typeof XRWebGLBinding<"u",x=new jc,h={},_=t.getContextAttributes(),S=null,w=null,E=[],M=[],d=new it,A=null,F=null,p=new qt;p.viewport=new Je;let y=new qt;y.viewport=new Je;let b=[p,y],P=new Wa,N=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let G=E[z];return G===void 0&&(G=new As,E[z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(z){let G=E[z];return G===void 0&&(G=new As,E[z]=G),G.getGripSpace()},this.getHand=function(z){let G=E[z];return G===void 0&&(G=new As,E[z]=G),G.getHandSpace()};function I(z){let G=M.indexOf(z.inputSource);if(G===-1)return;let j=E[G];j!==void 0&&(j.update(z.inputSource,z.frame,l||a),j.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let z=0;z<E.length;z++){let G=M[z];G!==null&&(M[z]=null,E[z].disconnect(G))}N=null,R=null,x.reset();for(let z in h)delete h[z];if(e.setRenderTarget(S),m=null,u=null,g=null,s=null,w=null,D.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(d.width,d.height,!1),F!==null){let z=F.camera;z.fov=F.fov,z.zoom=F.zoom,z.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,J=null,k=null;_.depth&&(k=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=_.stencil?Hn:On,J=_.stencil?ki:Rn);let Z={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(Z),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new an(u.textureWidth,u.textureHeight,{format:Pn,type:cn,depthTexture:new ti(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new an(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),D.setContext(s),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(z){for(let G=0;G<z.removed.length;G++){let j=z.removed[G],J=M.indexOf(j);J>=0&&(M[J]=null,E[J].disconnect(j))}for(let G=0;G<z.added.length;G++){let j=z.added[G],J=M.indexOf(j);if(J===-1){for(let Z=0;Z<E.length;Z++)if(Z>=M.length){M.push(j),J=Z;break}else if(M[Z]===null){M[Z]=j,J=Z;break}if(J===-1)break}let k=E[J];k&&k.connect(j)}}function V(z,G){G===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(G.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let G=z.near,j=z.far;x.texture!==null&&(x.depthNear>0&&(G=x.depthNear),x.depthFar>0&&(j=x.depthFar)),P.near=y.near=p.near=G,P.far=y.far=p.far=j,(N!==P.near||R!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,R=P.far),P.layers.mask=z.layers.mask|6,p.layers.mask=P.layers.mask&-5,y.layers.mask=P.layers.mask&-3;let J=z.parent,k=P.cameras;V(P,J);for(let Z=0;Z<k.length;Z++)V(k[Z],J);P.projectionMatrix.copy(p.projectionMatrix),P.projectionMatrixInverse.copy(p.projectionMatrixInverse),F===null&&z.isPerspectiveCamera&&(F={camera:z,fov:z.fov,zoom:z.zoom}),X(z,P,J)};function X(z,G,j){j===null?z.matrix.copy(G.matrixWorld):(z.matrix.copy(j.matrixWorld),z.matrix.invert(),z.matrix.multiply(G.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Aa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(z){return h[z]};let K=null;function O(z,G){if(f=G.getViewerPose(l||a),v=G,f!==null){let j=f.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let J=!1;j.length!==P.cameras.length&&(P.cameras.length=0,J=!0);for(let re=0;re<j.length;re++){let Y=j[re],se=null;if(m!==null)se=m.getViewport(Y);else{let ne=g.getViewSubImage(u,Y);se=ne.viewport,re===0&&(e.setRenderTargetTextures(w,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(w))}let Q=b[re];Q===void 0&&(Q=new qt,Q.layers.enable(re),Q.viewport=new Je,b[re]=Q),Q.matrix.fromArray(Y.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Y.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(se.x,se.y,se.width,se.height),re===0&&(P.matrix.copy(Q.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),J===!0&&P.cameras.push(Q)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){g=n.getBinding();let re=g.getDepthInformation(j[0]);re&&re.isValid&&re.texture&&x.init(re,s.renderState)}if(k&&k.includes("camera-access")&&T){e.state.unbindTexture(),g=n.getBinding();for(let re=0;re<j.length;re++){let Y=j[re].camera;if(Y){let se=h[Y];se||(se=new fr,h[Y]=se);let Q=g.getCameraImage(Y);se.sourceTexture=Q}}}}for(let j=0;j<E.length;j++){let J=M[j],k=E[j];J!==null&&k!==void 0&&k.update(J,G,l||a)}K&&K(z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),v=null}let D=new cf;D.setAnimationLoop(O),this.setAnimationLoop=function(z){K=z},this.dispose=function(){}}},pv=new vt,yf=new et;yf.set(-1,0,0,0,1,0,0,0,1);function mv(i,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function n(x,h){h.color.getRGB(x.fogColor.value,Lc(i)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,_,S,w){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),g(x,h)):h.isMeshPhongMaterial?(r(x,h),f(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),u(x,h),h.isMeshPhysicalMaterial&&m(x,h,w)):h.isMeshMatcapMaterial?(r(x,h),v(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),T(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&o(x,h)):h.isPointsMaterial?c(x,h,_,S):h.isSpriteMaterial?l(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===St&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===St&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let _=e.get(h),S=_.envMap,w=_.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(yf),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function o(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function c(x,h,_,S){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*_,x.scale.value=S*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function l(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function f(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function g(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function u(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function m(x,h,_){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===St&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,h){h.matcap&&(x.matcap.value=h.matcap)}function T(x,h){let _=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gv(i,e,t,n){let s={},r={};function a(_,S){let w=S.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,S){let w=s[_.id];w===void 0&&(v(_),w=c(_),s[_.id]=w,_.addEventListener("dispose",x));let E=S.program;n.updateUBOMapping(_,E);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let S=i.createBuffer(),w=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],w=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,d=w.length;M<d;M++){let A=w[M];if(Array.isArray(A))for(let F=0,p=A.length;F<p;F++)f(A[F],M,F,E);else f(A,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,S,w,E){if(u(_,S,w,E)===!0){let M=_.__offset,d=_.value;if(Array.isArray(d)){let A=0;for(let F=0;F<d.length;F++){let p=d[F],y=T(p,!0);g(p,_.__data,A),A+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function g(_,S,w){typeof _=="number"||typeof _=="boolean"?S[w]=_:_.isMatrix3?(S[w]=_.elements[0],S[w+1]=_.elements[1],S[w+2]=_.elements[2],S[w+3]=0,S[w+4]=_.elements[3],S[w+5]=_.elements[4],S[w+6]=_.elements[5],S[w+7]=0,S[w+8]=_.elements[6],S[w+9]=_.elements[7],S[w+10]=_.elements[8],S[w+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-w),w):_.toArray(S,w)}function u(_,S,w,E){let M=_.value,d=S+"_"+w;if(Array.isArray(M)){E[d]===void 0&&(E[d]=[]);let A=E[d],F=!1;for(let p=0;p<M.length;p++)m(M[p],A,p)===!0&&(F=!0);return F}return m(M,E,d)}function m(_,S,w){if(S[w]===void 0)return typeof _=="number"||typeof _=="boolean"?S[w]=_:ArrayBuffer.isView(_)?S[w]=_.slice():S[w]=_.clone(),!0;{let E=S[w];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function v(_){let S=_.uniforms,w=0,E=16;for(let d=0,A=S.length;d<A;d++){let F=Array.isArray(S[d])?S[d]:[S[d]];for(let p=0,y=F.length;p<y;p++){let b=F[p],P=Array.isArray(b.value)?b.value:[b.value],N=Array.isArray(S[d])||Array.isArray(b.value),R=w;for(let B=0,H=P.length;B<H;B++){let V=P[B],X=T(V,N),K=w%E,O=K%X.boundary,D=K+O;w+=O,D!==0&&E-D<X.storage&&(w+=E-D),B===0&&(R=w),w+=X.storage}let I=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new I((w-R)/Float32Array.BYTES_PER_ELEMENT),b.__offset=R}}let M=w%E;return M>0&&(w+=E-M),_.__size=w,_.__cache={},this}function T(_,S){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(_){let S=_.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:h}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function xv(){return Gn===null&&(Gn=new Ss(vv,16,16,Mi,Cn),Gn.name="DFG_LUT",Gn.minFilter=Qt,Gn.magFilter=Qt,Gn.wrapS=Nn,Gn.wrapT=Nn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Ho=class{constructor(e={}){let{canvas:t=Du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:m=cn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let T=m,x=new Set([io,no,to]),h=new Set([cn,Rn,Ps,ki,$a,eo]),_=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,d=[],A=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,y=!1,b=null,P=null,N=null,R=null;this._outputColorSpace=Ut;let I=0,B=0,H=null,V=-1,X=null,K=new Je,O=new Je,D=null,z=new st(0),G=0,j=t.width,J=t.height,k=1,Z=null,ie=null,re=new Je(0,0,j,J),Y=new Je(0,0,j,J),se=!1,Q=new Ni,ne=new Ca,fe=!1,xe=!1,ce=new vt,Se=new te,Me=new Je,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function ke(){return H===null?k:1}let W=n;function Ie(L,$){return t.getContext(L,$)}let oe,ye,me,Ge,Pe,Ee,U,C,ee,pe,he,be,Ae,de,ge,Re,ze,q,ve,we,Ce,Fe,Be;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),W===null){let $="webgl2";if(W=Ie($,L),W===null)throw Ie($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(L){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ze("WebGLRenderer: "+L.message),L}function Ke(){oe=new Cg(W),oe.init(),Ce=new uv(W,oe),ye=new xg(W,oe,e,Ce),me=new cv(W,oe),ye.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),P=W.createFramebuffer(),N=W.createFramebuffer(),R=W.createFramebuffer(),Ge=new Lg(W),Pe=new J1,Ee=new hv(W,oe,me,Pe,ye,Ce,Ge),U=new Rg(p),C=new I0(W),Fe=new gg(W,C),ee=new Pg(W,C,Ge,Fe),pe=new Fg(W,ee,C,Fe,Ge),q=new Dg(W,ye,Ee),ge=new yg(Pe),he=new Q1(p,U,oe,ye,Fe,ge),be=new mv(p,Pe),Ae=new K1,de=new iv(oe),ze=new mg(p,U,me,pe,v,c),Re=new lv(p,pe,ye),Be=new gv(W,Ge,ye,me),ve=new vg(W,oe,Ge),we=new Ig(W,oe,Ge),Ge.programs=he.programs,p.capabilities=ye,p.extensions=oe,p.properties=Pe,p.renderLists=Ae,p.shadowMap=Re,p.state=me,p.info=Ge}T!==cn&&(F=new Ng(T,t.width,t.height,o,s,r));let _e=new Kc(p,W);this.xr=_e,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let L=oe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=oe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L===void 0||L===k||(k=L,this.setSize(j,J,!1))},this.getSize=function(L){return L.set(j,J)},this.setSize=function(L,$,ue=!0){if(_e.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}j=L,J=$,t.width=Math.floor(L*k),t.height=Math.floor($*k),ue===!0&&(t.style.width=L+"px",t.style.height=$+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(j*k,J*k).floor()},this.setDrawingBufferSize=function(L,$,ue){j=L,J=$,k=ue,t.width=Math.floor(L*ue),t.height=Math.floor($*ue),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,L,$)},this.setEffects=function(L){if(T===cn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let $=0;$<L.length;$++)if(L[$].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(K)},this.getViewport=function(L){return L.copy(re)},this.setViewport=function(L,$,ue,ae){L.isVector4?re.set(L.x,L.y,L.z,L.w):re.set(L,$,ue,ae),me.viewport(K.copy(re).multiplyScalar(ke()).round())},this.getScissor=function(L){return L.copy(Y)},this.setScissor=function(L,$,ue,ae){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,$,ue,ae),me.scissor(O.copy(Y).multiplyScalar(ke()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(L){me.setScissorTest(se=L)},this.setOpaqueSort=function(L){Z=L},this.setTransparentSort=function(L){ie=L},this.getClearColor=function(L){return L.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,ue=!0){let ae=0;if(L){let le=!1;if(H!==null){let Le=H.texture.format;le=x.has(Le)}if(le){let Le=H.texture.type,Ve=h.has(Le),De=ze.getClearColor(),Ue=ze.getClearAlpha(),Qe=De.r,je=De.g,nt=De.b;Ve?(_[0]=Qe,_[1]=je,_[2]=nt,_[3]=Ue,W.clearBufferuiv(W.COLOR,0,_)):(S[0]=Qe,S[1]=je,S[2]=nt,S[3]=Ue,W.clearBufferiv(W.COLOR,0,S))}else ae|=W.COLOR_BUFFER_BIT}$&&(ae|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ae|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&W.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),b=L},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),F!==null&&F.dispose(),ze.dispose(),Ae.dispose(),de.dispose(),Ee.dispose(),Pe.dispose(),U.dispose(),pe.dispose(),ee.dispose(),Fe.dispose(),Be.dispose(),he.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",$i),_e.removeEventListener("sessionend",es),It.stop()};function tt(L){L.preventDefault(),Pc("WebGLRenderer: Context Lost."),y=!0}function qe(){Pc("WebGLRenderer: Context Restored."),y=!1;let L=Ge.autoReset,$=Re.enabled,ue=Re.autoUpdate,ae=Re.needsUpdate,le=Re.type;Ke(),Ge.autoReset=L,Re.enabled=$,Re.autoUpdate=ue,Re.needsUpdate=ae,Re.type=le}function Ne(L){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function We(L){let $=L.target;$.removeEventListener("dispose",We),ut($)}function ut(L){Jt(L),Pe.remove(L)}function Jt(L){let $=Pe.get(L).programs;$!==void 0&&($.forEach(function(ue){he.releaseProgram(ue)}),(L.isShaderMaterial||L.isNodeMaterial)&&he.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,ue,ae,le,Le){$===null&&($=Te);let Ve=le.isMesh&&le.matrixWorld.determinantAffine()<0,De=Ys(L,$,ue,ae,le);me.setMaterial(ae,Ve);let Ue=ue.index,Qe=1;if(ae.wireframe===!0){if(Ue=ee.getWireframeAttribute(ue),Ue===void 0)return;Qe=2}let je=ue.drawRange,nt=ue.attributes.position,Xe=je.start*Qe,rt=(je.start+je.count)*Qe;Le!==null&&(Xe=Math.max(Xe,Le.start*Qe),rt=Math.min(rt,(Le.start+Le.count)*Qe)),Ue!==null?(Xe=Math.max(Xe,0),rt=Math.min(rt,Ue.count)):nt!=null&&(Xe=Math.max(Xe,0),rt=Math.min(rt,nt.count));let At=rt-Xe;if(At<0||At===1/0)return;Fe.setup(le,ae,De,ue,Ue);let mt,xt=ve;if(Ue!==null&&(mt=C.get(Ue),xt=we,xt.setIndex(mt)),le.isMesh)ae.wireframe===!0?(me.setLineWidth(ae.wireframeLinewidth*ke()),xt.setMode(W.LINES)):xt.setMode(W.TRIANGLES);else if(le.isLine){let Ht=ae.linewidth;Ht===void 0&&(Ht=1),me.setLineWidth(Ht*ke()),le.isLineSegments?xt.setMode(W.LINES):le.isLineLoop?xt.setMode(W.LINE_LOOP):xt.setMode(W.LINE_STRIP)}else le.isPoints?xt.setMode(W.POINTS):le.isSprite&&xt.setMode(W.TRIANGLES);if(le.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))xt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Ht=le._multiDrawStarts,Ye=le._multiDrawCounts,Yt=le._multiDrawCount,pt=Ue?C.get(Ue).bytesPerElement:1,Ri=Pe.get(ae).currentProgram.getUniforms();for(let Gt=0;Gt<Yt;Gt++)Ri.setValue(W,"_gl_DrawID",Gt),xt.render(Ht[Gt]/pt,Ye[Gt])}else if(le.isInstancedMesh)xt.renderInstances(Xe,At,le.count);else if(ue.isInstancedBufferGeometry){let Ht=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ye=Math.min(ue.instanceCount,Ht);xt.renderInstances(Xe,At,Ye)}else xt.render(Xe,At)};function dt(L,$,ue,ae){b!==null&&L.isNodeMaterial&&b.setObject(ae,L),fe===!0&&ge.setState(L,ue,!1),L.transparent===!0&&L.side===Tt&&L.forceSinglePass===!1?(L.side=St,L.needsUpdate=!0,Ei(L,$,ae),L.side=yi,L.needsUpdate=!0,Ei(L,$,ae),L.side=Tt):Ei(L,$,ae)}this.compile=function(L,$,ue=null){ue===null&&(ue=L),b!==null&&b.renderStart(L,$,ue),M=de.get(ue),M.init($),A.push(M),ue.traverseVisible(function(le){le.isLight&&le.layers.test($.layers)&&(M.pushLight(le),le.castShadow&&M.pushShadow(le))}),L!==ue&&L.traverseVisible(function(le){le.isLight&&le.layers.test($.layers)&&(M.pushLight(le),le.castShadow&&M.pushShadow(le))}),M.setupLights(),b!==null&&b.updateLights(M.state.lightsArray),xe=this.localClippingEnabled,fe=ge.init(this.clippingPlanes,xe),fe===!0&&ge.setGlobalState(this.clippingPlanes,$),b!==null&&Re.render(M.state.shadowsArray,ue,$);let ae=new Set;return L.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Le=le.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){let De=Le[Ve];dt(De,ue,$,le),ae.add(De)}else dt(Le,ue,$,le),ae.add(Le)}),M=A.pop(),b!==null&&b.renderEnd(),ae},this.compileAsync=function(L,$,ue=null){let ae=this.compile(L,$,ue);return new Promise(le=>{function Le(){if(ae.forEach(function(Ve){let Ue=Pe.get(Ve).currentProgram;(Ue===void 0||Ue.isReady())&&ae.delete(Ve)}),ae.size===0){le(L);return}setTimeout(Le,10)}oe.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Si=null;function Zi(L){Si&&Si(L)}function $i(){It.stop()}function es(){It.start()}let It=new cf;It.setAnimationLoop(Zi),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(L){Si=L,_e.setAnimationLoop(L),L===null?It.stop():It.start()},_e.addEventListener("sessionstart",$i),_e.addEventListener("sessionend",es),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;b!==null&&b.renderStart(L,$);let ue=_e.enabled===!0&&_e.isPresenting===!0,ae=F!==null&&(H===null||ue)&&F.begin(p,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),L.isScene===!0&&L.onBeforeRender(p,L,$,H),M=de.get(L,A.length),M.init($),M.state.textureUnits=Ee.getTextureUnits(),A.push(M),ce.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ne.setFromArrayCamera($):Q.setFromProjectionMatrix(ce,xn,$.reversedDepth),xe=this.localClippingEnabled,fe=ge.init(this.clippingPlanes,xe),E=Ae.get(L,d.length),E.init(),d.push(E),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ve=p.xr.getDepthSensingMesh();Ve!==null&&tn(Ve,$,-1/0,p.sortObjects)}tn(L,$,0,p.sortObjects),E.finish(),b!==null&&b.updateLights(M.state.lightsArray),p.sortObjects===!0&&E.sort(Z,ie),He=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,He&&ze.addToRenderList(E,L),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ge.beginShadows();let le=M.state.shadowsArray;if(Re.render(le,L,$),fe===!0&&ge.endShadows(),(ae&&F.hasRenderPass())===!1){let Ve=E.opaque,De=E.transmissive;if(M.setupLights(),$.isArrayCamera){let Ue=$.cameras;if(De.length>0)for(let Qe=0,je=Ue.length;Qe<je;Qe++){let nt=Ue[Qe];ts(Ve,De,L,nt)}He&&ze.render(L);for(let Qe=0,je=Ue.length;Qe<je;Qe++){let nt=Ue[Qe];nn(E,L,nt,nt.viewport)}}else De.length>0&&ts(Ve,De,L,$),He&&ze.render(L),nn(E,L,$)}H!==null&&B===0&&(Ee.updateMultisampleRenderTarget(H),Ee.updateRenderTargetMipmap(H)),ae&&F.end(p),L.isScene===!0&&L.onAfterRender(p,L,$),Fe.resetDefaultState(),V=-1,X=null,A.pop(),A.length>0?(M=A[A.length-1],Ee.setTextureUnits(M.state.textureUnits),fe===!0&&ge.setGlobalState(p.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,b!==null&&b.renderEnd()};function tn(L,$,ue,ae){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let Ve=$.isArrayCamera?ne:Q;if(!L.frustumCulled||L.intersectsFrustum(Ve)){ae&&Me.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ce);let De=pe.update(L),Ue=L.material;Ue.visible&&E.push(L,De,Ue,ue,Me.z,null,$)}}else if(L.isMesh||L.isLine||L.isPoints){let Ve=$.isArrayCamera?ne:Q;if(!L.frustumCulled||L.intersectsFrustum(Ve)){let De=pe.update(L),Ue=L.material;if(ae&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Me.copy(L.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Me.copy(De.boundingSphere.center)),Me.applyMatrix4(L.matrixWorld).applyMatrix4(ce)),Array.isArray(Ue)){let Qe=De.groups;for(let je=0,nt=Qe.length;je<nt;je++){let Xe=Qe[je],rt=Ue[Xe.materialIndex];rt&&rt.visible&&E.push(L,De,rt,ue,Me.z,Xe,$)}}else Ue.visible&&E.push(L,De,Ue,ue,Me.z,null,$)}}}let Le=L.children;for(let Ve=0,De=Le.length;Ve<De;Ve++)tn(Le[Ve],$,ue,ae)}function nn(L,$,ue,ae){let{opaque:le,transmissive:Le,transparent:Ve}=L;M.setupLightsView(ue),fe===!0&&ge.setGlobalState(p.clippingPlanes,ue),ae&&me.viewport(K.copy(ae)),le.length>0&&li(le,$,ue),Le.length>0&&li(Le,$,ue),Ve.length>0&&li(Ve,$,ue),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ts(L,$,ue,ae){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ae.id]===void 0){let Xe=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ae.id]=new an(1,1,{generateMipmaps:!0,type:Xe?Cn:cn,minFilter:ii,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Le=M.state.transmissionRenderTarget[ae.id],Ve=ae.viewport||K;Le.setSize(Ve.z*p.transmissionResolutionScale,Ve.w*p.transmissionResolutionScale);let De=p.getRenderTarget(),Ue=p.getActiveCubeFace(),Qe=p.getActiveMipmapLevel();p.setRenderTarget(Le),p.getClearColor(z),G=p.getClearAlpha(),G<1&&p.setClearColor(16777215,.5),p.clear(),He&&ze.render(ue);let je=p.toneMapping;p.toneMapping=kn;let nt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),M.setupLightsView(ae),fe===!0&&ge.setGlobalState(p.clippingPlanes,ae),li(L,ue,ae),Ee.updateMultisampleRenderTarget(Le),Ee.updateRenderTargetMipmap(Le),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let rt=0,At=$.length;rt<At;rt++){let mt=$[rt],{object:xt,geometry:Ht,material:Ye,group:Yt}=mt;if(Ye.side===Tt&&xt.layers.test(ae.layers)){let pt=Ye.side;Ye.side=St,Ye.needsUpdate=!0,pn(xt,ue,ae,Ht,Ye,Yt),Ye.side=pt,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ee.updateMultisampleRenderTarget(Le),Ee.updateRenderTargetMipmap(Le))}p.setRenderTarget(De,Ue,Qe),p.setClearColor(z,G),nt!==void 0&&(ae.viewport=nt),p.toneMapping=je}function li(L,$,ue){let ae=$.isScene===!0?$.overrideMaterial:null;for(let le=0,Le=L.length;le<Le;le++){let Ve=L[le],{object:De,geometry:Ue,group:Qe}=Ve,je=Ve.material;je.allowOverride===!0&&ae!==null&&(je=ae),De.layers.test(ue.layers)&&pn(De,$,ue,Ue,je,Qe)}}function pn(L,$,ue,ae,le,Le){b!==null&&le.isNodeMaterial&&b.setObject(L,le),L.onBeforeRender(p,$,ue,ae,le,Le),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(p,$,ue,ae,L,Le),le.transparent===!0&&le.side===Tt&&le.forceSinglePass===!1?(le.side=St,le.needsUpdate=!0,p.renderBufferDirect(ue,$,ae,le,L,Le),le.side=yi,le.needsUpdate=!0,p.renderBufferDirect(ue,$,ae,le,L,Le),le.side=Tt):p.renderBufferDirect(ue,$,ae,le,L,Le),L.onAfterRender(p,$,ue,ae,le,Le)}function Ti(L){let $=0;for(let ue of L)ue.texture!==null&&$++;return $}function Ei(L,$,ue){$.isScene!==!0&&($=Te);let ae=Pe.get(L),le=M.state.lights,Le=M.state.shadowsArray,Ve=le.state.version,De=he.getParameters(L,le.state,Le,$,ue,M.state.lightProbeGridArray),Ue=he.getProgramCacheKey(De),Qe=ae.programs;ae.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,ae.fog=$.fog;let je=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ae.envMap=U.get(L.envMap||ae.environment,je),ae.envMapRotation=ae.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,Qe===void 0&&(L.addEventListener("dispose",We),Qe=new Map,ae.programs=Qe,ae.programVariants=new Map);let nt=Qe.get(Ue);if(nt!==void 0){if(ae.currentProgram===nt&&ae.lightsStateVersion===Ve)return ns(L,De),nt}else De.uniforms=he.getUniforms(L),b!==null&&L.isNodeMaterial&&b.build(L,ue,De),L.onBeforeCompile(De,p),nt=he.acquireProgram(De,Ue),Qe.set(Ue,nt),ae.uniforms=De.uniforms;let Xe=ae.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xe.clippingPlanes=ge.uniform),ns(L,De),ae.needsLights=kr(L),ae.lightsStateVersion=Ve,ae.needsLights&&(Xe.ambientLightColor.value=le.state.ambient,Xe.sunLights.value=le.state.sun,Xe.sunLightShadows.value=le.state.sunShadow,Xe.directionalLights.value=le.state.directional,Xe.directionalLightShadows.value=le.state.directionalShadow,Xe.spotLights.value=le.state.spot,Xe.spotLightShadows.value=le.state.spotShadow,Xe.rectAreaLights.value=le.state.rectArea,Xe.ltc_1.value=le.state.rectAreaLTC1,Xe.ltc_2.value=le.state.rectAreaLTC2,Xe.pointLights.value=le.state.point,Xe.pointLightShadows.value=le.state.pointShadow,Xe.hemisphereLights.value=le.state.hemi,Xe.sunShadowMatrix.value=le.state.sunShadowMatrix,Xe.sunShadowCascade.value=le.state.sunShadowCascade,Xe.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Xe.spotLightMatrix.value=le.state.spotLightMatrix,Xe.spotLightMap.value=le.state.spotLightMap,Xe.pointShadowMatrix.value=le.state.pointShadowMatrix),ae.numLightProbeGrids=Ti(M.state.lightProbeGridArray),ae.currentProgram=nt,ae.uniformsList=null,nt}function Xs(L,$,ue,ae,le){let Le=Pe.get(L),Ve=Le.currentProgram.id+","+ae+","+le,De=Le.programVariants.get(Ve);return De===void 0?(De=Ei(L,$,ue),Le.programVariants.set(Ve,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=ae,Le.toneMapping=le),De}function Qn(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=Is.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function ns(L,$){let ue=Pe.get(L);ue.outputColorSpace=$.outputColorSpace,ue.batching=$.batching,ue.batchingColor=$.batchingColor,ue.instancing=$.instancing,ue.instancingColor=$.instancingColor,ue.instancingMorph=$.instancingMorph,ue.skinning=$.skinning,ue.morphTargets=$.morphTargets,ue.morphNormals=$.morphNormals,ue.morphColors=$.morphColors,ue.morphTargetsCount=$.morphTargetsCount,ue.numClippingPlanes=$.numClippingPlanes,ue.numIntersection=$.numClipIntersection,ue.vertexAlphas=$.vertexAlphas,ue.vertexTangents=$.vertexTangents,ue.toneMapping=$.toneMapping}function Ys(L,$,ue,ae,le){$.isScene!==!0&&($=Te),Ee.resetTextureUnits();let Le=$.fog,Ve=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?$.environment:null,De=H===null?p.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ct.workingColorSpace,Ue=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Qe=U.get(ae.envMap||Ve,Ue),je=ae.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,nt=!!ue.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Xe=!!ue.morphAttributes.position,rt=!!ue.morphAttributes.normal,At=!!ue.morphAttributes.color,mt=kn;ae.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(mt=p.toneMapping);let xt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ht=xt!==void 0?xt.length:0,Ye=Pe.get(ae),Yt=M.state.lights;if(fe===!0&&(xe===!0||L!==X)){let yt=L===X&&ae.id===V;ge.setState(ae,L,yt)}let pt=!1,Ri=!1;ae.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Yt.state.version||le.isBatchedMesh&&Ye.batching===!1||!le.isBatchedMesh&&Ye.batching===!0||le.isBatchedMesh&&Ye.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Ye.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Ye.instancing===!1||!le.isInstancedMesh&&Ye.instancing===!0||le.isSkinnedMesh&&Ye.skinning===!1||!le.isSkinnedMesh&&Ye.skinning===!0||le.isInstancedMesh&&Ye.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ye.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ye.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ye.instancingMorph===!1&&le.morphTexture!==null||Ye.envMap!==Qe||ae.fog===!0&&Ye.fog!==Le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ge.numPlanes||Ye.numIntersection!==ge.numIntersection)||Ye.vertexAlphas!==je||Ye.vertexTangents!==nt||Ye.morphTargets!==Xe||Ye.morphNormals!==rt||Ye.morphColors!==At||Ye.morphTargetsCount!==Ht||Ye.numLightProbeGrids!==Ti(M.state.lightProbeGridArray)?pt=!0:(Ye.outputColorSpace!==De||Ye.toneMapping!==mt)&&(Ri=!0):(pt=!0,Ye.__version=ae.version);let Gt=Ye.currentProgram;(pt===!0||Ri===!0)&&(Gt=Ri===!0?Xs(ae,$,le,De,mt):Ei(ae,$,le),b&&ae.isNodeMaterial&&b.onUpdateProgram(ae,Gt,Ye));let Hr=!1,ci=!1,Ci=!1,ft=Gt.getUniforms(),Bt=Ye.uniforms;if(me.useProgram(Gt.program)&&(Hr=!0,ci=!0,Ci=!0),ae.id!==V&&(V=ae.id,ci=!0),Hr||X!==L){me.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ft.setValue(W,"projectionMatrix",L.projectionMatrix),ft.setValue(W,"viewMatrix",L.matrixWorldInverse);let Lt=ft.map.cameraPosition;Lt!==void 0&&Lt.setValue(W,Se.setFromMatrixPosition(L.matrixWorld)),ye.logarithmicDepthBuffer&&ft.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&ft.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),X!==L&&(X=L,ci=!0,Ci=!0)}if(Ye.needsLights&&(Yt.state.sunShadowMap.length>0&&ft.setValue(W,"sunShadowMap",Yt.state.sunShadowMap,Ee),Yt.state.directionalShadowMap.length>0&&ft.setValue(W,"directionalShadowMap",Yt.state.directionalShadowMap,Ee),Yt.state.spotShadowMap.length>0&&ft.setValue(W,"spotShadowMap",Yt.state.spotShadowMap,Ee),Yt.state.pointShadowMap.length>0&&ft.setValue(W,"pointShadowMap",Yt.state.pointShadowMap,Ee)),le.isSkinnedMesh){ft.setOptional(W,le,"bindMatrix"),ft.setOptional(W,le,"bindMatrixInverse");let yt=le.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),ft.setValue(W,"boneTexture",yt.boneTexture,Ee))}le.isBatchedMesh&&(ft.setOptional(W,le,"batchingTexture"),ft.setValue(W,"batchingTexture",le._matricesTexture,Ee),ft.setOptional(W,le,"batchingIdTexture"),ft.setValue(W,"batchingIdTexture",le._indirectTexture,Ee),ft.setOptional(W,le,"batchingColorTexture"),le._colorsTexture!==null&&ft.setValue(W,"batchingColorTexture",le._colorsTexture,Ee));let bn=ue.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&q.update(le,ue,Gt),(ci||Ye.receiveShadow!==le.receiveShadow)&&(Ye.receiveShadow=le.receiveShadow,ft.setValue(W,"receiveShadow",le.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&$.environment!==null&&(Bt.envMapIntensity.value=$.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=xv()),ci){if(ft.setValue(W,"toneMappingExposure",p.toneMappingExposure),Ye.needsLights&&is(Bt,Ci),Le&&ae.fog===!0&&be.refreshFogUniforms(Bt,Le),be.refreshMaterialUniforms(Bt,ae,k,J,M.state.transmissionRenderTarget[L.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let yt=w,Lt=0;for(let Dn of M.state.lightProbeGridArray)Dn.texture!==null&&(yt.textures[Lt]=Dn.texture,yt.min[Lt]=Dn.boundingBox.min,yt.max[Lt]=Dn.boundingBox.max,yt.resolution[Lt]=Dn.resolution,yt.intensity[Lt]=Dn.intensity,Lt++);for(let Dn in yt)yt[Dn].length=Lt;Bt.probesSH.value=yt.textures,Bt.probesMin.value=yt.min,Bt.probesMax.value=yt.max,Bt.probesResolution.value=yt.resolution,Bt.probesIntensity.value=yt.intensity}Is.upload(W,Qn(Ye),Bt,Ee)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Is.upload(W,Qn(Ye),Bt,Ee),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&ft.setValue(W,"center",le.center),ft.setValue(W,"modelViewMatrix",le.modelViewMatrix),ft.setValue(W,"normalMatrix",le.normalMatrix),ft.setValue(W,"modelMatrix",le.matrixWorld),ae.uniformsGroups!==void 0){let yt=ae.uniformsGroups;for(let Lt=0,Dn=yt.length;Lt<Dn;Lt++){let Lh=yt[Lt];Be.update(Lh,Gt),Be.bind(Lh,Gt)}}return Gt}function is(L,$){L.ambientLightColor.needsUpdate=$,L.sunLights.needsUpdate=$,L.sunLightShadows.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function kr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,$,ue){let ae=Pe.get(L);ae.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Pe.get(L.texture).__webglTexture=$,Pe.get(L.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ue,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let ue=Pe.get(L);ue.__webglFramebuffer=$,ue.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,ue=0){H=L,I=$,B=ue;let ae=null,le=!1,Le=!1;if(L){let De=Pe.get(L);if(De.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(W.FRAMEBUFFER,De.__webglFramebuffer),K.copy(L.viewport),O.copy(L.scissor),D=L.scissorTest,me.viewport(K),me.scissor(O),me.setScissorTest(D),V=-1;return}else if(De.__webglFramebuffer===void 0)Ee.setupRenderTarget(L);else if(De.__hasExternalTextures)Ee.rebindTextures(L,Pe.get(L.texture).__webglTexture,Pe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let je=L.depthTexture;if(De.__boundDepthTexture!==je){if(je!==null&&Pe.has(je)&&(L.width!==je.image.width||L.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(L)}}let Ue=L.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);let Qe=Pe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?ae=Qe[$][ue]:ae=Qe[$],le=!0):L.samples>0&&Ee.useMultisampledRTT(L)===!1?ae=Pe.get(L).__webglMultisampledFramebuffer:Array.isArray(Qe)?ae=Qe[ue]:ae=Qe,K.copy(L.viewport),O.copy(L.scissor),D=L.scissorTest}else K.copy(re).multiplyScalar(k).round(),O.copy(Y).multiplyScalar(k).round(),D=se;if(ue!==0&&(ae=P),me.bindFramebuffer(W.FRAMEBUFFER,ae)&&me.drawBuffers(L,ae),me.viewport(K),me.scissor(O),me.setScissorTest(D),le){let De=Pe.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+$,De.__webglTexture,ue)}else if(Le){let De=$;for(let Ue=0;Ue<L.textures.length;Ue++){let Qe=Pe.get(L.textures[Ue]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ue,Qe.__webglTexture,ue,De)}}else if(L!==null&&ue!==0){let De=Pe.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,ue)}V=-1};function Rt(L){let $=Pe.get(L);return($.__readFormat!==L.format||$.__readType!==L.type)&&($.__readFormat=L.format,$.__readType=L.type,$.__formatReadable=ye.textureFormatReadable(L.format),$.__typeReadable=ye.textureTypeReadable(L.type)),$}this.readRenderTargetPixels=function(L,$,ue,ae,le,Le,Ve,De=0){if(!(L&&L.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Pe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Qe=me.getBoundFramebuffer(W.READ_FRAMEBUFFER);me.bindFramebuffer(W.READ_FRAMEBUFFER,Ue);try{let je=L.textures[De],nt=je.format,Xe=je.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);let rt=Rt(je);if(rt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-ae&&ue>=0&&ue<=L.height-le&&W.readPixels($,ue,ae,le,Ce.convert(nt),Ce.convert(Xe),Le)}finally{me.bindFramebuffer(W.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(L,$,ue,ae,le,Le,Ve,De=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Pe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if($>=0&&$<=L.width-ae&&ue>=0&&ue<=L.height-le){let Qe=me.getBoundFramebuffer(W.READ_FRAMEBUFFER);me.bindFramebuffer(W.READ_FRAMEBUFFER,Ue);let je=L.textures[De],nt=je.format,Xe=je.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);let rt=Rt(je);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,At),W.bufferData(W.PIXEL_PACK_BUFFER,Le.byteLength,W.STREAM_READ),W.readPixels($,ue,ae,le,Ce.convert(nt),Ce.convert(Xe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(W.READ_FRAMEBUFFER,Qe);let mt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Bu(W,mt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,At),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Le),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(At),W.deleteSync(mt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,ue=0){let ae=Math.pow(2,-ue),le=Math.floor(L.image.width*ae),Le=Math.floor(L.image.height*ae),Ve=$!==null?$.x:0,De=$!==null?$.y:0;Ee.setTexture2D(L,0),me.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ue,0,0,Ve,De,le,Le),me.unbindTexture()},this.copyTextureToTexture=function(L,$,ue=null,ae=null,le=0,Le=0){let Ve,De,Ue,Qe,je,nt,Xe,rt,At,mt=L.isCompressedTexture?L.mipmaps[Le]:L.image;if(ue!==null)Ve=ue.max.x-ue.min.x,De=ue.max.y-ue.min.y,Ue=ue.isBox3?ue.max.z-ue.min.z:1,Qe=ue.min.x,je=ue.min.y,nt=ue.isBox3?ue.min.z:0;else{let ft=Math.pow(2,-le);Ve=Math.floor(L.width*ft),De=Math.floor(L.height*ft),L.isDataArrayTexture?Ue=mt.depth:L.isData3DTexture?Ue=Math.floor(mt.depth*ft):Ue=1,Qe=0,je=0,nt=0}ae!==null?(Xe=ae.x,rt=ae.y,At=ae.z):(Xe=0,rt=0,At=0);let xt=Ce.convert($.format),Ht=Ce.convert($.type),Ye;$.isData3DTexture?(Ee.setTexture3D($,0),Ye=W.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ee.setTexture2DArray($,0),Ye=W.TEXTURE_2D_ARRAY):(Ee.setTexture2D($,0),Ye=W.TEXTURE_2D),me.activeTexture(W.TEXTURE0),me.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),me.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),me.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment);let Yt=me.getParameter(W.UNPACK_ROW_LENGTH),pt=me.getParameter(W.UNPACK_IMAGE_HEIGHT),Ri=me.getParameter(W.UNPACK_SKIP_PIXELS),Gt=me.getParameter(W.UNPACK_SKIP_ROWS),Hr=me.getParameter(W.UNPACK_SKIP_IMAGES);me.pixelStorei(W.UNPACK_ROW_LENGTH,mt.width),me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,mt.height),me.pixelStorei(W.UNPACK_SKIP_PIXELS,Qe),me.pixelStorei(W.UNPACK_SKIP_ROWS,je),me.pixelStorei(W.UNPACK_SKIP_IMAGES,nt);let ci=L.isDataArrayTexture||L.isData3DTexture,Ci=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let ft=Pe.get(L),Bt=Pe.get($),bn=Pe.get(ft.__renderTarget),yt=Pe.get(Bt.__renderTarget);me.bindFramebuffer(W.READ_FRAMEBUFFER,bn.__webglFramebuffer),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Lt=0;Lt<Ue;Lt++)ci&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Pe.get(L).__webglTexture,le,nt+Lt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Pe.get($).__webglTexture,Le,At+Lt)),W.blitFramebuffer(Qe,je,Qe+Ve,je+De,Xe,rt,Xe+Ve,rt+De,W.DEPTH_BUFFER_BIT,W.NEAREST);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(le!==0||L.isRenderTargetTexture||Pe.has(L)){let ft=Pe.get(L),Bt=Pe.get($);me.bindFramebuffer(W.READ_FRAMEBUFFER,N),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,R);for(let bn=0;bn<Ue;bn++)ci?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.__webglTexture,le,nt+bn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ft.__webglTexture,le),Ci?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.__webglTexture,Le,At+bn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Bt.__webglTexture,Le),le!==0?W.blitFramebuffer(Qe,je,Qe+Ve,je+De,Xe,rt,Xe+Ve,rt+De,W.COLOR_BUFFER_BIT,W.NEAREST):Ci?W.copyTexSubImage3D(Ye,Le,Xe,rt,At+bn,Qe,je,Ve,De):W.copyTexSubImage2D(Ye,Le,Xe,rt,Qe,je,Ve,De);me.bindFramebuffer(W.READ_FRAMEBUFFER,null),me.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ci?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(Ye,Le,Xe,rt,At,Ve,De,Ue,xt,Ht,mt.data):$.isCompressedArrayTexture?W.compressedTexSubImage3D(Ye,Le,Xe,rt,At,mt.width,mt.height,Ue,xt,mt.data):W.texSubImage3D(Ye,Le,Xe,rt,At,Ve,De,Ue,xt,Ht,mt):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Le,Xe,rt,Ve,De,xt,Ht,mt.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Le,Xe,rt,mt.width,mt.height,xt,mt.data):W.texSubImage2D(W.TEXTURE_2D,Le,Xe,rt,Ve,De,xt,Ht,mt);me.pixelStorei(W.UNPACK_ROW_LENGTH,Yt),me.pixelStorei(W.UNPACK_IMAGE_HEIGHT,pt),me.pixelStorei(W.UNPACK_SKIP_PIXELS,Ri),me.pixelStorei(W.UNPACK_SKIP_ROWS,Gt),me.pixelStorei(W.UNPACK_SKIP_IMAGES,Hr),Le===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&W.generateMipmap(Ye),me.unbindTexture()},this.initRenderTarget=function(L){Pe.get(L).__webglFramebuffer===void 0&&Ee.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ee.setTextureCube(L,0):L.isData3DTexture?Ee.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ee.setTexture2DArray(L,0):Ee.setTexture2D(L,0),me.unbindTexture()},this.resetState=function(){I=0,B=0,H=null,me.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Fs=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Cr=(i,e,t)=>({value:new te(i,e,t)}),_f=new Ss(new Uint8Array([255,255,255,255]),1,1);_f.needsUpdate=!0;var Mf={uT:{value:0},uRes:{value:new it(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new st},uTop:{value:new st},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Cr(.4,.8,.45),uSunC:Cr(.6,.6,.6),uSkyC:Cr(.5,.5,.5),uGndC:Cr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new Je(0,-999,0,0))},uLampC:Cr(1,.72,.4),uSh:{value:_f},uShM:{value:new vt},uShOn:{value:0}},Gi=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var Nt=Mf;var yv="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var _v=()=>new bt({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Mf),side:Tt,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${yv}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Fs?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var Wo=class{constructor(e){this.max=e;let t=this.geo=new mr;t.setAttribute("position",new Kt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new lr(new Float32Array(e*s),s);r.setUsage(Rc),t.setAttribute(n,r)}this.mesh=new Mt(t,_v()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(e,t,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(e,r*3),a.iB.array.set(t,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(e,t,n,s){for(let r=0;r<e.length-(n?0:1);r++)this.line(e[r],e[(r+1)%e.length],t,s)}end(){this.geo.instanceCount=this.n;for(let e of["iA","iB","iC","iG"])this.geo.attributes[e].needsUpdate=!0}};var Xb=gn(Yo()),Yb=gn(bf()),qb=gn(Af()),Qb=gn(wf()),Jb=gn(Sf()),jb=gn(Tf()),Kb=gn(Ef());var $o=i=>new te(i[0],i[1],i[2]),un=(i,e,t,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new vt().makeBasis(o,c,new te().crossVectors(o,c))};return new yn().setFromRotationMatrix(s($o(t),$o(n)).multiply(s($o(i),$o(e)).transpose()))};function Rf(i){let e=i.humanoid,t=_=>e.getNormalizedBoneNode(_),n=_=>e.getRawBoneNode(_),s=_=>_.getWorldPosition(new te);i.scene.updateMatrixWorld(!0);let r={};for(let _ of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[_]=s(n(_));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=t("hips").position.clone(),c={},l=(_,S,w)=>{c[_]=S;let E=t(_);E&&E.quaternion.copy(w?c[w].clone().invert().multiply(S):S)},f=[1,0,0],g=[0,1,0],u=[0,0,1],m=_=>_.map(S=>-S),v=(_,S,w)=>_.map((E,M)=>E+(S[M]-E)*w),T=(_,S)=>_.map((w,E)=>w-S[E]),x=(_,S)=>[_[1]*S[2]-_[2]*S[1],_[2]*S[0]-_[0]*S[2],_[0]*S[1]-_[1]*S[0]];function h(_,S){l("hips",un(g,f,_.up,_.left)),l("spine",un(g,f,v(_.up,_.cu,.4),v(_.left,_.cl,.35)),"hips"),l("chest",un(g,f,v(_.up,_.cu,.8),v(_.left,_.cl,.7)),"spine"),l("upperChest",un(g,f,_.cu,_.cl),"chest");let w=x(_.hu,_.hf);l("neck",un(g,f,v(_.cu,_.hu,.5),v(_.cl,w,.5)),"upperChest"),l("head",un(g,f,_.hu,w),"neck");for(let[M,d,A]of[["left","L",1],["right","R",-1]]){let F=T(_["kn"+d],_["hi"+d]),p=T(_["an"+d],_["kn"+d]),y=_.left,b=m(g);l(M+"UpperLeg",un(b,f,F,y),"hips"),l(M+"LowerLeg",un(b,f,p,y),M+"UpperLeg"),l(M+"Foot",un(u,g,_["fw"+d],m(_["so"+d])),M+"LowerLeg"),l(M+"Toes",un(u,g,_["tw"+d],v(m(_["so"+d]),g,.2)),M+"Foot");let P=T(_["el"+d],_["sh"+d]),N=_["fd"+d],R=[A,0,0],I=[0,-A,0],B=x(P,N);Math.hypot(...B)<.04&&(B=x(P,_.cf));let H=Math.max(0,P[1]/.25+.2)*.45,V=T(_["sh"+d],_.che),X=V[0]*_.cf[0]+V[1]*_.cf[1]+V[2]*_.cf[2],K=v(v(_.cl.map(j=>j*A),_.cu,H-.06+(S.br||0)*.1),_.cf,X*3.2);l(M+"Shoulder",un(R,u,K,_.cf),"upperChest"),l(M+"UpperArm",un(R,I,P,B),M+"Shoulder"),l(M+"LowerArm",un(R,I,N,B),M+"UpperArm"),l(M+"Hand",c[M+"LowerArm"].clone(),M+"LowerArm");let O=S.open?.12:1;for(let j of["Index","Middle","Ring","Little"])for(let[J,k]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let Z=t(M+j+J);Z&&Z.rotation.set(0,0,-A*k*O)}let D=t(M+"ThumbMetacarpal"),z=t(M+"ThumbProximal"),G=t(M+"ThumbDistal");D&&D.rotation.set(0,A*.35*O,-A*.25*O),z&&z.rotation.set(0,A*.55*O,0),G&&G.rotation.set(0,A*.6*O,0)}let E=((_.hiL[1]+_.hiR[1])/2-.07)*a+r.leftFoot.y;t("hips").position.set(o.x+_.pel[0]*a,o.y+E-r.leftUpperLeg.y,o.z+_.pel[2]*a)}return{N:t,RAW:n,wp:s,rest:r,legS:a,pose:h}}var Cf=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};var Mv=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],bv=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Av=(i,e)=>{let t=0;for(let[n,s,r,a,o,c]of Mv){let l=Math.abs(e-n);l>180&&(l=360-l),t+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return t};var Pf=(i,e,t)=>{if(e<.1||e>.63)return 0;let n=Av(e,Math.atan2(Math.abs(i)-.077,t-bv(e))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*Cf(.16,.26,e)*(1-Cf(.56,.63,e))};var Zc=Math.PI/2,In=(i,e,t)=>Math.max(e,Math.min(t,i)),Vi=(i,e,t)=>(t=In((t-i)/(e-i),0,1),t*t*(3-2*t)),tl=(i,e)=>Math.exp(-i*i/(2*e*e)),ri=(i,e,t,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],f=Math.hypot(c,l)||1e-9,g=e[0]-i[0],u=e[1]-i[1],m=Math.hypot(g,u),v=Math.acos(In((c*g+l*u)/(f*m),-1,1))*57.3;if(v>=n||f>=m*s)return[0,0,0];let T=Math.cos(v/n*Zc)**2,x=T*(f<m?Math.sin(f/m*Zc)**1.5:Math.cos((f-m)/(m*(s-1))*Zc)**1.2)*t*.001;return[-c/f*x,-l/f*x,f<m?r*.001*T*Math.sin(f/m*Math.PI):0]},Zt=(i,e,t,n)=>(s,r)=>{let a=tl(s-i[0],e)*tl(r-i[1],t)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},bi=(...i)=>(e,t)=>{let n=[0,0,0];for(let s of i){let r=s(e,t);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},wv={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},oi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],el=oi.length,ai=Object.fromEntries(oi.map((i,e)=>[i,e])),$c=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Sv=([i,e,t,n,s,r,a,o,c,l])=>{let f=Math.min(12.5,s*1e3),g=v=>1+s*1.6/Math.hypot(s-v[0],r-v[1]),u=[.06,e-.016],m=[.058,r+.002];return{frontM:ri([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:ri([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:bi(ri([.002,o-.02],[a+.01,o],5.2,42,1.55),Zt([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:bi(ri([.002,e-.012],[a*.55,o-.006],3.2,34,1.5),Zt([.004,e+.006],.006,.006,[0,0,.8])),palp:bi(Zt([i,e-n*.95],t*.75,n*.62,[0,2.2,0]),Zt([i,e+n*1.05],t*.8,n*.55,[0,-1.5,0])),orb:bi(Zt([i+.004,e-n-.014],.02,.0105,[-.3,3.6,1.6]),Zt([i,e-n*.95],t*.8,n*.6,[0,1.8,0]),Zt([i+t*1.15,e+.004],.01,.014,[-1.6,.2,.4]),Zt([c,l],.014,.008,[-.4,-1,0])),lev:Zt([i,e+n],t*.85,n*.55,[0,2.8,0]),zyg:bi(ri(u,[s,r],f*.62,40,g(u),1.2),Zt([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:bi(ri([.02,e-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),Zt([.01,1.409],.006,.007,[1,1.6,.3])),ris:ri(m,[s,r],f*.42,30,g([.058,r])),dep:ri([s+.012,r-.034],[s,r],f*.36,24,1.25),depL:ri([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:bi(Zt([0,r-.02],.012,.008,[0,3.4,1]),Zt([0,r-.004],.01,.004,[0,1.3,.6])),oris:(v,T)=>{let x=1-Vi(.012,.03,Math.hypot(v,(T-r)*1.6));return[-v*.3*x,-(T-r)*.18*x,1.6*.001*x*tl(v,.012)]},mass:bi(Zt([.052,r+.004],.01,.014,[1.3,.2,.6]),(v,T)=>{let x=(1-Vi(.01,.022,Math.abs(v)))*tl(T-r,.007);return[0,-(T-r)*.38*x,-.4*.001*x]}),jaw:(v,T)=>{let x=Vi(r-.002,r-.03,T)*(1-Vi(.045,.07,Math.abs(v)));return[0,-6*.001*x,-1.2*.001*x]}}},Tv={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Ev(i,e){let t=1-In(i.mouth*1.6,0,1),n=Math.max(Vi(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);e.fill(0);let r=(a,o)=>{e[ai[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*t)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*t),r("oris",.3*n*t),r("jaw",In(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),e}var Pr=(i,e,t,n,s)=>Math.abs(i[e*3]-t)+Math.abs(i[e*3+1]-n)+Math.abs(i[e*3+2]-s)<9;function If(i,e,t){let n=wv[i.id],s=Tv[i.id];if(!n)return null;let r=i.n,a=e.attributes.position.array,o=e.attributes.normal.array,c=e.attributes.shade.array,l=e.attributes.si.array,f=e.attributes.mb.array,g=e.attributes.ma.array,u=e.attributes.sway.array,m=[],v=[];for(let J=0;J<r;J++){if(l[J*4]!==5||u[J])continue;let k=Pr(c,J,255,210,200)?0:Pr(c,J,220,211,220)?1:Pr(c,J,255,255,255)?2:Pr(c,J,200,154,154)?3:Pr(c,J,240,232,232)?4:-1;k>=0&&(m.push(J),v.push(k))}let T=m.length;if(!T)return null;let x=(J,k)=>i.lo[k]+a[J*3+k]/65535*(i.hi[k]-i.lo[k]),h=m.map(J=>x(J,0)),_=m.map(J=>x(J,1)),S=m.map(J=>x(J,2)),w=[];for(let J=0;J<T;J++)!v[J]&&S[J]>-.02&&o[m[J]*3+2]>20&&w.push(J);let E=(J,k)=>{let Z=0,ie=0;for(let re of w){let Y=(h[re]-J)**2+(_[re]-k)**2+4e-6,se=1/(Y*Y);Z+=se*S[re],ie+=se}return Z/ie},M=.004,d=Sv(n),A=oi.map(()=>[]);for(let J=0;J<T;J++){let k=h[J],Z=_[J],ie=S[J];if(ie<-.045||v[J]===4)continue;let re=Vi(-.045,-.01,ie),Y=null,se=0;oi.forEach((Q,ne)=>{if(!(v[J]===1&&Q!=="palp"&&Q!=="orb"&&Q!=="lev"))for(let fe of[1,-1]){let xe=Vi(-.004,.004,fe*k)*re;if(!xe)continue;let ce=d[Q](fe*k,Z),Se=ce[0]*fe*xe*$c[ne],Me=ce[1]*xe*$c[ne];Math.abs(Se)+Math.abs(Me)+Math.abs(ce[2])<2e-5||(Y===null&&(Y=ie>0?(E(k+M,Z)-E(k-M,Z))/(2*M):0,se=ie>0?(E(k,Z+M)-E(k,Z-M))/(2*M):0),A[ne].push(J,fe>0?0:1,Se,Me,ce[2]*xe*$c[ne]+In(Y,-1.5,1.5)*Se+In(se,-1.5,1.5)*Me))}})}let F=A.map(J=>Float32Array.from(J)),p=new Float32Array(T*3),y=new Float32Array(T*3);m.forEach((J,k)=>{for(let Z=0;Z<3;Z++)p[k*3+Z]=f[J*3+Z]/127*i.mo,y[k*3+Z]=g[J*3+Z]/127*i.mo});let b=new t(new Float32Array(r*3),3);b.setUsage(35048),e.setAttribute("mb",b);let P=[];{let J=m[0],k=J;for(let Z of m)Z>k+40&&(P.push([J*3,(k-J+1)*3]),J=Z),k=Z;P.push([J*3,(k-J+1)*3])}let N=new Float32Array(el),R=new Float32Array(el),I=new Float32Array(T*3),B={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},H=Math.min(1,(n[3]/.014)**1.5),V=oi.map(J=>(s.g[J]||1)*(J==="palp"?H:1)),X=oi.map(J=>s.r[J]||0),K=oi.map(J=>s.lr&&s.lr[J]||[1,1]),O=s.r.close||0,D=oi.map(J=>s.e&&s.e[J]||0),z=r*7%10,G=0,j=(J,k)=>{I.fill(0);let Z=[0,0],ie=1-G;for(let se=0;se<2;se++)Z[se]=In(O*ie+J[ai.orb]*.42+J[ai.palp]*.22-J[ai.lev]*.15,-.12,1)*(1-k)+k;let re=J[ai.jaw]*.84;for(let se=0;se<T;se++){let Q=h[se]>0?Z[0]:Z[1];for(let ne=0;ne<3;ne++)I[se*3+ne]=p[se*3+ne]*Q+y[se*3+ne]*re;v[se]===4&&(I[se*3+2]=-.0024-.0016*Math.max(0,Q))}for(let se=0;se<el;se++){let Q=J[se];if(Q<.004)continue;let ne=F[se],fe=Math.min(1.5,Q*K[se][0]),xe=Math.min(1.5,Q*K[se][1]);for(let ce=0;ce<ne.length;ce+=5){let Se=ne[ce]*3,Me=ne[ce+1]?xe:fe;I[Se]+=ne[ce+2]*Me,I[Se+1]+=ne[ce+3]*Me,I[Se+2]+=ne[ce+4]*Me}}let Y=b.array;for(let se=0;se<T;se++){let Q=m[se]*3;Y[Q]=I[se*3],Y[Q+1]=I[se*3+1],Y[Q+2]=I[se*3+2]}b.clearUpdateRanges();for(let[se,Q]of P)b.addUpdateRange(se,Q);b.needsUpdate=!0};return{now:R,count:T,names:oi,write:j,drive(J,k){for(let ie in B)B[ie]=In(J[ie]||0,0,1);Ev(B,N),z+=k,G+=(In(B.ef*1.3+B.joy+B.grit+B.wow,0,1)-G)*(k>0?Math.min(1,k*4):1);let Z=1+.07*Math.sin(z*31)*B.ef;for(let ie=0;ie<el;ie++){let re=In((N[ie]*V[ie]+D[ie]*B.ef)*1.2*(ie===ai.mass||ie===ai.palp?Z:1)+X[ie]*(1-.6*G)*(ie===ai.zyg?1-B.ef:1),0,1.4),Y=re>R[ie];R[ie]+=(re-R[ie])*(k>0?Math.min(1,k*(ie===ai.jaw?22:Y?12:4)):1)}j(R,In(J.blink||0,0,1))}}}var Wn=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let e of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])Wn.push(i+e);var nl=Wn.length,Ai={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Ai[i+"Shoulder"]="upperChest",Ai[i+"UpperLeg"]="hips";for(let[e,t]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Ai[i+e]=i+t}function Rv(i){let e={},t=new on;for(let s of Wn){let r=e[s]=new on,a=i[s],o=Ai[s]?i[Ai[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(Ai[s]?e[Ai[s]]:t).add(r)}let n=Rf({scene:t,humanoid:{getNormalizedBoneNode:s=>e[s]||null,getRawBoneNode:s=>e[s]}});return(s,r,a)=>{n.pose(s,r),t.updateMatrixWorld(!0),Wn.forEach((o,c)=>{let l=e[o].matrixWorld.elements,f=i[o],g=c*12;for(let u=0;u<3;u++){let m=l[u],v=l[4+u],T=l[8+u];a[g+u*4]=m,a[g+u*4+1]=v,a[g+u*4+2]=T,a[g+u*4+3]=l[12+u]-(m*f[0]+v*f[1]+T*f[2])}})}}var th=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${nl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,Lf=th+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Cv=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Df=Cv+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Pv=th+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",Iv="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Lv={uKey:{value:new te(-.38,.66,.65)},uKeyC:{value:new te(.86,.8,.8)},uAmb:{value:new te(.2,.2,.27)},uRim:{value:new te(.1,.12,.3)},uFog:{value:0},uFogC:{value:new te},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new vt},uSd:{value:null},uSdM:{value:new vt}},Dv=["haru","mio","tou"];function Fv(i,e){let t=e.n,n=new Int8Array(t*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,f=m=>(m=Math.max(0,Math.min(1,m)),m*m*(3-2*m)),g=(m,v,T,x)=>f(1-Math.abs(m-v)/(m<v?T:x)),u=e.joints;for(let m=0;m<t;m++){if(c[m]||l[m]>50)continue;let v=e.lo[1]+s[m*3+1]/65535*(e.hi[1]-e.lo[1]),T=r[m*3+2]/127;["left","right"].forEach((x,h)=>{let _=Wn.indexOf(x+"UpperLeg"),S=_+1,w=0;for(let y=0;y<4;y++)(a[m*4+y]===_||a[m*4+y]===S)&&(w+=o[m*4+y]/255);if(w<.3)return;let E=e.lo[0]+s[m*3]/65535*(e.hi[0]-e.lo[0]),M=e.lo[2]+s[m*3+2]/65535*(e.hi[2]-e.lo[2]);n[m*4+3]=Math.round(Dv.includes(e.id)?0:Pf(E,v,M)*127);let d=u[x+"UpperLeg"][1],A=u[x+"LowerLeg"][1],F=u[x+"Foot"][1];[y=>g((d-y)/(d-A),.52,.42,.4)*f(T*.9+.45),y=>g((d-y)/(d-A),.6,.28,.34)*f(-T*.9+.35),y=>g((A-y)/(A-F),.27,.22,.42)*f(-T*.8+.5)].forEach((y,b)=>{let P=y(v)*w;P>n[m*4+1]/127&&(n[m*4]=h*4+b,n[m*4+1]=Math.round(Math.min(1,P)*127),n[m*4+2]=Math.round(Math.max(-1,Math.min(1,(y(v+.01)-y(v-.01))/.02*w/20))*127))})})}return n}function Bv(i,e){let t=e.n,n=new Int8Array(t*2),s=M=>i.attributes[M].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),f=s("sway"),g=s("glow"),u=M=>(M=Math.max(0,Math.min(1,M)),M*M*(3-2*M)),m=globalThis.LightPeople&&globalThis.LightPeople.get(e.id,"wear");if(!m)return n;let v=(M,d)=>e.lo[d]+r[M*3+d]/65535*(e.hi[d]-e.lo[d]),T=M=>l[M*3]<<16|l[M*3+1]<<8|l[M*3+2],x=new Uint8Array(t),h=new Map;for(let M=0;M<t;M++){let d=0;for(let b=1;b<4;b++)c[M*4+b]>c[M*4+d]&&(d=b);let A=x[M]=o[M*4+d],F=v(M,1);if(f[M]||g[M]||l[M*3]>250&&l[M*3+1]<216)continue;let p=T(M),y=h.get(p)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(p,y),A===3&&y.chest++,y.y1=Math.max(y.y1,F),F>.3&&F<.5&&y.shin++,F>.3&&(y.y0=Math.min(y.y0,F)),A>5&&A<9&&(y.x1=Math.max(y.x1,Math.abs(v(M,0))))}let _=[...h.entries()].sort((M,d)=>d[1].chest-M[1].chest)[0];if(!_)return n;let S=_[1],w=M=>M>5&&M<9||M>13&&M<17,E=M=>M===10||M===11||M===18||M===19;for(let M=0;M<t;M++){let d=h.get(T(M)),A=x[M];if(!d||f[M]||g[M])continue;let F=v(M,0),p=v(M,1),y=a[M*3+2]/127,b=T(M)===_[0],P=0,N=0;if(w(A)){let R=Math.max(0,Math.min(1,(Math.abs(F)-.17)/(S.x1-.17)));P=(S.x1>.42?Math.sin(Math.PI*R):R)*m.top,N=F>0?1:-1}else if(b&&A<4)P=(.3+.7*u((1.15-p)/.32))*u((1.34-p)/.1)*(1-u(y*2)*u((p-.95)/.08))*m.top;else if(d.y1>.8&&(!b||S.shin>9)&&(E(A)||A===0)&&p>.03){let R=d.shin>9?.1:d.y0;P=(d.shin>9?.55:.25+.75*u((.8-p)/Math.max(.05,.8-R)))*u((.74-p)/.14)*u((p-.08)/.1)*m.leg,N=.5}n[M*2]=Math.round(Math.min(1,P)*127),n[M*2+1]=Math.round(N*127)}return n}var eh={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function Ff(i,e){let t={},n=null;async function s(c,l,f){let g=await fetch(c);if(!g.ok)throw new Error("lite.bin "+g.status);let u=new Uint8Array(await g.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let m=new DataView(u.buffer),v=m.getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(u.subarray(4,4+v))),x=4+v;for(let h of T){let _=u.slice(x+h.at,x+h.at+h.bin).buffer,S=0,w=(P,N)=>{let R=new P(_,S,N);return S+=R.byteLength,R},E=new zt,M=h.n,d=(P,N,R,I)=>E.setAttribute(P,new Et(N,R,I)),A=w(Uint16Array,h.ni);E.setIndex(new Et(A,1)),d("position",w(Uint16Array,M*3),3,!0),d("uv",w(Uint16Array,M*2),2,!0),d("normal",w(Int8Array,M*3),3,!0);let F=w(Int8Array,M*12);["mb","ma","mh","ms"].forEach((P,N)=>{let R=new Int8Array(M*3);for(let I=0;I<M;I++)for(let B=0;B<3;B++)R[I*3+B]=F[I*12+N*3+B];d(P,R,3,!0)}),d("sway",w(Uint8Array,M),1,!0),d("shade",w(Uint8Array,M*3),3,!0),d("line",w(Uint8Array,M*3),3,!0),d("glow",w(Uint8Array,M),1,!0),d("si",w(Uint8Array,M*4),4,!1),d("sw",w(Uint8Array,M*4),4,!0),E.setAttribute("mu",new Et(Fv(E,h),4,!0)),E.setAttribute("fl",new Et(Bv(E,h),2,!0));let p=If(h,E,Et),y=await createImageBitmap(new Blob([u.slice(x+h.at+h.bin,x+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),b=new Ot(y);b.flipY=!1,b.colorSpace=hn,b.anisotropy=4,b.generateMipmaps=!0,b.minFilter=ii,b.needsUpdate=!0,t[l||h.id]={h,g:E,t:b,face:p},n=n||Rv(h.joints),f&&f(Object.keys(t).length/T.length)}return T}let r=await s(i,"",e),a=th+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,f){let g=Object.assign({},c.U,{uK:{value:l},uLn:{value:f}});return new bt({uniforms:g,vertexShader:a,fragmentShader:o,side:f?St:Tt})},has:c=>!!t[c],add:(c,l)=>s(c,l),drop(c){let l=t[c];l&&(l.g.dispose(),l.t.dispose(),delete t[c])},make(c){let{h:l,g:f,t:g,face:u}=t[c],m=l.id,v=globalThis.LightPeople?globalThis.LightPeople.shaper(m,Wn,Ai,l.joints,l.h):null,T=Array.from({length:nl*3},()=>new Je),x=new Float32Array(nl*12),h=Array.from({length:4},()=>new Je(0,0,0,.112)),_=[new Je,new Je],S=(I,B)=>{let H=Wn.indexOf(I)*12,V=l.joints[I],X=x,K=O=>X[H+O*4]*V[0]+X[H+O*4+1]*V[1]+X[H+O*4+2]*V[2]+X[H+O*4+3];B.x=K(0),B.y=K(1),B.z=K(2)},w=Object.assign({map:{value:g},uB:{value:T},uLo:{value:new te(...l.lo)},uSz:{value:new te(...l.hi.map((I,B)=>I-l.lo[B]))},uSw:{value:new te},uAt:{value:new te},uGr:{value:0},uWf:{value:0},uLm:{value:new te},uMo:{value:new Je},uSm:{value:new te},uCm:{value:new te},uCt:{value:new te},uMu:{value:Array.from({length:8},()=>new Je(0,0,0,0))},uTeam:{value:new te(1,1,1)},uFlu:{value:new Je(...eh[m]||eh.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new Je},uSoft:{value:l.soft||0},uMir:{value:new te},uLg:{value:h},uFw:{value:new Je(0,1,0,0)},uFa:{value:new te},uTo:{value:_}},Lv),E=I=>new bt(Object.assign({uniforms:w},I)),M=new jt,d=new zt;for(let I in f.attributes)d.setAttribute(I,f.attributes[I]);d.setIndex(f.index),d.setDrawRange(0,l.nl);let A=new Mt(f,E({vertexShader:Lf,fragmentShader:Df,side:Tt})),F=new Mt(d,E({vertexShader:Pv,fragmentShader:Iv,side:St}));for(let I of[A,F])I.frustumCulled=!1,M.add(I);A.renderOrder=1,F.renderOrder=2;let p=new Mt(f,E({vertexShader:Lf,fragmentShader:Df,side:Tt,defines:{MIR:1},depthWrite:!1,depthFunc:_s,blending:Ya,blendSrc:ja,blendDst:Ja,blendSrcAlpha:qa,blendDstAlpha:Qa}));p.frustumCulled=!1,p.renderOrder=.5,p.visible=!1,M.add(p);let y=new te,b=new te,P=new te,N=null,R=0;return{id:m,G:M,body:A,mir:p,face:u,h:l.h*(v?globalThis.LightPeople.legs(m,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:F,U:w,bone:(I,B)=>{let H=Wn.indexOf(I)*12,V=l.joints[I],X=x,K=O=>(X[H+O*4]*V[0]+X[H+O*4+1]*V[1]+X[H+O*4+2]*V[2]+X[H+O*4+3])*l.h;return(B||new te).set(K(0),K(1),K(2)).add(w.uAt.value)},set(I,B,H){let V=H.weight;{let G=eh[m];if(G){let j=Math.min(1,.45*(H.ef||0)+.7*(H.tire||0))*G[4];w.uFlk.value+=(j-w.uFlk.value)*Math.min(1,(H.dt||0)/G[5])}}n(I,{open:!1,br:(H.br||0)-.3+(V&&V.br||0)},x),v&&v(x);for(let G=0;G<nl*3;G++)T[G].fromArray(x,G*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((G,j)=>S(G,h[j])),S("spine",_[0]),S("upperChest",_[1]),w.uAt.value.set(B[0],B[1],B[2]);{let G=H.bb||0,j=H.ex||0;w.uBr.value.set(.009*G,.02*G,.0042*G-.003*j,.0035*G)}if(u?(w.uMo.value.set(1,0,0,0),H.near===!1?u.skip=1:(u.drive({ef:H.ef||0,tire:H.tire||0,mouth:H.mouth,joy:H.smile,grit:H.grit||0,wow:H.wow||0,blink:H.lid===void 0?H.blink:H.lid},u.skip?0:Math.min(.05,H.dt||0)),u.skip=0)):w.uMo.value.set((H.blink||0)*l.mo,(H.mouth||0)*l.mo,(H.smile||0)*l.mo,(H.fight||0)*l.mo),V){w.uSm.value.fromArray(V.hair.out[0]),w.uSw.value.fromArray(V.hair.out[1]),w.uCm.value.fromArray(V.cloth.out[0]),w.uCt.value.fromArray(V.cloth.out[1]),V.mu.forEach((G,j)=>w.uMu.value[j].fromArray(G)),w.uFw.value.fromArray(V.flow),w.uFa.value.fromArray(V.flap);return}let X=Math.min(.05,H.dt||0),K=I.pel[1];if(N!=null&&X){let G=(K-N)/X;P.set(0,-(G-R)*.012,0),R+=(G-R)*Math.min(1,X*20)}else P.set(0,0,0);N=K,P.y=Math.max(-.12,Math.min(.12,P.y-R*.05));let O=H.wind||[0,0,0];P.x+=O[0],P.y+=O[1],P.z+=O[2],b.addScaledVector(P.sub(y).multiplyScalar(130).addScaledVector(b,-12),X),y.addScaledVector(b,X),y.length()>.6&&y.setLength(.6),w.uSw.value.copy(y),w.uSm.value.copy(y).multiplyScalar(.39),w.uSm.value.y-=.03*Math.hypot(y.x,y.z),w.uSw.value.y-=.12*Math.hypot(y.x,y.z),w.uCm.value.copy(w.uSm.value),w.uCt.value.copy(w.uSw.value)}}}}}var $b=gn(Ir()),eA=gn(Bf()),tA=gn(Nf()),nA=gn(Uf()),iA=gn(Of());var zf={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},kf={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Hf={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var Gf={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Vf=(i,e)=>{let t={H:e.H};for(let n in Gf[i])t[n]=+(Gf[i][n]*(e[n]||1)).toFixed(4);return t};var Nv=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],Uv=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],nh=i=>Nv.includes(i)?"m":Uv.includes(i)?"f":"";var Wf={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:.99},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},ll=Object.fromEntries(Object.keys(Wf).map(i=>[i,Vf(nh(i),Wf[i])])),Xf={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:1.02,muU:1,muL:1.62,fat:.95,low:.2},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:.96,muU:.8,muL:1,fat:.48,low:.1},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.98,muU:1.16,muL:1,fat:.86,low:.05},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.5,fat:.62,low:-.3},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.91,frame:1.02,muU:.98,muL:1.02,fat:.42,low:-.2},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.42,muL:1.04,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},ih={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},Yf={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},qf={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Qf={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Jf={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},jf={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},$t={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Xn=(i,e,t)=>({tL:[i,-1,.01],sL:[e,-1,-.07],dL:[t,0,.98],eL:[t,0,.98],tR:[-i,-1,.01],sR:[-e,-1,-.07],dR:[-t,0,.98],eR:[-t,0,.98]}),cl={taku:{...$t,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Xn(.13,.1,.26)},sou:{...$t,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Xn(.09,.06,.2)},kai:{...$t,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Xn(.13,.1,.24)},nagi:{...$t,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...$t,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...$t,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...$t,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...$t,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Xn(.09,.06,.2)},mio:{...$t,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Xn(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...$t,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Xn(.1,.07,.2)},tomo:{...$t,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Xn(.08,.05,.22)},shino:{...$t,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Xn(.05,.03,.16)},ritsu:{...$t,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Xn(.08,.05,.16)},maki:{...$t,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Xn(.14,.11,.26)}},sh={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},Bs={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.86,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var Ns=Math.PI*2;var Kf=(i,e)=>i.map((t,n)=>t-e[n]),Ov=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],rh=i=>{let e=Math.hypot(...i)||1;return i.map(t=>t/e)},Zf=240,hl=44,zv=[.13,.14,.17],kv=[.62,.65,.7];function $f(i,e,t,n,s,r){r&&(s=n,n=zv);let a=r?.64:1,o=r?kv:n,c=r?.16:.55,l=(u,m,v,T)=>i.line(u,m,T||n,(v||1)*a),f=e.dir([1,0,0]),g=(u,m)=>u.map((v,T)=>v+f[T]*m);for(let u of[e.rear,e.front]){let m=e.dir([0,1,0]),v=e.dir([0,0,1]),T=(x,h,_)=>u.map((S,w)=>S+(m[w]*Math.cos(x)+v[w]*Math.sin(x))*h+f[w]*_);for(let x=0;x<hl;x++){let h=x/hl*Ns,_=(x+1)/hl*Ns;l(T(h,e.radius,0),T(_,e.radius,0),1.7),x%2===0&&l(T(h,e.radius-.045,0),T(_+Ns/hl,e.radius-.045,0),.7,o)}for(let x=0;x<10;x++){let h=e.spin+x/10*Ns,_=x%2?.03:-.03;l(T(h,.02,_),T(h,e.radius-.045,0),c,o)}}for(let[u,m]of[[e.bb,e.seatTop],[e.seatTop,e.headTop],[e.bb,e.headLow],[e.headTop,e.headLow]])l(u,m,2.4,s);l(e.seatTop,e.tail.map((u,m)=>(u+e.nose[m])/2),1.6);for(let u of[.045,-.045])l(g(e.bb,u*.7),g(e.rear,u),1.2,s),l(g(e.seatTop,u*.4),g(e.rear,u),1.2,s),l(g(e.headLow,u*.8),g(e.front,u),1.4,s);i.poly([e.nose,e.tailL,e.tail,e.tailR],n,!0,r?2:1.5),l(e.headTop,e.stem,1.8),l(e.barL,e.barR,1.7);for(let u of["L","R"])l(e["bar"+u],e["hood"+u],1.9),l(e["hood"+u],e["lever"+u],1.9),l(e["lever"+u],e["drop1"+u],1.2),l(e["drop1"+u],e["drop2"+u],1.7),l(e.stem,e["pad"+u],.9),l(e["pad"+u],e["aero"+u],1.3),l(e["aero"+u],e["tip"+u],1.3);{let u=rh(Kf(e.armL,e.armR)),m=rh(Ov(f,u)),v=.082,T=g(e.bb,-.05);for(let x=0;x<16;x++){let h=_=>T.map((S,w)=>{let E=rh(Kf(u,f.map(M=>M*u.reduce((d,A,F)=>d+A*f[F],0))));return S+(E[w]*Math.cos(_)+m[w]*Math.sin(_))*v});l(h(x/16*Ns),h((x+1)/16*Ns),1)}l(T,g(e.rear,-.05),.6)}for(let u of["L","R"])l(e["bb"+u],e["arm"+u],2),l(e["arm"+u],e["pedal"+u],2.2);l(e.bbL,e.bbR,1.6)}var ul=Math.PI/180,Hv=(i,e,t)=>Math.max(e,Math.min(t,i)),en=(i,e,t)=>i+(e-i)*t,Gv=i=>(i=Hv(i,0,1),i*i*(3-2*i)),Lr=i=>{let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},ah=i=>[0,Math.cos(i*ul),Math.sin(i*ul)];function fl(i,e){let t=Gv((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:ah(en(3,9,t)),ch:ah(en(1,7,t)),hd:ah(en(10,-3,t)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*ul),Math.sin(o*ul)],r={L:[en(24,74,t),en(30,86,t)],R:[en(6,-24,t),en(26,40,t)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],f=s(o,c-l+72-20*t);n["t"+a]=Lr(s(o,c)),n["s"+a]=Lr(s(o,c-l)),n["d"+a]=n["e"+a]=Lr(f),n["p"+a]=0,n["y"+a]=0;let g=Math.sin(e*9+o)*.06*(1-t);n["a"+a]=Lr([o*en(.85,.42,t),en(.12,-.75,t)+g,o>0?en(0,-.5,t):en(.1,.6,t)]),n["f"+a]=Lr([o*en(.7,.05,t),en(.3,-.05,t),en(.35,.9,t)]),n["g"+a]=0}return n}var ed={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var Wi=ed.scooter,td=Wi.half[1],nd=Math.PI/180,oh=i=>[0,Math.cos(i*nd),Math.sin(i*nd)];function id(i,e,t){let{L:n}=i,s=1/e,r=[Wi.seat[0]*s,(Wi.seat[1]+td)*s,Wi.seat[2]*s],a=i.clamp((t.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:oh(9+4*a),ch:oh(16+5*a),hd:oh(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let f=[l*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[g,u]=i.reach(i.hip(o,l),f,n.thigh,n.shin,[l*.1,1,.9]),m=i.norm([l*.12,.02,1]);o["t"+c]=g,o["s"+c]=u,o["d"+c]=o["e"+c]=m,o["p"+c]=0,o["y"+c]=l*.12;let v=[l*Wi.hands[0]*s-r[0],(Wi.hands[1]+td)*s-r[1],Wi.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=i.arm(o,l,v,[l*.7,-1,-.2])}return o.lo=-r[1],i.place(o,i.frame({size:1,off:r,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}function sd(i,e,t){let{L:n}=i,s=t.ride,r=i.ss((t.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),f={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(t.bank||0)*.6,1,o+.03+.05*r]),ch:i.norm([c*.6-(t.bank||0)*.8,1,o*.7+.02+.04*r]),hd:i.norm([a-(t.bank||0),1,.05])},g=[c*.8,n.ank+n.thigh+n.shin+.03-l,o*.8+.01];for(let[m,v]of[["L",1],["R",-1]]){let T=[v*(.1+.04*r)-g[0],n.ank-g[1],(v>0?.05+.06*r:-.03-.07*r)-g[2]],[x,h]=i.reach(i.hip(f,v),T,n.thigh,n.shin,[v*.25,0,1]),_=i.norm([v*.28,0,1]);f["t"+m]=x,f["s"+m]=h,f["d"+m]=f["e"+m]=_,f["p"+m]=0,f["y"+m]=v*.28;let S=.2+.2*r+v*c*1.5;f["a"+m]=i.norm([v*S,-1,-.06-o]),f["f"+m]=i.norm([v*(S*.7),-1,.22+.2*r-o])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return f.lo=-g[1],i.place(u>.01?i.blend(f,{...fl(1.5,s.t),lo:f.lo},u*.8):f,i.frame({size:1,off:g,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}var Ob=Math.PI*2,rd=(i,e,t)=>i+(e-i)*t,od=(i,e,t)=>Math.max(e,Math.min(t,i)),dl=i=>(i=od(i,0,1),i*i*(3-2*i)),Vv={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},Wv={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},ad=["squint","knit","brow","sad","smile","shrug","tire"];function ld(i,e){let t={...Wv,...Vv[i]},n=(e||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(ad.map(x=>[x,0]))},a=0,o=0,c=1,l=1.5,f=-1,g=0,u=0,m=0,v=0,T=4;return r.step=(x,h,_,S=0)=>{if(h=h||{},(c-=x)<0){let F=s()<.45,p=t.wide*(1-.8*S);a=F?0:(s()-.5)*1*p,o=F?0:(s()-.55)*.35*p,c=t.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&f<0&&(f=0)}let w=_?_[0]:a,E=_?_[1]:o,M=1-Math.exp(-x/.035),d=1-Math.exp(-x/.32);r.x+=(w-r.x)*M,r.y+=(E-r.y)*M,r.hx+=(w*.55-r.hx)*d,r.hy+=(E*.5-r.hy)*d,f<0&&(l-=x)<0&&(f=0,g=s()<.18?1:0,l=t.blink*(.4+1.2*s())),f>=0&&(f+=x,r.blink=f<.07?dl(f/.07):f<.1?1:1-dl((f-.1)/.15),f>.27&&(r.blink=0,f=g?-0:-1,g&&(g=0,f=0))),(T-=x)<0&&(v=s()<.5?0:.35+.5*s(),T=3+4*s()),m+=(v-m)*(1-Math.exp(-x/.7));for(let F of ad){let p=F==="squint"||F==="shrug"?.12:F==="smile"||F==="sad"?t.late:.3;r.f[F]+=((h[F]||0)-r.f[F])*(1-Math.exp(-x/p))}u=(u+x*rd(t.breath,38,r.f.tire)/60)%1;let A=u<.4?dl(u/.4):1-dl((u-.4)/.5);return r.breath=(A-.45)*rd(1,1.8,r.f.tire),r.wake+=x,r.smile=od(t.smile+.35*m+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var pl=5,cd=i=>{let e=ih[i]||ih[nh(i)]||[],t=[];for(let n=0;n<pl;n++){let[s,r,a,o,c]=e[n]||[0,1,0,0,0];t.push(new Je(s,1/r,a,o),new Je(c,0,0,0))}return{value:t}},hd=()=>({value:Array.from({length:pl*2},(i,e)=>new Je(0,e%2?0:1,0,0))}),ml=`uniform vec4 uFig[${pl*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${pl};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var dd={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.3825,mouthW:.0106,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#8a5a3c",shine:"#e0cdbb",cast:"#3a2b25",nape:0},kaya:{lipY:1.3825,mouthW:.0088,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},Xv={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},Yv={},pd=i=>!!dd[i]&&!Fs,Os=i=>new te(...[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255)),lh=([i,e])=>{let t=Os(i);return new Je(t.x,t.y,t.z,e)};function fh(i,e,t){let n={...Xv[t],...(Yv[e]||{})[t]||{}};i.uLipC.value.copy(lh(n.lip)),i.uChk.value.copy(lh(n.cheek)),i.uLid.value.copy(lh(n.lid))}var ch={fair:{tone:"#fdeee4",mark:[0,0,.12]},base:{tone:"#f9e0d4",mark:[0,0,0]},warm:{tone:"#f3d2b8",mark:[0,0,0]},tan:{tone:"#f2cfb8",mark:[.6,.3,.08]},deep:{tone:"#d6ab90",mark:[.3,0,0]}},qv={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#fce3d6",mark:[.1,0,.2]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function dh(i,e,t){let n=ch[t]||qv[e]||ch.base,s=Os(n.tone),r=Os(ch.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,0)}var md=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,hh=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],uh=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],ud=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],fd=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],Qv=i=>i.toFixed(4),Us=(i,e,t,n)=>`const vec${n-t} ${i}[${e.length}]=vec${n-t}[${e.length}](${e.map(s=>`vec${n-t}(${s.slice(t,n).map(Qv).join(",")})`).join(",")});`,Jv=`${Us("LA",hh,0,3)}${Us("LB",hh,3,6)}${Us("RA",uh,0,3)}${Us("RB",uh,3,6)}${Us("FO",ud,0,4)}${Us("PA",fd,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${hh.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${uh.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${ud.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${fd.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,jv=`${Gi}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin;uniform vec4 uMo,uFold,uMark,uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${md}
${Jv}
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
if(skin>.5){tint=mix(vec3(1.10,.97,.95),vec3(1.03,.955,.975),head);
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
  vec2 q=vec2(a-.047,y-uAtF.w);float bl=exp(-dot(q/vec2(.0145,.0080),q/vec2(.0145,.0080)));b*=mix(vec3(1.),uChk.rgb/max(uChk.r,.01),min(1.,bl*(uChk.a+uMark.z)));
  float ly=y-uAtF.x+x*x*-6.,lx=x/(uAtF.y*1.02),up2=.0040*(1.-lx*lx)*(1.-.28*exp(-lx*lx*30.)),dn2=.0056*(1.-lx*lx),lp=step(abs(lx),1.)*(ly>0.?smoothstep(up2,up2*.55,ly):smoothstep(dn2,dn2*.6,-ly));lp*=step(.35,b.r)*step(.3,b.g);b=mix(b,b*uLipC.rgb*1.12,lp*uLipC.a);b=mix(b,b*vec3(.92,.78,.78),lp*step(0.,ly)*.45);gloss+=vec3(.27)*(.35+uLipC.a)*exp(-pow((x-s*.002)/.0040,2.)-pow((ly+.0030)/.0009,2.));
  if(uFold.x>0.){float u=(a-.04475)/.02178,t=u*.5+.5,yf=uFold.x+u*(uFold.y+u*(uFold.z+u*uFold.w))+.0088*(.62+.5*sin(min(1.,max(t,0.)*1.05)*2.51)),w=.00030+.00034*sin(clamp(t,0.,1.)*3.1416);b=mix(b,b*vec3(.60,.40,.38),smoothstep(w+.0003,w-.0001,abs(y-yf))*smoothstep(-.02,.22,t)*smoothstep(1.10,.88,t)*(1.-.85*smoothstep(.15,.6,uMo.x/.03))*.85);}
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*smoothstep(1.,.2,dot(e,e)));}}
if(cloth>.5){b*=1.+bump*.5;if(uWear>.5){float ao=smoothstep(.845,.8949,q0.y)*step(q0.y,.8949)*step(.6,q0.y)*.6+smoothstep(1.21,1.15,q0.y)*smoothstep(1.03,1.13,q0.y)*smoothstep(.085,.118,ax)*step(ax,.2)*.35;b*=mix(vec3(1.),vec3(.66,.72,.88),ao);}}
if(mouth>.5){ // \u53E3\u306E\u4E2D\uFF1A\u5965\u306F\u6697\u304F\u3001\u4E0A\u306E\u6B6F\u304C\u5C11\u3057\u898B\u3048\u308B
 float w=clamp(vMo.y,0.,1.);b=mix(vec3(.42,.13,.14),vec3(.86,.42,.40),smoothstep(-.0035,-.0105,vMo.z));b=mix(b,vec3(.98,.97,.96),step(.4,w)*smoothstep(-.0037+vMo.x*vMo.x*10.,-.0031+vMo.x*vMo.x*10.,vMo.z)*step(abs(vMo.x),.0165));b=mix(uSkin*vec3(.74,.40,.37),b,uOpen);} // \u53E3\u3092\u3068\u3058\u3066\u3044\u308B\u6642\u306F\u3001\u304F\u3061\u3073\u308B\u306E\u5408\u308F\u305B\u76EE\u306E\u8272\u3060\u3051
vec3 L=amb+uSunC*.82+lamp,D=amb*.98+uSunC*.50+lamp*.9;if(skin>.5){lit=mix(lit,smoothstep(-.35,.75,d+(head>.5?.30:0.))*sh,.45);lit=mix(lit,.10,ud);b=mix(b,vec3(1.,.972,.955),.20)*vec3(1.,.985,.975);}vec3 c=b*mix(D*tint,L,lit);
// \u660E\u308B\u3044\u6240\u3068\u5F71\u306E\u5883\u306B\u3001\u4E2D\u9593\u306E\u8272\u30921\u6BB5
c*=mix(vec3(1.),vec3(.955,.965,1.),(1.-head)*(1.-smoothstep(.10,.42,d))*lit);
if(skin>.5)c+=b*vec3(.055,.012,.008)*exp(-pow((d+(head>.5?.35:-.01))*8.,2.))*sh*(1.-ud);c+=gloss*L;if(skin>.5)c*=vec3(1.045,1.055,1.085);
// \u3075\u3061\u306E\u5149\uFF1A\u7D30\u304F\u3001\u7A7A\u306E\u8272\u3067
float fr=1.-nv,rim=smoothstep(.70,.80,fr)*(.35+.65*smoothstep(-.25,.35,dot(n,uSun))*sh);c+=(uSunC*.30+uSkyC*.26)*(b*.5+.30)*rim*(1.-eye)*(1.-mouth)*(1.-.55*head)*(1.-.45*hair);c+=lamp*b*.25*smoothstep(.6,.75,fr)*(1.-eye);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function gd(i,e,t,n,s,r=.5){let a=dd[i],o={uFold:{value:new Je(...a.fold||[0,0,0,0])},uOpen:{value:0},uGrip:{value:0},uFig:cd(i),uCast:{value:Os(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new te(1,1,1)},uMark:{value:new Je},uTip:{value:Os(a.tip)},uShine:{value:Os(a.shine)},uGaze:{value:new te},uFace:{value:new Je},uLipC:{value:new Je},uChk:{value:new Je},uLid:{value:new Je},uAtF:{value:new Je(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};fh(o,i,"bare"),dh(o,i);let c=`uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}
`,l=g=>g.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)+mime()+(");return{mat:new bt({uniforms:Object.assign({},e.uniforms,Nt,t,o),side:Tt,fragmentShader:jv,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;`+vd(l(e.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${a.lipY.toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:o}}var Kv=ml+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,vd=i=>i.replace("vec3 place(){",Kv+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function xd(i,e){let t=i.attributes.glow,n=[];for(let a=0;a<t.count;a+=3){let o=t.getX(a);o>.06&&o<.1&&n.push(a,a+1,a+2)}let s=new zt;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new Mt(s,new bt({uniforms:e.mat.uniforms,side:Tt,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+e.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+e.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function yd(i,e,t,n=1,s={}){let r=i.material,a=new Mt(i.geometry,new bt({side:St,uniforms:Object.assign({},r.uniforms,Nt,e,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+vd(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${t.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${Gi}${md}varying vec3 vL,vH;varying float vT;void main(){${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>1.372&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var wd=window.LightJoints,ph=window.LightGait,zs=window.LightStride,Zv=window.LightStand,gl=window.LightWeight,Xi=window.LightPeople,xh=window.TriCore,Ln=window.TriBike,Dr=window.TriSwim,Br=window.TriBody,Mn=window.TriMuscle,$v={...zf,...Qf},ex={...kf,...Jf},tx={...Hf,...jf},{clamp:fn,mix:yl,ss:mh,soft:fA,sub:Fr,add:gh,len:vl,reach:nx,norm:_d,lerp:Md}=xh,ix={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...qf},bd=[["L","left",1],["R","right",-1]],vh=(i,e,t)=>{if(t<=0)return i;if(t>=1)return e;let n={};for(let s in e){let r=i[s],a=e[s];n[s]=r==null?a:typeof a=="number"?yl(r,a,t):a.map((o,c)=>yl(r[c],o,t))}return n};Xi.TABLE.asa=Xi.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in ll)Xi.TABLE[i]={body:{...ll[i]},...Yf[i]},Br.MADE[i]=Xf[i];var yh=i=>Object.assign({},Xi.get(i,"body"),Br.BASE,Br.MADE[i]);function Ad(i,e){let t=Object.assign(yh(i),e||{});return Object.assign(Xi.TABLE[i].body,t,Br.girths(t)),Br.body(t)}async function Sd(i){let e=await Ff(i),t={};for(let n of e.ids)t[n]=Ad(n);return{ids:e.ids,body:n=>t[n],flesh:yh,shape:(n,s)=>t[n]=Ad(n,s),make:n=>cx(e,n,t[n])}}var sx=(i,e,t,n,s,r)=>{if(!cl[i])return Zv.joints(i==="asa"?"rina":i,e,t,n);let a=Xi.sway(r&&sh[i]?Object.assign({},cl[i],sh[i]):cl[i],i,n),o=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*t],br:.25*t});if(s){let c=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,l=s.f.shrug;o.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*l],o.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],o.pdrop=a.pdrop*(1+.25*c),o.hy=a.hy+s.hx,o.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let f of r?["aL","fL"]:["aL","aR","fL","fR"])o[f]=[a[f][0]*(1+.05*s.breath-.35*l),a[f][1],a[f][2]+.012*c+(f[0]==="f"?.12:.05)*l]}return wd.joints({q:o,yaw:e,bank:0},[0,0,0])},rx=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,ax=`${Gi}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Fs?"":`{${rx}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,xl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],ox=i=>{i=fn(i,2,6.5);let e=0;for(;e<xl.length-2&&i>xl[e+1][0];)e++;let[t,n]=xl[e],[s,r]=xl[e+1];return Math.min(1,yl(n,r,(i-t)/(s-t))/zs.stepLen(i))},lx=i=>(i.aR=_d(Md(i.aR,[-.34,-.9,-.26],.68)),i.fR=_d(Md(i.fR,[-.16,-.3,.94],.68)),i);function cx(i,e,t){let n=i.make(e),s=n.h,r=new jt,a=new Float32Array(Mn.N*2),o={uInk:{value:new st(1,1,1)},uBg:Nt.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new st(1,.36,.12)},uAct:{value:a}},c=yh(e),l=n.body.geometry.toNonIndexed(),f=l.attributes.position,g=f.count,u=l.attributes.si.array,m=l.attributes.sw.array,v=l.attributes.normal.array,T=l.attributes.mu.array,x=n.U.uLo.value,h=n.U.uSz.value,_=new Float32Array(g*3);for(let k=0;k<g;k++){let Z=0;for(let fe=1;fe<4;fe++)m[k*4+fe]>m[k*4+Z]&&(Z=fe);let ie=x.x+f.getX(k)*h.x,re=x.y+f.getY(k)*h.y,Y=x.z+f.getZ(k)*h.z,se=l.attributes.sway.array[k]>0,[Q,ne]=se?[0,0]:Mn.where(ie,re,Y,v[k*3+2]/127,v[k*3+1]/127,Wn[u[k*4+Z]]);_[k*3]=k%3,_[k*3+1]=Q+(ie<0?Mn.N:0),_[k*3+2]=ne,Q===8&&ne>0&&(T[k*4]=(ie>0?0:4)+3,T[k*4+1]=Math.round(ne*127))}l.setAttribute("cm",new Et(_,3)),l.deleteAttribute("line");let S=n.body.material,w=pd(e)?gd(e,S,o,Mn.N*2,Bs[e]||.9,fn(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,E=w?w.mat:new bt({uniforms:Object.assign({},S.uniforms,Nt,o),side:Tt,fragmentShader:ax,vertexShader:`attribute vec3 cm;uniform float uAct[${Mn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Bs[e]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Bs[e]?".036":".055")+",q.z)*step("+(Bs[e]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),M=new Mt(l,E);M.frustumCulled=!1,r.add(M),w&&r.add(yd(n.line,{},Bs[e]||.9,w.U.uNape.value,w.U),xd(l,w));let d=w?ld(e,e.charCodeAt(0)+e.length):null,A={color:new st(1,1,1)},F=new Wo(Zf);r.add(F.mesh),F.mesh.visible=!1;let p=new st,y=ph.create({},s),b=zs.create($v[e]||{},s),P=gl.create(ix[e],Xi.get(e,"wear")),N=Mn.create(),R=Ln.create(ex[e],s),I=Dr.create(tx[e],s),B=b.st.len||1;zs.stand(b,0),zs.go(b);let H=0,V=2,X="",K=0,O={k:0},D=new te,z=k=>n.bone(k,D).toArray(),G=(k,Z,ie)=>wd.joints({q:k,yaw:Z,lo:k.lo,bank:-(ie||0)},[0,0,0]),j=ll[e]?3:2;function J(k,Z,ie,re){let Y=gh(Z,k.hiL.map((ne,fe)=>(ne+k.hiR[fe])/2*s)),se={dt:0,bb:ie.bb,wind:ie.wind,lid:ie.lid,blink:ie.blink,smile:ie.smile},Q=Z;for(let ne=0,fe=re?j:1;ne<fe;ne++){n.set(k,Q,se);let xe=z("leftUpperLeg"),ce=z("rightUpperLeg");if(Q=Q.map((Se,Me)=>Se+Y[Me]-(xe[Me]+ce[Me])/2),re)for(let[Se,Me]of bd){let Te=z(Me+"UpperArm"),He=z(Me+"LowerArm"),ke=z(Me+"Hand"),W=Y.map((Ge,Pe)=>Ge-(xe[Pe]+ce[Pe])/2),Ie=gh(Te,W),oe=Fr(k["el"+Se],k["sh"+Se]),[ye,me]=nx(Ie,re[Se],vl(Fr(He,Te)),vl(Fr(ke,He)),oe);k["el"+Se]=gh(k["sh"+Se],ye,.25),k["fd"+Se]=me}}return n.set(k,Q,ie),Q}{let k=[0,1].map(Z=>{let ie=Ln.create({},s);for(let fe=0;fe<90;fe++)Ln.step(ie,{v:9,lean:Z},.05);let re=Ln.body(ie,Ln.pose(ie),{unit:1,at:[0,0,0]});J(re,[0,0,0],{dt:0});let Y=z("leftUpperArm"),se=z("rightUpperArm"),Q=z("leftLowerArm"),ne=z("leftHand");return{sh:[(Y[0]-se[0])/2/s,((Y[1]+se[1])/2-Ln.GEOM.bb)/s,(Y[2]+se[2])/2/s],ua:vl(Fr(Q,Y))/s,fa:vl(Fr(ne,Q))/s}});Ln.tune(R,k[0].sh,k[1].sh,k[0].ua,k[0].fa)}return{id:e,root:r,look:o,bikeMat:A,dressy:!!w,makeup:k=>w&&fh(w.U,e,k),skin:k=>w&&dh(w.U,e,k),body:t,act:N.act,bike:R,run:b,get hit(){return X},get stroke(){return I.ph},head:()=>n.bone("head"),bone:k=>n.bone(k),set(k,Z,ie){X="";let re=k.yaw,Y=Math.sin(re),se=Math.cos(re),Q=[k.x,k.y,k.z];H+=((k.air?1:0)-H)*(1-Math.exp(-ie/.07)),(V-=ie)<-.14&&(V=2+Math.random()*3);let ne={dt:ie,wind:[0,0,0],blink:V<0?1:0,lid:V<0?1:0,smile:k.joy?.7:.15,mouth:0,ef:0};if(F.mesh.visible=k.mode==="bike"&&!k.ride,d){let fe=null;if(k.look){let He=n.bone("head",D),ke=k.look[0]-He.x,W=k.look[1]-He.y-.06,Ie=k.look[2]-He.z,oe=Math.atan2(ke*Math.cos(re)-Ie*Math.sin(re),ke*Math.sin(re)+Ie*Math.cos(re));fe=[fn(oe,-.95,.95),fn(Math.atan2(W,Math.hypot(ke,Ie)),-.4,.4)]}let xe=d.step(ie,k.feel,fe,k.v>.5?1:0),ce=xe.f,Se=w.U;ne.blink=ne.lid=Math.max(xe.blink,.42*ce.squint),ne.smile=Math.max(xe.smile,k.joy?.85:0),ne.bb=xe.breath*1.1;let Me=fn((xe.x-xe.hx)*1.5,-1,1),Te=fn((xe.y-xe.hy)*2.4,-1,1);Se.uGrip.value=k.hold?1:0,Se.uOpen.value=fn((ne.smile-.3)*4,0,1),Se.uGaze.value.set(.0046*Me,.003*Te,-.007*fn(ne.blink*2-1,0,1)),Se.uFace.value.set(ce.brow-.35*ce.squint+.06*xe.breath,ce.knit+.3*ce.squint,ce.squint+.5*ne.smile,ce.sad)}if(k.ride){let fe=k.go||0;ne.wind=[-Y*fe*.035,.012*fe,-se*fe*.035],k.ride.kind==="scooter"?J(id(xh,s,k),Q,ne,k.ride.hands):J(sd(xh,s,k),Q,ne),Mn.rest(N,ie)}else if(k.mode==="bike"){let fe=Math.tan(fn(k.tilt||0,-1,1)),xe=!k.coast&&!k.air&&!k.dash&&fe>(O.k>.5?.04:.08)&&k.v<9&&k.v>.8?1:0;O.k=xe,Ln.step(R,{v:k.v,lean:k.dash?1:0,stand:xe,coast:k.coast,air:k.air},ie);let ce=Ln.pose(R),Se={yaw:re,bank:k.bank||0,slope:fe},Me=Ln.body(R,ce,{unit:1,at:[0,0,0],...Se}),Te=Ln.parts(R,{at:Q,...Se});ne.wind=[-Y*k.v*.035,.012*k.v,-se*k.v*.035],J(Me,Q,ne,{L:Te.wristL,R:Te.wristR}),Mn.rest(N,ie);let He=A.color.getRGB(p,Ut).toArray(),ke=o.uInk.value.toArray();F.begin(),$f(F,Te,0,He,ke.map((W,Ie)=>yl(W,He[Ie],.45)),!Fs),F.end()}else if(k.mode==="swim"){let fe=Math.sin(Z*1.7)*.05;k.dash&&!I.one&&I.push<.6&&Dr.pull(I),Dr.step(I,{v:k.v,under:k.surf?0:1,push:k.dash?1:fn(k.v/3.4,0,.85)},ie);let xe=mh(I.sp),ce=Dr.body(I,Dr.pose(I,{}),{unit:1,at:[0,0,0],yaw:re,pitch:k.pitch||0,bank:k.bank||0});I.hit&&k.surf&&(X=I.hit),ne.wind=[-Y*k.v*.05+se*fe,.07*(1-xe)-(k.vy||0)*.05,-se*k.v*.05-Y*fe],J(ce,Q,ne),Mn.rest(N,ie)}else{let fe=k.v,xe=mh((fe-1.9)/.9),ce=ie?(fe-K)/ie:0;K=fe,ph.step(y,Math.min(fe,2.4),ie,k.slope||0),b.st.len=B*ox(Math.max(fe,2.2)),zs.step(b,{v:Math.max(fe,2.2),a:fn(k.acc==null?ce:k.acc,-5,5),slope:k.slope||0},ie),!k.air&&fe>.4&&(X=fe>2.2?b.hit:y.hit);let Se=k.hold?lx:ke=>ke,Me=xe<1?G(Se(ph.pose(y,Math.sin(Z*1.7)*.4)),re):null;if(xe>0){let ke=zs.pose(b,{dig:fn((fe-4.5)/3.5,0,.55)});k.air&&(b.load=0),gl.body(P,b,ke,ie);let W=G(Se(ke),re,k.bank);Me=Me?vh(Me,W,xe):W}let Te=fn(1-fe/.5,0,1);Te>0&&(Me=vh(Me,sx(e,re,Math.sin(Z*1.7),Z,d,k.hold),Te)),H>.01&&(Me=vh(Me,G(fl(k.vy||0,Z),re),mh(H))),k.air||xe<=0?Mn.rest(N,ie):Mn.step(N,b,ie,{acc:k.acc||0,slope:k.slope||0});let He=b.v;b.v=fe/s,gl.soft(P,b,Me,re,ie),b.v=He,bd.forEach(([ke],W)=>{let Ie=N.act[ke],oe=P.mu,ye=gl.P.bulge;oe[W*4][0]=ye[0]*Ie[1]*c.muL,oe[W*4+1][0]=ye[1]*Ie[2]*c.muL,oe[W*4+2][0]=ye[2]*Ie[3]*c.muL,oe[W*4+3][0]=.006*Ie[8]*c.muU}),ne.weight=P,n.set(Me,Q,ne)}this.lid=ne.lid,a.set(N.act.L,0),a.set(N.act.R,Mn.N)}}}var hx={none:0,poplin:1,jersey:2,linen:3,denim:4,rib:5,organza:6,tights:7,skin:8,leather:9,rubber:10,wood:11,mesh:12,seer:13},ux=`${ml}attribute vec4 si,sw;attribute vec3 ex;uniform vec4 uB[66];uniform vec4 uBr;uniform vec3 uLo,uSz,uAt,uSway,uHip;uniform vec4 uStick;uniform vec3 uAim;uniform vec3 uGrip,uHang[2],uJ[6],uArm[6];uniform float uDent,uH,uGrow,uPad,uEdge,uCape;uniform vec2 uLift,uSheet,uTuck,uDrape;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY,vS;uniform float uDen;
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
  vec3 p=bone(uCape>0.||uStick.w>.5?q:fig(q),1.);if(hg>.001)p+=uHang[q.x>0.?0:1]*hg;vec3 sw=uSway*(ex.y*ex.y);if(ex.x>.004)p=drape(p,ex.x,sw);else p+=sw;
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
void main(){vU=uv;vM=uv*uSheet;vec3 q=uLo+position*uSz+normal*uGrow,p=put(q),n=normalize(bone(uCape>0.?normal:fign(q,normal),0.));if(uStick.w>.5){/* \u624B\u306B\u6301\u3064\u9577\u3044\u7269\uFF1A\u306B\u304E\u308B\u6240\u304B\u3089\u3001uStick \u306E\u5411\u304D\u3078\u307E\u3063\u3059\u3050 */vec3 d=uStick.xyz,a=normalize(cross(uAim,d)),b=cross(d,a);p=uGrip-d*q.y+a*q.x+b*q.z;n=normalize(-d*normal.y+a*normal.x+b*normal.z);}p+=n*.003*ex.x;/* \u3059\u305D\u306E\u6298\u308A\u8FD4\u3057\u306E\u5185\u3068\u5916\u304C\u3001\u540C\u3058\u5834\u6240\u306B\u91CD\u306A\u3089\u306A\u3044\u3088\u3046\u306B */vY=q.y;
  if(ex.x>.004||ex.z>.004||uCape>0.){vec3 a=normalize(abs(normal.y)>.9?cross(normal,vec3(1.,0.,0.)):cross(normal,vec3(0.,1.,0.))),b=cross(normal,a);float ee=mix(.004,.014,ex.x);/* \u9577\u3044\u3059\u305D\u306F\u3001\u5E83\u3081\u306B\u898B\u3066\u3001\u5F71\u306E\u3055\u304B\u3044\u3092\u306A\u3081\u3089\u304B\u306B */vec3 m=cross(put(q+a*ee)-p,put(q+b*ee)-p);float l=length(m);if(l>1e-7){m/=l;n=normalize(mix(n,dot(m,n)<0.?-m:m,.85));}}
  /* \u30BF\u30A4\u30C4\u306E\u7CF8\u306E\u6DF7\u307F\u3050\u3042\u3044\uFF1A\u592A\u3044\u6240\u307B\u3069\u306E\u3073\u3066\u3001\u3046\u3059\u3044\u3002\u8DB3\u9996\u306F\u6DF7\u3080\u3002\u3072\u3056\u3092\u66F2\u3052\u308B\u3068\u3001\u524D\u306F\u306E\u3073\u3066\u3046\u3059\u304F\u3001\u3046\u3089\u306F\u5BC4\u3063\u3066\u6FC3\u3044 */vS=1.;if(uDen>0.){int i=q.x>0.?0:3;vec3 a=normalize(uJ[i+1]-uJ[i]),b=normalize(uJ[i+2]-uJ[i+1]);float bend=clamp(1.-dot(a,b),0.,1.),k=(q.y-.47)/.075,near=exp(-k*k)*bend,ank=exp(-pow((q.y-.12)/.03,2.));vS=mix(1.3,.84,smoothstep(.13,.68,q.y))*(1.+ank*.3)*(1.+near*(normal.z>0.?-.45:.8));}
  vN=n;vP=p*uH+uAt;/* \u8F2A\u90ED\u7DDA\uFF1A\u5916\u3078\u5C11\u3057\u3075\u304F\u3089\u307E\u305B\u305F\u88CF\u306E\u9762 */if(uEdge>0.)vP+=n*max(.0004,distance(cameraPosition,vP)*uEdge);vec4 e=viewMatrix*vec4(vP,1.);gl_Position=projectionMatrix*e;/* \u5916\u306E\u670D\u307B\u3069\u3001\u5965\u884C\u304D\u3060\u3051\u5C11\u3057\u624B\u524D\u306B\u7F6E\u304F\uFF1A\u91CD\u306A\u308A\u304C\u3074\u3063\u305F\u308A\u306E\u6240\u3067\u3001\u4E0B\u306E\u670D\u3084\u808C\u304C\u3061\u3089\u3064\u304B\u306A\u3044 */e.z+=mix(uLift.x,uLift.y,smoothstep(1.19,1.25,q.y))-(uEdge>0.?uCape*.12:0.);/* y\uFF1D\u80A9\u3072\u3082\u306E\u6240 */vec4 g=projectionMatrix*e;gl_Position.z=g.z/g.w*gl_Position.w;}`,fx=`${Gi}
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
  vec3 b=t.rgb*uTone;float skin=step(7.5,uWeave)*step(uWeave,8.5),fine=0.,hgt=.5;
  // \u7E54\u308A\u76EE\uFF1A1\u76EE\u304C\u753B\u9762\u306E1\u70B9\u3088\u308A\u7D30\u304B\u304F\u306A\u3063\u305F\u3089\u6D88\u3059
  if(uAmt>0.&&vM.x>=uFine.x&&vM.y>=uFine.y&&vM.x<=uFine.x+uFine.z&&vM.y<=uFine.y+uFine.w){float px=max(length(dFdx(vM)),length(dFdy(vM)))*uScale;float per=uWeave>11.5&&uWeave<12.5?.0053:uWeave>12.5?.0146:uWeave<1.5?.0016:.0021;fine=uAmt*(1.-smoothstep(per*.15,per*.36,px));if(fine>.01){hgt=weave(vM);vec3 e1=dFdx(vP),e2=dFdy(vP);float h1=dFdx(hgt),h2=dFdy(hgt);vec3 r1=cross(e2,n),r2=cross(n,e1);float dt=dot(e1,r1);vec3 g=sign(dt)*(h1*r1+h2*r2);vec3 nn=abs(dt)*n-g*.00026*fine;if(length(nn)>0.)n=normalize(nn);b*=mix(1.,.86+.24*hgt,fine);}}
  if(uToon>0.){n.y=max(n.y,-.12);n=normalize(n);}/* \u4E0B\u3092\u5411\u3044\u305F\u9762\uFF08\u307E\u305F\u306E\u4E0B\u3001\u3059\u305D\u306E\u3046\u3089\uFF09\u304C\u3001\u9ED2\u3044\u3057\u307F\u306B\u898B\u3048\u306A\u3044\u3088\u3046\u306B */
  float nv=max(0.,dot(n,v)),a=uAlpha;
  // \u30BF\u30A4\u30C4\uFF1A\u3046\u3059\u3044\u307B\u3069\u3001\u6B63\u9762\u306F\u808C\u306E\u8272\u304C\u307E\u3056\u308A\u3001\u307E\u308B\u307F\u306E\u306F\u3057\u307B\u3069\u6FC3\u3044\uFF08\u7CF8\u3092\u6A2A\u304B\u3089\u898B\u308B\u305F\u3081\uFF09
  if(uDen>0.){float k=1.-pow(1.-uDen,vS/max(.16,nv));/* \u67C4\u306E\u7CF8\u306F\u3001\u5730\u3088\u308A\u539A\u3044 */k=max(k,smoothstep(.03,.12,distance(t.rgb,uBase))*.94);b=mix(uUnder,b,clamp(k,0.,1.));}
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
  gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),a);}`;function _h(i,e,t,n){let s=o=>{let c=new te(1,1,1);return o&&c.set(...[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)/255)),c},r=Object.assign({},Nt,i,{map:{value:t},uLo:{value:new te(...e.lo)},uSz:{value:new te(...e.hi.map((o,c)=>o-e.lo[c]))},uSheet:{value:new it(...e.size)},uBack:{value:new Je(...n.back?s(n.back).toArray():[0,0,0],n.back?1:0)},uTone:{value:Array.isArray(n.tone)?new te(...n.tone):s(n.tone)},uBase:{value:s(n.base)},uUnder:{value:Array.isArray(n.under)?new te(...n.under):s(n.under)},uWeave:{value:hx[n.weave||"none"]},uAmt:{value:n.amt==null?n.weave&&n.weave!=="none"?1:0:n.amt},uAlpha:{value:n.alpha==null?1:n.alpha},uDen:{value:n.den||0},uGloss:{value:n.gloss||0},uScale:{value:n.scale||1},uGrow:{value:n.grow||0},uDepth:{value:0},uStick:{value:n.stick||new Je(0,0,0,0)},uAim:{value:n.aim||new te(0,0,1)},uGrip:{value:n.grip||new te},uCape:{value:n.cape||0},uEdge:{value:n.edge||0},uToon:{value:n.toon||0},uDrape:{value:new it(...n.drape||[2.2,1])},uDent:{value:n.dent||0},uFine:{value:new Je(...n.fine?n.fine.slice(0,4):[-9,-9,99,99])},uPad:{value:n.pad||0},uLift:{value:new it(n.lift||0,n.strap||n.lift||0)},uTuck:{value:new it(...n.tuck||[0,0])},uClip:{value:new it(...n.clip||[-9,9])}}),a=o=>new bt(Object.assign({uniforms:r,vertexShader:ux,fragmentShader:fx,side:Tt},o));return n.edge?[a({side:St})]:n.alpha<1?[a({colorWrite:!1,depthWrite:!0}),a({transparent:!0,depthWrite:!1,depthFunc:ys})]:[a({})]}var dx=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),Ah=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),px=i=>"#"+i.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join(""),Yi=(i,e,t)=>{let n=Ah(i),s=Ah(e);return px(n.map((r,a)=>r+(s[a]-r)*t))},lt=Math.PI*2,ks=(i,e,t,n)=>{let[s,r,a,o]=i,c=0;for(let l=r-e;l<r+o+e;l+=e*.86,c++)for(let f=s-e+c%2*e/2;f<s+a+e;f+=e)n(f+(t()-.5)*e*.34,l+(t()-.5)*e*.34,t)},Mh=(i,e)=>{i.beginPath();let t=e.length,n=(r,a)=>[(r[0]+a[0])/2,(r[1]+a[1])/2],s=n(e[t-1],e[0]);i.moveTo(...s);for(let r=0;r<t;r++)i.quadraticCurveTo(...e[r],...n(e[r],e[(r+1)%t]));i.fill()},bh={none(){},stripe(i,e,t){i.fillStyle=t.c;for(let n=Math.ceil(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)t.from!=null&&n<t.from||t.to!=null&&n>t.to||(i.fillRect(e[0],n,e[2],t.w),t.twin&&i.fillRect(e[0],n+t.w*2.1,e[2],t.w))},pin(i,e,t){i.fillStyle=t.c;let n=Math.ceil(e[2]/2/t.g);for(let s=-n;s<=n;s++){let r=s*t.g+(t.off||0);i.fillRect(r-t.w/2,e[1],t.w,e[3]),t.twin&&i.fillRect(r+t.w*1.6,e[1],t.w,e[3]),t.c2&&(i.fillStyle=t.c2,i.fillRect(r+t.g/2-t.w*.2,e[1],t.w*.4,e[3]),i.fillStyle=t.c)}},gingham(i,e,t){i.fillStyle=t.c,i.globalAlpha=.5;for(let n=Math.floor(e[0]/t.g)*t.g;n<e[0]+e[2];n+=t.g)i.fillRect(n,e[1],t.g/2,e[3]);for(let n=Math.floor(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)i.fillRect(e[0],n,e[2],t.g/2);i.globalAlpha=1},madras(i,e,t){let n=[[0,.5,t.c],[.62,.06,t.c2],[.76,.14,t.c3||t.c2],[.94,.03,t.c2]];for(let s of[0,1])for(let[r,a,o]of n){i.fillStyle=o,i.globalAlpha=.42;let c=e[s],l=c+e[2+s];for(let f=Math.floor(c/t.g)*t.g+r*t.g;f<l;f+=t.g)s?i.fillRect(e[0],f,e[2],a*t.g):i.fillRect(f,e[1],a*t.g,e[3])}i.globalAlpha=1},dots(i,e,t,n){i.fillStyle=t.c;let s=t.g,r=0;for(let a=Math.floor(e[1]/s)*s;a<e[1]+e[3]+s;a+=s*.5,r++)for(let o=Math.floor(e[0]/s)*s+r%2*s/2;o<e[0]+e[2]+s;o+=s)i.beginPath(),i.arc(o,a,t.w,0,lt),i.fill()},leaf(i,e,t,n){ks(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*lt);let o=t.g*(.42+.16*a());if(a()<.62){i.fillStyle=a()<.5?t.c:t.c2;for(let c=-4;c<=4;c++)i.save(),i.rotate(c*.3),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.12,o*.5,0,o*(1-Math.abs(c)*.09)),i.quadraticCurveTo(-o*.12,o*.5,0,0),i.fill(),i.restore()}else{i.fillStyle=t.c3;for(let c=0;c<5;c++)i.save(),i.rotate(c*lt/5),Mh(i,[[0,0],[o*.3,o*.22],[o*.26,o*.56],[0,o*.5],[-o*.26,o*.56],[-o*.3,o*.22]]),i.restore();i.fillStyle=t.c4||t.c,i.beginPath(),i.arc(0,0,o*.1,0,lt),i.fill()}i.restore()})},floret(i,e,t,n){ks(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*lt);let o=t.g*(.17+.07*a());i.strokeStyle=t.c2,i.lineWidth=t.g*.03,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.8,-o*1.1,o*.4,-o*2.3),i.stroke(),i.fillStyle=t.c2,Mh(i,[[o*.5,-o*1.2],[o*1.5,-o*1.1],[o*1.1,-o*1.8]]),i.fillStyle=a()<.7?t.c:t.c3||t.c;for(let c=0;c<5;c++)i.beginPath(),i.arc(Math.cos(c*lt/5)*o*.62,Math.sin(c*lt/5)*o*.62,o*.46,0,lt),i.fill();i.fillStyle=t.c4||"#f6d670",i.beginPath(),i.arc(0,0,o*.32,0,lt),i.fill(),i.restore()})},ripple(i,e,t,n){ks(e,t.g,n,(s,r,a)=>{let o=3+Math.floor(a()*3),c=a()*lt,l=t.g*(.08+.03*a());i.strokeStyle=a()<.75?t.c:t.c2;for(let f=1;f<=o;f++)i.lineWidth=t.g*.022*(1.4-f/o*.7),i.beginPath(),i.ellipse(s,r,l*f*1.35,l*f*.8,0,c+f*.7,c+f*.7+lt*(.62+.3*a())),i.stroke();a()<.3&&(i.fillStyle=t.c3,i.beginPath(),i.arc(s+l,r+l*.4,t.g*.03,0,lt),i.fill())})},pinwheel(i,e,t,n){ks(e,t.g,n,(s,r,a)=>{let o=t.g*(.24+.12*a()),c=[t.c,t.c2,t.c3];i.save(),i.translate(s,r),i.rotate(a()*lt);let l=Math.floor(a()*3);for(let f=0;f<4;f++)i.save(),i.rotate(f*lt/4),i.fillStyle=c[(l+f%2)%3],i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.quadraticCurveTo(o*.9,o*.62,o*.42,o*.46),i.closePath(),i.fill(),i.restore();i.fillStyle=t.c4||"#fff",i.beginPath(),i.arc(0,0,o*.13,0,lt),i.fill(),i.restore()})},asagao(i,e,t,n){ks(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate((a()-.5)*1.2);let o=t.g*(.2+.07*a()),c=a()<.6?t.c:t.c2;i.strokeStyle=t.c3,i.lineWidth=t.g*.018,i.beginPath(),i.moveTo(-o*.6,-o*2),i.bezierCurveTo(o*1.4,-o*1.6,-o*1.3,-o*.7,0,0),i.stroke(),i.fillStyle=t.c3;for(let l of[-1,1])i.save(),i.translate(l*o*.7,-o*1.15),i.rotate(l*.7),Mh(i,[[0,-o*.5],[o*.42,-o*.05],[o*.2,o*.42],[0,o*.2],[-o*.2,o*.42],[-o*.42,-o*.05]]),i.restore();i.fillStyle=c,i.beginPath();for(let l=0;l<=40;l++){let f=l/40*lt,g=o*(1+.05*Math.cos(f*5));i.lineTo(Math.cos(f)*g,Math.sin(f)*g)}i.fill(),i.fillStyle="rgba(255,255,255,.86)";for(let l=0;l<5;l++)i.save(),i.rotate(l*lt/5),i.beginPath(),i.moveTo(-o*.05,0),i.lineTo(0,o*.86),i.lineTo(o*.05,0),i.fill(),i.restore();i.beginPath(),i.arc(0,0,o*.27,0,lt),i.fill(),i.restore()})},flock(i,e,t,n){i.fillStyle=t.c,ks(e,t.g,n,(s,r,a)=>{i.beginPath();for(let o=0;o<6;o++){let c=o/6*lt;i.moveTo(s,r),i.arc(s+Math.cos(c)*t.w,r+Math.sin(c)*t.w,t.w*.5,0,lt)}i.fill()})},drops(i,e,t,n){for(let s=0;s<(t.n||420);s++){let r=t.bot+(t.top-t.bot)*n()**1.9,a=e[0]+e[2]*n(),o=.0012+.0042*n()**3;i.fillStyle=t.c2,i.globalAlpha=.5,i.beginPath(),i.ellipse(a+o*.25,r-o*.3,o,o*1.25,0,0,lt),i.fill(),i.globalAlpha=.95,i.fillStyle=t.c,i.beginPath(),i.ellipse(a,r,o*.86,o*1.08,0,0,lt),i.fill()}i.globalAlpha=1},dip(i,e,t){let n=i.createLinearGradient(0,t.from,0,t.to);n.addColorStop(0,t.c),n.addColorStop(1,t.c+"00"),i.fillStyle=n,i.fillRect(...e)},block(i,e,t){for(let[n,s,r]of t.b)i.fillStyle=r,i.fillRect(e[0],n,e[2],s-n)}},mx={wave(i,e){i.strokeStyle=e.c,i.lineCap="round";for(let t=0;t<4;t++){i.lineWidth=.0075-t*.0012,i.beginPath();for(let n=0;n<=60;n++){let s=(n/60-.5)*e.s*(1-t*.13),r=-t*e.s*.115+Math.sin(n/60*lt*2.5+t*1.1)*e.s*.036;n?i.lineTo(s,r):i.moveTo(s,r)}i.stroke()}},two(i,e){i.fillStyle=e.c,i.fillRect(-e.s/2,.004,e.s,e.w||.012),i.fillStyle=e.c2||e.c,i.fillRect(-e.s/2,-.004-(e.w||.012),e.s,e.w||.012)},sun(i,e){i.fillStyle=e.c,i.beginPath(),i.arc(0,0,e.s*.3,0,lt),i.fill(),i.lineWidth=e.s*.055,i.strokeStyle=e.c2,i.lineCap="round";for(let t=0;t<14;t++){let n=t/14*lt;i.beginPath(),i.moveTo(Math.cos(n)*e.s*.39,Math.sin(n)*e.s*.39),i.lineTo(Math.cos(n)*e.s*(.47+.05*(t%2)),Math.sin(n)*e.s*(.47+.05*(t%2))),i.stroke()}},wheel(i,e){i.strokeStyle=e.c,i.lineWidth=e.s*.05;for(let t of[-.27,.27])i.beginPath(),i.arc(t*e.s,0,e.s*.2,0,lt),i.stroke();i.lineWidth=e.s*.04,i.lineJoin="round",i.beginPath(),i.moveTo(-.27*e.s,0),i.lineTo(-.1*e.s,.23*e.s),i.lineTo(.17*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.closePath(),i.moveTo(-.1*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.moveTo(.27*e.s,0),i.lineTo(.14*e.s,.32*e.s),i.lineTo(.21*e.s,.35*e.s),i.stroke()}};function Td(i,e,t){let[n,s]=i.size,r=document.createElement("canvas");r.width=Math.round(n*t),r.height=Math.round(s*t);let a=r.getContext("2d"),o=e.c||"#ffffff",c=e.edge||Yi(o,"#1c1830",.28),l=[...i.name+o].reduce((p,y)=>p*31+y.charCodeAt(0)>>>0,7),f=e.alpha<1;a.fillStyle=o,a.fillRect(0,0,r.width,r.height);let g=(p,y)=>{let b=i.panels[p];if(!b)return;let[P,N,R,I,B,H]=b;a.save(),a.beginPath(),a.rect((P-.005)*t,(N-.005)*t,(R+.01)*t,(I+.01)*t),a.clip(),a.setTransform(t,0,0,-t,(P-B)*t,(N+I+H)*t),y(a,[B-.01,H-.01,R+.02,I+.02],p),a.restore()},u=(p,y)=>p.forEach(b=>g(b,y)),m=(p,y,b,P)=>{a.strokeStyle=P||"#2a2444",a.lineCap="round",a.lineJoin="round";for(let N=5;N>0;N--)a.globalAlpha=b/5,a.lineWidth=y*N/5,a.beginPath(),p.length===4?(a.moveTo(...p[0]),a.bezierCurveTo(...p[1],...p[2],...p[3])):p.forEach((R,I)=>I?a.lineTo(...R):a.moveTo(...R)),a.stroke();a.globalAlpha=1},v=(p,y,b)=>{a.strokeStyle=y||c,a.lineWidth=b||.0016,a.setLineDash([.006,.0032]),a.beginPath(),p.forEach((P,N)=>N?a.lineTo(...P):a.moveTo(...P)),a.stroke(),a.setLineDash([])},T=(p,y,b)=>{a.strokeStyle=b||c,a.lineWidth=y||.002,a.beginPath(),p.forEach((P,N)=>N?a.lineTo(...P):a.moveTo(...P)),a.stroke()},x=["front","back","sleeve","sfront","sback","collar","pocket","eri","upper"].filter(p=>i.panels[p]),h=[].concat(e.print||[]);for(let p of h)u(p.on||x.filter(y=>y!=="eri"&&y!=="upper"),(y,b,P)=>bh[p.p](y,b,p,dx(l+P.length*977+P.charCodeAt(1))));e.sleeve&&g("sleeve",(p,y)=>{p.fillStyle=e.sleeve,p.fillRect(...y)});for(let[p,y]of Object.entries(e.parts||{}))g(p,(b,P)=>{b.fillStyle=y,b.fillRect(...P)});for(let p of e.mark||[])g(p.on,y=>{y.save(),y.translate(p.u,p.v),p.rot&&y.rotate(p.rot),mx[p.m](y,p),y.restore()});let _=f?.4:1,S=i.name,w=i.panels.front?i.panels.front[5]+.03:0;if(/tee|singlet|camp|over|blouse|sheer|veil/.test(S)){for(let p of["front","back"])g(p,()=>{for(let y of[1,-1])m([[y*.215,1.15],[y*.17,1.135],[y*.12,1.11],[y*.07,1.1]],.02,.066*_),m([[y*.21,1.12],[y*.17,1.08],[y*.13,1.02],[y*.115,.95]],.02,.054*_),m([[y*.2,1],[y*.16,.985],[y*.1,.995],[y*.05,.98]],.02,.038*_),m([[y*.13,w+0],[y*.125,w+.06],[y*.14,w+.1],[y*.15,w+.15]],.024,.041*_)});g("sleeve",()=>{for(let p of[-.14,-.02,.1])m([[p,.17],[p+.02,.21],[p-.01,.25],[p+.015,i.hide.arm||.3]],.02,.046*_)})}if(/wide|shorts|runner/.test(S))for(let p of["front","back"])g(p,()=>{for(let y of[1,-1])m([[y*.02,.8],[y*.06,.825],[y*.1,.83],[y*.16,.86]],.022,.066),m([[y*.025,.78],[y*.06,.77],[y*.1,.745],[y*.14,.75]],.02,.05),m([[y*.11,.72],[y*.1,.6],[y*.115,.45],[y*.105,w]],.034,.041)});let E=Ah(o).reduce((p,y)=>p+y,0)<330,M=e.fold?e.fold:E?Yi(o,"#060a1c",.5):Yi(o,"#1b2c5e",.34),d=(p,y,b,P,N=.62)=>{let R=[],I=[];for(let B=0;B<=14;B++){let H=B/14,V=1-H,X=V*V*p[0]+2*V*H*y[0]+H*H*b[0],K=V*V*p[1]+2*V*H*y[1]+H*H*b[1],O=2*V*(y[0]-p[0])+2*H*(b[0]-y[0]),D=2*V*(y[1]-p[1])+2*H*(b[1]-y[1]),z=Math.hypot(O,D)||1,G=P*Math.sin(Math.PI*H**.7)*.5;R.push([X-D/z*G,K+O/z*G]),I.unshift([X+D/z*G*.35,K-O/z*G*.35])}a.fillStyle=M,a.globalAlpha=N,a.beginPath(),[...R,...I].forEach((B,H)=>H?a.lineTo(...B):a.moveTo(...B)),a.fill(),a.globalAlpha=1},A=p=>{p(1),p(-1)};if(S==="slim")for(let p of["front","back"])g(p,()=>A(y=>{let b=y*.072;e.press&&(T([[b+y*.0025,.9],[b+y*.0025,.3]],.0022,e.press+"55"),T([[b,.9],[b,.3]],.0018,M+"66")),T([[y*.2,.98],[y*.2,.18]],.0016,M),v([[y*.1965,.98],[y*.1965,.18]],c,.0012),d([y*.012,.8],[y*.05,.812],[y*.1,.835],.006,.26),y>0?(d([.13,.545],[.1,.52],[.06,.528],.007,.34),d([.035,.7],[.07,.66],[.085,.6],.007,.26)):d([-.12,.49],[-.09,.478],[-.05,.492],.006,.3),d([y*.055,.985],[y*.06,.95],[y*.063,.9],.006);for(let[P,N,R,I]of[[.03,.3,.12,.009],[.16,.275,.07,.01],[.035,.25,.13,.009],[.15,.232,.06,.008],[.04,.215,.14,.007]])d([y*P,N+.012],[y*(P+R)/2,N-.012],[y*R,N+.004],I,.5)}));if(S==="cape"&&e.bind)for(let p of["front","back"])g(p,(y,b)=>{let P=R=>.965-.12*Math.cos(R-.85)-.09*Math.max(0,Math.cos(R-.85))**5;y.fillStyle=e.bind,y.beginPath();let N=[];for(let R=0;R<=160;R++){let I=b[0]+b[2]*R/160,B=p==="front"?I/.24:-Math.sign(I||1)*(Math.PI-Math.abs(I)/.24);N.push([I,P(B)+.011])}y.moveTo(b[0],b[1]),N.forEach(R=>y.lineTo(...R)),y.lineTo(b[0]+b[2],b[1]),y.fill()});if(S==="cape")for(let p of["front","back"])g(p,()=>{for(let[y,b,P]of[[-.3,.98,.022],[-.19,.9,.026],[-.08,.86,.02],[.04,.8,.026],[.14,.86,.02],[.25,.84,.028],[.34,.98,.02]])d([y*.62,1.27],[y*.92,1.12],[y*1.06,b],P)});if(S==="kachi"&&(g("front",()=>{for(let[p,y,b,P,N]of[[[.085,1.2],[.06,1.1],[-.09,1.012],.012,.42],[[.13,1.13],[.07,1.05],[-.08,1.004],.012,.42],[[.14,1.06],[.06,1.015],[-.075,.998],.009,.36],[[-.13,1.1],[-.125,1.05],[-.11,1.01],.009,.36],[[-.1,.965],[0,.93],[.1,.8],.016,.4],[[-.1,.96],[-.03,.86],[.02,.66],.018,.4],[[-.105,.96],[-.1,.85],[-.07,.6],.014,.34],[[-.12,.96],[-.2,.85],[-.24,.62],.014,.34],[[.17,.95],[.21,.8],[.24,.55],.016,.3]])d(p,y,b,P,N)}),g("back",()=>{for(let[p,y,b,P,N]of[[[-.1,1.2],[-.09,1.1],[-.06,1.01],.01,.34],[[.1,1.2],[.09,1.1],[.05,1.01],.01,.34],[[-.08,.96],[-.12,.8],[-.17,.5],.018,.34],[[.02,.96],[.02,.8],[.05,.42],.018,.34],[[.11,.96],[.15,.8],[.22,.5],.018,.34]])d(p,y,b,P,N)}),g("sash",(p,y)=>{p.strokeStyle=M,p.globalAlpha=.5,p.lineWidth=.0016;for(let b of[.02,.031,.041])p.beginPath(),p.moveTo(y[0],b),p.lineTo(y[0]+y[2],b+.002),p.stroke();p.globalAlpha=1})),S==="strawhat"){let p=y=>{for(let b=0;b<46;b++){let P=b/46;y(P,b)}};g("brim",y=>{p((b,P)=>{let N=.31*b;y.strokeStyle=P%2?"#dfc288":"#efdbae",y.lineWidth=.007,y.beginPath(),y.ellipse(0,0,N+.001,N+.02*b+.001,0,0,lt),y.stroke(),y.strokeStyle="#b58b4c",y.globalAlpha=.55,y.lineWidth=9e-4,y.beginPath(),y.ellipse(0,0,N+.0035,N+.02*b+.0035,0,0,lt),y.stroke(),y.globalAlpha=.4;let R=Math.max(8,Math.round(N*lt/.0075));for(let I=0;I<R;I++){let B=I/R*lt,H=(I+P)%2?1:-1;y.beginPath(),y.moveTo(Math.cos(B)*(N-.003),Math.sin(B)*(N+.02*b-.003)),y.lineTo(Math.cos(B+H*.0035/Math.max(N,.01))*(N+.003),Math.sin(B+H*.0035/Math.max(N,.01))*(N+.02*b+.003)),y.stroke()}y.globalAlpha=1})}),g("crown",(y,b)=>{for(let P=1.48,N=0;P<1.65;P+=.0067,N++){y.fillStyle=N%2?"#dfc288":"#efdbae",y.fillRect(b[0],P,b[2],.0067),y.fillStyle="#b58b4c88",y.fillRect(b[0],P,b[2],9e-4),y.strokeStyle="#b58b4c66",y.lineWidth=9e-4;for(let R=-.45;R<.45;R+=.0075)y.beginPath(),y.moveTo(R,P),y.lineTo(R+(N%2?.0035:-.0035),P+.0067),y.stroke()}})}if(/^(flow|linenpant)$/.test(S))for(let p of["front","back"])g(p,()=>A(y=>{T([[y*.075,.99],[y*.082,.7],[y*.09,w]],.0016,M+"88");for(let[b,P,N,R,I]of[[.05,.93,.05,.5,.013],[.12,.95,.14,.42,.015],[.03,.62,.045,w+.04,.014],[.17,.7,.18,w+.05,.016]])d([y*b,P],[y*(b+N)/2+y*.008,(P+R)/2],[y*N,R],I,.3)}));if(S==="haori"){for(let p of["front","back"])g(p,()=>A(y=>{for(let[b,P,N,R,I]of[[.1,1.2,.13,.7,.016],[.15,1.1,.24,.5,.02],[.2,.95,.36,.42,.02],[.05,1,.07,.45,.016]])d([y*b,P],[y*(b+N)/2,(P+R)/2-.05],[y*N,R],I,.3)}));g("sleeve",()=>{for(let p of[-.2,-.08,.05,.18])d([p,.17],[p+.02,.28],[p-.01,.42],.012,.3)})}/^(vtop|vback)$/.test(S)&&(g("front",()=>A(p=>{d([p*.14,1.07],[p*.11,1.02],[p*.1,.98],.009,.32),d([p*.05,1.08],[p*.045,1.03],[p*.05,.98],.008,.26)})),g("back",()=>A(p=>{d([p*.14,1.12],[p*.1,1.06],[p*.08,.98],.009,.3)}))),S==="obisash"&&g("sash",(p,y)=>{for(let b=0;b<9;b++){p.fillStyle=b%2?M:Yi(o,"#ffffff",.25),p.globalAlpha=.35,p.beginPath();for(let P=0;P<=60;P++){let N=y[0]+y[2]*P/60;p.lineTo(N,.985+b*.0088+.003*Math.sin(N*22+b*2))}for(let P=60;P>=0;P--){let N=y[0]+y[2]*P/60;p.lineTo(N,.988+b*.0088+.003*Math.sin(N*22+b*2)+.0014*Math.sin(N*40))}p.fill()}p.globalAlpha=1}),S==="basket"&&g("weave",(p,y)=>{for(let P=0,N=y[1];N<y[1]+y[3];N+=.0115,P++)for(let R=0,I=y[0];I<y[0]+y[2];I+=.0115*1.6,R++){let B=(R+P)%2;p.fillStyle=B?o:Yi(o,c,.4),p.fillRect(I,N,.0115*1.6,.0115),p.fillStyle=c,p.globalAlpha=.6,B?(p.fillRect(I,N,.0115*1.6,.0012),p.fillRect(I,N+.0115*.5,.0115*1.6,7e-4)):(p.fillRect(I,N,.0014,.0115),p.fillRect(I+.0115*.8,N,7e-4,.0115)),p.globalAlpha=1}e.band&&(p.fillStyle=e.band,p.fillRect(y[0],-.222,y[2],.024))}),S==="scarf"&&g("silk",(p,y)=>{p.fillStyle=e.c2,p.fillRect(y[0],.0125,y[2],.0022),p.fillRect(y[0],-.0147,y[2],.0022),p.strokeStyle=e.c2,p.lineWidth=.0013;for(let b=y[0];b<y[0]+y[2];b+=.022)for(let P of[.004,.0072])p.beginPath(),p.arc(b,-.004,P,0,Math.PI),p.stroke()});let F=e.stitch===void 0?c:e.stitch;if(i.panels.front&&F&&(u(["front","back"],(p,y)=>{if(!/yukata|vtop|vback/.test(S))for(let b of[.016,.0185])v([[y[0],w+b+(S==="blouse"?.02:0)],[y[0]+y[2],w+b+(S==="blouse"?.02:0)]],F)}),g("sleeve",(p,y)=>{let b=y[1]+y[3]-.04;v([[y[0],b-.016],[y[0]+y[2],b-.016]],F)})),/wide|shorts|runner|slim|flow|linenpant/.test(S)&&(g("front",()=>{T([[0,.99],[0,.8]],.0016),/runner|flow|linenpant/.test(S)||(a.strokeStyle=c,a.lineWidth=.0016,a.beginPath(),a.moveTo(.022,.97),a.lineTo(.022,.88),a.quadraticCurveTo(.018,.862,0,.855),a.stroke());for(let p of[1,-1])a.strokeStyle=c,a.lineWidth=.0022,a.beginPath(),a.moveTo(p*.105,.965),a.quadraticCurveTo(p*.12,.9,p*.2,.885),a.stroke()}),g("back",()=>{if(T([[0,.99],[0,.8]],.0016),!/runner|flow|linenpant/.test(S))for(let p of[1,-1]){let y=p*.095;T([[y-.045,.915],[y+.045,.915],[y+.045,.835],[y,.815],[y-.045,.835],[y-.045,.915]],.0018)}}),e.side&&u(["front","back"],(p,y,b)=>{p.fillStyle=e.side;for(let P of[1,-1])p.fillRect(P>0?.212:-.4,y[1],.188,y[3])}),g("rib",(p,y)=>{p.fillStyle=e.waist||o,p.fillRect(...y),e.cord&&(p.strokeStyle=e.cord,p.lineWidth=.004)})),g("rib",(p,y)=>{e.rib&&(p.fillStyle=e.rib,p.fillRect(...y))}),g("pocket",(p,y)=>{T([[y[0]+.02,y[1]+y[3]-.042],[y[0]+y[2]-.02,y[1]+y[3]-.042]],.0018)}),g("collar",()=>{}),g("button",(p,y)=>{p.fillStyle=e.button||Yi(o,"#ffffff",.6),p.fillRect(...y),p.fillStyle="rgba(30,20,40,.55)";for(let[b,P]of[[-1,-1],[1,1],[-1,1],[1,-1]])p.beginPath(),p.arc(b*.0011,.01+P*.0011,7e-4,0,lt),p.fill()}),S==="yukata"&&(g("front",(p,y)=>m([[-.03,.9],[-.05,.7],[-.045,.4],[-.06,.1]],.016,.16)),g("back",()=>T([[0,.08],[0,1.4]],.0016)),u(["sfront","sback"],(p,y)=>{m([[.2,1.2],[.24,1.1],[.23,1],[.27,.93]],.016,.13),m([[.36,1.2],[.34,1.1],[.38,1],[.36,.93]],.016,.11)}),g("eri",(p,y)=>{p.fillStyle=e.eri||o,p.fillRect(...y)}),g("obi",(p,y)=>{p.fillStyle=e.obi,p.fillRect(...y),bh.stripe(p,y,{w:.0035,g:.027,c:e.obi2}),p.fillStyle=e.obi3||e.obi2,p.fillRect(y[0],1.044,y[2],.009)}),g("knot",(p,y)=>{p.fillStyle=e.obi,p.fillRect(...y),bh.stripe(p,y,{w:.0035,g:.027,c:e.obi2}),m([[-.17,.05],[-.1,.02],[-.05,.02],[-.02,.012]],.013,.3),m([[.17,.05],[.1,.02],[.05,.02],[.02,.012]],.013,.3)})),i.kind==="shoe"){let p=e.sole||"#f6f3ea",y=i.panels.upper&&(b=>g("upper",(P,N)=>{for(let R of[0,.16])P.save(),P.beginPath(),P.rect(N[0],R?.158:-.02,N[2],R?.2:.178),P.clip(),P.translate(0,R),b(P,N),P.restore()}));g("sole",(b,P)=>{if(b.fillStyle=p,b.fillRect(...P),e.sole2&&(b.fillStyle=e.sole2,b.fillRect(P[0],S==="canvas"?.014:-.02,P[2],S==="canvas"?.004:.027)),S==="espa")for(let N=0;N<90;N++)b.fillStyle=N%2?"#c79a5a":"#e4c48a",b.save(),b.translate(-.15+N*.0037,0),b.transform(1,0,.6,1,0,0),b.fillRect(0,-.02,.0037,.06),b.restore()}),S==="racer"&&y(b=>{b.fillStyle=e.c2,b.beginPath(),b.moveTo(-.11,0),b.lineTo(-.045,0),b.quadraticCurveTo(-.045,.06,-.07,.125),b.lineTo(-.12,.125),b.fill(),b.beginPath(),b.moveTo(.145,0),b.lineTo(.09,0),b.quadraticCurveTo(.098,.028,.08,.08),b.lineTo(.15,.08),b.fill(),b.strokeStyle=e.c3,b.lineWidth=.007,b.lineCap="round";for(let P of[0,.014])b.beginPath(),b.moveTo(-.034+P,.028),b.quadraticCurveTo(.012+P,.034,.036+P,.062),b.stroke()}),S==="canvas"&&y(b=>{v([[-.03,.02],[-.028,.1]],e.c3||c),v([[.022,.02],[.03,.05],[.02,.09]],e.c3||c),b.fillStyle=e.c2||c,b.fillRect(-.105,.05,.022,.06)}),g("cap",(b,P)=>{b.fillStyle=p,b.fillRect(...P)}),g("lace",(b,P)=>{b.fillStyle=e.lace||"#ffffff",b.fillRect(...P)}),S==="wedge"&&g("sole",(b,P)=>{for(let N=0;N<6;N++)for(let R=0;R<95;R++)b.fillStyle=(N+R)%2?"#c79a5a":"#e4c48a",b.save(),b.translate(-.16+R*.0038,-.034+N*.0068),b.transform(1,0,N%2?.5:-.5,1,0,0),b.fillRect(0,0,.0038,.0068),b.restore()}),S==="sport"&&y(b=>{b.fillStyle=e.c2||c,b.fillRect(-.15,.046,.32,.0014),b.fillRect(-.15,.053,.32,.0014)}),g("buckle",(b,P)=>{b.fillStyle=e.metal||"#e6d3a0",b.fillRect(...P)}),g("wood",(b,P)=>{b.fillStyle=e.wood||"#d9b07c",b.fillRect(...P),e.top&&(b.fillStyle=e.top,b.fillRect(P[0],.0065,P[2],.02))}),g("strap",(b,P)=>{if(b.fillStyle=e.strap||"#c8354a",b.fillRect(...P),e.strap2){b.fillStyle=e.strap2;for(let N=0;N<26;N++)b.beginPath(),b.arc(-.1+N*.008,.03+N%2*.004-.002,.0011,0,lt),b.fill()}})}return/legs|ankles/.test(S)&&e.leg&&g("skin",(p,y)=>{let b=e.leg;if(b.p==="dots"){p.fillStyle=b.c;for(let R=0,I=.1;I<.8;I+=.02,R++)for(let B=-.36+R%2*.0125;B<.36;B+=.025)p.beginPath(),p.arc(B,I,.0034,0,lt),p.fill()}let P=.3456,N=R=>{for(let I of[-.18,.18])p.save(),p.beginPath(),p.rect(I-.178,0,.356,.9),p.clip(),p.translate(I,0),R(),p.restore()};if(b.p==="ribs"&&N(()=>{let R=P/36;for(let I=-19;I<=19;I++)p.fillStyle=b.c,p.fillRect((I+.5)*R-R*.2,0,R*.4,.9),p.fillStyle=b.c2,p.fillRect(I*R-R*.14,0,R*.28,.9)}),b.p==="cable"&&N(()=>{let R=P/6,I=.036,B=.0112;for(let H=-3;H<=3;H++){let V=H*R;for(let X of[-.5,-.4,.4,.5])p.fillStyle=b.c,p.fillRect(V+X*R-.0011,0,.0022,.9);p.fillStyle=Yi(o,b.c,.45),p.fillRect(V-B*1.55,0,B*3.1,.9);for(let X=-I;X<.9;X+=I/2)for(let[K,O]of[[.0118,b.c],[.0088,o],[.0036,b.c2]])p.strokeStyle=O,p.lineWidth=K,p.lineCap="round",p.beginPath(),p.moveTo(V-B*.78,X),p.bezierCurveTo(V-B*.78,X+I*.3,V+B*.78,X+I*.22,V+B*.78,X+I*.52),p.stroke()}}),b.p==="net"&&N(()=>{let R=P/34,I=R*1.35;p.strokeStyle=p.fillStyle=b.c,p.lineWidth=b.w||.0014;for(let B=-100;B<40;B++)for(let H of[1,-1])p.beginPath(),p.moveTo(H*B*R,0),p.lineTo(H*(B*R+.9/I*R),.9),p.stroke();for(let B=0;B*I/2<.9;B++)for(let H=-18;H<=18;H++)p.beginPath(),p.arc((H+B%2/2)*R,B*I/2,.0013,0,lt),p.fill()}),b.p==="argyle"&&N(()=>{let R=P/6,I=.098;for(let B=-1;B*I/2<.95;B++)for(let H=-4;H<=4;H++){let V=(H+(B&1)/2)*R,X=B*I/2;p.fillStyle=B&1?b.c:b.c2,p.beginPath(),p.moveTo(V,X-I/2),p.lineTo(V+R/2,X),p.lineTo(V,X+I/2),p.lineTo(V-R/2,X),p.fill()}p.strokeStyle=b.c3,p.lineWidth=.0013,p.setLineDash([.004,.002]);for(let B=-30;B<30;B++)for(let H of[1,-1])p.beginPath(),p.moveTo((B+.25)*R*H,0),p.lineTo((B+.25+.9/I)*R*H,.9),p.stroke();p.setLineDash([])}),b.p==="flora"&&N(()=>{let R=P/4;p.fillStyle=p.strokeStyle=b.c,p.lineCap="round";for(let I=-3;I<=3;I++){let B=I*R,H=(I&1)*.06;p.lineWidth=.0016,p.beginPath();for(let V=0;V<=.9;V+=.006){let X=B+Math.sin((V+H)/.12*lt)*R*.2;V?p.lineTo(X,V):p.moveTo(X,V)}p.stroke();for(let V=-.12+H;V<.95;V+=.06){let X=Math.round((V-H)/.06),K=X%2?1:-1,O=B+K*R*.2;p.save(),p.translate(O+K*.006,V+.03-.03*(X%2,0));for(let D=0;D<5;D++)p.save(),p.rotate(D*lt/5+X),p.beginPath(),p.ellipse(0,.0082,.0046,.0066,0,0,lt),p.fill(),p.restore();p.restore();for(let D of[-1,1])p.save(),p.translate(B-K*R*.12,V+.012*D),p.rotate(K*(.9+.5*D)),p.beginPath(),p.ellipse(0,.007,.0028,.0075,0,0,lt),p.fill(),p.restore()}}}),b.p==="rib"){p.fillStyle=b.c;for(let R=-.36;R<.36;R+=.0125)p.fillRect(R,0,.0036,.9)}if(b.p==="seam"){p.fillStyle=b.c;for(let R of[-.18,.18])p.fillRect(R+Math.sign(R)*.079,0,.007,.9)}if(b.p==="panel"){p.fillStyle=b.c;for(let R of[-1,1])p.beginPath(),p.moveTo(R*.235,.8),p.bezierCurveTo(R*.235,.6,R*.27,.5,R*.25,.3),p.lineTo(R*.262,.1),p.lineTo(R*.285,.1),p.bezierCurveTo(R*.275,.3,R*.3,.5,R*.262,.8),p.fill()}if(b.p==="diamond"){p.strokeStyle=b.c,p.lineWidth=.0016;let R=.03;for(let I=-1.2;I<1.2;I+=R)p.beginPath(),p.moveTo(I,0),p.lineTo(I+.42,.9),p.moveTo(I,0),p.lineTo(I-.42,.9),p.stroke()}}),r}var qi={weave:"poplin"},Nr={weave:"jersey"},dn={weave:"linen"},gx={weave:"denim"},_l={nagi:"\u30CD\u30BB\u30DE",ren:"\u30D3\u30E2\u30CA",kaya:"\u30AB\u30D4\u30DE"},Qi={nagi:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u80CC\u4E2D\u3060\u3051\u306B\u3001\u6CE2\u306E\u3057\u3057\u3085\u3046",wear:[["tee",{...Nr,c:"#eef1ee",rib:"#dfe5e3",mark:[{on:"back",m:"wave",u:0,v:1.13,s:.2,c:"#2f7f95"}]}],["wide",{...dn,c:"#39607c",edge:"#22415a",waist:"#33566f"}]],shoe:["canvas",{c:"#e9e4d6",c2:"#39607c",lace:"#ffffff",sole2:"#39607c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u8272\u306E\u30B7\u30A2\u30FC\u30B7\u30E3\u30C4\u3092\u3001\u767D\u3044\u30BF\u30F3\u30AF\u30C8\u30C3\u30D7\u306B\u91CD\u306D\u308B",wear:[["singlet",{...Nr,c:"#f6f3ea"}],["shorts",{...dn,c:"#2f4f6b",waist:"#2f4f6b"}],["sheer",{weave:"organza",c:"#8fd3e8",alpha:.4,edge:"#4f9db8",button:"#ffffff"}]],shoe:["strappy",{c:"#8a6a4c",sole:"#c9a57c"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"3\u6BB5\u306E\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u4E0B\u3078\u884C\u304F\u307B\u3069\u3001\u8272\u304C\u6DF1\u3044",wear:[["dress",{weave:"poplin",c:"#dcecee",edge:"#7fa9b4",print:[{p:"block",b:[[.2,.488,"#5f9fb4"],[.488,.738,"#9cc8d2"]]}]}]],shoe:["espa",{...dn,c:"#f4efe2"}]},{id:"run",n:"\u904B\u52D5",say:"\u8EFD\u3044\u7DE8\u307F\u76EE\u306E\u30B7\u30E3\u30C4\u3068\u3001\u3072\u3056\u4E0B\u307E\u3067\u306E\u904B\u52D5\u7528\u30BF\u30A4\u30C4",wear:[["singlet",{weave:"mesh",c:"#2a8c9c",edge:"#17606e",mark:[{on:"back",m:"two",u:0,v:1.12,s:.16,w:.02,c:"#f2b84a",c2:"#dff0ee"}]}],["runner",{weave:"poplin",c:"#1f3344",side:"#dff0ee",waist:"#16283a"}]],tights:{c:"#22313f",den:.985,hem:.3,foot:0,leg:{p:"panel",c:"#2f5e70"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#f2b84a",c2:"#e08a2c",c3:"#ffffff",sole:"#ffffff",sole2:"#2a8c9c"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u767D\u5730\u306B\u3001\u85CD\u306E\u6C34\u306E\u8F2A",wear:[["yukata",{...qi,c:"#f3f4ef",edge:"#c9d3d6",eri:"#f3f4ef",print:[{p:"ripple",g:.135,c:"#27517e",c2:"#5d9bb8",c3:"#d9604f"}],obi:"#27517e",obi2:"#4b7ba6",obi3:"#e8c56a"}]],shoe:["geta",{wood:"#c99a64",strap:"#27517e",strap2:"#ffffff"}]}],ren:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u5927\u304D\u306A\u8449\u306E\u958B\u895F\u30B7\u30E3\u30C4",wear:[["camp",{weave:"poplin",c:"#f4c23a",edge:"#b9841c",button:"#fff6dc",print:[{p:"leaf",g:.125,c:"#1f5f58",c2:"#2f8a6c",c3:"#e4503f",c4:"#fbe7a6"}]}],["shorts",{...gx,c:"#34507e",edge:"#d99a4a",stitch:"#d99a4a",waist:"#34507e"}]],shoe:["sport",{c:"#e4503f",c2:"#f7d9a0",sole:"#2a2f3c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u7389\u306E\u30C1\u30E5\u30FC\u30EB\u3092\u3001\u8D64\u3044\u30B9\u30AB\u30FC\u30C8\u306B\u91CD\u306D\u308B",wear:[["tee",{...Nr,c:"#fbf7ec",rib:"#e4503f",hemTuck:1,print:[{p:"stripe",w:.009,g:.034,c:"#26304a",from:.9,to:1.2}]}],["skirt",{...qi,c:"#d8463c",waist:"#d8463c",rib:"#26304a"}],["tulle",{weave:"organza",c:"#ffc9bd",alpha:.26,edge:"#f2a497",stitch:null,print:[{p:"dots",g:.085,w:.0062,c:"#26304a"}]}]],tights:{c:"#26304a",den:.72,leg:{p:"dots",c:"#141a2c"}},shoe:["canvas",{c:"#e4503f",c2:"#26304a",lace:"#ffffff",sole2:"#26304a"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u683C\u5B50\u306E\u30B7\u30E3\u30C4\u3092\u7FBD\u304A\u308B",wear:[["tee",{...Nr,c:"#26304a",rib:"#26304a",mark:[{on:"front",m:"sun",u:0,v:1.1,s:.15,c:"#f4c23a",c2:"#f4c23a"}]}],["shorts",{...dn,c:"#f1e6cc",waist:"#f1e6cc"}],["over",{...dn,c:"#fbf3df",edge:"#c96f4a",print:[{p:"madras",g:.105,c:"#e8743c",c2:"#2b8c8c",c3:"#f4c23a"}]}]],shoe:["espa",{...qi,c:"#e8743c"}]},{id:"run",n:"\u904B\u52D5",say:"\u81EA\u8EE2\u8ECA\u306E\u5370\u3068\u3001\u5DE6\u53F3\u3067\u8272\u306E\u3061\u304C\u3046\u305D\u3067",wear:[["tee",{weave:"mesh",c:"#f4c23a",rib:"#26304a",sleeve:"#26304a",edge:"#b9841c",mark:[{on:"front",m:"wheel",u:0,v:1.07,s:.19,c:"#26304a"}],print:[{p:"block",b:[[.8,.9,"#e4503f"]],on:["front","back"]}]}],["runner",{weave:"poplin",c:"#26304a",side:"#e4503f",waist:"#26304a"}]],tights:{c:"#1c2233",den:.985,hem:.12,foot:0,leg:{p:"panel",c:"#e4503f"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#e4503f",c2:"#a92c2c",c3:"#ffe08a",sole:"#ffffff",sole2:"#26304a"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u7D3A\u5730\u306B\u3001\u56DE\u308B\u98A8\u8ECA",wear:[["yukata",{...qi,c:"#232c4c",edge:"#131a33",eri:"#232c4c",print:[{p:"pinwheel",g:.135,c:"#f4c23a",c2:"#e4503f",c3:"#f6efe0",c4:"#232c4c"}],obi:"#f4c23a",obi2:"#e39a2a",obi3:"#e4503f"}]],shoe:["geta",{wood:"#7a4a32",strap:"#e4503f",strap2:"#ffe9b8"}]}],kaya:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"2\u672C\u305A\u3064\u306A\u3089\u3076\u3001\u7D30\u3044\u3057\u307E",wear:[["blouse",{...qi,c:"#fbf8f0",edge:"#cfc4c4",rib:"#fbf8f0",button:"#e2dccb",print:[{p:"pin",w:.0028,g:.032,twin:1,c:"#7f6aa0"}]}],["skirt",{...dn,c:"#5c4674",rib:"#4d3a63"}]],tights:{c:"#2b2336",den:.62},shoe:["strappy",{c:"#3a2c3f",sole:"#6b5148",gloss:.3}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u82B1\u3092\u6563\u3089\u3057\u305F\u30B7\u30A2\u30FC\u306E\u7FBD\u7E54\u308A",wear:[["tee",{...Nr,c:"#f7f2ea",rib:"#efe7dc",mark:[{on:"front",m:"two",u:0,v:1.09,s:.1,w:.005,c:"#d9553f",c2:"#7f6aa0"}]}],["wide",{...dn,c:"#efe9dd",waist:"#efe9dd",edge:"#c4b9a8"}],["veil",{weave:"organza",c:"#c9b3df",alpha:.42,edge:"#9c80ba",stitch:null,print:[{p:"flock",g:.07,w:.0052,c:"#f8f1ff"}]}]],shoe:["strappy",{c:"#c9a06a",sole:"#e2c79c",gloss:.3}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u6731\u8272\u306E\u5C0F\u82B1\u306E\u30EF\u30F3\u30D4\u30FC\u30B9",wear:[["dress",{...qi,c:"#fbf4ea",edge:"#d8a493",print:[{p:"floret",g:.062,c:"#d9553f",c2:"#7a8f62",c3:"#8d74ae"}]}]],shoe:["espa",{...dn,c:"#d9553f"}]},{id:"run",n:"\u904B\u52D5",say:"\u80F8\u306B2\u672C\u306E\u7DDA\u3002\u3059\u305D\u306B\u5207\u308C\u3053\u307F",wear:[["singlet",{weave:"mesh",c:"#e4553c",edge:"#a8331f",print:[{p:"stripe",w:.014,g:9,twin:1,c:"#fff6ea"},{p:"block",b:[[1.075,1.089,"#fff6ea"],[1.103,1.117,"#fff6ea"]]}]}],["runner",{weave:"poplin",c:"#2c2440",waist:"#2c2440"}]],tights:{c:"#2c2440",den:.985,hem:.46,foot:0,gloss:.12},shoe:["racer",{weave:"mesh",c:"#fbf6ec",c2:"#e4553c",c3:"#2c2440",sole:"#ffffff",sole2:"#e4553c"}]},{id:"yukata",n:"\u6D74\u8863",say:"2\u672C\u306E\u3057\u307E\u306B\u3001\u671D\u9854",wear:[["yukata",{...qi,c:"#4a3a66",edge:"#2e2244",eri:"#4a3a66",print:[{p:"pin",w:.004,g:.052,twin:1,c:"#6b5890"},{p:"asagao",g:.17,c:"#e98fa6",c2:"#a9c4ee",c3:"#7fae8c"}],obi:"#f0e2c4",obi2:"#d9b98a",obi3:"#d9553f"}]],shoe:["geta",{wood:"#3b2a2c",strap:"#e98fa6",strap2:"#ffffff"}]}]},Yn=[{id:"black",n:"\u3046\u3059\u3044\u9ED2",say:"20\u30C7\u30CB\u30FC\u30EB\u304F\u3089\u3044\u306E\u3046\u3059\u3055\u3002\u6B63\u9762\u306F\u808C\u306E\u8272\u304C\u307E\u3056\u308A\u3001\u306F\u3057\u306F\u6FC3\u3044",c:"#1b1b24",den:.46},{id:"rain",n:"\u96E8\u306E\u9752",say:"30\u30C7\u30CB\u30FC\u30EB\u304F\u3089\u3044\u3002\u3046\u3059\u3044\u9752\u304C\u3001\u8DB3\u9996\u3078\u5411\u304B\u3063\u3066\u6FC3\u304F\u306A\u308B",c:"#3f7391",den:.6},{id:"pearl",n:"\u771F\u73E0",say:"40\u30C7\u30CB\u30FC\u30EB\u304F\u3089\u3044\u3002\u5149\u306E\u3042\u305F\u308B\u6240\u304C\u3001\u3084\u308F\u3089\u304B\u304F\u5149\u308B",c:"#dcd8e2",den:.74,gloss:.42},{id:"navy",n:"\u6FC3\u3044\u7D3A",say:"80\u30C7\u30CB\u30FC\u30EB\u304F\u3089\u3044\u3002\u3064\u3084\u306E\u306A\u3044\u3001\u3057\u3063\u304B\u308A\u3057\u305F\u539A\u3055",c:"#222e52",den:.975},{id:"ribs",n:"\u3046\u306D\u7DE8\u307F",say:"\u6DF1\u3044\u7DD1\u3002\u305F\u3066\u306E\u3046\u306D\u304C\u4E26\u3076\u3001\u539A\u3044\u7DE8\u307F",c:"#2f6050",den:.99,leg:{p:"ribs",c:"#1f463a",c2:"#417866"}},{id:"cable",n:"\u306A\u308F\u7DE8\u307F",say:"\u751F\u6210\u308A\u306E\u6BDB\u7CF8\u3002\u592A\u3044\u675F\u304C\u3001\u4EA4\u308F\u308A\u306A\u304C\u3089\u4E0A\u304C\u308B",c:"#e6dac2",den:.995,leg:{p:"cable",c:"#b9a783",c2:"#f3ead7"}},{id:"net",n:"\u7D30\u304B\u3044\u3042\u307F\u76EE",say:"\u58A8\u8272\u306E\u7CF8\u306E\u3001\u5C0F\u3055\u306A\u3072\u3057\u5F62\u3002\u3042\u307F\u76EE\u306E\u9593\u306B\u808C\u304C\u898B\u3048\u308B",c:"#5a5566",den:.1,leg:{p:"net",c:"#1d1c26"}},{id:"dots",n:"\u5C0F\u3055\u306A\u6C34\u7389",say:"\u7D2B\u304C\u304B\u3063\u305F\u9ED2\u306E\u3001\u3059\u3051\u308B\u5730\u3002\u6C34\u7389\u3060\u3051\u304C\u6FC3\u3044",c:"#4a3a56",den:.52,leg:{p:"dots",c:"#20162b"}},{id:"argyle",n:"\u3072\u3057\u5F62\u306E\u683C\u5B50",say:"\u8336\u3068\u304B\u3089\u3057\u8272\u3002\u753A\u306E\u9769\u3050\u3064\u306B\u5408\u3046\u3001\u539A\u3044\u7DE8\u307F",c:"#6b4a38",den:.99,leg:{p:"argyle",c:"#6b4a38",c2:"#b98436",c3:"#efe0c0"}},{id:"flora",n:"\u82B1\u306E\u7E54\u308A\u67C4",say:"\u3048\u3093\u3058\u8272\u3002\u3059\u3051\u308B\u5730\u306B\u3001\u82B1\u3068\u3064\u308B\u304C\u539A\u304F\u6D6E\u304B\u3076",c:"#8a3f57",den:.6,leg:{p:"flora",c:"#561f35"}}],Ed={id:"plain",wear:[["camp",{weave:"poplin",c:"#f2f1ec",edge:"#b9b6ae",button:"#ffffff"}],["shorts",{weave:"linen",c:"#4a5262",edge:"#2e3543",waist:"#4a5262"}]],shoe:["canvas",{c:"#f4f1ea",c2:"#cfcac0",lace:"#ffffff",sole2:"#a9a59b"}]};var qn=[{id:"nagi-no",who:"kaya",n:"\u51EA\u306E\u30AB\u30B7\u30E5\u30AF\u30FC\u30EB",say:"\u524D\u3067\u91CD\u306D\u3066\u53F3\u306E\u8170\u3067\u7D50\u3076\u3001\u9577\u3044\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u3059\u305D\u306F\u524D\u304C\u77ED\u304F\u3001\u5F8C\u308D\u304C\u9577\u3044",items:"\u9EA6\u308F\u3089\u5E3D\u5B50\u3001\u771F\u73E01\u7C92\u306E\u9996\u98FE\u308A\u3001\u91D1\u306E\u5E73\u3089\u306A\u30B5\u30F3\u30C0\u30EB",band:0,wear:[["kachi",{weave:"poplin",amt:.6,c:"#fbfcfa",edge:"#c9dde4",back:"#cfe6ee",stitch:null,fold:"#a9cbd9",print:[{p:"dip",c:"#a4d8e8",from:.2,to:.95}],parts:{trim:"#d9b25a",sash:"#f3f8f8"}}],["strawhat",{weave:"none",c:"#ead2a0",edge:"#b98f52",parts:{ribbon:"#5fa9c4",tail:"#5fa9c4"}}],["pearl",{weave:"none",c:"#fffaf2",gloss:.6,parts:{chain:"#d9b25a"}}]],shoe:["strappy",{c:"#d9b25a",sole:"#ecd9a8",gloss:.6}]},{id:"yubae",who:"kaya",band:0,n:"\u5915\u6620\u3048\u306EV\u30CD\u30C3\u30AF",say:"\u305D\u3067\u306E\u306A\u3044V\u30CD\u30C3\u30AF\u3068\u3001\u8170\u306E\u9AD8\u3044\u5E83\u3044\u30BA\u30DC\u30F3\u3002\u3046\u3059\u3044\u9577\u3044\u7FBD\u7E54\u308A\u3092\u91CD\u306D\u308B",items:"\u3057\u305A\u304F\u5F62\u306E\u91D1\u306E\u8033\u98FE\u308A\u3001\u7D30\u3044\u9769\u306E\u5E2F\u3001\u7DE8\u3093\u3060\u304B\u3054\u30D0\u30C3\u30B0",wear:[["vtop",{weave:"poplin",amt:.6,c:"#f08a72",back:"#e07c66",edge:"#c65a48",stitch:null,fold:"#b9474a",parts:{trim:"#fbd9b8"}}],["flow",{...dn,amt:.6,c:"#f9c9a8",back:"#eeb48e",edge:"#d99a78",waist:"#f9c9a8",fold:"#d08a62",print:[{p:"dip",c:"#ee9a72",from:.05,to:.55}]}],["haori",{weave:"organza",c:"#f7a58a",alpha:.42,edge:"#e2765c",stitch:null,fold:"#dc6f5a",print:[{p:"dip",c:"#ea7a80",from:.3,to:.95,on:["front","back"]}],parts:{trim:"#0f6b6b"}}],["belt",{weave:"leather",c:"#0f6b6b",gloss:.3,parts:{buckle:"#e6bd58"}}],["hoops",{weave:"none",c:"#e6bd58",gloss:.8}],["basket",{weave:"none",c:"#dcb277",edge:"#8f6233",band:"#0f6b6b",parts:{handle:"#8a5a34"}}]],shoe:["strappy",{c:"#0f6b6b",sole:"#d9b98a",gloss:.3}]},{id:"yoru",who:"kaya",band:0,n:"\u591C\u306E\u6D77\u306E\u30EA\u30CD\u30F3",say:"\u9EBB\u306E\u3001\u4E0A\u4E0B\u304C\u7D9A\u304F\u3064\u306A\u304E\u3002\u80CC\u4E2D\u3092\u5C11\u3057\u958B\u3051\u3001\u5E45\u306E\u5E83\u3044\u5E03\u3067\u8170\u3092\u3057\u3081\u308B",items:"\u7D79\u306E\u30B9\u30AB\u30FC\u30D5\u3001\u9280\u306E\u8155\u8F2A\u3001\u30B5\u30F3\u30B0\u30E9\u30B9\u3001\u9EBB\u3072\u3082\u306E\u539A\u5E95\u30B5\u30F3\u30C0\u30EB",wear:[["vback",{...dn,amt:.8,c:"#2b3b63",back:"#26345a",edge:"#141f3d",stitch:null,fold:"#17233f",parts:{trim:"#3c4f7d"}}],["linenpant",{...dn,amt:.8,c:"#2b3b63",edge:"#141f3d",waist:"#2b3b63",fold:"#17233f"}],["obisash",{...dn,amt:.5,c:"#efe6d2",edge:"#c9bb9c",fold:"#b6a684"}],["scarf",{weave:"none",c:"#e9edf2",c2:"#5e76ac",gloss:.5}],["bangle",{weave:"none",c:"#d7dde6",gloss:.9}],["shades",{weave:"none",c:"#2a2f3c",gloss:.7,parts:{lens:"#0c0f18",frame:"#c4ccd8"}}]],shoe:["wedge",{...dn,c:"#efe6d2",gloss:.05}]}],vx=["tee","singlet","camp","over","blouse","dress","yukata","knit","kachi","vtop","vback"],xx=["skirt","wide","shorts","runner","dress","yukata","slim","kachi","flow","linenpant"];function Rd(i){let e=i.wear.filter(([,n])=>!(n.alpha<1)).map(([n])=>n),t=[];return e.some(n=>vx.includes(n)&&n!=="over")||t.push("\u900F\u3051\u306A\u3044\u4E0A\u7740\u304C\u306A\u3044"),e.some(n=>xx.includes(n))||t.push("\u900F\u3051\u306A\u3044\u30B9\u30AB\u30FC\u30C8\u304B\u30BA\u30DC\u30F3\u304C\u306A\u3044"),t}var yx=/^slim$/,Cd=[.941,.69,.643];async function Pd(i){let e=await fetch(i);if(!e.ok)throw new Error("wear.bin "+e.status);let t=new Uint8Array(await e.arrayBuffer());t[0]===31&&t[1]===139&&(t=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let n=new DataView(t.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a={};for(let l of s)a[l.name]={h:l,make(){if(this.g)return this.g;let f=t.slice(r+l.at,r+l.at+l.bin).buffer,g=new zt,u=l.n,m=0,v=(T,x)=>{let h=new T(f,m,x);return m+=h.byteLength,h};g.setIndex(new Et(v(Uint16Array,l.ni),1));for(let[T,x,h,_]of[["position",Uint16Array,3,1],["uv",Uint16Array,2,1],["normal",Int8Array,3,1],["si",Uint8Array,4,0],["sw",Uint8Array,4,1],["ex",Uint8Array,3,1]])g.setAttribute(T,new Et(v(x,u*h),h,!!_));return this.g=g}};let o=l=>{let f=l.geometry,g=f.attributes,u=l.material.uniforms,m=u.map.value.image,v=document.createElement("canvas");v.width=m.width,v.height=m.height;let T=v.getContext("2d",{willReadFrequently:!0});T.drawImage(m,0,0);let x=T.getImageData(0,0,v.width,v.height).data,h=[];for(let _=0;_<g.position.count;_++){if(g.sway.getX(_)>0||Math.hypot(...Cd.map((M,d)=>g.shade.getComponent(_,d)-M))>.03)continue;let S=Math.abs(u.uLo.value.x+g.position.getX(_)*u.uSz.value.x),w=u.uLo.value.y+g.position.getY(_)*u.uSz.value.y;if(!(S>.5||w>1.31&&w<1.36&&S<.05))continue;let E=(Math.min(v.height-1,Math.floor(g.uv.getY(_)*v.height))*v.width+Math.min(v.width-1,Math.floor(g.uv.getX(_)*v.width)))*4;h.push([x[E],x[E+1],x[E+2]])}return h.length?(h.sort((_,S)=>_[0]+_[1]+_[2]-S[0]-S[1]-S[2]),h[Math.floor(h.length*.6)].map(_=>_/255)):[.95,.8,.7]};function c(l,f,g){g=g||{};let u=Rd(f);if(u.length)throw new Error(f.id+"\uFF1A"+u.join("\u3001"));let m=l.root.children.find(oe=>oe.isMesh&&oe.geometry.attributes.shade),v=m.material.uniforms,T=m.geometry,x=g.px||900,h=new jt,_=[],S=o(m),w=l.root.children.filter(oe=>oe.isMesh&&oe.geometry.attributes.shade).map(oe=>{let ye=oe.geometry,me=ye.attributes,Ge=ye.index,Pe=Ge?Ge.count:me.position.count,Ee=Ge?ee=>Ge.getX(ee):ee=>ee,U=[],C=(ee,pe)=>f.band===0&&pe>1.4&&Math.hypot(...[.788,.737,.796].map((he,be)=>me.shade.getComponent(ee,be)-he))<.012;for(let ee=0;ee<Pe;ee+=3){let pe=Ee(ee),he=Math.abs(v.uLo.value.x+me.position.getX(pe)*v.uSz.value.x),be=v.uLo.value.y+me.position.getY(pe)*v.uSz.value.y,Ae=me.sway.getX(pe)>0||Math.abs(me.shade.getZ(pe)-.353)<.004,de=Math.hypot(...Cd.map((ge,Re)=>me.shade.getComponent(pe,Re)-ge))<.03;C(pe,be)||(Ae||be>1.355||de&&(he>.53||he<.075&&be>1.308))&&U.push(pe,Ee(ee+1),Ee(ee+2))}return ye.setIndex(U),[ye,Ge]}),E=Array.from({length:6},()=>new te),M=Array.from({length:6},()=>new te),d={uB:v.uB,uFig:v.uFig||hd(),uBr:v.uBr,uH:v.uH,uAt:v.uAt,uSway:{value:new te},uHip:{value:new te},uHang:{value:[new te(0,-1,0),new te(0,-1,0)]},uJ:{value:E},uArm:{value:M}},A=(()=>{let oe=document.createElement("canvas");oe.width=oe.height=4;let ye=oe.getContext("2d");return ye.fillStyle="#fff",ye.fillRect(0,0,4,4),oe})();function F(oe,ye,me){let Ge=a[oe];if(!Ge)throw new Error("\u670D\u304C\u306A\u3044 "+oe);let Pe=Ge.make(),Ee=new hr(ye?Td(Ge.h,ye,Math.min(ye.px||x,2048/Math.max(...Ge.h.size))):A);Ee.colorSpace=hn,Ee.flipY=!1,Ee.anisotropy=8;let U=f.line&&!(me.alpha<1)?f.line:0,C=_h(d,Ge.h,Ee,{toon:f.toon,...me}).concat(U?_h(d,Ge.h,Ee,{...me,edge:U}):[]),ee=C.map((pe,he)=>{let be=new Mt(Pe,pe);return be.frustumCulled=!1,be.renderOrder=me.alpha<1?20+he:0,h.add(be),be});return _.push({name:oe,L:ee,t:Ee,g:Pe}),ee}let p=(oe,ye)=>oe.forEach(me=>me.geometry=ye),y=(oe,ye)=>{let me=a[oe],Ge=me.make().clone(),Pe=Ge.attributes.position,Ee=me.h.lo,U=me.h.hi,C=[];for(let ee=0;ee<Ge.index.count;ee+=3){let pe=[0,1,2].map(he=>Ge.index.getX(ee+he));pe.some(he=>ye(Math.abs(Ee[0]+Pe.getX(he)*(U[0]-Ee[0])),Ee[1]+Pe.getY(he)*(U[1]-Ee[1])))&&C.push(...pe)}return Ge.setIndex(C),Ge},b=f.wear.filter(([,oe])=>!(oe.alpha<1)).map(([oe])=>a[oe].h.hide),P=Math.max(0,...b.map(oe=>oe.arm||0)),N=Math.min(9,...b.map(oe=>oe.leg||9)),R=a[f.shoe[0]].h.hide.foot,I=f.tights,B={weave:"skin",amt:0,tone:S};{let oe=F("arms",null,B);P&&p(oe,y("arms",ye=>ye>P))}{let oe=F("chest",null,{...B,grow:-.0015});P&&p(oe,y("chest",ye=>ye<.07))}let H=I?{weave:I.weave||"tights",base:I.c,tone:null,under:S,den:I.den,gloss:I.gloss||0,amt:I.den<.9?.25:.5}:null,V=N>1?.8:N;(!I||I.hem)&&!a[f.shoe[0]].h.hide.shin&&p(F("legs",null,B),y("legs",(oe,ye)=>ye<(I?I.hem+.02:V))),I&&p(F("legs",{c:I.c,leg:I.leg,px:I.leg?2200:0},{...H,grow:.0016,lift:.001}),y("legs",(oe,ye)=>ye<V&&ye>(I.hem||0))),R&&I&&I.foot!==0&&a.ankles&&F("ankles",{c:I.c,leg:I.leg,px:I.leg?2200:0},{...H,grow:.0016,lift:.001}),R||(I&&I.foot!==0?F("feet",{c:I.c},{...H,grow:4e-4}):F("feet",{c:"#ffffff",parts:{nail:"#ffd9d0"}},B));let X=new Je(0,-1,0,1),K=new te,O=new Je(0,-1,0,1),D=new te,z=new te(0,0,1),G=.745,j=0,J=oe=>f.wear.some(([ye])=>ye===oe),k=f.wear.filter(([oe])=>a[oe].h.hide.hem),Z=J("skirt"),ie=Z?9:Math.min(9,...k.filter(([oe,ye])=>oe!=="over"&&!(ye.alpha<1)).map(([oe])=>a[oe].h.hide.hem)),re={tee:.013,singlet:.012,camp:.016,blouse:.014,over:.026,sheer:.025,veil:.03,tulle:.026,haori:.052},Y={knit:.005,taper:.01,slim:.01,barrel:.01,trail:.022,float:.03,bishop:.006,letter:.02,lapel:.026,belt:.016,post:.023,cape:.034,umbrella:.004,strawhat:.004,pearl:.012,kachi:.006,flow:.01,linenpant:.01,basket:.003,hoops:.004,scarf:.004,bangle:.003,shades:.014,obisash:.014};for(let[oe,ye]of f.wear){let me=k.some(([Pe])=>Pe===oe),Ge=Z&&me&&!(ye.alpha<1);F(oe,ye,{stick:oe==="umbrella"?X:oe==="basket"?O:null,grip:oe==="basket"?D:K,aim:oe==="basket"?z:null,back:ye.back,lift:Y[oe]?Y[oe]:ye.alpha<1?.045:oe==="over"?.013:me?.009:Z?.014:.004,strap:oe==="singlet"||oe==="dress"?.034:/^(kachi|vtop|vback)$/.test(oe)?.02:0,weave:ye.weave,base:ye.c,alpha:ye.alpha,gloss:ye.gloss,amt:ye.amt,scale:ye.scale,pad:Ge?0:re[oe],drape:me?[1.5,0]:null,toon:/^(flow|linenpant)$/.test(oe)?.3:f.toon&&yx.test(oe)?.45:f.toon,cape:oe==="cape"?.043:0,dent:/^(cape|umbrella|strawhat|pearl|hoops|scarf|bangle|basket|shades)$/.test(oe)?0:oe==="singlet"||oe==="dress"||oe==="kachi"||oe==="vtop"||oe==="vback"||oe==="knit"?.05:.046,tuck:Ge?[.985,.19]:null,clip:Ge?[.978,9]:!me&&ie<9&&!(ye.alpha<1)?[-9,ie+.03]:null}).forEach(Pe=>{oe!=="over"&&me&&J("over")&&(Pe.geometry=y(oe,(Ee,U)=>Ee<(U>1?.1:.15)))})}{let[oe,ye]=f.shoe;F(oe,ye,{lift:.003,fine:a[oe].h.panels.upper,weave:ye.weave||(oe==="strappy"?"leather":oe==="geta"?"wood":oe==="canvas"?"poplin":"none"),gloss:ye.gloss==null?.06:ye.gloss})}l.root.add(h);let se=a[f.shoe[0]].h.lift*v.uH.value,Q=oe=>({p:oe.clone(),v:new te}),ne=Q(new te),fe=[Q(new te(0,-1,0)),Q(new te(0,-1,0))],xe=new te,ce=new te,Se=new te,Me=new te,Te=!0,He=(oe,ye,me,Ge)=>{for(let Pe=0,Ee=Math.max(1,Math.ceil(Ge/.008)),U=Ge/Ee;Pe<Ee;Pe++)oe.v.addScaledVector(xe.copy(ce).sub(oe.p).multiplyScalar(ye).addScaledVector(oe.v,-me),U),oe.p.addScaledVector(oe.v,U)},ke=(oe,ye)=>(ye.copy(l.bone(oe)).sub(v.uAt.value).divideScalar(v.uH.value),ye);function W(oe,ye){ye=ye||{};let me=ye.yaw||0,Ge=ye.v||0,Pe=v.uB.value,Ee=Math.sin(me),U=Math.cos(me);["leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot"].forEach((ee,pe)=>ke(ee,E[pe])),["leftUpperArm","leftLowerArm","leftHand","rightUpperArm","rightLowerArm","rightHand"].forEach((ee,pe)=>ke(ee,M[pe]));{let ee=M[4],pe=M[5];K.copy(pe).addScaledVector(xe.copy(pe).sub(ee).normalize(),.075);let he=Math.min(1,(K.y+se/v.uH.value)/G),be=Math.sqrt(1-he*he),Ae=Math.cos(me),de=Math.sin(me);xe.set((-.8*Ae+.6*de)*be,-he,(.8*de+.6*Ae)*be);let ge=Math.max(0,Math.min(1,(Ge-.8)/1.2));j+=(ge-j)*(Te?1:1-Math.exp(-oe/.18));let Re=.42*Math.max(0,Math.min(1,((pe.x-(E[0].x+E[3].x)/2)*Ee+(pe.z-(E[0].z+E[3].z)/2)*U)/.2));xe.lerp(ce.set(-Ee*Re-Ae*.08,-.9,-U*Re+de*.08),j).normalize(),X.set(xe.x,xe.y,xe.z,1),K.addScaledVector(xe,-.035*j),K.x-=Ae*.02*j,K.z+=de*.02*j}if(ye.hold){let pe=(he,be,Ae,de,ge)=>ge.set(Pe[51].x*he+Pe[51].y*be+Pe[51].z*Ae+Pe[51].w*de,Pe[52].x*he+Pe[52].y*be+Pe[52].z*Ae+Pe[52].w*de,Pe[53].x*he+Pe[53].y*be+Pe[53].z*Ae+Pe[53].w*de);pe(-.6125,1.2475,-.025,1,K),pe(0,0,-1,0,xe).normalize(),xe.y-=.7*(1-.6*j),xe.normalize(),X.set(xe.x,xe.y,xe.z,1),K.addScaledVector(xe,-.03*j)}{let ee=M[1],pe=M[2],he=Math.sin(me),be=Math.cos(me),Ae=Math.min(1,Ge/5);D.copy(pe).addScaledVector(xe.copy(pe).sub(ee).normalize(),.078),D.x+=be*.012,D.z-=he*.012,xe.set(be*(.1+.16*Ae)-Ee*.24*Ae,-1,-he*(.1+.16*Ae)-U*.24*Ae).normalize(),O.set(xe.x,xe.y,xe.z,1),z.set(Ee,0,U)}d.uHip.value.copy(E[0]).add(E[3]).multiplyScalar(.5);let C=d.uHip.value;Te&&Se.copy(C),Me.copy(C).sub(Se).divideScalar(Math.max(oe,.001)),Se.copy(C),ce.set(-Ee*Math.min(.09,Ge*.017)-Me.x*.05,-Math.max(-.4,Math.min(.4,Me.y))*.05,-U*Math.min(.09,Ge*.017)-Me.z*.05),Te&&(ne.p.copy(ce),ne.v.set(0,0,0)),He(ne,90,11,Math.min(oe,.05)),d.uSway.value.copy(ne.p),[["left",1],["right",-1]].forEach(([,ee],pe)=>{let he=(pe?15:7)*3;ce.set(-Pe[he].y,-Pe[he+1].y,-Pe[he+2].y).multiplyScalar(.22);let be=Math.max(0,-Pe[he+1].x*ee),Ae=.3+.55*be+Ge*.05,de=.16+.1*be;ce.x+=Math.cos(me)*ee*de-Ee*Ae,ce.z+=-Math.sin(me)*ee*de-U*Ae,ce.y-=1,ce.normalize(),Te&&(fe[pe].p.copy(ce),fe[pe].v.set(0,0,0)),He(fe[pe],70,9,Math.min(oe,.05)),d.uHang.value[pe].copy(fe[pe].p)}),Te=!1}return{root:h,step:W,off:()=>{l.root.remove(h);for(let[oe,ye]of w)oe.setIndex(ye);for(let oe of _){oe.t.dispose();for(let ye of oe.L)ye.material.dispose(),ye.geometry!==oe.g&&ye.geometry.dispose()}},lift:se,reset(){Te=!0},tris:_.reduce((oe,ye)=>oe+ye.L[0].geometry.index.count/3,0)+T.index.count/3,draws:_.reduce((oe,ye)=>oe+ye.L.length,1),skin:S,U:d,made:_}}return{dress:c,items:a}}var Ct=i=>document.getElementById(i),kt=new URLSearchParams(location.search),wh=(i,e,t)=>Math.max(e,Math.min(t,i)),Fd=Object.keys(Qi),Eh={stand:["\u7ACB\u3064",0],walk:["\u6B69\u304F",1.4],run:["\u8D70\u308B",5]},ot={who:kt.get("who")||"nagi",look:kt.get("look")||"town",act:kt.get("act")||"stand"};ot.who!=="all"&&!Qi[ot.who]&&(ot.who="nagi");Qi.nagi.some(i=>i.id===ot.look)||(ot.look="town");Eh[ot.act]||(ot.act="stand");var Ki=!!Ct("six"),zr=!!Ct("tight"),Rh={full:["\u5168\u8EAB",1,.83],near:["\u5E03\u3092\u8FD1\u304F\u3067",.27,.3]};zr&&(ot.look="plain",ot.tight=Yn.some(i=>i.id===kt.get("tight"))?kt.get("tight"):Yn[0].id,ot.view=Rh[kt.get("view")]?kt.get("view"):"full",ot.who==="all"&&(ot.who="nagi"));Ki&&(ot.look=qn.some(i=>i.id===kt.get("look"))?kt.get("look"):qn[0].id,ot.who=qn.find(i=>i.id===ot.look).who);var wl=null,Bd=null,Ws=[],Id=0,Ji=+(kt.get("yaw")||-.45),Vs=+(kt.get("pitch")||.06),wi=+(kt.get("zoom")||1),ji=+(kt.get("high")||.83),Sh=0,Ur=[1,1],Ml={},Th=new Ho({canvas:Ct("cv"),antialias:!0,preserveDrawingBuffer:kt.has("still")}),Sl=new sr,Hs=new qt(20,1,.05,60),Ch=[230/255,236/255,234/255];Nt.uBg.value.setRGB(...Ch);Nt.uTop.value.setRGB(...Ch);Nt.uFog.value=0;Nt.uDay.value=1;Nt.uKeep.value=0;Nt.uSun.value.set(.5,.72,.62).normalize();Nt.uSunC.value.set(.5,.46,.38);Nt.uSkyC.value.set(.66,.7,.76);Nt.uGndC.value.set(.5,.5,.48);Sl.background=new st().setRGB(...Ch,Ut);var _x=new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU;void main(){float r=length(vU);gl_FragColor=vec4(.1,.14,.2,.3*smoothstep(1.,.1,r));}"}),Ld=Fd.map(()=>{let i=new Mt(new Ui(.8,.8).rotateX(-Math.PI/2),_x);return i.position.y=.002,i.renderOrder=-1,Sl.add(i),i});function bl(){Ki&&(ot.who=qn.find(i=>i.id===ot.look).who);for(let i in Ml)Ml[i].h.root.visible=!1;Ws=(ot.who==="all"?Fd:[ot.who]).map(i=>{let e=Ml[i]||(Ml[i]={h:wl.make(i),w:null,look:""});return e.h.root.parent||Sl.add(e.h.root),e.h.root.visible=!0,e.look!==ot.look+ot.tight&&(e.w&&e.w.off(),e.w=Bd.dress(e.h,zr?{...Ed,tights:Yn.find(t=>t.id===ot.tight)}:(Ki?qn:Qi[i]).find(t=>t.id===ot.look),{px:innerWidth>820?1e3:760}),e.look=ot.look+ot.tight),e.w.reset(),e});for(let i=0;i<30;i++)Al(1/60);Ih()}function Al(i){let e=Eh[ot.act][1],t=Ws.length;Id+=i,Ws.forEach(({h:n,w:s},r)=>{let a=(r-(t-1)/2)*.95;n.set({mode:"run",x:a,y:s.lift,z:0,yaw:0,v:e*(e>3?.55+.45*n.body.power:1),vy:0,bank:0,pitch:0,tilt:0,surf:0,coast:!1},Id,i),s.step(i,{v:e,yaw:0}),Ld[r].position.x=a}),Ld.forEach((n,s)=>{n.visible=s<t})}function Or(){let i=Ur[0]/Ur[1],e=(Ws.length-1)*.95,t=Math.max(1.95,(1.02+e*Math.abs(Math.cos(Ji)))/i),n=t/2/Math.tan(Hs.fov*Math.PI/360)*wi+.3;Hs.aspect=i,Hs.position.set(Math.sin(Ji)*Math.cos(Vs)*n,ji+Math.sin(Vs)*n,Math.cos(Ji)*Math.cos(Vs)*n),Hs.lookAt(0,ji,0),Hs.updateProjectionMatrix(),Th.render(Sl,Hs)}function Ph(){let i=innerWidth,e=innerHeight,t=i>820,n=Ct("panel").getBoundingClientRect(),s=Math.max(80,t?i-n.width:i),r=Math.max(80,t?e:e-n.height);Ur[0]===s&&Ur[1]===r||(Ur=[s,r],Th.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),Th.setSize(s,r),Ws.length&&Or())}function Ih(){for(let e of Ki?["act"]:zr?["who","tight","act","view"]:["who","look","act"])for(let t of Ct(e).children)t.setAttribute("aria-pressed",t.dataset.v===ot[e]);if(Ki){let e=qn.findIndex(n=>n.id===ot.look),t=qn[e];Ct("num").textContent=e+1+" / "+qn.length,Ct("name").textContent=t.n,Ct("say").textContent=t.say,Ct("items").textContent="\u5C0F\u7269\uFF1A"+t.items,Ct("by").textContent="\u7740\u3066\u3044\u308B\u4EBA\uFF1A"+_l[t.who]}else if(zr){let e=Yn.findIndex(t=>t.id===ot.tight);Ct("num").textContent=e+1+" / "+Yn.length,Ct("name").textContent=Yn[e].n,Ct("say").textContent=Yn[e].say}else Ct("say").textContent=ot.who==="all"?"":Qi[ot.who].find(e=>e.id===ot.look).say;let i=new URLSearchParams(location.search);for(let e in ot)i.set(e,ot[e]);history.replaceState(null,"","?"+i)}var Gs=(i,e)=>{Ct(i).innerHTML=Object.entries(e).map(([t,n])=>`<button data-v="${t}">${n}</button>`).join(""),Ct(i).addEventListener("click",t=>{let n=t.target.closest("button");!n||!wl||(ot[i]=n.dataset.v,i==="view"&&Nd(),i==="act"||i==="view"?Ih():bl())})},Nd=()=>{[,wi,ji]=Rh[ot.view]},Dd=(i,e)=>{for(let[t,n]of[["prev",-1],["next",1]])Ct(t).addEventListener("click",()=>{if(!wl)return;let s=e.length,r=e.findIndex(a=>a.id===ot[i]);ot[i]=e[(r+n+s)%s].id,bl()})};Ki?Dd("look",qn):zr?(Gs("who",_l),Gs("tight",Object.fromEntries(Yn.map(i=>[i.id,i.n]))),Gs("view",Object.fromEntries(Object.entries(Rh).map(([i,e])=>[i,e[0]]))),kt.has("zoom")||Nd(),Dd("tight",Yn)):(Gs("who",{..._l,all:"3\u4EBA"}),Gs("look",Object.fromEntries(Qi.nagi.map(i=>[i.id,i.n]))));Gs("act",Object.fromEntries(Object.entries(Eh).map(([i,e])=>[i,e[0]])));{let i=new Map,e=Ct("cv"),t=0,n=s=>{wi=wh(wi*s,.16,1.6),wi>.98&&(ji=.83)};e.addEventListener("pointerdown",s=>{e.setPointerCapture(s.pointerId),i.set(s.pointerId,[s.clientX,s.clientY]),t=0}),e.addEventListener("pointermove",s=>{let r=i.get(s.pointerId);if(r&&(i.size===1&&(Ji-=(s.clientX-r[0])*.008,wi<.98?ji=wh(ji+(s.clientY-r[1])*.0022*wi,.05,1.55):Vs=wh(Vs+(s.clientY-r[1])*.006,-.1,1.2)),r[0]=s.clientX,r[1]=s.clientY,i.size===2)){let[a,o]=[...i.values()],c=Math.hypot(a[0]-o[0],a[1]-o[1]);t&&n(t/c),t=c}});for(let s of["pointerup","pointercancel"])e.addEventListener(s,r=>{i.delete(r.pointerId),t=0});e.addEventListener("wheel",s=>{s.preventDefault(),n(Math.exp(s.deltaY*.001))},{passive:!1}),addEventListener("keydown",s=>{s.key==="ArrowLeft"?Ji-=.1:s.key==="ArrowRight"&&(Ji+=.1)})}addEventListener("resize",Ph);new ResizeObserver(Ph).observe(Ct("panel"));function Ud(i){requestAnimationFrame(Ud);let e=Math.min(.05,(i-Sh)/1e3);Sh=i,!document.hidden&&(Al(e),Or())}(async()=>{Ph(),Ih();try{[wl,Bd]=await Promise.all([Sd("frame.bin?v=11"),Pd(Ki?"resort.bin?v=1":"wear.bin?v=4")]),bl()}catch(i){Ct("msg").textContent="\u670D\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}if(Ct("msg").hidden=!0,window.__wear={st:ot,dress:bl,pose:Al,draw:Or,view(i){[Ji,Vs,wi,ji]=i,Or()},get men(){return Ws}},kt.has("still")){for(let i=0;i<+(kt.get("still")||0);i++)Al(1/60);Or()}else requestAnimationFrame(i=>{Sh=i,Ud(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
