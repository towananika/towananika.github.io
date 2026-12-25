(()=>{var Bd=Object.create;var ru=Object.defineProperty;var Nd=Object.getOwnPropertyDescriptor;var kd=Object.getOwnPropertyNames;var Ud=Object.getPrototypeOf,Od=Object.prototype.hasOwnProperty;var au=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var An=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var zd=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of kd(e))!Od.call(n,s)&&s!==t&&ru(n,s,{get:()=>e[s],enumerable:!(i=Nd(e,s))||i.enumerable});return n};var Tn=(n,e,t)=>(t=n!=null?Bd(Ud(n)):{},zd(e||!n||!n.__esModule?ru(t,"default",{value:n,enumerable:!0}):t,n));var dl=An((I2,fl)=>{(function(n){"use strict";let e=(f,v,x)=>f.map((E,_)=>E+v[_]*(x??1)),t=(f,v)=>f.map((x,E)=>x-v[E]),i=(f,v)=>f[0]*v[0]+f[1]*v[1]+f[2]*v[2],s=f=>{let v=Math.hypot(f[0],f[1],f[2])||1;return[f[0]/v,f[1]/v,f[2]/v]},r=(f,v)=>[f[1]*v[2]-f[2]*v[1],f[2]*v[0]-f[0]*v[2],f[0]*v[1]-f[1]*v[0]],a=(f,v,x)=>f.map((E,_)=>E+(v[_]-E)*x),o=(f,v,x)=>f+(v-f)*x,c=(f,v,x)=>Math.max(v,Math.min(x,f)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function d(f,v,x){let E=s(a(v,s(e(f,v,.42)),x)),_=i(E,f),h=c(_,-.342,.588),y=s(r(f,[1,0,0])),S=t(E,f.map(T=>T*_)),A=i(S,y)>.02?s(S):y;return s(e(A.map(T=>T*Math.sqrt(1-h*h)),f,h))}function m(f,v){let x=f.q,E=s(x.sp),_=(O,B,z)=>{let W=[Math.cos(B),z||0,-Math.sin(B)],J=i(O,W);return s(t(W,[O[0]*J,O[1]*J,O[2]*J]))},h=s([Math.cos(x.pt||0),x.pdrop||0,-Math.sin(x.pt||0)]),y=_(E,x.pt||0,(x.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=e(S.pel,E,l.lo);let A=s(x.ch),T=_(A,x.tw||0,-(x.pdrop||0)*.5),w=r(T,A),p=s(x.hd);S.che=e(S.wai,A,l.up),S.nec=e(e(S.che,s(a(A,p,.4)),l.neck),w,.008),S.hea=e(e(S.nec,p,l.head*.92),[0,0,1],.012);for(let[O,B]of[["L",1],["R",-1]]){let z=x["g"+O]||0,W=s(x["a"+O]),J=Math.max(0,W[1]+.25);S["sh"+O]=e(e(e(S.che,T,(l.sh-J*.022)*B),A,-.034+J*.05+(x.br||0)*.02),w,z),S["el"+O]=e(S["sh"+O],W,l.ua);let j=s(x["f"+O]);S["wr"+O]=e(S["el"+O],j,l.fa),S["fd"+O]=j,S["ha"+O]=e(S["wr"+O],j,.075),S["hi"+O]=e(e(S.pel,h,l.hip*B),E,-.03);let ee=s(x["t"+O]),U=s(x["s"+O]);S["kn"+O]=e(S["hi"+O],ee,l.thigh),S["an"+O]=e(S["kn"+O],U,l.shin);let ce=x["p"+O],re=x["y"+O]||0,Y=[Math.sin(re),0,Math.cos(re)],le=s(t(Y,[U[0]*i(Y,U)*.3,U[1]*i(Y,U)*.3,U[2]*i(Y,U)*.3])),Z=x["d"+O]?s(x["d"+O]):d(U,Y,c(ce,0,1)),ae=s(r([1,0,0],Z));!x["d"+O]&&ae[1]>0&&Math.abs(ae[1])>.02&&ce<.2&&ae.forEach((Me,ve)=>ae[ve]=-Me);let me=i(ae,U)<0?ae.map(Me=>-Me):ae;S["fw"+O]=Z,S["so"+O]=me,S["tw"+O]=x["e"+O]?s(x["e"+O]):s(e(Z,me,-.62*c(ce,0,1)*(U[2]<-.1&&U[1]<-.5?1:.25))),S["he"+O]=e(e(S["an"+O],Z,-.052),me,l.ank),S["ba"+O]=e(e(S["an"+O],Z,.098),me,l.ank),S["to"+O]=e(S["ba"+O],S["tw"+O],.062),S["b0"+O]=S["he"+O],S["b1"+O]=e(S["ba"+O],me,.004),S["b2"+O]=S["to"+O]}let b=9;for(let O of["b0L","b1L","b2L","b0R","b1R","b2R"])b=Math.min(b,S[O][1]);f.lo!=null&&(b=f.lo);let D=x.w>=0?o(S.anL[2],S.anR[2],x.w):0,u=Math.cos(f.yaw),g=Math.sin(f.yaw),M=Math.cos(f.bank||0),R=Math.sin(f.bank||0),I=O=>{let B=O[1]-b,z=O[0]*M-B*R,W=O[0]*R+B*M,J=O[2]-D;return[z*u+J*g+v[0],W,-z*g+J*u+v[2]]},C=I([0,0,0]),P=O=>t(I(O),C),k={},V=/^(so|fw|tw|fd)[LR]$/;for(let O in S)k[O]=V.test(O)?P(S[O]):I(S[O]);k.low=b,k.up=P(E),k.left=P(y),k.cu=P(A),k.cl=P(T),k.cf=P(w),k.pf=P(r(y,E)),k.hu=P(p);let G=x.hy||0,q=[Math.sin(G),0,Math.cos(G)],$=i(p,q);return k.hf=P(s(t(q,p.map(O=>O*$)))),k.bodyL=P([1,0,0]),k.ground=[v[0],0,v[2]],k}n.LightJoints={L:l,joints:m},typeof fl<"u"&&fl.exports&&(fl.exports=n.LightJoints)})(typeof window<"u"?window:globalThis)});var nf=An((P2,pl)=>{(function(n){"use strict";let e={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},t={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},i=n.LightJoints||typeof au<"u"&&dl();function s(r,a,o,c){let l=c!=null&&n.LightActs&&n.LightPeople?n.LightPeople.sway(e[r]||e.rina,r,c):e[r]||e.rina,d=o||0,m=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*d],br:.25*d});return i.joints({q:m,yaw:a||0,bank:0},[0,0,0])}n.LightStand={ids:Object.keys(e),joints:s,smile:r=>t[r]||0},typeof pl<"u"&&pl.exports&&(pl.exports=n.LightStand)})(typeof window<"u"?window:globalThis)});var sf=An((F2,ml)=>{(function(n){"use strict";let e=Math.PI/180,t=Math.PI*2,i=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,d=.062,m=(B,z,W)=>Math.max(z,Math.min(W,B)),f=(B,z,W)=>B+(z-B)*W,v=B=>(B=m(B,0,1),B*B*(3-2*B)),x=B=>(B%1+1)%1,E=B=>{let z=Math.hypot(...B)||1;return B.map(W=>W/z)},_=(B,z,W)=>E(B.map((J,j)=>f(J,z[j],W)));function h(B,z){let W=0;for(;W<B.length-2&&B[W+1][0]<=z;)W++;let J=B[W],j=B[W+1],ee=B[W-1]||[2*J[0]-j[0],J[1]],U=B[W+2]||[2*j[0]-J[0],j[1]],ce=j[0]-J[0],re=m((z-J[0])/ce,0,1),Y=(j[1]-ee[1])/(j[0]-ee[0])*ce,le=(U[1]-J[1])/(U[0]-J[0])*ce,Z=re*re,ae=Z*re;return(2*ae-3*Z+1)*J[1]+(ae-2*Z+re)*Y+(-2*ae+3*Z)*j[1]+(ae-Z)*le}let y={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=B=>Math.min(.62+.205*B,1.6+.051*B),A=B=>Math.min(.95,.59+.055*B),T=5.4,w=(i+s)*.997,p=64,b=.17,D=-.27,u=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function g(B,z){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},y,B),size:z||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:b,b:2,g:!0},R:{z:D,b:22,g:!0}}}}function M(B,z){let W=u[0],J=u[1],j=v(z),ee=f(W.px,J.px,j);B.on=!1,B.set=j,B.f.L.z=b-ee,B.f.R.z=D-ee,B.slope=0,B.load=1,B.f.L.b=f(W.bL,J.bL,j),B.f.R.b=f(W.bR,J.bR,j),B.px=ee*B.size}function R(B){B.on=!0,B.t=0,B.ph=.5,B.acc=.9,B.f.L.g=!0,B.f.R.g=!1,B.f.L.len=B.f.L.z+.5,B.f.L.z0=B.f.L.z,B.f.R.u0=.5,B.f.L.b0=null}let I=(B,z,W,J)=>4+1.55*Math.max(0,B-5.5)+Math.atan(z/c)/e+Math.atan(.0049*W*Math.abs(W)/c)/e+J*(J>0?26:17),C=B=>-.05-.27*Math.max(0,B.acc)+.16*Math.max(0,-B.acc)+(B.CL||A(B.v))*.47,P=B=>v(Math.max(0,B.acc)/.5),k=3.9;function V(B,z,W){let J=Math.max(0,z.v)/B.size;B.t+=W,B.v=J,B.acc+=(m((z.a||0)/T,-.6,1)-B.acc)*(1-Math.exp(-W/.1)),B.slope+=((z.slope||0)-B.slope)*(1-Math.exp(-W/.15)),B.tired=z.tired||0;let j=B.slope;B.SL=f(S(J),Math.min(S(J),Math.max(.6,J/k)),B.on?P(B):0)*B.st.len*(1-.6*j)*(1-.22*m((Math.abs(z.bend||0)-.35)/.65,0,1)),B.CL=A(J)*(1+1.2*j)*(1+.1*B.tired),B.sd=m(B.CL/(2*B.SL),.12,.42);let ee=J*W,U=B.ph;B.hit="";let ce=z.hop;if(B.pre=0,B.leap){let re=B.leap;B.sd=re.c2/2,B.ph+=W*(1-re.c2)/2/re.tf,Math.floor(B.ph*2)>re.n&&(B.leap=null,B.abs=1,B.absT=re.tf)}else{let re=m(B.sd*2,.05,.98),Y=x(B.ph*2);if(B.abs&&Y>re&&(B.abs=0),ce&&ce.id!==B.did&&B.on){let Z=ce.d/B.size,ae=x(re-Y),me=Math.max(0,Math.round(Z/B.SL-ae)),Me=(ae+me)*B.SL;Me>.12&&(B.SL*=m(Z/Me,.84,1.18)),me===0&&Y<re&&(B.pre=1,B.preT=ce.tf)}B.ph+=ee/(2*B.SL);let le=x(B.ph*2);B.pre&&le>=re&&(B.leap={tf:ce.tf,c2:re,n:Math.floor(B.ph*2)},B.did=ce.id,B.pre=0)}for(let re of["R","L"]){let Y=re==="R"?0:.5,le=x(B.ph+Y),Z=x(U+Y),ae=B.f[re];le<Z&&(ae.g=!0,ae.out=!1,ae.z=C(B),ae.z0=ae.z,ae.len=B.CL,B.hit=re==="R"?"right":"left",B.n++),ae.g&&(ae.z-=ee,ae.s=m((ae.z0-ae.z)/ae.len,0,1),(ae.out||ae.z<=ae.z0-ae.len||le>=Math.max(B.sd,.44))&&(ae.g=!1,ae.u0=Math.min(le,.6)))}}let G=(B,z)=>(z*15+4*(1-v(B/.25)))*(1-v((B-.3)/.2))+(58+8*z)*Math.pow(v((B-.34)/.86),1.05);function q(B,z,W,J,j){let ee=Math.atan(j||0);J-=B*(j||0);let U,ce,re,Y;do U=z*e-ee,ce=B-o*Math.cos(U)+a*Math.sin(U)-W,re=J-(o*Math.sin(U)+a*Math.cos(U)+.004),Y=Math.hypot(ce,re),z+=.4;while(Y>w&&ce<0&&z<p);let le=Y>w;return Y=m(Y,.3,w),{th:(Math.atan2(ce,re)+Math.acos(m((i*i+Y*Y-s*s)/(2*i*Y),-1,1)))/e,out:le,kn:180-Math.acos(m((i*i+s*s-Y*Y)/(2*i*s),-1,1))/e,b:U}}function $(B,z){z=z||{};let W=B.st,J=B.v,j=Math.max(0,B.acc),ee=Math.max(0,-B.acc),U=z.tired||0,ce=B.on&&z.dig||0,re=ce*(1-U*.28),Y=P(B),le=B.on?v((ce-.62)/.34)*(1-U*.25)*(1-.6*Y):0,Z=z.br||0,ae=B.slope,me=B.sd,Me=m(J/6.5,0,1.1),ve=x(B.ph),Pe=u[0],Ce=u[1],Te=W.rd||{},ie=Ge=>f(Pe[Ge],Ce[Ge]+(Te[Ge]||0),B.set),Le=B.on?v(B.t/.42):0,N=Math.cos(t*2*ve),he=B.on?m(.35+J/4,0,1):0,De=I(J*B.size,B.acc*T*B.size,z.wind==null?J*B.size:z.wind,ae)+W.lean+15*Y+2.2*N*Me,Ne=De*.93-3*N*Me+U*4+re*1.5-Z*2.2,xe=Math.min(De*.42,22)-4+U*2.5*(1+Math.sin(t*2*ve)*.8)-Z*1.5*(ce+U)+W.head,st=.17*he*W.twist*Math.cos(t*(ve-.8))*(1+j*.5+re*.2),Xe=-st*(1.75+.95*re+.45*le+.4*U),He=B.SL/Math.max(1.2,J),H=x(ve*2),L=m(me*2,.05,.98),se=He*L,Ee=B.leap?B.leap.tf:He-se,ye=B.leap?Math.sin(Math.PI*m((H-L)/(1-L),0,1)):0,Fe=c*Ee/2,K=.835-.085*j-.012*U,Q=(H-L)/(1-L)*Ee,oe=Ge=>Math.min(.1,c*Ge/2*se/Math.PI*1.1),_e=Math.min(.05,Fe*se/Math.PI*1.25+.006)*W.bounce*(1+U*.3),Re=v(H/L),X=B.pre?f(_e,Math.max(_e,oe(B.preT)),Re):B.abs?f(Math.max(_e,oe(B.absT)),_e,Re):_e,de=Math.sin(Math.PI*m(H/L,0,1));B.load=B.on?H<L?1+X*Math.pow(Math.PI/se,2)/c*de:0:1;let Se=H<L?K-X*de:K+(Fe*Q-c*Q*Q/2)*(B.leap?1:W.bounce);De+=3*ye,Ne-=2*ye,Le<1&&(De=f(ie("sp"),De,Le),Ne=f(ie("ch"),Ne,Le),xe=f(ie("hd"),xe,Le),st=f(ie("pt"),st,Le),Xe=f(ie("tw"),Xe,Le),Se=f(ie("Y"),Se,Le));let be=H<L?Math.sin(Math.PI*H/L):0,we=ve<.5?-1:1,Ae=we*(.022*be*Me+.03*U*Math.sin(Math.PI*H))*Le,Ie=we*.07*be*Me*Le,ue={w:-1,hy:0,ph:ve,amp:1,roll:0,pt:st,tw:Xe,pdrop:Ie,px:B.on?0:B.px||0},ke=(Ge,rt)=>[Ge,-Math.cos(rt),Math.sin(rt)],ze=(25+5.6*Math.min(J,7.6))*W.knee*(1-U*.13)+j*6+re*(19-15*Y)+le*9+ae*90,Be=(52+10*Math.min(J,7.4))*W.kick*(1-U*.07)-j*24+re*8+le*6;for(let[Ge,rt,Rt]of[["R",-1,0],["L",1,.5]]){let dt=B.f[Ge],Wn=x(ve+Rt),oi=[Math.sin(rt*.05),0,Math.cos(.05)],li=-.03*Math.sin(De*e)-Math.sin(st)*r*rt,xs=Se-.03*Math.cos(De*e),kt,hn,un;ue["y"+Ge]=rt*.05;let ys=Dt=>[oi[0]*Math.cos(Dt),-Math.sin(Dt),Math.cos(Dt)];if(dt.g){B.on&&(dt.b=B.n<1&&Ge==="L"?f(dt.b0=dt.b0==null?dt.b:dt.b0,62,v((dt.s||0)/.95)):G(dt.s||0,j)+60*ae*(1-v((dt.s||0)/.3)));let Dt=q(dt.z,dt.b,li,xs,ae);kt=Dt.th,hn=Dt.kn,un=ys(Dt.b),dt.th=kt,dt.kn=hn,dt.ba=Dt.b,dt.out=Dt.out&&B.on&&dt.z<0,ue["e"+Ge]=[oi[0],ae-.02,1],ue["p"+Ge]=m(Dt.b/1.1,0,1)}else{let Dt=dt.u=m((Wn-(dt.u0||0))/(1-(dt.u0||0)),0,1),F=.17*he*W.twist*Math.cos(t*(Rt-.8+(rt<0,0)))*(1+j*.5),te=q(C(B),G(0,j)+60*ae,-.03*Math.sin(De*e)-Math.sin(F)*r*rt,K-.03,ae),ge={th:dt.th,kn:dt.kn};if(ge.th==null){let lt=q(dt.z,dt.b,li,xs,ae);ge.th=dt.th=lt.th,ge.kn=dt.kn=lt.kn}let fe=Math.max(ze,te.th+8),pe=Math.max(Be,ge.kn+10);kt=h([[-.1,ge.th+7],[0,ge.th],[.1,ge.th+1-6*le],[.3,f(ge.th,fe,.36-.05*le)],[.55,fe*.94],[.68,fe],[.84,f(fe,te.th,.45)],[1,te.th],[1.1,te.th-9]],Dt),hn=h([[-.1,ge.kn-4],[0,ge.kn],[.14,f(ge.kn,pe,.6-.12*le)],[.36,pe],[.56,pe*.9],[.76,f(pe,te.kn,.55)],[.92,Math.max(9,f(pe,te.kn,.97))],[1,te.kn],[1.1,te.kn+6]],Dt),ye&&(Wn>.5?(kt+=20*ye,hn=Math.max(8,hn-6*ye)):(kt-=9*ye,hn+=16*ye));let Ue=dt.ba==null?dt.b*e:dt.ba,qe=te.b,Oe=.045*Math.sin(Math.PI*m(Dt,0,1)),Ve=0,$e,et;do{let lt=(kt-hn)*e,je=lt+(88-36*Math.exp(-Dt*9))*e;un=_(_([oi[0]*.8,-Math.cos(je),Math.sin(je)],ys(Ue),1-v(Dt/.22)),ys(qe),v((Dt-.66)/.34)),et=_([oi[0],ae-.02,1],un,v(Dt/.16));let ct=xs-i*Math.cos(kt*e)-s*Math.cos(lt),Ct=Math.hypot(un[0],un[2]),xt=-a*Ct*(un[2]<0?-1:1);$e=Math.min(ct+xt-l*un[1],ct+xt+o*un[1],ct+xt+o*un[1]+d*et[1])-Oe-ae*(li+i*Math.sin(kt*e)+s*Math.sin(lt)),$e<0&&(kt+=Math.min(3,-$e*90),hn+=Math.min(6,-$e*180))}while($e<-.001&&++Ve<14);ue["p"+Ge]=.2,ue["e"+Ge]=et}ue["d"+Ge]=un,ue["t"+Ge]=ke(-rt*.05+rt*.03*U,kt*e),ue["s"+Ge]=ke(-rt*.015,(kt-hn)*e);let Ai=Math.cos(t*(Wn-.29)),Sn=Ai*(1+.3*re*(1-Ai*Ai)),qi=-rt*(z.bend||0),Qi=(14+26*Me+j*15+re*25+le*12)*W.arm*(1-U*.16)*(qi>0?1+.22*qi:1+.32*qi),lr=O(B,Ge),ci=-13-27*Y+Qi*(1-.24*Y)*Sn+(Sn>0?3:0)-4*re,_s=93+W.elbow+(11+24*re)*Math.max(0,Sn)+11*Math.min(0,Sn)-14*Math.exp(-Math.pow((Sn+.1)/.35,2))-U*6-re*10*Math.max(0,-Sn),cr=.16+.12*Math.max(0,-Sn)+U*.16+W.out+.12*Math.max(0,qi)+.2*ye,Ms=B.on?v(B.t/.3):0;ci=f(lr[0],ci,Ms),cr=f(lr[1],cr,Ms),_s=f(lr[2],_s,Ms);let oa=(ci+_s)*e;ci*=e,ue["a"+Ge]=[rt*cr,-Math.cos(ci),Math.sin(ci)],ue["f"+Ge]=[-rt*f(.05,.42,m(.5+Sn*.5,0,1))*f(.3,1,Ms),-Math.cos(oa),Math.sin(oa)],ue["g"+Ge]=Sn*.03*Me}return ue.br=Z*.9+U*.7+ce*.25,ue.lo=-Se,ue.sp=[Ae,Math.cos(De*e),Math.sin(De*e)],ue.ch=[-Ae*.7+(z.turn||0),Math.cos(Ne*e),Math.sin(Ne*e)],ue.hd=[Ae*.3+Math.sin(t*ve)*(.03*U+.05*U*ce),Math.cos(xe*e),Math.sin(xe*e)],ue}let O=(B,z)=>u[0].arm["a"+z].map((W,J)=>f(W,u[1].arm["a"+z][J]+(B.st.rd&&J!==1?J?B.st.rd.el||0:(z==="L"?-1:1)*(B.st.rd.arm||0):0),B.set));n.LightStride={create:g,stand:M,go:R,step:V,pose:$,STYLE:y,AMAX:T,stepLen:S,contact:A,lean:I},typeof ml<"u"&&ml.exports&&(ml.exports=n.LightStride)})(typeof window<"u"?window:globalThis)});var rf=An((B2,gl)=>{(function(n){"use strict";let e={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},t=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],i=["pt","tw","pdrop","hy"],s=t.length*3+i.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(e[c][1]):Buffer.from(e[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let d=a(c),m=e[c][0],f=Math.max(0,Math.min(m-1.001,l*e[c][2])),v=Math.floor(f),x=f-v,E=h=>(d[v*s+h]+(d[(v+1)*s+h]-d[v*s+h])*x)/126,_={pL:0,pR:0};return t.forEach((h,y)=>{_[h]=[E(y*3),E(y*3+1),E(y*3+2)]}),i.forEach((h,y)=>{_[h]=E(t.length*3+y)*2}),_}n.LightActs={at:o,secs:c=>e[c][0]/e[c][2]},typeof gl<"u"&&gl.exports&&(gl.exports=n.LightActs)})(typeof window<"u"?window:globalThis)});var af=An((N2,vl)=>{(function(n){"use strict";let e={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},t={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},i={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,y)=>Object.assign({},y==="body"?e:y==="wear"?i:t,(s[h]||{})[y]);function a(h,y){let S=Math.pow(h.H/159,.35),A=y.leftUpperLeg[1],T=y.leftFoot[1],w=y.leftLowerLeg[1],p=y.neck[1],b=y.head[1],D=(h.H/100-S*(1.59-b)-T*S)/((w-T)*h.leg*h.shin+(A-w)*h.leg+(p-A)*h.tor+(b-p)*h.nk),u=(S+D)/2,g={hips:[D*h.hi*1.045,D*h.tor,D*(1+(h.hi-1)*.8)],spine:[D*h.wa*1.03,D*h.tor,D*(1+(h.wa-1)*.9)],chest:[D*(h.wa+h.ch)/2*1.05,D*h.tor,D*h.ch*1.05],upperChest:[D*h.ch*1.05,D*h.tor,D*h.ch*1.05],neck:[D*(1+(h.ch-1)*.4),D*h.nk,D],head:[S,S,S]};for(let M of["left","right"])g[M+"Shoulder"]=[D*(1+(h.sh-h.ch)*2.2+(h.ch-1)),D,D],g[M+"UpperArm"]=[D*h.arm,D*h.gA,D*h.gA],g[M+"LowerArm"]=[D*h.arm,D*h.gF,D*h.gF],g[M+"Hand"]=[u,u,u],g[M+"UpperLeg"]=[D*h.gT,D*h.leg,D*h.gT],g[M+"LowerLeg"]=[D*h.gC,D*h.leg*h.shin,D*h.gC],g[M+"Foot"]=g[M+"Toes"]=[S,S,S];return g}let o=(h,y,S)=>{let A=a(r(h,"body"),y),T=y.leftUpperLeg[1],w=y.leftLowerLeg[1],p=y.leftFoot[1];return((T-w)*A.leftUpperLeg[1]+(w-p)*A.leftLowerLeg[1]+p*A.leftFoot[1])/T/S};function c(h,y,S,A,T){let w=a(r(h,"body"),A),p=o(h,A,T),b=y.length,D={},u=[],g=[];y.forEach(($,O)=>{D[$]=O,u[O]=S[$]==null?-1:D[S[$]],g[O]=w[$].map(B=>B/T)});let M=y.map($=>A[$]),R=y.map(()=>[0,0,0]),I=["left","right"].map($=>({u:D[$+"UpperLeg"],l:D[$+"LowerLeg"],f:D[$+"Foot"],t:D[$+"Toes"],b:[A[$+"Toes"][0],0,A[$+"Toes"][2]]})),C=($,O,B)=>{let z=O*12,W=[0,0,0];for(let J=0;J<3;J++)W[J]=$[z+J*4]*B[0]+$[z+J*4+1]*B[1]+$[z+J*4+2]*B[2]+$[z+J*4+3];return W},P=($,O,B)=>{let z=O*12,W=M[O];for(let J=0;J<3;J++)$[z+J*4+3]=B[J]-($[z+J*4]*W[0]+$[z+J*4+1]*W[1]+$[z+J*4+2]*W[2])},k=($,O,B,z)=>{let W=O*12,J=B[1]*z[2]-B[2]*z[1],j=B[2]*z[0]-B[0]*z[2],ee=B[0]*z[1]-B[1]*z[0],U=B[0]*z[0]+B[1]*z[1]+B[2]*z[2],ce=1/(1+U),re=[U+J*J*ce,J*j*ce-ee,J*ee*ce+j,J*j*ce+ee,U+j*j*ce,j*ee*ce-J,J*ee*ce-j,j*ee*ce+J,U+ee*ee*ce];for(let Y=0;Y<3;Y++){let le=$[W+Y],Z=$[W+4+Y],ae=$[W+8+Y];for(let me=0;me<3;me++)$[W+me*4+Y]=re[me*3]*le+re[me*3+1]*Z+re[me*3+2]*ae}},V=($,O)=>[$[0]-O[0],$[1]-O[1],$[2]-O[2]],G=$=>Math.hypot($[0],$[1],$[2]),q=$=>{let O=G($)||1;return[$[0]/O,$[1]/O,$[2]/O]};return $=>{let O=I.map(W=>C($,W.u,M[W.u])),B=I.map(W=>C($,W.f,W.b));for(let W=0;W<b;W++){let J=W*12,j=u[W],ee=M[W],U=R[W];if(j<0){let ce=C($,W,ee);U[0]=ce[0],U[1]=ce[1],U[2]=ce[2]}else{let ce=j*12,re=M[j];for(let Y=0;Y<3;Y++)U[Y]=R[j][Y]+$[ce+Y*4]*(ee[0]-re[0])+$[ce+Y*4+1]*(ee[1]-re[1])+$[ce+Y*4+2]*(ee[2]-re[2])}for(let ce=0;ce<3;ce++)for(let re=0;re<3;re++)$[J+ce*4+re]*=g[W][re];P($,W,U)}let z=[0,1,2].map(W=>(p*(O[0][W]+O[1][W])-R[I[0].u][W]-R[I[1].u][W])/2);for(let W=0;W<b;W++)for(let J=0;J<3;J++)R[W][J]+=z[J],$[W*12+J*4+3]+=z[J];return I.forEach((W,J)=>{let j=R[W.u],ee=R[W.l],U=R[W.f],ce=C($,W.f,W.b),re=G(V(ee,j)),Y=G(V(U,ee)),le=[0,1,2].map(N=>p*B[J][N]+U[N]-ce[N]),Z=V(le,j),ae=Math.min(G(Z),(re+Y)*.9998),me=q(Z),Me=V(ee,j),ve=Me[0]*me[0]+Me[1]*me[1]+Me[2]*me[2],Pe=q(Me.map((N,he)=>N-me[he]*ve)),Ce=(re*re+ae*ae-Y*Y)/(2*ae),Te=Math.sqrt(Math.max(0,re*re-Ce*Ce)),ie=j.map((N,he)=>N+me[he]*Ce+Pe[he]*Te),Le=j.map((N,he)=>N+me[he]*ae);k($,W.u,q(V(ee,j)),q(V(ie,j))),k($,W.l,q(V(U,ee)),q(V(Le,ie))),P($,W.u,j),P($,W.l,ie);for(let N of[W.f,W.t])for(let he=0;he<3;he++)$[N*12+he*4+3]+=Le[he]-U[he]}),$}}let l=h=>{let y=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/y,h[1]/y,h[2]/y]},d=(h,y,S)=>l(h.map((A,T)=>A+(y[T]-A)*S));function m(h,y){let S=r(y,"move"),A=Object.assign({},h),T=Math.PI/180;for(let[b,D]of[["L",1],["R",-1]])A["a"+b]=d([D*.2,-.97,.05],h["a"+b],S.arm),A["f"+b]=d([D*.05,-.96,.27],h["f"+b],S.arm);A.sp=d([0,1,0],h.sp,S.body),A.ch=d([0,1,0],h.ch,S.body),A.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*S.turn;let w=S.head*T,p=A.hy;A.hd=l(h.hd.map((b,D)=>b+[Math.sin(p),0,Math.cos(p)][D]*Math.tan(w)));{let b=Math.hypot(A.hd[0],A.hd[2]),D=Math.atan2(b,A.hd[1]),u=26*T,g=u*Math.tanh(D/u),M=b>1e-4?Math.sin(g)/b:0;A.hd=[A.hd[0]*M,Math.cos(g),A.hd[2]*M]}return A}let f=h=>Math.atan2(Math.sin(h),Math.cos(h)),v=(h,y,S)=>{let A=Object.assign({},h);for(let T in y){let w=y[T],p=h[T];A[T]=Array.isArray(w)?Array.isArray(p)?l(p.map((b,D)=>b+(w[D]-b)*S)):w:typeof p=="number"||p==null?(p||0)+(T==="hy"||T==="pt"||T==="tw"?f(w-(p||0)):w-(p||0))*S:w}return A},x={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},E=null;function _(h,y,S){let A=n.LightActs,T=r(y,"move"),w=A.secs("wait"),p=1.6,b=(S*T.tempo+40-T.late)%(w+p),D=Math.min(1,b/1.2,Math.max(0,w-b)/1.2);if(D<=0)return h;let u=D*D*(3-2*D),g=A.at("wait",b),M=Object.assign({},h);E=E||A.at("wait",0);for(let R in x){let I=u*x[R]*(R==="sp"||R==="ch"?T.body:R==="hd"?1:T.arm);M[R]=l(h[R].map((C,P)=>C+(g[R][P]-E[R][P])*I))}return M.hy=(h.hy||0)+.5*Math.tanh(f(g.hy-E.hy)*T.turn/.5)*u,M.tw=(h.tw||0)+f(g.tw-E.tw)*u*T.body*.6,M}n.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:m,blend:v,sway:_},typeof vl<"u"&&vl.exports&&(vl.exports=n.LightPeople)})(typeof window<"u"?window:globalThis)});var of=An((k2,xl)=>{(function(n){"use strict";let t=Math.PI*2,i=(h,y,S)=>Math.max(y,Math.min(S,h)),s=h=>(h=i(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,y)=>({wear:y||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(h,y)=>{let S=Math.cos(y),A=Math.sin(y),T=h[1]*S-h[2]*A;h[2]=h[1]*A+h[2]*S,h[1]=T};function d(h,y,S,A){let T=Math.max(1,Math.ceil(A/.006)),w=A/T,p=t*a.f,b=y.on&&y.v>.8?i(y.load,0,4)-1:0,D=y.tired||0;for(let I=0;I<T;I++)h.sv+=(b*9.8-p*p*h.s-2*a.z*(1-D*.3)*p*h.sv)*w,h.s+=h.sv*w,h.h+=(h.s-h.h)*(1-Math.exp(-w/.045));let u=Math.PI/180,g=i(h.s,-.035,.045),M=i(h.h,-.035,.045),R=1+D*.4;l(S.ch,g*a.chest*R*u),l(S.hd,M*a.nod*R*u);for(let I of r)S["f"+I][1]-=g*a.arm;return h.br=-g*a.sh,S}function m(h,y,S,A,T){let w=h.o,p=w.l;h.a||(h.a=y.slice());let b=Math.max(1,Math.ceil(T/.008)),D=T/b,u=h.a,g=0;for(let M=0;M<3;M++)g=Math.max(g,Math.abs(y[M]-u[M]));if(g>.5){h.a=y.slice();return}h.w||(h.w=h.x.map(M=>M.map((R,I)=>R+u[I])));for(let M=1;M<=b;M++){let R=y.map((C,P)=>u[P]+(C-u[P])*M/b),I=R;for(let C=0;C<2;C++){let P=h.w[C],k=h.v[C],V=P.slice();for(let q=0;q<3;q++){let $=R[q]-(q===1?p*(C+1):0),O=(q===1?-9.8:0)+S[q]*w.drag*(1+C*.35)-A[q]-w.c*k[q]-w.k*(P[q]-$);k[q]+=O*D,P[q]+=k[q]*D}let G=Math.hypot(P[0]-I[0],P[1]-I[1],P[2]-I[2])||1;if(G>p)for(let q=0;q<3;q++)P[q]=I[q]+(P[q]-I[q])*p/G;for(let q=0;q<3;q++)k[q]=i((P[q]-V[q])/D,-9,9);I=P}}h.a=y.slice();for(let M=0;M<2;M++)for(let R=0;R<3;R++)h.out[M][R]=h.w[M][R]-y[R]+(R===1?p*(M+1):0)}let f=(h,y)=>h>0?y*Math.tanh(h/y):h;function v(h,y,S){h.out.forEach((A,T)=>{let w=h.o.l/.17*(T+1),p=A[0]*y+A[2]*S,b=A[0]*S-A[2]*y,D=f(p,.022*w),u=Math.sign(b)*f(Math.abs(b),.055*w);A[0]=D*y+u*S,A[2]=D*S-u*y,A[1]=f(A[1],.03*w+.6*Math.max(0,-D))})}let x={max:.075,half:45,idle:1.1,wave:[3,3.2]};function E(h,y,S,A){let T=Math.max(S,x.idle),w=Math.hypot(y[0],y[2]),p=Math.min(1,A*6),b=h.flow;if(w>.05){b[0]+=(y[0]/w-b[0])*p,b[1]+=(y[2]/w-b[1])*p;let u=Math.hypot(b[0],b[1])||1;b[0]/=u,b[1]/=u}b[2]=(b[2]+A*(x.wave[0]+x.wave[1]*T)/Math.sqrt(h.wear.topW))%(t*100);let D=u=>x.max*T*T/(T*T+x.half*u);h.flap[0]+=(D(h.wear.topW)-h.flap[0])*p,h.flap[1]+=(D(h.wear.legW)*.8-h.flap[1])*p,h.flap[2]=i(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function _(h,y,S,A,T,w){if(!T)return h;let p=y.v*(y.size||1),b=Math.sin(A),D=Math.cos(A),u=y.wf==null?p:y.wf,g=y.ws||0,M=Math.hypot(u,g),R=M*u,I=M*g,C=[-b*R+D*I,.1*R,-D*R-b*I],P=(y.acc||0)*5.4,k=y.al||0,V=[b*P+D*k,0,D*P-b*k],G=h.tm=(h.tm||Math.random()*9)+T,q=M*M*.055*(Math.sin(G*31)+.6*Math.sin(G*47+1));if(C[1]+=q,C[0]+=D*q*.6,C[2]-=b*q*.6,m(h.hair,S.hea,C,V,T),v(h.hair,b,D),m(h.cloth,S.pel,C,V,T),E(h,C,M,T),w===0)return h;let $=y.tired||0,O=y.slope||0,B=i(y.load||0,0,4)/3.4,z=y.on&&p>.5?1:0;return r.forEach((W,J)=>{let j=y.f[W],ee=j.g&&z,U=j.s||0,ce=j.u||0,re=h.act[W],Y=h.sh[W],le=(Pe,Ce,Te)=>s((Te-Pe)/(Ce-Pe)),Z=1+.3*Math.max(0,y.acc),ae=z?ee?[B*(1.05-le(.4,.95,U))*Z+Math.max(0,-O)*2.5,.6*(1-le(.1,.6,U)),B*(.35+.75*le(.15,.55,U))*Z+Math.max(0,O)*2.5]:[.3*le(.6,.85,ce)+.2*(1-le(.1,.4,ce)),.85*le(.6,.85,ce),.35*le(.8,1,ce)]:[y.set*.6,y.set*.3,y.set*.6];for(let Pe=0;Pe<3;Pe++){let Ce=i(ae[Pe],0,1.15);re[Pe]+=(Ce-re[Pe])*(1-Math.exp(-T/(Ce>re[Pe]?.022:.05)))}if(ee&&!h.was[W]){let Pe=a.shake[2]*i(p/6.5,0,1.2)*(1+$*.25-O*2);Y[1]-=Pe,Y[3]-=Pe*.8}h.was[W]=ee;let me=Math.max(1,Math.ceil(T/.004)),Me=T/me;for(let Pe=0;Pe<me;Pe++)for(let Ce of[0,2]){let Te=Ce?re[2]:Math.max(re[0],re[1]),ie=t*(a.shake[0]+4*Te);Y[Ce+1]+=(-ie*ie*Y[Ce]-2*(a.shake[1]+.2*Te)*ie*Y[Ce+1])*Me,Y[Ce]+=Y[Ce+1]*Me}let ve=w??1;for(let Pe=0;Pe<3;Pe++){let Ce=h.mu[J*4+Pe],Te=Y[Pe===2?2:0]*ve;Ce[0]=a.bulge[Pe]*re[Pe]*ve,Ce[1]=b*Te*-.35,Ce[2]=Te,Ce[3]=D*Te*-.35}}),h}n.LightWeight={create:c,body:d,soft:_,P:a,F:x},typeof xl<"u"&&xl.exports&&(xl.exports=n.LightWeight)})(typeof window<"u"?window:globalThis)});var lf=An((U2,yl)=>{(function(n){"use strict";let e=Math.PI/180,t=Math.PI*2,i=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(i+s)*.999,d=.62,m=(b,D,u)=>Math.max(D,Math.min(u,b)),f=(b,D,u)=>b+(D-b)*u,v=b=>(b=m(b,0,1),b*b*(3-2*b)),x=b=>(b%1+1)%1;function E(b,D){let u=0;for(;u<b.length-2&&b[u+1][0]<=D;)u++;let g=b[u],M=b[u+1],R=b[u-1]||[2*g[0]-M[0],g[1]],I=b[u+2]||[2*M[0]-g[0],M[1]],C=M[0]-g[0],P=m((D-g[0])/C,0,1),k=(M[1]-R[1])/(M[0]-R[0])*C,V=(I[1]-g[1])/(I[0]-g[0])*C,G=P*P,q=G*P;return(2*q-3*G+1)*g[1]+(q-2*G+P)*k+(-2*q+3*G)*M[1]+(q-G)*V}let _={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=b=>.36+.24*b,y=(b,D)=>({ph:.1,k:0,v:0,SL:.6,size:D||1,st:Object.assign({},_,b),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(b,D,u,g){D=Math.max(0,D)/b.size,b.v=D,b.k+=((D>.12?1:0)-b.k)*(1-Math.exp(-u/.22)),b.slope+=((g||0)-b.slope)*(1-Math.exp(-u/.3)),b.SL=h(D)*b.st.len*(1-.5*Math.abs(b.slope));let M=b.ph;b.ph+=D*u/(2*b.SL),b.hit="";for(let[R,I]of[["right",0],["left",.5]])x(b.ph+I)<x(M+I)&&(b.hit=R)}let A=b=>b<.09?-17*(1-v(b/.09)):b<.36?0:52*Math.pow(v((b-.36)/.36),1.15);function T(b,D){let u=D*e;return u<0?[b-c+c*Math.cos(u)+a*Math.sin(u),a*Math.cos(u)-c*Math.sin(u)]:[b+o-o*Math.cos(u)+a*Math.sin(u),o*Math.sin(u)+a*Math.cos(u)]}function w(b,D,u,g){let M=b-u,R=g-D,I=Math.hypot(M,R);return I=m(I,.3,l),{th:(Math.atan2(M,R)+Math.acos(m((i*i+I*I-s*s)/(2*i*I),-1,1)))/e,kn:180-Math.acos(m((i*i+s*s-I*I)/(2*i*s),-1,1))/e}}function p(b,D){let u=b.st,g=b.k,M=x(b.ph),R=2*b.SL,I=b.slope,C=Math.cos(t*M),P=D||0,k=f(.862,.853+.021*u.bounce*Math.cos(t*2*(M-.31))-Math.max(0,I)*.05,g),V=.085*u.twist*g*Math.cos(t*(M-.98)),G=-V*.9,q=u.sp+2.2*g+I*40,$=q*.6-1.2*P,O=-.017*g*Math.sin(t*(M+0)),B=.05*g*Math.sin(t*(M-.04)),z={w:-1,hy:0,ph:M,amp:1,roll:0,pt:V,tw:G,pdrop:-B,px:0},W=(U,ce)=>[U,-Math.cos(ce),Math.sin(ce)],J=k-.03,j=.5*d*R*.98;b.load=1;for(let[U,ce,re]of[["R",-1,0],["L",1,.5]]){let Y=x(M+re),le=-Math.sin(V)*r*ce-.03*Math.sin(q*e),Z=b.f[U],ae,me,Me,ve=N=>{let he=A(N),De=T(j-N*R-.035,he),Ne=I*De[0];return Object.assign(w(De[0],De[1]+Ne,le,J),{b:he})};if(Z.g=Y<d,Y<d){let N=ve(Y);ae=N.th,me=N.kn,Me=N.b,Z.s=Y/d}else{let N=(Y-d)/(1-d),he=ve(d),De=ve(d-.03),Ne=ve(0),xe=T(j-.035,-17),st=(he.kn-De.kn)/.03*(1-d),Xe=(he.th-De.th)/.03*(1-d),He=Math.max(60,he.kn+14)+Math.max(0,I)*90;me=E([[-.12,he.kn-st*.12],[0,he.kn],[.32,He],[.55,He*.78],[.8,f(He,Ne.kn,.72)],[1,Ne.kn],[1.1,Ne.kn+2]],N),ae=E([[-.12,he.th-Xe*.12],[0,he.th],[.32,f(he.th,Ne.th+6,.62)],[.62,Ne.th+6+Math.max(0,I)*60],[.85,Ne.th+3],[1,Ne.th],[1.1,Ne.th-2]],N),Me=f(f(he.b,4,v(N/.5)),-17,v((N-.45)/.5)),Z.s=1,Z.u=N}let Pe=w(-.02+ce*.012,a,le,J);ae=f(Pe.th,ae,g),me=f(Pe.kn,me,g),Me=f(0,Me,g);let Ce=Me*e-Math.atan(I)*(Y<d?1:.5);z["t"+U]=W(ce*f(.03,-.045,g)-O*.4,ae*e),z["s"+U]=W(ce*-.012*g-O*.4,(ae-me)*e),z["d"+U]=[Math.sin(ce*.09)*Math.cos(Ce),-Math.sin(Ce),Math.cos(Ce)];{let N=Y<d?1-v((Me-2)/-6):1-v((Y-d)/.12),he=z["d"+U];z["e"+U]=[f(he[0],ce*.09,N),f(he[1],I,N),f(he[2],1,N)]}z["p"+U]=0,z["y"+U]=ce*.09;let Te=Math.cos(t*(Y-.52)),ie=(Te>0?17:21)*Te*u.arm*g-3,Le=14+u.elbow+(Te>0?17:5)*Te*g*u.arm+3;z["a"+U]=[ce*(.15+u.out),-Math.cos(ie*e),Math.sin(ie*e)],z["f"+U]=[ce*-.02,-Math.cos((ie+Le)*e),Math.sin((ie+Le)*e)],z["g"+U]=.01*Te*g}z.br=P*.35,z.lo=-k,z.sp=[O,Math.cos(q*e),Math.sin(q*e)],z.ch=[-O*.9,Math.cos($*e),Math.sin($*e)];let ee=u.hd+1.2*g*Math.cos(t*2*(M-.1));return z.hd=[O*.3,Math.cos(ee*e),Math.sin(ee*e)],z}n.LightGait={create:y,step:S,pose:p,stepLen:h,SD:d},typeof yl<"u"&&yl.exports&&(yl.exports=n.LightGait)})(typeof window<"u"?window:globalThis)});var Qr=An((Y2,Sl)=>{(function(n){"use strict";let e=Math.PI/180,t=Math.PI*2,i=typeof Sl<"u"&&Sl.exports,s=i?dl():n.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(C,P){let k=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(C,P)}finally{Object.assign(s.L,k)}}let o=(C,P,k)=>Math.max(P,Math.min(k,C)),c=(C,P,k)=>C+(P-C)*k,l=C=>(C=o(C,0,1),C*C*(3-2*C)),d=C=>(C%1+1)%1,m=(C,P)=>1-Math.exp(-C/P);function f(C,P,k,V,G){let q=2/V,$=q*G,O=1/(1+$+.48*$*$+.235*$*$*$),B="~"+P,z=C[P]-k,W=((C[B]||0)+q*z)*G;C[B]=((C[B]||0)-q*W)*O,C[P]=k+(z+W)*O}let v=(C,P,k)=>C.map((V,G)=>V+P[G]*(k??1)),x=(C,P)=>C.map((k,V)=>k-P[V]),E=(C,P)=>C[0]*P[0]+C[1]*P[1]+C[2]*P[2],_=C=>Math.hypot(C[0],C[1],C[2]),h=C=>{let P=_(C)||1;return C.map(k=>k/P)},y=(C,P)=>[C[1]*P[2]-C[2]*P[1],C[2]*P[0]-C[0]*P[2],C[0]*P[1]-C[1]*P[0]],S=(C,P,k)=>C.map((V,G)=>V+(P[G]-V)*k);function A(C,P){P=d(P);let k=C.length,V=k-1;for(let Z=0;Z<k;Z++)C[Z][0]<=P&&(V=Z);P<C[0][0]&&(V=k-1);let G=Z=>{let ae=Math.floor(Z/k),me=C[(Z%k+k)%k];return[me,me[0]+ae]},[q,$]=G(V),[O,B]=G(V+1),[z,W]=G(V-1),[J,j]=G(V+2),ee=P<$?P+1:P,U=B-$,ce=(ee-$)/U,re=ce*ce,Y=re*ce,le=[];for(let Z=1;Z<q.length;Z++){let ae=(q[Z]-z[Z])/($-W),me=(O[Z]-q[Z])/U,Me=(J[Z]-O[Z])/(j-B),ve=(Te,ie,Le,N)=>Te*ie<=0?0:(Le+N)*3/((2*N+Le)/Te+(N+2*Le)/ie),Pe=ve(ae,me,$-W,U)*U,Ce=ve(me,Me,U,j-B)*U;le.push((2*Y-3*re+1)*q[Z]+(Y-2*re+ce)*Pe+(-2*Y+3*re)*O[Z]+(Y-re)*Ce)}return le}function T(C,P,k,V,G){let q=x(P,C),$=h(q),O=o(_(q),Math.abs(k-V)+.02,(k+V)*.9995),B=(k*k+O*O-V*V)/(2*k*O),z=Math.sqrt(Math.max(0,1-B*B)),W=h(x(G,$.map(U=>U*E(G,$)))),J=v($.map(U=>U*B),W,z),j=J.map(U=>U*k),ee=$.map(U=>U*O);return[J,h(x(ee,j))]}let w=(C,P,k)=>{let V=[Math.cos(P),k||0,-Math.sin(P)];return h(x(V,C.map(G=>G*E(C,V))))};function p(C,P,k){let V=h(C.sp),G=h(C.ch),q=w(G,C.tw||0,-(C.pdrop||0)*.5),$=y(q,G),O=Math.max(0,k[1]+.25);return v(v(v(v(V.map(B=>B*r.lo),G,r.up),q,(r.sh-O*.022)*P),G,-.034+O*.05+(C.br||0)*.02),$,C[P>0?"gL":"gR"]||0)}function b(C,P){let k=h([Math.cos(C.pt||0),C.pdrop||0,-Math.sin(C.pt||0)]);return v(k.map(V=>V*r.hip*P),h(C.sp),-.03)}function D(C,P,k,V){let G=h(x(k,[P*.15,.35,0])),q=G;for(let $=0;$<4;$++)[G,q]=T(p(C,P,G),k,r.ua,r.fa,V);return[G,q]}function u(C,P,k){if(k<=0)return C;if(k>=1)return P;let V=Object.assign({},C);for(let G in P){let q=C[G],$=P[G];V[G]=Array.isArray($)?Array.isArray(q)?h(S(q,$,k)):$:typeof $=="number"?c(typeof q=="number"?q:$,$,k):$}return V}let g=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,M=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function R(C){let P=C.size||1,k=C.off||[0,0,0],V=C.tip||0,G=C.bank||0,q=Math.atan(C.slope||0),$=C.yaw||0,O=C.at||[0,0,0],B=Math.cos(V),z=Math.sin(V),W=Math.cos(G),J=Math.sin(G),j=Math.cos(q),ee=Math.sin(q),U=Math.cos($),ce=Math.sin($),re=Y=>{let[le,Z,ae]=Y;return[Z,ae]=[Z*B-ae*z,Z*z+ae*B],[le,Z]=[le*W+Z*J,Z*W-le*J],[Z,ae]=[Z*j+ae*ee,ae*j-Z*ee],[le*U+ae*ce,Z,ae*U-le*ce]};return{dir:re,pt:Y=>v(re([(Y[0]+k[0])*P,(Y[1]+k[1])*P,(Y[2]+k[2])*P]),O)}}function I(C,P){let k=a({q:C,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let G in k)V[G]=M.test(G)?P.pt(k[G]):g.test(G)?P.dir(k[G]):k[G];return V}n.TriCore={D:e,TAU:t,L:r,clamp:o,mix:c,ss:l,cyc:d,ease:m,soft:f,add:v,sub:x,dot:E,len:_,norm:h,cross:y,lerp:S,loop:A,reach:T,arm:D,hip:b,shoulder:p,blend:u,frame:R,place:I,joints:a},i&&(Sl.exports=n.TriCore)})(typeof window<"u"?window:globalThis)});var gf=An((q2,Al)=>{(function(n){"use strict";let e=typeof Al<"u"&&Al.exports,t={bone:1.4,mus:1.06,fat:.92,org:1},i={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(T,w)=>{let p=i[w],b=T.frame*T.frame,D=r[w]?T.muU:T.muL,u=Math.max(.25,T.fat*(1+T.low*s[w]));return[p[0]*b,p[1]*D,p[2]*u,p[3]*(.75+.25*b)]},d=T=>T.reduce((w,p)=>w+p,0),m=T=>T[0]*t.bone+T[1]*t.mus+T[2]*t.fat+T[3]*t.org,f=T=>{T=Object.assign({},a,T);let w={};for(let p in i)w[p]=Math.sqrt(d(l(T,p))/d(i[p]))*(p==="hi"&&T.pel||1);return w},v={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},x={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},E={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},_=[.4151,.5754,.4559,.3612,.4416];function h(T){T=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,T);let w=T.H/c,p={nk:1,tor:T.tor,arm:T.arm,leg:T.leg,shin:T.leg*T.shin},b={},D=[0,0,0,0],u=0,g=0,M=x[T.sex],R=E[T.sex]||_;for(let z in v){let[W,J,j]=v[z],ee=M?M[z]:W,U=J?J.split(" "):null,ce=U?U.map(ae=>l(T,ae)):[[.15,.25,.12,.48]],re=U?U.map(ae=>i[ae]):ce,Y=d(re.map(m)),le=(z==="head"?Math.pow(w,1.05):w*w*w)*p[j]*(z==="trunk"?.6+.4*T.sh:1),Z=o*ee/100*le*d(ce.map(m))/Y;b[z]=Z,u+=Z,[t.bone,t.mus,t.fat,t.org].forEach((ae,me)=>{let Me=o*ee/100*le*d(ce.map(ve=>ve[me]))*ae/Y;D[me]+=Me,me===1&&(z==="thigh"||z==="shank")&&(g+=Me)})}let I=.353*T.leg,C=.415*T.leg*T.shin,P=.101,k=.47*T.tor,V=T.H/100/(1.59+(I+C-.768)+(k-.47)),G=(P+C+I)*V,q=G+k*V,$={head:q+.17*V,trunk:q-R[0]*(k+.03)*V,upperArm:q-(.05+R[1]*.22*T.arm)*V,foreArm:q-(.05+.22*T.arm+R[2]*.215*T.arm)*V,hand:q-(.05+.435*T.arm+.05)*V,thigh:G-R[3]*I*V,shank:(P+C*(1-R[4]))*V,foot:.04},O=0;for(let z in b)O+=b[z]*$[z];let B=g/(.55*w);return{mass:u,height:T.H/100,bmi:u/Math.pow(T.H/100,2),com:O/u,leg:G,radius:.19*w*T.sh,fat:D[2]/u,muscle:D[1]/u,power:B/u,parts:b,tissue:{bone:D[0],muscle:D[1],fat:D[2],other:D[3]}}}let y=h({}).power,S=T=>{let w=h(T);return w.power/=y,w},A={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};n.TriBody={CUT:i,BASE:a,girths:f,body:S,MADE:A,DEN:t},e&&(Al.exports=n.TriBody)})(typeof window<"u"?window:globalThis)});var vf=An((Q2,Tl)=>{(function(n){"use strict";let e=typeof Tl<"u"&&Tl.exports,t=e?Qr():n.TriCore,{clamp:i,cyc:s,loop:r,ss:a}=t,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,d={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},m=3.2,f=(S,A)=>S<A?S/A*l:l+(S-A)/(1-A)*(1-l),v=(S,A,T)=>r(d[S],f(s(A),T))[0]/m,x=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function E(S,A,T,w){w=w||{};let p=A.v*(A.size||1),b=A.on&&p>.5?a((p-.5)/1.8):0,D=i(.62+.13*p,.6,1.5)*.92,u=i((w.acc||0)/4,-1,1),g=w.slope||0;for(let[M,R]of[["R",0],["L",.5]]){let I=s(A.ph+R),C=A.sd||.3,P=I>.8||I<.2?D:.55+.45*D,k=S.act[M],V=B=>v(B,I,C)*P,G=Math.cos(t.TAU*(I-.29)),q=-Math.sin(t.TAU*(I-.29)),$=I<C?Math.sin(Math.PI*I/C):0,O=[V("glut")*(1+.4*Math.max(0,u)+2.5*Math.max(0,g)),V("quad")*(1+.35*Math.max(0,-u)+1.5*Math.abs(g)),V("ham")*(1+.3*Math.max(0,u)),V("calf")*(1+.35*Math.max(0,u)+1.8*Math.max(0,g)),V("shin"),V("psoas")*(1+.3*Math.max(0,u)),.12+.38*D*Math.max(0,q-.3*G),.12+.45*D*Math.max(0,-q+.3*G),.28+.18*D*Math.max(0,G),.1+.25*D*Math.max(0,-q),.18+.4*D*$,.15+.35*D*Math.max(0,Math.sin(t.TAU*I))];for(let B=0;B<c;B++){let z=i(O[B],0,1)*b+.04*(1-b);k[B]+=(z-k[B])*(1-Math.exp(-T/(z>k[B]?.02:.045)))}}return S}let _=(S,A)=>{for(let T of["L","R"])for(let w=0;w<c;w++)S.act[T][w]+=(.04-S.act[T][w])*(1-Math.exp(-A/.15))},h=(S,A,T)=>{let w=i(1-Math.abs(S-A)/T,0,1);return w*w*(3-2*w)};function y(S,A,T,w,p,b){let D=Math.abs(S),u=a(w*1.1+.4),g=a(-w*1.1+.4);if(/UpperLeg$/.test(b)&&A<.8){let M=(.868-A)/.353,R=h(M,.55,.52);return u>g?[1,R*u]:[2,R*g]}if(/LowerLeg$/.test(b)){let M=(.515-A)/.415;return g>u*.9?[3,h(M,.3,.42)*g]:[4,h(M,.36,.4)*u]}if(/^hips$|UpperLeg$/.test(b))return w<0?[0,h(A,.865,.11)*g]:[5,h(A,.86,.09)*u*(D>.03?1:.3)];if(/UpperArm$/.test(b)){let M=(D-.109)/.22;return M<.32?[w>0?6:7,h(M,.1,.34)]:p>-.1&&w>-.3?[8,h(M,.62,.38)]:[9,h(M,.58,.42)]}return/Shoulder$/.test(b)?[w>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(b)?w<-.25?[10,h(A,1.12,.2)*g*(D<.11?1:.5)]:D>.055?[11,h(A,1.05,.12)]:[11,.35*h(A,1.03,.1)]:[0,0]}n.TriMuscle={NAMES:o,N:c,EMG:d,at:v,create:x,step:E,rest:_,where:y},e&&(Tl.exports=n.TriMuscle)})(typeof window<"u"?window:globalThis)});var Lf=An((hw,Pl)=>{(function(n){"use strict";let e=typeof Pl<"u"&&Pl.exports,t=e?Qr():n.TriCore,{D:i,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:d,soft:m,add:f,sub:v,norm:x,lerp:E,reach:_,arm:h}=t,y={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,A=78*i,T=.012,w=.105,p=.336,b=.268,D=.405,u=.575,g=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([Y,le])=>Y/le),M=Y=>Y,R=(Y,le)=>15+18*Math.cos(s*(Y-.75))+(le?le.heel:0),I=(Y,le)=>[0,S*Math.cos(s*Y),S*Math.sin(s*Y)].map((Z,ae)=>Z+le[ae]),C=(Y,le,Z)=>{let ae=le*i,me=[Math.sin(Z)*Math.cos(ae),-Math.sin(ae),Math.cos(Z)*Math.cos(ae)],Me=[0,-Math.cos(ae),-Math.sin(ae)];return[f(f(Y,me,-.098),Me,-(r.ank+T)),me]},P=(Y,le)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(Y[1]-le[1],Y[2]-le[2]),2))/(2*r.thigh*r.shin),-1,1))/i,k={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(Y,le)=>{let Z=ae=>[0,Math.cos(ae*i),Math.sin(ae*i)];Y.sp=Z(le[0]),Y.ch=Z(le[1]),Y.hd=Z(le[2])},G=(()=>{let Y={pt:0,tw:0,pdrop:0};V(Y,k.lo);let le=t.hip(Y,1),Z=.5,ae=1,me=Pe=>{let Ce=180;for(let Te=0;Te<60;Te++)Ce=Math.min(Ce,P([0,Pe*Math.sin(A)+le[1],-Pe*Math.cos(A)+le[2]],C(I(Te/60,[0,0,0]),R(Te/60),0)[0]));return Ce};for(let Pe=0;Pe<40;Pe++){let Ce=(Z+ae)/2;me(Ce)>37?Z=Ce:ae=Ce}let Me=[0,Z*Math.sin(A),-Z*Math.cos(A)],ve=Object.assign({},Y);return V(ve,k.aero),{pel:Me,lo:f(Me,t.shoulder(Y,1,[0,-.6,.8])),aero:f(Me,t.shoulder(ve,1,[0,-.9,.3]))}})();function q(Y,le,Z,ae){let me=(Z+ae)/(r.ua+r.fa),Me=.422*me,ve=-.3*me,Pe=[.17,Y[1]+ve,Y[2]+Math.sqrt(Me*Me-ve*ve-.03*.03)],Ce=f(le,[-.03,-Z*Math.cos(20*i),Z*Math.sin(20*i)]);return{hood:Pe,pad:Ce,bar:f(Ce,[-.03,.035,ae*.98])}}let $=Object.assign({crank:S,seat:f(G.pel,[0,-.098,-.015]),foot:w,wheel:p,bb:b},q(G.lo,G.aero,r.ua,r.fa)),O=(Y,le,Z,ae,me)=>{Y.G=Object.assign({},$,q(le,Z,ae,me))},B=(Y,le)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},y,Y),up:0,hover:0,stop:1,on:0,G:$,size:le||1});function z(Y,le,Z){let ae=Math.max(0,le.v||0),me=(Le,N,he)=>m(Y,Le,N,he*1.6,Z);Y.v=ae,Y.w+=ae*Z/p,Y.gt-=Z;let Me=Le=>ae/(s*p*g[Le])*60,ve=78*Y.st.cad*(le.stand>.5?.82:1),Pe=96*Y.st.cad;Y.gt<=0&&(Me(Y.g)>Pe&&Y.g<g.length-1?(Y.g++,Y.gt=.45):Me(Y.g)<ve&&Y.g>0&&(Y.g--,Y.gt=.45));let Ce=ae<.35;me("stop",Ce?1:0,.22);let Te=le.coast||le.air||Ce,ie=Te?0:Me(Y.g)/60;if(Te){let Le=Ce?0:.25,N=Ce?1:.5,he=l((Le-Y.ph)/N)*N;Y.cad=Math.min(Y.cad+Z*2,he<.004?0:Math.max(.12,Math.min(1.6,he*5))),Y.ph+=Math.min(he,Y.cad*Z),he<.004&&(Y.cad=0)}else me("cad",ie,.12),Y.ph+=Y.cad*Z;me("lean",a(le.lean||0,0,1),.3),me("hover",le.air?1:0,.1),me("up",a(Math.max(le.stand||0,le.air?.55:0),0,1),.22),me("on",Te?0:1,.2)}let W=Y=>.07*Y.st.sway*c(Y.up)*Y.on*Math.sin(s*Y.ph)+.07*c(Y.stop),J=Y=>b/Y.size;function j(Y){let le=W(Y),Z=Math.cos(le),ae=Math.sin(le),me=J(Y);return Me=>{let ve=Me[0],Pe=Me[1]+me;return[ve*Z+Pe*ae,Pe*Z-ve*ae,Me[2]]}}function ee(Y){let le=Y.G,Z=c(Y.up),ae=c(Y.lean)*(1-Z),me=c(Y.stop),Me=c(Y.hover),ve={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(Y.w*.05),pt:0,tw:0,gL:0,gR:0},Pe=Y.ph,Ce=Math.sin(s*Pe),Te=Y.on,ie=Y.st,Le=He=>o(o(o(k.lo[He],k.aero[He],ae),k.up[He],Z),[16,24,4][He],me)+(He===2?ie.head:0)+(He<2?6*Me:0);V(ve,[Le(0)+Z*Te*2*Math.cos(s*2*Pe),Le(1),Le(2)]),ve.pt=.035*Te*(1+Z)*Math.cos(s*Pe),ve.tw=-.03*Te*(1+1.6*Z)*Math.cos(s*Pe),ve.pdrop=.03*Te*Ce*(1+Z);let N=J(Y),he=f(G.pel,[0,N,0]),De=[0,N+G.pel[1]+.02+.022*Math.cos(s*2*(Pe-.14))*Te-.05*Me,o(-.06,-.12,Me)],Ne=[.03,.845,.03],xe=E(E(he,De,Z),Ne,me);xe[0]+=-.028*Z*Te*Ce,Y.pel=xe;let st=j(Y),Xe=He=>v(st(He),xe);for(let[He,H,L]of[["R",-1,0],["L",1,.5]]){let se=l(Pe+L),Ee=H*.06,ye=o(R(se,ie),14,1-Te)+7*Z*Te+Me*4,Fe=Xe(f(I(se,[0,0,0]),[H*w,0,0])),[K,Q]=C(Fe,ye,Ee);if(H>0&&me>0){let[Se,be]=C([.2-xe[0],T*0-xe[1],.1-xe[2]],2,.16);K=E(K,Se,me),K[1]+=.1*Math.sin(Math.PI*me),Q=x(E(Q,be,me))}let[oe,_e]=_(t.hip(ve,H),K,r.thigh,r.shin,[H*(.05+ie.knee)+H*.03*Z,.35,1]);ve["t"+He]=oe,ve["s"+He]=_e,ve["d"+He]=Q,ve["e"+He]=Q,ve["p"+He]=0,ve["y"+He]=Ee;let Re=E(le.hood,le.bar,ae);Re[1]+=.05*Math.sin(Math.PI*ae),Y.hand=Re;let X=Xe([H*Re[0],Re[1],Re[2]]),de=E([H*.75,-1,-.3],[H*.35,-1,.1],ae);[ve["a"+He],ve["f"+He]]=h(ve,H,X,de)}return ve.lo=-xe[1],ve}let U=(Y,le,Z)=>t.frame({size:le.unit?1:Y.size,off:Z,bank:le.bank,slope:le.slope,yaw:le.yaw,at:le.at}),ce=(Y,le,Z)=>t.place(le,U(Y,Z,Y.pel||f(G.pel,[0,J(Y),0])));function re(Y,le){let Z=Y.G,ae=j(Y),me=U(Y,le),Me=Y.size,ve=(N,he,De)=>me.pt(ae([N,he,De])),Pe=p/Me,Ce=Pe-b/Me,Te={size:Me,radius:p,spin:Y.w},ie=Z.hood[2]-.115,Le=Z.hood[1]-.045;Te.bb=ve(0,0,0),Te.rear=ve(0,Ce,-D),Te.front=ve(0,Ce,Math.max(u,(p+.27)/Me)),Te.seat=ve(0,Z.seat[1],Z.seat[2]),Te.nose=ve(0,Z.seat[1]-.005,Z.seat[2]+.16),Te.tail=ve(0,Z.seat[1]+.012,Z.seat[2]-.1),Te.tailL=ve(.068,Z.seat[1]+.01,Z.seat[2]-.085),Te.tailR=ve(-.068,Z.seat[1]+.01,Z.seat[2]-.085),Te.seatTop=ve(0,Z.seat[1]*.8,Z.seat[2]*.8),Te.headTop=ve(0,Le-.05,ie-.075),Te.headLow=ve(0,Le-.17,ie-.035),Te.stem=ve(0,Le,ie);for(let[N,he]of[["L",1],["R",-1]]){let De=Y.hand||Z.hood;Te["wrist"+N]=ve(he*De[0],De[1],De[2]),Te["bar"+N]=ve(he*Z.hood[0],Le,ie),Te["hood"+N]=ve(he*Z.hood[0],Z.hood[1]-.02,Z.hood[2]+.02),Te["lever"+N]=ve(he*Z.hood[0],Z.hood[1]+.045,Z.hood[2]+.075),Te["drop1"+N]=ve(he*Z.hood[0],Z.hood[1]-.12,Z.hood[2]-.005),Te["drop2"+N]=ve(he*Z.hood[0],Z.hood[1]-.145,Z.hood[2]-.12),Te["pad"+N]=ve(he*Z.pad[0],Z.pad[1]-.035,Z.pad[2]),Te["aero"+N]=ve(he*Z.bar[0],Z.bar[1]-.03,Z.bar[2]+.03),Te["tip"+N]=ve(he*Z.bar[0],Z.bar[1]+.03,Z.bar[2]+.1);let Ne=Y.ph+(he>0?.5:0),xe=I(Ne,[0,0,0]);Te["arm"+N]=ve(he*.055,xe[1],xe[2]),Te["ped"+N]=ve(he*w,xe[1],xe[2]),Te["pedal"+N]=ve(he*(w+.045),xe[1],xe[2]),Te["bb"+N]=ve(he*.055,0,0)}return Te.dir=N=>me.dir(((he,De,Ne)=>[N[0]*De+N[1]*Ne,N[1]*De-N[0]*Ne,N[2]])(0,Math.cos(W(Y)),Math.sin(W(Y)))),Te}n.TriBike={create:B,step:z,pose:ee,body:ce,parts:re,GEOM:$,tune:O,TRUNK:k,STYLE:y,GEAR:g,pitch:R,bend:P,tilt:W},e&&(Pl.exports=n.TriBike)})(typeof window<"u"?window:globalThis)});var If=An((uw,Dl)=>{(function(n){"use strict";let e=typeof Dl<"u"&&Dl.exports,t=e?Qr():n.TriCore,{D:i,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:d,soft:m,add:f,norm:v,loop:x,arm:E,blend:_}=t,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},y=.13,S=O=>O<1.3?o(.4,.61,a((O-.7)/.6,0,1)):.61+(O-1.3)*.596,A=(O,B)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:B||1,st:Object.assign({},h,O)}),T=O=>{O.one||(O.one=1)};function w(O,B,z){let W=Math.max(0,B.v||0)/O.size,J=O.ph;m(O,"v",W,.6,z),m(O,"un",a(B.under||0,0,1),.6,z),m(O,"sp",O.v>.25||B.push>.05||O.one?1:0,.75,z),O.hit="",m(O,"push",B.push==null?a(O.v/1.3,0,1):a(B.push,0,1),.45,z),O.ph+=S(O.v)*O.st.rate*z,O.fp+=z*.55,Math.floor(O.ph)!==Math.floor(J)&&(O.hit="left",O.n++),Math.floor(O.ph+.5)!==Math.floor(J+.5)&&(O.hit="right",O.n++);let j=O.push>.08||O.one,ee=O.up;if((j||l(O.up)>.22)&&(O.up+=z*o(.42,.72,O.push)),Math.floor(O.up)!==Math.floor(ee)&&(O.one=0,j||(O.up=Math.floor(O.up))),O.kp+=O.un<.5?(O.ph-J)*3:z*o(1.1,2.1,O.push),O.un<.5){let U=O.ph*3-O.kp;O.kp+=(U-Math.round(U))*d(z,.4)}}let p=(r.ua+r.fa)/.475,b=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],D=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],u=[.785,1],g=.875,M=(O,B)=>O<B?O/B*.43:.43+(O-B)/(1-B)*.57,R=(O,B)=>O<.43?O/.43*B:B+(O-.43)/.57*(1-B),I=O=>a(.43-a((O.v-1.3)/.52,0,1)*.13+O.st.glide,.25,.55);function C(O,B,z,W,J,j){for(let[ee,U,ce]of[["L",1,0],["R",-1,.5]]){let re=s*(B+ce),Y=(j||0)+z*Math.sin(re),le=Math.pow(.5+.5*Math.cos(re+.35),1.4),Z=4+W*le,ae=Y-Z,me=24+11*Math.cos(re),Me=J*.6,ve=(Pe,Ce)=>[U*Pe+Math.sin(Me)*Math.sin(Ce*i),-Math.cos(Ce*i),Math.cos(Me)*Math.sin(Ce*i)];O["t"+ee]=v(ve(-.045,Y)),O["s"+ee]=v(ve(-.03,ae)),O["d"+ee]=v(ve(-.1,ae+me)),O["e"+ee]=v(ve(-.1,ae+me-6)),O["p"+ee]=0,O["y"+ee]=0}}let P=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function k(O,B){let z=O.st,W=P(),J=I(O),j=R(g,J),ee=a((O.v-.7)/1.1,0,1),U=l(O.ph),ce=0,re=Math.floor(O.ph);if(z.breath)for(let[Me,ve]of[[1,0],[-1,.5]]){let Pe=O.ph+ve,Ce=Math.floor(Pe-j+.5),Te=Ce*2+(Me<0?-1:0),ie=z.breath===2?Me===z.side:(Te%z.breath+z.breath)%z.breath===0,Le=Pe-Ce-j+.085;ie&&(ce+=Me*(1-c((Math.abs(Le)-.055)/.135)))}O.br=Math.abs(ce);let Y=(52+9*Math.abs(ce))*z.roll,le=Math.cos(s*(U-j));W.tw=Y*i*le,W.pt=25*i*z.roll*Math.cos(s*(U-j-.03)),W.hy=ce*88*i,W.br=O.br*.6;let Z=B.sight||0,ae=-12-z.head-48*Z,me=-4-10*Z;W.sp=[0,1,0],W.ch=[0,Math.cos(me*i),Math.sin(me*i)],W.hd=v([ce*.03,Math.cos(ae*i*(1-.6*O.br)),Math.sin(ae*i*(1-.6*O.br))]);for(let[Me,ve,Pe]of[["L",1,0],["R",-1,.5]]){let Ce=M(l(U+Pe),J),[Te,ie,Le,N,he,De]=x(b,Ce),Ne=t.shoulder(W,ve,[0,o(-.9,.7,c((ie+.45)/.9)),0]),xe=Ce>.4&&Ce<.7?1-Math.abs(Ce-.55)/.15:0;W["g"+Me]=0,[W["a"+Me],W["f"+Me]]=E(W,ve,f(Ne,[ve*Te,ie,Le].map(st=>st*p)),[ve*N*o(1,z.elbow,xe),he,De])}return C(W,O.kp+.12,o(6,10,ee)*z.kick,o(17,30,ee)*z.kick,W.pt,11),W}function V(O){let B=P(),z=l(O.up),W=Math.sin(s*(z-.42))*o(2,5,O.push),J=-6-16*c((z-.45)/.2)*(1-c((z-.8)/.18));B.sp=[0,Math.cos(W*.6*i),Math.sin(W*.6*i)],B.ch=[0,Math.cos(-W*i),Math.sin(-W*i)],B.hd=[0,Math.cos(J*i),Math.sin(J*i)],B.pt=.05*Math.sin(s*O.kp);for(let[j,ee]of[["L",1],["R",-1]]){let[U,ce,re,Y,le,Z]=x(D,z),ae=t.shoulder(B,ee,[0,o(-.9,.9,c((ce+.45)/.9)),0]);B["g"+j]=0,[B["a"+j],B["f"+j]]=E(B,ee,f(ae,[ee*U,ce,re].map(me=>me*p)),[ee*Y,le,Z])}return C(B,O.kp,o(7,14,O.push)*O.st.kick,o(22,46,O.push)*O.st.kick,0,1),B}function G(O){let B=P(),z=O.fp,W=Math.sin(s*z*.4);B.sp=[0,Math.cos(5*i),Math.sin(5*i)],B.ch=[.02*W,Math.cos(3*i),Math.sin(3*i)],B.hd=[0,1,-.03],B.br=.3*W,B.tw=.05*W;for(let[J,j,ee]of[["L",1,0],["R",-1,.08]]){let U=s*(z+ee),ce=t.shoulder(B,j,[0,-.5,0]);B["g"+J]=0,[B["a"+J],B["f"+J]]=E(B,j,f(ce,[j*(.19+.11*Math.sin(U)),-.2+.035*Math.cos(U),.27-.06*Math.sin(U)]),[j*.8,-.6,-.4])}for(let[J,j,ee]of[["L",1,0],["R",-1,.5]]){let U=s*(z*.9+ee),ce=34+17*Math.sin(U),re=50+24*Math.cos(U-.3),Y=(le,Z)=>v([j*le,-Math.cos(Z*i),Math.sin(Z*i)]);B["t"+J]=Y(.14,ce),B["s"+J]=Y(.02,ce-re),B["d"+J]=Y(.05,ce-re+42+10*Math.sin(U)),B["e"+J]=B["d"+J],B["p"+J]=0,B["y"+J]=0}return B}function q(O,B){B=B||{};let z=c(O.sp),W=c(O.un),J=null;if(z>0&&W<1&&(J=k(O,B)),z>0&&W>0){let j=V(O);J=J?_(J,j,W):j}if(z<1){let j=G(O);J=J?_(j,J,z):j}return J.lay=z,J}function $(O,B,z){let W=B.lay==null?1:B.lay,J=c(O.un),j=o(82*i,o(6.5*i,0,J)+(z.pitch||0),W),ee=z.at||[0,0,0],U=z.unit?1:O.size,ce=.008*Math.sin(s*2*O.ph)*W*(1-J),re=(o(-.62,-y,W)+ce)*U*(1-J)+.015*Math.sin(s*O.fp*.4)*(1-W);return t.place(B,t.frame({size:U,tip:Math.PI/2-j,yaw:z.yaw,bank:z.bank,at:[ee[0],ee[1]+re,ee[2]]}))}n.TriSwim={create:A,step:w,pose:q,body:$,pull:T,rate:S,glide:I,crawl:k,STYLE:h,DEEP:y,REC:u,warp:M,unwarp:R},e&&(Dl.exports=n.TriSwim)})(typeof window<"u"?window:globalThis)});var ou={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},lu=(n,e)=>{let t={H:e.H};for(let i in ou[n])t[i]=+(ou[n][i]*(e[i]||1)).toFixed(4);return t};var Hd=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],Gd=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],ql=n=>Hd.includes(n)?"m":Gd.includes(n)?"f":"";var cu={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:1.03,nk:1.06},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},ca=Object.fromEntries(Object.keys(cu).map(n=>[n,lu(ql(n),cu[n])])),hu={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:.96,muU:1.02,muL:1.46,fat:.95,low:.05},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:1,muU:.9,muL:1.08,fat:.84,low:-.15},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.96,muU:1.14,muL:1.08,fat:.9,low:0},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.95,frame:1,muU:1.48,muL:1.32,fat:.62,low:-.25},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.97,frame:1.08,muU:1.16,muL:1.14,fat:.58,low:-.4},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.99,frame:1,muU:1.5,muL:1.06,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},Ql={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},uu={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},fu={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},du={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},pu={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},mu={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},nn={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Yn=(n,e,t)=>({tL:[n,-1,.01],sL:[e,-1,-.07],dL:[t,0,.98],eL:[t,0,.98],tR:[-n,-1,.01],sR:[-e,-1,-.07],dR:[-t,0,.98],eR:[-t,0,.98]}),bs={taku:{...nn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Yn(.13,.1,.26)},sou:{...nn,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Yn(.09,.06,.2)},kai:{...nn,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Yn(.13,.1,.24)},nagi:{...nn,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...nn,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...nn,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...nn,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...nn,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Yn(.09,.06,.2)},mio:{...nn,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Yn(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...nn,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Yn(.1,.07,.2)},tomo:{...nn,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Yn(.08,.05,.22)},shino:{...nn,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Yn(.05,.03,.16)},ritsu:{...nn,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Yn(.08,.05,.16)},maki:{...nn,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Yn(.14,.11,.26)}},jl={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},ws={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.845,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var zu=0,Ac=1,Hu=2;var Dr=1,Gu=2,qs=3,ki=0,It=1,Pt=2,rs=0,Qs=1,Tc=2,Ec=3,Rc=4,mo=5;var as=100,Vu=101,Wu=102,Xu=103,Yu=104,go=200,vo=201,qu=202,Qu=203,Cc=204,Lc=205,xo=206,yo=207,ju=208,Ju=209,Ku=210,Zu=211,$u=212,e0=213,t0=214,ka=0,Ua=1,Oa=2,Us=3,Os=4,za=5,zs=6,Ha=7,Ic=0,n0=1,i0=2,$n=0,Pc=1,Dc=2,Fc=3,Bc=4,Nc=5,kc=6,Uc=7;var Oc=300,vi=301,Ui=302,Fr=303,Br=304,Ga=1e3,jn=1001,Va=1002,At=1003,_o=1004;var zc=1005;var en=1006,s0=1007;var xi=1008;var vn=1009,Hc=1010,Gc=1011,js=1012,Mo=1013,On=1014,an=1015,zn=1016,bo=1017,wo=1018,os=1020,Vc=35902,Wc=35899,Xc=1021,Yc=1022,xn=1023,Kn=1026,ei=1027,qc=1028,So=1029,Oi=1030,Ao=1031;var To=1033,Nr=33776,kr=33777,Ur=33778,Or=33779,Eo=35840,Ro=35841,Co=35842,Lo=35843,Io=36196,Po=37492,Do=37496,Fo=37488,Bo=37489,zr=37490,No=37491,ko=37808,Uo=37809,Oo=37810,zo=37811,Ho=37812,Go=37813,Vo=37814,Wo=37815,Xo=37816,Yo=37817,qo=37818,Qo=37819,jo=37820,Jo=37821,Ko=36492,Zo=36494,$o=36495,el=36283,tl=36284,Hr=36285,nl=36286;var pr=2300,Wa=2301,Ba=2302,yc=2303,_c=2400,Mc=2401,bc=2402;var r0=3200;var Qc=0,a0=1,yn="",Gt="srgb",mr="srgb-linear",gr="linear",yt="srgb";var Na=7680;var o0=519,l0=512,c0=513,h0=514,jc=515,u0=516,f0=517,Jc=518,Kc=519,d0=35044,Zc=35048;var $c="300 es",Rn=2e3,vr=2001;function Vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wd.Float16Array=Float16Array);function Xd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p0(){let n=xr("canvas");return n.style.display="block",n}var gu={},Hs=null;function eh(...n){let e="THREE."+n.shift();Hs?Hs("log",e,...n):console.log(e,...n)}function m0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=m0(n);let e="THREE."+n.shift();if(Hs)Hs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=m0(n);let e="THREE."+n.shift();if(Hs)Hs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Jn(...n){let e=n.join(" ");e in gu||(gu[e]=!0,nt(...n))}function g0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var v0={[ka]:ka,[Oa]:zs,[Os]:Os,[Us]:za,[Ua]:Ua,[zs]:Oa,[Ha]:Ha,[za]:Us},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,Xa=180/Math.PI;function Gr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function Yd(n,e){return(n%e+e)%e}function Kl(n,e,t){return(1-t)*n+t*e}function il(n){return Math.pow(2,Math.floor(Math.log2(n)))}function th(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ah=class ah{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ah.prototype.isVector2=!0;var it=ah,Cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],m=i[s+3],f=r[a+0],v=r[a+1],x=r[a+2],E=r[a+3];if(m!==E||c!==f||l!==v||d!==x){let _=c*f+l*v+d*x+m*E;_<0&&(f=-f,v=-v,x=-x,E=-E,_=-_);let h=1-o;if(_<.9995){let y=Math.acos(_),S=Math.sin(y);h=Math.sin(h*y)/S,o=Math.sin(o*y)/S,c=c*h+f*o,l=l*h+v*o,d=d*h+x*o,m=m*h+E*o}else{c=c*h+f*o,l=l*h+v*o,d=d*h+x*o,m=m*h+E*o;let y=1/Math.sqrt(c*c+l*l+d*d+m*m);c*=y,l*=y,d*=y,m*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],m=r[a],f=r[a+1],v=r[a+2],x=r[a+3];return e[t]=o*x+d*m+c*v-l*f,e[t+1]=c*x+d*f+l*m-o*v,e[t+2]=l*x+d*v+o*f-c*m,e[t+3]=d*x-o*m-c*f-l*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),m=o(r/2),f=c(i/2),v=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*d*m+l*v*x,this._y=l*v*m-f*d*x,this._z=l*d*x+f*v*m,this._w=l*d*m-f*v*x;break;case"YXZ":this._x=f*d*m+l*v*x,this._y=l*v*m-f*d*x,this._z=l*d*x-f*v*m,this._w=l*d*m+f*v*x;break;case"ZXY":this._x=f*d*m-l*v*x,this._y=l*v*m+f*d*x,this._z=l*d*x+f*v*m,this._w=l*d*m-f*v*x;break;case"ZYX":this._x=f*d*m-l*v*x,this._y=l*v*m+f*d*x,this._z=l*d*x-f*v*m,this._w=l*d*m+f*v*x;break;case"YZX":this._x=f*d*m+l*v*x,this._y=l*v*m+f*d*x,this._z=l*d*x-f*v*m,this._w=l*d*m-f*v*x;break;case"XZY":this._x=f*d*m-l*v*x,this._y=l*v*m-f*d*x,this._z=l*d*x+f*v*m,this._w=l*d*m+f*v*x;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],m=t[10],f=i+o+m;if(f>0){let v=.5/Math.sqrt(f+1);this._w=.25/v,this._x=(d-c)*v,this._y=(r-l)*v,this._z=(a-s)*v}else if(i>o&&i>m){let v=2*Math.sqrt(1+i-o-m);this._w=(d-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+l)/v}else if(o>m){let v=2*Math.sqrt(1+o-i-m);this._w=(r-l)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+d)/v}else{let v=2*Math.sqrt(1+m-i-o);this._w=(a-s)/v,this._x=(r+l)/v,this._y=(c+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oh=class oh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+c*l+a*m-o*d,this.y=i+c*d+o*l-r*m,this.z=s+c*m+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oh.prototype.isVector3=!0;var ne=oh,Zl=new ne,vu=new Cn,lh=class lh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],m=i[7],f=i[2],v=i[5],x=i[8],E=s[0],_=s[3],h=s[6],y=s[1],S=s[4],A=s[7],T=s[2],w=s[5],p=s[8];return r[0]=a*E+o*y+c*T,r[3]=a*_+o*S+c*w,r[6]=a*h+o*A+c*p,r[1]=l*E+d*y+m*T,r[4]=l*_+d*S+m*w,r[7]=l*h+d*A+m*p,r[2]=f*E+v*y+x*T,r[5]=f*_+v*S+x*w,r[8]=f*h+v*A+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],m=d*a-o*l,f=o*c-d*r,v=l*r-a*c,x=t*m+i*f+s*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=m*E,e[1]=(s*l-d*i)*E,e[2]=(o*i-s*a)*E,e[3]=f*E,e[4]=(d*t-s*c)*E,e[5]=(s*r-o*t)*E,e[6]=v*E,e[7]=(i*c-l*t)*E,e[8]=(a*t-i*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lh.prototype.isMatrix3=!0;var at=lh,$l=new at,xu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:e,whitePoint:i,transfer:gr,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:xu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}var pt=jd();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ss,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ss===void 0&&(Ss=xr("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ss}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mi(t[i]/255)*255):t[i]=mi(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Kd=0,tc=new ne,Wt=class n extends Zn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=jn,s=jn,r=en,a=xi,o=xn,c=vn,l=n.DEFAULT_ANISOTROPY,d=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Gr(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ga:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ga:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Oc;Wt.DEFAULT_ANISOTROPY=1;var ch=class ch{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],d=c[4],m=c[8],f=c[1],v=c[5],x=c[9],E=c[2],_=c[6],h=c[10];if(Math.abs(d-f)<.01&&Math.abs(m-E)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+f)<.1&&Math.abs(m+E)<.1&&Math.abs(x+_)<.1&&Math.abs(l+v+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,A=(v+1)/2,T=(h+1)/2,w=(d+f)/4,p=(m+E)/4,b=(x+_)/4;return S>A&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=p/i):A>T?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=w/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=p/r,s=b/r),this.set(i,s,r,t),this}let y=Math.sqrt((_-x)*(_-x)+(m-E)*(m-E)+(f-d)*(f-d));return Math.abs(y)<.001&&(y=1),this.x=(_-x)/y,this.y=(m-E)/y,this.z=(f-d)/y,this.w=Math.acos((l+v+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ch.prototype.isVector4=!0;var Ye=ch,qa=class extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends qa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yr=class extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var po=class po{constructor(e,t,i,s,r,a,o,c,l,d,m,f,v,x,E,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,m,f,v,x,E,_)}set(e,t,i,s,r,a,o,c,l,d,m,f,v,x,E,_){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=m,h[14]=f,h[3]=v,h[7]=x,h[11]=E,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new po().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=a*d,v=a*m,x=o*d,E=o*m;t[0]=c*d,t[4]=-c*m,t[8]=l,t[1]=v+x*l,t[5]=f-E*l,t[9]=-o*c,t[2]=E-f*l,t[6]=x+v*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*d,v=c*m,x=l*d,E=l*m;t[0]=f+E*o,t[4]=x*o-v,t[8]=a*l,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=v*o-x,t[6]=E+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*d,v=c*m,x=l*d,E=l*m;t[0]=f-E*o,t[4]=-a*m,t[8]=x+v*o,t[1]=v+x*o,t[5]=a*d,t[9]=E-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*d,v=a*m,x=o*d,E=o*m;t[0]=c*d,t[4]=x*l-v,t[8]=f*l+E,t[1]=c*m,t[5]=E*l+f,t[9]=v*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,v=a*l,x=o*c,E=o*l;t[0]=c*d,t[4]=E-f*m,t[8]=x*m+v,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=v*m+x,t[10]=f-E*m}else if(e.order==="XZY"){let f=a*c,v=a*l,x=o*c,E=o*l;t[0]=c*d,t[4]=-m,t[8]=l*d,t[1]=f*m+E,t[5]=a*d,t[9]=v*m-x,t[2]=x*m-v,t[6]=o*d,t[10]=E*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,$d)}lookAt(e,t,i){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ei.crossVectors(i,fn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ei.crossVectors(i,fn)),Ei.normalize(),ha.crossVectors(fn,Ei),s[0]=Ei.x,s[4]=ha.x,s[8]=fn.x,s[1]=Ei.y,s[5]=ha.y,s[9]=fn.y,s[2]=Ei.z,s[6]=ha.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],m=i[5],f=i[9],v=i[13],x=i[2],E=i[6],_=i[10],h=i[14],y=i[3],S=i[7],A=i[11],T=i[15],w=s[0],p=s[4],b=s[8],D=s[12],u=s[1],g=s[5],M=s[9],R=s[13],I=s[2],C=s[6],P=s[10],k=s[14],V=s[3],G=s[7],q=s[11],$=s[15];return r[0]=a*w+o*u+c*I+l*V,r[4]=a*p+o*g+c*C+l*G,r[8]=a*b+o*M+c*P+l*q,r[12]=a*D+o*R+c*k+l*$,r[1]=d*w+m*u+f*I+v*V,r[5]=d*p+m*g+f*C+v*G,r[9]=d*b+m*M+f*P+v*q,r[13]=d*D+m*R+f*k+v*$,r[2]=x*w+E*u+_*I+h*V,r[6]=x*p+E*g+_*C+h*G,r[10]=x*b+E*M+_*P+h*q,r[14]=x*D+E*R+_*k+h*$,r[3]=y*w+S*u+A*I+T*V,r[7]=y*p+S*g+A*C+T*G,r[11]=y*b+S*M+A*P+T*q,r[15]=y*D+S*R+A*k+T*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],m=e[6],f=e[10],v=e[14],x=e[3],E=e[7],_=e[11],h=e[15],y=c*v-l*f,S=o*v-l*m,A=o*f-c*m,T=a*v-l*d,w=a*f-c*d,p=a*m-o*d;return t*(E*y-_*S+h*A)-i*(x*y-_*T+h*w)+s*(x*S-E*T+h*p)-r*(x*A-E*w+_*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-i*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],m=e[9],f=e[10],v=e[11],x=e[12],E=e[13],_=e[14],h=e[15],y=t*o-i*a,S=t*c-s*a,A=t*l-r*a,T=i*c-s*o,w=i*l-r*o,p=s*l-r*c,b=d*E-m*x,D=d*_-f*x,u=d*h-v*x,g=m*_-f*E,M=m*h-v*E,R=f*h-v*_,I=y*R-S*M+A*g+T*u-w*D+p*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/I;return e[0]=(o*R-c*M+l*g)*C,e[1]=(s*M-i*R-r*g)*C,e[2]=(E*p-_*w+h*T)*C,e[3]=(f*w-m*p-v*T)*C,e[4]=(c*u-a*R-l*D)*C,e[5]=(t*R-s*u+r*D)*C,e[6]=(_*A-x*p-h*S)*C,e[7]=(d*p-f*A+v*S)*C,e[8]=(a*M-o*u+l*b)*C,e[9]=(i*u-t*M-r*b)*C,e[10]=(x*w-E*A+h*y)*C,e[11]=(m*A-d*w-v*y)*C,e[12]=(o*D-a*g-c*b)*C,e[13]=(t*g-i*D+s*b)*C,e[14]=(E*S-x*T-_*y)*C,e[15]=(d*T-m*S+f*y)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,m=o+o,f=r*l,v=r*d,x=r*m,E=a*d,_=a*m,h=o*m,y=c*l,S=c*d,A=c*m,T=i.x,w=i.y,p=i.z;return s[0]=(1-(E+h))*T,s[1]=(v+A)*T,s[2]=(x-S)*T,s[3]=0,s[4]=(v-A)*w,s[5]=(1-(f+h))*w,s[6]=(_+y)*w,s[7]=0,s[8]=(x+S)*p,s[9]=(_-y)*p,s[10]=(1-(f+E))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),c=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let l=1/a,d=1/o,m=1/c;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=d,Fn.elements[5]*=d,Fn.elements[6]*=d,Fn.elements[8]*=m,Fn.elements[9]*=m,Fn.elements[10]*=m,t.setFromRotationMatrix(Fn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Rn,c=!1){let l=this.elements,d=2*r/(t-e),m=2*r/(i-s),f=(t+e)/(t-e),v=(i+s)/(i-s),x,E;if(c)x=r/(a-r),E=a*r/(a-r);else if(o===Rn)x=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===vr)x=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=m,l[9]=v,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=E,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Rn,c=!1){let l=this.elements,d=2/(t-e),m=2/(i-s),f=-(t+e)/(t-e),v=-(i+s)/(i-s),x,E;if(c)x=1/(a-r),E=a/(a-r);else if(o===Rn)x=-2/(a-r),E=-(a+r)/(a-r);else if(o===vr)x=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=m,l[9]=0,l[13]=v,l[2]=0,l[6]=0,l[10]=x,l[14]=E,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};po.prototype.isMatrix4=!0;var _t=po,As=new ne,Fn=new _t,Zd=new ne(0,0,0),$d=new ne(1,1,1),Ei=new ne,ha=new ne,fn=new ne,_u=new _t,Mu=new Cn,Ii=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],m=s[2],f=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _u.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_u,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ep=0,bu=new ne,Ts=new Cn,hi=new _t,ua=new ne,hr=new ne,tp=new ne,np=new Cn,wu=new ne(1,0,0),Su=new ne(0,1,0),Au=new ne(0,0,1),Tu={type:"added"},ip={type:"removed"},Es={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,mn=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ne,t=new Ii,i=new Cn,s=new ne(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new at}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(wu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ua.copy(e):ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(hr,ua,this.up):hi.lookAt(ua,hr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(hi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Es.child=e,this.dispatchEvent(Es),Es.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ip),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let m=c[l];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),m=a(e.shapes),f=a(e.skeletons),v=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),v.length>0&&(i.animations=v),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=e}};mn.DEFAULT_UP=new ne(0,1,0);var sn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sp={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let E of e.hand.values()){let _=t.getJointPose(E,i),h=this._getHandJoint(l,E);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}let d=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],f=d.position.distanceTo(m.position),v=.02,x=.005;l.inputState.pinching&&f>v+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=v-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},x0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function rc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=Yd(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=rc(a,r,e+1/3),this.g=rc(a,r,e),this.b=rc(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=x0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return pt.workingToColorSpace(jt.copy(this),e),Math.round(mt(jt.r*255,0,255))*65536+Math.round(mt(jt.g*255,0,255))*256+Math.round(mt(jt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(jt.copy(this),t);let i=jt.r,s=jt.g,r=jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=d<=.5?m/(a+o):m/(2-a-o),a){case i:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-i)/m+2;break;case r:c=(i-s)/m+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Gt){pt.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,s=jt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Ki),Bn.s===0&&(Bn.h=Ki.h),Ki.s===0&&(Ki.h=Bn.h);let i=Kl(Bn.h,Ki.h,t),s=Kl(Bn.s,Ki.s,t),r=Kl(Bn.l,Ki.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new ot;ot.NAMES=x0;var Mr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new ne,ui=new ne,ac=new ne,fi=new ne,Rs=new ne,Cs=new ne,Eu=new ne,oc=new ne,lc=new ne,cc=new ne,hc=new Ye,uc=new Ye,fc=new Ye,br=class n{constructor(e=new ne,t=new ne,i=new ne){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Nn.subVectors(s,t),ui.subVectors(i,t),ac.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(ui),c=Nn.dot(ac),l=ui.dot(ui),d=ui.dot(ac),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,v=(l*c-o*d)*f,x=(a*d-o*c)*f;return r.set(1-v-x,x,v)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(a,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,i),fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(e,t,i,s){return Nn.subVectors(i,t),ui.subVectors(e,t),Nn.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Nn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,i),Cs.subVectors(r,i),oc.subVectors(e,i);let c=Rs.dot(oc),l=Cs.dot(oc);if(c<=0&&l<=0)return t.copy(i);lc.subVectors(e,s);let d=Rs.dot(lc),m=Cs.dot(lc);if(d>=0&&m<=d)return t.copy(s);let f=c*m-d*l;if(f<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(i).addScaledVector(Rs,a);cc.subVectors(e,r);let v=Rs.dot(cc),x=Cs.dot(cc);if(x>=0&&v<=x)return t.copy(r);let E=v*l-c*x;if(E<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(Cs,o);let _=d*x-v*m;if(_<=0&&m-d>=0&&v-x>=0)return Eu.subVectors(r,s),o=(m-d)/(m-d+(v-x)),t.copy(s).addScaledVector(Eu,o);let h=1/(_+E+f);return a=E*h,o=f*h,t.copy(i).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ur),da.subVectors(this.max,ur),Ls.subVectors(e.a,ur),Is.subVectors(e.b,ur),Ps.subVectors(e.c,ur),!dc(rp,Ls,Is,Ps,da)))return!1;Ri.subVectors(Is,Ls),Ci.subVectors(Ps,Is),Zi.subVectors(Ls,Ps);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Zi.z,Zi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Zi.z,0,-Zi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Zi.y,Zi.x,0];return dc(t,Ls,Is,Ps,da)?(pa.crossVectors(Ri,Ci),t=[pa.x,pa.y,pa.z],dc(t,Ls,Is,Ps,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],kn=new ne,fa=new Pi,Ls=new ne,Is=new ne,Ps=new ne,Ri=new ne,Ci=new ne,Zi=new ne,ur=new ne,da=new ne,pa=new ne,$i=new ne,rp=[1,0,0,0,1,0,0,0,1];function dc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),d=i.dot($i);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Bt=new ne,ma=new it,ap=0,Lt=class extends Zn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=d0,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qd(e,this.array)}};var wr=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sr=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rn=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},op=new Pi,fr=new ne,pc=new ne,Ws=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):op.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(pc)),this.expandByPoint(fr.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lp=0,En=new _t,mc=new mn,Ds=new ne,dn=new Pi,dr=new Pi,qn=new ne,ga=new ne,va=new ne,Xt=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Sr:wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,dn.min),va.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(va)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(ga.addVectors(dn.min,dr.min),va.addVectors(dn.max,dr.max),dn.expandByPoint(ga),dn.expandByPoint(va)):(dn.expandByPoint(dr.min),dn.expandByPoint(dr.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)qn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)qn.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(e,l),qn.add(Ds)),s=Math.max(s,i.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Lt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new ne,c[D]=new ne;let d=new ne,m=new ne,f=new ne,v=new it,x=new it,E=new it,_=new ne,h=new ne;function y(D,u,g){l[D]=l[u]=l[g]=1,d.fromBufferAttribute(i,D),m.fromBufferAttribute(i,u),f.fromBufferAttribute(i,g),v.fromBufferAttribute(r,D),x.fromBufferAttribute(r,u),E.fromBufferAttribute(r,g),m.sub(d),f.sub(d),x.sub(v),E.sub(v);let M=1/(x.x*E.y-E.x*x.y);isFinite(M)&&(_.copy(m).multiplyScalar(E.y).addScaledVector(f,-x.y).multiplyScalar(M),h.copy(f).multiplyScalar(x.x).addScaledVector(m,-E.x).multiplyScalar(M),o[D].add(_),o[u].add(_),o[g].add(_),c[D].add(h),c[u].add(h),c[g].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,u=S.length;D<u;++D){let g=S[D],M=g.start,R=g.count;for(let I=M,C=Math.min(e.count,M+R);I<C;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let A=new ne,T=new ne,w=new ne,p=new ne;function b(D){w.fromBufferAttribute(s,D),p.copy(w);let u=o[D];A.copy(u),A.sub(w.multiplyScalar(w.dot(u))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),T.crossVectors(p,u);let M=T.dot(c[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,M)}for(let D=0,u=i.count;D<u;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,v=i.count;f<v;f++)i.setXYZ(f,0,0,0);let s=new ne,r=new ne,a=new ne,o=new ne,c=new ne,l=new ne,d=new ne,m=new ne;if(e)for(let f=0,v=e.count;f<v;f+=3){let x=e.getX(f+0),E=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,_),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,E),l.fromBufferAttribute(i,_),o.add(d),c.add(d),l.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(E,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,v=t.count;f<v;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,m=o.normalized,f=new l.constructor(c.length*d),v=0,x=0;for(let E=0,_=c.length;E<_;E++){o.isInterleavedBufferAttribute?v=c[E]*o.data.stride+o.offset:v=c[E]*d;for(let h=0;h<d;h++)f[x++]=l[v++]}return new Lt(f,d,m)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,m=l.length;d<m;d++){let f=l[d],v=e(f,i);c.push(v)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let m=0,f=l.length;m<f;m++){let v=l[m];d.push(v.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],m=r[l];for(let f=0,v=m.length;f<v;f++)d.push(m[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gc=new ne,cp=new ne,hp=new at,Un=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gc.subVectors(i,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hp.getNormalMatrix(e),s=this.coplanarPoint(gc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},up=0,ns=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Qs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Lc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Un().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new ne,vc=new ne,xa=new ne,ya=new ne,ja=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vc.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xa),o=ya.dot(this.direction),c=-ya.dot(xa),l=ya.lengthSq(),d=Math.abs(1-a*a),m,f,v,x;if(d>0)if(m=a*c-o,f=a*o-c,x=r*d,m>=0)if(f>=-x)if(f<=x){let E=1/d;m*=E,f*=E,v=m*(m+a*f+2*o)+f*(a*m+f+2*c)+l}else f=r,m=Math.max(0,-(a*f+o)),v=-m*m+f*(f+2*c)+l;else f=-r,m=Math.max(0,-(a*f+o)),v=-m*m+f*(f+2*c)+l;else f<=-x?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-c),r),v=-m*m+f*(f+2*c)+l):f<=x?(m=0,f=Math.min(Math.max(-r,-c),r),v=f*(f+2*c)+l):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-c),r),v=-m*m+f*(f+2*c)+l);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),v=-m*m+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(vc).addScaledVector(xa,f),v}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,c=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,c=(e.min.z-f.z)*m),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,m=e.x-a.x,f=e.y-a.y,v=e.z-a.z,x=t.x-a.x,E=t.y-a.y,_=t.z-a.z,h=i.x-a.x,y=i.y-a.y,S=i.z-a.z,A=Math.abs(c),T=Math.abs(l),w=Math.abs(d),p,b,D,u,g,M,R,I,C,P,k,V;if(A>=T&&A>=w?(D=c,M=m,C=x,V=h,c>=0?(p=l,b=d,u=f,g=v,R=E,I=_,P=y,k=S):(p=d,b=l,u=v,g=f,R=_,I=E,P=S,k=y)):T>=w?(D=l,M=f,C=E,V=y,l>=0?(p=d,b=c,u=v,g=m,R=_,I=x,P=S,k=h):(p=c,b=d,u=m,g=v,R=x,I=_,P=h,k=S)):(D=d,M=v,C=_,V=S,d>=0?(p=c,b=l,u=m,g=f,R=x,I=E,P=h,k=y):(p=l,b=c,u=f,g=m,R=E,I=x,P=y,k=h)),D===0)return null;let G=p/D,q=b/D,$=1/D,O=u-G*M,B=g-q*M,z=R-G*C,W=I-q*C,J=P-G*V,j=k-q*V,ee=J*W-j*z,U=O*j-B*J,ce=z*B-W*O;if(s){if(ee<0||U<0||ce<0)return null}else if((ee<0||U<0||ce<0)&&(ee>0||U>0||ce>0))return null;let re=ee+U+ce;if(re===0)return null;let Y=$*(ee*M+U*C+ce*V);return(re>0?Y<0:Y>0)?null:this.at(Y/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ja=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ru=new _t,es=new ja,_a=new Ws,Cu=new ne,Ma=new ne,ba=new ne,wa=new ne,Lu=new ne,Iu=new ne,Pu=new ne,Sa=new it,Aa=new it,Ta=new it,xc=new Ye,Ea=new Ye,Du=new ne,Ra=new ne,Tt=class extends mn{constructor(e=new Xt,t=new Ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Ea.setScalar(0);for(let l=0,d=a.length;l<d;l++){let m=c[l];m!==0&&(xc.fromBufferAttribute(a[l],t),o?Ea.addScaledVector(xc,m):Ea.addScaledVector(xc.sub(i),m))}i.add(Ea)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(_a.containsPoint(es.origin)===!1&&(es.intersectSphere(_a,Cu)===null||es.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Ru.copy(r).invert(),es.copy(e.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,f=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,E=f.length;x<E;x++){let _=f[x],h=a[_.materialIndex],y=Math.max(_.start,v.start),S=Math.min(o.count,Math.min(_.start+_.count,v.start+v.count));for(let A=y,T=S;A<T;A+=3){let w=o.getX(A),p=o.getX(A+1),b=o.getX(A+2);s=Ca(this,h,e,i,l,d,m,w,p,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),E=Math.min(o.count,v.start+v.count);for(let _=x,h=E;_<h;_+=3){let y=o.getX(_),S=o.getX(_+1),A=o.getX(_+2);s=Ca(this,a,e,i,l,d,m,y,S,A),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,E=f.length;x<E;x++){let _=f[x],h=a[_.materialIndex],y=Math.max(_.start,v.start),S=Math.min(c.count,Math.min(_.start+_.count,v.start+v.count));for(let A=y,T=S;A<T;A+=3){let w=A,p=A+1,b=A+2;s=Ca(this,h,e,i,l,d,m,w,p,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),E=Math.min(c.count,v.start+v.count);for(let _=x,h=E;_<h;_+=3){let y=_,S=_+1,A=_+2;s=Ca(this,a,e,i,l,d,m,y,S,A),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function fp(n,e,t,i,s,r,a,o){let c;if(e.side===It?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ki,o),c===null)return null;Ra.copy(o),Ra.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ra);return l<t.near||l>t.far?null:{distance:l,point:Ra.clone(),object:n}}function Ca(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Ma),n.getVertexAttribute("position",c,ba),n.getVertexAttribute("position",l,wa);let d=fp(n,e,t,i,Ma,ba,wa,Du);if(d){let m=new ne;br.getBarycoord(Du,Ma,ba,wa,m),s&&(n.getVertexAttribute("uv",o,Sa),n.getVertexAttribute("uv",c,Aa),n.getVertexAttribute("uv",l,Ta),d.uv=new it().addScaledVector(Sa,m.x).addScaledVector(Aa,m.y).addScaledVector(Ta,m.z)),r&&(n.getVertexAttribute("uv1",o,Sa),n.getVertexAttribute("uv1",c,Aa),n.getVertexAttribute("uv1",l,Ta),d.uv1=new it().addScaledVector(Sa,m.x).addScaledVector(Aa,m.y).addScaledVector(Ta,m.z)),a&&(n.getVertexAttribute("normal",o,Lu),n.getVertexAttribute("normal",c,Iu),n.getVertexAttribute("normal",l,Pu),d.normal=new ne().addScaledVector(Lu,m.x).addScaledVector(Iu,m.y).addScaledVector(Pu,m.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new ne,materialIndex:0};br.getNormal(Ma,ba,wa,f.normal),d.face=f,d.barycoord=m}return d}var Di=class extends Wt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=At,d=At,m,f){super(null,a,o,c,l,d,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ts=new Ws,dp=new it(.5,.5),La=new ne,is=class{constructor(e=new Un,t=new Un,i=new Un,s=new Un,r=new Un,a=new Un){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],m=r[5],f=r[6],v=r[7],x=r[8],E=r[9],_=r[10],h=r[11],y=r[12],S=r[13],A=r[14],T=r[15];if(s[0].setComponents(l-a,v-d,h-x,T-y).normalize(),s[1].setComponents(l+a,v+d,h+x,T+y).normalize(),s[2].setComponents(l+o,v+m,h+E,T+S).normalize(),s[3].setComponents(l-o,v-m,h-E,T-S).normalize(),i)s[4].setComponents(c,f,_,A).normalize(),s[5].setComponents(l-c,v-f,h-_,T-A).normalize();else if(s[4].setComponents(l-c,v-f,h-_,T-A).normalize(),t===Rn)s[5].setComponents(l+c,v+f,h+_,T+A).normalize();else if(t===vr)s[5].setComponents(c,f,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=dp.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new _t,Ka=class n{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Tr=class extends Wt{constructor(e=[],t=vi,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends Wt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends Wt{constructor(e,t,i=On,s,r,a,o=At,c=At,l,d=Kn,m=1){if(d!==Kn&&d!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rr=class extends gi{constructor(e,t=On,i=vi,s,r,a=At,o=At,c,l=Kn){let d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cr=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class n extends Xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],m=[],f=0,v=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(d,3)),this.setAttribute("uv",new rn(m,2));function x(E,_,h,y,S,A,T,w,p,b,D){let u=A/p,g=T/b,M=A/2,R=T/2,I=w/2,C=p+1,P=b+1,k=0,V=0,G=new ne;for(let q=0;q<P;q++){let $=q*g-R;for(let O=0;O<C;O++){let B=O*u-M;G[E]=B*y,G[_]=$*S,G[h]=I,l.push(G.x,G.y,G.z),G[E]=0,G[_]=0,G[h]=w>0?1:-1,d.push(G.x,G.y,G.z),m.push(O/p),m.push(1-q/b),k+=1}}for(let q=0;q<b;q++)for(let $=0;$<p;$++){let O=f+$+C*q,B=f+$+C*(q+1),z=f+($+1)+C*(q+1),W=f+($+1)+C*q;c.push(O,B,W),c.push(B,z,W),V+=6}o.addGroup(v,V,D),v+=V,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ss=class n extends Xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,m=e/o,f=t/c,v=[],x=[],E=[],_=[];for(let h=0;h<d;h++){let y=h*f-a;for(let S=0;S<l;S++){let A=S*m-r;x.push(A,-y,0),E.push(0,0,1),_.push(S/o),_.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){let S=y+l*h,A=y+l*(h+1),T=y+1+l*(h+1),w=y+1+l*h;v.push(S,A,w),v.push(A,T,w)}this.setIndex(v),this.setAttribute("position",new rn(x,3)),this.setAttribute("normal",new rn(E,3)),this.setAttribute("uv",new rn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ls(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Bu(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Bu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jt(n){let e={};for(let t=0;t<n.length;t++){let i=ls(n[t]);for(let s in i)e[s]=i[s]}return e}function Bu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function pp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var y0={clone:ls,merge:Jt},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new it().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Za=class extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $a=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ia(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},to=class extends Fi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,o=2*t-i;break;case bc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Mc:a=e,c=2*i-t;break;case bc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,v=this._weightNext,x=(i-t)/(s-t),E=x*x,_=E*x,h=-f*_+2*f*E-f*x,y=(1+f)*_+(-1.5-2*f)*E+(-.5+f)*x+1,S=(-1-v)*_+(1.5+v)*E+.5*x,A=v*_-v*E;for(let T=0;T!==o;++T)r[T]=h*a[d+T]+y*a[l+T]+S*a[c+T]+A*a[m+T];return r}},no=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(i-t)/(s-t),m=1-d;for(let f=0;f!==o;++f)r[f]=a[l+f]*m+a[c+f]*d;return r}},io=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},so=class extends Fi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(i-t)/(s-t),E=1-x;for(let _=0;_!==o;++_)r[_]=a[l+_]*E+a[c+_]*x;return r}let f=o*2,v=e-1;for(let x=0;x!==o;++x){let E=a[l+x],_=a[c+x],h=v*f+x*2,y=m[h],S=m[h+1],A=e*f+x*2,T=d[A],w=d[A+1],p=xp(i,t,y,T,s);r[x]=_0(p,E,S,w,_)}return r}};function _0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function vp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function xp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=_0(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=vp(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fs(t,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fs(e.times,Array),values:Fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ia(e.settings)&&(i.settings={inTangents:Fs(e.settings.inTangents,Array),outTangents:Fs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new so(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break;case yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ia(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ia(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){tt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Xd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let m=o*i,f=m-i,v=m+i;for(let x=0;x!==i;++x){let E=t[m+x];if(E!==t[f+x]||E!==t[v+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*i,f=a*i;for(let v=0;v!==i;++v)t[f+v]=t[m+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ku(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Wa;var Bi=class extends gn{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=pr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};ro.prototype.ValueTypeName="color";var ao=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};ao.prototype.ValueTypeName="number";var oo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)Cn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Lr=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends gn{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=pr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};lo.prototype.ValueTypeName="vector";var co=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,m){return l.push(d,m),this},this.removeHandler=function(d){let m=l.indexOf(d);return m!==-1&&l.splice(m,2),this},this.getHandler=function(d){for(let m=0,f=l.length;m<f;m+=2){let v=l[m],x=l[m+1];if(v.global&&(v.lastIndex=0),v.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},M0=new co,ho=class{constructor(e){this.manager=e!==void 0?e:M0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new ne,Da=new Cn,Qn=new ne,Ir=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pa,Da,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Da,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Pa,Da,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Da,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new ne,Uu=new it,Ou=new it,$t=class extends Ir{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Ou),t.subVectors(Ou,Uu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uo=class extends Ir{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Pr=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bs=-90,Ns=1,Ys=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Bs,Ns,e,t);s.layers=this.layers,this.add(s);let r=new $t(Bs,Ns,e,t);r.layers=this.layers,this.add(r);let a=new $t(Bs,Ns,e,t);a.layers=this.layers,this.add(a);let o=new $t(Bs,Ns,e,t);o.layers=this.layers,this.add(o);let c=new $t(Bs,Ns,e,t);c.layers=this.layers,this.add(c);let l=new $t(Bs,Ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,f,v),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},fo=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",yp=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",_p="[^"+ih.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",sh),bp=/(WCOD+)?/.source.replace("WCOD",_p),wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Ap=new RegExp("^"+Mp+bp+wp+Sp+"$"),Tp=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],wc=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yp,"")}static parseTrackName(e){let t=Ap.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Tp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(i)||Fa.includes(t.objectIndex)||Fa.includes(s)||Fa.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=wc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);var hh=class hh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};hh.prototype.isMatrix2=!0;var Sc=hh;function rh(n,e,t,i){let s=Ep(i);switch(t){case Xc:return n*e;case qc:return n*e/s.components*s.byteLength;case So:return n*e/s.components*s.byteLength;case Oi:return n*e*2/s.components*s.byteLength;case Ao:return n*e*2/s.components*s.byteLength;case Yc:return n*e*3/s.components*s.byteLength;case xn:return n*e*4/s.components*s.byteLength;case To:return n*e*4/s.components*s.byteLength;case Nr:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Lo:return Math.max(n,16)*Math.max(e,8)/4;case Eo:case Co:return Math.max(n,8)*Math.max(e,8)/2;case Io:case Po:case Fo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Do:case zr:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ko:case Zo:case $o:return Math.ceil(n/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hr:case nl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ep(n){switch(n){case vn:case Hc:return{byteLength:1,components:1};case js:case Gc:case zn:return{byteLength:2,components:1};case bo:case wo:return{byteLength:2,components:4};case On:case Mo:case an:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function V0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Lp(n){let e=new WeakMap;function t(c,l){let d=c.array,m=c.usage,f=d.byteLength,v=n.createBuffer();n.bindBuffer(l,v),n.bufferData(l,d,m),c.onUploadCallback();let x;if(d instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=n.HALF_FLOAT;else if(d instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=n.SHORT;else if(d instanceof Uint32Array)x=n.UNSIGNED_INT;else if(d instanceof Int32Array)x=n.INT;else if(d instanceof Int8Array)x=n.BYTE;else if(d instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,d){let m=l.array,f=l.updateRanges;if(n.bindBuffer(d,c),f.length===0)n.bufferSubData(d,0,m);else{f.sort(s);let v=0;for(let x=1;x<f.length;x++){let E=f[v],_=f[x];_.start<=E.start+E.count+1?E.count=Math.max(E.count,_.start+_.count-E.start):(++v,f[v]=_)}f.length=v+1;for(let x=0,E=f.length;x<E;x++){let _=f[x];n.bufferSubData(d,_.start*m.BYTES_PER_ELEMENT,m,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:r,remove:a,update:o}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,tm=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bm=`#ifdef USE_ANISOTROPY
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,Rm=`uniform sampler2D dfgLUT;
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
}`,Cm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mg=`float getShadowMask() {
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
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,e1=`#define STANDARD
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
}`,t1=`#define STANDARD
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
}`,n1=`#define TOON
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
}`,i1=`#define TOON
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
}`,s1=`uniform float size;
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,o1=`uniform vec3 color;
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
}`,l1=`uniform float rotation;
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
}`,c1=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Ip,alphahash_pars_fragment:Pp,alphamap_fragment:Dp,alphamap_pars_fragment:Fp,alphatest_fragment:Bp,alphatest_pars_fragment:Np,aomap_fragment:kp,aomap_pars_fragment:Up,batching_pars_vertex:Op,batching_vertex:zp,begin_vertex:Hp,beginnormal_vertex:Gp,bsdfs:Vp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:jp,color_fragment:Jp,color_pars_fragment:Kp,color_pars_vertex:Zp,color_vertex:$p,common:em,defaultnormal_vertex:tm,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:am,colorspace_pars_fragment:om,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:bm,envmap_vertex:fm,fog_vertex:dm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:vm,lightmap_pars_fragment:xm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:_m,lights_pars_begin:Mm,lights_toon_fragment:wm,lights_toon_pars_fragment:Sm,lights_phong_fragment:Am,lights_phong_pars_fragment:Tm,lights_physical_fragment:Em,lights_physical_pars_fragment:Rm,lights_fragment_begin:Cm,lights_fragment_maps:Lm,lights_fragment_end:Im,lightprobes_pars_fragment:Pm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:Nm,map_fragment:km,map_pars_fragment:Um,map_particle_fragment:Om,map_particle_pars_fragment:zm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Vm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:Ym,morphtarget_vertex:qm,normal_fragment_begin:Qm,normal_fragment_maps:jm,normal_pars_fragment:Jm,normal_pars_vertex:Km,normal_vertex:Zm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:eg,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:ag,project_vertex:og,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:dg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:vg,skinning_vertex:xg,skinnormal_vertex:yg,specularmap_fragment:_g,specularmap_pars_fragment:Mg,tonemapping_fragment:bg,tonemapping_pars_fragment:wg,transmission_fragment:Sg,transmission_pars_fragment:Ag,uv_pars_fragment:Tg,uv_pars_vertex:Eg,uv_vertex:Rg,worldpos_vertex:Cg,background_vert:Lg,background_frag:Ig,backgroundCube_vert:Pg,backgroundCube_frag:Dg,cube_vert:Fg,cube_frag:Bg,depth_vert:Ng,depth_frag:kg,distance_vert:Ug,distance_frag:Og,equirect_vert:zg,equirect_frag:Hg,linedashed_vert:Gg,linedashed_frag:Vg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:Yg,meshlambert_frag:qg,meshmatcap_vert:Qg,meshmatcap_frag:jg,meshnormal_vert:Jg,meshnormal_frag:Kg,meshphong_vert:Zg,meshphong_frag:$g,meshphysical_vert:e1,meshphysical_frag:t1,meshtoon_vert:n1,meshtoon_frag:i1,points_vert:s1,points_frag:r1,shadow_vert:a1,shadow_frag:o1,sprite_vert:l1,sprite_frag:c1},Xr=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:rs});r.uniforms.tEquirect.value=t;let a=new Tt(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=en),new Ys(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},al=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new Tt(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===vi||e.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=b0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ol(n,e,t){return new Xr(n,{minFilter:xi,generateMipmaps:e,type:zn,colorSpace:mr,depthBuffer:t})}function Ks(n,e,t){return new Et({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:It,blending:rs,depthTest:!1,depthWrite:!1})}function b0(n){return Ks(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function w0(n){return Ks(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var h1=256,S0=256,u1=512,dh=class{constructor(e){this._cubeMapGenerator=new al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(il(6/r),16),h1),o=Math.min(2*a,S0),c=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ol(a,!1,!1),i.texture.minFilter=en);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f1());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(m.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vi||e.mapping===Ui?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(il(s),S0),u1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function f1(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ni={basic:{uniforms:Jt([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Jt([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Jt([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Jt([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Jt([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new ot(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Jt([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Jt([We.points,We.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Jt([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Jt([We.common,We.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Jt([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Jt([We.sprite,We.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Jt([We.common,We.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Jt([We.lights,We.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ni.physical={uniforms:Jt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var sl={r:0,b:0,g:0},d1=new _t,W0=new at;W0.set(-1,0,0,0,1,0,0,0,1);function p1(n,e,t,i,s,r){let a=new ot(0),o=s===!0?0:1,c,l,d=null,m=0,f=null,v=new WeakMap,x=null;function E(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let p=w.mapping;(p===vi||p===Ui||p===Fr||p===Br)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=_(T):w=e.get(w)}return w}function _(T){let w=T.background,p=v.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},v.set(T,p));let b=T.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==b){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new dh(n)),p.renderTarget=x.fromTexture(w,b,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function h(T){let w=!1,p=E(T);p===null?S(a,o):p&&p.isColor&&(S(p,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,w){let p=E(w);p&&p.isCubeTexture?(l===void 0&&(l=new Tt(new Xs(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:ls(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,D,u){this.matrixWorld.copyPosition(u.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(W0),l.material.toneMapped=pt.getTransfer(p.colorSpace)!==yt,(d!==p||m!==p.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=p,m=p.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Tt(new ss(2,2),new Et({name:"BackgroundMaterial",uniforms:ls(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=pt.getTransfer(p.colorSpace)!==yt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||m!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=p,m=p.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function S(T,w){T.getRGB(sl,nh(n)),t.buffers.color.setClear(sl.r,sl.g,sl.b,w,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:h,addToRenderList:y,dispose:A}}function m1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(g,M,R,I,C){let P=!1,k=m(g,I,R,M);r!==k&&(r=k,l(r.object)),P=v(g,I,R,C),P&&x(g,I,R,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,A(g,M,R,I),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return n.createVertexArray()}function l(g){return n.bindVertexArray(g)}function d(g){return n.deleteVertexArray(g)}function m(g,M,R,I){let C=I.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let k=g.isInstancedMesh===!0?g.id:0,V=P[k];V===void 0&&(V={},P[k]=V);let G=V[R.id];G===void 0&&(G={},V[R.id]=G);let q=G[C];return q===void 0&&(q=f(c()),G[C]=q),q}function f(g){let M=[],R=[],I=[];for(let C=0;C<t;C++)M[C]=0,R[C]=0,I[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:R,attributeDivisors:I,object:g,attributes:{},index:null}}function v(g,M,R,I){let C=r.attributes,P=M.attributes,k=0,V=R.getAttributes();for(let G in V)if(V[G].location>=0){let $=C[G],O=P[G];if(O===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&(O=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&(O=g.instanceColor)),$===void 0||$.attribute!==O||O&&$.data!==O.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function x(g,M,R,I){let C={},P=M.attributes,k=0,V=R.getAttributes();for(let G in V)if(V[G].location>=0){let $=P[G];$===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&($=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&($=g.instanceColor));let O={};O.attribute=$,$&&$.data&&(O.data=$.data),C[G]=O,k++}r.attributes=C,r.attributesNum=k,r.index=I}function E(){let g=r.newAttributes;for(let M=0,R=g.length;M<R;M++)g[M]=0}function _(g){h(g,0)}function h(g,M){let R=r.newAttributes,I=r.enabledAttributes,C=r.attributeDivisors;R[g]=1,I[g]===0&&(n.enableVertexAttribArray(g),I[g]=1),C[g]!==M&&(n.vertexAttribDivisor(g,M),C[g]=M)}function y(){let g=r.newAttributes,M=r.enabledAttributes;for(let R=0,I=M.length;R<I;R++)M[R]!==g[R]&&(n.disableVertexAttribArray(R),M[R]=0)}function S(g,M,R,I,C,P,k){k===!0?n.vertexAttribIPointer(g,M,R,C,P):n.vertexAttribPointer(g,M,R,I,C,P)}function A(g,M,R,I){E();let C=I.attributes,P=R.getAttributes(),k=M.defaultAttributeValues;for(let V in P){let G=P[V];if(G.location>=0){let q=C[V];if(q===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(q=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(q=g.instanceColor)),q!==void 0){let $=q.normalized,O=q.itemSize,B=e.get(q);if(B===void 0)continue;let z=B.buffer,W=B.type,J=B.bytesPerElement,j=W===n.INT||W===n.UNSIGNED_INT||q.gpuType===Mo;if(q.isInterleavedBufferAttribute){let ee=q.data,U=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,ce=q.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)h(G.location+re,ee.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let re=0;re<G.locationSize;re++)_(G.location+re);n.bindBuffer(n.ARRAY_BUFFER,z);for(let re=0;re<G.locationSize;re++)S(G.location+re,O/G.locationSize,W,$,U*J,(ce+O/G.locationSize*re)*J,j)}else{if(q.isInstancedBufferAttribute){for(let ee=0;ee<G.locationSize;ee++)h(G.location+ee,q.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ee=0;ee<G.locationSize;ee++)_(G.location+ee);n.bindBuffer(n.ARRAY_BUFFER,z);for(let ee=0;ee<G.locationSize;ee++)S(G.location+ee,O/G.locationSize,W,$,O*J,O/G.locationSize*ee*J,j)}}else if(k!==void 0){let $=k[V];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(G.location,$);break;case 3:n.vertexAttrib3fv(G.location,$);break;case 4:n.vertexAttrib4fv(G.location,$);break;default:n.vertexAttrib1fv(G.location,$)}}}}y()}function T(){D();for(let g in i){let M=i[g];for(let R in M){let I=M[R];for(let C in I){let P=I[C];for(let k in P)d(P[k].object),delete P[k];delete I[C]}}delete i[g]}}function w(g){if(i[g.id]===void 0)return;let M=i[g.id];for(let R in M){let I=M[R];for(let C in I){let P=I[C];for(let k in P)d(P[k].object),delete P[k];delete I[C]}}delete i[g.id]}function p(g){for(let M in i){let R=i[M];for(let I in R){let C=R[I];if(C[g.id]===void 0)continue;let P=C[g.id];for(let k in P)d(P[k].object),delete P[k];delete C[g.id]}}}function b(g){for(let M in i){let R=i[M],I=g.isInstancedMesh===!0?g.id:0,C=R[I];if(C!==void 0){for(let P in C){let k=C[P];for(let V in k)d(k[V].object),delete k[V];delete C[P]}delete R[I],Object.keys(R).length===0&&delete i[M]}}}function D(){u(),a=!0,r!==s&&(r=s,l(r.object))}function u(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:u,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:E,enableAttribute:_,disableUnusedAttributes:y}}function g1(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let f=0;for(let v=0;v<d;v++)f+=l[v];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function v1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==xn&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==vn&&p!==an&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(nt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:v,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:A,maxSamples:T,samples:w}}function x1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Un,o=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let v=m.length!==0||f||i!==0||s;return s=f,i=m.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=d(m,f,0)},this.setState=function(m,f,v){let x=m.clippingPlanes,E=m.clipIntersection,_=m.clipShadows,h=n.get(m);if(!s||x===null||x.length===0||r&&!_)r?d(null):l();else{let y=r?0:i,S=y*4,A=h.clippingState||null;c.value=A,A=d(x,f,S,v);for(let T=0;T!==S;++T)A[T]=t[T];h.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(m,f,v,x){let E=m!==null?m.length:0,_=null;if(E!==0){if(_=c.value,x!==!0||_===null){let h=v+E*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<h)&&(_=new Float32Array(h));for(let S=0,A=v;S!==E;++S,A+=4)a.copy(m[S]).applyMatrix4(y,o),a.normal.toArray(_,A),_[A+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,_}}var A0=256,y1=3,_1=20,X0=256,Y0=16,M1=3,b1=new ne,w1=new ot,ll=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=b1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,f=c.autoClearColor,v=c.autoClearDepth,x=c.autoClearStencil,E=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(e.background=c.getClearColor(w1));let _=new Ys(i,s,d);return _.position.copy(o),_.update(c,e),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=v,c.autoClearStencil=x,e.background=E,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(A0,il(e))}_fromTexture(e,t){e.mapping===vi||e.mapping===Ui?this._setSize(e.image.length===0?A0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ol(e,!1,!1),i=Math.log2(e)-y1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ol(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=S1(),this._integrationMaterial=A1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Y0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-M1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(X0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=T1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function S1(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${X0}u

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
	`)}function A1(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Y0}},`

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
	`)}function T1(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_1}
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
	`)}function E1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,v=!1){return f==null?null:v?a(f):r(f)}function r(f){if(f&&f.isTexture){let v=f.mapping;if(v===Fr||v===Br)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let E=new Xr(x.height);return E.fromEquirectangularTexture(n,f),e.set(f,E),f.addEventListener("dispose",l),o(E.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let v=f.mapping,x=v===Fr||v===Br,E=v===vi||v===Ui;if(x||E){let _=t.get(f),h=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new ll(n)),_=x?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{let y=f.image;return x&&y&&y.height>0||E&&y&&c(y)?(i===null&&(i=new ll(n)),_=x?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",d),_.texture):null}}}return f}function o(f,v){return v===Fr?f.mapping=vi:v===Br&&(f.mapping=Ui),f}function c(f){let v=0,x=6;for(let E=0;E<x;E++)f[E]!==void 0&&v++;return v===x}function l(f){let v=f.target;v.removeEventListener("dispose",l);let x=e.get(v);x!==void 0&&(e.delete(v),x.dispose())}function d(f){let v=f.target;v.removeEventListener("dispose",d);let x=t.get(v);x!==void 0&&(t.delete(v),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function R1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Jn("WebGLRenderer: "+i+" extension not supported."),s}}}function C1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let E=r.get(x);E&&(e.remove(E),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,E){return s[E.id]!==void 0||(E.addEventListener("dispose",o),s[E.id]=new WeakRef(E),a.register(E,E.id,E),t.memory.geometries++),E}function d(x){let E=x.attributes;for(let _ in E)e.update(E[_],n.ARRAY_BUFFER)}function m(x){let E=x.index,_=x.attributes.position,h=0;if(_===void 0)return;let y=E!==null?E.count:_.count-1,S=_.count>=65535?Sr:wr,A=new S(Math.ceil(y/3)*6,1),T=A.array;if(E!==null){let p=E.array;h=E.version;for(let b=0,D=0;b<y;b+=3){let u=p[b+0],g=p[b+1],M=p[b+2];T[D++]=u,T[D++]=g,T[D++]=g,T[D++]=M,T[D++]=M,T[D++]=u}}else{h=_.version;for(let p=0,b=0;p<y;p+=3){let D=p+0,u=p+1,g=p+2;T[b++]=D,T[b++]=u,T[b++]=u,T[b++]=g,T[b++]=g,T[b++]=D}}A.version=h;let w=r.get(x);w&&e.remove(w),r.set(x,A)}function f(x){let E=r.get(x);if(E){let _=x.index;_!==null&&E.version<_.version&&m(x)}else m(x);return r.get(x)}function v(){for(let x in s){let E=s[x].deref();E!==void 0&&c(E)}}return{get:l,update:d,getWireframeAttribute:f,dispose:v}}function L1(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,f){n.drawElements(i,f,r,m*a),t.update(f,i,1)}function l(m,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,m*a,v),t.update(f,i,v))}function d(m,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,m,0,v);let E=0;for(let _=0;_<v;_++)E+=f[_];t.update(E,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function I1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function P1(n,e,t){let i=new WeakMap,s=new Ye;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==m){let D=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;v===!0&&(S=1),x===!0&&(S=2),E===!0&&(S=3);let A=o.attributes.position.count*S,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let w=new Float32Array(A*T*4*m),p=new yr(w,A,T,m);p.type=an,p.needsUpdate=!0;let b=S*4;for(let u=0;u<m;u++){let g=_[u],M=h[u],R=y[u],I=A*T*4*u;for(let C=0;C<g.count;C++){let P=C*b;v===!0&&(s.fromBufferAttribute(g,C),w[I+P+0]=s.x,w[I+P+1]=s.y,w[I+P+2]=s.z,w[I+P+3]=0),x===!0&&(s.fromBufferAttribute(M,C),w[I+P+4]=s.x,w[I+P+5]=s.y,w[I+P+6]=s.z,w[I+P+7]=0),E===!0&&(s.fromBufferAttribute(R,C),w[I+P+8]=s.x,w[I+P+9]=s.y,w[I+P+10]=s.z,w[I+P+11]=R.itemSize===4?s.w:1)}}f={count:m,texture:p,size:new it(A,T)},i.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let v=0;for(let E=0;E<l.length;E++)v+=l[E];let x=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function D1(n,e,t,i,s){let r=new WeakMap;function a(l){let d=s.render.frame,m=l.geometry,f=e.get(l,m);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let v=l.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return f}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var F1={[Pc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Fc]:"CINEON_TONE_MAPPING",[Bc]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function B1(n,e,t,i,s,r){let a=new pn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Xt;d.setAttribute("position",new rn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new rn([0,2,0,0,2,0],2));let m=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tt(d,m),v=new uo(-1,1,1,-1,0,1),x=null,E=null,_=!1,h,y=null,S=[],A=!1,T=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),c!==null&&c.setSize(w,p);for(let b=0;b<S.length;b++){let D=S[b];D.setSize&&D.setSize(w,p)}},this.setEffects=function(w){S=w,A=S.length>0&&S[0].isRenderPass===!0;let p=a.width,b=a.height;S.length>0&&o===null&&(o=new pn(p,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(p,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(u=>u.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new gi(p,b),r===!0&&(l.format=ei,l.type=os)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let u=0;u<S.length;u++){let g=S[u];g.setSize&&g.setSize(p,b),D&&g.needsDepthTexture===!0&&g.setDepthTexture&&g.setDepthTexture(l)}},this.begin=function(w,p){if(_||w.toneMapping===$n&&S.length===0)return!1;if(y=p,p!==null){let b=p.width,D=p.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return A===!1&&w.setRenderTarget(a),h=w.toneMapping,w.toneMapping=$n,!0},this.hasRenderPass=function(){return A},this.end=function(w){w.toneMapping=h,_=!0;let p=performance.now(),b=(p-T)/1e3;T=p;let D=a,u=o;for(let g=0;g<S.length;g++){let M=S[g];M.enabled!==!1&&(M.render(w,u,D,b),M.needsSwap!==!1&&(D=u,u=u===o?c:o))}if(x!==w.outputColorSpace||E!==w.toneMapping){x=w.outputColorSpace,E=w.toneMapping,m.defines={},pt.getTransfer(x)===yt&&(m.defines.SRGB_TRANSFER="");let g=F1[E];g&&(m.defines[g]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(y),w.render(f,v),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),m.dispose()}}var q0=new Wt,Q0=new gi(1,1),j0=new Rr(1),J0=new yr,K0=new Qa,Z0=new Tr,T0=[],E0=[],R0=new Float32Array(16),C0=new Float32Array(9),L0=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=T0[s];if(r===void 0&&(r=new Float32Array(s),T0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hl(n,e){let t=E0[e];t===void 0&&(t=new Int32Array(e),E0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function N1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function U1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;L0.set(i),n.uniformMatrix2fv(this.addr,!1,L0),zt(t,i)}}function H1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;C0.set(i),n.uniformMatrix3fv(this.addr,!1,C0),zt(t,i)}}function G1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;R0.set(i),n.uniformMatrix4fv(this.addr,!1,R0),zt(t,i)}}function V1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function q1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function ul(n){return n.version===0&&(n.compareFunction=Kc,n.needsUpdate=!0),n}function K1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ul(Q0):r=q0,t.setTexture2D(e||r,s)}function Z1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||K0,s)}function $1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ul(j0):r=Z0,t.setTextureCube(e||r,s)}function ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||J0,s)}function tv(n){switch(n){case 5126:return N1;case 35664:return k1;case 35665:return U1;case 35666:return O1;case 35674:return z1;case 35675:return H1;case 35676:return G1;case 5124:case 35670:return V1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return Y1;case 5125:return q1;case 36294:return Q1;case 36295:return j1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(n,e){n.uniform1fv(this.addr,e)}function iv(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function sv(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function rv(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function av(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ov(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lv(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cv(n,e){n.uniform1iv(this.addr,e)}function hv(n,e){n.uniform2iv(this.addr,e)}function uv(n,e){n.uniform3iv(this.addr,e)}function fv(n,e){n.uniform4iv(this.addr,e)}function dv(n,e){n.uniform1uiv(this.addr,e)}function pv(n,e){n.uniform2uiv(this.addr,e)}function mv(n,e){n.uniform3uiv(this.addr,e)}function gv(n,e){n.uniform4uiv(this.addr,e)}function vv(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ul(Q0):a=q0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function xv(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||K0,r[a])}function yv(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ul(j0):a=Z0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function _v(n,e,t){let i=this.cache,s=e.length,r=hl(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||J0,r[a])}function Mv(n){switch(n){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return _v}}var ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mv(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function I0(n,e){n.seq.push(e),n.map[e.id]=e}function bv(n,e,t){let i=n.name,s=i.length;for(uh.lastIndex=0;;){let r=uh.exec(i),a=uh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){I0(t,l===void 0?new ph(o,n,e):new mh(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new gh(o),I0(t,m)),t=m}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);bv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function P0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var wv=37297,Sv=0;function Av(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var D0=new at;function Tv(n){pt._getMatrix(D0,pt.workingColorSpace,n);let e=`mat3( ${D0.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case gr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function F0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Av(n.getShaderSource(e),o)}else return r}function Ev(n,e){let t=Tv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[Pc]:"Linear",[Dc]:"Reinhard",[Fc]:"Cineon",[Bc]:"ACESFilmic",[kc]:"AgX",[Uc]:"Neutral",[Nc]:"Custom"};function Cv(n,e){let t=Rv[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new ne;function Lv(){pt.getLuminanceCoefficients(rl);let n=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Pv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Dv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wr(n){return n!==""}function B0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function N0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(Fv,Bv)}function Bv(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(t)}var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(n){return n.replace(Nv,kv)}function kv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Uv={[Dr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Ov(n){return Uv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zv={[Ui]:"ENVMAP_MODE_REFRACTION"};function Hv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[n0]:"ENVMAP_BLENDING_MIX",[i0]:"ENVMAP_BLENDING_ADD"};function Vv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[n.combine]||"ENVMAP_BLENDING_NONE"}function Wv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ov(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Hv(t),m=Vv(t),f=Iv(t),v=Pv(r),x=s.createProgram(),E,_,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Wr).join(`
`),E.length>0&&(E+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Wr).join(`
`),_.length>0&&(_+=`
`)):(E=[U0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),_=[U0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ut.tonemapping_pars_fragment:"",t.toneMapping!==$n?Cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Ev("linearToOutputTexel",t.outputColorSpace),Lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=vh(a),a=B0(a,t),a=N0(a,t),o=vh(o),o=B0(o,t),o=N0(o,t),a=k0(a),o=k0(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,E=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,_=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=h+E+a,S=h+_+o,A=P0(s,s.VERTEX_SHADER,y),T=P0(s,s.FRAGMENT_SHADER,S);s.attachShader(x,A),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(u){if(n.debug.checkShaderErrors){let g=s.getProgramInfoLog(x)||"",M=s.getShaderInfoLog(A)||"",R=s.getShaderInfoLog(T)||"",I=g.trim(),C=M.trim(),P=R.trim(),k=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,T);else{let G=F0(s,A,"vertex"),q=F0(s,T,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+u.name+`
Material Type: `+u.type+`

Program Info Log: `+I+`
`+G+`
`+q)}else I!==""?nt("WebGLProgram: Program Info Log:",I):(C===""||P==="")&&(V=!1);V&&(u.diagnostics={runnable:k,programLog:I,vertexShader:{log:C,prefix:E},fragmentShader:{log:P,prefix:_}})}s.deleteShader(A),s.deleteShader(T),p=new Js(s,x),b=Dv(s,x)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,wv)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var Xv=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yh(e),t.set(e,i)),i}},yh=class{constructor(e){this.id=Xv++,this.code=e,this.usedTimes=0}};function Yv(n){return n===Oi||n===zr||n===Hr}function qv(n,e,t,i,s,r){let a=new _r,o=new xh,c=new Set,l=[],d=new Map,m=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,b,D,u,g,M){let R=u.fog,I=g.geometry,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?u.environment:null,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=e.get(p.envMap||C,P),V=f[p.type],G=i.precision;p.precision!==null&&(G=i.getMaxPrecision(p.precision),G!==p.precision&&nt("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=q!==void 0?q.length:0,O=0;I.morphAttributes.position!==void 0&&(O=1),I.morphAttributes.normal!==void 0&&(O=2),I.morphAttributes.color!==void 0&&(O=3);let B,z,W,J;if(V){let Be=ni[V];B=Be.vertexShader,z=Be.fragmentShader}else{B=p.vertexShader,z=p.fragmentShader;let Be=o.getVertexShaderStage(p),Ge=o.getFragmentShaderStage(p);o.update(p,Be,Ge),W=Be.id,J=Ge.id}let j=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),U=g.isInstancedMesh===!0,ce=g.isBatchedMesh===!0,re=!!p.map,Y=!!p.matcap,le=!!k,Z=le&&k.isPMREMTexture===!0,ae=!!p.aoMap,me=!!p.lightMap,Me=!!p.bumpMap&&p.wireframe===!1,ve=!!p.normalMap,Pe=!!p.displacementMap,Ce=!!p.emissiveMap,Te=!!p.metalnessMap,ie=!!p.roughnessMap,Le=p.anisotropy>0,N=p.clearcoat>0,he=p.diffuseRoughness>0,De=p.dispersion>0,Ne=p.retroreflectivity>0,xe=p.iridescence>0,st=p.sheen>0,Xe=p.transmission>0,He=Le&&!!p.anisotropyMap,H=N&&!!p.clearcoatMap,L=N&&!!p.clearcoatNormalMap,se=N&&!!p.clearcoatRoughnessMap,Ee=he&&!!p.diffuseRoughnessMap,ye=xe&&!!p.iridescenceMap,Fe=xe&&!!p.iridescenceThicknessMap,K=st&&!!p.sheenColorMap,Q=st&&!!p.sheenRoughnessMap,oe=!!p.specularMap,_e=!!p.specularColorMap,Re=!!p.specularIntensityMap,X=Xe&&!!p.transmissionMap,de=Xe&&!!p.thicknessMap,Se=!!p.gradientMap,be=!!p.alphaMap,we=p.alphaTest>0,Ae=!!p.alphaHash,Ie=!!p.extensions,ue=$n;p.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ue=n.toneMapping);let ke=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ze={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:B,fragmentShader:z,defines:p.defines,customVertexShaderID:W,customFragmentShaderID:J,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:ce,batchingColor:ce&&g._colorsTexture!==null,instancing:U,instancingColor:U&&g.instanceColor!==null,instancingMorph:U&&g.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:re,matcap:Y,envMap:le,envMapMode:le&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?ke.length-1:null,envMapSize:Z?ke[0].width:null,aoMap:ae,lightMap:me,bumpMap:Me,normalMap:ve,displacementMap:Pe,emissiveMap:Ce,normalMapObjectSpace:ve&&p.normalMapType===a0,normalMapTangentSpace:ve&&p.normalMapType===Qc,packedNormalMap:ve&&p.normalMapType===Qc&&Yv(p.normalMap.format),metalnessMap:Te,roughnessMap:ie,anisotropy:Le,anisotropyMap:He,clearcoat:N,clearcoatMap:H,clearcoatNormalMap:L,clearcoatRoughnessMap:se,diffuseRoughness:he,diffuseRoughnessMap:Ee,dispersion:De,retroreflection:Ne,iridescence:xe,iridescenceMap:ye,iridescenceThicknessMap:Fe,sheen:st,sheenColorMap:K,sheenRoughnessMap:Q,specularMap:oe,specularColorMap:_e,specularIntensityMap:Re,transmission:Xe,transmissionMap:X,thicknessMap:de,gradientMap:Se,opaque:p.transparent===!1&&p.blending===Qs&&p.alphaToCoverage===!1,alphaMap:be,alphaTest:we,alphaHash:Ae,combine:p.combine,mapUv:re&&v(p.map.channel),aoMapUv:ae&&v(p.aoMap.channel),lightMapUv:me&&v(p.lightMap.channel),bumpMapUv:Me&&v(p.bumpMap.channel),normalMapUv:ve&&v(p.normalMap.channel),displacementMapUv:Pe&&v(p.displacementMap.channel),emissiveMapUv:Ce&&v(p.emissiveMap.channel),metalnessMapUv:Te&&v(p.metalnessMap.channel),roughnessMapUv:ie&&v(p.roughnessMap.channel),anisotropyMapUv:He&&v(p.anisotropyMap.channel),clearcoatMapUv:H&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:L&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&v(p.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:K&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:Q&&v(p.sheenRoughnessMap.channel),specularMapUv:oe&&v(p.specularMap.channel),specularColorMapUv:_e&&v(p.specularColorMap.channel),specularIntensityMapUv:Re&&v(p.specularIntensityMap.channel),transmissionMapUv:X&&v(p.transmissionMap.channel),thicknessMapUv:de&&v(p.thicknessMap.channel),alphaMapUv:be&&v(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ve||Le),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!I.attributes.uv&&(re||be),fog:!!R,useFog:p.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&ve===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ee,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:O,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:M.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:re&&p.map.isVideoTexture===!0&&pt.getTransfer(p.map.colorSpace)===yt,decodeVideoTextureEmissive:Ce&&p.emissiveMap.isVideoTexture===!0&&pt.getTransfer(p.emissiveMap.colorSpace)===yt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Pt,flipSided:p.side===It,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ie&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&p.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function E(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)b.push(D),b.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(_(b,p),h(b,p)),b.push(p.customProgramCacheKey),b.join()}function _(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function h(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let b=f[p.type],D;if(b){let u=ni[b];D=y0.clone(u.uniforms)}else D=p.uniforms;return D}function S(p,b){let D=d.get(b);return D!==void 0?++D.usedTimes:(D=new Wv(n,b,p,s),l.push(D),d.set(b,D)),D}function A(p){if(--p.usedTimes===0){let b=l.indexOf(p);l[b]=l[l.length-1],l.pop(),d.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:E,getUniforms:y,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:l,dispose:w}}function Qv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function jv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function O0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function z0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let v=0;return f.isInstancedMesh&&(v+=2),f.isSkinnedMesh&&(v+=1),v}function o(f,v,x,E,_,h){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:v,material:x,materialVariant:a(f),groupOrder:E,renderOrder:f.renderOrder,z:_,group:h},n[e]=y):(y.id=f.id,y.object=f,y.geometry=v,y.material=x,y.materialVariant=a(f),y.groupOrder=E,y.renderOrder=f.renderOrder,y.z=_,y.group=h),e++,y}function c(f,v,x,E,_,h,y){y.reversedDepth===!0&&(_=-_);let S=o(f,v,x,E,_,h);x.transmission>0?i.push(S):x.transparent===!0?s.push(S):t.push(S)}function l(f,v,x,E,_,h){let y=o(f,v,x,E,_,h);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function d(f,v){t.length>1&&t.sort(f||jv),i.length>1&&i.sort(v||O0),s.length>1&&s.sort(v||O0)}function m(){for(let f=e,v=n.length;f<v;f++){let x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:m,sort:d}}function Jv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new z0,n.set(i,[a])):s>=r.length?(a=new z0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new ot};break;case"SpotLight":t={position:new ne,direction:new ne,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return n[e.id]=t,t}}}function Zv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $v=0;function ex(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tx(n){let e=new Kv,t=Zv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ne,r=new _t,a=new _t;function o(l){let d=0,m=0,f=0,v=0,x=0,E=0,_=0,h=0,y=0,S=0,A=0,T=0,w=0,p=0,b=0,D=0;l.sort(ex);for(let g=0,M=l.length;g<M;g++){let R=l[g],I=R.color,C=R.intensity,P=R.distance,k=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Oi?k=R.shadow.map.texture:k=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)d+=I.r*C,m+=I.g*C,f+=I.b*C;else if(R.isSunLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,q=t.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[x]=q,i.sunShadowMap[x]=k;let $=G.getViewportCount();for(let O=0;O<$;O++)i.sunShadowMatrix[E+O]=G.getMatrix(O),i.sunShadowCascade[E+O]=G._cascadeData[O];E+=$,x++}i.sun[v]=V,v++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,q=t.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[_]=q,i.directionalShadowMap[_]=k,i.directionalShadowMatrix[_]=R.shadow.matrix,T++}i.directional[_]=V,_++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(I).multiplyScalar(C),V.distance=P,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[y]=V;let G=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,G.updateMatrices(R),R.castShadow&&D++),i.spotLightMatrix[y]=G.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=k,p++}y++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(I).multiplyScalar(C),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[S]=V,S++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let G=R.shadow,q=t.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[h]=q,i.pointShadowMap[h]=k,i.pointShadowMatrix[h]=R.shadow.matrix,w++}i.point[h]=V,h++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(C),V.groundColor.copy(R.groundColor).multiplyScalar(C),i.hemi[A]=V,A++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=m,i.ambient[2]=f;let u=i.hash;(u.sunLength!==v||u.directionalLength!==_||u.pointLength!==h||u.spotLength!==y||u.rectAreaLength!==S||u.hemiLength!==A||u.numSunShadows!==x||u.numDirectionalShadows!==T||u.numPointShadows!==w||u.numSpotShadows!==p||u.numSpotMaps!==b)&&(i.sun.length=v,i.directional.length=_,i.spot.length=y,i.rectArea.length=S,i.point.length=h,i.hemi.length=A,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,u.sunLength=v,u.directionalLength=_,u.pointLength=h,u.spotLength=y,u.rectAreaLength=S,u.hemiLength=A,u.numSunShadows=x,u.numDirectionalShadows=T,u.numPointShadows=w,u.numSpotShadows=p,u.numSpotMaps=b,i.version=$v++)}function c(l,d){let m=0,f=0,v=0,x=0,E=0,_=0,h=d.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let A=l[y];if(A.isSunLight){let T=i.sun[m];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(h),m++}else if(A.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),f++}else if(A.isSpotLight){let T=i.spot[x];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),x++}else if(A.isRectAreaLight){let T=i.rectArea[E];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),a.identity(),r.copy(A.matrixWorld),r.premultiply(h),a.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),E++}else if(A.isPointLight){let T=i.point[v];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),v++}else if(A.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(h),_++}}}return{setup:o,setupView:c,state:i}}function H0(n){let e=new tx(n),t=[],i=[],s=[];function r(m){d.camera=m,t.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){i.push(m)}function c(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function l(m){e.setupView(t,m)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function nx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new H0(n),e.set(s,[o])):r>=a.length?(o=new H0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`,rx=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],ax=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],G0=new _t,Vr=new ne,fh=new ne;function ox(n,e,t){let i=new is,s=new it,r=new it,a=new Ye,o=new $a,c=new eo,l={},d=t.maxTextureSize,m={[ki]:It,[It]:ki,[Pt]:Pt},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:ix,fragmentShader:sx}),v=f.clone();v.defines.HORIZONTAL_PASS=1;let x=new Xt;x.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Tt(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let h=this.type;this.render=function(w,p,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===Gu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let D=n.getRenderTarget(),u=n.getActiveCubeFace(),g=n.getActiveMipmapLevel(),M=n.state;M.setBlending(rs),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let R=h!==this.type;R&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(C=>C.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,C=w.length;I<C;I++){let P=w[I],k=P.shadow;if(k===void 0){nt("WebGLShadowMap:",P,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let V=k.getFrameExtents();s.multiply(V),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/V.y),s.y=r.y*V.y,k.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qs){if(P.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new pn(s.x,s.y,{format:Oi,type:zn,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=P.name+".shadowMap",k.map.depthTexture=new gi(s.x,s.y,an),k.map.depthTexture.name=P.name+".shadowMapDepth",k.map.depthTexture.format=Kn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At}else P.isPointLight?(k.map=new Xr(s.x),k.map.depthTexture=new Rr(s.x,On)):(k.map=new pn(s.x,s.y),k.map.depthTexture=new gi(s.x,s.y,On)),k.map.depthTexture.name=P.name+".shadowMap",k.map.depthTexture.format=Kn,this.type===Dr?(k.map.depthTexture.compareFunction=G?Jc:jc,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();P.isPointLight!==!0&&k.updateMatrices(P,b);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let O=0;O<q;O++){let B=k.getCamera(O);if(P.isPointLight){let z=k.camera,W=k.matrix,J=P.distance||z.far;J!==z.far&&(z.far=J,z.updateProjectionMatrix()),Vr.setFromMatrixPosition(P.matrixWorld),z.position.copy(Vr),fh.copy(z.position),fh.add(rx[O]),z.up.copy(ax[O]),z.lookAt(fh),z.updateMatrixWorld(),W.makeTranslation(-Vr.x,-Vr.y,-Vr.z),G0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(G0,z.coordinateSystem,z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,O),n.clear();else{O===0&&(n.setRenderTarget(k.map),n.clear());let z=k.getViewport(O);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),M.viewport(a)}i=k.getFrustum(O),A(p,b,B,P,$,this.type)}k.isPointLightShadow!==!0&&this.type===qs&&y(k,b),k.needsUpdate=!1}h=this.type,_.needsUpdate=!1,n.setRenderTarget(D,u,g)};function y(w,p){let b=e.update(E);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,v.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,v.needsUpdate=!0),w.mapPass===null?w.mapPass=new pn(s.x,s.y,{format:Oi,type:zn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(p,null,b,f,E,null),v.uniforms.shadow_pass.value=w.mapPass.texture,v.uniforms.resolution.value.set(w.map.width,w.map.height),v.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(p,null,b,v,E,null)}function S(w,p,b,D){let u=null,g=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(g!==void 0)u=g;else if(u=b.isPointLight===!0?c:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let M=u.uuid,R=p.uuid,I=l[M];I===void 0&&(I={},l[M]=I);let C=I[R];C===void 0&&(C=u.clone(),I[R]=C,p.addEventListener("dispose",T)),u=C}if(u.visible=p.visible,u.wireframe=p.wireframe,D===qs?u.side=p.shadowSide!==null?p.shadowSide:p.side:u.side=p.shadowSide!==null?p.shadowSide:m[p.side],u.alphaMap=p.alphaMap,u.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,u.map=p.map,u.clipShadows=p.clipShadows,u.clippingPlanes=p.clippingPlanes,u.clipIntersection=p.clipIntersection,u.displacementMap=p.displacementMap,u.displacementScale=p.displacementScale,u.displacementBias=p.displacementBias,u.wireframeLinewidth=p.wireframeLinewidth,u.linewidth=p.linewidth,b.isPointLight===!0&&u.isMeshDistanceMaterial===!0){let M=n.properties.get(u);M.light=b}return u}function A(w,p,b,D,u,g){if(w.visible===!1)return;if(w.layers.test(u)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&g===qs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=e.update(w),C=w.material;if(Array.isArray(C)){let P=I.groups;for(let k=0,V=P.length;k<V;k++){let G=P[k],q=C[G.materialIndex];if(q&&q.visible){let $=S(w,q,D,g);w.onBeforeShadow(n,w,p,b,I,$,G),n.renderBufferDirect(b,null,I,$,w,G),w.onAfterShadow(n,w,p,b,I,$,G)}}}else if(C.visible){let P=S(w,C,D,g);w.onBeforeShadow(n,w,p,b,I,P,null),n.renderBufferDirect(b,null,I,P,w,null),w.onAfterShadow(n,w,p,b,I,P,null)}}let R=w.children;for(let I=0,C=R.length;I<C;I++)A(R[I],p,b,D,u,g)}function T(w){w.target.removeEventListener("dispose",T);for(let b in l){let D=l[b],u=w.target.uuid;u in D&&(D[u].dispose(),delete D[u])}}}function lx(n,e){function t(){let X=!1,de=new Ye,Se=null,be=new Ye(0,0,0,0);return{setMask:function(we){Se!==we&&!X&&(n.colorMask(we,we,we,we),Se=we)},setLocked:function(we){X=we},setClear:function(we,Ae,Ie,ue,ke){ke===!0&&(we*=ue,Ae*=ue,Ie*=ue),de.set(we,Ae,Ie,ue),be.equals(de)===!1&&(n.clearColor(we,Ae,Ie,ue),be.copy(de))},reset:function(){X=!1,Se=null,be.set(-1,0,0,0)}}}function i(){let X=!1,de=!1,Se=null,be=null,we=null;return{setReversed:function(Ae){if(de!==Ae){let Ie=e.get("EXT_clip_control");Ae?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),de=Ae;let ue=we;we=null,this.setClear(ue)}},getReversed:function(){return de},setTest:function(Ae){Ae?ee(n.DEPTH_TEST):U(n.DEPTH_TEST)},setMask:function(Ae){Se!==Ae&&!X&&(n.depthMask(Ae),Se=Ae)},setFunc:function(Ae){if(de&&(Ae=v0[Ae]),be!==Ae){switch(Ae){case ka:n.depthFunc(n.NEVER);break;case Ua:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case Os:n.depthFunc(n.EQUAL);break;case za:n.depthFunc(n.GEQUAL);break;case zs:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Ae}},setLocked:function(Ae){X=Ae},setClear:function(Ae){we!==Ae&&(we=Ae,de&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){X=!1,Se=null,be=null,we=null,de=!1}}}function s(){let X=!1,de=null,Se=null,be=null,we=null,Ae=null,Ie=null,ue=null,ke=null;return{setTest:function(ze){X||(ze?ee(n.STENCIL_TEST):U(n.STENCIL_TEST))},setMask:function(ze){de!==ze&&!X&&(n.stencilMask(ze),de=ze)},setFunc:function(ze,Be,Ge){(Se!==ze||be!==Be||we!==Ge)&&(n.stencilFunc(ze,Be,Ge),Se=ze,be=Be,we=Ge)},setOp:function(ze,Be,Ge){(Ae!==ze||Ie!==Be||ue!==Ge)&&(n.stencilOp(ze,Be,Ge),Ae=ze,Ie=Be,ue=Ge)},setLocked:function(ze){X=ze},setClear:function(ze){ke!==ze&&(n.clearStencil(ze),ke=ze)},reset:function(){X=!1,de=null,Se=null,be=null,we=null,Ae=null,Ie=null,ue=null,ke=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,d={},m={},f={},v=new WeakMap,x=[],E=null,_=!1,h=null,y=null,S=null,A=null,T=null,w=null,p=null,b=new ot(0,0,0),D=0,u=!1,g=null,M=null,R=null,I=null,C=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=V>=2);let q=null,$={},O=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),z=new Ye().fromArray(O),W=new Ye().fromArray(B);function J(X,de,Se,be){let we=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(X,Ae),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Se;Ie++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(de+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Ae}let j={};j[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(n.DEPTH_TEST),a.setFunc(Us),ve(!1),Pe(Ac),ee(n.CULL_FACE),me(rs);function ee(X){d[X]!==!0&&(n.enable(X),d[X]=!0)}function U(X){d[X]!==!1&&(n.disable(X),d[X]=!1)}function ce(X,de){return X===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===de&&f[n.READ_FRAMEBUFFER]===de?!1:(n.bindFramebuffer(n.FRAMEBUFFER,de),f[n.DRAW_FRAMEBUFFER]=de,f[n.READ_FRAMEBUFFER]=de,!0):f[X]===de?!1:(n.bindFramebuffer(X,de),f[X]=de,!0)}function re(X){return X===n.FRAMEBUFFER&&(X=n.DRAW_FRAMEBUFFER),f[X]||null}function Y(X,de){let Se=x,be=!1;if(X){Se=v.get(de),Se===void 0&&(Se=[],v.set(de,Se));let we=X.textures;if(Se.length!==we.length||Se[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,Ie=we.length;Ae<Ie;Ae++)Se[Ae]=n.COLOR_ATTACHMENT0+Ae;Se.length=we.length,be=!0}}else Se[0]!==n.BACK&&(Se[0]=n.BACK,be=!0);be&&n.drawBuffers(Se)}function le(X){return E!==X?(n.useProgram(X),E=X,!0):!1}let Z={[as]:n.FUNC_ADD,[Vu]:n.FUNC_SUBTRACT,[Wu]:n.FUNC_REVERSE_SUBTRACT};Z[Xu]=n.MIN,Z[Yu]=n.MAX;let ae={[go]:n.ZERO,[vo]:n.ONE,[qu]:n.SRC_COLOR,[Cc]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[ju]:n.DST_COLOR,[xo]:n.DST_ALPHA,[Qu]:n.ONE_MINUS_SRC_COLOR,[Lc]:n.ONE_MINUS_SRC_ALPHA,[Ju]:n.ONE_MINUS_DST_COLOR,[yo]:n.ONE_MINUS_DST_ALPHA,[Zu]:n.CONSTANT_COLOR,[$u]:n.ONE_MINUS_CONSTANT_COLOR,[e0]:n.CONSTANT_ALPHA,[t0]:n.ONE_MINUS_CONSTANT_ALPHA};function me(X,de,Se,be,we,Ae,Ie,ue,ke,ze){if(X===rs){_===!0&&(U(n.BLEND),_=!1);return}if(_===!1&&(ee(n.BLEND),_=!0),X!==mo){if(X!==h||ze!==u){if((y!==as||T!==as)&&(n.blendEquation(n.FUNC_ADD),y=as,T=as),ze)switch(X){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFunc(n.ONE,n.ONE);break;case Ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",X);break}else switch(X){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ec:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",X);break}S=null,A=null,w=null,p=null,b.set(0,0,0),D=0,h=X,u=ze}return}we=we||de,Ae=Ae||Se,Ie=Ie||be,(de!==y||we!==T)&&(n.blendEquationSeparate(Z[de],Z[we]),y=de,T=we),(Se!==S||be!==A||Ae!==w||Ie!==p)&&(n.blendFuncSeparate(ae[Se],ae[be],ae[Ae],ae[Ie]),S=Se,A=be,w=Ae,p=Ie),(ue.equals(b)===!1||ke!==D)&&(n.blendColor(ue.r,ue.g,ue.b,ke),b.copy(ue),D=ke),h=X,u=!1}function Me(X,de){X.side===Pt?U(n.CULL_FACE):ee(n.CULL_FACE);let Se=X.side===It;de&&(Se=!Se),ve(Se),X.blending===Qs&&X.transparent===!1?me(rs):me(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let be=X.stencilWrite;o.setTest(be),be&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Te(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):U(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(X){g!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),g=X)}function Pe(X){X!==zu?(ee(n.CULL_FACE),X!==M&&(X===Ac?n.cullFace(n.BACK):X===Hu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):U(n.CULL_FACE),M=X}function Ce(X){X!==R&&(k&&n.lineWidth(X),R=X)}function Te(X,de,Se){X?(ee(n.POLYGON_OFFSET_FILL),(I!==de||C!==Se)&&(I=de,C=Se,a.getReversed()&&(de=-de,Se=-Se),n.polygonOffset(de,Se))):U(n.POLYGON_OFFSET_FILL)}function ie(X){X?ee(n.SCISSOR_TEST):U(n.SCISSOR_TEST)}function Le(X){X===void 0&&(X=n.TEXTURE0+P-1),q!==X&&(n.activeTexture(X),q=X)}function N(X,de,Se){Se===void 0&&(q===null?Se=n.TEXTURE0+P-1:Se=q);let be=$[Se];be===void 0&&(be={type:void 0,texture:void 0},$[Se]=be),(be.type!==X||be.texture!==de)&&(q!==Se&&(n.activeTexture(Se),q=Se),n.bindTexture(X,de||j[X]),be.type=X,be.texture=de)}function he(){let X=$[q];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function De(){try{n.compressedTexImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function Ne(){try{n.compressedTexImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function xe(){try{n.texSubImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function st(){try{n.texSubImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function H(){try{n.texStorage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function L(){try{n.texStorage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function se(){try{n.texImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function Ee(){try{n.texImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function ye(X){return m[X]!==void 0?m[X]:n.getParameter(X)}function Fe(X,de){m[X]!==de&&(n.pixelStorei(X,de),m[X]=de)}function K(X){z.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),z.copy(X))}function Q(X){W.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),W.copy(X))}function oe(X,de){let Se=l.get(de);Se===void 0&&(Se=new WeakMap,l.set(de,Se));let be=Se.get(X);be===void 0&&(be=n.getUniformBlockIndex(de,X.name),n.uniformBlockBinding(de,be,be),Se.set(X,be))}function _e(X,de,Se){let we=l.get(de).get(X);c[we]!==Se&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,Se),c[we]=Se)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},m={},q=null,$={},f={},c={},v=new WeakMap,x=[],E=null,_=!1,h=null,y=null,S=null,A=null,T=null,w=null,p=null,b=new ot(0,0,0),D=0,u=!1,g=null,M=null,R=null,I=null,C=null,z.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:U,bindFramebuffer:ce,getBoundFramebuffer:re,drawBuffers:Y,useProgram:le,setBlending:me,setMaterial:Me,setFlipSided:ve,setCullFace:Pe,setLineWidth:Ce,setPolygonOffset:Te,setScissorTest:ie,activeTexture:Le,bindTexture:N,unbindTexture:he,compressedTexImage2D:De,compressedTexImage3D:Ne,texImage2D:se,texImage3D:Ee,pixelStorei:Fe,getParameter:ye,updateUBOMapping:oe,uniformBlockBinding:_e,texStorage2D:H,texStorage3D:L,texSubImage2D:xe,texSubImage3D:st,compressedTexSubImage2D:Xe,compressedTexSubImage3D:He,scissor:K,viewport:Q,reset:Re}}function cx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,d=new WeakMap,m=new Set,f,v=new WeakMap,x=new Set,E=new FinalizationRegistry(H=>x.delete(H)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(H,L){return _?new OffscreenCanvas(H,L):xr("canvas")}function y(H,L,se){let Ee=1,ye=He(H);if((ye.width>se||ye.height>se)&&(Ee=se/Math.max(ye.width,ye.height)),Ee<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Fe=Math.floor(Ee*ye.width),K=Math.floor(Ee*ye.height);f===void 0&&(f=h(Fe,K));let Q=L?h(Fe,K):f;return Q.width=Fe,Q.height=K,Q.getContext("2d").drawImage(H,0,0,Fe,K),nt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Fe+"x"+K+")."),Q}else return"data"in H&&nt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),H;return H}function S(H){return H.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function A(H){n.generateMipmap(H)}function T(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(H,L,se,Ee,ye,Fe=!1){if(H!==null){if(n[H]!==void 0)return n[H];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let K;Ee&&(K=e.get("EXT_texture_norm16"),K||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=L;if(L===n.RED&&(se===n.FLOAT&&(Q=n.R32F),se===n.HALF_FLOAT&&(Q=n.R16F),se===n.UNSIGNED_BYTE&&(Q=n.R8),se===n.UNSIGNED_SHORT&&K&&(Q=K.R16_EXT),se===n.SHORT&&K&&(Q=K.R16_SNORM_EXT)),L===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(Q=n.R8UI),se===n.UNSIGNED_SHORT&&(Q=n.R16UI),se===n.UNSIGNED_INT&&(Q=n.R32UI),se===n.BYTE&&(Q=n.R8I),se===n.SHORT&&(Q=n.R16I),se===n.INT&&(Q=n.R32I)),L===n.RG&&(se===n.FLOAT&&(Q=n.RG32F),se===n.HALF_FLOAT&&(Q=n.RG16F),se===n.UNSIGNED_BYTE&&(Q=n.RG8),se===n.UNSIGNED_SHORT&&K&&(Q=K.RG16_EXT),se===n.SHORT&&K&&(Q=K.RG16_SNORM_EXT)),L===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(Q=n.RG8UI),se===n.UNSIGNED_SHORT&&(Q=n.RG16UI),se===n.UNSIGNED_INT&&(Q=n.RG32UI),se===n.BYTE&&(Q=n.RG8I),se===n.SHORT&&(Q=n.RG16I),se===n.INT&&(Q=n.RG32I)),L===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),se===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),se===n.UNSIGNED_INT&&(Q=n.RGB32UI),se===n.BYTE&&(Q=n.RGB8I),se===n.SHORT&&(Q=n.RGB16I),se===n.INT&&(Q=n.RGB32I)),L===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),se===n.UNSIGNED_INT&&(Q=n.RGBA32UI),se===n.BYTE&&(Q=n.RGBA8I),se===n.SHORT&&(Q=n.RGBA16I),se===n.INT&&(Q=n.RGBA32I)),L===n.RGB&&(se===n.UNSIGNED_SHORT&&K&&(Q=K.RGB16_EXT),se===n.SHORT&&K&&(Q=K.RGB16_SNORM_EXT),se===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),se===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),L===n.RGBA){let oe=Fe?gr:pt.getTransfer(ye);se===n.FLOAT&&(Q=n.RGBA32F),se===n.HALF_FLOAT&&(Q=n.RGBA16F),se===n.UNSIGNED_BYTE&&(Q=oe===yt?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT&&K&&(Q=K.RGBA16_EXT),se===n.SHORT&&K&&(Q=K.RGBA16_SNORM_EXT),se===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function p(H,L){let se;return H?L===null||L===On||L===os?se=n.DEPTH24_STENCIL8:L===an?se=n.DEPTH32F_STENCIL8:L===js&&(se=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===On||L===os?se=n.DEPTH_COMPONENT24:L===an?se=n.DEPTH_COMPONENT32F:L===js&&(se=n.DEPTH_COMPONENT16),se}function b(H,L){return S(H)===!0||H.isFramebufferTexture&&H.minFilter!==At&&H.minFilter!==en?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function D(H){let L=new WeakRef(H);i.get(H).__ref=L,x.add(L),E.register(H,L,L)}function u(H){let L=i.get(H).__ref;L!==void 0&&(x.delete(L),E.unregister(L))}function g(H){R(H.target)}function M(H){I(H.target)}function R(H){H.removeEventListener("dispose",g),u(H),P(H),H.isVideoTexture&&d.delete(H),H.isHTMLTexture&&m.delete(H)}function I(H){H.removeEventListener("dispose",M),u(H),V(H)}function C(){for(let H of x){let L=H.deref();L!==void 0&&(L.isRenderTarget===!0?I(L):R(L))}x.clear(),m.clear()}function P(H){let L=i.get(H);if(L.__webglInit===void 0)return;let se=H.source,Ee=v.get(se);if(Ee){let ye=Ee[L.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&k(H),Object.keys(Ee).length===0&&v.delete(se)}i.remove(H)}function k(H){let L=i.get(H);n.deleteTexture(L.__webglTexture);let se=H.source,Ee=v.get(se);delete Ee[L.__cacheKey],a.memory.textures--}function V(H){let L=i.get(H);L.__depthDisposeCallback&&L.__depthDisposeCallback();let se=H.depthTexture;if(se&&se.renderTarget===H&&R(se),H.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(L.__webglFramebuffer[ye]))for(let Fe=0;Fe<L.__webglFramebuffer[ye].length;Fe++)n.deleteFramebuffer(L.__webglFramebuffer[ye][Fe]);else n.deleteFramebuffer(L.__webglFramebuffer[ye]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[ye])}else{if(Array.isArray(L.__webglFramebuffer))for(let ye=0;ye<L.__webglFramebuffer.length;ye++)n.deleteFramebuffer(L.__webglFramebuffer[ye]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ye=0;ye<L.__webglColorRenderbuffer.length;ye++)L.__webglColorRenderbuffer[ye]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[ye]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Ee=H.textures;for(let ye=0,Fe=Ee.length;ye<Fe;ye++){let K=i.get(Ee[ye]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(Ee[ye])}i.remove(H)}let G=0;function q(){G=0}function $(){return G}function O(H){G=H}function B(){let H=G;return H>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,H}function z(H){let L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.mipmapsAutoUpdate),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function W(H,L){let se=i.get(H);if(H.isVideoTexture&&st(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&se.__version!==H.version){let Ee=H.image;if(Ee===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{me(se,H,L);return}}else H.isExternalTexture&&(se.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+L)}function J(H,L){let se=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&se.__version!==H.version){me(se,H,L);return}else H.isExternalTexture&&(se.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+L)}function j(H,L){let se=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&se.__version!==H.version){me(se,H,L);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+L)}function ee(H,L){let se=i.get(H);if(H.version>0&&se.__version!==H.version){Me(se,H,L);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+L)}let U={[Ga]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[Va]:n.MIRRORED_REPEAT},ce={[At]:n.NEAREST,[_o]:n.NEAREST_MIPMAP_NEAREST,[zc]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[s0]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},re={[l0]:n.NEVER,[Kc]:n.ALWAYS,[c0]:n.LESS,[jc]:n.LEQUAL,[h0]:n.EQUAL,[Jc]:n.GEQUAL,[u0]:n.GREATER,[f0]:n.NOTEQUAL};function Y(H,L){let se=L.magFilter,Ee=L.minFilter;if(L.type===an&&L.format!==Kn&&L.format!==ei&&e.has("OES_texture_float_linear")===!1&&((se!==At||Ee!==At&&Ee!==_o)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=At,Ee=Ee!==At&&Ee!==en&&L.mipmaps.length>0?_o:At),n.texParameteri(H,n.TEXTURE_WRAP_S,U[L.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,U[L.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,U[L.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,ce[se]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,ce[Ee]),L.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,re[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===At||L.minFilter!==zc&&L.minFilter!==xi||L.type===an&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function le(H,L){let se=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",g),D(L));let Ee=L.source,ye=v.get(Ee);ye===void 0&&(ye={},v.set(Ee,ye));let Fe=z(L);if(Fe!==H.__cacheKey){ye[Fe]===void 0&&(ye[Fe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,se=!0),ye[Fe].usedTimes++;let K=ye[H.__cacheKey];K!==void 0&&(ye[H.__cacheKey].usedTimes--,K.usedTimes===0&&k(L)),H.__cacheKey=Fe,H.__webglTexture=ye[Fe].texture}return se}function Z(H,L,se){return Math.floor(Math.floor(H/se)/L)}function ae(H,L,se,Ee){let Fe=H.updateRanges;if(Fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,se,Ee,L.data);else{Fe.sort((Re,X)=>Re.start-X.start);let K=0;for(let Re=1;Re<Fe.length;Re++){let X=Fe[K],de=Fe[Re],Se=X.start+X.count,be=Z(de.start,L.width,4),we=Z(X.start,L.width,4);de.start<=Se+1&&be===we&&Z(de.start+de.count-1,L.width,4)===be?X.count=Math.max(X.count,de.start+de.count-X.start):(++K,Fe[K]=de)}Fe.length=K+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let Re=0,X=Fe.length;Re<X;Re++){let de=Fe[Re],Se=Math.floor(de.start/4),be=Math.ceil(de.count/4),we=Se%L.width,Ae=Math.floor(Se/L.width),Ie=be,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,we,Ae,Ie,ue,se,Ee,L.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function me(H,L,se){let Ee=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Ee=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Ee=n.TEXTURE_3D);let ye=le(H,L),Fe=L.source;t.bindTexture(Ee,H.__webglTexture,n.TEXTURE0+se);let K=i.get(Fe);if(Fe.version!==K.__version||ye===!0){if(t.activeTexture(n.TEXTURE0+se),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let ue=pt.getPrimaries(pt.workingColorSpace),ke=L.colorSpace===yn?null:pt.getPrimaries(L.colorSpace),ze=L.colorSpace===yn||ue===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment);let oe=y(L.image,!1,s.maxTextureSize);oe=Xe(L,oe);let _e=r.convert(L.format,L.colorSpace),Re=r.convert(L.type),X=w(L.internalFormat,_e,Re,L.normalized,L.colorSpace,L.isVideoTexture);Y(Ee,L);let de,Se=L.mipmaps,be=L.isVideoTexture!==!0,we=K.__version===void 0||ye===!0,Ae=Fe.dataReady,Ie=b(L,oe);if(L.isDepthTexture)X=p(L.format===ei,L.type),we&&(be?t.texStorage2D(n.TEXTURE_2D,1,X,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,X,oe.width,oe.height,0,_e,Re,null));else if(L.isDataTexture)if(Se.length>0){be&&we&&t.texStorage2D(n.TEXTURE_2D,Ie,X,Se[0].width,Se[0].height);for(let ue=0,ke=Se.length;ue<ke;ue++)de=Se[ue],be?Ae&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,de.width,de.height,_e,Re,de.data):t.texImage2D(n.TEXTURE_2D,ue,X,de.width,de.height,0,_e,Re,de.data);L.generateMipmaps=!1}else be?(we&&t.texStorage2D(n.TEXTURE_2D,Ie,X,oe.width,oe.height),Ae&&ae(L,oe,_e,Re)):t.texImage2D(n.TEXTURE_2D,0,X,oe.width,oe.height,0,_e,Re,oe.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){be&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,X,Se[0].width,Se[0].height,oe.depth);for(let ue=0,ke=Se.length;ue<ke;ue++)if(de=Se[ue],L.format!==xn)if(_e!==null)if(be){if(Ae)if(L.layerUpdates.size>0){let ze=rh(de.width,de.height,L.format,L.type);for(let Be of L.layerUpdates){let Ge=de.data.subarray(Be*ze/de.data.BYTES_PER_ELEMENT,(Be+1)*ze/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Be,de.width,de.height,1,_e,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,de.width,de.height,oe.depth,_e,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,X,de.width,de.height,oe.depth,0,de.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,de.width,de.height,oe.depth,_e,Re,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,X,de.width,de.height,oe.depth,0,_e,Re,de.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{be&&we&&t.texStorage2D(n.TEXTURE_2D,Ie,X,Se[0].width,Se[0].height);for(let ue=0,ke=Se.length;ue<ke;ue++)de=Se[ue],L.format!==xn?_e!==null?be?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,de.width,de.height,_e,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,X,de.width,de.height,0,de.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ae&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,de.width,de.height,_e,Re,de.data):t.texImage2D(n.TEXTURE_2D,ue,X,de.width,de.height,0,_e,Re,de.data)}else if(L.isDataArrayTexture)if(be){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,X,oe.width,oe.height,oe.depth),Ae)if(L.layerUpdates.size>0){let ue=rh(oe.width,oe.height,L.format,L.type);for(let ke of L.layerUpdates){let ze=oe.data.subarray(ke*ue/oe.data.BYTES_PER_ELEMENT,(ke+1)*ue/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ke,oe.width,oe.height,1,_e,Re,ze)}L.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,Re,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,X,oe.width,oe.height,oe.depth,0,_e,Re,oe.data);else if(L.isData3DTexture)be?(we&&t.texStorage3D(n.TEXTURE_3D,Ie,X,oe.width,oe.height,oe.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,Re,oe.data)):t.texImage3D(n.TEXTURE_3D,0,X,oe.width,oe.height,oe.depth,0,_e,Re,oe.data);else if(L.isFramebufferTexture){if(we)if(be)t.texStorage2D(n.TEXTURE_2D,Ie,X,oe.width,oe.height);else{let ue=oe.width,ke=oe.height;for(let ze=0;ze<Ie;ze++)t.texImage2D(n.TEXTURE_2D,ze,X,ue,ke,0,_e,Re,null),ue>>=1,ke>>=1}}else if(L.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==ue){ue.appendChild(oe),m.add(L),ue.onpaint=Ge=>{let rt=Ge.changedElements;for(let Rt of m)rt.includes(Rt.image)&&(Rt.needsUpdate=!0)},ue.requestPaint();return}let ke;try{ke=ue.getElementImageDefaultSize(oe)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;ue.requestPaint();return}let ze=Math.ceil(ke.width),Be=Math.ceil(ke.height);if(ze===0||Be===0)return;(we||H.__width!==ze||H.__height!==Be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Be,0,n.RGBA,n.UNSIGNED_BYTE,null),H.__width=ze,H.__height=Be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,oe,{width:ze,height:Be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Se.length>0){if(be&&we){let ue=He(Se[0]);t.texStorage2D(n.TEXTURE_2D,Ie,X,ue.width,ue.height)}for(let ue=0,ke=Se.length;ue<ke;ue++)de=Se[ue],be?Ae&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,_e,Re,de):t.texImage2D(n.TEXTURE_2D,ue,X,_e,Re,de);L.generateMipmaps=!1}else if(be){if(we){let ue=He(oe);t.texStorage2D(n.TEXTURE_2D,Ie,X,ue.width,ue.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Re,oe)}else t.texImage2D(n.TEXTURE_2D,0,X,_e,Re,oe);S(L)&&L.mipmapsAutoUpdate===!0&&A(Ee),K.__version=Fe.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function Me(H,L,se){if(L.image.length!==6)return;let Ee=le(H,L),ye=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+se);let Fe=i.get(ye);if(ye.version!==Fe.__version||Ee===!0){t.activeTexture(n.TEXTURE0+se);let K=pt.getPrimaries(pt.workingColorSpace),Q=L.colorSpace===yn?null:pt.getPrimaries(L.colorSpace),oe=L.colorSpace===yn||K===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let _e=L.isCompressedTexture||L.image[0].isCompressedTexture,Re=L.image[0]&&L.image[0].isDataTexture,X=[];for(let Be=0;Be<6;Be++)!_e&&!Re?X[Be]=y(L.image[Be],!0,s.maxCubemapSize):X[Be]=Re?L.image[Be].image:L.image[Be],X[Be]=Xe(L,X[Be]);let de=X[0],Se=r.convert(L.format,L.colorSpace),be=r.convert(L.type),we=w(L.internalFormat,Se,be,L.normalized,L.colorSpace),Ae=L.isVideoTexture!==!0,Ie=Fe.__version===void 0||Ee===!0,ue=ye.dataReady,ke=b(L,de);Y(n.TEXTURE_CUBE_MAP,L);let ze;if(L.isDepthTexture){if(we=p(L.format===ei,L.type),Ie)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,de.width,de.height);else for(let Be=0;Be<6;Be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,de.width,de.height,0,Se,be,null)}else if(_e){Ae&&Ie&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,we,de.width,de.height);for(let Be=0;Be<6;Be++){ze=X[Be].mipmaps;for(let Ge=0;Ge<ze.length;Ge++){let rt=ze[Ge];L.format!==xn?Se!==null?Ae?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ge,0,0,rt.width,rt.height,Se,rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ge,we,rt.width,rt.height,0,rt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ge,0,0,rt.width,rt.height,Se,be,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ge,we,rt.width,rt.height,0,Se,be,rt.data)}}}else{if(ze=L.mipmaps,Ae&&Ie){ze.length>0&&ke++;let Be=He(X[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ke,we,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Re){Ae?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,X[Be].width,X[Be].height,Se,be,X[Be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,X[Be].width,X[Be].height,0,Se,be,X[Be].data);for(let Ge=0;Ge<ze.length;Ge++){let Rt=ze[Ge].image[Be].image;Ae?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ge+1,0,0,Rt.width,Rt.height,Se,be,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ge+1,we,Rt.width,Rt.height,0,Se,be,Rt.data)}}else{Ae?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Se,be,X[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,Se,be,X[Be]);for(let Ge=0;Ge<ze.length;Ge++){let rt=ze[Ge];Ae?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ge+1,0,0,Se,be,rt.image[Be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Ge+1,we,Se,be,rt.image[Be])}}}S(L)&&L.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),Fe.__version=ye.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function ve(H,L,se,Ee,ye,Fe){let K=r.convert(se.format,se.colorSpace),Q=r.convert(se.type),oe=w(se.internalFormat,K,Q,se.normalized,se.colorSpace),_e=i.get(L),Re=i.get(se);if(Re.__renderTarget=L,!_e.__hasExternalTextures){let X=Math.max(1,L.width>>Fe),de=Math.max(1,L.height>>Fe);ye===n.TEXTURE_3D||ye===n.TEXTURE_2D_ARRAY?t.texImage3D(ye,Fe,oe,X,de,L.depth,0,K,Q,null):t.texImage2D(ye,Fe,oe,X,de,0,K,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),xe(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ye,Re.__webglTexture,0,Ne(L)):(ye===n.TEXTURE_2D||ye>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ye,Re.__webglTexture,Fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(H,L,se){if(n.bindRenderbuffer(n.RENDERBUFFER,H),L.depthBuffer){let Ee=L.depthTexture,ye=Ee&&Ee.isDepthTexture?Ee.type:null,Fe=p(L.stencilBuffer,ye),K=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne(L),Fe,L.width,L.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne(L),Fe,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,H)}else{let Ee=L.textures;for(let ye=0;ye<Ee.length;ye++){let Fe=Ee[ye],K=r.convert(Fe.format,Fe.colorSpace),Q=r.convert(Fe.type),oe=w(Fe.internalFormat,K,Q,Fe.normalized,Fe.colorSpace);xe(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne(L),oe,L.width,L.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne(L),oe,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,oe,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(H,L,se){let Ee=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=i.get(L.depthTexture);ye.__renderTarget=L;let Fe=Ee?L.depthTexture.image[0]:L.depthTexture.image;(!ye.__webglTexture||Fe.width!==L.width||Fe.height!==L.height)&&(Fe.width=L.width,Fe.height=L.height,L.depthTexture.needsUpdate=!0),Ee?ee(L.depthTexture,0):W(L.depthTexture,0);let K=ye.__webglTexture,Q=Ne(L),oe=Ee?n.TEXTURE_CUBE_MAP_POSITIVE_X+se:n.TEXTURE_2D,_e=L.depthTexture.format===ei?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(L.depthTexture.format===Kn)xe(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,oe,K,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,_e,oe,K,0);else if(L.depthTexture.format===ei)xe(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,oe,K,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,_e,oe,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(H){let L=i.get(H),se=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){let Ee=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Ee){let ye=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Ee.removeEventListener("dispose",ye)};Ee.addEventListener("dispose",ye),L.__depthDisposeCallback=ye}L.__boundDepthTexture=Ee}if(H.depthTexture&&!L.__autoAllocateDepthBuffer)if(se)for(let Ee=0;Ee<6;Ee++)Ce(L.__webglFramebuffer[Ee],H,Ee);else H.texture.mipmaps.length>0?Ce(L.__webglFramebuffer[0],H,0):Ce(L.__webglFramebuffer,H,0);else if(se){L.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[Ee]),L.__webglDepthbuffer[Ee]===void 0)L.__webglDepthbuffer[Ee]=n.createRenderbuffer(),Pe(L.__webglDepthbuffer[Ee],H,!1);else{let ye=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=L.__webglDepthbuffer[Ee];n.bindRenderbuffer(n.RENDERBUFFER,Fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,Fe)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),Pe(L.__webglDepthbuffer,H,!1);else{let ye=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,Fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(H,L,se){let Ee=i.get(H);L!==void 0&&ve(Ee.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&Te(H)}function Le(H){let L=H.texture,se=i.get(H),Ee=i.get(L);H.addEventListener("dispose",M),D(H);let ye=H.textures,Fe=H.isWebGLCubeRenderTarget===!0,K=ye.length>1;if(K||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture()),Ee.__version=L.version,a.memory.textures++),Fe){se.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(L.mipmaps.length>0){se.__webglFramebuffer[Q]=[];for(let oe=0;oe<L.mipmaps.length;oe++)se.__webglFramebuffer[Q][oe]=n.createFramebuffer()}else se.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(L.mipmaps.length>0){se.__webglFramebuffer=[];for(let Q=0;Q<L.mipmaps.length;Q++)se.__webglFramebuffer[Q]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(K)for(let Q=0,oe=ye.length;Q<oe;Q++){let _e=i.get(ye[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(H.samples>0&&xe(H)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let Q=0;Q<ye.length;Q++){let oe=ye[Q];se.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[Q]);let _e=r.convert(oe.format,oe.colorSpace),Re=r.convert(oe.type),X=w(oe.internalFormat,_e,Re,oe.normalized,oe.colorSpace,H.isXRRenderTarget===!0),de=Ne(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,X,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,se.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(se.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Fe){t.bindTexture(n.TEXTURE_CUBE_MAP,Ee.__webglTexture),Y(n.TEXTURE_CUBE_MAP,L);for(let Q=0;Q<6;Q++)if(L.mipmaps.length>0)for(let oe=0;oe<L.mipmaps.length;oe++)ve(se.__webglFramebuffer[Q][oe],H,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe);else ve(se.__webglFramebuffer[Q],H,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(L)?A(n.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(K){for(let Q=0,oe=ye.length;Q<oe;Q++){let _e=ye[Q],Re=i.get(_e),X=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(X=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,Re.__webglTexture),Y(X,_e),ve(se.__webglFramebuffer,H,_e,n.COLOR_ATTACHMENT0+Q,X,0),S(_e)&&A(X)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Q=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,Ee.__webglTexture),Y(Q,L),L.mipmaps.length>0)for(let oe=0;oe<L.mipmaps.length;oe++)ve(se.__webglFramebuffer[oe],H,L,n.COLOR_ATTACHMENT0,Q,oe);else ve(se.__webglFramebuffer,H,L,n.COLOR_ATTACHMENT0,Q,0);S(L)?A(Q):L.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&Te(H)}function N(H){let L=H.textures;for(let se=0,Ee=L.length;se<Ee;se++){let ye=L[se];if(S(ye)&&ye.mipmapsAutoUpdate===!0){let Fe=T(H),K=i.get(ye).__webglTexture;t.bindTexture(Fe,K),A(Fe),t.unbindTexture()}}}let he=[];function De(H){if(H.samples>0){if(xe(H)===!1){let L=H.textures,se=H.width,Ee=H.height,ye=n.COLOR_BUFFER_BIT,Fe=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=i.get(H),Q=L.length>1;if(Q)for(let _e=0;_e<L.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let _e=0;_e<L.length;_e++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ye|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ye|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,K.__webglColorRenderbuffer[_e]);let Re=i.get(L[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,se,Ee,0,0,se,Ee,ye,n.NEAREST),c===!0&&(he.length=0,he.push(n.COLOR_ATTACHMENT0+_e),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&he.push(Fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<L.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,K.__webglColorRenderbuffer[_e]);let Re=i.get(L[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,K.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let L=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Ne(H){return Math.min(s.maxSamples,H.samples)}function xe(H){let L=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function st(H){let L=a.render.frame;d.get(H)!==L&&(d.set(H,L),H.update())}function Xe(H,L){let se=H.colorSpace,Ee=H.format,ye=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||se!==mr&&se!==yn&&(pt.getTransfer(se)===yt?(Ee!==xn||ye!==vn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",se)),L}function He(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=q,this.getTextureUnits=$,this.setTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=j,this.setTextureCube=ee,this.rebindTextures=ie,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=xe,this.dispose=C}function hx(n,e){function t(i,s=yn){let r,a=pt.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===bo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hc)return n.BYTE;if(i===Gc)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===Mo)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===an)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Xc)return n.ALPHA;if(i===Yc)return n.RGB;if(i===xn)return n.RGBA;if(i===Kn)return n.DEPTH_COMPONENT;if(i===ei)return n.DEPTH_STENCIL;if(i===qc)return n.RED;if(i===So)return n.RED_INTEGER;if(i===Oi)return n.RG;if(i===Ao)return n.RG_INTEGER;if(i===To)return n.RGBA_INTEGER;if(i===Nr||i===kr||i===Ur||i===Or)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===Ro||i===Co||i===Lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Po||i===Do||i===Fo||i===Bo||i===zr||i===No)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Io||i===Po)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Do)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fo)return r.COMPRESSED_R11_EAC;if(i===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===zr)return r.COMPRESSED_RG11_EAC;if(i===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ko||i===Uo||i===Oo||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===Yo||i===qo||i===Qo||i===jo||i===Jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ko)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ho)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Go)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ko||i===Zo||i===$o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ko)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===el||i===tl||i===Hr||i===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===el)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:ux,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends Zn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,m=null,f=null,v=null,x=null,E=typeof XRWebGLBinding<"u",_=new _h,h={},y=t.getContextAttributes(),S=null,A=null,T=[],w=[],p=new it,b=null,D=null,u=new $t;u.viewport=new Ye;let g=new $t;g.viewport=new Ye;let M=[u,g],R=new fo,I=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let W=T[z];return W===void 0&&(W=new Vs,T[z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(z){let W=T[z];return W===void 0&&(W=new Vs,T[z]=W),W.getGripSpace()},this.getHand=function(z){let W=T[z];return W===void 0&&(W=new Vs,T[z]=W),W.getHandSpace()};function P(z){let W=w.indexOf(z.inputSource);if(W===-1)return;let J=T[W];J!==void 0&&(J.update(z.inputSource,z.frame,l||a),J.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let z=0;z<T.length;z++){let W=w[z];W!==null&&(w[z]=null,T[z].disconnect(W))}I=null,C=null,_.reset();for(let z in h)delete h[z];if(e.setRenderTarget(S),v=null,f=null,m=null,s=null,A=null,B.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),D!==null){let z=D.camera;z.fov=D.fov,z.zoom=D.zoom,z.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:v},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,j=null,ee=null;y.depth&&(ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=y.stencil?ei:Kn,j=y.stencil?os:On);let U={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(U),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new pn(f.textureWidth,f.textureHeight,{format:xn,type:vn,depthTexture:new gi(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),A=new pn(v.framebufferWidth,v.framebufferHeight,{format:xn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(z){for(let W=0;W<z.removed.length;W++){let J=z.removed[W],j=w.indexOf(J);j>=0&&(w[j]=null,T[j].disconnect(J))}for(let W=0;W<z.added.length;W++){let J=z.added[W],j=w.indexOf(J);if(j===-1){for(let U=0;U<T.length;U++)if(U>=w.length){w.push(J),j=U;break}else if(w[U]===null){w[U]=J,j=U;break}if(j===-1)break}let ee=T[j];ee&&ee.connect(J)}}function G(z,W){W===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(W.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let W=z.near,J=z.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&(J=_.depthFar)),R.near=g.near=u.near=W,R.far=g.far=u.far=J,(I!==R.near||C!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,C=R.far),R.layers.mask=z.layers.mask|6,u.layers.mask=R.layers.mask&-5,g.layers.mask=R.layers.mask&-3;let j=z.parent,ee=R.cameras;G(R,j);for(let U=0;U<ee.length;U++)G(ee[U],j);R.projectionMatrix.copy(u.projectionMatrix),R.projectionMatrixInverse.copy(u.projectionMatrixInverse),D===null&&z.isPerspectiveCamera&&(D={camera:z,fov:z.fov,zoom:z.zoom}),q(z,R,j)};function q(z,W,J){J===null?z.matrix.copy(W.matrixWorld):(z.matrix.copy(J.matrixWorld),z.matrix.invert(),z.matrix.multiply(W.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(W.projectionMatrix),z.projectionMatrixInverse.copy(W.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Xa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&v===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(z){return h[z]};let $=null;function O(z,W){if(d=W.getViewerPose(l||a),x=W,d!==null){let J=d.views;v!==null&&(e.setRenderTargetFramebuffer(A,v.framebuffer),e.setRenderTarget(A));let j=!1;J.length!==R.cameras.length&&(R.cameras.length=0,j=!0);for(let re=0;re<J.length;re++){let Y=J[re],le=null;if(v!==null)le=v.getViewport(Y);else{let ae=m.getViewSubImage(f,Y);le=ae.viewport,re===0&&(e.setRenderTargetTextures(A,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(A))}let Z=M[re];Z===void 0&&(Z=new $t,Z.layers.enable(re),Z.viewport=new Ye,M[re]=Z),Z.matrix.fromArray(Y.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(le.x,le.y,le.width,le.height),re===0&&(R.matrix.copy(Z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),j===!0&&R.cameras.push(Z)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){m=i.getBinding();let re=m.getDepthInformation(J[0]);re&&re.isValid&&re.texture&&_.init(re,s.renderState)}if(ee&&ee.includes("camera-access")&&E){e.state.unbindTexture(),m=i.getBinding();for(let re=0;re<J.length;re++){let Y=J[re].camera;if(Y){let le=h[Y];le||(le=new Cr,h[Y]=le);let Z=m.getCameraImage(Y);le.sourceTexture=Z}}}}for(let J=0;J<T.length;J++){let j=w[J],ee=T[J];j!==null&&ee!==void 0&&ee.update(j,W,l||a)}$&&$(z,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),x=null}let B=new V0;B.setAnimationLoop(O),this.setAnimationLoop=function(z){$=z},this.dispose=function(){}}},dx=new _t,$0=new at;$0.set(-1,0,0,0,1,0,0,0,1);function px(n,e){function t(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,nh(n)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function s(_,h,y,S,A){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(_,h):h.isMeshLambertMaterial?(r(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(_,h),m(_,h)):h.isMeshPhongMaterial?(r(_,h),d(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(_,h),f(_,h),h.isMeshPhysicalMaterial&&v(_,h,A)):h.isMeshMatcapMaterial?(r(_,h),x(_,h)):h.isMeshDepthMaterial?r(_,h):h.isMeshDistanceMaterial?(r(_,h),E(_,h)):h.isMeshNormalMaterial?r(_,h):h.isLineBasicMaterial?(a(_,h),h.isLineDashedMaterial&&o(_,h)):h.isPointsMaterial?c(_,h,y,S):h.isSpriteMaterial?l(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,t(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===It&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,t(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===It&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,t(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,t(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);let y=e.get(h),S=y.envMap,A=y.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(A)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply($0),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,_.aoMapTransform))}function a(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform))}function o(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function c(_,h,y,S){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*y,_.scale.value=S*.5,h.map&&(_.map.value=h.map,t(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function l(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function d(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function m(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function f(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function v(_,h,y){_.ior.value=h.ior,h.diffuseRoughness>0&&(_.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===It&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,h){h.matcap&&(_.matcap.value=h.matcap)}function E(_,h){let y=e.get(h).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mx(n,e,t,i){let s={},r={};function a(y,S){let A=S.program;i.uniformBlockBinding(y,A,s[y.id])}function o(y,S){let A=s[y.id];A===void 0&&(x(y),A=c(y),s[y.id]=A,y.addEventListener("dispose",_));let T=S.program;i.updateUBOMapping(y,T);let w=e.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let S=n.createBuffer(),A=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],A=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,p=A.length;w<p;w++){let b=A[w];if(Array.isArray(b))for(let D=0,u=b.length;D<u;D++)d(b[D],w,D,T);else d(b,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,S,A,T){if(f(y,S,A,T)===!0){let w=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let D=0;D<p.length;D++){let u=p[D],g=E(u,!0);m(u,y.__data,b),b+=g.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function m(y,S,A){typeof y=="number"||typeof y=="boolean"?S[A]=y:y.isMatrix3?(S[A]=y.elements[0],S[A+1]=y.elements[1],S[A+2]=y.elements[2],S[A+3]=0,S[A+4]=y.elements[3],S[A+5]=y.elements[4],S[A+6]=y.elements[5],S[A+7]=0,S[A+8]=y.elements[6],S[A+9]=y.elements[7],S[A+10]=y.elements[8],S[A+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-A),A):y.toArray(S,A)}function f(y,S,A,T){let w=y.value,p=S+"_"+A;if(Array.isArray(w)){T[p]===void 0&&(T[p]=[]);let b=T[p],D=!1;for(let u=0;u<w.length;u++)v(w[u],b,u)===!0&&(D=!0);return D}return v(w,T,p)}function v(y,S,A){if(S[A]===void 0)return typeof y=="number"||typeof y=="boolean"?S[A]=y:ArrayBuffer.isView(y)?S[A]=y.slice():S[A]=y.clone(),!0;{let T=S[A];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function x(y){let S=y.uniforms,A=0,T=16;for(let p=0,b=S.length;p<b;p++){let D=Array.isArray(S[p])?S[p]:[S[p]];for(let u=0,g=D.length;u<g;u++){let M=D[u],R=Array.isArray(M.value)?M.value:[M.value],I=Array.isArray(S[p])||Array.isArray(M.value),C=A;for(let k=0,V=R.length;k<V;k++){let G=R[k],q=E(G,I),$=A%T,O=$%q.boundary,B=$+O;A+=O,B!==0&&T-B<q.storage&&(A+=T-B),k===0&&(C=A),A+=q.storage}let P=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new P((A-C)/Float32Array.BYTES_PER_ELEMENT),M.__offset=C}}let w=A%T;return w>0&&(A+=T-w),y.__size=A,y.__cache={},this}function E(y,S){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function _(y){let S=y.target;S.removeEventListener("dispose",_),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:h}}var gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function vx(){return ti===null&&(ti=new Di(gx,16,16,Oi,zn),ti.name="DFG_LUT",ti.minFilter=en,ti.magFilter=en,ti.wrapS=jn,ti.wrapT=jn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var cl=class{constructor(e={}){let{canvas:t=p0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:v=vn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let E=v,_=new Set([To,Ao,So]),h=new Set([vn,On,js,os,bo,wo]),y=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,p=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let u=this,g=!1,M=null,R=null,I=null,C=null;this._outputColorSpace=Gt;let P=0,k=0,V=null,G=-1,q=null,$=new Ye,O=new Ye,B=null,z=new ot(0),W=0,J=t.width,j=t.height,ee=1,U=null,ce=null,re=new Ye(0,0,J,j),Y=new Ye(0,0,J,j),le=!1,Z=new is,ae=new Ka,me=!1,Me=!1,ve=new _t,Pe=new ne,Ce=new Ye,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Le(){return V===null?ee:1}let N=i;function he(F,te){return t.getContext(F,te)}let De,Ne,xe,st,Xe,He,H,L,se,Ee,ye,Fe,K,Q,oe,_e,Re,X,de,Se,be,we,Ae;try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Be,!1),N===null){let te="webgl2";if(N=he(te,F),N===null)throw he(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(F){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),tt("WebGLRenderer: "+F.message),F}function Ie(){De=new R1(N),De.init(),be=new hx(N,De),Ne=new v1(N,De,e,be),xe=new lx(N,De),Ne.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),R=N.createFramebuffer(),I=N.createFramebuffer(),C=N.createFramebuffer(),st=new I1(N),Xe=new Qv,He=new cx(N,De,xe,Xe,Ne,be,st),H=new E1(u),L=new Lp(N),we=new m1(N,L),se=new C1(N,L,st,we),Ee=new D1(N,se,L,we,st),X=new P1(N,Ne,He),oe=new x1(Xe),ye=new qv(u,H,De,Ne,we,oe),Fe=new px(u,Xe),K=new Jv,Q=new nx(De),Re=new p1(u,H,xe,Ee,x,c),_e=new ox(u,Ee,Ne),Ae=new mx(N,st,Ne,xe),de=new g1(N,De,st),Se=new L1(N,De,st),st.programs=ye.programs,u.capabilities=Ne,u.extensions=De,u.properties=Xe,u.renderLists=K,u.shadowMap=_e,u.state=xe,u.info=st}E!==vn&&(D=new B1(E,t.width,t.height,o,s,r));let ue=new Mh(u,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=De.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=De.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(F){F===void 0||F===ee||(ee=F,this.setSize(J,j,!1))},this.getSize=function(F){return F.set(J,j)},this.setSize=function(F,te,ge=!0){if(ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=F,j=te,t.width=Math.floor(F*ee),t.height=Math.floor(te*ee),ge===!0&&(t.style.width=F+"px",t.style.height=te+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,F,te)},this.getDrawingBufferSize=function(F){return F.set(J*ee,j*ee).floor()},this.setDrawingBufferSize=function(F,te,ge){J=F,j=te,ee=ge,t.width=Math.floor(F*ge),t.height=Math.floor(te*ge),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,F,te)},this.setEffects=function(F){if(E===vn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let te=0;te<F.length;te++)if(F[te].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy($)},this.getViewport=function(F){return F.copy(re)},this.setViewport=function(F,te,ge,fe){F.isVector4?re.set(F.x,F.y,F.z,F.w):re.set(F,te,ge,fe),xe.viewport($.copy(re).multiplyScalar(Le()).round())},this.getScissor=function(F){return F.copy(Y)},this.setScissor=function(F,te,ge,fe){F.isVector4?Y.set(F.x,F.y,F.z,F.w):Y.set(F,te,ge,fe),xe.scissor(O.copy(Y).multiplyScalar(Le()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(F){xe.setScissorTest(le=F)},this.setOpaqueSort=function(F){U=F},this.setTransparentSort=function(F){ce=F},this.getClearColor=function(F){return F.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(F=!0,te=!0,ge=!0){let fe=0;if(F){let pe=!1;if(V!==null){let Ue=V.texture.format;pe=_.has(Ue)}if(pe){let Ue=V.texture.type,qe=h.has(Ue),Oe=Re.getClearColor(),Ve=Re.getClearAlpha(),$e=Oe.r,et=Oe.g,lt=Oe.b;qe?(y[0]=$e,y[1]=et,y[2]=lt,y[3]=Ve,N.clearBufferuiv(N.COLOR,0,y)):(S[0]=$e,S[1]=et,S[2]=lt,S[3]=Ve,N.clearBufferiv(N.COLOR,0,S))}else fe|=N.COLOR_BUFFER_BIT}te&&(fe|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(fe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&N.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),M=F},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),D!==null&&D.dispose(),Re.dispose(),K.dispose(),Q.dispose(),He.dispose(),Xe.dispose(),H.dispose(),Ee.dispose(),se.dispose(),we.dispose(),Ae.dispose(),ye.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",li),ue.removeEventListener("sessionend",xs),kt.stop()};function ke(F){F.preventDefault(),eh("WebGLRenderer: Context Lost."),g=!0}function ze(){eh("WebGLRenderer: Context Restored."),g=!1;let F=st.autoReset,te=_e.enabled,ge=_e.autoUpdate,fe=_e.needsUpdate,pe=_e.type;Ie(),st.autoReset=F,_e.enabled=te,_e.autoUpdate=ge,_e.needsUpdate=fe,_e.type=pe}function Be(F){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ge(F){let te=F.target;te.removeEventListener("dispose",Ge),rt(te)}function rt(F){Rt(F),Xe.remove(F)}function Rt(F){let te=Xe.get(F).programs;te!==void 0&&(te.forEach(function(ge){ye.releaseProgram(ge)}),(F.isShaderMaterial||F.isNodeMaterial)&&ye.releaseShaderCache(F))}this.renderBufferDirect=function(F,te,ge,fe,pe,Ue){te===null&&(te=Te);let qe=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,Oe=cr(F,te,ge,fe,pe);xe.setMaterial(fe,qe);let Ve=ge.index,$e=1;if(fe.wireframe===!0){if(Ve=se.getWireframeAttribute(ge),Ve===void 0)return;$e=2}let et=ge.drawRange,lt=ge.attributes.position,je=et.start*$e,ct=(et.start+et.count)*$e;Ue!==null&&(je=Math.max(je,Ue.start*$e),ct=Math.min(ct,(Ue.start+Ue.count)*$e)),Ve!==null?(je=Math.max(je,0),ct=Math.min(ct,Ve.count)):lt!=null&&(je=Math.max(je,0),ct=Math.min(ct,lt.count));let Ct=ct-je;if(Ct<0||Ct===1/0)return;we.setup(pe,fe,Oe,ge,Ve);let xt,bt=de;if(Ve!==null&&(xt=L.get(Ve),bt=Se,bt.setIndex(xt)),pe.isMesh)fe.wireframe===!0?(xe.setLineWidth(fe.wireframeLinewidth*Le()),bt.setMode(N.LINES)):bt.setMode(N.TRIANGLES);else if(pe.isLine){let Yt=fe.linewidth;Yt===void 0&&(Yt=1),xe.setLineWidth(Yt*Le()),pe.isLineSegments?bt.setMode(N.LINES):pe.isLineLoop?bt.setMode(N.LINE_LOOP):bt.setMode(N.LINE_STRIP)}else pe.isPoints?bt.setMode(N.POINTS):pe.isSprite&&bt.setMode(N.TRIANGLES);if(pe.isBatchedMesh)if(De.get("WEBGL_multi_draw"))bt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Yt=pe._multiDrawStarts,Je=pe._multiDrawCounts,Zt=pe._multiDrawCount,vt=Ve?L.get(Ve).bytesPerElement:1,ji=Xe.get(fe).currentProgram.getUniforms();for(let qt=0;qt<Zt;qt++)ji.setValue(N,"_gl_DrawID",qt),bt.render(Yt[qt]/vt,Je[qt])}else if(pe.isInstancedMesh)bt.renderInstances(je,Ct,pe.count);else if(ge.isInstancedBufferGeometry){let Yt=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Je=Math.min(ge.instanceCount,Yt);bt.renderInstances(je,Ct,Je)}else bt.render(je,Ct)};function dt(F,te,ge,fe){M!==null&&F.isNodeMaterial&&M.setObject(fe,F),me===!0&&oe.setState(F,ge,!1),F.transparent===!0&&F.side===Pt&&F.forceSinglePass===!1?(F.side=It,F.needsUpdate=!0,Qi(F,te,fe),F.side=ki,F.needsUpdate=!0,Qi(F,te,fe),F.side=Pt):Qi(F,te,fe)}this.compile=function(F,te,ge=null){ge===null&&(ge=F),M!==null&&M.renderStart(F,te,ge),w=Q.get(ge),w.init(te),b.push(w),ge.traverseVisible(function(pe){pe.isLight&&pe.layers.test(te.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),F!==ge&&F.traverseVisible(function(pe){pe.isLight&&pe.layers.test(te.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),w.setupLights(),M!==null&&M.updateLights(w.state.lightsArray),Me=this.localClippingEnabled,me=oe.init(this.clippingPlanes,Me),me===!0&&oe.setGlobalState(this.clippingPlanes,te),M!==null&&_e.render(w.state.shadowsArray,ge,te);let fe=new Set;return F.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Ue=pe.material;if(Ue)if(Array.isArray(Ue))for(let qe=0;qe<Ue.length;qe++){let Oe=Ue[qe];dt(Oe,ge,te,pe),fe.add(Oe)}else dt(Ue,ge,te,pe),fe.add(Ue)}),w=b.pop(),M!==null&&M.renderEnd(),fe},this.compileAsync=function(F,te,ge=null){let fe=this.compile(F,te,ge);return new Promise(pe=>{function Ue(){if(fe.forEach(function(qe){let Ve=Xe.get(qe).currentProgram;(Ve===void 0||Ve.isReady())&&fe.delete(qe)}),fe.size===0){pe(F);return}setTimeout(Ue,10)}De.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Wn=null;function oi(F){Wn&&Wn(F)}function li(){kt.stop()}function xs(){kt.start()}let kt=new V0;kt.setAnimationLoop(oi),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(F){Wn=F,ue.setAnimationLoop(F),F===null?kt.stop():kt.start()},ue.addEventListener("sessionstart",li),ue.addEventListener("sessionend",xs),this.render=function(F,te){if(te!==void 0&&te.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;M!==null&&M.renderStart(F,te);let ge=ue.enabled===!0&&ue.isPresenting===!0,fe=D!==null&&(V===null||ge)&&D.begin(u,V);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(te),te=ue.getCamera()),F.isScene===!0&&F.onBeforeRender(u,F,te,V),w=Q.get(F,b.length),w.init(te),w.state.textureUnits=He.getTextureUnits(),b.push(w),ve.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?ae.setFromArrayCamera(te):Z.setFromProjectionMatrix(ve,Rn,te.reversedDepth),Me=this.localClippingEnabled,me=oe.init(this.clippingPlanes,Me),T=K.get(F,p.length),T.init(),p.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let qe=u.xr.getDepthSensingMesh();qe!==null&&hn(qe,te,-1/0,u.sortObjects)}hn(F,te,0,u.sortObjects),T.finish(),M!==null&&M.updateLights(w.state.lightsArray),u.sortObjects===!0&&T.sort(U,ce),ie=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ie&&Re.addToRenderList(T,F),this.info.autoReset===!0&&this.info.reset(),me===!0&&oe.beginShadows();let pe=w.state.shadowsArray;if(_e.render(pe,F,te),me===!0&&oe.endShadows(),(fe&&D.hasRenderPass())===!1){let qe=T.opaque,Oe=T.transmissive;if(w.setupLights(),te.isArrayCamera){let Ve=te.cameras;if(Oe.length>0)for(let $e=0,et=Ve.length;$e<et;$e++){let lt=Ve[$e];ys(qe,Oe,F,lt)}ie&&Re.render(F);for(let $e=0,et=Ve.length;$e<et;$e++){let lt=Ve[$e];un(T,F,lt,lt.viewport)}}else Oe.length>0&&ys(qe,Oe,F,te),ie&&Re.render(F),un(T,F,te)}V!==null&&k===0&&(He.updateMultisampleRenderTarget(V),He.updateRenderTargetMipmap(V)),fe&&D.end(u),F.isScene===!0&&F.onAfterRender(u,F,te),we.resetDefaultState(),G=-1,q=null,b.pop(),b.length>0?(w=b[b.length-1],He.setTextureUnits(w.state.textureUnits),me===!0&&oe.setGlobalState(u.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,M!==null&&M.renderEnd()};function hn(F,te,ge,fe){if(F.visible===!1)return;if(F.layers.test(te.layers)){if(F.isGroup)ge=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(te);else if(F.isLight)w.pushLight(F),F.castShadow&&w.pushShadow(F);else if(F.isSprite){let qe=te.isArrayCamera?ae:Z;if(!F.frustumCulled||F.intersectsFrustum(qe)){fe&&Ce.setFromMatrixPosition(F.matrixWorld).applyMatrix4(ve);let Oe=Ee.update(F),Ve=F.material;Ve.visible&&T.push(F,Oe,Ve,ge,Ce.z,null,te)}}else if(F.isMesh||F.isLine||F.isPoints){let qe=te.isArrayCamera?ae:Z;if(!F.frustumCulled||F.intersectsFrustum(qe)){let Oe=Ee.update(F),Ve=F.material;if(fe&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ce.copy(F.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Ce.copy(Oe.boundingSphere.center)),Ce.applyMatrix4(F.matrixWorld).applyMatrix4(ve)),Array.isArray(Ve)){let $e=Oe.groups;for(let et=0,lt=$e.length;et<lt;et++){let je=$e[et],ct=Ve[je.materialIndex];ct&&ct.visible&&T.push(F,Oe,ct,ge,Ce.z,je,te)}}else Ve.visible&&T.push(F,Oe,Ve,ge,Ce.z,null,te)}}}let Ue=F.children;for(let qe=0,Oe=Ue.length;qe<Oe;qe++)hn(Ue[qe],te,ge,fe)}function un(F,te,ge,fe){let{opaque:pe,transmissive:Ue,transparent:qe}=F;w.setupLightsView(ge),me===!0&&oe.setGlobalState(u.clippingPlanes,ge),fe&&xe.viewport($.copy(fe)),pe.length>0&&Ai(pe,te,ge),Ue.length>0&&Ai(Ue,te,ge),qe.length>0&&Ai(qe,te,ge),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ys(F,te,ge,fe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[fe.id]===void 0){let je=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[fe.id]=new pn(1,1,{generateMipmaps:!0,type:je?zn:vn,minFilter:xi,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ue=w.state.transmissionRenderTarget[fe.id],qe=fe.viewport||$;Ue.setSize(qe.z*u.transmissionResolutionScale,qe.w*u.transmissionResolutionScale);let Oe=u.getRenderTarget(),Ve=u.getActiveCubeFace(),$e=u.getActiveMipmapLevel();u.setRenderTarget(Ue),u.getClearColor(z),W=u.getClearAlpha(),W<1&&u.setClearColor(16777215,.5),u.clear(),ie&&Re.render(ge);let et=u.toneMapping;u.toneMapping=$n;let lt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),w.setupLightsView(fe),me===!0&&oe.setGlobalState(u.clippingPlanes,fe),Ai(F,ge,fe),He.updateMultisampleRenderTarget(Ue),He.updateRenderTargetMipmap(Ue),De.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ct=0,Ct=te.length;ct<Ct;ct++){let xt=te[ct],{object:bt,geometry:Yt,material:Je,group:Zt}=xt;if(Je.side===Pt&&bt.layers.test(fe.layers)){let vt=Je.side;Je.side=It,Je.needsUpdate=!0,Sn(bt,ge,fe,Yt,Je,Zt),Je.side=vt,Je.needsUpdate=!0,je=!0}}je===!0&&(He.updateMultisampleRenderTarget(Ue),He.updateRenderTargetMipmap(Ue))}u.setRenderTarget(Oe,Ve,$e),u.setClearColor(z,W),lt!==void 0&&(fe.viewport=lt),u.toneMapping=et}function Ai(F,te,ge){let fe=te.isScene===!0?te.overrideMaterial:null;for(let pe=0,Ue=F.length;pe<Ue;pe++){let qe=F[pe],{object:Oe,geometry:Ve,group:$e}=qe,et=qe.material;et.allowOverride===!0&&fe!==null&&(et=fe),Oe.layers.test(ge.layers)&&Sn(Oe,te,ge,Ve,et,$e)}}function Sn(F,te,ge,fe,pe,Ue){M!==null&&pe.isNodeMaterial&&M.setObject(F,pe),F.onBeforeRender(u,te,ge,fe,pe,Ue),F.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),pe.onBeforeRender(u,te,ge,fe,F,Ue),pe.transparent===!0&&pe.side===Pt&&pe.forceSinglePass===!1?(pe.side=It,pe.needsUpdate=!0,u.renderBufferDirect(ge,te,fe,pe,F,Ue),pe.side=ki,pe.needsUpdate=!0,u.renderBufferDirect(ge,te,fe,pe,F,Ue),pe.side=Pt):u.renderBufferDirect(ge,te,fe,pe,F,Ue),F.onAfterRender(u,te,ge,fe,pe,Ue)}function qi(F){let te=0;for(let ge of F)ge.texture!==null&&te++;return te}function Qi(F,te,ge){te.isScene!==!0&&(te=Te);let fe=Xe.get(F),pe=w.state.lights,Ue=w.state.shadowsArray,qe=pe.state.version,Oe=ye.getParameters(F,pe.state,Ue,te,ge,w.state.lightProbeGridArray),Ve=ye.getProgramCacheKey(Oe),$e=fe.programs;fe.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?te.environment:null,fe.fog=te.fog;let et=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;fe.envMap=H.get(F.envMap||fe.environment,et),fe.envMapRotation=fe.environment!==null&&F.envMap===null?te.environmentRotation:F.envMapRotation,$e===void 0&&(F.addEventListener("dispose",Ge),$e=new Map,fe.programs=$e,fe.programVariants=new Map);let lt=$e.get(Ve);if(lt!==void 0){if(fe.currentProgram===lt&&fe.lightsStateVersion===qe)return _s(F,Oe),lt}else Oe.uniforms=ye.getUniforms(F),M!==null&&F.isNodeMaterial&&M.build(F,ge,Oe),F.onBeforeCompile(Oe,u),lt=ye.acquireProgram(Oe,Ve),$e.set(Ve,lt),fe.uniforms=Oe.uniforms;let je=fe.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(je.clippingPlanes=oe.uniform),_s(F,Oe),fe.needsLights=oa(F),fe.lightsStateVersion=qe,fe.needsLights&&(je.ambientLightColor.value=pe.state.ambient,je.sunLights.value=pe.state.sun,je.sunLightShadows.value=pe.state.sunShadow,je.directionalLights.value=pe.state.directional,je.directionalLightShadows.value=pe.state.directionalShadow,je.spotLights.value=pe.state.spot,je.spotLightShadows.value=pe.state.spotShadow,je.rectAreaLights.value=pe.state.rectArea,je.ltc_1.value=pe.state.rectAreaLTC1,je.ltc_2.value=pe.state.rectAreaLTC2,je.pointLights.value=pe.state.point,je.pointLightShadows.value=pe.state.pointShadow,je.hemisphereLights.value=pe.state.hemi,je.sunShadowMatrix.value=pe.state.sunShadowMatrix,je.sunShadowCascade.value=pe.state.sunShadowCascade,je.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,je.spotLightMatrix.value=pe.state.spotLightMatrix,je.spotLightMap.value=pe.state.spotLightMap,je.pointShadowMatrix.value=pe.state.pointShadowMatrix),fe.numLightProbeGrids=qi(w.state.lightProbeGridArray),fe.currentProgram=lt,fe.uniformsList=null,lt}function lr(F,te,ge,fe,pe){let Ue=Xe.get(F),qe=Ue.currentProgram.id+","+fe+","+pe,Oe=Ue.programVariants.get(qe);return Oe===void 0?(Oe=Qi(F,te,ge),Ue.programVariants.set(qe,Oe)):(Ue.currentProgram=Oe,Ue.uniformsList=null,Ue.outputColorSpace=fe,Ue.toneMapping=pe),Oe}function ci(F){if(F.uniformsList===null){let te=F.currentProgram.getUniforms();F.uniformsList=Js.seqWithValue(te.seq,F.uniforms)}return F.uniformsList}function _s(F,te){let ge=Xe.get(F);ge.outputColorSpace=te.outputColorSpace,ge.batching=te.batching,ge.batchingColor=te.batchingColor,ge.instancing=te.instancing,ge.instancingColor=te.instancingColor,ge.instancingMorph=te.instancingMorph,ge.skinning=te.skinning,ge.morphTargets=te.morphTargets,ge.morphNormals=te.morphNormals,ge.morphColors=te.morphColors,ge.morphTargetsCount=te.morphTargetsCount,ge.numClippingPlanes=te.numClippingPlanes,ge.numIntersection=te.numClipIntersection,ge.vertexAlphas=te.vertexAlphas,ge.vertexTangents=te.vertexTangents,ge.toneMapping=te.toneMapping}function cr(F,te,ge,fe,pe){te.isScene!==!0&&(te=Te),He.resetTextureUnits();let Ue=te.fog,qe=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?te.environment:null,Oe=V===null?u.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pt.workingColorSpace,Ve=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,$e=H.get(fe.envMap||qe,Ve),et=fe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,lt=!!ge.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),je=!!ge.morphAttributes.position,ct=!!ge.morphAttributes.normal,Ct=!!ge.morphAttributes.color,xt=$n;fe.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(xt=u.toneMapping);let bt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Yt=bt!==void 0?bt.length:0,Je=Xe.get(fe),Zt=w.state.lights;if(me===!0&&(Me===!0||F!==q)){let wt=F===q&&fe.id===G;oe.setState(fe,F,wt)}let vt=!1,ji=!1;fe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Zt.state.version||pe.isBatchedMesh&&Je.batching===!1||!pe.isBatchedMesh&&Je.batching===!0||pe.isBatchedMesh&&Je.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&Je.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&Je.instancing===!1||!pe.isInstancedMesh&&Je.instancing===!0||pe.isSkinnedMesh&&Je.skinning===!1||!pe.isSkinnedMesh&&Je.skinning===!0||pe.isInstancedMesh&&Je.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&Je.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&Je.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&Je.instancingMorph===!1&&pe.morphTexture!==null||Je.envMap!==$e||fe.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==oe.numPlanes||Je.numIntersection!==oe.numIntersection)||Je.vertexAlphas!==et||Je.vertexTangents!==lt||Je.morphTargets!==je||Je.morphNormals!==ct||Je.morphColors!==Ct||Je.morphTargetsCount!==Yt||Je.numLightProbeGrids!==qi(w.state.lightProbeGridArray)?vt=!0:(Je.outputColorSpace!==Oe||Je.toneMapping!==xt)&&(ji=!0):(vt=!0,Je.__version=fe.version);let qt=Je.currentProgram;(vt===!0||ji===!0)&&(qt=ji===!0?lr(fe,te,pe,Oe,xt):Qi(fe,te,pe),M&&fe.isNodeMaterial&&M.onUpdateProgram(fe,qt,Je));let la=!1,Ti=!1,Ji=!1,gt=qt.getUniforms(),Ht=Je.uniforms;if(xe.useProgram(qt.program)&&(la=!0,Ti=!0,Ji=!0),fe.id!==G&&(G=fe.id,Ti=!0),la||q!==F){xe.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),gt.setValue(N,"projectionMatrix",F.projectionMatrix),gt.setValue(N,"viewMatrix",F.matrixWorldInverse);let Ut=gt.map.cameraPosition;Ut!==void 0&&Ut.setValue(N,Pe.setFromMatrixPosition(F.matrixWorld)),Ne.logarithmicDepthBuffer&&gt.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&gt.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),q!==F&&(q=F,Ti=!0,Ji=!0)}if(Je.needsLights&&(Zt.state.sunShadowMap.length>0&&gt.setValue(N,"sunShadowMap",Zt.state.sunShadowMap,He),Zt.state.directionalShadowMap.length>0&&gt.setValue(N,"directionalShadowMap",Zt.state.directionalShadowMap,He),Zt.state.spotShadowMap.length>0&&gt.setValue(N,"spotShadowMap",Zt.state.spotShadowMap,He),Zt.state.pointShadowMap.length>0&&gt.setValue(N,"pointShadowMap",Zt.state.pointShadowMap,He)),pe.isSkinnedMesh){gt.setOptional(N,pe,"bindMatrix"),gt.setOptional(N,pe,"bindMatrixInverse");let wt=pe.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),gt.setValue(N,"boneTexture",wt.boneTexture,He))}pe.isBatchedMesh&&(gt.setOptional(N,pe,"batchingTexture"),gt.setValue(N,"batchingTexture",pe._matricesTexture,He),gt.setOptional(N,pe,"batchingIdTexture"),gt.setValue(N,"batchingIdTexture",pe._indirectTexture,He),gt.setOptional(N,pe,"batchingColorTexture"),pe._colorsTexture!==null&&gt.setValue(N,"batchingColorTexture",pe._colorsTexture,He));let Dn=ge.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&X.update(pe,ge,qt),(Ti||Je.receiveShadow!==pe.receiveShadow)&&(Je.receiveShadow=pe.receiveShadow,gt.setValue(N,"receiveShadow",pe.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&te.environment!==null&&(Ht.envMapIntensity.value=te.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=vx()),Ti){if(gt.setValue(N,"toneMappingExposure",u.toneMappingExposure),Je.needsLights&&Ms(Ht,Ji),Ue&&fe.fog===!0&&Fe.refreshFogUniforms(Ht,Ue),Fe.refreshMaterialUniforms(Ht,fe,ee,j,w.state.transmissionRenderTarget[F.id]),Je.needsLights&&Je.numLightProbeGrids>0){let wt=A,Ut=0;for(let Xn of w.state.lightProbeGridArray)Xn.texture!==null&&(wt.textures[Ut]=Xn.texture,wt.min[Ut]=Xn.boundingBox.min,wt.max[Ut]=Xn.boundingBox.max,wt.resolution[Ut]=Xn.resolution,wt.intensity[Ut]=Xn.intensity,Ut++);for(let Xn in wt)wt[Xn].length=Ut;Ht.probesSH.value=wt.textures,Ht.probesMin.value=wt.min,Ht.probesMax.value=wt.max,Ht.probesResolution.value=wt.resolution,Ht.probesIntensity.value=wt.intensity}Js.upload(N,ci(Je),Ht,He)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Js.upload(N,ci(Je),Ht,He),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&gt.setValue(N,"center",pe.center),gt.setValue(N,"modelViewMatrix",pe.modelViewMatrix),gt.setValue(N,"normalMatrix",pe.normalMatrix),gt.setValue(N,"modelMatrix",pe.matrixWorld),fe.uniformsGroups!==void 0){let wt=fe.uniformsGroups;for(let Ut=0,Xn=wt.length;Ut<Xn;Ut++){let su=wt[Ut];Ae.update(su,qt),Ae.bind(su,qt)}}return qt}function Ms(F,te){F.ambientLightColor.needsUpdate=te,F.sunLights.needsUpdate=te,F.sunLightShadows.needsUpdate=te,F.directionalLights.needsUpdate=te,F.directionalLightShadows.needsUpdate=te,F.pointLights.needsUpdate=te,F.pointLightShadows.needsUpdate=te,F.spotLights.needsUpdate=te,F.spotLightShadows.needsUpdate=te,F.rectAreaLights.needsUpdate=te,F.hemisphereLights.needsUpdate=te}function oa(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(F,te,ge){let fe=Xe.get(F);fe.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),Xe.get(F.texture).__webglTexture=te,Xe.get(F.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ge,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,te){let ge=Xe.get(F);ge.__webglFramebuffer=te,ge.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(F,te=0,ge=0){V=F,P=te,k=ge;let fe=null,pe=!1,Ue=!1;if(F){let Oe=Xe.get(F);if(Oe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(N.FRAMEBUFFER,Oe.__webglFramebuffer),$.copy(F.viewport),O.copy(F.scissor),B=F.scissorTest,xe.viewport($),xe.scissor(O),xe.setScissorTest(B),G=-1;return}else if(Oe.__webglFramebuffer===void 0)He.setupRenderTarget(F);else if(Oe.__hasExternalTextures)He.rebindTextures(F,Xe.get(F.texture).__webglTexture,Xe.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let et=F.depthTexture;if(Oe.__boundDepthTexture!==et){if(et!==null&&Xe.has(et)&&(F.width!==et.image.width||F.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(F)}}let Ve=F.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ue=!0);let $e=Xe.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray($e[te])?fe=$e[te][ge]:fe=$e[te],pe=!0):F.samples>0&&He.useMultisampledRTT(F)===!1?fe=Xe.get(F).__webglMultisampledFramebuffer:Array.isArray($e)?fe=$e[ge]:fe=$e,$.copy(F.viewport),O.copy(F.scissor),B=F.scissorTest}else $.copy(re).multiplyScalar(ee).round(),O.copy(Y).multiplyScalar(ee).round(),B=le;if(ge!==0&&(fe=R),xe.bindFramebuffer(N.FRAMEBUFFER,fe)&&xe.drawBuffers(F,fe),xe.viewport($),xe.scissor(O),xe.setScissorTest(B),pe){let Oe=Xe.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe.__webglTexture,ge)}else if(Ue){let Oe=te;for(let Ve=0;Ve<F.textures.length;Ve++){let $e=Xe.get(F.textures[Ve]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ve,$e.__webglTexture,ge,Oe)}}else if(F!==null&&ge!==0){let Oe=Xe.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Oe.__webglTexture,ge)}G=-1};function Dt(F){let te=Xe.get(F);return(te.__readFormat!==F.format||te.__readType!==F.type)&&(te.__readFormat=F.format,te.__readType=F.type,te.__formatReadable=Ne.textureFormatReadable(F.format),te.__typeReadable=Ne.textureTypeReadable(F.type)),te}this.readRenderTargetPixels=function(F,te,ge,fe,pe,Ue,qe,Oe=0){if(!(F&&F.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Xe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let $e=xe.getBoundFramebuffer(N.READ_FRAMEBUFFER);xe.bindFramebuffer(N.READ_FRAMEBUFFER,Ve);try{let et=F.textures[Oe],lt=et.format,je=et.type;F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Oe);let ct=Dt(et);if(ct.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=F.width-fe&&ge>=0&&ge<=F.height-pe&&N.readPixels(te,ge,fe,pe,be.convert(lt),be.convert(je),Ue)}finally{xe.bindFramebuffer(N.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(F,te,ge,fe,pe,Ue,qe,Oe=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Xe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(te>=0&&te<=F.width-fe&&ge>=0&&ge<=F.height-pe){let $e=xe.getBoundFramebuffer(N.READ_FRAMEBUFFER);xe.bindFramebuffer(N.READ_FRAMEBUFFER,Ve);let et=F.textures[Oe],lt=et.format,je=et.type;F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Oe);let ct=Dt(et);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ct),N.bufferData(N.PIXEL_PACK_BUFFER,Ue.byteLength,N.STREAM_READ),N.readPixels(te,ge,fe,pe,be.convert(lt),be.convert(je),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(N.READ_FRAMEBUFFER,$e);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await g0(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ue),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ct),N.deleteSync(xt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,te=null,ge=0){let fe=Math.pow(2,-ge),pe=Math.floor(F.image.width*fe),Ue=Math.floor(F.image.height*fe),qe=te!==null?te.x:0,Oe=te!==null?te.y:0;He.setTexture2D(F,0),xe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,ge,0,0,qe,Oe,pe,Ue),xe.unbindTexture()},this.copyTextureToTexture=function(F,te,ge=null,fe=null,pe=0,Ue=0){let qe,Oe,Ve,$e,et,lt,je,ct,Ct,xt=F.isCompressedTexture?F.mipmaps[Ue]:F.image;if(ge!==null)qe=ge.max.x-ge.min.x,Oe=ge.max.y-ge.min.y,Ve=ge.isBox3?ge.max.z-ge.min.z:1,$e=ge.min.x,et=ge.min.y,lt=ge.isBox3?ge.min.z:0;else{let gt=Math.pow(2,-pe);qe=Math.floor(F.width*gt),Oe=Math.floor(F.height*gt),F.isDataArrayTexture?Ve=xt.depth:F.isData3DTexture?Ve=Math.floor(xt.depth*gt):Ve=1,$e=0,et=0,lt=0}fe!==null?(je=fe.x,ct=fe.y,Ct=fe.z):(je=0,ct=0,Ct=0);let bt=be.convert(te.format),Yt=be.convert(te.type),Je;te.isData3DTexture?(He.setTexture3D(te,0),Je=N.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(He.setTexture2DArray(te,0),Je=N.TEXTURE_2D_ARRAY):(He.setTexture2D(te,0),Je=N.TEXTURE_2D),xe.activeTexture(N.TEXTURE0),xe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,te.flipY),xe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),xe.pixelStorei(N.UNPACK_ALIGNMENT,te.unpackAlignment);let Zt=xe.getParameter(N.UNPACK_ROW_LENGTH),vt=xe.getParameter(N.UNPACK_IMAGE_HEIGHT),ji=xe.getParameter(N.UNPACK_SKIP_PIXELS),qt=xe.getParameter(N.UNPACK_SKIP_ROWS),la=xe.getParameter(N.UNPACK_SKIP_IMAGES);xe.pixelStorei(N.UNPACK_ROW_LENGTH,xt.width),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt.height),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),xe.pixelStorei(N.UNPACK_SKIP_ROWS,et),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,lt);let Ti=F.isDataArrayTexture||F.isData3DTexture,Ji=te.isDataArrayTexture||te.isData3DTexture;if(F.isDepthTexture){let gt=Xe.get(F),Ht=Xe.get(te),Dn=Xe.get(gt.__renderTarget),wt=Xe.get(Ht.__renderTarget);xe.bindFramebuffer(N.READ_FRAMEBUFFER,Dn.__webglFramebuffer),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ut=0;Ut<Ve;Ut++)Ti&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.get(F).__webglTexture,pe,lt+Ut),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.get(te).__webglTexture,Ue,Ct+Ut)),N.blitFramebuffer($e,et,$e+qe,et+Oe,je,ct,je+qe,ct+Oe,N.DEPTH_BUFFER_BIT,N.NEAREST);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(pe!==0||F.isRenderTargetTexture||Xe.has(F)){let gt=Xe.get(F),Ht=Xe.get(te);xe.bindFramebuffer(N.READ_FRAMEBUFFER,I),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,C);for(let Dn=0;Dn<Ve;Dn++)Ti?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.__webglTexture,pe,lt+Dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,pe),Ji?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,Ue,Ct+Dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ht.__webglTexture,Ue),pe!==0?N.blitFramebuffer($e,et,$e+qe,et+Oe,je,ct,je+qe,ct+Oe,N.COLOR_BUFFER_BIT,N.NEAREST):Ji?N.copyTexSubImage3D(Je,Ue,je,ct,Ct+Dn,$e,et,qe,Oe):N.copyTexSubImage2D(Je,Ue,je,ct,$e,et,qe,Oe);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ji?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Je,Ue,je,ct,Ct,qe,Oe,Ve,bt,Yt,xt.data):te.isCompressedArrayTexture?N.compressedTexSubImage3D(Je,Ue,je,ct,Ct,xt.width,xt.height,Ve,bt,xt.data):N.texSubImage3D(Je,Ue,je,ct,Ct,qe,Oe,Ve,bt,Yt,xt):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ue,je,ct,qe,Oe,bt,Yt,xt.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ue,je,ct,xt.width,xt.height,bt,xt.data):N.texSubImage2D(N.TEXTURE_2D,Ue,je,ct,qe,Oe,bt,Yt,xt);xe.pixelStorei(N.UNPACK_ROW_LENGTH,Zt),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,ji),xe.pixelStorei(N.UNPACK_SKIP_ROWS,qt),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,la),Ue===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&N.generateMipmap(Je),xe.unbindTexture()},this.initRenderTarget=function(F){Xe.get(F).__webglFramebuffer===void 0&&He.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?He.setTextureCube(F,0):F.isData3DTexture?He.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?He.setTexture2DArray(F,0):He.setTexture2D(F,0),xe.unbindTexture()},this.resetState=function(){P=0,k=0,V=null,xe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var _n=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Yr=(n,e,t)=>({value:new ne(n,e,t)}),ef=new Di(new Uint8Array([255,255,255,255]),1,1);ef.needsUpdate=!0;var tf={uT:{value:0},uRes:{value:new it(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new ot},uTop:{value:new ot},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Yr(.4,.8,.45),uSunC:Yr(.6,.6,.6),uSkyC:Yr(.5,.5,.5),uGndC:Yr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new Ye(0,-999,0,0))},uLampC:Yr(1,.72,.4),uSh:{value:ef},uShM:{value:new _t},uShOn:{value:0}},cs=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var Nt=tf;var xx="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var yx=()=>new Et({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},tf),side:Pt,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${xx}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${_n?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var $s=class{constructor(e){this.max=e;let t=this.geo=new Pr;t.setAttribute("position",new rn([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);for(let[i,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new Ar(new Float32Array(e*s),s);r.setUsage(Zc),t.setAttribute(i,r)}this.mesh=new Tt(t,yx()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(e,t,i,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(e,r*3),a.iB.array.set(t,r*3),a.iC.array.set(i,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(e,t,i,s){for(let r=0;r<e.length-(i?0:1);r++)this.line(e[r],e[(r+1)%e.length],t,s)}end(){this.geo.instanceCount=this.n;for(let e of["iA","iB","iC","iG"])this.geo.attributes[e].needsUpdate=!0}};var Lw=Tn(dl()),Iw=Tn(nf()),Pw=Tn(sf()),Dw=Tn(rf()),Fw=Tn(af()),Bw=Tn(of()),Nw=Tn(lf());var _l=n=>new ne(n[0],n[1],n[2]),Mn=(n,e,t,i)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new _t().makeBasis(o,c,new ne().crossVectors(o,c))};return new Cn().setFromRotationMatrix(s(_l(t),_l(i)).multiply(s(_l(n),_l(e)).transpose()))};function cf(n){let e=n.humanoid,t=y=>e.getNormalizedBoneNode(y),i=y=>e.getRawBoneNode(y),s=y=>y.getWorldPosition(new ne);n.scene.updateMatrixWorld(!0);let r={};for(let y of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[y]=s(i(y));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=t("hips").position.clone(),c={},l=(y,S,A)=>{c[y]=S;let T=t(y);T&&T.quaternion.copy(A?c[A].clone().invert().multiply(S):S)},d=[1,0,0],m=[0,1,0],f=[0,0,1],v=y=>y.map(S=>-S),x=(y,S,A)=>y.map((T,w)=>T+(S[w]-T)*A),E=(y,S)=>y.map((A,T)=>A-S[T]),_=(y,S)=>[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]];function h(y,S){l("hips",Mn(m,d,y.up,y.left)),l("spine",Mn(m,d,x(y.up,y.cu,.4),x(y.left,y.cl,.35)),"hips"),l("chest",Mn(m,d,x(y.up,y.cu,.8),x(y.left,y.cl,.7)),"spine"),l("upperChest",Mn(m,d,y.cu,y.cl),"chest");let A=_(y.hu,y.hf);l("neck",Mn(m,d,x(y.cu,y.hu,.5),x(y.cl,A,.5)),"upperChest"),l("head",Mn(m,d,y.hu,A),"neck");for(let[w,p,b]of[["left","L",1],["right","R",-1]]){let D=E(y["kn"+p],y["hi"+p]),u=E(y["an"+p],y["kn"+p]),g=y.left,M=v(m);l(w+"UpperLeg",Mn(M,d,D,g),"hips"),l(w+"LowerLeg",Mn(M,d,u,g),w+"UpperLeg"),l(w+"Foot",Mn(f,m,y["fw"+p],v(y["so"+p])),w+"LowerLeg"),l(w+"Toes",Mn(f,m,y["tw"+p],x(v(y["so"+p]),m,.2)),w+"Foot");let R=E(y["el"+p],y["sh"+p]),I=y["fd"+p],C=[b,0,0],P=[0,-b,0],k=_(R,I);Math.hypot(...k)<.04&&(k=_(R,y.cf));let V=Math.max(0,R[1]/.25+.2)*.45,G=E(y["sh"+p],y.che),q=G[0]*y.cf[0]+G[1]*y.cf[1]+G[2]*y.cf[2],$=x(x(y.cl.map(J=>J*b),y.cu,V-.06+(S.br||0)*.1),y.cf,q*3.2);l(w+"Shoulder",Mn(C,f,$,y.cf),"upperChest"),l(w+"UpperArm",Mn(C,P,R,k),w+"Shoulder"),l(w+"LowerArm",Mn(C,P,I,k),w+"UpperArm"),l(w+"Hand",c[w+"LowerArm"].clone(),w+"LowerArm");let O=S.open?.12:1;for(let J of["Index","Middle","Ring","Little"])for(let[j,ee]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let U=t(w+J+j);U&&U.rotation.set(0,0,-b*ee*O)}let B=t(w+"ThumbMetacarpal"),z=t(w+"ThumbProximal"),W=t(w+"ThumbDistal");B&&B.rotation.set(0,b*.35*O,-b*.25*O),z&&z.rotation.set(0,b*.55*O,0),W&&W.rotation.set(0,b*.6*O,0)}let T=((y.hiL[1]+y.hiR[1])/2-.07)*a+r.leftFoot.y;t("hips").position.set(o.x+y.pel[0]*a,o.y+T-r.leftUpperLeg.y,o.z+y.pel[2]*a)}return{N:t,RAW:i,wp:s,rest:r,legS:a,pose:h}}var hf=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};var _x=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],Mx=n=>n<.515?-.032+.025*(n-.101)/.414:-.007+.007*(n-.515)/.353,bx=(n,e)=>{let t=0;for(let[i,s,r,a,o,c]of _x){let l=Math.abs(e-i);l>180&&(l=360-l),t+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((n-r)/(n>r?a:o),2))}return t};var uf=(n,e,t)=>{if(e<.1||e>.63)return 0;let i=bx(e,Math.atan2(Math.abs(n)-.077,t-Mx(e))*180/Math.PI);return Math.max(-1,Math.min(1,(i-3)/(i>3?9:11)))*hf(.16,.26,e)*(1-hf(.56,.63,e))};var bh=Math.PI/2,Hn=(n,e,t)=>Math.max(e,Math.min(t,n)),hs=(n,e,t)=>(t=Hn((t-n)/(e-n),0,1),t*t*(3-2*t)),bl=(n,e)=>Math.exp(-n*n/(2*e*e)),yi=(n,e,t,i,s=1.4,r=0)=>(a,o)=>{let c=a-n[0],l=o-n[1],d=Math.hypot(c,l)||1e-9,m=e[0]-n[0],f=e[1]-n[1],v=Math.hypot(m,f),x=Math.acos(Hn((c*m+l*f)/(d*v),-1,1))*57.3;if(x>=i||d>=v*s)return[0,0,0];let E=Math.cos(x/i*bh)**2,_=E*(d<v?Math.sin(d/v*bh)**1.5:Math.cos((d-v)/(v*(s-1))*bh)**1.2)*t*.001;return[-c/d*_,-l/d*_,d<v?r*.001*E*Math.sin(d/v*Math.PI):0]},on=(n,e,t,i)=>(s,r)=>{let a=bl(s-n[0],e)*bl(r-n[1],t)*.001;return[i[0]*a,i[1]*a,(i[2]||0)*a]},zi=(...n)=>(e,t)=>{let i=[0,0,0];for(let s of n){let r=s(e,t);i[0]+=r[0],i[1]+=r[1],i[2]+=r[2]}return i},wx={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},Mi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],Ml=Mi.length,_i=Object.fromEntries(Mi.map((n,e)=>[n,e])),wh=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Sx=([n,e,t,i,s,r,a,o,c,l])=>{let d=Math.min(12.5,s*1e3),m=x=>1+s*1.6/Math.hypot(s-x[0],r-x[1]),f=[.06,e-.016],v=[.058,r+.002];return{frontM:yi([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:yi([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:zi(yi([.002,o-.02],[a+.01,o],5.2,42,1.55),on([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:zi(yi([.002,e-.012],[a*.55,o-.006],3.2,34,1.5),on([.004,e+.006],.006,.006,[0,0,.8])),palp:zi(on([n,e-i*.95],t*.75,i*.62,[0,2.2,0]),on([n,e+i*1.05],t*.8,i*.55,[0,-1.5,0])),orb:zi(on([n+.004,e-i-.014],.02,.0105,[-.3,3.6,1.6]),on([n,e-i*.95],t*.8,i*.6,[0,1.8,0]),on([n+t*1.15,e+.004],.01,.014,[-1.6,.2,.4]),on([c,l],.014,.008,[-.4,-1,0])),lev:on([n,e+i],t*.85,i*.55,[0,2.8,0]),zyg:zi(yi(f,[s,r],d*.62,40,m(f),1.2),on([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:zi(yi([.02,e-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),on([.01,1.409],.006,.007,[1,1.6,.3])),ris:yi(v,[s,r],d*.42,30,m([.058,r])),dep:yi([s+.012,r-.034],[s,r],d*.36,24,1.25),depL:yi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:zi(on([0,r-.02],.012,.008,[0,3.4,1]),on([0,r-.004],.01,.004,[0,1.3,.6])),oris:(x,E)=>{let _=1-hs(.012,.03,Math.hypot(x,(E-r)*1.6));return[-x*.3*_,-(E-r)*.18*_,1.6*.001*_*bl(x,.012)]},mass:zi(on([.052,r+.004],.01,.014,[1.3,.2,.6]),(x,E)=>{let _=(1-hs(.01,.022,Math.abs(x)))*bl(E-r,.007);return[0,-(E-r)*.38*_,-.4*.001*_]}),jaw:(x,E)=>{let _=hs(r-.002,r-.03,E)*(1-hs(.045,.07,Math.abs(x)));return[0,-6*.001*_,-1.2*.001*_]}}},Ax={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Tx(n,e){let t=1-Hn(n.mouth*1.6,0,1),i=Math.max(hs(.45,.95,n.ef),n.grit*.9),s=n.tire*(1-.6*i);e.fill(0);let r=(a,o)=>{e[_i[a]]=o};return r("mass",(.15*n.ef+.85*i)*(.35+.65*t)),r("corr",i*1.15+.25*n.tire*n.ef),r("proc",i*.7),r("palp",.12*n.ef+.26*i),r("orb",Math.max(.12*i,n.joy*.95)),r("ment",.45*i*t),r("oris",.3*i*t),r("jaw",Hn(n.mouth*(1.45+.35*n.tire)+n.joy*.42+n.wow*.45,0,1.2)),r("frontM",.55*s+.35*n.mouth*(1-i)+.8*n.wow),r("frontL",.35*n.joy+.9*n.wow),r("levL",.9*n.mouth*i),r("zyg",n.joy*1.1),r("lev",.6*n.wow),e}var qr=(n,e,t,i,s)=>Math.abs(n[e*3]-t)+Math.abs(n[e*3+1]-i)+Math.abs(n[e*3+2]-s)<9;function ff(n,e,t){let i=wx[n.id],s=Ax[n.id];if(!i)return null;let r=n.n,a=e.attributes.position.array,o=e.attributes.normal.array,c=e.attributes.shade.array,l=e.attributes.si.array,d=e.attributes.mb.array,m=e.attributes.ma.array,f=e.attributes.sway.array,v=[],x=[];for(let j=0;j<r;j++){if(l[j*4]!==5||f[j])continue;let ee=qr(c,j,255,210,200)?0:qr(c,j,220,211,220)?1:qr(c,j,255,255,255)?2:qr(c,j,200,154,154)?3:qr(c,j,240,232,232)?4:-1;ee>=0&&(v.push(j),x.push(ee))}let E=v.length;if(!E)return null;let _=(j,ee)=>n.lo[ee]+a[j*3+ee]/65535*(n.hi[ee]-n.lo[ee]),h=v.map(j=>_(j,0)),y=v.map(j=>_(j,1)),S=v.map(j=>_(j,2)),A=[];for(let j=0;j<E;j++)!x[j]&&S[j]>-.02&&o[v[j]*3+2]>20&&A.push(j);let T=(j,ee)=>{let U=0,ce=0;for(let re of A){let Y=(h[re]-j)**2+(y[re]-ee)**2+4e-6,le=1/(Y*Y);U+=le*S[re],ce+=le}return U/ce},w=.004,p=Sx(i),b=Mi.map(()=>[]);for(let j=0;j<E;j++){let ee=h[j],U=y[j],ce=S[j];if(ce<-.045||x[j]===4)continue;let re=hs(-.045,-.01,ce),Y=null,le=0;Mi.forEach((Z,ae)=>{if(!(x[j]===1&&Z!=="palp"&&Z!=="orb"&&Z!=="lev"))for(let me of[1,-1]){let Me=hs(-.004,.004,me*ee)*re;if(!Me)continue;let ve=p[Z](me*ee,U),Pe=ve[0]*me*Me*wh[ae],Ce=ve[1]*Me*wh[ae];Math.abs(Pe)+Math.abs(Ce)+Math.abs(ve[2])<2e-5||(Y===null&&(Y=ce>0?(T(ee+w,U)-T(ee-w,U))/(2*w):0,le=ce>0?(T(ee,U+w)-T(ee,U-w))/(2*w):0),b[ae].push(j,me>0?0:1,Pe,Ce,ve[2]*Me*wh[ae]+Hn(Y,-1.5,1.5)*Pe+Hn(le,-1.5,1.5)*Ce))}})}let D=b.map(j=>Float32Array.from(j)),u=new Float32Array(E*3),g=new Float32Array(E*3);v.forEach((j,ee)=>{for(let U=0;U<3;U++)u[ee*3+U]=d[j*3+U]/127*n.mo,g[ee*3+U]=m[j*3+U]/127*n.mo});let M=new t(new Float32Array(r*3),3);M.setUsage(35048),e.setAttribute("mb",M);let R=[];{let j=v[0],ee=j;for(let U of v)U>ee+40&&(R.push([j*3,(ee-j+1)*3]),j=U),ee=U;R.push([j*3,(ee-j+1)*3])}let I=new Float32Array(Ml),C=new Float32Array(Ml),P=new Float32Array(E*3),k={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(i[3]/.014)**1.5),G=Mi.map(j=>(s.g[j]||1)*(j==="palp"?V:1)),q=Mi.map(j=>s.r[j]||0),$=Mi.map(j=>s.lr&&s.lr[j]||[1,1]),O=s.r.close||0,B=Mi.map(j=>s.e&&s.e[j]||0),z=r*7%10,W=0,J=(j,ee)=>{P.fill(0);let U=[0,0],ce=1-W;for(let le=0;le<2;le++)U[le]=Hn(O*ce+j[_i.orb]*.42+j[_i.palp]*.22-j[_i.lev]*.15,-.12,1)*(1-ee)+ee;let re=j[_i.jaw]*.84;for(let le=0;le<E;le++){let Z=h[le]>0?U[0]:U[1];for(let ae=0;ae<3;ae++)P[le*3+ae]=u[le*3+ae]*Z+g[le*3+ae]*re;x[le]===4&&(P[le*3+2]=-.0024-.0016*Math.max(0,Z))}for(let le=0;le<Ml;le++){let Z=j[le];if(Z<.004)continue;let ae=D[le],me=Math.min(1.5,Z*$[le][0]),Me=Math.min(1.5,Z*$[le][1]);for(let ve=0;ve<ae.length;ve+=5){let Pe=ae[ve]*3,Ce=ae[ve+1]?Me:me;P[Pe]+=ae[ve+2]*Ce,P[Pe+1]+=ae[ve+3]*Ce,P[Pe+2]+=ae[ve+4]*Ce}}let Y=M.array;for(let le=0;le<E;le++){let Z=v[le]*3;Y[Z]=P[le*3],Y[Z+1]=P[le*3+1],Y[Z+2]=P[le*3+2]}M.clearUpdateRanges();for(let[le,Z]of R)M.addUpdateRange(le,Z);M.needsUpdate=!0};return{now:C,count:E,names:Mi,write:J,drive(j,ee){for(let ce in k)k[ce]=Hn(j[ce]||0,0,1);Tx(k,I),z+=ee,W+=(Hn(k.ef*1.3+k.joy+k.grit+k.wow,0,1)-W)*(ee>0?Math.min(1,ee*4):1);let U=1+.07*Math.sin(z*31)*k.ef;for(let ce=0;ce<Ml;ce++){let re=Hn((I[ce]*G[ce]+B[ce]*k.ef)*1.2*(ce===_i.mass||ce===_i.palp?U:1)+q[ce]*(1-.6*W)*(ce===_i.zyg?1-k.ef:1),0,1.4),Y=re>C[ce];C[ce]+=(re-C[ce])*(ee>0?Math.min(1,ee*(ce===_i.jaw?22:Y?12:4)):1)}J(C,Hn(j.blink||0,0,1))}}}var ii=["hips","spine","chest","upperChest","neck","head"];for(let n of["left","right"])for(let e of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])ii.push(n+e);var wl=ii.length,Hi={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let n of["left","right"]){Hi[n+"Shoulder"]="upperChest",Hi[n+"UpperLeg"]="hips";for(let[e,t]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Hi[n+e]=n+t}function Ex(n){let e={},t=new mn;for(let s of ii){let r=e[s]=new mn,a=n[s],o=Hi[s]?n[Hi[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(Hi[s]?e[Hi[s]]:t).add(r)}let i=cf({scene:t,humanoid:{getNormalizedBoneNode:s=>e[s]||null,getRawBoneNode:s=>e[s]}});return(s,r,a)=>{i.pose(s,r),t.updateMatrixWorld(!0),ii.forEach((o,c)=>{let l=e[o].matrixWorld.elements,d=n[o],m=c*12;for(let f=0;f<3;f++){let v=l[f],x=l[4+f],E=l[8+f];a[m+f*4]=v,a[m+f*4+1]=x,a[m+f*4+2]=E,a[m+f*4+3]=l[12+f]-(v*d[0]+x*d[1]+E*d[2])}})}}var Ah=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${wl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,df=Ah+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Rx=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,pf=Rx+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Cx=Ah+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",Lx="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Ix={uKey:{value:new ne(-.38,.66,.65)},uKeyC:{value:new ne(.86,.8,.8)},uAmb:{value:new ne(.2,.2,.27)},uRim:{value:new ne(.1,.12,.3)},uFog:{value:0},uFogC:{value:new ne},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new _t},uSd:{value:null},uSdM:{value:new _t}},Px=["haru","mio","tou"];function Dx(n,e){let t=e.n,i=new Int8Array(t*4),s=n.attributes.position.array,r=n.attributes.normal.array,a=n.attributes.si.array,o=n.attributes.sw.array,c=n.attributes.sway.array,l=n.attributes.glow.array,d=v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),m=(v,x,E,_)=>d(1-Math.abs(v-x)/(v<x?E:_)),f=e.joints;for(let v=0;v<t;v++){if(c[v]||l[v]>50)continue;let x=e.lo[1]+s[v*3+1]/65535*(e.hi[1]-e.lo[1]),E=r[v*3+2]/127;["left","right"].forEach((_,h)=>{let y=ii.indexOf(_+"UpperLeg"),S=y+1,A=0;for(let g=0;g<4;g++)(a[v*4+g]===y||a[v*4+g]===S)&&(A+=o[v*4+g]/255);if(A<.3)return;let T=e.lo[0]+s[v*3]/65535*(e.hi[0]-e.lo[0]),w=e.lo[2]+s[v*3+2]/65535*(e.hi[2]-e.lo[2]);i[v*4+3]=Math.round(Px.includes(e.id)?0:uf(T,x,w)*127);let p=f[_+"UpperLeg"][1],b=f[_+"LowerLeg"][1],D=f[_+"Foot"][1];[g=>m((p-g)/(p-b),.52,.42,.4)*d(E*.9+.45),g=>m((p-g)/(p-b),.6,.28,.34)*d(-E*.9+.35),g=>m((b-g)/(b-D),.27,.22,.42)*d(-E*.8+.5)].forEach((g,M)=>{let R=g(x)*A;R>i[v*4+1]/127&&(i[v*4]=h*4+M,i[v*4+1]=Math.round(Math.min(1,R)*127),i[v*4+2]=Math.round(Math.max(-1,Math.min(1,(g(x+.01)-g(x-.01))/.02*A/20))*127))})})}return i}function Fx(n,e){let t=e.n,i=new Int8Array(t*2),s=w=>n.attributes[w].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),d=s("sway"),m=s("glow"),f=w=>(w=Math.max(0,Math.min(1,w)),w*w*(3-2*w)),v=globalThis.LightPeople&&globalThis.LightPeople.get(e.id,"wear");if(!v)return i;let x=(w,p)=>e.lo[p]+r[w*3+p]/65535*(e.hi[p]-e.lo[p]),E=w=>l[w*3]<<16|l[w*3+1]<<8|l[w*3+2],_=new Uint8Array(t),h=new Map;for(let w=0;w<t;w++){let p=0;for(let M=1;M<4;M++)c[w*4+M]>c[w*4+p]&&(p=M);let b=_[w]=o[w*4+p],D=x(w,1);if(d[w]||m[w]||l[w*3]>250&&l[w*3+1]<216)continue;let u=E(w),g=h.get(u)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(u,g),b===3&&g.chest++,g.y1=Math.max(g.y1,D),D>.3&&D<.5&&g.shin++,D>.3&&(g.y0=Math.min(g.y0,D)),b>5&&b<9&&(g.x1=Math.max(g.x1,Math.abs(x(w,0))))}let y=[...h.entries()].sort((w,p)=>p[1].chest-w[1].chest)[0];if(!y)return i;let S=y[1],A=w=>w>5&&w<9||w>13&&w<17,T=w=>w===10||w===11||w===18||w===19;for(let w=0;w<t;w++){let p=h.get(E(w)),b=_[w];if(!p||d[w]||m[w])continue;let D=x(w,0),u=x(w,1),g=a[w*3+2]/127,M=E(w)===y[0],R=0,I=0;if(A(b)){let C=Math.max(0,Math.min(1,(Math.abs(D)-.17)/(S.x1-.17)));R=(S.x1>.42?Math.sin(Math.PI*C):C)*v.top,I=D>0?1:-1}else if(M&&b<4)R=(.3+.7*f((1.15-u)/.32))*f((1.34-u)/.1)*(1-f(g*2)*f((u-.95)/.08))*v.top;else if(p.y1>.8&&(!M||S.shin>9)&&(T(b)||b===0)&&u>.03){let C=p.shin>9?.1:p.y0;R=(p.shin>9?.55:.25+.75*f((.8-u)/Math.max(.05,.8-C)))*f((.74-u)/.14)*f((u-.08)/.1)*v.leg,I=.5}i[w*2]=Math.round(Math.min(1,R)*127),i[w*2+1]=Math.round(I*127)}return i}var Sh={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function mf(n,e){let t={},i=null;async function s(c,l,d){let m=await fetch(c);if(!m.ok)throw new Error("lite.bin "+m.status);let f=new Uint8Array(await m.arrayBuffer());f[0]===31&&f[1]===139&&(f=new Uint8Array(await new Response(new Blob([f]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let v=new DataView(f.buffer),x=v.getUint32(0,!0),E=JSON.parse(new TextDecoder().decode(f.subarray(4,4+x))),_=4+x;for(let h of E){let y=f.slice(_+h.at,_+h.at+h.bin).buffer,S=0,A=(R,I)=>{let C=new R(y,S,I);return S+=C.byteLength,C},T=new Xt,w=h.n,p=(R,I,C,P)=>T.setAttribute(R,new Lt(I,C,P)),b=A(Uint16Array,h.ni);T.setIndex(new Lt(b,1)),p("position",A(Uint16Array,w*3),3,!0),p("uv",A(Uint16Array,w*2),2,!0),p("normal",A(Int8Array,w*3),3,!0);let D=A(Int8Array,w*12);["mb","ma","mh","ms"].forEach((R,I)=>{let C=new Int8Array(w*3);for(let P=0;P<w;P++)for(let k=0;k<3;k++)C[P*3+k]=D[P*12+I*3+k];p(R,C,3,!0)}),p("sway",A(Uint8Array,w),1,!0),p("shade",A(Uint8Array,w*3),3,!0),p("line",A(Uint8Array,w*3),3,!0),p("glow",A(Uint8Array,w),1,!0),p("si",A(Uint8Array,w*4),4,!1),p("sw",A(Uint8Array,w*4),4,!0),T.setAttribute("mu",new Lt(Dx(T,h),4,!0)),T.setAttribute("fl",new Lt(Fx(T,h),2,!0));let u=ff(h,T,Lt),g=await createImageBitmap(new Blob([f.slice(_+h.at+h.bin,_+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),M=new Wt(g);M.flipY=!1,M.colorSpace=yn,M.anisotropy=4,M.generateMipmaps=!0,M.minFilter=xi,M.needsUpdate=!0,t[l||h.id]={h,g:T,t:M,face:u},i=i||Ex(h.joints),d&&d(Object.keys(t).length/E.length)}return E}let r=await s(n,"",e),a=Ah+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,d){let m=Object.assign({},c.U,{uK:{value:l},uLn:{value:d}});return new Et({uniforms:m,vertexShader:a,fragmentShader:o,side:d?It:Pt})},has:c=>!!t[c],add:(c,l)=>s(c,l),drop(c){let l=t[c];l&&(l.g.dispose(),l.t.dispose(),delete t[c])},make(c){let{h:l,g:d,t:m,face:f}=t[c],v=l.id,x=globalThis.LightPeople?globalThis.LightPeople.shaper(v,ii,Hi,l.joints,l.h):null,E=Array.from({length:wl*3},()=>new Ye),_=new Float32Array(wl*12),h=Array.from({length:4},()=>new Ye(0,0,0,.112)),y=[new Ye,new Ye],S=(P,k)=>{let V=ii.indexOf(P)*12,G=l.joints[P],q=_,$=O=>q[V+O*4]*G[0]+q[V+O*4+1]*G[1]+q[V+O*4+2]*G[2]+q[V+O*4+3];k.x=$(0),k.y=$(1),k.z=$(2)},A=Object.assign({map:{value:m},uB:{value:E},uLo:{value:new ne(...l.lo)},uSz:{value:new ne(...l.hi.map((P,k)=>P-l.lo[k]))},uSw:{value:new ne},uAt:{value:new ne},uGr:{value:0},uWf:{value:0},uLm:{value:new ne},uMo:{value:new Ye},uSm:{value:new ne},uCm:{value:new ne},uCt:{value:new ne},uMu:{value:Array.from({length:8},()=>new Ye(0,0,0,0))},uTeam:{value:new ne(1,1,1)},uFlu:{value:new Ye(...Sh[v]||Sh.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new Ye},uSoft:{value:l.soft||0},uMir:{value:new ne},uLg:{value:h},uFw:{value:new Ye(0,1,0,0)},uFa:{value:new ne},uTo:{value:y}},Ix),T=P=>new Et(Object.assign({uniforms:A},P)),w=new sn,p=new Xt;for(let P in d.attributes)p.setAttribute(P,d.attributes[P]);p.setIndex(d.index),p.setDrawRange(0,l.nl);let b=new Tt(d,T({vertexShader:df,fragmentShader:pf,side:Pt})),D=new Tt(p,T({vertexShader:Cx,fragmentShader:Lx,side:It}));for(let P of[b,D])P.frustumCulled=!1,w.add(P);b.renderOrder=1,D.renderOrder=2;let u=new Tt(d,T({vertexShader:df,fragmentShader:pf,side:Pt,defines:{MIR:1},depthWrite:!1,depthFunc:zs,blending:mo,blendSrc:yo,blendDst:xo,blendSrcAlpha:go,blendDstAlpha:vo}));u.frustumCulled=!1,u.renderOrder=.5,u.visible=!1,w.add(u);let g=new ne,M=new ne,R=new ne,I=null,C=0;return{id:v,G:w,body:b,mir:u,face:f,h:l.h*(x?globalThis.LightPeople.legs(v,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:D,U:A,bone:(P,k)=>{let V=ii.indexOf(P)*12,G=l.joints[P],q=_,$=O=>(q[V+O*4]*G[0]+q[V+O*4+1]*G[1]+q[V+O*4+2]*G[2]+q[V+O*4+3])*l.h;return(k||new ne).set($(0),$(1),$(2)).add(A.uAt.value)},set(P,k,V){let G=V.weight;{let W=Sh[v];if(W){let J=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*W[4];A.uFlk.value+=(J-A.uFlk.value)*Math.min(1,(V.dt||0)/W[5])}}i(P,{open:!1,br:(V.br||0)-.3+(G&&G.br||0)},_),x&&x(_);for(let W=0;W<wl*3;W++)E[W].fromArray(_,W*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((W,J)=>S(W,h[J])),S("spine",y[0]),S("upperChest",y[1]),A.uAt.value.set(k[0],k[1],k[2]);{let W=V.bb||0,J=V.ex||0;A.uBr.value.set(.009*W,.02*W,.0042*W-.003*J,.0035*W)}if(f?(A.uMo.value.set(1,0,0,0),V.near===!1?f.skip=1:(f.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},f.skip?0:Math.min(.05,V.dt||0)),f.skip=0)):A.uMo.value.set((V.blink||0)*l.mo,(V.mouth||0)*l.mo,(V.smile||0)*l.mo,(V.fight||0)*l.mo),G){A.uSm.value.fromArray(G.hair.out[0]),A.uSw.value.fromArray(G.hair.out[1]),A.uCm.value.fromArray(G.cloth.out[0]),A.uCt.value.fromArray(G.cloth.out[1]),G.mu.forEach((W,J)=>A.uMu.value[J].fromArray(W)),A.uFw.value.fromArray(G.flow),A.uFa.value.fromArray(G.flap);return}let q=Math.min(.05,V.dt||0),$=P.pel[1];if(I!=null&&q){let W=($-I)/q;R.set(0,-(W-C)*.012,0),C+=(W-C)*Math.min(1,q*20)}else R.set(0,0,0);I=$,R.y=Math.max(-.12,Math.min(.12,R.y-C*.05));let O=V.wind||[0,0,0];R.x+=O[0],R.y+=O[1],R.z+=O[2],M.addScaledVector(R.sub(g).multiplyScalar(130).addScaledVector(M,-12),q),g.addScaledVector(M,q),g.length()>.6&&g.setLength(.6),A.uSw.value.copy(g),A.uSm.value.copy(g).multiplyScalar(.39),A.uSm.value.y-=.03*Math.hypot(g.x,g.z),A.uSw.value.y-=.12*Math.hypot(g.x,g.z),A.uCm.value.copy(A.uSm.value),A.uCt.value.copy(A.uSw.value)}}}}}var Uw=Tn(Qr()),Ow=Tn(gf()),zw=Tn(vf());var Bx=[[0,"frontM","\u307E\u3086\u306E\u5185\u304C\u308F\u3092\u4E0A\u3052\u308B","\u524D\u982D\u7B4B\uFF08\u5185\u304C\u308F\uFF09","\u5FC3\u914D\u3001\u3055\u3073\u3057\u3055","1"],[1,"frontL","\u307E\u3086\u306E\u5916\u304C\u308F\u3092\u4E0A\u3052\u308B","\u524D\u982D\u7B4B\uFF08\u5916\u304C\u308F\uFF09","\u304A\u3069\u308D\u304D","2"],[2,"corr","\u307E\u3086\u3092\u5BC4\u305B\u308B","\u76BA\u7709\u7B4B","\u96C6\u4E2D\u3001\u6012\u308A\u3001\u75DB\u307F","4"],[3,"proc","\u307E\u3086\u306E\u9593\u3092\u4E0B\u3052\u308B","\u9F3B\u6839\u7B4B","\u306B\u3089\u3080","4\u30FB9"],[4,"lev","\u76EE\u3092\u898B\u3072\u3089\u304F","\u4E0A\u307E\u3076\u305F\u3092\u4E0A\u3052\u308B\u7B4B","\u304A\u3069\u308D\u304D\u3001\u6C17\u3065\u304D","5"],[5,"palp","\u307E\u3076\u305F\u306B\u529B\u3092\u5165\u308C\u308B","\u773C\u8F2A\u7B4B\uFF08\u307E\u3076\u305F\uFF09","\u76EE\u3092\u7D30\u3081\u308B","7"],[6,"orb","\u307B\u304A\u3092\u4E0A\u3052\u3066\u76EE\u3092\u7D30\u3081\u308B","\u773C\u8F2A\u7B4B\uFF08\u5916\u304C\u308F\uFF09","\u7B11\u3063\u305F\u76EE","6"],[7,"shut","\u76EE\u3092\u3068\u3058\u308B","\u773C\u8F2A\u7B4B\uFF08\u307E\u3070\u305F\u304D\uFF09","\u307E\u3070\u305F\u304D\u3001\u306D\u3080\u3044","43\u30FB45"],[8,"nas","\u9F3B\u306B\u3057\u308F\u3092\u5BC4\u305B\u308B","\u4E0A\u5507\u9F3B\u7FFC\u6319\u7B4B","\u3044\u3084\u306A\u6C17\u6301\u3061","9"],[9,"levL","\u4E0A\u304F\u3061\u3073\u308B\u3092\u4E0A\u3052\u308B","\u4E0A\u5507\u6319\u7B4B","\u6B6F\u3092\u898B\u305B\u308B","10"],[10,"zygm","\u4E0A\u304F\u3061\u3073\u308B\u306E\u6A2A\u3092\u5F15\u304F","\u5C0F\u982C\u9AA8\u7B4B","\u6CE3\u304D\u305D\u3046\u306A\u53E3","11"],[11,"zyg","\u53E3\u306E\u89D2\u3092\u5F15\u304D\u4E0A\u3052\u308B","\u5927\u982C\u9AA8\u7B4B","\u307B\u307B\u3048\u307F","12"],[12,"can","\u53E3\u306E\u89D2\u3060\u3051\u4E0A\u3052\u308B","\u53E3\u89D2\u6319\u7B4B","\u3044\u305F\u305A\u3089\u306A\u53E3","13"],[13,"bucc","\u53E3\u306E\u89D2\u3092\u6A2A\u3078\u304A\u3057\u3053\u3080","\u982C\u7B4B","\u304C\u307E\u3093\u3001\u3048\u304F\u307C","14"],[14,"dep","\u53E3\u306E\u89D2\u3092\u4E0B\u3052\u308B","\u53E3\u89D2\u4E0B\u5236\u7B4B","\u3055\u3073\u3057\u3055","15"],[15,"depL","\u4E0B\u304F\u3061\u3073\u308B\u3092\u4E0B\u3052\u308B","\u4E0B\u5507\u4E0B\u5236\u7B4B","\u4E0B\u306E\u6B6F\u3092\u898B\u305B\u308B","16"],[16,"ment","\u3042\u3054\u306E\u5148\u3092\u304A\u3057\u4E0A\u3052\u308B","\u304A\u3068\u304C\u3044\u7B4B","\u6CE3\u304F\u306E\u3092\u3053\u3089\u3048\u308B","17"],[17,"puck","\u53E3\u3092\u3059\u307C\u3081\u308B","\u53E3\u8F2A\u7B4B\uFF08\u3059\u307C\u3081\u308B\uFF09","\u3059\u306D\u308B\u3001\u8003\u3048\u308B","18"],[18,"ris","\u53E3\u3092\u6A2A\u306B\u5F15\u304F","\u7B11\u7B4B","\u3053\u308F\u3044\u3001\u5BD2\u3044","20"],[19,"press","\u304F\u3061\u3073\u308B\u3092\u7D50\u3076","\u53E3\u8F2A\u7B4B\uFF08\u3057\u3081\u308B\uFF09","\u8A00\u308F\u306A\u3044\u3067\u304A\u304F","23\u30FB24"],[20,"part","\u53E3\u3082\u3068\u3092\u3086\u308B\u3081\u308B","\u53E3\u8F2A\u7B4B\u306E\u529B\u3092\u306C\u304F","\u307B\u3063\u3068\u3059\u308B","25"],[21,"jaw","\u3042\u3054\u3092\u4E0B\u3052\u308B","\u984E\u4E8C\u8179\u7B4B\u306A\u3069","\u53E3\u3092\u3042\u3051\u308B","26\u30FB27"],[22,"mass","\u6B6F\u3092\u304B\u307F\u3057\u3081\u308B","\u54AC\u7B4B","\u529B\u3092\u51FA\u3059","31"],[23,"puff","\u307B\u304A\u3092\u3075\u304F\u3089\u307E\u305B\u308B","\u982C\u7B4B\uFF08\u3075\u304F\u3089\u3080\uFF09","\u3080\u304F\u308C\u308B","34"],[24,"eyeX","\u76EE\u3092\u6A2A\u3078\u52D5\u304B\u3059","\u5916\u76F4\u7B4B\u30FB\u5185\u76F4\u7B4B","\u76EE\u3092\u305D\u3089\u3059","61\u30FB62"],[25,"eyeU","\u76EE\u3092\u4E0A\u3078\u52D5\u304B\u3059","\u4E0A\u76F4\u7B4B","\u601D\u3044\u51FA\u3059","63"],[26,"eyeD","\u76EE\u3092\u4E0B\u3078\u52D5\u304B\u3059","\u4E0B\u76F4\u7B4B","\u3066\u308C\u308B","64"],[27,"pupL","\u77B3\u5B54\u304C\u5927\u304D\u304F\u306A\u308B","\u77B3\u5B54\u6563\u5927\u7B4B","\u597D\u304D\u306A\u7269\u3001\u6697\u3044\u6240\u3001\u3053\u308F\u3044",""],[28,"pupS","\u77B3\u5B54\u304C\u5C0F\u3055\u304F\u306A\u308B","\u77B3\u5B54\u62EC\u7D04\u7B4B","\u307E\u3076\u3057\u3044\u3001\u304A\u3069\u308D\u304D",""],[32,"neckX","\u9996\u3092\u307E\u308F\u3059","\u80F8\u9396\u4E73\u7A81\u7B4B","\u9854\u3092\u305D\u3089\u3059","51\u30FB52"],[33,"neckZ","\u9996\u3092\u304B\u305F\u3080\u3051\u308B","\u659C\u89D2\u7B4B","\u3075\u3057\u304E\u306B\u601D\u3046","55\u30FB56"],[34,"neckD","\u3046\u3064\u3080\u304F","\u9838\u9577\u7B4B","\u843D\u3061\u3053\u3080","54"],[35,"neckU","\u4E0A\u3092\u5411\u304F","\u677F\u72B6\u7B4B","\u307B\u3063\u3068\u3059\u308B","53"],[36,"neckF","\u9996\u3092\u524D\u3078\u51FA\u3059","\u80F8\u9396\u4E73\u7A81\u7B4B\uFF08\u4E21\u304C\u308F\uFF09","\u306E\u305E\u304F","57"],[40,"trap","\u80A9\u3092\u3059\u304F\u3081\u308B","\u50E7\u5E3D\u7B4B\uFF08\u4E0A\uFF09","\u5BD2\u3044\u3001\u3053\u308F\u3044",""],[41,"rhom","\u80A9\u3092\u5F8C\u308D\u3078\u5F15\u304F","\u83F1\u5F62\u7B4B\u30FB\u50E7\u5E3D\u7B4B\uFF08\u4E2D\uFF09","\u80F8\u3092\u306F\u308B",""],[42,"pecm","\u80A9\u3092\u524D\u3078\u4E38\u3081\u308B","\u5C0F\u80F8\u7B4B","\u3061\u3062\u3053\u307E\u308B",""],[43,"delF","\u8155\u3092\u524D\u3078\u4E0A\u3052\u308B","\u4E09\u89D2\u7B4B\uFF08\u524D\uFF09","\u624B\u3092\u306E\u3070\u3059",""],[44,"delS","\u8155\u3092\u6A2A\u3078\u4E0A\u3052\u308B","\u4E09\u89D2\u7B4B\uFF08\u6A2A\uFF09","\u5E83\u3052\u308B",""],[45,"delB","\u8155\u3092\u5F8C\u308D\u3078\u5F15\u304F","\u4E09\u89D2\u7B4B\uFF08\u5F8C\u308D\uFF09","\u8D70\u308B\u8155",""],[48,"bic","\u3072\u3058\u3092\u66F2\u3052\u308B","\u4E0A\u8155\u4E8C\u982D\u7B4B","",""],[49,"tri","\u3072\u3058\u3092\u306E\u3070\u3059","\u4E0A\u8155\u4E09\u982D\u7B4B","",""],[50,"fore","\u624B\u9996\u3092\u66F2\u3052\u308B","\u524D\u8155\u306E\u7B4B","",""],[51,"grip","\u624B\u3092\u306B\u304E\u308B","\u6307\u3092\u66F2\u3052\u308B\u7B4B","\u304C\u307E\u3093",""],[52,"spread","\u624B\u3092\u3072\u3089\u304F","\u6307\u3092\u306E\u3070\u3059\u7B4B","\u304A\u3069\u308D\u304D",""],[56,"back","\u80CC\u3059\u3058\u3092\u306E\u3070\u3059","\u810A\u67F1\u8D77\u7ACB\u7B4B","",""],[57,"abs","\u80CC\u4E2D\u3092\u4E38\u3081\u308B","\u8179\u76F4\u7B4B","",""],[58,"obl","\u4F53\u3092\u3072\u306D\u308B","\u8179\u659C\u7B4B","",""],[60,"dia","\u606F\u3092\u5438\u3046","\u6A2A\u9694\u819C","\u606F",""],[61,"rib","\u80F8\u3067\u5927\u304D\u304F\u606F\u3092\u3059\u308B","\u808B\u9593\u7B4B","\u606F\u304C\u4E0A\u304C\u308B",""],[62,"out","\u606F\u3092\u306F\u304F","\u8179\u6A2A\u7B4B","\u305F\u3081\u606F",""],[64,"glut","\u3057\u308A","\u5927\u81C0\u7B4B","",""],[65,"quad","\u524D\u3082\u3082","\u5927\u817F\u56DB\u982D\u7B4B","",""],[66,"ham","\u3082\u3082\u88CF","\u30CF\u30E0\u30B9\u30C8\u30EA\u30F3\u30B0\u30B9","",""],[67,"calf","\u3075\u304F\u3089\u306F\u304E","\u4E0B\u817F\u4E09\u982D\u7B4B","",""],[68,"shin","\u3059\u306D","\u524D\u811B\u9AA8\u7B4B","",""],[69,"psoas","\u8170\u306E\u524D","\u8178\u8170\u7B4B","",""],[72,"blush","\u307B\u304A\u304C\u8D64\u304F\u306A\u308B","\u8840\u306E\u3081\u3050\u308A","\u3066\u308C\u308B",""],[73,"shake","\u3075\u308B\u3048\u308B","","\u5BD2\u3044\u3001\u3053\u308F\u3044",""],[75,"glint","\u76EE\u306E\u5149\u304C\u3075\u3048\u308B","","\u3046\u308C\u3057\u3044\u3001\u5E0C\u671B",""],[76,"dull","\u76EE\u306E\u5149\u304C\u3078\u308B","","\u3064\u304B\u308C\u305F\u3001\u5FC3\u304C\u306F\u306A\u308C\u308B",""],[74,"tear","\u306A\u307F\u3060\u304C\u51FA\u308B","\u6D99\u817A","0.5\u307E\u3067\u306F\u76EE\u306B\u305F\u307E\u308A\u3001\u305D\u306E\u5148\u306F\u3001\u307B\u304A\u3092\u6D41\u308C\u308B",""]],Th=Bx.map(([n,e,t,i,s,r])=>({no:n,id:e,name:t,muscle:i,use:s,au:r})),er=80,xf=32,Ke=Object.fromEntries(Th.map(n=>[n.id,n.no]));var us=()=>({L:new Float32Array(er),R:new Float32Array(er)});var Ft=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),ln=(n,e,t)=>(t=Ft((t-n)/(e-n)),t*t*(3-2*t)),ht=(n,e)=>Math.exp(-n*n/(2*e*e)),Gi=.001,El=1.38627,Rl=-.02471,jr=64,Cl=.03,Qe=Object.fromEntries(Object.entries(Ke).filter(([,n])=>n<xf)),Kr=[Qe.frontM,Qe.frontL,Qe.corr,Qe.proc,Qe.palp,Qe.orb,Qe.nas,Qe.levL,Qe.zygm,Qe.zyg,Qe.can,Qe.bucc,Qe.dep,Qe.depL,Qe.ment,Qe.puck,Qe.ris,Qe.press,Qe.part,Qe.jaw,Qe.mass,Qe.puff],bi=Kr.length;function Nx(n){let{ex:e,ey:t,ew:i,eh:s,bi:r,bo:a,by:o,mx:c,my:l}=n,d=a-r,m=(h,y)=>y===2?1:ht(h-o,.01),f=h=>1-ln(r+d*.12,r+d*.78,h),v=h=>ln(r+d*.25,r+d*.8,h)*(1-ln(a,a+.012,h)*.5),x=(h,y,S=.0085)=>ht(h-c,S)*ht(y-l,S),E=(h,y)=>(1-ln(c*.9,c*1.9,h))*ht(y-l,.008),_=(h,y)=>ht(h-e,i*.8)*ht(y-(t-s),.006);return{frontM:(h,y,S)=>[0,8.8*m(y,S)*f(h),0],frontL:(h,y,S)=>[0,6.4*m(y,S)*v(h)+2.2*m(y,S)*f(h)*(S===2?1:.6),0],corr:(h,y,S)=>[-4.6*m(y,S)*f(h)*ln(.002,.014,h),-6.3*m(y,S)*f(h)+1*m(y,S)*v(h),.7*ht(h-.01,.006)*ht(y-o+.004,.007)],proc:(h,y,S)=>[0,-3.4*m(y,S)*f(h)-1.6*ht(h,.01)*ht(y-o+.01,.007),.5*ht(h,.006)*ht(y-t-.01,.006)],palp:(h,y,S)=>[0,S===2?-.6:3.6*_(h,y),0],orb:(h,y,S)=>{let A=ht(h-e-.002,.019)*ht(y-(t-s-.012),.01);return S===2?[0,-.9,0]:[-.5*A,5.2*_(h,y)+3.4*A,1.9*A]},nas:(h,y,S)=>[0,(S===2?-1.8*f(h):0)+3*ht(h-.01,.007)*ht(y-1.407,.01)+2.4*ht(h-c*.6,.007)*ht(y-l-.004,.005),.8*ht(h-.008,.005)*ht(y-1.425,.008)],levL:(h,y,S,A)=>[A[0]*.4,A[1]*.95+1.4*ht(h-.016,.009)*ht(y-l-.012,.008),A[2]*.6],zygm:(h,y)=>[1.6*x(h,y,.007),2.6*ht(h-c*.75,.006)*ht(y-l-.002,.006),0],zyg:(h,y)=>{let S=ht(h-c,.0072+.18*c)*ht(y-l,.0085),A=ht(h-.034,.013)*ht(y-1.402,.011);return[5.6*S+.8*A,5.2*S-.3*ht(h,c*.55)*ht(y-l,.007)+2.6*A,-.6*S+1.5*A]},can:(h,y)=>{let S=x(h,y,.0065);return[.6*S,4.8*S,0]},bucc:(h,y)=>{let S=x(h,y,.0065);return[2.6*S,.3*S,-1.6*S]},dep:(h,y)=>{let S=x(h,y,.008);return[1*S,-5.8*S+1*ht(h,c*.55)*ht(y-l,.007),0]},depL:(h,y,S,A,T)=>[T[0]*.3,T[1]*.45,T[2]*.45],ment:(h,y)=>[0,2.8*ht(h,.013)*ht(y-l+.012,.008)+1.9*ht(h,c*.6)*ht(y-l+.001,.0045),1*ht(h,.01)*ht(y-l+.012,.007)],puck:(h,y)=>{let S=E(h,y);return[-h*1e3*.42*S,-(y-l)*1e3*.1*S,3*S]},ris:(h,y)=>{let S=x(h,y,.0085);return[5.4*S,-.4*S,-.8*S]},press:(h,y)=>{let S=E(h,y);return[-h*1e3*.05*S,-(y-l)*1e3*.42*S,-1*S]},part:(h,y,S,A,T)=>[0,A[1]*.26+T[1]*.2,T[2]*.2],jaw:(h,y,S,A,T)=>{let w=ln(l-.004,l-.028,y)*(1-ln(.04,.068,h));return[T[0]*.35+A[0]*.2,Math.min(T[1]*1.12,-7*w)+A[1]*.22,T[2]*.95-.9*w]},mass:(h,y)=>{let S=ht(h-.052,.01)*ht(y-l-.004,.013),A=E(h,y);return[1.1*S,-(y-l)*1e3*.25*A,.6*S]},puff:(h,y)=>{let S=ht(h-.036,.018)*ht(y-l-.007,.017);return[3.4*S,.4*S,3*S]}}}var Ll=(n,e,t,i,s)=>Math.abs(n.getX(e)*255-t)+Math.abs(n.getY(e)*255-i)+Math.abs(n.getZ(e)*255-s)<9,Jr=(n,e,t,i)=>n.includes(e)?n.replaceAll(e,t):(console.warn("muscle/skin.js: \u898B\u3064\u304B\u3089\u306A\u3044\u6240",i),n);function yf(n){let e=[];n.root.traverse(ie=>{ie.isMesh&&ie.geometry.attributes.mb&&/uniform vec4 uMo/.test(ie.material.vertexShader||"")&&e.push(ie)});let t=e.find(ie=>/vec3 mime\(\)/.test(ie.material.vertexShader)&&!ie.material.transparent),i=t&&t.material.uniforms;if(!i||!i.uHead)return null;let s=i.uHead.value,r=i.uLo.value,a=i.uSz.value,o=i.uAtF.value,c=t.geometry.attributes,l=[],d=new Map,m=(ie,Le)=>{let N=ie.position.array,he=Le*3;return`${N[he]},${N[he+1]},${N[he+2]},${ie.glow.array[Le]},${ie.shade.array[he+1]}`},f=(ie,Le)=>{if(Math.round(ie.si.getX(Le))!==5||ie.sway.getX(Le)>.004)return-1;let N=Ll(ie.shade,Le,240,176,164)?0:Ll(ie.shade,Le,255,255,255)?1:Ll(ie.shade,Le,220,211,220)?3:Ll(ie.shade,Le,200,154,154)?4:-1;if(N<0)return-1;let he=(r.z+ie.position.getZ(Le)*a.z-Rl)/s+Rl,De=(r.y+ie.position.getY(Le)*a.y-El)/s+El;return he<-.045||De<1.335?-1:N===1&&De>1.468?2:N},v=ie=>{let Le=ie.position.count,N=new Float32Array(Le).fill(-1);for(let he=0;he<Le;he++){let De=f(ie,he);if(De<0)continue;let Ne=m(ie,he),xe=d.get(Ne);if(xe===void 0){xe=l.length,d.set(Ne,xe);let st=Xe=>[Xe.getX(he)*Cl/s,Xe.getY(he)*Cl/s,Xe.getZ(he)*Cl/s];l.push({k:De,x:(r.x+ie.position.getX(he)*a.x)/s,y:(r.y+ie.position.getY(he)*a.y-El)/s+El,z:(r.z+ie.position.getZ(he)*a.z-Rl)/s+Rl,b:st(ie.mb),a:st(ie.ma),nz:ie.normal.getZ(he)})}N[he]=xe}return N},x=new Map;for(let ie of e)x.has(ie.geometry)||x.set(ie.geometry,v(ie.geometry.attributes));for(let[ie,Le]of x)ie.setAttribute("fid",new Lt(Le,1));let E=(ie,Le=()=>!0)=>l.filter(N=>N.k===ie&&N.x>.004&&Le(N)),_=(ie,Le)=>[Math.min(...ie.map(N=>N[Le])),Math.max(...ie.map(N=>N[Le]))],h=E(3),y=E(2),[S,A]=_(h,"x"),[T,w]=_(h,"y"),[p,b]=_(y,"x"),D=y.filter(ie=>ie.x<p+(b-p)*.7),u=E(0,ie=>Math.abs(ie.y-o.x)<.006&&Math.abs(ie.a[1])<.0022&&ie.a[0]>.0018),g=u.length?u.reduce((ie,Le)=>ie+Le.x,0)/u.length:.015,M={ex:(S+A)/2,ew:(A-S)/2,ey:(T+w)/2,eh:(w-T)/2,bi:p,bo:b,by:D.reduce((ie,Le)=>ie+Le.y,0)/D.length,mx:g,my:o.x+6e-4},R=Nx(M),I=l.filter(ie=>ie.k===0&&ie.z>-.02&&ie.nz>.15),C=(ie,Le)=>{let N=0,he=0;for(let De of I){let Ne=(De.x-ie)**2+(De.y-Le)**2+9e-6,xe=1/(Ne*Ne);N+=xe*De.z,he+=xe}return N/he},P=.005,k=l.length,V=new Float32Array(k*bi*3),G=new Float32Array(k),q=new Uint8Array(k),$=new Float32Array(k*3),O=new Float32Array(k*3),B=new Float32Array(k),z=(i.uSeam.value.x||M.ey-.0116)-.0024;l.forEach((ie,Le)=>{let N=Math.abs(ie.x),he=ie.x<0?-1:1,De=ln(-.045,-.005,ie.z),Ne=ie.k===0||ie.k===4;q[Le]=he<0?1:0,G[Le]=.5*(1-ln(0,.004,N));let xe=Ne&&ie.a[1]>0?ie.a.map((se,Ee)=>se*(Ee?1:he)/Gi):[0,0,0],st=Ne&&ie.a[1]<0?ie.a.map((se,Ee)=>se*(Ee?1:he)/Gi):[0,0,0];if(Ne&&Math.abs(ie.a[1])<.0022)for(let se=0;se<3;se++)st[se]=ie.a[se]*(se?1:he)/Gi;let Xe=0,He=0;ie.z>.005&&ie.k!==3&&(Xe=Ft((C(N+P,ie.y)-C(N-P,ie.y))/(2*P),-1.4,1.4),He=Ft((C(N,ie.y+P)-C(N,ie.y-P))/(2*P),-1.2,1.2)),Kr.forEach((se,Ee)=>{if(ie.k===3)return;let ye=Object.keys(Qe).find(oe=>Qe[oe]===se);if(ie.k===1&&ye!=="palp"&&ye!=="orb")return;let Fe=R[ye](N,ie.y,ie.k,xe,st),K=(Le*bi+Ee)*3,Q=ie.k!==4&&!["jaw","depL","levL","part"].includes(ye);V[K]=Fe[0]*Gi*De,V[K+1]=Fe[1]*Gi*De,V[K+2]=(Fe[2]*Gi+(Q?Xe*Fe[0]*Gi+He*Fe[1]*Gi:0))*De});let H=ie.b[1]<=0?$:O;for(let se=0;se<3;se++)H[Le*3+se]=ie.b[se];let L=(N-M.ex)/M.ew;B[Le]=ie.k===0||ie.k===1?Math.max(0,1-L*L*.9)*(ie.b[1]<-.001?Ft(-ie.b[1]/.012):ie.k===1?1:ie.y<z+.006?ln(z-.014,z-.001,ie.y):0):0});let W=Math.ceil(k/jr),J=new Float32Array(jr*W*4),j=new Di(J,jr,W,xn,an);j.magFilter=j.minFilter=At,j.needsUpdate=!0;let ee={uFmT:{value:j},uFmLid:{value:0},uFmArc:{value:new it},uFmGap:{value:new ne},uFmFur:{value:new Ye},uFmSm:{value:new Ye},uFmTear:{value:new ne},uFmIris:{value:new ne},uFmSee:{value:0},uFmHeat:{value:new ot("#ff5a3c")}},U=`attribute float fid;uniform highp sampler2D uFmT;uniform float uFmLid;vec4 mus4(){if(fid<0.)return vec4(0.);int i=int(fid+.5);return texelFetch(uFmT,ivec2(i%${jr},i/${jr}),0);}
`,ce="(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)",re="(uLo.x+position.x*uSz.x<0.?uFmLid:uMo.x)";for(let ie of e){let Le=ie.material,N=Le.vertexShader,he=Le.fragmentShader,De=/vec3 mime\(\)/.test(N),Ne=ie===t||De&&ie.material.transparent;if(N=Jr(N,ce,"mus4().xyz","\u9854\u306E\u70B9"),De&&(N=N.replace(/vec3 mime\(\)\{/,`vec3 mime(){return vec3(0.);}
vec3 mimeOld(){`),N=Jr(N,"smoothstep(.021,.029,uMo.x)",`smoothstep(.021,.029,${re})`,"\u76EE\u306E\u7389"),N=N.replace(/float k=max\(uMo\.z,uMo\.y\)\/\.03/,"float k=uFmGap.y").replace(/vMo=vec3\(o\.x,k,[^;]*;/,"vMo=vec3(o.x,k,o.y-uFmGap.x+x2*uFmGap.z);"),N="uniform vec3 uFmGap;varying float vHot;"+N.replace(/void main\(\)\{/,"void main(){vHot=mus4().w;")),Le.vertexShader=U+N,Ne){he=Jr(he,"vec3 b=t.rgb,","vec3 b=vGw>.1&&vGw<.14?wet(iris(t.rgb)):vGw>.04&&vGw<.055?wet(t.rgb):t.rgb,","\u77B3"),he=he.replace(/void main\(\)\{/,Ux(M)+"void main(){"),he=he.replace(/void main\(\)\{/,`float lidM(){return vH.x<0.?uFmLid:uMo.x;}
void main(){`);let xe=he.indexOf("void main(){");he=he.slice(0,xe)+he.slice(xe).replaceAll("uMo.x","lidM()"),he=Jr(he,"lidM()/.03)+.0010)discard","lidM()/.03)+.0010+(vH.x<0.?uFmArc.y:uFmArc.x)*max(0.,1.-u*u*.9))discard","\u307E\u3076\u305F\u306E\u7DDA"),he=Jr(he,"vec2 q=vec2(a-uChkS.x",kx(M)+"vec2 q=vec2(a-uChkS.x","\u3057\u308F"),he="uniform float uFmLid,uFmSee;uniform vec2 uFmArc;uniform vec4 uFmFur,uFmSm;uniform vec3 uFmHeat,uFmTear,uFmIris;varying float vHot;"+he,he=he.replace(/gl_FragColor=vec4\(fogged\(clamp\(c,0\.,1\.\),vP\),1\.\);/,"if(uFmSee>.01&&eye<.5)c=mix(c,mix(c*uFmHeat*1.25,uFmHeat,.35),uFmSee*.62*smoothstep(.04,1.,vHot));$&")}else{let xe=he.indexOf("void main(){");he=he.slice(0,xe).replace("uniform vec4 uMo;","uniform vec4 uMo;uniform float uFmLid;")+he.slice(xe).replaceAll("uMo.x","(vH.x<0.?uFmLid:uMo.x)")}Le.fragmentShader=he,Object.assign(Le.uniforms,ee),Le.needsUpdate=!0}let Y=ie=>{let Le=0,N=9;return l.forEach((he,De)=>{if(he.k!==4&&he.k!==0||he.a[1]<.003||Math.abs(he.y-le)>.012||he.z<.055)return;let Ne=he.y-le+Math.max(0,Math.abs(he.x-ie)-.0012)*6;Ne<N&&(N=Ne,Le=De)}),Le},le=o.x,Z=Y(0),ae=Y(g*.68),me=new Float32Array(bi*2),Me=Kr.map(ie=>(ie===Qe.jaw||ie===Qe.part,1)),ve=[0,0],Pe={marks:M,points:k,V:ee,move(ie,Le={}){let N=Ft(Le.blink||0),he=Math.max(ie.L[Qe.jaw],ie.R[Qe.jaw]),De=[0,0],Ne=[0,0],xe=[0,0];Kr.forEach((K,Q)=>{me[Q]=ie.L[K]*Me[Q],me[Q+bi]=ie.R[K]*Me[Q]});for(let K=0;K<2;K++){let Q=K?ie.R:ie.L,oe=Q[Qe.orb],_e=Ft(Q[Qe.shut]+.3*oe+.17*Q[Qe.palp]+.1*Q[Qe.nas]+.1*Q[Qe.corr]-.12*Q[Qe.lev]),Re=_e+(1-_e)*ln(.64,.8,_e),X=Ft(Math.max(Re,N+Re*(1-N)),0,1);ve[K]=X,Ne[K]=X-.14*Q[Qe.lev]*(1-X)*(1-.6*oe),xe[K]=X,De[K]=oe*ln(.35,1,X)*.0125*ln(.3,.9,oe)}let st=1-.85*Ft(he*2.2);for(let K of[Qe.press,Qe.ment,Qe.puff]){let Q=Kr.indexOf(K);me[Q]*=st,me[Q+bi]*=st}for(let K=0;K<k;K++){let Q=q[K],oe=Q*bi,_e=bi-oe,Re=G[K],X=K*4,de=0,Se=0,be=0,we=0;for(let ze=0;ze<bi;ze++){let Be=me[oe+ze],Ge=me[_e+ze];if(Be<.003&&Ge<.003)continue;let rt=(K*bi+ze)*3,Rt=Be*(1-Re)+Ge*Re,dt=Be*(1-Re)-Ge*Re,Wn=V[rt],oi=V[rt+1],li=V[rt+2];de+=Wn*dt,Se+=oi*Rt,be+=li*Rt,we+=(Math.abs(Wn)+Math.abs(oi)+Math.abs(li))*Rt}Q&&(de=-de);let Ae=Ne[Q],Ie=xe[Q],ue=K*3;de+=$[ue]*Ae+O[ue]*Ie,Se+=$[ue+1]*Ae+O[ue+1]*Ie+B[K]*De[Q],be+=$[ue+2]*Ae+O[ue+2]*Ie;let ke=Le.see?we+Math.abs($[ue+1])*Math.abs(Ne[Q]-N):0;J[X]=de*s,J[X+1]=Se*s,J[X+2]=be*s,J[X+3]=ke/.005}j.needsUpdate=!0;let Xe=Math.max(ie.L[Qe.levL],ie.R[Qe.levL]),He=Math.max(ie.L[Qe.part],ie.R[Qe.part]),H=Ft(he*1.1+Xe*.8+He*.5+.5*Math.max(ie.L[Qe.depL],ie.R[Qe.depL]));i.uMo.value.set(ve[0]*.03,0,0,0),ee.uFmLid.value=ve[1]*.03,ee.uFmArc.value.set(De[0],De[1]);let L=l[Z].y+J[Z*4+1]/s,se=l[ae].y+J[ae*4+1]/s,Ee=l[Z].x,ye=l[ae].x+J[ae*4]/s,Fe=Ft((L-se)/Math.max(2e-5,ye*ye-Ee*Ee),-40,40);ee.uFmGap.value.set(L-.0026*H+Fe*Ee*Ee,H,Fe),i.uOpen.value=ln(.06,.26,H),i.uFace.value.set(0,0,0,0),ee.uFmFur.value.set(Ft((ie.L[Qe.corr]+ie.R[Qe.corr])/2),Ft((ie.L[Qe.nas]+ie.R[Qe.nas])/2),Ft((ie.L[Qe.ment]+ie.R[Qe.ment])/2)*st,0),ee.uFmSm.value.set(Ft(.7*ie.L[Qe.zyg]+.6*ie.L[Qe.levL]+.5*ie.L[Qe.bucc]),Ft(.7*ie.R[Qe.zyg]+.6*ie.R[Qe.levL]+.5*ie.R[Qe.bucc]),Ft(ie.L[Qe.orb]),Ft(ie.R[Qe.orb])),ee.uFmIris.value.set(Ft(Math.max(ie.L[Ke.pupL],ie.R[Ke.pupL])-Math.max(ie.L[Ke.pupS],ie.R[Ke.pupS]),-1,1),ie.L[Ke.glint],ie.L[Ke.dull]),ee.uFmTear.value.set(ie.L[Ke.tear],ie.R[Ke.tear],Le.t||0),ee.uFmSee.value=Le.see||0}},Ce=0,Te=i.uMark.value.z;return Pe.iris=ee.uFmIris.value,Pe.follow=(ie,Le={})=>{let N=i.uGaze.value,{L:he,R:De}=ie,Ne=he[Qe.eyeX]-De[Qe.eyeX],xe=(he[Qe.eyeU]+De[Qe.eyeU])/2-(he[Qe.eyeD]+De[Qe.eyeD])/2;N.x=Ft(N.x/.0046+Ne,-1,1)*.0046,N.y=Ft(N.y/.003+xe,-1,1)*.003,Pe.move(ie,{...Le,blink:Math.max(Le.blink||0,i.uMo.value.x/Cl)}),N.z=-.007*Ft(Math.max(ve[0],ve[1])*2-1),i.uMark.value.z!==Ce&&(Te=i.uMark.value.z),Ce=i.uMark.value.z=Te+.55*Math.max(he[Ke.blush],De[Ke.blush])},Pe}var kx=n=>`{float z0=0.;vec2 g=vec2(a-.0062-(y-${(n.by-.004).toFixed(4)})*.16,y-${(n.by-.003).toFixed(4)});z0+=uFmFur.x*uFmFur.x*.75*gs(g.x,.00085)*smoothstep(.0085,.0035,abs(g.y));z0+=uFmFur.y*.5*gs(y-1.4440-a*.25,.0009)*smoothstep(.009,.004,a);z0+=uFmFur.y*.35*gs(y-1.4395-a*.25,.0009)*smoothstep(.008,.004,a);
float sm=x>0.?uFmSm.x:uFmSm.y,ob=x>0.?uFmSm.z:uFmSm.w,t=(1.4035-y)/.020,nx=.0165+.0100*t+.0035*t*t+.002*sm;z0+=sm*sm*.13*gs(a-nx,.0013)*smoothstep(-.05,.25,t)*smoothstep(1.05,.6,t);
float ue=(a-${n.ex.toFixed(4)})/${(n.ew*.8).toFixed(4)};z0+=ob*.24*(1.-.7*clamp(lidM()/.03,0.,1.))*gs(y-(${(n.ey-n.eh-.0045).toFixed(4)}+ob*.0035+ue*ue*.004),.0010)*smoothstep(1.,.5,abs(ue));z0+=uFmFur.z*uFmFur.z*.40*gs(y-(${(n.my-.0098).toFixed(4)}-x*x*14.),.0011)*smoothstep(.0085,.004,a);
b*=mix(vec3(1.),vec3(.80,.55,.52),clamp(z0,0.,.85));
float tr=x>0.?uFmTear.x:uFmTear.y;if(tr>.02){float lo=${(n.ey-n.eh-.0016).toFixed(4)}+ob*.002+ue*ue*.0035,run=clamp(tr*2.-1.,0.,1.),tx=a-${(n.ex+.004).toFixed(4)}+(y-lo)*.10+.0006*sin(y*420.),ph=fract(uFmTear.z*.55+(x>0.?0.:.43)),dy=lo-.004-ph*.047,wl=.0007+.0003*sin(y*700.);
float st=run*smoothstep(wl+.0004,wl-.0002,abs(tx))*step(y,lo)*smoothstep(lo-.052*run-.004,lo-.052*run,y),q=length(vec2(tx,(y-dy)*(y>dy?.55:1.))),dr=run*smoothstep(.0023,.0018,q)*smoothstep(1.,.85,ph);
b=mix(b,vec3(.90,.96,1.),max(st*.62,dr*.88));b=mix(b,vec3(1.),dr*smoothstep(.0009,.0005,length(vec2(tx+.0006,y-dy-.0007))));}}`,Ux=n=>`vec3 wet(vec3 b){float u=(abs(vH.x)-${n.ex.toFixed(4)})/${n.ew.toFixed(4)},lo=${(n.ey-.014).toFixed(4)}+u*u*.0060,tr=clamp(max(uFmTear.x,uFmTear.y)*2.,0.,1.);b=mix(b,vec3(1.,.80,.78),tr*.45*smoothstep(lo+.008,lo,vH.y));return mix(b,vec3(1.15),tr*smoothstep(.0017,.0007,abs(vH.y-lo-.0010-.0003*sin(uFmTear.z*3.+vH.x*300.))));}
vec3 iris(vec3 o){vec2 s=vec2(.0128,.0138),e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/s;float r=length(e),R=.39*(1.+uFmIris.x*(uFmIris.x>0.?.62:.52)),k=r<R?.39/R:(.39+(r-R)*(1.-.39)/(1.-R))/max(r,.001);vec2 d=e*(min(k,3.)-1.)*s*vec2(vH.x<0.?-1.:1.,1.),hx=dFdx(vH.xy),hy=dFdy(vH.xy);float de=hx.x*hy.y-hx.y*hy.x,te=max(uFmTear.x,uFmTear.y);
vec3 b=o;if(r<1.&&abs(uFmIris.x)>.01&&abs(de)>1e-14){vec2 q=vec2(d.x*hy.y-d.y*hy.x,hx.x*d.y-hx.y*d.x)/de;b=texture2D(map,vU+q.x*dFdx(vU)+q.y*dFdy(vU)).rgb;float w=smoothstep(.70,.85,min(o.r,min(o.g,o.b))),w2=smoothstep(.70,.85,min(b.r,min(b.g,b.b)));b=mix(b,o,max(w,w2));if(w2>w)b=mix(b,o,.6);}
float lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.55,.85,min(b.r,min(b.g,b.b)));b=mix(b,vec3(.30,.24,.25)+b*.12,uFmIris.z*wh*.85);b=mix(b,vec3(lu)*.72,uFmIris.z*.45);
vec2 p=vec2(vH.x<0.?-e.x:e.x,e.y);float g=max(uFmIris.y,te*.8),wv=te*.05*sin(uFmTear.z*7.+p.x*9.);b+=g*vec3(.34,.27,.20)*smoothstep(.95,.55,r)*smoothstep(.05,-.75,e.y+wv);
float sp=smoothstep(.17,.12,length((p-vec2(-.42,-.42+wv))*vec2(1.,1.15)))+smoothstep(.10,.06,length(p-vec2(.10,-.62-wv)));b=mix(b,vec3(1.),clamp(sp,0.,1.)*g);return b;}
`;var Eh={calm:{name:"\u3075\u3064\u3046",use:"\u529B\u3092\u629C\u3044\u305F\u9854",a:{}},smile:{name:"\u307B\u307B\u3048\u3080",use:"\u3046\u308C\u3057\u3044\u6642\u306E\u3001\u9759\u304B\u306A\u7B11\u3044",a:{orb:.5,zyg:.7,frontL:.15,part:.1,glint:.3},t:{zyg:.1},hold:2.4},laugh:{name:"\u7B11\u3046",use:"\u58F0\u3092\u51FA\u3057\u3066\u7B11\u3046",a:{orb:1,shut:.75,zyg:1,jaw:.75,levL:.45,frontL:.45,neckU:.25,trap:.2,rib:.6,glint:.3},t:{zyg:.05,jaw:.12,shut:.22,neckU:.2},hold:2.2,shake:.1},polite:{name:"\u4F5C\u308A\u7B11\u3044",use:"\u76EE\u304C\u7B11\u3063\u3066\u3044\u306A\u3044",a:{zyg:.72,ris:.22,bucc:.12,lev:.05,dull:.45},on:.7,off:.4,hold:3.6},relief:{name:"\u307B\u3063\u3068\u3059\u308B",use:"\u529B\u304C\u629C\u3051\u308B",a:{frontM:.42,shut:.55,orb:.35,zyg:.42,part:.55,neckU:.2,out:.9,pupL:.2},t:{shut:.1,zyg:.45,part:.25},on:1.5,hold:2.4},shy:{name:"\u3066\u308C\u308B",use:"\u76EE\u3092\u305D\u3089\u3057\u3066\u304B\u3089\u3001\u7B11\u3044\u3092\u304A\u3055\u3048\u308B",a:{eyeD:.75,eyeX:[.7,0],orb:.4,zyg:.62,press:.45,ment:.2,frontM:.35,neckD:.5,neckX:[.55,0],blush:1,pupL:.4,glint:.4},t:{eyeD:0,eyeX:0,press:.55,zyg:.95,orb:.95,neckX:1.1,neckD:.9,blush:.6},hold:3.2},startle:{name:"\u304A\u3069\u308D\u304F",use:"\u3073\u3063\u304F\u308A\u3057\u305F\u6642",a:{frontM:.95,frontL:1,lev:1,jaw:.72,part:.4,neckU:.12,trap:.25,dia:.8,pupS:.75},t:{jaw:.08},on:.4,hold:1},joy:{name:"\u3046\u308C\u3057\u304F\u3066\u304A\u3069\u308D\u304F",use:"\u304A\u304F\u308A\u7269\u3092\u3082\u3089\u3063\u305F\u6642",a:{frontM:.7,frontL:.95,lev:.65,orb:.38,zyg:.95,jaw:.6,levL:.35,dia:.6,blush:.4,pupL:.6,glint:1},t:{orb:.35,zyg:.22,jaw:.15},on:.6,hold:2},sad:{name:"\u3055\u3073\u3057\u3044",use:"\u5225\u308C\u306E\u3042\u3068",a:{frontM:1,corr:.5,shut:.24,dep:1,ment:.45,eyeD:.5,neckD:.45,pecm:.3,dull:.5},t:{dep:.3,neckD:.5},on:1.3,hold:3.2},tears:{name:"\u306A\u307F\u3060\u3092\u3053\u3089\u3048\u308B",use:"\u304F\u3061\u3073\u308B\u3092\u7D50\u3093\u3067\u3001\u304C\u307E\u3093\u3059\u308B",a:{frontM:1,corr:.75,palp:.55,dep:.65,ment:.95,press:.65,zygm:.3,neckD:.2,trap:.25,tear:.5},t:{ment:.25,press:.35,tear:.5},shake:.12,hold:3},cry:{name:"\u6CE3\u304F",use:"\u3053\u3089\u3048\u304D\u308C\u306A\u304F\u306A\u3063\u305F\u6642",a:{frontM:1,corr:.8,palp:.6,shut:.25,dep:.8,ment:.6,zygm:.6,ris:.35,jaw:.22,part:.4,neckD:.35,trap:.4,rib:.7,blush:.5,tear:1,glint:.3},t:{jaw:.4,part:.4,tear:.7},shake:.14,hold:4},worry:{name:"\u5FC3\u914D\u3059\u308B",use:"\u3060\u3044\u3058\u3087\u3046\u3076\u304B\u306A",a:{frontM:.85,corr:.55,lev:.2,part:.35,bucc:.2,neckF:.3,neckZ:[.25,0]},hold:2.6},fear:{name:"\u3053\u308F\u3044",use:"\u6025\u306B\u6697\u304F\u306A\u3063\u305F\u6642",a:{frontM:.9,frontL:.55,corr:.6,lev:.95,ris:.75,part:.5,jaw:.12,trap:.7,dia:.7,neckU:.1,pupS:.6,dull:.3},t:{ris:.15},on:.5,shake:.1,hold:2},angry:{name:"\u6012\u308B",use:"\u304C\u307E\u3093\u3067\u304D\u306A\u3044\u6642",a:{corr:1,proc:.85,lev:.15,palp:.75,press:.6,dep:.9,mass:.6,nas:.15,neckD:.12,pupS:.45},t:{press:.15},hold:2.6},sulk:{name:"\u3080\u304F\u308C\u308B",use:"\u3059\u306D\u3066\u3001\u6A2A\u3092\u5411\u304F",a:{corr:.55,frontL:.15,palp:.35,puck:.6,ment:.45,puff:.8,eyeX:[0,.9],neckX:[0,.35]},t:{puff:.3,puck:.2,eyeX:.1},hold:3},yuck:{name:"\u3044\u3084\u304C\u308B",use:"\u306B\u304C\u3044\u7269\u3092\u98DF\u3079\u305F\u6642",a:{nas:1,corr:.65,palp:.7,levL:.42,dep:.45,ment:.3,neckU:.12,neckX:[.2,0]},on:.7,hold:1.8},pain:{name:"\u75DB\u3044",use:"\u8DB3\u3092\u3072\u306D\u3063\u305F\u6642",a:{corr:.95,orb:.7,palp:.8,shut:.55,nas:.6,levL:.45,ris:.55,mass:.6,trap:.4},on:.5,hold:1.6},glare:{name:"\u307E\u3076\u3057\u3044",use:"\u65E5\u3056\u3057\u306B\u76EE\u3092\u7D30\u3081\u308B",a:{corr:.55,palp:.95,orb:.55,nas:.25,levL:.12,neckD:.2,pupS:.9},on:.5,hold:2.4},tired:{name:"\u3064\u304B\u308C\u305F",use:"\u9577\u304F\u8D70\u3063\u305F\u3042\u3068",a:{frontM:.4,shut:.42,part:.7,jaw:.24,dep:.2,neckD:.4,rib:1,pecm:.4,dull:.6},on:1.6,hold:3.4},sleepy:{name:"\u306D\u3080\u3044",use:"\u307E\u3076\u305F\u304C\u91CD\u3044",a:{shut:.68,frontL:.4,frontM:.25,part:.3,neckD:.35,neckZ:[0,.4],dull:.4},on:2,hold:3.4},focus:{name:"\u96C6\u4E2D\u3059\u308B",use:"\u7D30\u304B\u3044\u7269\u3092\u898B\u308B",a:{corr:.42,palp:.42,press:.35,neckF:.4,neckD:.12,pupS:.25},hold:3},effort:{name:"\u529B\u3092\u51FA\u3059",use:"\u5742\u3092\u304B\u3051\u4E0A\u304C\u308B",a:{corr:.95,proc:.6,palp:.6,orb:.3,mass:1,levL:.42,ris:.55,depL:.45,trap:.35,rib:.8},on:.7,shake:.1,hold:2.4},think:{name:"\u8003\u3048\u308B",use:"\u601D\u3044\u51FA\u305D\u3046\u3068\u3059\u308B",a:{eyeU:.7,eyeX:[0,.7],frontL:[.65,.1],corr:[0,.4],puck:.35,bucc:[.35,0],neckZ:[.35,0],dull:.15},t:{puck:.3},hold:3},trouble:{name:"\u3053\u307E\u3063\u3066\u7B11\u3046",use:"\u307E\u3086\u306F\u4E0B\u304C\u308A\u3001\u53E3\u306F\u7B11\u3046",a:{frontM:.95,corr:.3,orb:.3,zyg:.55,bucc:.3,part:.2,neckZ:[0,.3]},t:{zyg:.3},hold:2.6}},Z2=Object.keys(Eh);var Ox=["sense","force","speed","settle","move","people","fresh"],Il=(...n)=>Object.fromEntries(Ox.map((e,t)=>[e,n[t]])),_f=["smile","laugh","polite","relief","joy","trouble"],zx=["sad","tears","worry","angry","pain"],Hx={nagi:{name:"\u30CD\u30BB\u30DE",gain:.72,temper:Il(.85,.3,.15,.2,.35,.3,.45),rest:{zyg:.1},mul:{jaw:.6,levL:.6},wait:{lev:.45,frontL:.12},say:["\u9854\u306B\u51FA\u308B\u306E\u304C\u3001\u304A\u305D\u3044","\u51FA\u308B\u524D\u306B\u3001\u76EE\u3060\u3051\u304C\u5C11\u3057\u958B\u304F","\u7B11\u3063\u3066\u3082\u3001\u53E3\u306F\u3042\u307E\u308A\u3042\u3051\u306A\u3044","\u6D88\u3048\u308B\u306E\u3082\u3001\u3086\u3063\u304F\u308A"],hurt:{first:{},then:{sad:.5,knit:.2},wait:6}},ren:{name:"\u30D3\u30E2\u30CA",gain:1.25,temper:Il(.55,.9,.9,.85,.9,.9,.9),rest:{zyg:.28,orb:.08,frontL:.08},mul:{jaw:1.15},after:{on:_f,s:.7,a:{eyeX:[0,.8],lev:.25,frontM:.35}},say:["\u3059\u3050\u306B\u3001\u5927\u304D\u304F\u51FA\u308B","\u53E3\u304C\u5927\u304D\u304F\u3042\u304F","\u7B11\u3063\u305F\u3042\u3068\u3001\u76F8\u624B\u3092\u3061\u3089\u3063\u3068\u898B\u308B","\u50B7\u3064\u304F\u3068\u3001\u5148\u306B\u7B11\u3046"],hurt:{first:{smile:.8},then:{sad:.35},wait:1.2}},kaya:{name:"\u30AB\u30D4\u30DE",gain:.8,temper:Il(.6,.15,.6,.25,.75,.5,.2),rest:{press:.12},mul:{jaw:.3,levL:.3,part:.5},side:{zyg:[1.35,.55]},add:[{on:_f,a:{press:.35,ment:.1}},{on:zx,a:{press:.4,ment:.15,eyeX:[0,.75],neckX:[0,.35]},late:.35}],say:["\u5C0F\u3055\u304F\u3057\u304B\u51FA\u306A\u3044","\u53E3\u3092\u3080\u3059\u3093\u3067\u3001\u304A\u3055\u3048\u308B","\u7B11\u3046\u6642\u306F\u3001\u7247\u304C\u308F\u3060\u3051\u4E0A\u304C\u308B","\u3064\u3089\u3044\u6642\u306F\u3001\u76EE\u3092\u305D\u3089\u3059"],hurt:{first:{smile:.25},then:{knit:.35,sad:.3},wait:2.5}}},Mf={name:"",temper:Il(.5,.5,.5,.5,.5,.5,.5),rest:{},say:[],hurt:{first:{},then:{sad:.4},wait:1}},Vi={smile:{zyg:.95,orb:.55},sad:{frontM:1,corr:.35,dep:.85,ment:.3,eyeD:.6,neckD:.6},knit:{corr:1,proc:.3},brow:{frontL:1,frontM:.8}},bf={A:{name:"\u3072\u304B\u3048\u3081",k:.6,top:1},B:{name:"\u81EA\u7136",k:1,top:1},C:{name:"\u5927\u304D\u3081",k:1.45,top:1.3}};function wf(n,e,t="B",i=!1){let s=i?Mf:{...Mf,...Hx[n]},r=e||s.temper,a=(l,d,m)=>l+(d-l)*m,o=bf[t]||bf.B,c=(i?1:s.gain??.35+.9*r.force)*o.k;return{...s,id:n,temper:r,level:t,top:o.top,k:o.k,gain:c,eyes:1-(1-c)*.55,late:.1+1.05*Math.pow(1-r.speed,1.5),rise:.35+.5*(1-r.speed),fall:.4+2*Math.pow(1-r.settle,1.5),stay:1.2*(1-r.settle),left:.25*(1-r.settle),nod:a(.6,1.25,r.move)}}var fs=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Sf=n=>Array.isArray(n)?n:[n,n],Gx=new Set(["frontM","frontL","corr","proc","lev","palp","orb","shut"]),Vx=new Set(["startle","pain","glare","effort","yuck","fear"]),Wx=new Set([Ke.eyeX,Ke.eyeU,Ke.eyeD,Ke.pupL,Ke.pupS]),Xx=new Set([Ke.neckX,Ke.neckZ,Ke.neckD,Ke.neckU,Ke.neckF,Ke.blush,Ke.tear]),Af=Th.map(n=>n.no),Yx=new Set(["tear","pupL","pupS","glint","dull"]),qx=new Set([Ke.shut,Ke.palp,Ke.orb,Ke.press,Ke.puck,Ke.lev,Ke.blush,Ke.tear,Ke.pupL,Ke.pupS,Ke.glint,Ke.dull]);function Tf(n,{temper:e,level:t="B",plain:i=!1}={}){let s=wf(n,e,t,i),r=T=>T<24&&!qx.has(T)?s.top:1,a=us(),o=us(),c=us(),l=us(),d=new Float32Array(er).fill(.5),m=[],f=0,v=null,x="calm",E=(T,w,p,b)=>{for(let D in w){let u=Ke[D],[g,M]=Sf(w[D]),R=s.side&&!b&&s.side[D]||[1,1],I=p*(b||!s.mul?1:s.mul[D]??1);T.L[u]=Math.max(T.L[u],fs(g*I*R[0],0,r(u))),T.R[u]=Math.max(T.R[u],fs(M*I*R[1],0,r(u)))}},_=(T,w)=>(Ke[T]>=24&&Ke[T]<40?Math.min(1,.6+.4*s.gain):Yx.has(T)?1:Gx.has(T)?s.eyes:s.gain)*w;function h(T,w=1,p={}){let b=Eh[T];if(!b)return;let D=Vx.has(T)?.3:1,u=p.late??s.late*D,g=(s.add||[]).filter(I=>I.on.includes(T)),M=p.hold??(b.hold||2.4)+s.stay;if(x=T,m=[],!Object.keys(b.a).length)return;let R={};for(let I in b.a)R[I]=Sf(b.a[I]).map(C=>C*_(I,w));s.wait&&u>.4&&m.push({t0:f,from:0,end:u+.15,a:s.wait,d:{},on:.5,off:.5,raw:1}),m.push({t0:f,from:u,end:u+M,a:R,d:b.t||{},on:b.on||1,off:b.off||1,left:s.left,shake:b.shake||0,beat:T==="laugh"});for(let I of g)m.push({t0:f,from:u+(I.late||.1),end:u+M,a:I.a,d:{},on:1,off:1,raw:1});s.after&&s.after.on.includes(T)&&m.push({t0:f,from:u+M+.1,end:u+M+.1+s.after.s,a:s.after.a,d:{},on:.4,off:.7,raw:1})}function y(){let T=g=>{let M={};for(let R in g)for(let I in Vi[R])M[I]=Math.max(M[I]||0,Math.min(1,Vi[R][I]*g[R]*1.25*Math.sqrt(s.k)));return M},w=s.hurt,p=T(w.first),b=T(w.then),D=w.wait;x="hurt",m=[],s.wait&&m.push({t0:f,from:0,end:.9,a:s.wait,d:{},on:.5,off:1,raw:1}),Object.keys(p).length&&m.push({t0:f,from:.12,end:D+.1,a:p,d:{},on:.7,off:.6,raw:1}),m.push({t0:f,from:D,end:D+3+s.stay,a:b,d:{},on:1.4,off:1.2,left:s.left,raw:1});let u=(s.add||[]).find(g=>g.on.includes("sad"));u&&m.push({t0:f,from:D+.2,end:D+3+s.stay,a:u.a,d:{},on:1,off:1,raw:1})}function S(T){f+=T;for(let p of Af)l.L[p]=l.R[p]=0,d[p]=s.fall;let w=m.some(p=>f-p.t0>p.from&&f-p.t0<p.end&&!p.a.zyg&&(p.a.corr||p.a.dep||p.a.frontM||p.a.jaw||p.a.puck));E(l,s.rest,w?.1:1,1),v=null;for(let p of m){let b=f-p.t0;if(b<p.from)continue;let D=b>p.end;if(D&&!p.left){for(let g in p.a)d[Ke[g]]=Math.min(d[Ke[g]],s.fall*p.off);continue}let u=D?p.left*Math.exp(-(b-p.end)/3):1;for(let g in p.a)b<p.from+(p.d[g]||0)*(.6+s.rise*.6)||(E(l,{[g]:p.a[g]},u,p.raw),d[Ke[g]]=D?s.fall*p.off:s.rise*p.on);!D&&p.shake&&(v=p)}for(let p of Af)for(let b of["L","R"]){let D=Wx.has(p)?.09:Xx.has(p)?Math.max(.7,d[p]*1.2):d[p]*(b==="R"?1.04:1),u=4.7/D,g=c[b][p]-l[b][p],M=o[b][p]+u*g,R=Math.exp(-u*T);c[b][p]=l[b][p]+(g+M*T)*R,o[b][p]=(o[b][p]-u*M*T)*R,a[b][p]=fs(c[b][p]*(p>=24?1:b==="L"?1.03:.97),0,r(p))}if(v){let p=v.beat,b=v.shake*(p?1.6:1);for(let D of["L","R"]){let u=p?Math.max(0,Math.sin(f*27)):Math.sin(f*57)*.6+Math.sin(f*83+1)*.4;if(p)a[D][Ke.jaw]*=1-b*u,a[D][Ke.trap]=fs(a[D][Ke.trap]*(1+2.5*b*u));else for(let g of[Ke.ment,Ke.press,Ke.ris,Ke.frontM,Ke.palp,Ke.mass])a[D][g]=fs(a[D][g]*(1+b*u))}}return a}return{A:a,W:s,play:h,hurt:y,step:S,pose:(T=[0,0])=>({at:[fs(T[0]+(a.L[Ke.neckX]-a.R[Ke.neckX])*.8,-.95,.95),fs(T[1]+(a.L[Ke.neckU]-a.L[Ke.neckD])*.5,-.4,.4)],feel:{shrug:(a.L[Ke.trap]+a.R[Ke.trap])/2,tire:Math.max(a.L[Ke.rib],.4*a.L[Ke.out])}}),rest:()=>{m=[],x="calm"},get now(){return x},get t(){return f}}}var Ef=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Qx=new Set(["frontM","frontL","corr","proc","palp","orb","shut"]),Rf={knit:Vi.knit,brow:Vi.brow,sad:Vi.sad,squint:{palp:.95,corr:.35,orb:.35},tire:{frontM:.25,shut:.12,part:.45}};function Cf(n,e){let t=yf(n);if(!t)return null;let i=Tf(e),s=i.W,r=us(),a=!1,o=(l,d)=>{for(let m in l){let f=Ke[m],v=l[m]*d*(Qx.has(m)?s.eyes:s.gain)*((s.mul&&s.mul[m])??1),x=s.side&&s.side[m]||[1,1];r.L[f]=Math.max(r.L[f],Ef(v*x[0])),r.R[f]=Math.max(r.R[f],Ef(v*x[1]))}},c=(l,d)=>{let m=Ke[l];r.L[m]=Math.max(r.L[m],d),r.R[m]=Math.max(r.R[m],d)};return{d:i,f:t,play:i.play,hurt:i.hurt,body(l,d,m){let f=i.pose(d||[0,0]),v=Math.abs(f.at[0]-(d?d[0]:0))+Math.abs(f.at[1]-(d?d[1]:0));return{look:d||v>.02?f.at:null,feel:{...l,shrug:Math.max(l&&l.shrug||0,f.feel.shrug,m?.45*m.shoulder:0),tire:Math.max(l&&l.tire||0,f.feel.tire)}}},step(l,d,m){m.joy&&!a&&i.play("joy"),a=!!m.joy,i.step(Math.min(l,.1));for(let v=0;v<er;v++)r.L[v]=i.A.L[v],r.R[v]=i.A.R[v];o(Vi.smile,m.smile*(1-.8*d.sad));for(let v in Rf)d[v]>.01&&o(Rf[v],d[v]);let f=m.body;f&&(c("part",.75*f.mouth),c("jaw",.3*f.mouth),c("blush",.8*f.flush)),t.follow(r,{t:m.t})}}}var Gw=Tn(Lf()),Vw=Tn(If());var Pf={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Df={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Ff={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var tr=Math.PI*2;var Bf=(n,e)=>n.map((t,i)=>t-e[i]),jx=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Rh=n=>{let e=Math.hypot(...n)||1;return n.map(t=>t/e)},Nf=240,Fl=44,Jx=[.13,.14,.17],Kx=[.62,.65,.7];function kf(n,e,t,i,s,r){r&&(s=i,i=Jx);let a=r?.64:1,o=r?Kx:i,c=r?.16:.55,l=(f,v,x,E)=>n.line(f,v,E||i,(x||1)*a),d=e.dir([1,0,0]),m=(f,v)=>f.map((x,E)=>x+d[E]*v);for(let f of[e.rear,e.front]){let v=e.dir([0,1,0]),x=e.dir([0,0,1]),E=(_,h,y)=>f.map((S,A)=>S+(v[A]*Math.cos(_)+x[A]*Math.sin(_))*h+d[A]*y);for(let _=0;_<Fl;_++){let h=_/Fl*tr,y=(_+1)/Fl*tr;l(E(h,e.radius,0),E(y,e.radius,0),1.7),_%2===0&&l(E(h,e.radius-.045,0),E(y+tr/Fl,e.radius-.045,0),.7,o)}for(let _=0;_<10;_++){let h=e.spin+_/10*tr,y=_%2?.03:-.03;l(E(h,.02,y),E(h,e.radius-.045,0),c,o)}}for(let[f,v]of[[e.bb,e.seatTop],[e.seatTop,e.headTop],[e.bb,e.headLow],[e.headTop,e.headLow]])l(f,v,2.4,s);l(e.seatTop,e.tail.map((f,v)=>(f+e.nose[v])/2),1.6);for(let f of[.045,-.045])l(m(e.bb,f*.7),m(e.rear,f),1.2,s),l(m(e.seatTop,f*.4),m(e.rear,f),1.2,s),l(m(e.headLow,f*.8),m(e.front,f),1.4,s);n.poly([e.nose,e.tailL,e.tail,e.tailR],i,!0,r?2:1.5),l(e.headTop,e.stem,1.8),l(e.barL,e.barR,1.7);for(let f of["L","R"])l(e["bar"+f],e["hood"+f],1.9),l(e["hood"+f],e["lever"+f],1.9),l(e["lever"+f],e["drop1"+f],1.2),l(e["drop1"+f],e["drop2"+f],1.7),l(e.stem,e["pad"+f],.9),l(e["pad"+f],e["aero"+f],1.3),l(e["aero"+f],e["tip"+f],1.3);{let f=Rh(Bf(e.armL,e.armR)),v=Rh(jx(d,f)),x=.082,E=m(e.bb,-.05);for(let _=0;_<16;_++){let h=y=>E.map((S,A)=>{let T=Rh(Bf(f,d.map(w=>w*f.reduce((p,b,D)=>p+b*d[D],0))));return S+(T[A]*Math.cos(y)+v[A]*Math.sin(y))*x});l(h(_/16*tr),h((_+1)/16*tr),1)}l(E,m(e.rear,-.05),.6)}for(let f of["L","R"])l(e["bb"+f],e["arm"+f],2),l(e["arm"+f],e["pedal"+f],2.2);l(e.bbL,e.bbR,1.6)}var Wi=Math.PI/180,Zx=(n,e,t)=>Math.max(e,Math.min(t,n)),Vt=(n,e,t)=>n+(e-n)*t,$x=n=>(n=Zx(n,0,1),n*n*(3-2*n)),Gn=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},nr=n=>[0,Math.cos(n*Wi),Math.sin(n*Wi)];function Uf(n,e){let t=78*n,i=34*n,s={w:.5,hy:0,amp:1,roll:0,pt:0,tw:0,pdrop:0,sp:nr(4+40*n),ch:nr(2+34*n),hd:nr(2+8*n),br:.1};for(let[r,a]of[["L",1],["R",-1]])s["t"+r]=Gn([.09*a,-Math.cos(t*Wi),Math.sin(t*Wi)]),s["s"+r]=Gn([.02*a,-Math.cos(i*Wi),-Math.sin(i*Wi)]),s["d"+r]=s["e"+r]=[0,0,1],s["p"+r]=0,s["y"+r]=0,s["a"+r]=Gn([a*.3,-.9,-.75*n*e]),s["f"+r]=Gn([a*.05,e>0?-.8:-.25,e>0?.1:.9]),s["g"+r]=0;return s}function Of(n){let e=Zr(2.5,0);for(let[t,i]of[["L",1],["R",-1]])e["a"+t]=Gn([i*.25,Vt(.55,-.75,n),Vt(.8,.3,n)]),e["f"+t]=Gn([-i*.05,Vt(.35,-.9,n),Vt(.9,.35,n)]);return e}function Zr(n,e){let t=$x((n+1.5)/4),i={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:nr(Vt(3,9,t)),ch:nr(Vt(1,7,t)),hd:nr(Vt(10,-3,t)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*Wi),Math.sin(o*Wi)],r={L:[Vt(24,74,t),Vt(30,86,t)],R:[Vt(6,-24,t),Vt(26,40,t)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],d=s(o,c-l+72-20*t);i["t"+a]=Gn(s(o,c)),i["s"+a]=Gn(s(o,c-l)),i["d"+a]=i["e"+a]=Gn(d),i["p"+a]=0,i["y"+a]=0;let m=Math.sin(e*9+o)*.06*(1-t);i["a"+a]=Gn([o*Vt(.85,.42,t),Vt(.12,-.75,t)+m,o>0?Vt(0,-.5,t):Vt(.1,.6,t)]),i["f"+a]=Gn([o*Vt(.7,.05,t),Vt(.3,-.05,t),Vt(.35,.9,t)]),i["g"+a]=0}return i}var zf={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var ds=zf.scooter,Hf=ds.half[1],Gf=Math.PI/180,Ch=n=>[0,Math.cos(n*Gf),Math.sin(n*Gf)];function Vf(n,e,t){let{L:i}=n,s=1/e,r=[ds.seat[0]*s,(ds.seat[1]+Hf)*s,ds.seat[2]*s],a=n.clamp((t.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Ch(9+4*a),ch:Ch(16+5*a),hd:Ch(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let d=[l*.115*s-r[0],.305*s+i.ank-r[1],.12*s-r[2]],[m,f]=n.reach(n.hip(o,l),d,i.thigh,i.shin,[l*.1,1,.9]),v=n.norm([l*.12,.02,1]);o["t"+c]=m,o["s"+c]=f,o["d"+c]=o["e"+c]=v,o["p"+c]=0,o["y"+c]=l*.12;let x=[l*ds.hands[0]*s-r[0],(ds.hands[1]+Hf)*s-r[1],ds.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=n.arm(o,l,x,[l*.7,-1,-.2])}return o.lo=-r[1],n.place(o,n.frame({size:1,off:r,bank:t.bank||0,slope:Math.tan(n.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}function Wf(n,e,t){let{L:i}=n,s=t.ride,r=n.ss((t.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=n.clamp(s.acc*.035,-.12,.12),c=n.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),d={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:n.norm([c*.9-(t.bank||0)*.6,1,o+.03+.05*r]),ch:n.norm([c*.6-(t.bank||0)*.8,1,o*.7+.02+.04*r]),hd:n.norm([a-(t.bank||0),1,.05])},m=[c*.8,i.ank+i.thigh+i.shin+.03-l,o*.8+.01];for(let[v,x]of[["L",1],["R",-1]]){let E=[x*(.1+.04*r)-m[0],i.ank-m[1],(x>0?.05+.06*r:-.03-.07*r)-m[2]],[_,h]=n.reach(n.hip(d,x),E,i.thigh,i.shin,[x*.25,0,1]),y=n.norm([x*.28,0,1]);d["t"+v]=_,d["s"+v]=h,d["d"+v]=d["e"+v]=y,d["p"+v]=0,d["y"+v]=x*.28;let S=.2+.2*r+x*c*1.5;d["a"+v]=n.norm([x*S,-1,-.06-o]),d["f"+v]=n.norm([x*(S*.7),-1,.22+.2*r-o])}let f=Math.sin(Math.PI*n.clamp(s.t/.35,0,1));return d.lo=-m[1],n.place(f>.01?n.blend(d,{...Zr(1.5,s.t),lo:d.lo},f*.8):d,n.frame({size:1,off:m,bank:t.bank||0,slope:Math.tan(n.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}var yw=Math.PI*2,Xf=(n,e,t)=>n+(e-n)*t,qf=(n,e,t)=>Math.max(e,Math.min(t,n)),Bl=n=>(n=qf(n,0,1),n*n*(3-2*n)),ey={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},ty={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Yf=["squint","knit","brow","sad","smile","shrug","tire"];function Qf(n,e){let t={...ty,...ey[n]},i=(e||7)*7919%2147483647,s=()=>(i=i*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Yf.map(_=>[_,0]))},a=0,o=0,c=1,l=1.5,d=-1,m=0,f=0,v=0,x=0,E=4;return r.step=(_,h,y,S=0,A=null)=>{if(h=h||{},(c-=_)<0){let u=s()<.45,g=t.wide*(1-.8*S);a=u?0:(s()-.5)*1*g,o=u?0:(s()-.55)*.35*g,c=t.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&d<0&&(d=0)}let T=y?y[0]:a,w=y?y[1]:o,p=1-Math.exp(-_/.035),b=1-Math.exp(-_/.32);r.x+=(T-r.x)*p,r.y+=(w-r.y)*p,r.hx+=(T*.55-r.hx)*b,r.hy+=(w*.5-r.hy)*b,d<0&&(l-=_)<0&&(d=0,m=s()<.18?1:0,l=t.blink*(.4+1.2*s())),d>=0&&(d+=_,r.blink=d<.07?Bl(d/.07):d<.1?1:1-Bl((d-.1)/.15),d>.27&&(r.blink=0,d=m?-0:-1,m&&(m=0,d=0))),(E-=_)<0&&(x=s()<.5?0:.35+.5*s(),E=3+4*s()),v+=(x-v)*(1-Math.exp(-_/.7));for(let u of Yf){let g=u==="squint"||u==="shrug"?.12:u==="smile"||u==="sad"?t.late:.3;r.f[u]+=((h[u]||0)-r.f[u])*(1-Math.exp(-_/g))}f=(f+_*Xf(t.breath,38,r.f.tire)/60)%1;let D=f<.4?Bl(f/.4):1-Bl((f-.4)/.5);return r.breath=A?A.swell:(D-.45)*Xf(1,1.8,r.f.tire),r.wake+=_,r.smile=qf(t.smile+.35*v+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var Nl=5,jf=n=>{let e=Ql[n]||Ql[ql(n)]||[],t=[];for(let i=0;i<Nl;i++){let[s,r,a,o,c]=e[i]||[0,1,0,0,0];t.push(new Ye(s,1/r,a,o),new Ye(c,0,0,0))}return{value:t}},Jf=()=>({value:Array.from({length:Nl*2},(n,e)=>new Ye(0,e%2?0:1,0,0))}),kl=`uniform vec4 uFig[${Nl*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${Nl};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var ny=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)/255),iy={base:{n:"\u4E0B\u5730\u3068\u7C89",of:{veil:{n:"\u3057\u305A\u304F\u306E\u4E0B\u5730",say:"\u8D64\u307F\u306E\u3080\u3089\u3092\u306A\u3089\u3057\u3001\u5C11\u3057\u3064\u3084\u3092\u8DB3\u3059",even:.55,dew:.35},cloud:{n:"\u96F2\u306E\u7C89",say:"\u3066\u304B\u308A\u3092\u304A\u3055\u3048\u3066\u3001\u3055\u3089\u3055\u3089\u306B",even:.7,matte:.9},pearl:{n:"\u6C34\u7389\u30AF\u30C3\u30B7\u30E7\u30F3",say:"\u3080\u3089\u3092\u306A\u3089\u3057\u3066\u3001\u306C\u308C\u305F\u3088\u3046\u306A\u3064\u3084\u306B",even:.85,dew:1},shade:{n:"\u6728\u304B\u3052\u306E\u7C89",say:"\u307B\u304A\u306E\u4E0B\u3068\u9F3B\u306E\u6A2A\u306B\u3001\u3046\u3059\u3044\u5F71\u3092\u8DB3\u3059",even:.4,matte:.3,con:.9}}},cheek:{n:"\u307B\u304A\u7D05",of:{coral:{n:"\u3055\u3093\u3054",say:"\u307B\u304A\u306E\u771F\u3093\u4E2D\u306B\u3001\u4E38\u304F",c:"#f07c66",k:.5,at:[.046,0,.015,.0085],tilt:0},rose:{n:"\u3070\u3089",say:"\u307B\u304A\u9AA8\u306B\u305D\u3063\u3066\u3001\u306A\u306A\u3081\u4E0A\u3078",c:"#dd6a78",k:.52,at:[.052,.003,.02,.007],tilt:.5},sunny:{n:"\u65E5\u3060\u307E\u308A",say:"\u9F3B\u306E\u4E0A\u307E\u3067\u3001\u6A2A\u306B\u5E83\u304F",c:"#ee8a5a",k:.46,at:[.042,.004,.02,.0075],tilt:.05,nose:.6},plum:{n:"\u3059\u3082\u3082",say:"\u6FC3\u3044\u808C\u306B\u3082\u306F\u3063\u304D\u308A\u51FA\u308B\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#c04a68",k:.55,at:[.05,.002,.018,.008],tilt:.35}}},lid:{n:"\u30A2\u30A4\u30B7\u30E3\u30C9\u30A6",of:{sand:{n:"\u7802\u6D5C",say:"\u808C\u306B\u306A\u3058\u3080\u3001\u3046\u3059\u3044\u8336",c:"#c89272",k:.6,out:["#9a644a",.45],under:["#e0a88c",.3]},dusk:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u304B\u3089\u3001\u76EE\u3058\u308A\u306E\u8D64\u8336\u3078",c:"#e0824c",k:.75,out:["#9c3f34",.75],under:["#e08a5c",.45]},rain:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306B\u3001\u7D30\u304B\u3044\u5149",c:"#6cb6c8",k:.75,out:["#2f6f8c",.65],under:["#9fd4dc",.4],spark:.5},violet:{n:"\u3059\u307F\u308C",say:"\u3046\u3059\u3080\u3089\u3055\u304D\u306B\u3001\u76EE\u3058\u308A\u3060\u3051\u6FC3\u304F",c:"#a98ac8",k:.7,out:["#6a4a8c",.65],under:["#c8a8d8",.35],spark:.25},smoke:{n:"\u591C\u9053",say:"\u7070\u307F\u306E\u8336\u3092\u3001\u76EE\u306E\u307E\u308F\u308A\u5168\u4F53\u306B",c:"#6a5048",k:.85,out:["#33262a",.85],under:["#6a5048",.6]},lamp:{n:"\u706F\u306E\u91D1",say:"\u91D1\u306E\u7C92\u304C\u3001\u5411\u304D\u3092\u5909\u3048\u308B\u3068\u5149\u308B",c:"#d8a050",k:.7,out:["#8a5530",.6],under:["#f0cc80",.45],spark:1}}},line:{n:"\u30A2\u30A4\u30E9\u30A4\u30F3",of:{ink:{n:"\u3059\u307F",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u76EE\u3058\u308A\u3067\u5C11\u3057\u306F\u306D\u4E0A\u3052\u308B",c:"#120c10",k:.9,wing:.5,low:.25},wing:{n:"\u3064\u3070\u3081",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u9577\u304F\u306F\u306D\u4E0A\u3052\u308B",c:"#0e0a0e",k:1,wing:1.25,low:.45},tea:{n:"\u3053\u3052\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336\u306E\u7DDA\u3002\u76EE\u3058\u308A\u306F\u4E0B\u3052\u304E\u307F",c:"#4a2a1e",k:.95,wing:.25,low:.35},navy:{n:"\u591C\u306E\u7D3A",say:"\u8FD1\u304F\u3067\u898B\u308B\u3068\u9752\u3044\u7DDA",c:"#152052",k:1,wing:.7,low:.5},wine:{n:"\u3076\u3069\u3046\u9152",say:"\u8D64\u3080\u3089\u3055\u304D\u306E\u7DDA\u3092\u3001\u4E0B\u307E\u3076\u305F\u306B\u3082",c:"#4e1428",k:1,wing:.6,low:.8}}},lash:{n:"\u307E\u3064\u3052",of:{soft:{n:"\u7D30\u3044\u304F\u3057",say:"1\u672C\u305A\u3064\u3001\u77ED\u304F\u3068\u304B\u3059",len:.55},long:{n:"\u9577\u3044\u304F\u3057",say:"\u76EE\u3058\u308A\u3078\u5411\u304B\u3063\u3066\u9577\u304F",len:1},both:{n:"\u4E0A\u4E0B\u306E\u304F\u3057",say:"\u4E0B\u306E\u307E\u3064\u3052\u3082\u3001\u306F\u3063\u304D\u308A",len:.95,low:1}}},brow:{n:"\u307E\u3086",of:{ash:{n:"\u7070\u8336",say:"\u8D64\u307F\u3092\u304A\u3055\u3048\u305F\u8336",c:"#5c5048",k:.85},warm:{n:"\u660E\u308B\u3044\u8336",say:"\u9AEA\u3088\u308A\u5C11\u3057\u660E\u308B\u304F",c:"#8a5c3c",k:.85},black:{n:"\u3059\u307F\u8272",say:"\u306F\u3063\u304D\u308A\u6FC3\u304F",c:"#1c1718",k:.9},red:{n:"\u308C\u3093\u304C",say:"\u8D64\u307F\u306E\u8336",c:"#7c3a2e",k:.85}}},lip:{n:"\u53E3\u7D05\u3068\u3064\u3084",of:{beige:{n:"\u6728\u306E\u5B9F",say:"\u843D\u3061\u7740\u3044\u305F\u3001\u3046\u3059\u3044\u8336",c:"#c07a66",k:.75,gloss:.7},vermil:{n:"\u6731",say:"\u306F\u3063\u304D\u308A\u3057\u305F\u6731\u8272",c:"#dc3c28",k:.95,gloss:.8},berry:{n:"\u306B\u3058\u3080\u5B9F",say:"\u5185\u304C\u308F\u307B\u3069\u6FC3\u3044\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#b02448",k:.95,gloss:.9,grad:1},brick:{n:"\u308C\u3093\u304C",say:"\u3064\u3084\u306E\u306A\u3044\u3001\u6DF1\u3044\u8D64\u8336",c:"#96382c",k:1,gloss:0,matte:1},water:{n:"\u6C34\u306E\u3064\u3084",say:"\u8272\u306F\u305D\u306E\u307E\u307E\u3001\u3064\u3084\u3060\u3051",c:"#e08f86",k:.45,gloss:2.6},peach:{n:"\u6843\u306E\u3064\u3084",say:"\u7D30\u304B\u3044\u5149\u306E\u5165\u3063\u305F\u6843\u8272",c:"#ee7f74",k:.75,gloss:2,spark:.8}}},glow:{n:"\u5149\u306E\u7C89",of:{pearl:{n:"\u771F\u73E0",say:"\u307B\u304A\u9AA8\u3068\u9F3B\u3059\u3058\u306B\u3001\u767D\u3044\u5149",c:"#fff4ee",k:.6},honey:{n:"\u306F\u3061\u307F\u3064",say:"\u91D1\u8272\u306E\u5149",c:"#ffd890",k:.65,spark:.3},shell:{n:"\u685C\u8C9D",say:"\u6843\u8272\u306E\u5149\u306B\u3001\u7D30\u304B\u3044\u7C92",c:"#ffc4c8",k:.65,spark:.7}}},nail:{n:"\u722A\u306E\u8272",wait:!0,of:{clear:{n:"\u900F\u660E",say:"\u3064\u3084\u3060\u3051",c:"#f6c8bc",k:.45},vermil:{n:"\u6731",say:"1\u8272\u3067\u3001\u306F\u3063\u304D\u308A",c:"#d8362a",k:1},rain:{n:"\u96E8\u306E\u3057\u305A\u304F",say:"\u5148\u3078\u884C\u304F\u307B\u3069\u3001\u9752\u304F",c:"#cfe8ec",c2:"#2f86a4",k:1,style:2},moon:{n:"\u4E09\u65E5\u6708",say:"\u5148\u3060\u3051\u767D\u304F",c:"#f2c0b2",c2:"#ffffff",k:.9,style:1},night:{n:"\u591C\u306E\u753A",say:"\u7D3A\u306B\u3001\u706F\u306E\u3088\u3046\u306A\u7C92",c:"#1c2650",c2:"#ffd070",k:1,style:3},tea:{n:"\u30DF\u30EB\u30AF\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336",c:"#b98468",k:1}}}};var cn=()=>({value:new Ye}),Kf=()=>({uBase:cn(),uCare:cn(),uCare2:cn(),uChkS:{value:new Ye(.047,0,.0145,.008)},uChkT:cn(),uLidO:cn(),uLidU:cn(),uSpk:cn(),uLine:cn(),uLineS:cn(),uLashS:cn(),uBrowC:cn(),uLipF:{value:new Ye(1,0,0,0)},uHi:cn(),uNail:cn(),uNail2:cn()}),Lh=(n,e)=>{let t=v=>iy[v].of[e[v]]||null,i=(v,x,E)=>n[v].value.set(...x?ny(x):[0,0,0],E||0),s=t("base")||{},r=t("cheek"),a=t("lid"),o=t("line"),c=t("lash")||{},l=t("brow"),d=t("lip"),m=t("glow")||{},f=t("nail")||{};n.uBase.value.set(s.even||0,s.matte||0,s.con||0,s.dew||0),r?(i("uChk",r.c,r.k),n.uChkS.value.set(r.at[0],r.at[1],r.at[2],r.at[3]),n.uChkT.value.set(r.tilt||0,r.nose||0,0,0)):(n.uChkS.value.set(.047,0,.0145,.008),n.uChkT.value.set(0,0,0,0)),a&&i("uLid",a.c,a.k),i("uLidO",a&&a.out[0],a&&a.out[1]),i("uLidU",a&&a.under[0],a&&a.under[1]),i("uLine",o&&o.c,o&&o.k),n.uLineS.value.set(o?o.wing:0,o?o.low:0,0,0),n.uLashS.value.set(c.len||0,c.low||0,0,0),i("uBrowC",l&&l.c,l&&l.k),d?(i("uLipC",d.c,d.k),n.uLipF.value.set(d.gloss==null?1:d.gloss,d.grad||0,d.matte||0,d.spark||0)):n.uLipF.value.set(1,0,0,0),i("uHi",m.c,m.k),n.uSpk.value.set(a&&a.spark||0,m.spark||0,f.style||0,0),i("uNail",f.c,f.k),i("uNail2",f.c2||f.c,0)},Zf=(n,e)=>{n.uCare.value.set(e.moist||0,e.blood||0,e.eye||0,e.hair||0),n.uCare2.value.set(e.lip||0,e.burn||0,0,0)},$f="uniform vec4 uBase,uCare,uCare2,uChkS,uChkT,uLidO,uLidU,uSpk,uLine,uLineS,uLashS,uBrowC,uLipF,uHi,uNail,uNail2,uLow;",ed=`float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// \u8272\u3092\u3001\u4E0B\u306E\u808C\u306E\u660E\u308B\u3055\u306B\u5408\u308F\u305B\u3066\u306E\u305B\u308B
vec3 dye(vec3 b,vec3 c,float k){float l=dot(b,vec3(.4,.45,.15));return mix(b,mix(b*c*1.10,c*(l*.95+.08),.55),clamp(k,0.,1.));}
// \u5149\u306E\u7C92\uFF1A\u5C0F\u3055\u306A\u56DB\u89D2\u3054\u3068\u306B\u3001\u5411\u304D\u304C\u3061\u304C\u3046
float spark(vec2 q,float s,vec3 v,float dens){vec2 c=floor(q/s),f=fract(q/s)-.5;float r=h2(c),a=h2(c+7.)*6.283;vec3 n=normalize(vec3(cos(a)*.55,sin(a)*.55,1.));return step(1.-dens,r)*smoothstep(.42,.10,length(f))*pow(max(0.,dot(n,normalize(vec3(v.x*1.4,v.y*1.4,v.z)))),18.);}
float curve(vec4 k,float a){float u=(a-.04475)/.02178;return k.x+u*(k.y+u*(k.z+u*k.w));}
// 1\u5217\u306E\u7D30\u3044\u6BDB\uFF1A\u6839\u3082\u3068 h=0 \u304B\u3089\u5148 h=len \u3078\u7D30\u304F\u306A\u308B\u3002\u5916\u3078\u884C\u304F\u307B\u3069\u3001\u5916\u3078\u305F\u304A\u308C\u308B
float hairs(float u,float h,float len,float n,float lean){float t=h/len;if(t<0.||t>1.)return 0.;float x=u*n-t*lean*(u+.35),f=abs(fract(x)-.5),w=.20*(1.-t)+.015,e=fwidth(x);return smoothstep(w+e,w-e*.5,f)*step(e,.6);}
`,td=`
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
`;var sy={nagi:{k:1,r:[.0128,.0138],col:[[.11,.06,.045],[.43,.25,.15],[.85,.62,.36],[1,.85,.62]]},ren:{k:2,r:[.0107,.0115],col:[[.05,.09,.06],[.2,.33,.22],[.56,.7,.4],[.9,.94,.66]]},kaya:{k:3,r:[.0113,.0122],col:[[.08,.05,.1],[.3,.22,.34],[.66,.52,.7],[.92,.8,.94]]}},nd=n=>{let e=sy[n];return{uIr:{value:e?e.k:0},uIrL:{value:new it},uIrR:{value:new it(...e?e.r:[1,1])},...Object.fromEntries([0,1,2,3].map(t=>[`uIr${t}`,{value:new ne(...e?e.col[t]:[0,0,0])}]))}},id="uniform float uIr;uniform vec2 uIrL,uIrR;uniform vec3 uIr0,uIr1,uIr2,uIr3;varying vec2 vEv;",sd="vEv=vec2(dot(bone(vec3(1.,0.,0.),0.),normalize(cameraPosition-vP)),dot(bone(vec3(0.,1.,0.),0.),normalize(cameraPosition-vP)));",rd=`if(eye>.5&&vGw>.1&&uIr>.5){vec2 e0=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/uIrR,e=e0+clamp(-vEv*.42,-.28,.28)*max(0.,1.-dot(e0,e0)),h=e0-uIrL;float r=length(e),re=length(e0),an=atan(e.y,e.x),w=0.;vec3 dk=uIr0,md=uIr1,lt=uIr2,gw=uIr3,g;
 #define DOT(c,rx,ry) smoothstep(1.08,.92,length((h-(c))/vec2(rx,ry)))
 if(uIr<1.5){g=mix(lt,dk,smoothstep(-.65,.45,e.y));g=mix(g,gw,.28*pow(.5+.5*sin(an*30.),3.)*smoothstep(.36,.55,r)*smoothstep(.85,.6,r)*smoothstep(.3,-.2,e.y));g=mix(g,dk,smoothstep(.40,.32,length(e-vec2(0.,.06))));g=mix(g,gw,smoothstep(.13,.07,abs(length(e-vec2(0.,-.02))-.64))*smoothstep(-.12,-.46,e.y));w=max(max(DOT(vec2(-.36,.38),.22,.27),DOT(vec2(.38,-.30),.11,.11)),max(DOT(vec2(.54,-.04),.065,.065),DOT(vec2(.18,-.52),.055,.055)));}
 else if(uIr<2.5){g=mix(lt,md,smoothstep(-.3,.6,e.y));g=mix(g,gw,pow(.5+.5*cos(an*14.),5.)*smoothstep(.24,.34,r)*smoothstep(.80,.50,r));g=mix(g,gw,.9*smoothstep(.55,.1,length((e-vec2(0.,-.55))/vec2(1.5,1.))));g=mix(g,dk,smoothstep(.29,.22,r));w=max(DOT(vec2(-.36,.38),.20,.20),DOT(vec2(.38,-.32),.12,.12));}
 else{g=mix(md*.85,dk,smoothstep(-.3,.25,e.y));g=mix(g,lt,.5*smoothstep(.5,.1,length((e-vec2(0.,-.6))/vec2(1.3,1.))));g=mix(g,dk,smoothstep(.38,.31,r));w=DOT(vec2(-.28,.16),.26,.085);}
 float rg=smoothstep(.28,.45,r)*smoothstep(.95,.62,r);g*=1.+(.16*sin(an*23.+r*9.)+.10*sin(an*57.-r*17.))*rg;g+=gw*(uIr<1.5?.24:uIr<2.5?.14:.30)*rg*smoothstep(.1,.9,dot(e/max(r,.001),normalize(vec2(.4,-.45))));
 g=mix(g,dk,smoothstep(.80,.93,re));b=mix(g,vec3(1.),w);}
`,ad=`if(eye>.5&&uIr>.5&&(vGw<.06||vGw>.1)){float ir=step(.1,vGw),ex=abs(abs(vH.x)-.0411),yo=uFold.x>0.?curve(uFold,abs(vH.x)):1.4545;c*=mix(vec3(1.),vec3(.66,.62,.76),smoothstep(-.0095,-.0005,vH.y-yo)*.75);c*=mix(vec3(1.),vec3(.82,.78,.84),(1.-ir)*smoothstep(.0105,.0215,ex));if(uLow.x>0.)c+=vec3(.20,.17,.16)*exp(-pow((vH.y-curve(uLow,abs(vH.x))-.0011)/.0006,2.))*smoothstep(.017,.006,ex);}
`;var hd={nagi:{lipY:1.37992,mouthW:.01187,bow:12.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],low:[1.42894,89e-5,.01117,.00239],seam:[1.43165,.00185,.00385,.00109],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.37527,mouthW:.01194,bow:10.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.45251,23e-5,-.00821,.00237],low:[1.43261,.00151,.00852,.00153],seam:[1.43462,.00192,.00308,8e-4],tip:"#d08a4e",shine:"#f3cfa6",cast:"#4a2b22",nape:0},kaya:{lipY:1.37794,mouthW:.0109,bow:8.3,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,gap:0,fold:[1.45217,78e-5,-.0073,.00216],low:[1.43186,.0019,.00729,.0015],seam:[1.434,.0026,.00248,66e-5],tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},ry={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},ay={ren:{bare:{cheek:["#eaa294",.1],lip:["#cf7a70",.5]},day:{cheek:["#e8937f",.17]}}},ud=n=>!!hd[n]&&!_n,ps=n=>new ne(...[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)/255)),Ih=([n,e])=>{let t=ps(n);return new Ye(t.x,t.y,t.z,e)};function Ul(n,e,t){let i={...ry[t],...(ay[e]||{})[t]||{}};n.uLipC.value.copy(Ih(i.lip)),n.uChk.value.copy(Ih(i.cheek)),n.uLid.value.copy(Ih(i.lid)),Lh(n,{})}function fd(n,e,t={}){Ul(n,e,"bare"),Lh(n,t)}var dd=Zf,Ph={fair:{name:"\u3059\u304D\u3068\u304A\u308B\u767D",tone:"#fcebe2",sh:[.99,1,1.03],dew:1.2,mark:[0,0,.12]},rose:{name:"\u8D64\u307F\u306E\u767D",tone:"#fbdcd6",sh:[1,.98,1.01],dew:1,mark:[0,0,.3]},base:{name:"\u307E\u3093\u4E2D\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f9e0d4",sh:[1,1,1],dew:1,mark:[0,0,0]},warm:{name:"\u9EC4\u307F\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f3d2b8",sh:[1.02,.99,.97],dew:.8,mark:[0,0,0]},peach:{name:"\u3064\u3084\u306E\u3042\u308B\u6843\u8272",tone:"#f8d3c2",sh:[1.02,.98,.99],dew:2.2,mark:[0,0,.22]},freckle:{name:"\u305D\u3070\u304B\u3059",tone:"#f8dac8",sh:[1.01,.99,.98],dew:.7,mark:[.15,1.1,.12]},mole:{name:"\u307B\u304F\u308D",tone:"#f8dfd0",sh:[1,.99,1],dew:1,mark:[0,0,.05],mole:[.0405,1.4275,-.0205,1.3775]},tan:{name:"\u590F\u306E\u65E5\u3084\u3051",tone:"#f2cfb8",sh:[.99,.98,.97],dew:1.1,mark:[1,.3,.16]},olive:{name:"\u30AA\u30EA\u30FC\u30D6",tone:"#dfbd97",sh:[1.02,1,.94],dew:.7,mark:[0,0,0]},wheat:{name:"\u3055\u3089\u3055\u3089\u306E\u5C0F\u9EA6\u8272",tone:"#d6a47f",sh:[.99,.98,.98],dew:.1,mark:[0,0,.04]},deep:{name:"\u3064\u3084\u306E\u3042\u308B\u6FC3\u3044\u5C0F\u9EA6\u8272",tone:"#bd8563",sh:[.95,.97,1],dew:1.8,mark:[0,0,0]},brown:{name:"\u6DF1\u3044\u8336",tone:"#8d5b44",sh:[.92,.95,1.02],dew:2,mark:[0,0,0]}},oy={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#f8dccb",mark:[.2,0,.02]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function Bh(n,e,t){let i=Ph[t]||oy[e]||Ph.base,s=ps(i.tone),r=ps(Ph.base.tone);n.uSkin.value.copy(s).divide(r),n.uMark.value.set(...i.mark,i.dew==null?1:i.dew),n.uSkSh.value.set(...i.sh||[1,1,1]),n.uMole.value.set(...i.mole||[9,9,9,9])}var od={none:{name:"\u3064\u3051\u306A\u3044",k:0},brown:{name:"\u306A\u3058\u3080\u8336",ring:"#24140f",mid:"#7a4a2c",lit:"#c98d58",edge:[.5,.12],ray:[0,0],size:1.02,k:.9},rim:{name:"\u9ED2\u3075\u3061",ring:"#120d12",mid:"#6b4230",lit:"#d39a63",edge:[1,.24],ray:[0,0],size:1.06,k:.9},honey:{name:"\u306F\u3061\u307F\u3064",ring:"#5a2f12",mid:"#c98426",lit:"#ffd977",in:["#8a4a18",.5],edge:[.35,.1],ray:[.5,1],size:1.02,k:1},hazel:{name:"\u30D8\u30FC\u30BC\u30EB",ring:"#2b2a18",mid:"#77803c",lit:"#cfcf86",in:["#a4602a",.9],edge:[.6,.13],ray:[.4,1],size:1.02,k:1},green:{name:"\u7070\u307F\u306E\u7DD1",ring:"#16302b",mid:"#5b8f7c",lit:"#c3e2cb",in:["#8a7a4a",.5],edge:[.7,.14],ray:[.45,1],size:1.03,k:1},gray:{name:"\u30B0\u30EC\u30FC",ring:"#23262e",mid:"#7d8894",lit:"#d8e0e6",in:["#6e5a4e",.45],edge:[.75,.15],ray:[.35,1],size:1.03,k:1},blue:{name:"\u96E8\u306E\u9752",ring:"#14284a",mid:"#4a86b8",lit:"#b5e2f4",edge:[.8,.14],ray:[.5,1],size:1.03,k:1},aqua:{name:"\u6C34\u8272",ring:"#0f4a5a",mid:"#3fb3bd",lit:"#c6f7ee",in:["#e2e08c",.45],edge:[.6,.12],ray:[.7,2],size:1.04,k:1},violet:{name:"\u3059\u307F\u308C",ring:"#2a1a4a",mid:"#8468b4",lit:"#dccbf4",edge:[.8,.15],ray:[.6,2],size:1.04,k:1},pink:{name:"\u3055\u304F\u3089\u8336",ring:"#4a1f28",mid:"#b56a72",lit:"#ffd0c8",in:["#8a4a36",.6],edge:[.55,.13],ray:[.5,3],size:1.04,k:1},gold:{name:"\u4E8C\u8272\u306E\u91D1\u3068\u9752",ring:"#132b4c",mid:"#3d7fae",lit:"#aee0f0",in:["#f0b43c",1],edge:[.9,.16],ray:[.8,1],size:1.05,k:1}};function Nh(n,e){let t=od[e]||od.none,i=s=>ps(s||"#000000");n.uLn0.value.set(...i(t.ring),t.k),n.uLn1.value.set(...i(t.mid),(t.size||1)-1),n.uLn2.value.set(...i(t.lit),(t.edge||[0])[0]),n.uLn3.value.set(...i((t.in||[])[0]),(t.in||[0,0])[1]),n.uLn4.value.set((t.edge||[0,.1])[1],...t.ray||[0,0],0)}var pd=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,Dh=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],Fh=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],ld=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],cd=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],ly=n=>n.toFixed(4),ir=(n,e,t,i)=>`const vec${i-t} ${n}[${e.length}]=vec${i-t}[${e.length}](${e.map(s=>`vec${i-t}(${s.slice(t,i).map(ly).join(",")})`).join(",")});`,cy=`${ir("LA",Dh,0,3)}${ir("LB",Dh,3,6)}${ir("RA",Fh,0,3)}${ir("RB",Fh,3,6)}${ir("FO",ld,0,4)}${ir("PA",cd,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${Dh.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${Fh.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${ld.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${cd.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,hy=`${cs}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uBow,uFull,uGap,uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;${$f}${id}varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${pd}
${cy}
float gs(float x,float w){x/=w;return exp(-x*x);}
${ed}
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
 if(head<.5){float jw=q0.y-1.336-ax*.12,ao=smoothstep(-.05,0.,jw)*step(ax,.07)*.35*step(1.26,q0.y);if(uWear>.5)ao=max(ao,max(smoothstep(.618,.672,q0.y)*step(ax,.2)*step(q0.y,.70)*.65,smoothstep(.268,.218,ax)*step(.19,ax)*step(1.1,q0.y)*.6));b*=mix(vec3(1.),vec3(.93,.80,.82),ao);
  // \u9996\u3068\u9396\u9AA8\uFF1A\u9AA8\u306E\u4E0B\u306E\u3046\u3059\u3044\u5F71\u3068\u3001\u4E0A\u306E\u660E\u308B\u3044\u7DDA\u3002\u306E\u3069\u306E\u4E0B\u306E\u304F\u307C\u307F\u3068\u3001\u9996\u3092\u659C\u3081\u306B\u901A\u308B\u3059\u3058\uFF082026-12-25\uFF09
  float fr=smoothstep(.1,.5,vB.z),yc=q0.y-(1.2760+ax*.14),on=smoothstep(.010,.022,ax)*smoothstep(.125,.085,ax)*fr,ng=ax-.009-(q0.y-1.268)*.55,cs=on*gs(yc+.0055,.0042)*.55+fr*gs(q0.x,.0075)*gs(q0.y-1.2790,.0070)*.60+smoothstep(-.1,.4,vB.z)*gs(ng-.0035,.0036)*smoothstep(1.270,1.282,q0.y)*smoothstep(1.330,1.305,q0.y)*.30;
  b*=mix(vec3(1.),vec3(.88,.70,.68),min(cs,1.)*(1.-ud));gloss+=vec3(1.,.95,.92)*on*gs(yc-.0015,.0026)*.05;}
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
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*(1.-step(.001,uLidO.a))*smoothstep(1.,.2,dot(e,e)));${td}}}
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
${rd}if(eye>.5&&vGw>.1&&uLn0.a>0.){ // \u30AB\u30E9\u30FC\u30B3\u30F3\u30BF\u30AF\u30C8\uFF1A\u3082\u3068\u306E\u7D75\u306E\u660E\u308B\u3055\u3092\u3001\u30EC\u30F3\u30BA\u306E\u8272\u306B\u304A\u304D\u304B\u3048\u308B
 vec2 e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x),lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.62,.80,min(b.r,min(b.g,b.b))),pu=smoothstep(.36,.42,length(e*vec2(1.05,.88)-vec2(0.,.02)));
 vec3 g=mix(uLn0.rgb,uLn1.rgb,smoothstep(.10,.42,lu));g=mix(g,uLn2.rgb,smoothstep(.42,.82,lu));g=mix(g,uLn3.rgb*(.55+.9*lu),uLn3.a*smoothstep(.72,.40,r));
 float w=uLn4.z<1.5?pow(.5+.5*sin(an*26.+2.*sin(an*7.)),2.)*smoothstep(.40,.62,r):uLn4.z<2.5?smoothstep(.10,-.02,abs(r-(.60+.13*abs(sin(an*4.))))-.03):smoothstep(.30,.12,length(vec2(fract(an*2.8648)-.5,(r-.70)*5.)));
 g=mix(g,uLn2.rgb*(.55+.6*lu),uLn4.y*w*.55*smoothstep(1.,.8,r)*(1.-.7*smoothstep(.0,.6,e.y)));g=mix(g,uLn0.rgb,uLn2.a*smoothstep(1.-uLn4.x*1.8,1.-uLn4.x*.5,r));b=mix(b,g,uLn0.a*(1.-wh)*pu);}
if(vGw>.06&&vGw<.1)b=vH.y>1.4650?mix(b,uBrowC.rgb,uBrowC.a):mix(b,uLine.rgb,uLine.a);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
${ad}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function md(n,e,t,i,s,r=.5){let a=hd[n],o={...Kf(),...nd(n),uLow:{value:new Ye(...a.low||[0,0,0,0])},uFold:{value:new Ye(...a.fold||[0,0,0,0])},uSeam:{value:new Ye(...a.seam||[0,0,0,0])},uGap:{value:a.gap??1},uOpen:{value:0},uSmile:{value:0},uBow:{value:a.bow??6},uFull:{value:a.full??1},uGrip:{value:0},uFig:jf(n),uCast:{value:ps(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new ne(1,1,1)},uSkSh:{value:new ne(1,1,1)},uMole:{value:new Ye(9,9,9,9)},uMark:{value:new Ye},uLn0:{value:new Ye},uLn1:{value:new Ye},uLn2:{value:new Ye},uLn3:{value:new Ye},uLn4:{value:new Ye(.1,0,0,0)},uTip:{value:ps(a.tip)},uShine:{value:ps(a.shine)},uGaze:{value:new ne},uFace:{value:new Ye},uLipC:{value:new Ye},uChk:{value:new Ye},uLid:{value:new Ye},uAtF:{value:new Ye(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};Ul(o,n,"bare"),Bh(o,n),Nh(o,"none");let c=`uniform float uSmile;uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);{float cm1=exp(-dot(m/.0075,m/.0075));o.y+=cm1*(uSmile*.0042-uFace.w*.0034);o.x+=s*cm1*uSmile*.0014;o.z-=cm1*uSmile*.0008;}return o*${s.toFixed(4)};}uniform vec4 uLineS;vec3 wing(){if(glow<.07||glow>.1||uLineS.x<.001)return vec3(0.);vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471);float k=max(0.,abs(q.x)-.0672);return q.y>1.4640?vec3(0.):vec3(sign(q.x)*.95,.62,-.75)*k*uLineS.x*${s.toFixed(4)};}
`,l=m=>m.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+wing()+(");return{mat:new Et({uniforms:Object.assign({},e.uniforms,Nt,t,o),side:Pt,fragmentShader:hy,vertexShader:`attribute vec3 cm;uniform float uAct[${i}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;varying vec2 vEv;`+gd(l(e.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${(a.lipY+.0018).toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`).replace(/\}\s*$/,sd+"}")}),U:o}}var uy=kl+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,gd=n=>n.replace("vec3 place(){",uy+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function vd(n,e){let t=n.attributes.glow,i=[];for(let a=0;a<t.count;a+=3){let o=t.getX(a);o>.06&&o<.1&&i.push(a,a+1,a+2)}let s=new Xt;for(let a in n.attributes)s.setAttribute(a,n.attributes[a]);s.setIndex(i);let r=new Tt(s,new Et({uniforms:e.mat.uniforms,side:Pt,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+e.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+e.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function xd(n,e,t,i=1,s={}){let r=n.material,a=new Tt(n.geometry,new Et({side:It,uniforms:Object.assign({},r.uniforms,Nt,e,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+gd(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${t.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${cs}${pd}uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;if(vT<0.&&vH.z>.04&&(abs(vH.x)<.021&&abs(vH.y-1.380)<.013||abs(abs(vH.x)-.041)<.0245&&abs(vH.y-1.441)<.0135))discard;${i?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var wd=window.LightJoints,kh=window.LightGait,sr=window.LightStride,fy=window.LightStand,Ol=window.LightWeight,ms=window.LightPeople,zh=window.TriCore,Vn=window.TriBike,$r=window.TriSwim,ta=window.TriBody,In=window.TriMuscle,dy={...Pf,...du},py={...Df,...pu},my={...Ff,...mu},{clamp:Kt,mix:Vl,ss:Uh,soft:Zw,sub:ea,add:Oh,len:zl,reach:gy,norm:yd,lerp:_d}=zh,vy={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...fu},Md=[["L","left",1],["R","right",-1]],Hl=(n,e,t)=>{if(t<=0)return n;if(t>=1)return e;let i={};for(let s in e){let r=n[s],a=e[s];i[s]=r==null?a:typeof a=="number"?Vl(r,a,t):a.map((o,c)=>Vl(r[c],o,t))}return i};ms.TABLE.asa=ms.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let n in ca)ms.TABLE[n]={body:{...ca[n]},...uu[n]},ta.MADE[n]=hu[n];var Hh=n=>Object.assign({},ms.get(n,"body"),ta.BASE,ta.MADE[n]);function bd(n,e){let t=Object.assign(Hh(n),e||{});return Object.assign(ms.TABLE[n].body,t,ta.girths(t)),ta.body(t)}async function Sd(n){let e=await mf(n),t={};for(let i of e.ids)t[i]=bd(i);return{ids:e.ids,body:i=>t[i],flesh:Hh,shape:(i,s)=>t[i]=bd(i,s),make:i=>wy(e,i,t[i])}}var xy=(n,e,t,i,s,r)=>{if(!bs[n])return fy.joints(n==="asa"?"rina":n,e,t,i);let a=ms.sway(r&&jl[n]?Object.assign({},bs[n],jl[n]):bs[n],n,i),o=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*t],br:.25*t});if(s){let c=Math.sin(i*.37)*.6+Math.sin(i*.83+1)*.4,l=s.f.shrug;o.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*l],o.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],o.pdrop=a.pdrop*(1+.25*c),o.hy=a.hy+s.hx,o.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let d of r?["aL","fL"]:["aL","aR","fL","fR"])o[d]=[a[d][0]*(1+.05*s.breath-.35*l),a[d][1],a[d][2]+.012*c+(d[0]==="f"?.12:.05)*l]}return wd.joints({q:o,yaw:e,bank:0},[0,0,0])},yy=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,_y=`${cs}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${_n?"":`{${yy}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,Gl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],My=n=>{n=Kt(n,2,6.5);let e=0;for(;e<Gl.length-2&&n>Gl[e+1][0];)e++;let[t,i]=Gl[e],[s,r]=Gl[e+1];return Math.min(1,Vl(i,r,(n-t)/(s-t))/sr.stepLen(n))},by=n=>(n.aR=yd(_d(n.aR,[-.34,-.9,-.26],.68)),n.fR=yd(_d(n.fR,[-.16,-.3,.94],.68)),n);function wy(n,e,t){let i=n.make(e),s=i.h,r=new sn,a=new Float32Array(In.N*2),o={uInk:{value:new ot(1,1,1)},uBg:Nt.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new ot(1,.36,.12)},uAct:{value:a}},c=Hh(e),l=i.body.geometry.toNonIndexed(),d=l.attributes.position,m=d.count,f=l.attributes.si.array,v=l.attributes.sw.array,x=l.attributes.normal.array,E=l.attributes.mu.array,_=i.U.uLo.value,h=i.U.uSz.value,y=new Float32Array(m*3);for(let U=0;U<m;U++){let ce=0;for(let Me=1;Me<4;Me++)v[U*4+Me]>v[U*4+ce]&&(ce=Me);let re=_.x+d.getX(U)*h.x,Y=_.y+d.getY(U)*h.y,le=_.z+d.getZ(U)*h.z,Z=l.attributes.sway.array[U]>0,[ae,me]=Z?[0,0]:In.where(re,Y,le,x[U*3+2]/127,x[U*3+1]/127,ii[f[U*4+ce]]);y[U*3]=U%3,y[U*3+1]=ae+(re<0?In.N:0),y[U*3+2]=me,ae===8&&me>0&&(E[U*4]=(re>0?0:4)+3,E[U*4+1]=Math.round(me*127))}l.setAttribute("cm",new Lt(y,3)),l.deleteAttribute("line");let S=i.body.material,A=ud(e)?md(e,S,o,In.N*2,ws[e]||.9,Kt(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,T=A?A.mat:new Et({uniforms:Object.assign({},S.uniforms,Nt,o),side:Pt,fragmentShader:_y,vertexShader:`attribute vec3 cm;uniform float uAct[${In.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(ws[e]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(ws[e]?".036":".055")+",q.z)*step("+(ws[e]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),w=new Tt(l,T);w.frustumCulled=!1,r.add(w),A&&r.add(xd(i.line,{},ws[e]||.9,A.U.uNape.value,A.U),vd(l,A));let p=A?Qf(e,e.charCodeAt(0)+e.length):null,b={color:new ot(1,1,1)},D=new $s(Nf);r.add(D.mesh),D.mesh.visible=!1;let u=new ot,g=kh.create({},s),M=sr.create(dy[e]||{},s),R=Ol.create(vy[e],ms.get(e,"wear")),I=In.create(),C=Vn.create(py[e],s),P=$r.create(my[e],s),k=M.st.len||1;sr.stand(M,0),sr.go(M);let V=0,G=2,q="",$=0,O={k:0},B=new ne,z=U=>i.bone(U,B).toArray(),W=(U,ce,re)=>wd.joints({q:U,yaw:ce,lo:U.lo,bank:-(re||0)},[0,0,0]),J=ca[e]?3:2;function j(U,ce,re,Y){let le=Oh(ce,U.hiL.map((me,Me)=>(me+U.hiR[Me])/2*s)),Z={dt:0,bb:re.bb,wind:re.wind,lid:re.lid,blink:re.blink,smile:re.smile},ae=ce;for(let me=0,Me=Y?J:1;me<Me;me++){i.set(U,ae,Z);let ve=z("leftUpperLeg"),Pe=z("rightUpperLeg");if(ae=ae.map((Ce,Te)=>Ce+le[Te]-(ve[Te]+Pe[Te])/2),Y)for(let[Ce,Te]of Md){let ie=z(Te+"UpperArm"),Le=z(Te+"LowerArm"),N=z(Te+"Hand"),he=le.map((Xe,He)=>Xe-(ve[He]+Pe[He])/2),De=Oh(ie,he),Ne=ea(U["el"+Ce],U["sh"+Ce]),[xe,st]=gy(De,Y[Ce],zl(ea(Le,ie)),zl(ea(N,Le)),Ne);U["el"+Ce]=Oh(U["sh"+Ce],xe,.25),U["fd"+Ce]=st}}return i.set(U,ae,re),ae}{let U=[0,1].map(ce=>{let re=Vn.create({},s);for(let Me=0;Me<90;Me++)Vn.step(re,{v:9,lean:ce},.05);let Y=Vn.body(re,Vn.pose(re),{unit:1,at:[0,0,0]});j(Y,[0,0,0],{dt:0});let le=z("leftUpperArm"),Z=z("rightUpperArm"),ae=z("leftLowerArm"),me=z("leftHand");return{sh:[(le[0]-Z[0])/2/s,((le[1]+Z[1])/2-Vn.GEOM.bb)/s,(le[2]+Z[2])/2/s],ua:zl(ea(ae,le))/s,fa:zl(ea(me,ae))/s}});Vn.tune(C,U[0].sh,U[1].sh,U[0].ua,U[0].fa)}let ee;return{id:e,root:r,look:o,bikeMat:b,face:U=>{U||(ee=null)},play:(U,ce)=>ee&&ee.play(U,ce),hurt:()=>ee&&ee.hurt(),dressy:!!A,makeup:U=>A&&Ul(A.U,e,U),skin:U=>A&&Bh(A.U,e,U),lens:U=>A&&Nh(A.U,U),cosme:U=>A&&fd(A.U,e,U),care:U=>A&&dd(A.U,U),body:t,act:I.act,bike:C,run:M,get hit(){return q},get stroke(){return P.ph},head:()=>i.bone("head"),bone:U=>i.bone(U),set(U,ce,re){q="";let Y=U.yaw,le=Math.sin(Y),Z=Math.cos(Y),ae=[U.x,U.y,U.z];V+=((U.air?1:0)-V)*(1-Math.exp(-re/.07)),(G-=re)<-.14&&(G=2+Math.random()*3);let me={dt:re,wind:[0,0,0],blink:G<0?1:0,lid:G<0?1:0,smile:U.joy?.7:.15,mouth:0,ef:0};if(D.mesh.visible=U.mode==="bike"&&!U.ride,p){let Me=null;if(U.look){let N=i.bone("head",B),he=U.look[0]-N.x,De=U.look[1]-N.y-.06,Ne=U.look[2]-N.z,xe=Math.atan2(he*Math.cos(Y)-Ne*Math.sin(Y),he*Math.sin(Y)+Ne*Math.cos(Y));Me=[Kt(xe,-.95,.95),Kt(Math.atan2(De,Math.hypot(he,Ne)),-.4,.4)]}ee===void 0&&(ee=Cf(this,e));let ve=U.feel;if(ee){let N=ee.body(ve,Me,U.body);Me=N.look,ve=N.feel}let Pe=p.step(re,ve,Me,U.v>.5?1:0,U.body),Ce=Pe.f,Te=A.U;me.blink=me.lid=Math.max(Pe.blink,.42*Ce.squint);{let N=Math.max(Pe.smile,U.joy?.85:0),he=Kt((N-.45)/.35,0,1),De=he*he*(3-2*he);Te.uSmile.value=N*(1-De)*1.5,me.smile=N*De}me.bb=Pe.breath*1.1;let ie=Kt((Pe.x-Pe.hx)*1.5,-1,1),Le=Kt((Pe.y-Pe.hy)*2.4,-1,1);Te.uGrip.value=U.hold?1:0;{let N=.02+.09*Ce.sad;Te.uIrL.value.set(N*Math.sin(ce*1.1),.5*N*Math.cos(ce*1.7))}Te.uOpen.value=Kt(me.smile*4,0,1),Te.uGaze.value.set(.0046*ie,.003*Le,-.007*Kt(me.blink*2-1,0,1)),Te.uFace.value.set(Ce.brow-.35*Ce.squint+.06*Pe.breath,Ce.knit+.3*Ce.squint,Ce.squint+.5*me.smile,Ce.sad),ee&&(me.blink=me.lid=Pe.blink,me.smile=0)}if(U.ride){let Me=U.go||0;me.wind=[-le*Me*.035,.012*Me,-Z*Me*.035],U.ride.kind==="scooter"?j(Vf(zh,s,U),ae,me,U.ride.hands):j(Wf(zh,s,U),ae,me),In.rest(I,re)}else if(U.mode==="bike"){let Me=Math.tan(Kt(U.tilt||0,-1,1)),ve=!U.coast&&!U.air&&!U.dash&&Me>(O.k>.5?.04:.08)&&U.v<9&&U.v>.8?1:0;O.k=ve,Vn.step(C,{v:U.v,lean:U.dash?1:0,stand:ve,coast:U.coast,air:U.air},re);let Pe=Vn.pose(C),Ce={yaw:Y,bank:U.bank||0,slope:Me},Te=Vn.body(C,Pe,{unit:1,at:[0,0,0],...Ce}),ie=Vn.parts(C,{at:ae,...Ce});me.wind=[-le*U.v*.035,.012*U.v,-Z*U.v*.035],j(Te,ae,me,{L:ie.wristL,R:ie.wristR}),In.rest(I,re);let Le=b.color.getRGB(u,Gt).toArray(),N=o.uInk.value.toArray();D.begin(),kf(D,ie,0,Le,N.map((he,De)=>Vl(he,Le[De],.45)),!_n),D.end()}else if(U.mode==="swim"){let Me=Math.sin(ce*1.7)*.05;U.dash&&!P.one&&P.push<.6&&$r.pull(P),$r.step(P,{v:U.v,under:U.surf?0:1,push:U.dash?1:Kt(U.v/3.4,0,.85)},re);let ve=Uh(P.sp),Pe=$r.body(P,$r.pose(P,{}),{unit:1,at:[0,0,0],yaw:Y,pitch:U.pitch||0,bank:U.bank||0});P.hit&&U.surf&&(q=P.hit),me.wind=[-le*U.v*.05+Z*Me,.07*(1-ve)-(U.vy||0)*.05,-Z*U.v*.05-le*Me],j(Pe,ae,me),In.rest(I,re)}else{let Me=U.v,ve=Uh((Me-1.9)/.9),Pe=re?(Me-$)/re:0;$=Me,kh.step(g,Math.min(Me,2.4),re,U.slope||0),M.st.len=k*My(Math.max(Me,2.2)),sr.step(M,{v:Math.max(Me,2.2),a:Kt(U.acc==null?Pe:U.acc,-5,5),slope:U.slope||0},re),!U.air&&Me>.4&&(q=Me>2.2?M.hit:g.hit);let Ce=U.hold?by:N=>N,Te=ve<1?W(Ce(kh.pose(g,Math.sin(ce*1.7)*.4)),Y):null;if(ve>0){let N=sr.pose(M,{dig:Kt((Me-4.5)/3.5,0,.55)});U.air&&(M.load=0),Ol.body(R,M,N,re);let he=W(Ce(N),Y,U.bank);Te=Te?Hl(Te,he,ve):he}let ie=Kt(1-Me/.5,0,1);ie>0&&(Te=Hl(Te,xy(e,Y,Math.sin(ce*1.7),ce,p,U.hold),ie)),V>.01&&(Te=Hl(Te,W(U.climb?Of(Kt((U.y-U.climb.from)/Math.max(.3,U.climb.y-U.climb.from),0,1)):Zr(U.vy||0,ce),Y),Uh(V))),U.squat&&(Te=Hl(Te,W(Uf(U.squat,U.load?1:-1),Y),Kt(U.squat*3,0,1))),U.air||ve<=0?In.rest(I,re):In.step(I,M,re,{acc:U.acc||0,slope:U.slope||0});let Le=M.v;M.v=Me/s,Ol.soft(R,M,Te,Y,re),M.v=Le,Md.forEach(([N],he)=>{let De=I.act[N],Ne=R.mu,xe=Ol.P.bulge;Ne[he*4][0]=xe[0]*De[1]*c.muL,Ne[he*4+1][0]=xe[1]*De[2]*c.muL,Ne[he*4+2][0]=xe[2]*De[3]*c.muL,Ne[he*4+3][0]=.006*De[8]*c.muU}),me.weight=R,i.set(Te,ae,me)}ee&&p&&ee.step(re,p.f,{smile:p.smile,joy:U.joy,body:U.body,t:ce}),this.lid=me.lid,a.set(I.act.L,0),a.set(I.act.R,In.N)}}}var Sy={none:0,poplin:1,jersey:2,linen:3,denim:4,rib:5,organza:6,tights:7,skin:8,leather:9,rubber:10,wood:11,mesh:12,seer:13},Ay=`${kl}attribute vec4 si,sw;attribute vec3 ex;uniform vec4 uB[66];uniform vec4 uBr;uniform vec3 uLo,uSz,uAt,uSway,uHip;uniform vec4 uStick;uniform vec3 uAim;uniform vec3 uGrip,uHang[2],uJ[6],uArm[6];uniform vec3 uRope[16];uniform float uRopeOn;uniform float uInk,uSink,uDent,uH,uGrow,uPad,uEdge,uCape;uniform vec2 uLift,uSheet,uTuck,uDrape;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY,vS;uniform float uDen;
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
  if(uDent>0.&&q.y<1.2&&abs(q.x)<.4&&hg<.001)for(int i=0;i<6;i+=3)for(int j=0;j<2;j++){if(j==0&&uDent<.048)continue;vec3 a=uArm[i+j],b=uArm[i+j+1]-a,o=p-a;float t=clamp(dot(o,b)/dot(b,b),.1,j==0?1.:1.5);float h=min(max(0.,uDent-length(o-b*t)),uDent>.06?.028:1.);if(h>0.){vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y))-p.xz;p.xz+=normalize(c)*h;p+=normalize(bone(normal,0.))*min(h,.003);/* \u3059\u305D\u306E\u6298\u308A\u8FD4\u3057\u306F\u3001\u3046\u3089\u3078 */}}
  // \u8155\u304C\u3001\u307E\u308B\u3054\u3068\u670D\u306E\u4E2D\u306B\u5165\u3063\u3066\u3044\u308B\u6642\uFF1A\u305D\u306E\u5411\u304D\u306E\u5E03\u3092\u3001\u8155\u3088\u308A\u5185\u304C\u308F\u307E\u3067\u5F15\u304F
  if(uDent>0.&&q.y<1.2&&abs(q.x)<.4&&hg<.001)for(int i=0;i<6;i+=3){vec3 e=uArm[i+1],w=uArm[i+2],m=w+(w-e)*.42;if(e.y-m.y<.16)continue;float t=clamp((e.y-p.y)/(e.y-m.y),0.,1.);vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y)),d=p.xz-c,o=mix(e,m,t).xz-c;float r=length(d);d/=max(r,.001);float al=dot(o,d);if(al<.06)continue;float side=abs(o.x*d.y-o.y*d.x),lim=max(.07,al-uDent+side*side*24.+max(0.,m.y-p.y)*1.3+max(0.,p.y-e.y)*1.3),h=clamp(.5+.5*(r-lim)/.02,0.,1.);p.xz=c+d*(mix(r,lim+.35*clamp(r-lim,0.,.012),h)-.02*h*(1.-h));/* \u91CD\u306D\u305F\u3048\u308A\u3084\u5E03\u304C\u3001\u540C\u3058\u6240\u307E\u3067\u3078\u3053\u3093\u3067\u6D88\u3048\u306A\u3044\u3088\u3046\u306B\u3001\u539A\u307F\u3092\u5C11\u3057\u6B8B\u3059 */}
  return p;}
void main(){vU=uv;vM=uv*uSheet;vec3 q=uLo+position*uSz+normal*uGrow,p=put(q),n=normalize(bone(uCape>0.?normal:fign(q,normal),0.));if(uStick.w>.5){/* \u624B\u306B\u6301\u3064\u9577\u3044\u7269\uFF1A\u306B\u304E\u308B\u6240\u304B\u3089\u3001uStick \u306E\u5411\u304D\u3078\u307E\u3063\u3059\u3050 */vec3 d=uStick.xyz,a=normalize(cross(uAim,d)),b=cross(d,a);p=uGrip-d*q.y+a*q.x+b*q.z;n=normalize(-d*normal.y+a*normal.x+b*normal.z);}if(uRopeOn>.5){/* \u30DE\u30D5\u30E9\u30FC\u306E\u306F\u3057\uFF1A\u3072\u3082\u306E\u70B9\u306E\u306A\u3089\u3073\u306B\u3001\u5E03\u3092\u306E\u305B\u308B */int k=int(si.x+.5)*8;float t=clamp(-q.y/.1,0.,6.999),f=fract(t);int i=k+int(t);vec3 a=uRope[i],b=uRope[i+1],pa=i>k?uRope[i-1]:a*2.-b,pd=i<k+6?uRope[i+2]:b*2.-a;vec3 c=.5*(2.*a+(b-pa)*f+(2.*pa-5.*a+4.*b-pd)*f*f+(3.*(a-b)+pd-pa)*f*f*f),T=normalize(.5*((b-pa)+(4.*pa-10.*a+8.*b-2.*pd)*f+3.*(3.*(a-b)+pd-pa)*f*f));c+=T*max(0.,-q.y-.7);vec3 r=cross(vec3(0.,1.,0.),uAim);float w=.5*sin(q.y*7.+float(k))+uRopeOn-1.;r=normalize(r-T*dot(r,T));vec3 m=cross(r,T);vec3 S=r*cos(w)+m*sin(w),N=cross(S,T);p=c+S*q.x-N*q.z;n=normalize(S*normal.x-N*normal.z-T*normal.y);}vY=q.y;
  if(ex.x>.004||ex.z>.004||uCape>0.){vec3 a=normalize(abs(normal.y)>.9?cross(normal,vec3(1.,0.,0.)):cross(normal,vec3(0.,1.,0.))),b=cross(normal,a);float ee=mix(.004,.014,ex.x);/* \u9577\u3044\u3059\u305D\u306F\u3001\u5E83\u3081\u306B\u898B\u3066\u3001\u5F71\u306E\u3055\u304B\u3044\u3092\u306A\u3081\u3089\u304B\u306B */vec3 m=cross(put(q+a*ee)-p,put(q+b*ee)-p);float l=length(m);if(l>1e-7){m/=l;float far=smoothstep(.3,.8,ex.x);/* \u5927\u304D\u304F\u6301\u3061\u4E0A\u304C\u3063\u305F\u5E03\u306F\u3001\u9AA8\u306E\u5411\u304D\u304C\u3042\u3066\u306B\u306A\u3089\u306A\u3044\uFF1A\u3044\u307E\u306E\u5E03\u306E\u9762\u306E\u5411\u304D\u3092\u305D\u306E\u307E\u307E\u4F7F\u3046 */n=normalize(mix(n,far<.5&&dot(m,n)<0.?-m:m,mix(.85,1.,far)));}}
  p+=n*.0045*ex.x;/* \u3059\u305D\u306E\u6298\u308A\u8FD4\u3057\u306E\u5185\u3068\u5916\u304C\u3001\u540C\u3058\u5834\u6240\u306B\u91CD\u306A\u3089\u306A\u3044\u3088\u3046\u306B */
  /* \u30B1\u30FC\u30D7\u306E\u5F71\u304C\u3001\u89D2\u3070\u3063\u305F\u304B\u305F\u307E\u308A\u306B\u306A\u3089\u306A\u3044\u3088\u3046\u306B\uFF1A\u9762\u306E\u5411\u304D\u3092\u3001\u4F53\u306E\u307E\u308F\u308A\u306E\u306A\u3081\u3089\u304B\u306A\u4E38\u307F\u3078\u5BC4\u305B\u308B */if(uCape>0.){vec2 c=mix(uHip.xz,(uArm[0].xz+uArm[3].xz)*.5,smoothstep(.9,1.2,q.y));vec3 o=normalize(vec3(normalize(p.xz-c),.30)).xzy;n=normalize(mix(n,dot(o,n)<0.?-o:o,.93*smoothstep(1.27,1.20,q.y)));}
  /* \u30BF\u30A4\u30C4\u306E\u7CF8\u306E\u6DF7\u307F\u3050\u3042\u3044\uFF1A\u592A\u3044\u6240\u307B\u3069\u306E\u3073\u3066\u3001\u3046\u3059\u3044\u3002\u8DB3\u9996\u306F\u6DF7\u3080\u3002\u3072\u3056\u3092\u66F2\u3052\u308B\u3068\u3001\u524D\u306F\u306E\u3073\u3066\u3046\u3059\u304F\u3001\u3046\u3089\u306F\u5BC4\u3063\u3066\u6FC3\u3044 */vS=1.;if(uDen>0.){int i=q.x>0.?0:3;vec3 a=normalize(uJ[i+1]-uJ[i]),b=normalize(uJ[i+2]-uJ[i+1]);float bend=clamp(1.-dot(a,b),0.,1.),k=(q.y-.47)/.075,near=exp(-k*k)*bend,ank=exp(-pow((q.y-.12)/.03,2.));vS=mix(1.3,.84,smoothstep(.13,.68,q.y))*(1.+ank*.3)*(1.+near*(normal.z>0.?-.45:.8));}
  vN=n;vP=p*uH+uAt;/* \u8F2A\u90ED\u7DDA\uFF1A\u5916\u3078\u5C11\u3057\u3075\u304F\u3089\u307E\u305B\u305F\u88CF\u306E\u9762 */if(uEdge>0.)vP+=n*max(.0004,distance(cameraPosition,vP)*uEdge);vec4 e=viewMatrix*vec4(vP,1.);gl_Position=projectionMatrix*e;/* \u5916\u306E\u670D\u307B\u3069\u3001\u5965\u884C\u304D\u3060\u3051\u5C11\u3057\u624B\u524D\u306B\u7F6E\u304F\uFF1A\u91CD\u306A\u308A\u304C\u3074\u3063\u305F\u308A\u306E\u6240\u3067\u3001\u4E0B\u306E\u670D\u3084\u808C\u304C\u3061\u3089\u3064\u304B\u306A\u3044 */e.z+=mix(uLift.x,uLift.y,smoothstep(1.19,1.25,q.y))-(uEdge>0.?max(uCape*.12,uInk):0.);/* y\uFF1D\u80A9\u3072\u3082\u306E\u6240 */e.z-=uSink*smoothstep(.185,.135,abs(q.x))*smoothstep(1.1,1.16,q.y);/* \u8155\u3092\u4E0B\u308D\u3059\u3068\u3001\u80A9\u306E\u808C\u304C\u524D\u3078\u3075\u304F\u3089\u3080\uFF1A\u305D\u3067\u3050\u308A\u306E\u6240\u306F\u3001\u5E03\u3092\u624B\u524D\u306B\u898B\u305B\u308B */if(uEdge>0.&&abs(q.x)<.06&&q.y>.7&&q.y<.93)e.z-=.03;/* \u307E\u305F\u306E\u6298\u308A\u76EE\u3067\u3001\u8F2A\u90ED\u7DDA\u304C\u9ED2\u3044\u7A74\u306B\u898B\u3048\u306A\u3044\u3088\u3046\u306B */vec4 g=projectionMatrix*e;gl_Position.z=g.z/g.w*gl_Position.w;}`,Ty=`${cs}
uniform sampler2D map;uniform vec4 uBack;uniform vec3 uTone,uUnder,uBase,uDim;uniform float uEdge,uToon,uWeave,uAmt,uAlpha,uDen,uGloss,uScale,uDepth;uniform vec2 uClip;uniform vec4 uFine;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY,vS;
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
  float lum=dot(b,vec3(.3,.59,.11));vec3 bs=mix(b,clamp(mix(vec3(lum),b,1.22),0.,1.)*mix(vec3(.95,.95,1.03),uDim,uToon),(1.-l)*(1.-skin));
  vec3 c=bs*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;vec3 hv=normalize(uSun+v);float h=max(0.,dot(n,hv));
  c+=uSunC*(skin*.03*pow(h,22.)+uGloss*pow(h,mix(18.,60.,uGloss)))*l;
  c+=uSkyC*(.10+.06*skin)*pow(1.-nv,3.2)*(.35+.65*up);
  // \u900F\u3051\u308B\u5E03\uFF1A\u6B63\u9762\u306F\u3046\u3059\u304F\u3001\u6A2A\u304B\u3089\u898B\u305F\u6240\u30FB\u3072\u3060\u30FB\u3075\u3061\u30FB\u67C4\u306E\u6240\u306F\u6FC3\u3044
  if(uAlpha<1.){float thin=pow(1.-nv,1.6),pr=smoothstep(.03,.14,distance(t.rgb,uBase))*.62;a=clamp(uAlpha+(1.-uAlpha)*max(thin*.75,pr),0.,1.);a=mix(a,min(1.,a+.10*(hgt-.5)),fine);if(!gl_FrontFacing)a*=.8;c*=1.08;}
  if(uDepth>.5){gl_FragColor=vec4(0.);return;}
  /* \u767D\u3044\u5E03\u304C\u3001\u65E5\u306A\u305F\u3067\u771F\u3063\u767D\u306B\u3064\u3076\u308C\u306A\u3044\u3088\u3046\u306B */if(skin<.5)c=mix(c,.8+.19*(1.-exp(-(c-.8)/.19)),step(.8,c));
  gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),a);}`;function Gh(n,e,t,i){let s=o=>{let c=new ne(1,1,1);return o&&c.set(...[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)/255)),c},r=Object.assign({},Nt,n,{map:{value:t},uLo:{value:new ne(...e.lo)},uSz:{value:new ne(...e.hi.map((o,c)=>o-e.lo[c]))},uSheet:{value:new it(...e.size)},uBack:{value:new Ye(...i.back?s(i.back).toArray():[0,0,0],i.back?1:0)},uTone:{value:i.tone&&i.tone.isVector3?i.tone:s(i.tone)},uBase:{value:s(i.base)},uUnder:{value:i.under&&i.under.isVector3?i.under:s(i.under)},uWeave:{value:Sy[i.weave||"none"]},uAmt:{value:i.amt==null?i.weave&&i.weave!=="none"?1:0:i.amt},uAlpha:{value:i.alpha==null?1:i.alpha},uDen:{value:i.den||0},uGloss:{value:i.gloss||0},uScale:{value:i.scale||1},uGrow:{value:i.grow||0},uDepth:{value:0},uStick:{value:i.stick||new Ye(0,0,0,0)},uAim:{value:i.aim||new ne(0,0,1)},uGrip:{value:i.grip||new ne},uCape:{value:i.cape||0},uEdge:{value:i.edge||0},uToon:{value:i.toon||0},uDrape:{value:new it(...i.drape||[2.2,1])},uDent:{value:i.dent||0},uSink:{value:i.sink||0},uRope:{value:i.rope||Array.from({length:16},()=>new ne)},uRopeOn:{value:i.rope?1:0},uInk:{value:i.ink||0},uDim:{value:new ne(...i.dim||[.95,1,1.12])},uFine:{value:new Ye(...i.fine?i.fine.slice(0,4):[-9,-9,99,99])},uPad:{value:i.pad||0},uLift:{value:new it(i.lift||0,i.strap||i.lift||0)},uTuck:{value:new it(...i.tuck||[0,0])},uClip:{value:new it(...i.clip||[-9,9])}}),a=o=>new Et(Object.assign({uniforms:r,vertexShader:Ay,fragmentShader:Ty,side:Pt},o));return i.edge?[a({side:It})]:i.alpha<1?[a({colorWrite:!1,depthWrite:!0}),a({transparent:!0,depthWrite:!1,depthFunc:Os})]:[a({})]}var Ey=n=>()=>(n=n*1664525+1013904223>>>0,n/4294967296),Xh=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),Ry=n=>"#"+n.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join(""),Xi=(n,e,t)=>{let i=Xh(n),s=Xh(e);return Ry(i.map((r,a)=>r+(s[a]-r)*t))},ft=Math.PI*2,rr=(n,e,t,i)=>{let[s,r,a,o]=n,c=0;for(let l=r-e;l<r+o+e;l+=e*.86,c++)for(let d=s-e+c%2*e/2;d<s+a+e;d+=e)i(d+(t()-.5)*e*.34,l+(t()-.5)*e*.34,t)},Vh=(n,e)=>{n.beginPath();let t=e.length,i=(r,a)=>[(r[0]+a[0])/2,(r[1]+a[1])/2],s=i(e[t-1],e[0]);n.moveTo(...s);for(let r=0;r<t;r++)n.quadraticCurveTo(...e[r],...i(e[r],e[(r+1)%t]));n.fill()},Wh={none(){},stripe(n,e,t){n.fillStyle=t.c;for(let i=Math.ceil(e[1]/t.g)*t.g;i<e[1]+e[3];i+=t.g)t.from!=null&&i<t.from||t.to!=null&&i>t.to||(n.fillRect(e[0],i,e[2],t.w),t.twin&&n.fillRect(e[0],i+t.w*2.1,e[2],t.w))},pin(n,e,t){n.fillStyle=t.c;let i=Math.ceil(e[2]/2/t.g);for(let s=-i;s<=i;s++){let r=s*t.g+(t.off||0);n.fillRect(r-t.w/2,e[1],t.w,e[3]),t.twin&&n.fillRect(r+t.w*1.6,e[1],t.w,e[3]),t.c2&&(n.fillStyle=t.c2,n.fillRect(r+t.g/2-t.w*.2,e[1],t.w*.4,e[3]),n.fillStyle=t.c)}},gingham(n,e,t){n.fillStyle=t.c,n.globalAlpha=.5;for(let i=Math.floor(e[0]/t.g)*t.g;i<e[0]+e[2];i+=t.g)n.fillRect(i,e[1],t.g/2,e[3]);for(let i=Math.floor(e[1]/t.g)*t.g;i<e[1]+e[3];i+=t.g)n.fillRect(e[0],i,e[2],t.g/2);n.globalAlpha=1},madras(n,e,t){let i=[[0,.5,t.c],[.62,.06,t.c2],[.76,.14,t.c3||t.c2],[.94,.03,t.c2]];for(let s of[0,1])for(let[r,a,o]of i){n.fillStyle=o,n.globalAlpha=.42;let c=e[s],l=c+e[2+s];for(let d=Math.floor(c/t.g)*t.g+r*t.g;d<l;d+=t.g)s?n.fillRect(e[0],d,e[2],a*t.g):n.fillRect(d,e[1],a*t.g,e[3])}n.globalAlpha=1},dots(n,e,t,i){n.fillStyle=t.c;let s=t.g,r=0;for(let a=Math.floor(e[1]/s)*s;a<e[1]+e[3]+s;a+=s*.5,r++)for(let o=Math.floor(e[0]/s)*s+r%2*s/2;o<e[0]+e[2]+s;o+=s)n.beginPath(),n.arc(o,a,t.w,0,ft),n.fill()},leaf(n,e,t,i){rr(e,t.g,i,(s,r,a)=>{n.save(),n.translate(s,r),n.rotate(a()*ft);let o=t.g*(.42+.16*a());if(a()<.62){n.fillStyle=a()<.5?t.c:t.c2;for(let c=-4;c<=4;c++)n.save(),n.rotate(c*.3),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(o*.12,o*.5,0,o*(1-Math.abs(c)*.09)),n.quadraticCurveTo(-o*.12,o*.5,0,0),n.fill(),n.restore()}else{n.fillStyle=t.c3;for(let c=0;c<5;c++)n.save(),n.rotate(c*ft/5),Vh(n,[[0,0],[o*.3,o*.22],[o*.26,o*.56],[0,o*.5],[-o*.26,o*.56],[-o*.3,o*.22]]),n.restore();n.fillStyle=t.c4||t.c,n.beginPath(),n.arc(0,0,o*.1,0,ft),n.fill()}n.restore()})},floret(n,e,t,i){rr(e,t.g,i,(s,r,a)=>{n.save(),n.translate(s,r),n.rotate(a()*ft);let o=t.g*(.17+.07*a());n.strokeStyle=t.c2,n.lineWidth=t.g*.03,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(o*.8,-o*1.1,o*.4,-o*2.3),n.stroke(),n.fillStyle=t.c2,Vh(n,[[o*.5,-o*1.2],[o*1.5,-o*1.1],[o*1.1,-o*1.8]]),n.fillStyle=a()<.7?t.c:t.c3||t.c;for(let c=0;c<5;c++)n.beginPath(),n.arc(Math.cos(c*ft/5)*o*.62,Math.sin(c*ft/5)*o*.62,o*.46,0,ft),n.fill();n.fillStyle=t.c4||"#f6d670",n.beginPath(),n.arc(0,0,o*.32,0,ft),n.fill(),n.restore()})},ripple(n,e,t,i){rr(e,t.g,i,(s,r,a)=>{let o=3+Math.floor(a()*3),c=a()*ft,l=t.g*(.08+.03*a());n.strokeStyle=a()<.75?t.c:t.c2;for(let d=1;d<=o;d++)n.lineWidth=t.g*.022*(1.4-d/o*.7),n.beginPath(),n.ellipse(s,r,l*d*1.35,l*d*.8,0,c+d*.7,c+d*.7+ft*(.62+.3*a())),n.stroke();a()<.3&&(n.fillStyle=t.c3,n.beginPath(),n.arc(s+l,r+l*.4,t.g*.03,0,ft),n.fill())})},pinwheel(n,e,t,i){rr(e,t.g,i,(s,r,a)=>{let o=t.g*(.24+.12*a()),c=[t.c,t.c2,t.c3];n.save(),n.translate(s,r),n.rotate(a()*ft);let l=Math.floor(a()*3);for(let d=0;d<4;d++)n.save(),n.rotate(d*ft/4),n.fillStyle=c[(l+d%2)%3],n.beginPath(),n.moveTo(0,0),n.lineTo(o,0),n.quadraticCurveTo(o*.9,o*.62,o*.42,o*.46),n.closePath(),n.fill(),n.restore();n.fillStyle=t.c4||"#fff",n.beginPath(),n.arc(0,0,o*.13,0,ft),n.fill(),n.restore()})},asagao(n,e,t,i){rr(e,t.g,i,(s,r,a)=>{n.save(),n.translate(s,r),n.rotate((a()-.5)*1.2);let o=t.g*(.2+.07*a()),c=a()<.6?t.c:t.c2;n.strokeStyle=t.c3,n.lineWidth=t.g*.018,n.beginPath(),n.moveTo(-o*.6,-o*2),n.bezierCurveTo(o*1.4,-o*1.6,-o*1.3,-o*.7,0,0),n.stroke(),n.fillStyle=t.c3;for(let l of[-1,1])n.save(),n.translate(l*o*.7,-o*1.15),n.rotate(l*.7),Vh(n,[[0,-o*.5],[o*.42,-o*.05],[o*.2,o*.42],[0,o*.2],[-o*.2,o*.42],[-o*.42,-o*.05]]),n.restore();n.fillStyle=c,n.beginPath();for(let l=0;l<=40;l++){let d=l/40*ft,m=o*(1+.05*Math.cos(d*5));n.lineTo(Math.cos(d)*m,Math.sin(d)*m)}n.fill(),n.fillStyle="rgba(255,255,255,.86)";for(let l=0;l<5;l++)n.save(),n.rotate(l*ft/5),n.beginPath(),n.moveTo(-o*.05,0),n.lineTo(0,o*.86),n.lineTo(o*.05,0),n.fill(),n.restore();n.beginPath(),n.arc(0,0,o*.27,0,ft),n.fill(),n.restore()})},flock(n,e,t,i){n.fillStyle=t.c,rr(e,t.g,i,(s,r,a)=>{n.beginPath();for(let o=0;o<6;o++){let c=o/6*ft;n.moveTo(s,r),n.arc(s+Math.cos(c)*t.w,r+Math.sin(c)*t.w,t.w*.5,0,ft)}n.fill()})},drops(n,e,t,i){for(let s=0;s<(t.n||420);s++){let r=t.bot+(t.top-t.bot)*i()**1.9,a=e[0]+e[2]*i(),o=.0012+.0042*i()**3;n.fillStyle=t.c2,n.globalAlpha=.5,n.beginPath(),n.ellipse(a+o*.25,r-o*.3,o,o*1.25,0,0,ft),n.fill(),n.globalAlpha=.95,n.fillStyle=t.c,n.beginPath(),n.ellipse(a,r,o*.86,o*1.08,0,0,ft),n.fill()}n.globalAlpha=1},dip(n,e,t){let i=n.createLinearGradient(0,t.from,0,t.to);i.addColorStop(0,t.c),i.addColorStop(1,t.c+"00"),n.fillStyle=i,n.fillRect(...e)},block(n,e,t){for(let[i,s,r]of t.b)n.fillStyle=r,n.fillRect(e[0],i,e[2],s-i)}},Cy={wave(n,e){n.strokeStyle=e.c,n.lineCap="round";for(let t=0;t<4;t++){n.lineWidth=.0075-t*.0012,n.beginPath();for(let i=0;i<=60;i++){let s=(i/60-.5)*e.s*(1-t*.13),r=-t*e.s*.115+Math.sin(i/60*ft*2.5+t*1.1)*e.s*.036;i?n.lineTo(s,r):n.moveTo(s,r)}n.stroke()}},two(n,e){n.fillStyle=e.c,n.fillRect(-e.s/2,.004,e.s,e.w||.012),n.fillStyle=e.c2||e.c,n.fillRect(-e.s/2,-.004-(e.w||.012),e.s,e.w||.012)},sun(n,e){n.fillStyle=e.c,n.beginPath(),n.arc(0,0,e.s*.3,0,ft),n.fill(),n.lineWidth=e.s*.055,n.strokeStyle=e.c2,n.lineCap="round";for(let t=0;t<14;t++){let i=t/14*ft;n.beginPath(),n.moveTo(Math.cos(i)*e.s*.39,Math.sin(i)*e.s*.39),n.lineTo(Math.cos(i)*e.s*(.47+.05*(t%2)),Math.sin(i)*e.s*(.47+.05*(t%2))),n.stroke()}},wheel(n,e){n.strokeStyle=e.c,n.lineWidth=e.s*.05;for(let t of[-.27,.27])n.beginPath(),n.arc(t*e.s,0,e.s*.2,0,ft),n.stroke();n.lineWidth=e.s*.04,n.lineJoin="round",n.beginPath(),n.moveTo(-.27*e.s,0),n.lineTo(-.1*e.s,.23*e.s),n.lineTo(.17*e.s,.23*e.s),n.lineTo(-.02*e.s,0),n.closePath(),n.moveTo(-.1*e.s,.23*e.s),n.lineTo(-.02*e.s,0),n.moveTo(.27*e.s,0),n.lineTo(.14*e.s,.32*e.s),n.lineTo(.21*e.s,.35*e.s),n.stroke()}};function Ad(n,e,t){let[i,s]=n.size,r=document.createElement("canvas");r.width=Math.round(i*t),r.height=Math.round(s*t);let a=r.getContext("2d"),o=e.c||"#ffffff",c=e.edge||Xi(o,"#1c1830",.28),l=[...n.name+o].reduce((u,g)=>u*31+g.charCodeAt(0)>>>0,7),d=e.alpha<1;a.fillStyle=o,a.fillRect(0,0,r.width,r.height);let m=(u,g)=>{let M=n.panels[u];if(!M)return;let[R,I,C,P,k,V]=M;a.save(),a.beginPath(),a.rect((R-.005)*t,(I-.005)*t,(C+.01)*t,(P+.01)*t),a.clip(),a.setTransform(t,0,0,-t,(R-k)*t,(I+P+V)*t),g(a,[k-.01,V-.01,C+.02,P+.02],u),a.restore()},f=(u,g)=>u.forEach(M=>m(M,g)),v=(u,g,M,R)=>{a.strokeStyle=R||"#2a2444",a.lineCap="round",a.lineJoin="round";for(let I=5;I>0;I--)a.globalAlpha=M/5,a.lineWidth=g*I/5,a.beginPath(),u.length===4?(a.moveTo(...u[0]),a.bezierCurveTo(...u[1],...u[2],...u[3])):u.forEach((C,P)=>P?a.lineTo(...C):a.moveTo(...C)),a.stroke();a.globalAlpha=1},x=(u,g,M)=>{a.strokeStyle=g||c,a.lineWidth=M||.0016,a.setLineDash([.006,.0032]),a.beginPath(),u.forEach((R,I)=>I?a.lineTo(...R):a.moveTo(...R)),a.stroke(),a.setLineDash([])},E=(u,g,M)=>{a.strokeStyle=M||c,a.lineWidth=g||.002,a.beginPath(),u.forEach((R,I)=>I?a.lineTo(...R):a.moveTo(...R)),a.stroke()},_=["front","back","sleeve","sfront","sback","collar","pocket","eri","upper"].filter(u=>n.panels[u]),h=[].concat(e.print||[]);for(let u of h)f(u.on||_.filter(g=>g!=="eri"&&g!=="upper"),(g,M,R)=>Wh[u.p](g,M,u,Ey(l+R.length*977+R.charCodeAt(1))));e.sleeve&&m("sleeve",(u,g)=>{u.fillStyle=e.sleeve,u.fillRect(...g)});for(let[u,g]of Object.entries(e.parts||{}))m(u,(M,R)=>{M.fillStyle=g,M.fillRect(...R)});for(let u of e.mark||[])m(u.on,g=>{g.save(),g.translate(u.u,u.v),u.rot&&g.rotate(u.rot),Cy[u.m](g,u),g.restore()});let y=d?.4:1,S=n.name,A=n.panels.front?n.panels.front[5]+.03:0;if(/tee|singlet|camp|over|blouse|sheer|veil/.test(S)){for(let u of["front","back"])m(u,()=>{for(let g of[1,-1])v([[g*.215,1.15],[g*.17,1.135],[g*.12,1.11],[g*.07,1.1]],.02,.066*y),v([[g*.21,1.12],[g*.17,1.08],[g*.13,1.02],[g*.115,.95]],.02,.054*y),v([[g*.2,1],[g*.16,.985],[g*.1,.995],[g*.05,.98]],.02,.038*y),v([[g*.13,A+0],[g*.125,A+.06],[g*.14,A+.1],[g*.15,A+.15]],.024,.041*y)});m("sleeve",()=>{for(let u of[-.14,-.02,.1])v([[u,.17],[u+.02,.21],[u-.01,.25],[u+.015,n.hide.arm||.3]],.02,.046*y)})}if(/wide|shorts|runner/.test(S))for(let u of["front","back"])m(u,()=>{for(let g of[1,-1])v([[g*.02,.8],[g*.06,.825],[g*.1,.83],[g*.16,.86]],.022,.066),v([[g*.025,.78],[g*.06,.77],[g*.1,.745],[g*.14,.75]],.02,.05),v([[g*.11,.72],[g*.1,.6],[g*.115,.45],[g*.105,A]],.034,.041)});let T=Xh(o).reduce((u,g)=>u+g,0)<330,w=e.fold?e.fold:T?Xi(o,"#060a1c",.5):Xi(o,"#1b2c5e",.34),p=(u,g,M,R,I=.62)=>{let C=[],P=[];for(let k=0;k<=14;k++){let V=k/14,G=1-V,q=G*G*u[0]+2*G*V*g[0]+V*V*M[0],$=G*G*u[1]+2*G*V*g[1]+V*V*M[1],O=2*G*(g[0]-u[0])+2*V*(M[0]-g[0]),B=2*G*(g[1]-u[1])+2*V*(M[1]-g[1]),z=Math.hypot(O,B)||1,W=R*Math.sin(Math.PI*V**.7)*.5;C.push([q-B/z*W,$+O/z*W]),P.unshift([q+B/z*W*.35,$-O/z*W*.35])}a.fillStyle=w,a.globalAlpha=I,a.beginPath(),[...C,...P].forEach((k,V)=>V?a.lineTo(...k):a.moveTo(...k)),a.fill(),a.globalAlpha=1},b=u=>{u(1),u(-1)};if(S==="slim")for(let u of["front","back"])m(u,()=>b(g=>{let M=g*.072;e.press&&(E([[M+g*.0025,.9],[M+g*.0025,.3]],.0022,e.press+"55"),E([[M,.9],[M,.3]],.0018,w+"66")),E([[g*.2,.98],[g*.2,.18]],.0016,w),x([[g*.1965,.98],[g*.1965,.18]],c,.0012),p([g*.012,.8],[g*.05,.812],[g*.1,.835],.006,.26),g>0?(p([.13,.545],[.1,.52],[.06,.528],.007,.34),p([.035,.7],[.07,.66],[.085,.6],.007,.26)):p([-.12,.49],[-.09,.478],[-.05,.492],.006,.3),p([g*.055,.985],[g*.06,.95],[g*.063,.9],.006);for(let[R,I,C,P]of[[.03,.3,.12,.009],[.16,.275,.07,.01],[.035,.25,.13,.009],[.15,.232,.06,.008],[.04,.215,.14,.007]])p([g*R,I+.012],[g*(R+C)/2,I-.012],[g*C,I+.004],P,.5)}));if(S==="cape"&&e.bind)for(let u of["front","back"])m(u,(g,M)=>{let R=C=>.965-.12*Math.cos(C-.85)-.09*Math.max(0,Math.cos(C-.85))**5;g.fillStyle=e.bind,g.beginPath();let I=[];for(let C=0;C<=160;C++){let P=M[0]+M[2]*C/160,k=u==="front"?P/.24:-Math.sign(P||1)*(Math.PI-Math.abs(P)/.24);I.push([P,R(k)+.011])}g.moveTo(M[0],M[1]),I.forEach(C=>g.lineTo(...C)),g.lineTo(M[0]+M[2],M[1]),g.fill()});if(S==="cape")for(let u of["front","back"])m(u,()=>{for(let[g,M,R]of[[-.3,.98,.022],[-.19,.9,.026],[-.08,.86,.02],[.04,.8,.026],[.14,.86,.02],[.25,.84,.028],[.34,.98,.02]])p([g*.62,1.27],[g*.92,1.12],[g*1.06,M],R)});if(S==="kachi"&&(m("front",()=>{for(let[u,g,M,R,I]of[[[.085,1.2],[.06,1.1],[-.09,1.012],.012,.42],[[.13,1.13],[.07,1.05],[-.08,1.004],.012,.42],[[.14,1.06],[.06,1.015],[-.075,.998],.009,.36],[[-.13,1.1],[-.125,1.05],[-.11,1.01],.009,.36],[[-.1,.965],[0,.93],[.1,.8],.016,.4],[[-.1,.96],[-.03,.86],[.02,.66],.018,.4],[[-.105,.96],[-.1,.85],[-.07,.6],.014,.34],[[-.12,.96],[-.2,.85],[-.24,.62],.014,.34],[[.17,.95],[.21,.8],[.24,.55],.016,.3]])p(u,g,M,R,I)}),m("back",()=>{for(let[u,g,M,R,I]of[[[-.1,1.2],[-.09,1.1],[-.06,1.01],.01,.34],[[.1,1.2],[.09,1.1],[.05,1.01],.01,.34],[[-.08,.96],[-.12,.8],[-.17,.5],.018,.34],[[.02,.96],[.02,.8],[.05,.42],.018,.34],[[.11,.96],[.15,.8],[.22,.5],.018,.34]])p(u,g,M,R,I)}),m("sash",(u,g)=>{u.strokeStyle=w,u.globalAlpha=.5,u.lineWidth=.0016;for(let M of[.02,.031,.041])u.beginPath(),u.moveTo(g[0],M),u.lineTo(g[0]+g[2],M+.002),u.stroke();u.globalAlpha=1})),S==="strawhat"){let u=g=>{for(let M=0;M<46;M++){let R=M/46;g(R,M)}};m("brim",g=>{u((M,R)=>{let I=.31*M;g.strokeStyle=R%2?"#dfc288":"#efdbae",g.lineWidth=.007,g.beginPath(),g.ellipse(0,0,I+.001,I+.02*M+.001,0,0,ft),g.stroke(),g.strokeStyle="#b58b4c",g.globalAlpha=.55,g.lineWidth=9e-4,g.beginPath(),g.ellipse(0,0,I+.0035,I+.02*M+.0035,0,0,ft),g.stroke(),g.globalAlpha=.4;let C=Math.max(8,Math.round(I*ft/.0075));for(let P=0;P<C;P++){let k=P/C*ft,V=(P+R)%2?1:-1;g.beginPath(),g.moveTo(Math.cos(k)*(I-.003),Math.sin(k)*(I+.02*M-.003)),g.lineTo(Math.cos(k+V*.0035/Math.max(I,.01))*(I+.003),Math.sin(k+V*.0035/Math.max(I,.01))*(I+.02*M+.003)),g.stroke()}g.globalAlpha=1})}),m("crown",(g,M)=>{for(let R=1.48,I=0;R<1.65;R+=.0067,I++){g.fillStyle=I%2?"#dfc288":"#efdbae",g.fillRect(M[0],R,M[2],.0067),g.fillStyle="#b58b4c88",g.fillRect(M[0],R,M[2],9e-4),g.strokeStyle="#b58b4c66",g.lineWidth=9e-4;for(let C=-.45;C<.45;C+=.0075)g.beginPath(),g.moveTo(C,R),g.lineTo(C+(I%2?.0035:-.0035),R+.0067),g.stroke()}})}if(S==="midriff"&&(m("front",()=>{v([[0,1.1],[6e-4,1.07],[-6e-4,1.035],[0,1]],.012,.1,"#b0705c"),v([[0,1.0005],[4e-4,.9985],[0,.9965],[0,.995]],.006,.5,"#8a4a3c")}),m("back",()=>v([[0,1.18],[0,1.1],[0,1.03],[0,.96]],.016,.14,"#b0705c"))),S==="maki"&&(m("front",()=>{for(let[u,g,M,R,I,C]of[[-.1,.96,-.16,.45,.018,.34],[-.03,.96,-.05,.4,.018,.34],[.05,.96,.06,.62,.014,.4],[-.17,.92,-.27,.5,.016,.3],[.09,.965,0,.84,.01,.4],[.09,.97,-.08,.93,.008,.4]])p([u,g],[(u+M)/2,(g+R)/2+.03],[M,R],I,C)}),m("back",()=>{for(let u of[-.13,-.07,-.01,.06,.12])p([u,.96],[u*1.4,.75],[u*2.1,.4],.018,.34)})),S==="bando"&&m("front",()=>b(u=>{for(let[g,M,R]of[[1.185,1.15,.009],[1.155,1.14,.008],[1.12,1.13,.008]])p([u*.13,g],[u*.07,(g+M)/2],[u*.006,M],R,.36)})),S==="kazenuno")for(let u of["back"])m(u,()=>b(g=>{for(let[M,R,I,C,P]of[[.02,1.2,.03,.6,.014],[.06,1.2,.09,.6,.014],[.1,1.15,.16,.62,.014]])p([g*M,R],[g*(M+I)/2,(R+C)/2],[g*I,C],P,.3)}));if(S==="dogi")for(let u of["front","back"])m(u,()=>b(g=>{p([g*.1,.96],[g*.115,.85],[g*.12,.66],.013,.34),p([g*.165,.86],[g*.17,.75],[g*.165,.62],.012,.3)}));if(/^(halter|bando|yback|maki|kumiobi)$/.test(S)&&(m("band",(u,g)=>{u.fillStyle=e.band||o,u.fillRect(...g),e.band2&&(u.fillStyle=e.band2,u.fillRect(g[0],.008,g[2],.0035))}),m("obi",(u,g)=>{for(let M of[.967,.972,.977,.987,.992,.997])E([[g[0],M],[g[0]+g[2],M]],9e-4,c)}),m("end",(u,g)=>{for(let M of[-.009,-.0045,0,.0045,.009])E([[M,g[1]],[M,g[1]+g[3]]],9e-4,c)})),S==="yback"&&e.wing&&f(["front","back"],u=>b(g=>{u.fillStyle=e.wing,u.beginPath(),u.moveTo(g*.2,1.06),u.lineTo(g*.105,1.06),u.quadraticCurveTo(g*.1,1.13,g*.135,1.2),u.lineTo(g*.2,1.24),u.fill(),u.strokeStyle=e.wing2,u.lineWidth=.003,u.beginPath(),u.moveTo(g*.105,1.06),u.quadraticCurveTo(g*.1,1.13,g*.135,1.2),u.stroke()})),S==="handwrap"&&m("cloth",(u,g)=>{u.strokeStyle=c,u.lineWidth=9e-4;for(let M=.4;M<.66;M+=.0085)u.beginPath(),u.moveTo(g[0],M),u.lineTo(g[0]+g[2],M+.012),u.stroke()}),S==="jump"){for(let u of["front","back"])m(u,()=>b(g=>{p([g*.15,1.1],[g*.11,1.06],[g*.09,1],.009,.4),x([[g*.02,1.2],[g*.02,1.2]],c)}));m("front",()=>{E([[0,1.11],[0,.95]],.0022,w),x([[.007,1.11],[.007,.95]],c,.0012),x([[-.007,1.11],[-.007,.95]],c,.0012)}),m("back",()=>E([[0,1.3],[0,.95]],.0016,w)),m("pocket",(u,g)=>{x([[g[0],1.0535],[g[0]+g[2],1.0535]],c,.0011)})}if(S==="bell")for(let u of["front","back"])m(u,()=>b(g=>{let M=g*.078;E([[M,.98],[M+g*.02,.09]],.0016,w+"88"),E([[g*.2,.98],[g*.2,.05]],.0016,w),x([[g*.1965,.98],[g*.1965,.05]],c,.0012);for(let[R,I,C,P,k]of[[.05,.5,.025,.12,.014],[.12,.46,.15,.13,.016],[.085,.4,.09,.14,.012]])p([g*R,I],[g*(R+C)/2,(I+P)/2],[g*C,P],k,.34);p([g*.012,.8],[g*.05,.812],[g*.1,.835],.007,.3),p([g*.12,.55],[g*.08,.53],[g*.04,.545],.007,.32)}));if(S==="shirt"){for(let u of["front","back"])m(u,()=>b(g=>{p([g*.16,1.14],[g*.12,1.1],[g*.09,1.09],.008,.36)}));m("cuff",(u,g)=>{u.fillStyle=Xi(o,"#ffffff",.12),u.fillRect(...g),x([[g[0],.008],[g[0]+g[2],.008]],c,.0012)}),m("sleeve",()=>{for(let u of[-.12,.03,.14])p([u,.27],[u+.015,.23],[u+.05,.215],.008,.36)})}if(/^(muffler|tails)$/.test(S)&&f(["wool","wool2"],(u,g)=>{if(S==="tails"){u.fillStyle=c;for(let M of[-.52,-.545,-.64,-.665])u.fillRect(g[0],M,g[2],.0075);for(let M of[-.022,.004,.024])p([M,0],[M*1.3,-.3],[M*.9,-.6],.006,.4)}else for(let M=-8;M<=8;M++)p([M*.032,.02],[M*.032+.03,.15],[M*.032+.02,.28],.008,.45)}),S==="watch"&&m("face",(u,g)=>{u.fillStyle=e.dial,u.fillRect(...g),u.strokeStyle=e.mark,u.lineCap="round";for(let M=0;M<12;M++){let R=M/12*ft,I=M%3?.0105:.0095;u.lineWidth=M%3?6e-4:.0012,u.beginPath(),u.moveTo(Math.cos(R)*I,.02+Math.sin(R)*I),u.lineTo(Math.cos(R)*.0117,.02+Math.sin(R)*.0117),u.stroke()}u.lineWidth=.0012,u.beginPath(),u.moveTo(0,.02),u.lineTo(.004,.0255),u.moveTo(0,.02),u.lineTo(-.0065,.0225),u.stroke()}),S==="visor"&&e.band2&&m("band",(u,g)=>{u.fillStyle=e.band2,u.fillRect(g[0],1.4985,g[2],.004)}),/^(flow|linenpant)$/.test(S))for(let u of["front","back"])m(u,()=>b(g=>{E([[g*.075,.99],[g*.082,.7],[g*.09,A]],.0016,w+"88");for(let[M,R,I,C,P]of[[.05,.93,.05,.5,.013],[.12,.95,.14,.42,.015],[.03,.62,.045,A+.04,.014],[.17,.7,.18,A+.05,.016]])p([g*M,R],[g*(M+I)/2+g*.008,(R+C)/2],[g*I,C],P,.3)}));if(S==="haori"){for(let u of["front","back"])m(u,()=>b(g=>{for(let[M,R,I,C,P]of[[.1,1.2,.13,.7,.016],[.15,1.1,.24,.5,.02],[.2,.95,.36,.42,.02],[.05,1,.07,.45,.016]])p([g*M,R],[g*(M+I)/2,(R+C)/2-.05],[g*I,C],P,.3)}));m("sleeve",()=>{for(let u of[-.2,-.08,.05,.18])p([u,.17],[u+.02,.28],[u-.01,.42],.012,.3)})}/^(vtop|vback)$/.test(S)&&(m("front",()=>b(u=>{p([u*.14,1.07],[u*.11,1.02],[u*.1,.98],.009,.32),p([u*.05,1.08],[u*.045,1.03],[u*.05,.98],.008,.26)})),m("back",()=>b(u=>{p([u*.14,1.12],[u*.1,1.06],[u*.08,.98],.009,.3)}))),S==="obisash"&&m("sash",(u,g)=>{for(let M=0;M<9;M++){u.fillStyle=M%2?w:Xi(o,"#ffffff",.25),u.globalAlpha=.35,u.beginPath();for(let R=0;R<=60;R++){let I=g[0]+g[2]*R/60;u.lineTo(I,.985+M*.0088+.003*Math.sin(I*22+M*2))}for(let R=60;R>=0;R--){let I=g[0]+g[2]*R/60;u.lineTo(I,.988+M*.0088+.003*Math.sin(I*22+M*2)+.0014*Math.sin(I*40))}u.fill()}u.globalAlpha=1}),S==="basket"&&m("weave",(u,g)=>{for(let R=0,I=g[1];I<g[1]+g[3];I+=.0115,R++)for(let C=0,P=g[0];P<g[0]+g[2];P+=.0115*1.6,C++){let k=(C+R)%2;u.fillStyle=k?o:Xi(o,c,.4),u.fillRect(P,I,.0115*1.6,.0115),u.fillStyle=c,u.globalAlpha=.6,k?(u.fillRect(P,I,.0115*1.6,.0012),u.fillRect(P,I+.0115*.5,.0115*1.6,7e-4)):(u.fillRect(P,I,.0014,.0115),u.fillRect(P+.0115*.8,I,7e-4,.0115)),u.globalAlpha=1}e.band&&(u.fillStyle=e.band,u.fillRect(g[0],-.222,g[2],.024))}),S==="scarf"&&m("silk",(u,g)=>{u.fillStyle=e.c2,u.fillRect(g[0],.0125,g[2],.0022),u.fillRect(g[0],-.0147,g[2],.0022),u.strokeStyle=e.c2,u.lineWidth=.0013;for(let M=g[0];M<g[0]+g[2];M+=.022)for(let R of[.004,.0072])u.beginPath(),u.arc(M,-.004,R,0,Math.PI),u.stroke()});let D=e.stitch===void 0?c:e.stitch;if(n.panels.front&&D&&(f(["front","back"],(u,g)=>{if(!/yukata|vtop|vback/.test(S))for(let M of[.016,.0185])x([[g[0],A+M+(S==="blouse"?.02:0)],[g[0]+g[2],A+M+(S==="blouse"?.02:0)]],D)}),m("sleeve",(u,g)=>{let M=g[1]+g[3]-.04;x([[g[0],M-.016],[g[0]+g[2],M-.016]],D)})),/wide|shorts|runner|slim|flow|linenpant|bell/.test(S)&&(m("front",()=>{E([[0,.99],[0,.8]],.0016),/runner|flow|linenpant/.test(S)||(a.strokeStyle=c,a.lineWidth=.0016,a.beginPath(),a.moveTo(.022,.97),a.lineTo(.022,.88),a.quadraticCurveTo(.018,.862,0,.855),a.stroke());for(let u of[1,-1])a.strokeStyle=c,a.lineWidth=.0022,a.beginPath(),a.moveTo(u*.105,.965),a.quadraticCurveTo(u*.12,.9,u*.2,.885),a.stroke()}),m("back",()=>{if(E([[0,.99],[0,.8]],.0016),!/runner|flow|linenpant/.test(S))for(let u of[1,-1]){let g=u*.095;E([[g-.045,.915],[g+.045,.915],[g+.045,.835],[g,.815],[g-.045,.835],[g-.045,.915]],.0018)}}),e.side&&f(["front","back"],(u,g,M)=>{u.fillStyle=e.side;for(let R of[1,-1])u.fillRect(R>0?.212:-.4,g[1],.188,g[3])}),m("rib",(u,g)=>{u.fillStyle=e.waist||o,u.fillRect(...g),e.cord&&(u.strokeStyle=e.cord,u.lineWidth=.004)})),m("rib",(u,g)=>{e.rib&&(u.fillStyle=e.rib,u.fillRect(...g))}),m("pocket",(u,g)=>{E([[g[0]+.02,g[1]+g[3]-.042],[g[0]+g[2]-.02,g[1]+g[3]-.042]],.0018)}),m("collar",()=>{}),m("button",(u,g)=>{u.fillStyle=e.button||Xi(o,"#ffffff",.6),u.fillRect(...g),u.fillStyle="rgba(30,20,40,.55)";for(let[M,R]of[[-1,-1],[1,1],[-1,1],[1,-1]])u.beginPath(),u.arc(M*.0011,.01+R*.0011,7e-4,0,ft),u.fill()}),S==="yukata"&&(m("front",(u,g)=>v([[-.03,.9],[-.05,.7],[-.045,.4],[-.06,.1]],.016,.16)),m("back",()=>E([[0,.08],[0,1.4]],.0016)),f(["sfront","sback"],(u,g)=>{v([[.2,1.2],[.24,1.1],[.23,1],[.27,.93]],.016,.13),v([[.36,1.2],[.34,1.1],[.38,1],[.36,.93]],.016,.11)}),m("eri",(u,g)=>{u.fillStyle=e.eri||o,u.fillRect(...g)}),m("obi",(u,g)=>{u.fillStyle=e.obi,u.fillRect(...g),Wh.stripe(u,g,{w:.0035,g:.027,c:e.obi2}),u.fillStyle=e.obi3||e.obi2,u.fillRect(g[0],1.044,g[2],.009)}),m("knot",(u,g)=>{u.fillStyle=e.obi,u.fillRect(...g),Wh.stripe(u,g,{w:.0035,g:.027,c:e.obi2}),v([[-.17,.05],[-.1,.02],[-.05,.02],[-.02,.012]],.013,.3),v([[.17,.05],[.1,.02],[.05,.02],[.02,.012]],.013,.3)})),n.kind==="shoe"){let u=e.sole||"#f6f3ea",g=n.panels.upper&&(M=>m("upper",(R,I)=>{for(let C of[0,.16])R.save(),R.beginPath(),R.rect(I[0],C?.158:-.02,I[2],C?.2:.178),R.clip(),R.translate(0,C),M(R,I),R.restore()}));m("sole",(M,R)=>{if(M.fillStyle=u,M.fillRect(...R),e.sole2&&(M.fillStyle=e.sole2,M.fillRect(R[0],S==="canvas"?.014:-.02,R[2],S==="canvas"?.004:.027)),S==="espa")for(let I=0;I<90;I++)M.fillStyle=I%2?"#c79a5a":"#e4c48a",M.save(),M.translate(-.15+I*.0037,0),M.transform(1,0,.6,1,0,0),M.fillRect(0,-.02,.0037,.06),M.restore()}),S==="racer"&&g(M=>{M.fillStyle=e.c2,M.beginPath(),M.moveTo(-.11,0),M.lineTo(-.045,0),M.quadraticCurveTo(-.045,.06,-.07,.125),M.lineTo(-.12,.125),M.fill(),M.beginPath(),M.moveTo(.145,0),M.lineTo(.09,0),M.quadraticCurveTo(.098,.028,.08,.08),M.lineTo(.15,.08),M.fill(),M.strokeStyle=e.c3,M.lineWidth=.007,M.lineCap="round";for(let R of[0,.014])M.beginPath(),M.moveTo(-.034+R,.028),M.quadraticCurveTo(.012+R,.034,.036+R,.062),M.stroke()}),S==="hitop"&&(g(M=>{x([[-.045,.02],[-.04,.12]],e.c3||c),x([[.05,.02],[.034,.055],[.03,.125]],e.c3||c),M.fillStyle=e.c2,M.beginPath(),M.moveTo(-.13,0),M.lineTo(-.06,0),M.quadraticCurveTo(-.055,.05,-.085,.075),M.lineTo(-.13,.075),M.fill(),x([[-.062,.02],[-.06,.05],[-.085,.072]],e.c3||c),M.beginPath(),M.moveTo(.097,0),M.quadraticCurveTo(.09,.04,.1,.07),M.lineTo(.17,.07),M.lineTo(.17,0),M.fill(),x([[.094,.02],[.091,.04],[.098,.065]],e.c3||c)}),m("sole",(M,R)=>{M.fillStyle=e.sole,M.fillRect(...R),M.fillStyle=e.sole2,M.fillRect(R[0],.0165,R[2],.0035)}),m("cap",(M,R)=>{M.fillStyle=u,M.fillRect(...R)}),m("lace",(M,R)=>{M.fillStyle=e.lace,M.fillRect(...R)})),S==="canvas"&&g(M=>{x([[-.03,.02],[-.028,.1]],e.c3||c),x([[.022,.02],[.03,.05],[.02,.09]],e.c3||c),M.fillStyle=e.c2||c,M.fillRect(-.105,.05,.022,.06)}),m("cap",(M,R)=>{M.fillStyle=u,M.fillRect(...R)}),m("lace",(M,R)=>{M.fillStyle=e.lace||"#ffffff",M.fillRect(...R)}),S==="wedge"&&m("sole",(M,R)=>{for(let I=0;I<6;I++)for(let C=0;C<95;C++)M.fillStyle=(I+C)%2?"#c79a5a":"#e4c48a",M.save(),M.translate(-.16+C*.0038,-.034+I*.0068),M.transform(1,0,I%2?.5:-.5,1,0,0),M.fillRect(0,0,.0038,.0068),M.restore()}),S==="sport"&&g(M=>{M.fillStyle=e.c2||c,M.fillRect(-.15,.046,.32,.0014),M.fillRect(-.15,.053,.32,.0014)}),m("buckle",(M,R)=>{M.fillStyle=e.metal||"#e6d3a0",M.fillRect(...R)}),m("wood",(M,R)=>{M.fillStyle=e.wood||"#d9b07c",M.fillRect(...R),e.top&&(M.fillStyle=e.top,M.fillRect(R[0],.0065,R[2],.02))}),m("strap",(M,R)=>{if(M.fillStyle=e.strap||"#c8354a",M.fillRect(...R),e.strap2){M.fillStyle=e.strap2;for(let I=0;I<26;I++)M.beginPath(),M.arc(-.1+I*.008,.03+I%2*.004-.002,.0011,0,ft),M.fill()}})}return/legs|ankles/.test(S)&&e.leg&&m("skin",(u,g)=>{let M=e.leg;if(M.p==="dots"){u.fillStyle=M.c;for(let C=0,P=.1;P<.8;P+=.02,C++)for(let k=-.36+C%2*.0125;k<.36;k+=.025)u.beginPath(),u.arc(k,P,.0034,0,ft),u.fill()}let R=.3456,I=C=>{for(let P of[-.18,.18])u.save(),u.beginPath(),u.rect(P-.178,0,.356,.9),u.clip(),u.translate(P,0),C(),u.restore()};if(M.p==="ribs"&&I(()=>{let C=R/36;for(let P=-19;P<=19;P++)u.fillStyle=M.c,u.fillRect((P+.5)*C-C*.2,0,C*.4,.9),u.fillStyle=M.c2,u.fillRect(P*C-C*.14,0,C*.28,.9)}),M.p==="cable"&&I(()=>{let C=R/6,P=.036,k=.0112;for(let V=-3;V<=3;V++){let G=V*C;for(let q of[-.5,-.4,.4,.5])u.fillStyle=M.c,u.fillRect(G+q*C-.0011,0,.0022,.9);u.fillStyle=Xi(o,M.c,.45),u.fillRect(G-k*1.55,0,k*3.1,.9);for(let q=-P;q<.9;q+=P/2)for(let[$,O]of[[.0118,M.c],[.0088,o],[.0036,M.c2]])u.strokeStyle=O,u.lineWidth=$,u.lineCap="round",u.beginPath(),u.moveTo(G-k*.78,q),u.bezierCurveTo(G-k*.78,q+P*.3,G+k*.78,q+P*.22,G+k*.78,q+P*.52),u.stroke()}}),M.p==="net"&&I(()=>{let C=R/34,P=C*1.35;u.strokeStyle=u.fillStyle=M.c,u.lineWidth=M.w||.0014;for(let k=-100;k<40;k++)for(let V of[1,-1])u.beginPath(),u.moveTo(V*k*C,0),u.lineTo(V*(k*C+.9/P*C),.9),u.stroke();for(let k=0;k*P/2<.9;k++)for(let V=-18;V<=18;V++)u.beginPath(),u.arc((V+k%2/2)*C,k*P/2,.0013,0,ft),u.fill()}),M.p==="argyle"&&I(()=>{let C=R/6,P=.098;for(let k=-1;k*P/2<.95;k++)for(let V=-4;V<=4;V++){let G=(V+(k&1)/2)*C,q=k*P/2;u.fillStyle=k&1?M.c:M.c2,u.beginPath(),u.moveTo(G,q-P/2),u.lineTo(G+C/2,q),u.lineTo(G,q+P/2),u.lineTo(G-C/2,q),u.fill()}u.strokeStyle=M.c3,u.lineWidth=.0013,u.setLineDash([.004,.002]);for(let k=-30;k<30;k++)for(let V of[1,-1])u.beginPath(),u.moveTo((k+.25)*C*V,0),u.lineTo((k+.25+.9/P)*C*V,.9),u.stroke();u.setLineDash([])}),M.p==="flora"&&I(()=>{let C=R/4;u.fillStyle=u.strokeStyle=M.c,u.lineCap="round";for(let P=-3;P<=3;P++){let k=P*C,V=(P&1)*.06;u.lineWidth=.0016,u.beginPath();for(let G=0;G<=.9;G+=.006){let q=k+Math.sin((G+V)/.12*ft)*C*.2;G?u.lineTo(q,G):u.moveTo(q,G)}u.stroke();for(let G=-.12+V;G<.95;G+=.06){let q=Math.round((G-V)/.06),$=q%2?1:-1,O=k+$*C*.2;u.save(),u.translate(O+$*.006,G+.03-.03*(q%2,0));for(let B=0;B<5;B++)u.save(),u.rotate(B*ft/5+q),u.beginPath(),u.ellipse(0,.0082,.0046,.0066,0,0,ft),u.fill(),u.restore();u.restore();for(let B of[-1,1])u.save(),u.translate(k-$*C*.12,G+.012*B),u.rotate($*(.9+.5*B)),u.beginPath(),u.ellipse(0,.007,.0028,.0075,0,0,ft),u.fill(),u.restore()}}}),M.p==="rib"){u.fillStyle=M.c;for(let C=-.36;C<.36;C+=.0125)u.fillRect(C,0,.0036,.9)}if(M.p==="seam"){u.fillStyle=M.c;for(let C of[-.18,.18])u.fillRect(C+Math.sign(C)*.079,0,.007,.9)}if(M.p==="panel"){u.fillStyle=M.c;for(let C of[-1,1])u.beginPath(),u.moveTo(C*.235,.8),u.bezierCurveTo(C*.235,.6,C*.27,.5,C*.25,.3),u.lineTo(C*.262,.1),u.lineTo(C*.285,.1),u.bezierCurveTo(C*.275,.3,C*.3,.5,C*.262,.8),u.fill()}if(M.p==="diamond"){u.strokeStyle=M.c,u.lineWidth=.0016;let C=.03;for(let P=-1.2;P<1.2;P+=C)u.beginPath(),u.moveTo(P,0),u.lineTo(P+.42,.9),u.moveTo(P,0),u.lineTo(P-.42,.9),u.stroke()}}),r}var gs={weave:"poplin"},na={weave:"jersey"},bn={weave:"linen"},Ly={weave:"denim"};var s3={nagi:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u80CC\u4E2D\u3060\u3051\u306B\u3001\u6CE2\u306E\u3057\u3057\u3085\u3046",wear:[["tee",{...na,c:"#eef1ee",rib:"#dfe5e3",mark:[{on:"back",m:"wave",u:0,v:1.13,s:.2,c:"#2f7f95"}]}],["wide",{...bn,c:"#39607c",edge:"#22415a",waist:"#33566f"}]],shoe:["canvas",{c:"#e9e4d6",c2:"#39607c",lace:"#ffffff",sole2:"#39607c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u8272\u306E\u30B7\u30A2\u30FC\u30B7\u30E3\u30C4\u3092\u3001\u767D\u3044\u30BF\u30F3\u30AF\u30C8\u30C3\u30D7\u306B\u91CD\u306D\u308B",wear:[["singlet",{...na,c:"#f6f3ea"}],["shorts",{...bn,c:"#2f4f6b",waist:"#2f4f6b"}],["sheer",{weave:"organza",c:"#8fd3e8",alpha:.4,edge:"#4f9db8",button:"#ffffff"}]],shoe:["strappy",{c:"#8a6a4c",sole:"#c9a57c"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"3\u6BB5\u306E\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u4E0B\u3078\u884C\u304F\u307B\u3069\u3001\u8272\u304C\u6DF1\u3044",wear:[["dress",{weave:"poplin",c:"#dcecee",edge:"#7fa9b4",print:[{p:"block",b:[[.2,.488,"#5f9fb4"],[.488,.738,"#9cc8d2"]]}]}]],shoe:["espa",{...bn,c:"#f4efe2"}]},{id:"run",n:"\u904B\u52D5",say:"\u8EFD\u3044\u7DE8\u307F\u76EE\u306E\u30B7\u30E3\u30C4\u3068\u3001\u3072\u3056\u4E0B\u307E\u3067\u306E\u904B\u52D5\u7528\u30BF\u30A4\u30C4",wear:[["singlet",{weave:"mesh",c:"#2a8c9c",edge:"#17606e",mark:[{on:"back",m:"two",u:0,v:1.12,s:.16,w:.02,c:"#f2b84a",c2:"#dff0ee"}]}],["runner",{weave:"poplin",c:"#1f3344",side:"#dff0ee",waist:"#16283a"}]],tights:{c:"#22313f",den:.985,hem:.3,foot:0,leg:{p:"panel",c:"#2f5e70"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#f2b84a",c2:"#e08a2c",c3:"#ffffff",sole:"#ffffff",sole2:"#2a8c9c"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u767D\u5730\u306B\u3001\u85CD\u306E\u6C34\u306E\u8F2A",wear:[["yukata",{...gs,c:"#f3f4ef",edge:"#c9d3d6",eri:"#f3f4ef",print:[{p:"ripple",g:.135,c:"#27517e",c2:"#5d9bb8",c3:"#d9604f"}],obi:"#27517e",obi2:"#4b7ba6",obi3:"#e8c56a"}]],shoe:["geta",{wood:"#c99a64",strap:"#27517e",strap2:"#ffffff"}]}],ren:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u5927\u304D\u306A\u8449\u306E\u958B\u895F\u30B7\u30E3\u30C4",wear:[["camp",{weave:"poplin",c:"#f4c23a",edge:"#b9841c",button:"#fff6dc",print:[{p:"leaf",g:.125,c:"#1f5f58",c2:"#2f8a6c",c3:"#e4503f",c4:"#fbe7a6"}]}],["shorts",{...Ly,c:"#34507e",edge:"#d99a4a",stitch:"#d99a4a",waist:"#34507e"}]],shoe:["sport",{c:"#e4503f",c2:"#f7d9a0",sole:"#2a2f3c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u7389\u306E\u30C1\u30E5\u30FC\u30EB\u3092\u3001\u8D64\u3044\u30B9\u30AB\u30FC\u30C8\u306B\u91CD\u306D\u308B",wear:[["tee",{...na,c:"#fbf7ec",rib:"#e4503f",hemTuck:1,print:[{p:"stripe",w:.009,g:.034,c:"#26304a",from:.9,to:1.2}]}],["skirt",{...gs,c:"#d8463c",waist:"#d8463c",rib:"#26304a"}],["tulle",{weave:"organza",c:"#ffc9bd",alpha:.26,edge:"#f2a497",stitch:null,print:[{p:"dots",g:.085,w:.0062,c:"#26304a"}]}]],tights:{c:"#26304a",den:.72,leg:{p:"dots",c:"#141a2c"}},shoe:["canvas",{c:"#e4503f",c2:"#26304a",lace:"#ffffff",sole2:"#26304a"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u683C\u5B50\u306E\u30B7\u30E3\u30C4\u3092\u7FBD\u304A\u308B",wear:[["tee",{...na,c:"#26304a",rib:"#26304a",mark:[{on:"front",m:"sun",u:0,v:1.1,s:.15,c:"#f4c23a",c2:"#f4c23a"}]}],["shorts",{...bn,c:"#f1e6cc",waist:"#f1e6cc"}],["over",{...bn,c:"#fbf3df",edge:"#c96f4a",print:[{p:"madras",g:.105,c:"#e8743c",c2:"#2b8c8c",c3:"#f4c23a"}]}]],shoe:["espa",{...gs,c:"#e8743c"}]},{id:"run",n:"\u904B\u52D5",say:"\u5927\u304D\u306A\u6C34\u7389\u3068\u3001\u5DE6\u53F3\u3067\u8272\u306E\u3061\u304C\u3046\u305D\u3067",wear:[["tee",{weave:"mesh",c:"#f4c23a",rib:"#26304a",sleeve:"#26304a",edge:"#b9841c",print:[{p:"dots",g:.13,w:.026,c:"#fff1c4",on:["front","back"]},{p:"block",b:[[.8,.9,"#e4503f"]],on:["front","back"]}]}],["runner",{weave:"poplin",c:"#26304a",side:"#e4503f",waist:"#26304a"}]],tights:{c:"#1c2233",den:.985,hem:.12,foot:0,leg:{p:"panel",c:"#e4503f"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#e4503f",c2:"#a92c2c",c3:"#ffe08a",sole:"#ffffff",sole2:"#26304a"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u7D3A\u5730\u306B\u3001\u56DE\u308B\u98A8\u8ECA",wear:[["yukata",{...gs,c:"#232c4c",edge:"#131a33",eri:"#232c4c",print:[{p:"pinwheel",g:.135,c:"#f4c23a",c2:"#e4503f",c3:"#f6efe0",c4:"#232c4c"}],obi:"#f4c23a",obi2:"#e39a2a",obi3:"#e4503f"}]],shoe:["geta",{wood:"#7a4a32",strap:"#e4503f",strap2:"#ffe9b8"}]}],kaya:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"2\u672C\u305A\u3064\u306A\u3089\u3076\u3001\u7D30\u3044\u3057\u307E",wear:[["blouse",{...gs,c:"#fbf8f0",edge:"#cfc4c4",rib:"#fbf8f0",button:"#e2dccb",print:[{p:"pin",w:.0028,g:.032,twin:1,c:"#7f6aa0"}]}],["skirt",{...bn,c:"#5c4674",rib:"#4d3a63"}]],tights:{c:"#2b2336",den:.62},shoe:["strappy",{c:"#3a2c3f",sole:"#6b5148",gloss:.3}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u82B1\u3092\u6563\u3089\u3057\u305F\u30B7\u30A2\u30FC\u306E\u7FBD\u7E54\u308A",wear:[["tee",{...na,c:"#f7f2ea",rib:"#efe7dc",mark:[{on:"front",m:"two",u:0,v:1.09,s:.1,w:.005,c:"#d9553f",c2:"#7f6aa0"}]}],["wide",{...bn,c:"#efe9dd",waist:"#efe9dd",edge:"#c4b9a8"}],["veil",{weave:"organza",c:"#c9b3df",alpha:.42,edge:"#9c80ba",stitch:null,print:[{p:"flock",g:.07,w:.0052,c:"#f8f1ff"}]}]],shoe:["strappy",{c:"#c9a06a",sole:"#e2c79c",gloss:.3}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u6731\u8272\u306E\u5C0F\u82B1\u306E\u30EF\u30F3\u30D4\u30FC\u30B9",wear:[["dress",{...gs,c:"#fbf4ea",edge:"#d8a493",print:[{p:"floret",g:.062,c:"#d9553f",c2:"#7a8f62",c3:"#8d74ae"}]}]],shoe:["espa",{...bn,c:"#d9553f"}]},{id:"run",n:"\u904B\u52D5",say:"\u80F8\u306B2\u672C\u306E\u7DDA\u3002\u3059\u305D\u306B\u5207\u308C\u3053\u307F",wear:[["singlet",{weave:"mesh",c:"#e4553c",edge:"#a8331f",print:[{p:"stripe",w:.014,g:9,twin:1,c:"#fff6ea"},{p:"block",b:[[1.075,1.089,"#fff6ea"],[1.103,1.117,"#fff6ea"]]}]}],["runner",{weave:"poplin",c:"#2c2440",waist:"#2c2440"}]],tights:{c:"#2c2440",den:.985,hem:.46,foot:0,gloss:.12},shoe:["racer",{weave:"mesh",c:"#fbf6ec",c2:"#e4553c",c3:"#2c2440",sole:"#ffffff",sole2:"#e4553c"}]},{id:"yukata",n:"\u6D74\u8863",say:"2\u672C\u306E\u3057\u307E\u306B\u3001\u671D\u9854",wear:[["yukata",{...gs,c:"#4a3a66",edge:"#2e2244",eri:"#4a3a66",print:[{p:"pin",w:.004,g:.052,twin:1,c:"#6b5890"},{p:"asagao",g:.17,c:"#e98fa6",c2:"#a9c4ee",c3:"#7fae8c"}],obi:"#f0e2c4",obi2:"#d9b98a",obi3:"#d9553f"}]],shoe:["geta",{wood:"#3b2a2c",strap:"#e98fa6",strap2:"#ffffff"}]}]};var Yh={nagi:[{id:"cape",line:34e-5,toon:1,n:"\u96E8\u4E0A\u304C\u308A\u306E\u30B1\u30FC\u30D7",say:"\u5DE6\u306E\u524D\u304C\u9577\u3044\u3001\u306A\u306A\u3081\u306E\u3059\u305D\u3002\u96E8\u306E\u8272\u306E\u3001\u3046\u3059\u3044\u5E03",wear:[["knit",{weave:"none",c:"#343b45",edge:"#20252d",rib:"#343b45",print:[{p:"pin",w:.0022,g:.0085,c:"#2a3039"}]}],["slim",{weave:"denim",amt:.6,c:"#7f92a4",edge:"#4c5e72",waist:"#7f92a4",fold:"#223044",press:"#a9bac8",print:[{p:"dip",c:"#2b3a4b",from:.2,to:.86}]}],["cape",{weave:"none",c:"#a9dbe0",edge:"#6fb3bd",back:"#4d8f9e",gloss:.35,bind:"#2f7c8b",print:[{p:"drops",c:"#e4f7f8",c2:"#5fa9b5",top:1.2,bot:.74}],parts:{cord:"#e23b56"}}],["umbrella",{weave:"none",c:"#e23b56",parts:{wood:"#c79a62",metal:"#dfe5e8",strap:"#b02840"}}]],shoe:["rain",{weave:"none",c:"#f1f5f5",edge:"#b9c9cd",sole:"#2f7c8b",gloss:.5,parts:{lip:"#2f7c8b"}}]}],ren:[{id:"kaze-tomaru",line:34e-5,toon:1,n:"\u6B62\u307E\u308B\u98A8\u306E\u30DE\u30D5\u30E9\u30FC",say:"\u9996\u306B2\u56DE\u307E\u3044\u305F\u8D64\u3044\u30DE\u30D5\u30E9\u30FC\u304C\u3001\u6B62\u307E\u3063\u3066\u3044\u3066\u3082\u5F8C\u308D\u3078\u6D41\u308C\u308B\u3002\u7D3A\u306E\u3064\u306A\u304E\u306B\u3001\u304B\u3089\u3057\u8272\u306E\u30B7\u30E3\u30C4",wear:[["shirt",{weave:"poplin",amt:.4,c:"#d99a3a",back:"#b5772a",edge:"#7a4a18",stitch:null,dim:[1.16,1.02,1.25]}],["jump",{weave:"denim",amt:.6,c:"#2d3856",back:"#232c47",edge:"#5b6a92",stitch:null,fold:"#161d33",parts:{trim:"#3c4a70",snap:"#d8b46a"}}],["bell",{weave:"denim",amt:.6,c:"#2d3856",edge:"#5b6a92",waist:"#2d3856",fold:"#161d33"}],["belt",{weave:"leather",c:"#8a5630",gloss:.25,parts:{buckle:"#d8b46a"}}],["muffler",{weave:"none",c:"#c9362f",edge:"#8d1f1f",dim:[1.1,.95,1.05]}],["tails",{weave:"none",c:"#c9362f",edge:"#8d1f1f",dim:[1.1,.95,1.05]}]],shoe:["hitop",{weave:"leather",c:"#8a5630",edge:"#4f2d16",c2:"#7a4926",lace:"#e8d6b0",sole:"#3a2a22",sole2:"#3a2a22",gloss:.15}]}]},r3=[{id:"nagi-no",who:"kaya",n:"\u51EA\u306E\u30AB\u30B7\u30E5\u30AF\u30FC\u30EB",say:"\u524D\u3067\u91CD\u306D\u3066\u53F3\u306E\u8170\u3067\u7D50\u3076\u3001\u9577\u3044\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u3059\u305D\u306F\u524D\u304C\u77ED\u304F\u3001\u5F8C\u308D\u304C\u9577\u3044",items:"\u9EA6\u308F\u3089\u5E3D\u5B50\u3001\u771F\u73E01\u7C92\u306E\u9996\u98FE\u308A\u3001\u91D1\u306E\u5E73\u3089\u306A\u30B5\u30F3\u30C0\u30EB",band:0,wear:[["kachi",{weave:"poplin",amt:.6,c:"#fbfcfa",edge:"#c9dde4",back:"#cfe6ee",stitch:null,fold:"#a9cbd9",print:[{p:"dip",c:"#a4d8e8",from:.2,to:.95}],parts:{trim:"#d9b25a",sash:"#f3f8f8"}}],["strawhat",{weave:"none",c:"#ead2a0",edge:"#b98f52",parts:{ribbon:"#5fa9c4",tail:"#5fa9c4"}}],["pearl",{weave:"none",c:"#fffaf2",gloss:.6,parts:{chain:"#d9b25a"}}]],shoe:["strappy",{c:"#d9b25a",sole:"#ecd9a8",gloss:.6}]},{id:"yubae",who:"kaya",band:0,n:"\u5915\u6620\u3048\u306EV\u30CD\u30C3\u30AF",say:"\u305D\u3067\u306E\u306A\u3044V\u30CD\u30C3\u30AF\u3068\u3001\u8170\u306E\u9AD8\u3044\u5E83\u3044\u30BA\u30DC\u30F3\u3002\u3046\u3059\u3044\u9577\u3044\u7FBD\u7E54\u308A\u3092\u91CD\u306D\u308B",items:"\u3057\u305A\u304F\u5F62\u306E\u91D1\u306E\u8033\u98FE\u308A\u3001\u7D30\u3044\u9769\u306E\u5E2F\u3001\u7DE8\u3093\u3060\u304B\u3054\u30D0\u30C3\u30B0",wear:[["vtop",{weave:"poplin",amt:.6,c:"#f08a72",back:"#e07c66",edge:"#c65a48",stitch:null,fold:"#b9474a",parts:{trim:"#fbd9b8"}}],["flow",{...bn,amt:.6,c:"#f9c9a8",back:"#eeb48e",edge:"#d99a78",waist:"#f9c9a8",fold:"#d08a62",print:[{p:"dip",c:"#ee9a72",from:.05,to:.55}]}],["haori",{weave:"organza",c:"#f7a58a",alpha:.42,edge:"#e2765c",stitch:null,fold:"#dc6f5a",print:[{p:"dip",c:"#ea7a80",from:.3,to:.95,on:["front","back"]}],parts:{trim:"#0f6b6b"}}],["belt",{weave:"leather",c:"#0f6b6b",gloss:.3,parts:{buckle:"#e6bd58"}}],["hoops",{weave:"none",c:"#e6bd58",gloss:.8}],["basket",{weave:"none",c:"#dcb277",edge:"#8f6233",band:"#0f6b6b",parts:{handle:"#8a5a34"}}]],shoe:["strappy",{c:"#0f6b6b",sole:"#d9b98a",gloss:.3}]},{id:"yoru",who:"kaya",band:0,n:"\u591C\u306E\u6D77\u306E\u30EA\u30CD\u30F3",say:"\u9EBB\u306E\u3001\u4E0A\u4E0B\u304C\u7D9A\u304F\u3064\u306A\u304E\u3002\u80CC\u4E2D\u3092\u5C11\u3057\u958B\u3051\u3001\u5E45\u306E\u5E83\u3044\u5E03\u3067\u8170\u3092\u3057\u3081\u308B",items:"\u7D79\u306E\u30B9\u30AB\u30FC\u30D5\u3001\u9280\u306E\u8155\u8F2A\u3001\u30B5\u30F3\u30B0\u30E9\u30B9\u3001\u9EBB\u3072\u3082\u306E\u539A\u5E95\u30B5\u30F3\u30C0\u30EB",wear:[["vback",{...bn,amt:.8,c:"#2b3b63",back:"#26345a",edge:"#141f3d",stitch:null,fold:"#17233f",parts:{trim:"#3c4f7d"}}],["linenpant",{...bn,amt:.8,c:"#2b3b63",edge:"#141f3d",waist:"#2b3b63",fold:"#17233f"}],["obisash",{...bn,amt:.5,c:"#efe6d2",edge:"#c9bb9c",fold:"#b6a684"}],["scarf",{weave:"none",c:"#e9edf2",c2:"#5e76ac",gloss:.5}],["bangle",{weave:"none",c:"#d7dde6",gloss:.9}],["shades",{weave:"none",c:"#2a2f3c",gloss:.7,parts:{lens:"#0c0f18",frame:"#c4ccd8"}}]],shoe:["wedge",{...bn,c:"#efe6d2",gloss:.05}]},{id:"namiuchi",who:"nagi",n:"\u6CE2\u3046\u3061\u304E\u308F\u306E\u30A2\u30B9\u30EA\u30FC\u30C8",say:"\u9996\u3067\u3068\u3081\u308B\u77ED\u3044\u4E0A\u7740\u3068\u3001\u308F\u304D\u306B\u5207\u308C\u3053\u307F\u306E\u3042\u308B\u8170\u306E\u9AD8\u3044\u30BA\u30DC\u30F3\u3002\u80CC\u4E2D\u306F\u3001\u3072\u3082\u304C\u4EA4\u308F\u308B",items:"\u7DE8\u307F\u3072\u3082\u306E\u5E2F\u3001\u30D0\u30A4\u30B6\u30FC\u3001\u9632\u6C34\u306E\u8155\u6642\u8A08\u3001\u8DB3\u9996\u306E\u3072\u3082\u3001\u6C34\u8FBA\u306E\u30B5\u30F3\u30C0\u30EB",wear:[["halter",{weave:"jersey",amt:.6,c:"#f2705a",back:"#d95a48",edge:"#c24a3a",stitch:null,band:"#ffffff",band2:"#0f6b6b",parts:{trim:"#ffffff"}}],["inner",{weave:"jersey",amt:.5,c:"#0f6b6b",edge:"#0a4a4c",waist:"#0f6b6b"}],["surf",{weave:"poplin",amt:.6,c:"#fbfaf5",back:"#e9e6dc",edge:"#c9cfcc",waist:"#f2705a",side:"#f2705a",fold:"#b9c6cc",parts:{trim:"#0f6b6b"}}],["braid",{weave:"none",c:"#ffffff",parts:{a:"#0f6b6b",b:"#fff6e6",c:"#f2b45a"}}],["visor",{weave:"none",c:"#fbfaf5",edge:"#c9cfcc",band2:"#f2705a",parts:{brim:"#f2705a"}}],["watch",{weave:"none",c:"#0f6b6b",gloss:.4,dial:"#12343a",mark:"#ffffff",parts:{strap:"#0f6b6b",case:"#d7dde6"}}],["anklet",{weave:"none",c:"#ffffff",parts:{cord:"#fff6e6",bead:"#0f6b6b"}}]],shoe:["sport",{c:"#0f6b6b",c2:"#f7d9a0",sole:"#f1ede0",sole2:"#f2705a"}]},{id:"kaze",who:"kaya",band:0,n:"\u7802\u306E\u98A8\u306E\u8E0A\u308A\u5B50",say:"\u80A9\u3092\u51FA\u3057\u305F\u5E2F\u306E\u4E0A\u7740\u3068\u3001\u7247\u304C\u308F\u304C\u958B\u304F\u5DFB\u304D\u30B9\u30AB\u30FC\u30C8\u3002\u5185\u304C\u308F\u306B\u3001\u540C\u3058\u8272\u306E\u77ED\u3044\u30BA\u30DC\u30F3\u3092\u306F\u304F",items:"\u98FE\u308A\u7389\u306E\u8170\u3072\u3082\u3001\u91CD\u306D\u305F\u8155\u8F2A\u3001\u65E5\u3088\u3051\u306E\u9577\u3044\u5E03\u3001\u7DE8\u307F\u4E0A\u3052\u306E\u30B5\u30F3\u30C0\u30EB",wear:[["bando",{weave:"poplin",amt:.5,c:"#a8482f",back:"#8f3b26",edge:"#7a2f1e",stitch:null,fold:"#6d2417",band:"#d9a441",parts:{trim:"#d9a441"}}],["inner",{weave:"jersey",amt:.5,c:"#a8482f",edge:"#7a2f1e",waist:"#a8482f"}],["maki",{weave:"poplin",amt:.5,c:"#e2c08e",back:"#cfa872",edge:"#b98d56",stitch:null,fold:"#b07a48",rib:"#a8482f",print:[{p:"dip",c:"#b4573a",from:.24,to:.74}],parts:{trim:"#d9a441"}}],["kazenuno",{weave:"organza",c:"#8fcbe0",alpha:.4,edge:"#4f9db8",stitch:null,fold:"#4f9db8",parts:{trim:"#d9a441"}}],["beads",{weave:"none",c:"#ffffff",gloss:.6,parts:{gold:"#e0b04a",sky:"#4fa9cc"}}],["stack",{weave:"none",c:"#ffffff",gloss:.7,parts:{gold:"#e0b04a",sky:"#4fa9cc"}}]],shoe:["laceup",{c:"#8a4a2c",sole:"#d9b98a",gloss:.2}]},{id:"asageiko",who:"ren",n:"\u671D\u7A3D\u53E4\u306E\u683C\u95D8\u5BB6",say:"\u534A\u305D\u3067\u306E\u9053\u7740\u306E\u4E0A\u7740\u3068\u3001\u308F\u304D\u306B\u5207\u308C\u3053\u307F\u306E\u3042\u308B\u3001\u3072\u3056\u4E0A\u306E\u30BA\u30DC\u30F3\u3002\u4E2D\u306B\u3001\u767D\u3044\u904B\u52D5\u7528\u306E\u4E0A\u7740\u3092\u7740\u308B",items:"\u6731\u306E\u5E2F\u3001\u624B\u3068\u624B\u9996\u306E\u5E03\u3001\u8DB3\u9996\u306E\u30B5\u30DD\u30FC\u30BF\u30FC\u3001\u9AEA\u3092\u307E\u3068\u3081\u308B\u3072\u3082",wear:[["yback",{weave:"jersey",amt:.6,c:"#fbf8f0",back:"#e6e0d2",edge:"#c9c1ae",stitch:null,band:"#fbf8f0",parts:{trim:"#d8452f"}}],["dogigi",{weave:"linen",amt:.9,scale:.8,c:"#efe6d2",back:"#d9ceb4",edge:"#c0b291",fold:"#b3a583",stitch:null,eri:"#24305a",parts:{eri:"#24305a",trim:"#24305a"}}],["inner",{weave:"jersey",amt:.5,c:"#24305a",edge:"#131b38",waist:"#24305a"}],["dogi",{weave:"linen",amt:.7,c:"#efe6d2",back:"#d9ceb4",edge:"#c0b291",waist:"#efe6d2",fold:"#b3a583",side:"#24305a",parts:{trim:"#24305a"}}],["kumiobi",{weave:"poplin",amt:.5,c:"#d8452f",edge:"#a92c1c"}],["handwrap",{weave:"linen",amt:.6,c:"#f3ecdc",edge:"#c0b291"}]],shoe:["support",{weave:"jersey",c:"#24305a",gloss:0}]}],Iy=["tee","singlet","camp","over","blouse","dress","yukata","knit","kachi","vtop","vback","halter","bando","yback","dogigi","shirt","jump"],Py=["skirt","wide","shorts","runner","dress","yukata","slim","kachi","flow","linenpant","inner","bell"];function Td(n){let e=n.wear.filter(([,i])=>!(i.alpha<1)).map(([i])=>i),t=[];return e.some(i=>Iy.includes(i)&&i!=="over")||t.push("\u900F\u3051\u306A\u3044\u4E0A\u7740\u304C\u306A\u3044"),e.some(i=>Py.includes(i))||t.push("\u900F\u3051\u306A\u3044\u30B9\u30AB\u30FC\u30C8\u304B\u30BA\u30DC\u30F3\u304C\u306A\u3044"),t}var Dy=/^slim$/,Ed=[.941,.69,.643];async function Rd(n){let e=await fetch(n);if(!e.ok)throw new Error("wear.bin "+e.status);let t=new Uint8Array(await e.arrayBuffer());t[0]===31&&t[1]===139&&(t=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let i=new DataView(t.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+i))),r=4+i,a={};for(let l of s)a[l.name]={h:l,make(){if(this.g)return this.g;let d=t.slice(r+l.at,r+l.at+l.bin).buffer,m=new Xt,f=l.n,v=0,x=(E,_)=>{let h=new E(d,v,_);return v+=h.byteLength,h};m.setIndex(new Lt(x(Uint16Array,l.ni),1));for(let[E,_,h,y]of[["position",Uint16Array,3,1],["uv",Uint16Array,2,1],["normal",Int8Array,3,1],["si",Uint8Array,4,0],["sw",Uint8Array,4,1],["ex",Uint8Array,3,1]])m.setAttribute(E,new Lt(x(_,f*h),h,!!y));return this.g=m}};let o=l=>{let d=l.geometry,m=d.attributes,f=l.material.uniforms,v=f.map.value.image,x=document.createElement("canvas");x.width=v.width,x.height=v.height;let E=x.getContext("2d",{willReadFrequently:!0});E.drawImage(v,0,0);let _=E.getImageData(0,0,x.width,x.height).data,h=[];for(let y=0;y<m.position.count;y++){if(m.sway.getX(y)>0||Math.hypot(...Ed.map((w,p)=>m.shade.getComponent(y,p)-w))>.03)continue;let S=Math.abs(f.uLo.value.x+m.position.getX(y)*f.uSz.value.x),A=f.uLo.value.y+m.position.getY(y)*f.uSz.value.y;if(!(S>.5||A>1.31&&A<1.36&&S<.05))continue;let T=(Math.min(x.height-1,Math.floor(m.uv.getY(y)*x.height))*x.width+Math.min(x.width-1,Math.floor(m.uv.getX(y)*x.width)))*4;h.push([_[T],_[T+1],_[T+2]])}return h.length?(h.sort((y,S)=>y[0]+y[1]+y[2]-S[0]-S[1]-S[2]),h[Math.floor(h.length*.6)].map(y=>y/255)):[.95,.8,.7]};function c(l,d,m){m=m||{};let f=Td(d);if(f.length)throw new Error(d.id+"\uFF1A"+f.join("\u3001"));let v=l.root.children.find(K=>K.isMesh&&K.geometry.attributes.shade),x=v.material.uniforms,E=v.geometry,_=m.px||900,h=new sn,y=[],S=o(v),A=new ne,T=()=>{if(!x.uSkin)return A.fromArray(S);A.fromArray(S).multiply(x.uSkin.value)};T();let w=d.wear.filter(([,K])=>!(K.alpha<1)).map(([K])=>a[K].h.hide),p=Math.max(0,...w.map(K=>K.arm||0)),b=x.uFig&&p>=.225,D=l.root.children.filter(K=>K.isMesh&&K.geometry.attributes.shade).map(K=>{let Q=K.geometry,oe=Q.attributes,_e=Q.index,Re=_e?_e.count:oe.position.count,X=_e?be=>_e.getX(be):be=>be,de=[],Se=(be,we)=>d.band===0&&we>1.4&&Math.hypot(...[.788,.737,.796].map((Ae,Ie)=>oe.shade.getComponent(be,Ie)-Ae))<.012;for(let be=0;be<Re;be+=3){let we=X(be),Ae=Math.abs(x.uLo.value.x+oe.position.getX(we)*x.uSz.value.x),Ie=x.uLo.value.y+oe.position.getY(we)*x.uSz.value.y,ue=oe.sway.getX(we)>0||Math.abs(oe.shade.getZ(we)-.353)<.004,ke=Math.hypot(...Ed.map((ze,Be)=>oe.shade.getComponent(we,Be)-ze))<.03;Se(we,Ie)||(ue||Ie>1.355||ke&&(Ae>(b&&Ie>1.1?p-.012:.53)||Ae<.075&&Ie>1.308))&&de.push(we,X(be+1),X(be+2))}return Q.setIndex(de),[Q,_e]}),u=Array.from({length:6},()=>new ne),g=Array.from({length:6},()=>new ne),M={uB:x.uB,uFig:x.uFig||Jf(),uBr:x.uBr,uH:x.uH,uAt:x.uAt,uSway:{value:new ne},uHip:{value:new ne},uHang:{value:[new ne(0,-1,0),new ne(0,-1,0)]},uJ:{value:u},uArm:{value:g}},R=(()=>{let K=document.createElement("canvas");K.width=K.height=4;let Q=K.getContext("2d");return Q.fillStyle="#fff",Q.fillRect(0,0,4,4),K})();function I(K,Q,oe){let _e=a[K];if(!_e)throw new Error("\u670D\u304C\u306A\u3044 "+K);let Re=_e.make(),X=new Er(Q?Ad(_e.h,Q,Math.min(Q.px||_,2048/Math.max(..._e.h.size))):R);X.colorSpace=yn,X.flipY=!1,X.anisotropy=8;let de=d.line&&!(oe.alpha<1)?d.line:0,Se=Gh(M,_e.h,X,{toon:d.toon,...oe}).concat(de?Gh(M,_e.h,X,{...oe,edge:de}):[]),be=Se.map((we,Ae)=>{let Ie=new Tt(Re,we);return Ie.frustumCulled=!1,Ie.renderOrder=oe.alpha<1?20+Ae:0,h.add(Ie),Ie});return y.push({name:K,L:be,t:X,g:Re}),be}let C=(K,Q)=>K.forEach(oe=>oe.geometry=Q),P=(K,Q)=>{let oe=a[K],_e=oe.make().clone(),Re=_e.attributes.position,X=oe.h.lo,de=oe.h.hi,Se=[];for(let be=0;be<_e.index.count;be+=3){let we=[0,1,2].map(Ae=>_e.index.getX(be+Ae));we.some(Ae=>Q(Math.abs(X[0]+Re.getX(Ae)*(de[0]-X[0])),X[1]+Re.getY(Ae)*(de[1]-X[1])))&&Se.push(...we)}return _e.setIndex(Se),_e},k=Math.min(9,...w.map(K=>K.leg||9)),V=a[d.shoe[0]].h.hide.foot,G=d.tights,q={weave:"skin",amt:0,tone:A};if(!b){let K=I("arms",null,{...q,sink:.035});p&&C(K,P("arms",Q=>Q>p))}d.wear.some(([K])=>/^(halter|bando|yback)$/.test(K))&&I("midriff",{c:"#ffffff"},q);{let K=I("chest",null,{...q,grow:-.0015});p&&C(K,P("chest",(Q,oe)=>Q<.07&&(oe>1.335||!d.wear.some(([_e])=>/^(shirt|crew)$/.test(_e)))))}let $=G?{weave:G.weave||"tights",base:G.c,tone:null,under:A,den:G.den,gloss:G.gloss||0,amt:G.den<.9?.25:.5}:null,O=k>1?.8:k;(!G||G.hem)&&!a[d.shoe[0]].h.hide.shin&&C(I("legs",null,q),P("legs",(K,Q)=>Q<(G?G.hem+.02:O))),G&&C(I("legs",{c:G.c,leg:G.leg,px:G.leg?2200:0},{...$,grow:.0016,lift:.001}),P("legs",(K,Q)=>Q<O&&Q>(G.hem||0))),V&&G&&G.foot!==0&&a.ankles&&I("ankles",{c:G.c,leg:G.leg,px:G.leg?2200:0},{...$,grow:.0016,lift:.001}),V||(G&&G.foot!==0?I("feet",{c:G.c},{...$,grow:4e-4}):I("feet",{c:"#ffffff",parts:{nail:"#ffd9d0"}},q));let B=new Ye(0,-1,0,1),z=new ne,W=new Ye(0,-1,0,1),J=new ne,j=new ne(0,0,1),ee=.745,U=0,ce=K=>d.wear.some(([Q])=>Q===K),re=d.wear.filter(([K])=>a[K].h.hide.hem),Y=ce("skirt"),le=Y?9:Math.min(9,...re.filter(([K,Q])=>K!=="over"&&!(Q.alpha<1)).map(([K])=>a[K].h.hide.hem)),Z={tee:.013,singlet:.012,camp:.016,blouse:.014,over:.026,sheer:.025,veil:.03,tulle:.026,haori:.052,parka:.03},ae={knit:.005,taper:.01,slim:.01,barrel:.01,trail:.022,float:.03,bishop:.006,letter:.02,lapel:.026,belt:.026,post:.023,cape:.034,umbrella:.004,strawhat:.004,pearl:.012,kachi:.006,flow:.01,linenpant:.01,basket:.003,hoops:.004,scarf:.004,bangle:.003,shades:.014,obisash:.014,inner:.004,halter:.006,bando:.006,yback:.006,surf:.016,dogi:.008,maki:.016,braid:.022,beads:.022,kumiobi:.016,visor:.004,watch:.003,anklet:.003,stack:.003,handwrap:.004,dogigi:.011,crew:.005,parka:.016,tapered:.008,bellwatch:.004,vest:.014,pack:.02,shirt:.005,jump:.009,bell:.01,muffler:.02,tails:.004,socks:.002},me=ce("tails")?Array.from({length:16},()=>new ne):null,Me=me&&me.map(()=>new ne),ve=new ne(0,0,1),Pe=0;for(let[K,Q]of d.wear){let oe=re.some(([Re])=>Re===K),_e=Y&&oe&&!(Q.alpha<1);I(K,Q,{stick:K==="umbrella"?B:K==="basket"?W:null,grip:K==="basket"?J:z,aim:K==="basket"?j:K==="tails"?ve:null,rope:K==="tails"?me:null,back:Q.back,dim:Q.dim,ink:K==="parka"?.006:0,lift:ae[K]?ae[K]:Q.alpha<1?.045:K==="over"?.013:oe?.009:Y?.014:.004,strap:K==="parka"?.03:K==="jump"?.012:K==="yback"&&ce("dogigi")?.003:K==="singlet"||K==="dress"||K==="knit"?.034:/^(kachi|vtop|vback)$/.test(K)?.02:/^(halter|yback)$/.test(K)?.012:0,weave:Q.weave,base:Q.c,alpha:Q.alpha,gloss:Q.gloss,amt:Q.amt,scale:Q.scale,pad:_e?0:Z[K],drape:oe?[1.5,0]:null,toon:K==="maki"?.05:/^(flow|linenpant|surf|dogi|inner)$/.test(K)?.3:d.toon&&Dy.test(K)?.45:d.toon,cape:K==="cape"?.043:0,dent:/^(cape|umbrella|strawhat|pearl|hoops|scarf|bangle|basket|shades|surf|dogi|braid|beads|kumiobi|visor|watch|anklet|stack|handwrap|bellwatch|socks|muffler|tails|pack)$/.test(K)?0:K==="maki"?.026:K==="singlet"||K==="dress"||K==="kachi"||K==="vtop"||K==="vback"||K==="knit"?.05:K==="parka"?.064:.046,tuck:_e?[.985,.19]:null,clip:K==="inner"?[-9,ce("maki")?.94:.87]:_e?[.978,9]:!oe&&!/^(kumiobi|yback|handwrap|crew|bellwatch|socks|shirt|pack)$/.test(K)&&le<9&&!(Q.alpha<1)?[-9,le+(ce("parka")?.012:.03)]:null}).forEach(Re=>{K!=="over"&&oe&&ce("over")&&(Re.geometry=P(K,(X,de)=>X<(de>1?.1:.15)))})}{let[K,Q]=d.shoe;I(K,Q,{lift:.003,fine:a[K].h.panels.upper,weave:Q.weave||(K==="strappy"?"leather":K==="geta"?"wood":K==="canvas"?"poplin":"none"),gloss:Q.gloss==null?.06:Q.gloss})}l.root.add(h);let Ce=a[d.shoe[0]].h.lift*x.uH.value,Te=K=>({p:K.clone(),v:new ne}),ie=Te(new ne),Le=[Te(new ne(0,-1,0)),Te(new ne(0,-1,0))],N=new ne,he=new ne,De=new ne,Ne=new ne,xe=!0,st=(K,Q,oe,_e)=>{for(let Re=0,X=Math.max(1,Math.ceil(_e/.008)),de=_e/X;Re<X;Re++)K.v.addScaledVector(N.copy(he).sub(K.p).multiplyScalar(Q).addScaledVector(K.v,-oe),de),K.p.addScaledVector(K.v,de)},Xe=(K,Q)=>(Q.copy(l.bone(K)).sub(x.uAt.value).divideScalar(x.uH.value),Q),He=[[.07,1.288,-.1],[.058,1.284,-.103]],H=.1,L=new ne,se=new ne;function Ee(K,Q,oe,_e,Re){ve.set(oe,0,_e);let X=(be,we)=>{let[Ae,Ie,ue]=He[be],ke=9;return we.set(Q[ke].x*Ae+Q[ke].y*Ie+Q[ke].z*ue+Q[ke].w,Q[ke+1].x*Ae+Q[ke+1].y*Ie+Q[ke+1].z*ue+Q[ke+1].w,Q[ke+2].x*Ae+Q[ke+2].y*Ie+Q[ke+2].z*ue+Q[ke+2].w)},de=xe?160:Math.max(1,Math.ceil(Math.min(K,.05)/.008)),Se=xe?.01:Math.min(K,.05)/de;for(let be=0;be<de;be++){Pe+=Se;for(let we=0;we<2;we++){let Ae=we*8;if(X(we,L),xe&&!be)for(let Ie=0;Ie<8;Ie++)me[Ae+Ie].copy(L),me[Ae+Ie].x-=oe*Ie*.05,me[Ae+Ie].z-=_e*Ie*.05,me[Ae+Ie].y-=Ie*.08,Me[Ae+Ie].set(0,0,0);me[Ae].copy(L);for(let Ie=1;Ie<8;Ie++){let ue=me[Ae+Ie],ke=Me[Ae+Ie],ze=.8+.2*Math.sin(Pe*.9+we),Be=1.55*ze+Re*1.15,Ge=(.35+Re*.22)*Ie/7,rt=Math.sin(Pe*(3.1+Re*.8)-Ie*.95+we*1.3)*Ge,Rt=Math.sin(Pe*(3.9+Re*.9)-Ie*1.1+we*2.1)*Ge*.8,dt=.35-.5*we;se.set(-oe*Be+_e*(rt+dt),Rt+.12*Re,-_e*Be-oe*(rt+dt)).sub(ke).multiplyScalar(3.2),se.y-=6.2,ke.addScaledVector(se,Se),se.copy(ue),ue.addScaledVector(ke,Se),Me[Ae+Ie]._x0=se.x,ke._y0=se.y,ke._z0=se.z}for(let Ie=0;Ie<6;Ie++)for(let ue=1;ue<8;ue++){let ke=me[Ae+ue-1],ze=me[Ae+ue];se.copy(ze).sub(ke);let Be=se.length()||1e-4,Ge=(Be-H)/Be;ue===1?ze.addScaledVector(se,-Ge):(ke.addScaledVector(se,Ge*.5),ze.addScaledVector(se,-Ge*.5))}for(let Ie=1;Ie<8;Ie++){let ue=me[Ae+Ie],ke=Me[Ae+Ie],ze=ue.y>1?0:1,Be=ze?M.uHip.value.x:L.x*.2+M.uHip.value.x*.8,Ge=M.uHip.value.z,rt=-((ue.x-Be)*oe+(ue.z-Ge)*_e),Rt=(ue.y>1.02?.115:.155)+.012*we;rt<Rt&&ue.y>.42&&(ue.x-=oe*(Rt-rt)*.6,ue.z-=_e*(Rt-rt)*.6),ue.y<.05&&(ue.y=.05),ke.set((ue.x-ke._x0)/Se,(ue.y-ke._y0)/Se,(ue.z-ke._z0)/Se).clampLength(0,8)}}}}function ye(K,Q){Q=Q||{},T();let oe=Q.yaw||0,_e=Q.v||0,Re=x.uB.value,X=Math.sin(oe),de=Math.cos(oe);["leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot"].forEach((be,we)=>Xe(be,u[we])),["leftUpperArm","leftLowerArm","leftHand","rightUpperArm","rightLowerArm","rightHand"].forEach((be,we)=>Xe(be,g[we]));{let be=g[4],we=g[5];z.copy(we).addScaledVector(N.copy(we).sub(be).normalize(),.075);let Ae=Math.min(1,(z.y+Ce/x.uH.value)/ee),Ie=Math.sqrt(1-Ae*Ae),ue=Math.cos(oe),ke=Math.sin(oe);N.set((-.8*ue+.6*ke)*Ie,-Ae,(.8*ke+.6*ue)*Ie);let ze=Math.max(0,Math.min(1,(_e-.8)/1.2));U+=(ze-U)*(xe?1:1-Math.exp(-K/.18));let Be=.42*Math.max(0,Math.min(1,((we.x-(u[0].x+u[3].x)/2)*X+(we.z-(u[0].z+u[3].z)/2)*de)/.2));N.lerp(he.set(-X*Be-ue*.08,-.9,-de*Be+ke*.08),U).normalize(),B.set(N.x,N.y,N.z,1),z.addScaledVector(N,-.035*U),z.x-=ue*.02*U,z.z+=ke*.02*U}if(Q.hold){let we=(Ae,Ie,ue,ke,ze)=>ze.set(Re[51].x*Ae+Re[51].y*Ie+Re[51].z*ue+Re[51].w*ke,Re[52].x*Ae+Re[52].y*Ie+Re[52].z*ue+Re[52].w*ke,Re[53].x*Ae+Re[53].y*Ie+Re[53].z*ue+Re[53].w*ke);we(-.6125,1.2475,-.025,1,z),we(0,0,-1,0,N).normalize(),N.y-=.7*(1-.6*U),N.normalize(),B.set(N.x,N.y,N.z,1),z.addScaledVector(N,-.03*U)}{let be=g[1],we=g[2],Ae=Math.sin(oe),Ie=Math.cos(oe),ue=Math.min(1,_e/5);J.copy(we).addScaledVector(N.copy(we).sub(be).normalize(),.078),J.x+=Ie*.012,J.z-=Ae*.012,N.set(Ie*(.1+.16*ue)-X*.24*ue,-1,-Ae*(.1+.16*ue)-de*.24*ue).normalize(),W.set(N.x,N.y,N.z,1),j.set(X,0,de)}me&&(xe||K>0)&&Ee(K,Re,X,de,_e),M.uHip.value.copy(u[0]).add(u[3]).multiplyScalar(.5);let Se=M.uHip.value;xe&&De.copy(Se),Ne.copy(Se).sub(De).divideScalar(Math.max(K,.001)),De.copy(Se),he.set(-X*Math.min(.09,_e*.017)-Ne.x*.05,-Math.max(-.4,Math.min(.4,Ne.y))*.05,-de*Math.min(.09,_e*.017)-Ne.z*.05),xe&&(ie.p.copy(he),ie.v.set(0,0,0)),st(ie,90,11,Math.min(K,.05)),M.uSway.value.copy(ie.p),[["left",1],["right",-1]].forEach(([,be],we)=>{let Ae=(we?15:7)*3;he.set(-Re[Ae].y,-Re[Ae+1].y,-Re[Ae+2].y).multiplyScalar(.22);let Ie=Math.max(0,-Re[Ae+1].x*be),ue=.3+.55*Ie+_e*.05,ke=.16+.1*Ie;he.x+=Math.cos(oe)*be*ke-X*ue,he.z+=-Math.sin(oe)*be*ke-de*ue,he.y-=1,he.normalize(),xe&&(Le[we].p.copy(he),Le[we].v.set(0,0,0)),st(Le[we],70,9,Math.min(K,.05)),M.uHang.value[we].copy(Le[we].p)}),xe=!1}return{root:h,step:ye,off:()=>{l.root.remove(h);for(let[K,Q]of D)K.setIndex(Q);for(let K of y){K.t.dispose();for(let Q of K.L)Q.material.dispose(),Q.geometry!==K.g&&Q.geometry.dispose()}},lift:Ce,reset(){xe=!0},tris:y.reduce((K,Q)=>K+Q.L[0].geometry.index.count/3,0)+E.index.count/3,draws:y.reduce((K,Q)=>K+Q.L.length,1),skin:A,U:M,made:y}}return{dress:c,items:a}}var Mt=n=>document.getElementById(n),tn=new URLSearchParams(location.search),v3=Math.PI*2,qh=(n,e,t)=>Math.max(e,Math.min(t,n));var ia=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)/255),tu={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",chika:"\u30C1\u30AB",aki:"\u30A2\u30AD",mio:"\u30DF\u30AA",saki:"\u30B5\u30AD",tomo:"\u30C8\u30E2",nagi:"\u30CD\u30BB\u30DE",ren:"\u30D3\u30E2\u30CA",kaya:"\u30AB\u30D4\u30DE",shino:"\u30B7\u30CE",ritsu:"\u30EA\u30C4",maki:"\u30DE\u30AD",taku:"\u30BF\u30AF",sou:"\u30BD\u30A6",kai:"\u30AB\u30A4"},aa={real:{n:"\u73FE\u5B9F",bg:"#111a38",ink:"#8fa4e8",lamp:"#ffc878",hero:"#fff1de"},tria:{n:"\u30C8\u30E9\u30A4\u30A2",bg:"#eef9f1",ink:"#2f8f5e",lamp:"#ff7a1a",hero:"#23324a",day:1},athlon:{n:"\uFF13",bg:"#062b4a",ink:"#5fc6ec",lamp:"#ffe08a",hero:"#eafcff"}},ar={stand:["\u7ACB\u3064","run",0],walk:["\u6B69\u304F","run",1.4],run:["\u8D70\u308B","run",5],bike:["\u3053\u3050","bike",8.5],swim:["\u6CF3\u3050","swim",1.5],dive:["\u3082\u3050\u308B","swim",2.4]},Ld={H:["\u8EAB\u9577",145,195,1,"cm"],muU:["\u4E0A\u534A\u8EAB\u306E\u7B4B\u8089",.6,1.8,.02],muL:["\u811A\u306E\u7B4B\u8089",.6,1.8,.02],fat:["\u8102\u80AA",.4,2.2,.02],low:["\u8102\u80AA\u306E\u3064\u304F\u6240",-.8,.8,.02]},Fy={bare:"\u7D20\u9854",day:"\u3075\u3060\u3093",full:"\u3057\u3063\u304B\u308A"},By={"":"\u3082\u3068\u306E\u8272",fair:"\u660E\u308B\u3044",warm:"\u9EC4\u307F",tan:"\u65E5\u3084\u3051",deep:"\u3053\u3044"},Id={"":["\u3075\u3064\u3046",null],sun:["\u307E\u3076\u3057\u3044",{squint:.9,knit:.3}],cold:["\u5BD2\u3044",{shrug:1,knit:.5,sad:.2}],tired:["\u3064\u304B\u308C\u305F",{tire:1,sad:.45,squint:.25}],glad:["\u3046\u308C\u3057\u3044",{smile:1,brow:.5}],sad:["\u3055\u3073\u3057\u3044",{sad:1}]},Pd=(n,e)=>n==="H"?`${Math.round(e)}cm`:n==="low"?e<-.12?"\u304A\u306A\u304B\u30FB\u8155":e>.12?"\u8170\u30FB\u811A":"\u5168\u4F53":`${Math.round(e*100)}%`,Ny=tn.get("only")&&tn.get("only").split(",").filter(n=>tu[n]),Ze={who:tn.get("who")||"rina",act:tn.get("act")||"run",world:tn.get("world")||"real",all:tn.has("all"),mus:tn.has("mus"),slow:tn.has("slow"),near:tn.has("near"),make:tn.get("make")||"bare",skin:tn.get("skin")||"",mood:""};_n||(delete aa.athlon,delete ar.bike);ar[Ze.act]||(Ze.act="run");aa[Ze.world]||(Ze.world="real");var ri=null,Pn=[],jh=0,Jh=0,si=+(tn.get("yaw")||.75),wi=+(tn.get("pitch")||.1),vs=1,Kh=0,sa=[1,1],ra={},Wl=new cl({canvas:Mt("cv"),antialias:!0,preserveDrawingBuffer:tn.has("still")}),Si=new Mr,wn=new $t(26,1,.05,80),Yi=new $s(700);Si.add(Yi.mesh);Si.background=new ot;wn.layers.enable(1);var ky=new Et({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU;void main(){float r=length(vU);gl_FragColor=vec4(.02,.03,.08,.34*smoothstep(1.,.1,r));}"}),Zh=[],Qh=null,Cd=n=>!_n&&Yh[n.id]&&ar[Ze.act][1]==="run";function Uy(n){if(!Cd(n)){n.w&&(n.w.off(),n.w=null);return}n.w||n.busy||(n.busy=!0,Qh=Qh||Rd("wear-hero.bin?v=3"),Qh.then(t=>{n.busy=!1,Pn.includes(n)&&Cd(n)&&!n.w&&(n.w=t.dress(n,Yh[n.id].at(-1),{px:innerWidth<800?700:900}))}).catch(t=>{console.error(t)}))}var Oy=n=>{n.w&&(n.w.off(),n.w=null),Si.remove(n.root),n.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})};function Yl(){let n=aa[Ze.world],e=ia(n.bg),t=document.documentElement.style;Nt.uBg.value.setRGB(...e),Nt.uTop.value.setRGB(...e),Nt.uFog.value=.02,Nt.uDay.value=n.day||0,Nt.uKeep.value=0;{let i=n.day?{sun:[.5,.72,.62],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]}:{sun:[.5,.72,.62],c:[.46,.45,.44],sky:[.56,.58,.68],gnd:[.36,.36,.46]};Nt.uSun.value.set(...i.sun).normalize(),Nt.uSunC.value.set(...i.c),Nt.uSkyC.value.set(...i.sky),Nt.uGndC.value.set(...i.gnd)}Si.background.setRGB(...e,Gt);for(let i of Pn)i.look.uInk.value.setRGB(...ia(n.hero)),i.look.uTint.value=1,i.look.uMus.value=Ze.mus?1:0,i.look.uHot.value.setRGB(...n.day?[.86,.16,.05]:[1,.38,.14]),i.bikeMat.color.setRGB(...ia(n.lamp),Gt);t.setProperty("--bg",n.bg),t.setProperty("--ink",n.day?"#1d2b3a":"#eef4ff"),t.setProperty("--lamp",n.lamp),t.setProperty("--line",n.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=n.bg}function Xl(){for(Pn.forEach(Oy),Pn=(Ze.all?Ny||ri.ids.filter(n=>tu[n]):[Ze.who]).map(n=>{let e=ri.make(n);return Si.add(e.root),e.makeup(Ze.make),e.skin(Ze.skin),e});Zh.length<Pn.length;){let n=new Tt(new ss(1,1).rotateX(-Math.PI/2),ky);n.position.y=.004,Zh.push(n),Si.add(n)}Yl();for(let n=0;n<40;n++)nu(1/60);zy()}function nu(n){let[,e,t]=ar[Ze.act],i=Pn.length,s=e==="run"?.85:2.1;Jh+=t*n,jh+=n,Pn.forEach((r,a)=>{let o=(a-(i-1)/2)*s,c=Ze.act==="swim";Uy(r),r.set({mode:e,hold:!!r.w,x:o,y:e==="swim"?1:r.w?r.w.lift:0,z:0,yaw:(Ze.act==="stand",0),v:t*(e==="run"&&t>3?.55+.45*r.body.power:1),vy:0,bank:0,pitch:0,tilt:0,surf:c?1:0,coast:!1,feel:Ze.feel,look:Ze.look},jh,n),r.w&&r.w.step(n,{v:t,yaw:0,hold:1})}),Zh.forEach((r,a)=>{r.visible=a<i&&e!=="swim",r.position.x=(a-(i-1)/2)*s,r.scale.set(e==="bike"?.7:.62,1,e==="bike"?2:.62)})}function $h(){let n=ar[Ze.act][1],e=aa[Ze.world],t=ia(e.ink),i=ia(e.bg),s=t.map((_,h)=>_*.4+i[h]*.6),r=Pn.length,a=r>1?(r-1)*(n==="run"?.85:2.1):0;Yi.begin();let o=Ze.act==="swim"?1:0,c=Jh%1,l=Math.ceil(3+a/2);if(Ze.act!=="dive"){for(let _=-l;_<=l;_++)Yi.line([_,o,-7],[_,o,7],s,_n?.8:.25);for(let _=-7;_<=7;_++){let h=y=>Ze.act==="swim"?Math.sin(y*1.7+_+jh*1.4)*.018:0;if(Ze.act==="swim")for(let y=-l;y<l;y++)Yi.line([y,o+h(y),_-c],[y+1,o+h(y+1),_-c],s,_n?.8:.25);else Yi.line([-l,o,_-c],[l,o,_-c],s,_n?.8:.25)}}else for(let _=0;_<60;_++){let h=Math.sin(_*91.7)*3,y=1+Math.sin(_*37.1)*1.4,S=((_*.77-Jh)%12+12)%12-6;Yi.line([h,y,S],[h,y,S+.16],s,_n?1:.4)}Yi.end();let d=sa[0]/sa[1];if(Ze.near&&r===1){let _=Pn[0].head(),h=.62/2/Math.tan(wn.fov*Math.PI/360)*Math.max(1,.75/d)*vs;wn.aspect=d,wn.position.set(_.x+Math.sin(si)*Math.cos(wi)*h,_.y+.05+Math.sin(wi)*h,_.z+Math.cos(si)*Math.cos(wi)*h),wn.lookAt(_.x,_.y+.05,_.z),wn.updateProjectionMatrix(),Wl.render(Si,wn);return}let m=[0,n==="swim"?.95:n==="bike"?.8:.84,0],f=n==="run"?.35:.9,v=(n==="run"?1.05:2)+a*Math.abs(Math.cos(si)),x=Math.max(n==="swim"?1.5:n==="bike"?1.75:1.95,v/d),E=x/2/Math.tan(wn.fov*Math.PI/360)*vs+(a/2*Math.abs(Math.sin(si))+f)*.6;wn.aspect=d,wn.position.set(m[0]+Math.sin(si)*Math.cos(wi)*E,m[1]+Math.sin(wi)*E,m[2]+Math.cos(si)*Math.cos(wi)*E),wn.lookAt(...m),wn.updateProjectionMatrix(),Wl.render(Si,wn)}function iu(){let n=innerWidth,e=innerHeight,t=n>820,i=Mt("panel").getBoundingClientRect(),s=Math.max(80,t?n-i.width:n),r=Math.max(80,t?e:e-i.height);sa[0]===s&&sa[1]===r||(sa=[s,r],Wl.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),Wl.setSize(s,r),Nt.uRes.value.set(s/2,r/2),Nt.uPx.value=.62)}function zy(){let n=ri.body(Ze.who);Mt("num").innerHTML=[["\u8EAB\u9577",`${Math.round(n.height*100)}cm`],["\u4F53\u91CD",`${n.mass.toFixed(1)}kg`],["\u4F53\u8102\u80AA",`${Math.round(n.fat*100)}%`],["\u7B4B\u8089",`${Math.round(n.muscle*100)}%`],["\u91CD\u5FC3\u306E\u9AD8\u3055",`${Math.round(n.com*100)}cm`],["\u811A\u306E\u529B\uFF08\u4F53\u91CD\u3042\u305F\u308A\uFF09",`${n.power.toFixed(2)}\u500D`]].map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(""),Mt("body").hidden=Ze.all,Mt("look").hidden=!Pn.some(e=>e.dressy);for(let e in Ld){let t=(ra[Ze.who]||{})[e]??ri.flesh(Ze.who)[e];Mt("t-"+e).value=t,Mt("o-"+e).textContent=Pd(e,t)}}function ai(){let n=(e,t)=>{for(let i of Mt(e).children)i.setAttribute("aria-pressed",i.dataset.v===t)};n("who",Ze.all?"all":Ze.who),n("act",Ze.act),n("world",Ze.world),n("make",Ze.make),n("skin",Ze.skin),n("mood",Ze.mood),Mt("mus").setAttribute("aria-pressed",Ze.mus),Mt("slow").setAttribute("aria-pressed",Ze.slow),Mt("near").setAttribute("aria-pressed",Ze.near)}var or=(n,e)=>{Mt(n).innerHTML=Object.entries(e).map(([t,i])=>`<button data-v="${t}">${i}</button>`).join("")};or("who",{...tu,all:"\u5168\u54E1"});or("act",Object.fromEntries(Object.entries(ar).map(([n,e])=>[n,e[0]])));or("world",Object.fromEntries(Object.entries(aa).map(([n,e])=>[n,e.n])));or("make",Fy);or("skin",By);or("mood",Object.fromEntries(Object.entries(Id).map(([n,e])=>[n,e[0]])));Mt("tune").innerHTML=Object.entries(Ld).map(([n,[e,t,i,s]])=>`<label for="t-${n}"><span>${e}</span><output id="o-${n}"></output><input id="t-${n}" type="range" min="${t}" max="${i}" step="${s}"></label>`).join("");Mt("who").addEventListener("click",n=>{let e=n.target.closest("button");!e||!ri||(Ze.all=e.dataset.v==="all",Ze.all||(Ze.who=e.dataset.v),ai(),Xl())});Mt("act").addEventListener("click",n=>{let e=n.target.closest("button");e&&(Ze.act=e.dataset.v,ai())});Mt("world").addEventListener("click",n=>{let e=n.target.closest("button");e&&(Ze.world=e.dataset.v,ai(),Yl())});for(let[n,e]of[["make",(t,i)=>t.makeup(i)],["skin",(t,i)=>t.skin(i)],["mood",()=>{Ze.feel=Id[Ze.mood][1]}]])Mt(n).addEventListener("click",t=>{let i=t.target.closest("button");i&&(Ze[n]=i.dataset.v,Pn.forEach(s=>e(s,Ze[n])),ai())});Mt("mus").addEventListener("click",()=>{Ze.mus=!Ze.mus,ai(),Yl()});Mt("near").addEventListener("click",()=>{Ze.near=!Ze.near,ai()});Mt("slow").addEventListener("click",()=>{Ze.slow=!Ze.slow,ai()});var eu=0,Dd=()=>{eu=0,ri.shape(Ze.who,ra[Ze.who]),Xl()};Mt("tune").addEventListener("input",n=>{let e=n.target.id.slice(2);ra[Ze.who]={...ra[Ze.who]||{},[e]:+n.target.value},Mt("o-"+e).textContent=Pd(e,+n.target.value),eu||(eu=setTimeout(Dd,60))});Mt("reset").addEventListener("click",()=>{delete ra[Ze.who],Dd()});{let n=new Map,e=0,t=Mt("cv");t.addEventListener("pointerdown",i=>{t.setPointerCapture(i.pointerId),n.set(i.pointerId,[i.clientX,i.clientY]),e=0}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(s&&(n.size===1&&(si-=(i.clientX-s[0])*.008,wi=qh(wi+(i.clientY-s[1])*.006,-.5,1.4)),s[0]=i.clientX,s[1]=i.clientY,n.size===2)){let[r,a]=[...n.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);e&&(vs=qh(vs*e/o,.3,2)),e=o}});for(let i of["pointerup","pointercancel"])t.addEventListener(i,s=>{n.delete(s.pointerId),e=0});t.addEventListener("wheel",i=>{i.preventDefault(),vs=qh(vs*Math.exp(i.deltaY*.001),.3,2)},{passive:!1}),addEventListener("keydown",i=>{/INPUT/.test(i.target.tagName)||(i.key==="ArrowLeft"?si-=.1:i.key==="ArrowRight"&&(si+=.1))})}addEventListener("resize",iu);new ResizeObserver(iu).observe(Mt("panel"));function Fd(n){requestAnimationFrame(Fd);let e=Math.min(.05,(n-Kh)/1e3);Kh=n,!document.hidden&&(nu(e*(Ze.slow?.2:1)),$h())}(async()=>{iu(),ai();try{ri=await Sd("frame.bin?v=16")}catch(n){Mt("msg").textContent="\u30AD\u30E3\u30E9\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(n);return}Mt("msg").hidden=!0;for(let n of[...Mt("who").children])n.dataset.v!=="all"&&!ri.ids.includes(n.dataset.v)&&n.remove();ri.ids.includes(Ze.who)||(Ze.who="rina",ai()),Xl(),window.__ch={st:Ze,STAND:bs,sc:Si,floor:Yi,pose:nu,draw:$h,dress:Xl,buttons:ai,paint:Yl,get men(){return Pn},K:ri,cam:(n,e,t)=>{si=n,wi=e,vs=t||1}},tn.has("still")?$h():requestAnimationFrame(n=>{Kh=n,Fd(n)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
