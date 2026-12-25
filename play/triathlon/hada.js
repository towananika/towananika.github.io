(()=>{var Ld=Object.create;var Kh=Object.defineProperty;var Id=Object.getOwnPropertyDescriptor;var Pd=Object.getOwnPropertyNames;var Dd=Object.getPrototypeOf,Fd=Object.prototype.hasOwnProperty;var Zh=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var wn=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Bd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Pd(e))!Fd.call(i,s)&&s!==t&&Kh(i,s,{get:()=>e[s],enumerable:!(n=Id(e,s))||n.enumerable});return i};var Sn=(i,e,t)=>(t=i!=null?Ld(Dd(i)):{},Bd(e||!i||!i.__esModule?Kh(t,"default",{value:i,enumerable:!0}):t,i));var ll=wn((_2,ol)=>{(function(i){"use strict";let e=(f,v,x)=>f.map((E,M)=>E+v[M]*(x??1)),t=(f,v)=>f.map((x,E)=>x-v[E]),n=(f,v)=>f[0]*v[0]+f[1]*v[1]+f[2]*v[2],s=f=>{let v=Math.hypot(f[0],f[1],f[2])||1;return[f[0]/v,f[1]/v,f[2]/v]},r=(f,v)=>[f[1]*v[2]-f[2]*v[1],f[2]*v[0]-f[0]*v[2],f[0]*v[1]-f[1]*v[0]],a=(f,v,x)=>f.map((E,M)=>E+(v[M]-E)*x),o=(f,v,x)=>f+(v-f)*x,c=(f,v,x)=>Math.max(v,Math.min(x,f)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function d(f,v,x){let E=s(a(v,s(e(f,v,.42)),x)),M=n(E,f),h=c(M,-.342,.588),y=s(r(f,[1,0,0])),S=t(E,f.map(T=>T*M)),A=n(S,y)>.02?s(S):y;return s(e(A.map(T=>T*Math.sqrt(1-h*h)),f,h))}function m(f,v){let x=f.q,E=s(x.sp),M=(O,B,z)=>{let W=[Math.cos(B),z||0,-Math.sin(B)],J=n(O,W);return s(t(W,[O[0]*J,O[1]*J,O[2]*J]))},h=s([Math.cos(x.pt||0),x.pdrop||0,-Math.sin(x.pt||0)]),y=M(E,x.pt||0,(x.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=e(S.pel,E,l.lo);let A=s(x.ch),T=M(A,x.tw||0,-(x.pdrop||0)*.5),w=r(T,A),p=s(x.hd);S.che=e(S.wai,A,l.up),S.nec=e(e(S.che,s(a(A,p,.4)),l.neck),w,.008),S.hea=e(e(S.nec,p,l.head*.92),[0,0,1],.012);for(let[O,B]of[["L",1],["R",-1]]){let z=x["g"+O]||0,W=s(x["a"+O]),J=Math.max(0,W[1]+.25);S["sh"+O]=e(e(e(S.che,T,(l.sh-J*.022)*B),A,-.034+J*.05+(x.br||0)*.02),w,z),S["el"+O]=e(S["sh"+O],W,l.ua);let j=s(x["f"+O]);S["wr"+O]=e(S["el"+O],j,l.fa),S["fd"+O]=j,S["ha"+O]=e(S["wr"+O],j,.075),S["hi"+O]=e(e(S.pel,h,l.hip*B),E,-.03);let ee=s(x["t"+O]),U=s(x["s"+O]);S["kn"+O]=e(S["hi"+O],ee,l.thigh),S["an"+O]=e(S["kn"+O],U,l.shin);let ce=x["p"+O],re=x["y"+O]||0,Y=[Math.sin(re),0,Math.cos(re)],le=s(t(Y,[U[0]*n(Y,U)*.3,U[1]*n(Y,U)*.3,U[2]*n(Y,U)*.3])),Z=x["d"+O]?s(x["d"+O]):d(U,Y,c(ce,0,1)),ae=s(r([1,0,0],Z));!x["d"+O]&&ae[1]>0&&Math.abs(ae[1])>.02&&ce<.2&&ae.forEach((Me,ve)=>ae[ve]=-Me);let me=n(ae,U)<0?ae.map(Me=>-Me):ae;S["fw"+O]=Z,S["so"+O]=me,S["tw"+O]=x["e"+O]?s(x["e"+O]):s(e(Z,me,-.62*c(ce,0,1)*(U[2]<-.1&&U[1]<-.5?1:.25))),S["he"+O]=e(e(S["an"+O],Z,-.052),me,l.ank),S["ba"+O]=e(e(S["an"+O],Z,.098),me,l.ank),S["to"+O]=e(S["ba"+O],S["tw"+O],.062),S["b0"+O]=S["he"+O],S["b1"+O]=e(S["ba"+O],me,.004),S["b2"+O]=S["to"+O]}let b=9;for(let O of["b0L","b1L","b2L","b0R","b1R","b2R"])b=Math.min(b,S[O][1]);f.lo!=null&&(b=f.lo);let D=x.w>=0?o(S.anL[2],S.anR[2],x.w):0,u=Math.cos(f.yaw),g=Math.sin(f.yaw),_=Math.cos(f.bank||0),R=Math.sin(f.bank||0),I=O=>{let B=O[1]-b,z=O[0]*_-B*R,W=O[0]*R+B*_,J=O[2]-D;return[z*u+J*g+v[0],W,-z*g+J*u+v[2]]},C=I([0,0,0]),P=O=>t(I(O),C),k={},V=/^(so|fw|tw|fd)[LR]$/;for(let O in S)k[O]=V.test(O)?P(S[O]):I(S[O]);k.low=b,k.up=P(E),k.left=P(y),k.cu=P(A),k.cl=P(T),k.cf=P(w),k.pf=P(r(y,E)),k.hu=P(p);let G=x.hy||0,q=[Math.sin(G),0,Math.cos(G)],$=n(p,q);return k.hf=P(s(t(q,p.map(O=>O*$)))),k.bodyL=P([1,0,0]),k.ground=[v[0],0,v[2]],k}i.LightJoints={L:l,joints:m},typeof ol<"u"&&ol.exports&&(ol.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var O0=wn((M2,cl)=>{(function(i){"use strict";let e={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},t={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof Zh<"u"&&ll();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(e[r]||e.rina,r,c):e[r]||e.rina,d=o||0,m=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*d],br:.25*d});return n.joints({q:m,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(e),joints:s,smile:r=>t[r]||0},typeof cl<"u"&&cl.exports&&(cl.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var z0=wn((w2,hl)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,d=.062,m=(B,z,W)=>Math.max(z,Math.min(W,B)),f=(B,z,W)=>B+(z-B)*W,v=B=>(B=m(B,0,1),B*B*(3-2*B)),x=B=>(B%1+1)%1,E=B=>{let z=Math.hypot(...B)||1;return B.map(W=>W/z)},M=(B,z,W)=>E(B.map((J,j)=>f(J,z[j],W)));function h(B,z){let W=0;for(;W<B.length-2&&B[W+1][0]<=z;)W++;let J=B[W],j=B[W+1],ee=B[W-1]||[2*J[0]-j[0],J[1]],U=B[W+2]||[2*j[0]-J[0],j[1]],ce=j[0]-J[0],re=m((z-J[0])/ce,0,1),Y=(j[1]-ee[1])/(j[0]-ee[0])*ce,le=(U[1]-J[1])/(U[0]-J[0])*ce,Z=re*re,ae=Z*re;return(2*ae-3*Z+1)*J[1]+(ae-2*Z+re)*Y+(-2*ae+3*Z)*j[1]+(ae-Z)*le}let y={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=B=>Math.min(.62+.205*B,1.6+.051*B),A=B=>Math.min(.95,.59+.055*B),T=5.4,w=(n+s)*.997,p=64,b=.17,D=-.27,u=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function g(B,z){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},y,B),size:z||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:b,b:2,g:!0},R:{z:D,b:22,g:!0}}}}function _(B,z){let W=u[0],J=u[1],j=v(z),ee=f(W.px,J.px,j);B.on=!1,B.set=j,B.f.L.z=b-ee,B.f.R.z=D-ee,B.slope=0,B.load=1,B.f.L.b=f(W.bL,J.bL,j),B.f.R.b=f(W.bR,J.bR,j),B.px=ee*B.size}function R(B){B.on=!0,B.t=0,B.ph=.5,B.acc=.9,B.f.L.g=!0,B.f.R.g=!1,B.f.L.len=B.f.L.z+.5,B.f.L.z0=B.f.L.z,B.f.R.u0=.5,B.f.L.b0=null}let I=(B,z,W,J)=>4+1.55*Math.max(0,B-5.5)+Math.atan(z/c)/e+Math.atan(.0049*W*Math.abs(W)/c)/e+J*(J>0?26:17),C=B=>-.05-.27*Math.max(0,B.acc)+.16*Math.max(0,-B.acc)+(B.CL||A(B.v))*.47,P=B=>v(Math.max(0,B.acc)/.5),k=3.9;function V(B,z,W){let J=Math.max(0,z.v)/B.size;B.t+=W,B.v=J,B.acc+=(m((z.a||0)/T,-.6,1)-B.acc)*(1-Math.exp(-W/.1)),B.slope+=((z.slope||0)-B.slope)*(1-Math.exp(-W/.15)),B.tired=z.tired||0;let j=B.slope;B.SL=f(S(J),Math.min(S(J),Math.max(.6,J/k)),B.on?P(B):0)*B.st.len*(1-.6*j)*(1-.22*m((Math.abs(z.bend||0)-.35)/.65,0,1)),B.CL=A(J)*(1+1.2*j)*(1+.1*B.tired),B.sd=m(B.CL/(2*B.SL),.12,.42);let ee=J*W,U=B.ph;B.hit="";let ce=z.hop;if(B.pre=0,B.leap){let re=B.leap;B.sd=re.c2/2,B.ph+=W*(1-re.c2)/2/re.tf,Math.floor(B.ph*2)>re.n&&(B.leap=null,B.abs=1,B.absT=re.tf)}else{let re=m(B.sd*2,.05,.98),Y=x(B.ph*2);if(B.abs&&Y>re&&(B.abs=0),ce&&ce.id!==B.did&&B.on){let Z=ce.d/B.size,ae=x(re-Y),me=Math.max(0,Math.round(Z/B.SL-ae)),Me=(ae+me)*B.SL;Me>.12&&(B.SL*=m(Z/Me,.84,1.18)),me===0&&Y<re&&(B.pre=1,B.preT=ce.tf)}B.ph+=ee/(2*B.SL);let le=x(B.ph*2);B.pre&&le>=re&&(B.leap={tf:ce.tf,c2:re,n:Math.floor(B.ph*2)},B.did=ce.id,B.pre=0)}for(let re of["R","L"]){let Y=re==="R"?0:.5,le=x(B.ph+Y),Z=x(U+Y),ae=B.f[re];le<Z&&(ae.g=!0,ae.out=!1,ae.z=C(B),ae.z0=ae.z,ae.len=B.CL,B.hit=re==="R"?"right":"left",B.n++),ae.g&&(ae.z-=ee,ae.s=m((ae.z0-ae.z)/ae.len,0,1),(ae.out||ae.z<=ae.z0-ae.len||le>=Math.max(B.sd,.44))&&(ae.g=!1,ae.u0=Math.min(le,.6)))}}let G=(B,z)=>(z*15+4*(1-v(B/.25)))*(1-v((B-.3)/.2))+(58+8*z)*Math.pow(v((B-.34)/.86),1.05);function q(B,z,W,J,j){let ee=Math.atan(j||0);J-=B*(j||0);let U,ce,re,Y;do U=z*e-ee,ce=B-o*Math.cos(U)+a*Math.sin(U)-W,re=J-(o*Math.sin(U)+a*Math.cos(U)+.004),Y=Math.hypot(ce,re),z+=.4;while(Y>w&&ce<0&&z<p);let le=Y>w;return Y=m(Y,.3,w),{th:(Math.atan2(ce,re)+Math.acos(m((n*n+Y*Y-s*s)/(2*n*Y),-1,1)))/e,out:le,kn:180-Math.acos(m((n*n+s*s-Y*Y)/(2*n*s),-1,1))/e,b:U}}function $(B,z){z=z||{};let W=B.st,J=B.v,j=Math.max(0,B.acc),ee=Math.max(0,-B.acc),U=z.tired||0,ce=B.on&&z.dig||0,re=ce*(1-U*.28),Y=P(B),le=B.on?v((ce-.62)/.34)*(1-U*.25)*(1-.6*Y):0,Z=z.br||0,ae=B.slope,me=B.sd,Me=m(J/6.5,0,1.1),ve=x(B.ph),De=u[0],Ce=u[1],Te=W.rd||{},ie=Ve=>f(De[Ve],Ce[Ve]+(Te[Ve]||0),B.set),Le=B.on?v(B.t/.42):0,N=Math.cos(t*2*ve),he=B.on?m(.35+J/4,0,1):0,Fe=I(J*B.size,B.acc*T*B.size,z.wind==null?J*B.size:z.wind,ae)+W.lean+15*Y+2.2*N*Me,ke=Fe*.93-3*N*Me+U*4+re*1.5-Z*2.2,xe=Math.min(Fe*.42,22)-4+U*2.5*(1+Math.sin(t*2*ve)*.8)-Z*1.5*(ce+U)+W.head,st=.17*he*W.twist*Math.cos(t*(ve-.8))*(1+j*.5+re*.2),Ye=-st*(1.75+.95*re+.45*le+.4*U),Ge=B.SL/Math.max(1.2,J),H=x(ve*2),L=m(me*2,.05,.98),se=Ge*L,Ee=B.leap?B.leap.tf:Ge-se,ye=B.leap?Math.sin(Math.PI*m((H-L)/(1-L),0,1)):0,Be=c*Ee/2,K=.835-.085*j-.012*U,Q=(H-L)/(1-L)*Ee,oe=Ve=>Math.min(.1,c*Ve/2*se/Math.PI*1.1),_e=Math.min(.05,Be*se/Math.PI*1.25+.006)*W.bounce*(1+U*.3),Re=v(H/L),X=B.pre?f(_e,Math.max(_e,oe(B.preT)),Re):B.abs?f(Math.max(_e,oe(B.absT)),_e,Re):_e,de=Math.sin(Math.PI*m(H/L,0,1));B.load=B.on?H<L?1+X*Math.pow(Math.PI/se,2)/c*de:0:1;let Se=H<L?K-X*de:K+(Be*Q-c*Q*Q/2)*(B.leap?1:W.bounce);Fe+=3*ye,ke-=2*ye,Le<1&&(Fe=f(ie("sp"),Fe,Le),ke=f(ie("ch"),ke,Le),xe=f(ie("hd"),xe,Le),st=f(ie("pt"),st,Le),Ye=f(ie("tw"),Ye,Le),Se=f(ie("Y"),Se,Le));let be=H<L?Math.sin(Math.PI*H/L):0,we=ve<.5?-1:1,Ae=we*(.022*be*Me+.03*U*Math.sin(Math.PI*H))*Le,Ie=we*.07*be*Me*Le,ue={w:-1,hy:0,ph:ve,amp:1,roll:0,pt:st,tw:Ye,pdrop:Ie,px:B.on?0:B.px||0},Ue=(Ve,rt)=>[Ve,-Math.cos(rt),Math.sin(rt)],He=(25+5.6*Math.min(J,7.6))*W.knee*(1-U*.13)+j*6+re*(19-15*Y)+le*9+ae*90,Ne=(52+10*Math.min(J,7.4))*W.kick*(1-U*.07)-j*24+re*8+le*6;for(let[Ve,rt,Tt]of[["R",-1,0],["L",1,.5]]){let dt=B.f[Ve],Gn=x(ve+Tt),ni=[Math.sin(rt*.05),0,Math.cos(.05)],ii=-.03*Math.sin(Fe*e)-Math.sin(st)*r*rt,ds=Se-.03*Math.cos(Fe*e),kt,cn,hn;ue["y"+Ve]=rt*.05;let ps=Dt=>[ni[0]*Math.cos(Dt),-Math.sin(Dt),Math.cos(Dt)];if(dt.g){B.on&&(dt.b=B.n<1&&Ve==="L"?f(dt.b0=dt.b0==null?dt.b:dt.b0,62,v((dt.s||0)/.95)):G(dt.s||0,j)+60*ae*(1-v((dt.s||0)/.3)));let Dt=q(dt.z,dt.b,ii,ds,ae);kt=Dt.th,cn=Dt.kn,hn=ps(Dt.b),dt.th=kt,dt.kn=cn,dt.ba=Dt.b,dt.out=Dt.out&&B.on&&dt.z<0,ue["e"+Ve]=[ni[0],ae-.02,1],ue["p"+Ve]=m(Dt.b/1.1,0,1)}else{let Dt=dt.u=m((Gn-(dt.u0||0))/(1-(dt.u0||0)),0,1),F=.17*he*W.twist*Math.cos(t*(Tt-.8+(rt<0,0)))*(1+j*.5),te=q(C(B),G(0,j)+60*ae,-.03*Math.sin(Fe*e)-Math.sin(F)*r*rt,K-.03,ae),ge={th:dt.th,kn:dt.kn};if(ge.th==null){let ot=q(dt.z,dt.b,ii,ds,ae);ge.th=dt.th=ot.th,ge.kn=dt.kn=ot.kn}let fe=Math.max(He,te.th+8),pe=Math.max(Ne,ge.kn+10);kt=h([[-.1,ge.th+7],[0,ge.th],[.1,ge.th+1-6*le],[.3,f(ge.th,fe,.36-.05*le)],[.55,fe*.94],[.68,fe],[.84,f(fe,te.th,.45)],[1,te.th],[1.1,te.th-9]],Dt),cn=h([[-.1,ge.kn-4],[0,ge.kn],[.14,f(ge.kn,pe,.6-.12*le)],[.36,pe],[.56,pe*.9],[.76,f(pe,te.kn,.55)],[.92,Math.max(9,f(pe,te.kn,.97))],[1,te.kn],[1.1,te.kn+6]],Dt),ye&&(Gn>.5?(kt+=20*ye,cn=Math.max(8,cn-6*ye)):(kt-=9*ye,cn+=16*ye));let Oe=dt.ba==null?dt.b*e:dt.ba,Qe=te.b,ze=.045*Math.sin(Math.PI*m(Dt,0,1)),We=0,$e,et;do{let ot=(kt-cn)*e,Je=ot+(88-36*Math.exp(-Dt*9))*e;hn=M(M([ni[0]*.8,-Math.cos(Je),Math.sin(Je)],ps(Oe),1-v(Dt/.22)),ps(Qe),v((Dt-.66)/.34)),et=M([ni[0],ae-.02,1],hn,v(Dt/.16));let ct=ds-n*Math.cos(kt*e)-s*Math.cos(ot),Et=Math.hypot(hn[0],hn[2]),yt=-a*Et*(hn[2]<0?-1:1);$e=Math.min(ct+yt-l*hn[1],ct+yt+o*hn[1],ct+yt+o*hn[1]+d*et[1])-ze-ae*(ii+n*Math.sin(kt*e)+s*Math.sin(ot)),$e<0&&(kt+=Math.min(3,-$e*90),cn+=Math.min(6,-$e*180))}while($e<-.001&&++We<14);ue["p"+Ve]=.2,ue["e"+Ve]=et}ue["d"+Ve]=hn,ue["t"+Ve]=Ue(-rt*.05+rt*.03*U,kt*e),ue["s"+Ve]=Ue(-rt*.015,(kt-cn)*e);let yi=Math.cos(t*(Gn-.29)),bn=yi*(1+.3*re*(1-yi*yi)),Hi=-rt*(z.bend||0),Gi=(14+26*Me+j*15+re*25+le*12)*W.arm*(1-U*.16)*(Hi>0?1+.22*Hi:1+.32*Hi),ir=O(B,Ve),si=-13-27*Y+Gi*(1-.24*Y)*bn+(bn>0?3:0)-4*re,ms=93+W.elbow+(11+24*re)*Math.max(0,bn)+11*Math.min(0,bn)-14*Math.exp(-Math.pow((bn+.1)/.35,2))-U*6-re*10*Math.max(0,-bn),sr=.16+.12*Math.max(0,-bn)+U*.16+W.out+.12*Math.max(0,Hi)+.2*ye,gs=B.on?v(B.t/.3):0;si=f(ir[0],si,gs),sr=f(ir[1],sr,gs),ms=f(ir[2],ms,gs);let na=(si+ms)*e;si*=e,ue["a"+Ve]=[rt*sr,-Math.cos(si),Math.sin(si)],ue["f"+Ve]=[-rt*f(.05,.42,m(.5+bn*.5,0,1))*f(.3,1,gs),-Math.cos(na),Math.sin(na)],ue["g"+Ve]=bn*.03*Me}return ue.br=Z*.9+U*.7+ce*.25,ue.lo=-Se,ue.sp=[Ae,Math.cos(Fe*e),Math.sin(Fe*e)],ue.ch=[-Ae*.7+(z.turn||0),Math.cos(ke*e),Math.sin(ke*e)],ue.hd=[Ae*.3+Math.sin(t*ve)*(.03*U+.05*U*ce),Math.cos(xe*e),Math.sin(xe*e)],ue}let O=(B,z)=>u[0].arm["a"+z].map((W,J)=>f(W,u[1].arm["a"+z][J]+(B.st.rd&&J!==1?J?B.st.rd.el||0:(z==="L"?-1:1)*(B.st.rd.arm||0):0),B.set));i.LightStride={create:g,stand:_,go:R,step:V,pose:$,STYLE:y,AMAX:T,stepLen:S,contact:A,lean:I},typeof hl<"u"&&hl.exports&&(hl.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var H0=wn((S2,ul)=>{(function(i){"use strict";let e={wait:[142,"CH7/CHsZ7Hz8NL2jmL3oxJ0ySZr8CYL/AYUc/4Xn6YjjUwBfEAJ9UwBfEAJ9FQj91wp+/wh7Gux8/Dq9p5q94cCeLkiZAQiC/gGGHv+F5+qH5FIBYA4CfVIBYA4CfRED/dILfgAHexrtfftCvK2cvtq6nydHmAgHgvwAhiEAhebsh+VQAWEMAX1QAWEMAX0M/v3NDH0ABnsa7336Sbq0n7/Rtp8hRZgOBoL7/4cjAYXl7obmTgJjCgF+TgJjCgF+B/n9yAx9AAV7GvB9+E+5vKO/yrOgGkOXFAWC+f2IJgKF5PCG50sRZAgBfksRZAgBfgHz/cMNfQAEexnyffZUuMSov8KwoRNBlxsEgvj6iSgDhuLyhehFGmYGAH5FGmYGAH777f29DX0AAnwY8330WbjMrr66rqENPZciA4L2+IkqA4bg9IXpQCBoBAB+QCBoBAB+9ej9tw19/wB8F/V98l631rW+tK2hBjmYKQKD8/WKKwKG4PWE6j0haQIAfj0haQIAfvDi/rIOff7+fBT2ffFhtuC8va6tof81mTACg/DyiywCht/2hOs6ImsA/346ImsAAH7r3P6sDn3+/X0T93zuY7bpwryqraH5Mpo2AYTs8IwuAYff94TsNyRs/v9+NyRs/gB+59f+pw99/vx9Efh87GS28ci7p66h9S6aOwKE6e2MLgGG3/iE7DYkbPz+fjYkbPwAfuPT/qMQff37fQ/5fOpltfjNu6SvofAqmz8ChebrjS8ChuD5hO02Imz6/n42Imz6/37fz/+fEH39+30O+3zoZbX90bqjr6HtJ5xCA4Xl6Y0vAobf+YTuNiFt+f1+NiFt+f9+3cz/nBB9/Pt9Dfx752W1AtS5orCh6iScRAOF4+eNLgOG3/qD7jcgbfjwfTcgbff8ftvL/5oRffz7fQz8e+ZltQTVuaGwoekjnUUDhePnjS4Dh9/6g+43H2338H03H233/H7ayv+aEX37+30L/HvmZbQE1biisKHqI51GBIbh540uBIbg+oTtOB5t9/1+OB5t9/9+28r/mhF9+vx9C/t75WS0AdO4o6+h7SSdRgSG4OiNLgSG4PmE7Dgebfj9fjgebfj/ft3M/pwRffn9fgv6e+VktP3OuKWuofEnnUQDhuHqjC0DhuH4hOs5Hm36/n45Hm36/37gz/6fEX34/n4K+XvkY7P2x7ipraL3LJ1BAoXk7YwtAYbf94TpOB1t+/5+OB1t+wB+5NP+pBF89v9+Cvd75WKz78C4rqyi/jGdPQGE6O+LLACH3vaF5zkbbfz/fjkbbfwAfujZ/qkQfPQAfgr0e+Vgsua5ubWsogY2nTgAhOrziir/h970heU8Gmz9/348Gmz9AH7u3/6wD3zyAn4K8nvmXbLdsbm8raMPO50zAIPt9okp/ofe8YbjPxdrAQB+PxdrAQB+8+X+tg188QJ+Ce976Viy06u5xa+jGUCdLACD8PiIJ/6H3u+H4kMUaQQAfkMUaQQAfvns/r0LfO8Dfgnte+tTssqluc6yoyJFnSQBg/P5iCT/h97uh+FHEGcFAX5HEGcFAX7/8v3ECXzuBH4I63vtTrLCobnXtqQrSJ0dAoL2+4ci/off7IjgSwJlBwF+SwJlBwF+BPj9ygh87QR+COp770iyvJ6537qkMkqdFwSC+PyGIP2G3+qI300BZAcBfk0BZAcBfgn+/dAGfO0Ffgfre/FDsrecuea9pDdLnRIFgvn9hh78huDpid5OAWMIAn5OAWMIAn4NA/3WBHzsBX4H7HzzPrKzmrjswaQ7TJ0OBoL7/oUc/Ibg6IndUABiCgJ+UABiCgJ+EQf92wN87AV+Bu589DqysJq48cSlP02dCgeC+/+FGvuG4eeK3VEAYQwCfVEAYQwCfRML/eECfOwFfgbufPQ2sq2ZuPTHpUNNnQcIgvz/hBn7huHmitxRAGANAn1RAGANAn0VDf3kAXzrBX4G7nz1NLKsmbj3yqVFTZ0FCIL8/4QY+4bg5orcUgBgDgJ9UgBgDgJ9Fg/95gF87AV+BfB89jOyq5m498umRk2dBQmC/P+EF/uG4OaK3FEAYA8CfVEAYA8CfRYP/ekBfOwFfgXzffc0s6uZuPPKpkVNnAgIgvz+hBf6h9/litxRAGAQAn1RAGAQAn0WD/3sAXzsBX4G9333OLWsmbrrx6dFTJwOCIL8/YQY+ofe5orcUQBgEAJ9UQBgEAJ9FA798AJ87QZ+Bv1+9j64rZu93sWpRUicGQeC/PyFGfmH3eWK3FAAYQ8CfVAAYQ8CfRIM/fQEfO0IfgcCfvVEuLKews/ErkpAmiQGgv36hRr3iNzlitxPAGIOAX1PAGIOAX0PCvz3B3zuCn0IBn30Sba6osfDxbZTNJYrBIL++YYe9ojb5IvcTgBjCwF9TgBjCwF9DQb8+Qp87w19Cgp99UyuxqfKucbCXSaRLwKC/vmIJvSI2+OM2U0AZAT/fk0AZAQAfgoC/PsMfO8QfQsOffZJotityrLNz2gYjjEAgv36jDDyiNvjjdVMAGT3/n5MAGT3/34H//z8D3zvEnwMEX34P5Xss8eu2NhxCowx/YL7/o848Yjb5Y7RTABl5v57TABl5gB7Bfz8/hF87xV8DBR8+DCL/ru/rePYdPqMMfuC+QORO/CJ2+qM1UsAZeYBe0sAZeYBewX6+/8Te+8XewsXfPkfhg3Gta3uz3PqjS75gvgIkTvvidnxh+BLAGX1An1LAGX1An0G+foCFXvwGXsMGnv4D4UVz6uw9MJt3o0l9oPyDpE57ona94TtTABlBhN8TABlBhN8B/n6BBV78Rp7DR169wWEGNWms/azY9iLGfKF6BSROe+H3/yC+E3/ZBYSe00AZBYSewr7+gcUfPMbeg8fevf+hBXYpLT2pVbZiRDvh+EXkjjvh+EAggBO/2MqF3VOAGMqF3UN/fsJEnz0G3oRIHr4+4MN2KS0+JlI3ocK7YjfGpI37YjfAIIDTv9jNhpvTgBjNhpvEAH7CxB99ht6EiF5+fmCA9aktf2ONuOGB+2J3ByRNO2J3PyC/0/+YjsRbk//YjsRbhUF/A4PffgbeRQhefz3gvnTo7gDhyHnhQfsitgejy/sitj6gvlQ72A8Am9Q/GE8Am8YCvwPDn36HHkVInkA9oTuz6O7BoMP6oQJ7IvVH40o7IvV+YPzUuVcPQBuVPlePQBuHA/8EA19/Rx5FyJ5AvWG4cukvQqCBO2EC+yM0h6KIuyM0veE7lTbVj8AbVj3Wj8AbR8T/RENfQEdeBoieQTxitbFpb8Ng/7xhAzsjdAdiRzsjdD2hOpY1E9AAG1d9VRAAG0jGf0RDH0GHXceIXkG7Y3QwafCEIP89IMM7ozTHYcX7I/M9IXmXNBHQgBrY/RNQgBrJx3/Egx9Cx12IiF5COiPzb6oxBKD+vaDCvGL1RyHEuyRyPKG42DNQUMAamjzRkMAaisiABIMfQ8edSUheQnjkc27qMUShPj5ggjyi9Uchg/skcfwh+FizTxFAGlr80JFAGkuJQETC3wTHnMpIHkK35LMu6nFD4T0/IIF8YvUHIYM7JHH74jfZMs4RgBpbfI9RgBpMCcCFAt8Fh5zKyB5C9uUy7upxAyD8f+CAvGM0hyGC+yRx+6I3mTJNkcAaG7yO0cAaDEoAxQLexkeci4fegzalMu7qsMMhO8Agv7xjNEbhQntkcfuiN1kyDRHAGhv8TpHAGgyKQQUC3saHnEvHnoN2ZXJuqvCC4TuAYL78ozRG4UI7ZHH7YncZMYzRwBocPE5RwBoMyoEFAt6HB5wMR16D9qWyLqswQuE7gCC+fKM0RuFB+2Sxu2J3GPEMUgAaHDwOEgAaDMqBRQLehwdcDEcehDalse6rcALhO7/gvjxjNAbhQftkcftidtjxDJIAGdw8DhIAGczKgUTC3odHXAyG3oQ25bHu63AC4Tt/4L38I3OG4UG7ZHI7YnbYsIzSABnb/A6SABnMykFEwt6HR1wMht6EduXxrutvwqE7f+C9u6OzRuFB+2Qyu2J22DBM0gAZ27wO0gAZzMpBRMLeh4dcDMbehHblsa7rb8KhO3/gvbsj8sbhQfsj8ztidtfwDRIAGdt7zxIAGcyKQUSC3oeHHAzG3oR3JbGvK2+CYTt/4L27I/LG4UI7I/L7YncXsE2SABnbO8+SABnMigFEgt6HhxwMxt6Ed6WxrytvgmE7QCC9uyPzBuFCeyPzO2J3F7COUgAaGvwQUgAaDEoBREKeh0bcDMaehHflca9rL4JhO4Agvjtj8sbhQrtj8vsid1cwjxHAGho8EVHAGgxJwURCXsbGXEyGnoR4pTGv6u+CoTvAYL67Y/LG4UL7Y/L7IjeWMJBRwBoZfBKRwBoLyUEDwh7GRhyLxd7EOeSyMGovwyD8QGC/u2PyxqFDe2Py+2I31TARUUAaWHvT0UAaS4jBA4GfBUVdCwTfA3tj8vEpsAPg/QBggLuj8sahg/uj8vtiOBPv0pEAGpb71VEAGosIQMLBH0QEnYoD30K9IzRx6LBE4T7AIIH74/LGYYR74/L7YfiSb5PQ/9rVO9cQwBrKh4CCQN9CxB4Iwt9CPqJ18ufxBiFBgCDDO+PyxmGFe+Py+2H40PAVUL/a03vYkIAaygcAQcCfgUOeh4HfgYAh97OnMYdhxT/gxHvjswZhxjvjszthuY/w1tB/2xH8GdBAGwmGQAFAn4ADXsZA34FBoXm0ZnJIYwl/oQU747OGYgc747O7oXqPchfP/9tQ/JqPwBtJBf/AwN++w18FQF+BAqE79OXyiKSNP6EGO6N0RmJIe6N0e+E7j3QYz3/bkH0az0AbiIV/wEEfvgOfBL+fgQNg/jWlsshmD/9hRrti9Qaiyfti9TwhPM92Gc6/3BA9mw6AHAgE/8ABn32D3wR/H4FDIMA2JXKHppE+4Uc7YrYGo0t7YrY8oP5PeFpNv9yP/htNgByHhH+/wl99hF8Efp+BQmCBtuVyRmaRfiFHO2J3RqQNO2J3faC/z7pay7+dT/6bS7/dRsO/f4MffcTexP4fgUFggjdlcgTl0P1hhvth+EXkzvth+H7ggVA72si8HhA/Gwi/HkZDP39Dn33FHsU934E/4IG4JTHDJM+8oYc7oblFJQ+7obl+oIIQv5rJf95Qv9rJQB5Fgn8/A999xR7FPd+BPuCAuOUxwaONfCGG+6G6BCTPO6G6PWDBEP+ayQDeUMAayQDeRQH+/wPffYUexT2fgP3gv3kk8cCiizuhhvxhewMkDnvhejwg/pE/2oXFHpEAGoXFHoRBvv7EH32E3sU9n4D9YP15ZLIAYci7Icc+IL5Bo007Ijh7IXsRP9qCRB9RABqCRB9DgT6+hB99hN7E/Z+AfWE7uaSyQKFGemIH/uCAACLLu2I3uuK20T/avYCfkQAavYCfgoB+vkQffYRexP2fv/2hejnkcsEgxHmiSH9ggT5iCbviNztj8tDAGvfAXpDAGvfAXoG//n4D332D3wT9379+IXl6ZDLBoML5Ioj/oIF84Ye8ojc85TAQgBry/9yQgBrywByAfz69w599Q18Evd+/PyF4+uPzAmDCOKLJACCBu+FFvaI2/qUv0EAbL4Aa0EAbL4Aa/35+vYNffUKfBH3fvz/heTvj8wKgwviiyMBggfvhA76iNr+kcRAAW28AWpAAW28AWr59vr1DX30CH0Q9n78AoXm8o7MC4QR4YoiA4IG8oMM/4jaAo/IPgFuvAJqPgFuvAJq9vP69Qx98wZ9D/Z+/AWE6/aOzAqFG+KKIQWCBvaDCwSI2gWOyj0Cb74Daz0Cb74Da/Tw+vQLffIEfQ71ff0Gg/H6jssHiCbjiiAHggb5gwsIiNoIjss7A2++Ams7A2++Amvz7vrzC33xAX0M833+B4L4/o3MAo0y5IkeCYIG+4MLDIjbDI7MOhFvvQJqOhFvvQJq8uz68wp98P9+CvJ9/wiC/QGNzP2SPuWIHAyDBv6DCw+J2w+OzjkTb7wCajkTb7wCavHq+/IJfO/9fgnxff8JggEEjM73l0bliBwOgwf/gwsSidsSjc85E2+7AWk5E2+7AWnw6fvyCHzu+n4I8X3+CoIEB4zP8ZtK5ogcEYMIAYMMFYncFY3QOhJuugFpOhJuugFp7+f78gd87vl+B+99/guDBQqM0e6cSuaIHROECgODDBeJ3BiN0jwRbroBaTwRbroBae7m/PEGfe73fQfuff4MgwUMjNLumkjniB4VhAsFgw0Zit0ajdM9EG26AWk9EG26AWnt5PzxBH3u9X0H7n3+DoMDD4vT8JdD6IgeF4UNBoMOG4reHI3UPwNtuwFpPwNtuwFp7eP98QN97vJ9B+19/hCDARGL0/WTPumIHhiFDweDDhyK3h2N1UEDbLwBakEDbLwBau3j/vEBfe7wfQjsfP4Sg/4SjNP8jzfqhx0ZhhMIgw8dit4fjdZDAmu9AWtDAmu9AWvs4/7x/33v7nwI6nz/FIT7FIzTA4wx64cdGYcYCIMPHIrdII3XPQBuvgFrPQBuvgFr7OP/8f197+x8COl8ABeE+BWM1AmKLOuHHBeHHQiDEBqK3CGN1y//db8BbC8Adb8BbOzj//H8fe/pfAjofAEahfQWjNQNiSjrhxwTiCAJgxEWidwhjtcn/3jAAWwnAHjAAWzr4v/x+33u6HsI53wBHYbxF4zVEIkm6occDogiCIMREYjeIo7XJQB4wAFtJQB4wAFt6uIA8fp97ud7B+d8AR6H7xiM1hGJJOqHHQmIJAiDEQyG4SKO1yUBecAAbCUBecAAbOnhAPH7fe7mewfnfAIfh+8Yi9cSiSTpiB0FiCUIgxAIhuQijtcmAnjAAGwmAnjAAGzo4ADx/H3u53sG53wCIIfvGYvYEIkl6IgdA4glB4MQB4XkI47XJQJ4vwBsJQJ4vwBs5t4A8f197ed7Beh8Ax+H8RqL2g2JJ+aIHQGHJAeDDwiG4yOO1yICeb4AayICeb4Aa+Pc//D/fO3pfAPpfAMehvQbi9sJiirliB0AhiAGgw4JhuMjjtYfAXq+AGsfAXq+AGvh2v/wAXzs63wB6nwEHIb3G4rdBIot5Igb/4UcBYMMCobiI4/VHQF7vgBrHQF7vgBr39f/7wN86+19/+x8BBqF+xuK3v+MMOKIGf6EGASDCwqG4SKP0xsCe73/ahsCe70Aat3W/+4FfOzuff/ufQMYhP4cit/3jjXiiBf8hBUDggoKh98hj9IZAnu8/2oZAnu8AGrc1P/uB3zs8H3/730CFoQBHIng8JE54ogV+4MSAYIJCofdIZDQGAJ8u/9pGAJ8uwBp2tP/7Ql87PJ9APB9AxSEAxuJ4OqUPOGIFfmDD/+CCAmI3CGRzhcCfLn+aBcCfLkAaNrT/+0KfO30fQDxfQMSgwUbieDllT3fiBX3gwz7ggkJiNogkssUD3y4/mcUD3y4/2fZ0v/tDHzt9X4A8n0ED4MFGonh45U83okW9YMJ+IMJCIjZIJTJEhF8uPBmEhF8uPxn2dL+7Q187vd+AfN9BA2DBRmJ4eOUOt2JFvSDB/WDCAeJ1x+VxhESfLntZhESfLj7Z9nS/u0OfO74fgH1fQMLggMYiOHlkTbciRbygwXzgwcFidYelsQREXy56WUREXy4+mfZ0/7tD3zv+X4C934CCYIBF4jg6I4x3IkW8YMD8YMHBIrUHZbCEBF8ueZlEBF8uPpn2dP97RB88Pp+A/l+AgiC/hWI4OyMLNuKF/CDAu6DBwKL0x2YvxEDfbnjZBEDfbf5Z9nU/e0RfPH8fgX6fgIHgvsUiN7wiSbaihfvgwHqhAkBi9EdmrwQA32622IQA32392ba1P3tEnzy/X4H+34DB4L5E4nd84ci2YoX7oP/5IYN/4vRHZy4EQJ9utBdEQJ9tPRk2tX97hN89P5+Cft+BAaC9xKJ2/WGH9mKFu2E/uCHEP6L0ByethECfbnJWRECfbLyYtzW/e4UfPQAfgv8fgUEgvcRidn1hh7ZihXshP3eiBP9jNAXnbYRAn24010RAn2z9GPe1/zvFXz0An0M/H4GA4L3EIrY9Icg2YoT64T934gV/YzPD5i7EQJ9tOZhEQJ9svlj39n77xZ89QR9Df1+BgKC9w6K1vKII9mJEuyE/N+JF/yMzwWSwhECfbf+ZxECfbf/Z+Hb+/AXe/UGfQ//fgYBgvgLitXviSbYihPshPzfiRn7jM/9jssSAn3CAG4SAn3CAG7j3PvwF3v2CH0QAH4H/4L5CYvT7ooo14oU7YP634oc+ovQ9ovTFAF8ygFyFAF8ygFy5N778Rd89gl8EgJ+CP2C+waL0uyLKtaLFe+D+uCKH/mL0vKJ2RYAfNQCdhYAfNQCdubf+/IWfPYJfBIDfgn8gvsEi9HsjC3Xixbwg/rhiyL3i9LviN4YAHzfAXoYAHzfAXrp4fvzFXz1CnwSBH0K+4L8AozP7I0u14sX8YP744sk94vT7IjfGgB75QB7GgB75QB76+P79RV89Ap8EgR9C/qC/ACMz+2NMNiLGPKD/OWKI/aL0+uJ3Rv/e+j/fBsAe+gAfO7m/PYTfPMKfRADfQz6gvz/jNDvjTDZixr0g/3oiSL2i9Pridwc/3vq/3wcAHvqAHzw6Pz4EnzxCn0PA30L+4L7/YvR84wv24sb9YP86ogh9ovT7IncHP976QB8HAB76QB88uv8+RF88Ap9DQN+CvyC+v2K0/eKLN2LHveC/OyIIPeK1OyJ2x3/e+gBfB0Ae+gBfPPs/foPfO4IfQwCfgr9gvn8itT7iSjeiyH4gvvuhx/4itTtidod/3voAXwdAHvoAXz17v36DnztB30LAn4J/YL5/IrV/4cl4Isj+oL78Icf+IrV7orZHf976QF8HQB76QF89/D9/Ax87AZ9CgF+Cf6C+fuK1QGHJOOLJPuC+/GHHvmJ1u6K2B7/euoBfB4AeuoBfPny/f4KfOsFfgkBfgr/gvj7idYEiCXmiiT9gvvzhh36idfvitce/3rrAXweAHrrAXz79f0CCHzqBH4JA34KAIL4+4nWBoko6Yok/oL79YYd+onY74rXH/967AF8HwB67AF8/vj+BwZ86gN+CAR9CwGC9/qJ1wiKK+uJJQCC+/eFHPuI2fCK1iD/eu4BfSAAeu4BfQD7/gsEfOkCfggEfQsCgvf5idcLiyztiSUCgvv5hRr8iNrwitUh/3rvAn0hAHrvAn0D/f0OA3zpAX4IBH0KA4L4+InYDost74knBIL7+4UZ/Yjb8YrVIv958AJ9IgB58AJ9BQD9EQ==",15],joy:[171,"Bn4GBXwT+HsYWakRnrEIWftZnPxNC4MN84TwEYrX84TwEAF95gF7EAF95gF7/P/66gd+BQV9EPd8EmbAJpLGFG4eNY4hKguDC/OE7hGL1vOE7g8BfegBfA8BfegBfP3/+ugHfgUGfQ33fQpv2S6J2RBxMhqRNxULgwn0hOwRi9T0hOwOAX3pAXwOAX3pAXz9/vnnCH4DB34I+H4DdekpheUHakIQmUcLC4MH9IXqEozS9IXqDAF96gF8DAF96gF8/f755wh+/wd+A/l+/Xf0J4PuBGRNCKBSAQqDBfSF6RKN0PSF6QsBfeoBfAsBfeoBfP39+ecIfvwHfv37fvl4/SWD9QReVAKmWPkKggT0hecSjs70hecLAX7rAHwLAX7rAHz9/fnnCH34B374/X72eQEjgvsFWVkBrF30CoID9IXlEo7M9IXlCgF+7AB8CgF+7AB8/f365wh98wd98/598nkEI4L/B1ZdALBg8gqCAvSG5BKPy/SG5AoBfuwAfAoBfuwAfP39+uYHffAHffD/fe55BiOCAQhUXv+zYvAKggHzhuMSj8rzhuMLAX7sAHwLAX7sAHz9/frmB3ztB3zsAHzreQcjggMJU18AtWTxCoIA84biEpDJ84biCwF+7AB8CwF+7AB8/f365gh86gd86gF86XkIJIIDCVFgAbhn8wmCAPOG4hKQyfOG4goBfu0AfQoBfu0Aff39+ucIfOkHfOgBfOh4CiSCAgdPYgS7afoJgv/0huESkMj0huEKAX7tAH0KAX7tAH39/frpCHvnB3vn/3zqeAkmggAFTGQLv2wFCYL/9IbhEpDI9IbhCgF+7QB9CgF+7QB9/f367Ah75Qd75P597ncGKoL8BEhlGMJsFgqC//SG4RKQyPSG4QsBfu0AfQsBfu0Aff39+vAIeuIHeuL8ffF1/S6C9wVBYyrGZysKgv7zhuESkMjzhuEKAX7tAH0KAX7tAH38/fr0CHneBnnf+X30dO4ug+8JOFtDyV1CCoL+84bhEpDI84bhCwF+7QB9CwF+7QB9/P369wd42wV53PZ993HaKIbhCipGX85JWgmC/fOG4hGQyPOG4gsBfuwAfAsBfuwAfPv9+vkGd9gFeNryfftuxxmM0AUYI3fUKm4Kgv3zhuERkMjzhuEMAH3sAHwMAH3sAHz6/Pr7B3bTBXjZ730Ba70DksT0/fJ94v56CoL984fhEZDI84fhDAB97AB8DAB97AB8+vz6/Qd10QR42ex8CWa66JjD2+HJbfrPdAqC/POH4BCRx/OH4AwAfewAfAwAfewAfPr9+v8GdNADeNnqexBbt9CkxcHNuFoUsWALg/zzh98Qkcbzh98NAH3tAH0NAH3tAH37//oCBHXRAXnc6nsUTbLDtcGxxLdUKapSC4P884ffD5HG84ffDgB97AB8DgB97AB8+wH7BwJ10gB53ep7D0quw8G5rcO3UzCtUQuD/PKH3w6RxvKH3w8Afe0AfQ8Afe0Aff0C+w4BdtP/ed7pfAFSsMy9uLG/tEw1rU4Lg/zyh94Nkcbyh94PAH3tAH0PAH3tAH39A/wTAXfW/nrf5Xv0WbLVtbm4u7BEPatGDYP98offDZHH8offD/997P98DwB97AB8/gL8GAB42fx64+J68lyz2bK6urqsPkCpQQ6D//KH4A2Qx/KH4BD9fej+fBD/fegAfP4D/B3+edz6e+fke/5ettmyvLi6qTtCqD4PgwDyh+ENkMjyh+ES7Hvk/XsS+33k/3v+A/wf/Xnf+Hzr6HoTX7jXsr22vKc5Q6g8EIMC8YfhDY/J8YfhE+p74/17E/p84/97/wP7H/x64Pd87+t0K16507G/t76lOEWoORCDAvKG4g2PyvKG4hLte+X+exL7feX/e/8D+xz7et/2ffHtbjtbuc6vwLjApDlIqDYPgwLzhuINj8rzhuIR/n3p/3wR/33pAHz+A/sX+3nf9X3z7Gw+WbnKrsG3waM5SaczDoMB84bjDo/L84bjEP997AB8EAB97AB8/gP7E/t64PR98+htOlq6yq7Ct8GiOEqnMg2DAvOG4w+OzPOG4w//fe4AfQ8Afe4Aff4D+xH7e+P0ffPkdCpcus2vwbfAojZJpzINgwLzhuMQjszzhuMOAH3vAH0OAH3vAH3/A/oQ+Xvm83zx4HkQXrrRsMG3v6E0SaczDIMC84bkEI7N84bkDQB97wB9DQB97wB9/wP6Efl86fN87955+1+51bC/t7+iNEmnNAyDAvOG5BGOzfOG5AwAfe8AfQwAfe8AfQAE+hT5fOnzfO7dePBft9evv7i/ojVJpzMNgwPzhuQRjs3zhuQMAH3vAH0MAH3vAH0BBfoZ+Xzq83zw3nn1XbfVrcG6wKI2SqYwDoME9IbkEI7O9IbkDgB97wB9DgB97wB9Agf6HPh86/J98uN7Blu4z6vCu8KiOUymLA6DBfSG5BCNz/SG5BAAfe8AfRAAfe8AfQMI+h/2fOzxffbqehhXuMiqxLvHoTxNpSkOgwb0huUQjc/0huURAH3vAH0RAH3vAH0ECvoj9Xzw8H387ngjVLrBrMa3y6A9TKQoD4MH9IXlD4zQ9IXlEwB98AB9EwB98AB9BQv6KPV99fF9Au94I1O9vLDJsMudOkahKxCDCPSF5g+M0fSF5hT/fPAAfRQAfPAAfQcM+yv3fvrzfQjweCNTwbq0y6vJmzQ4nDUQgwn1heYQjNL1heYV/3zwAH0VAHzwAH0HCvsp+37/+H0O8ncnU8O3ucmoxZouF5xJEYMJ9oXnEYzT9oXnFAB87wB9FAB87wB9Bgb6IgF+Bf18FPV2LFLFtbbIq8GbKeuxYBGDCPeE6ROM1PeE6RIAfe0AfRIAfe0AfQMB+RgEfQwCexz5dDBRx7Oo0LS+myTQ3W8Rgwn4hOsVjNX4hOsQAH3qAXwQAH3qAXz//fkRB3wXB3gn/XMzTsqtmOi8u5wiz/10EYQM+ITtFYvW+IPvEAB95wF7EAB95wF7/v35DAp4JAxyNQJzNErRpZMEwbmcHtcBdxKFE/iD9hWL1fmE7BIAfecAexIAfecAe///+QkOdC8Sa0AGczNC2pyRFMi5mxvj9XoViB/3gwkSjNP7h90U/3zu/30UAHzuAH0CBPgGFG83GWVHCXQvNuKSignUvJoc+et8G40s94UZDo3O/IvQFv589P99Fv989AB9CAv3BBpsOx9iSQ13JyjljIbo68CZIhbkeSKUOPeIJQmPyv2Qxhf9fPj+fhf/fPgAfg4T9gIdbTkkYkYPehsd4IqXuw7GmS0u3XAmmT73iy0FkMb9lb4Y8Hv7/n4Y/Hz7/34RG/YBHXAxJGc+EXwMFtWMzJUpzpw6O89kJpg894orA5HF/Ja8GfB7+/5+Gfx7+/9+ESH2/xl1JiNuMw99+xPIkQGKK9WhR1vRSSGRM/aGHwWQxvqTwBr9e/r+fhr/e/oAfhEm9/0TehoedSQMfO4WvZcgkTLZqFJ77hYbiiX1gwwHj8n3jsoa/nv3/34a/3v3AH4QJ/j6DH0OF3oVC3rkHLOgOqhF2rBaegzjFIYW9IPyCo7M9YjcGP587/99GAB87wB9DSX49gd+BBF9BQl42iSprErGVNq5YWsexA+DC/OG4w2OzPOG5Rb/fOoAfBYAfOoAfAoj+PQFfvgOffYKddIqordN4F7WwWVeJrUMgwXyh+EOj8vyh+ESAH3s/3wSAH3sAHwJHvfxBXzrDXvoDXLNLp6/Retn0sZmXCq0CoIA8YfgEJDJ8YfgDgF97v99DgF97gB9Bhj37QZ64Q543RFwyjGbxzPhb8zLZmUowQmC/fGI3hCRxvGI3gwBfe//fQwBfe8AfQIS9+kKd9gRddUVb8gwls8XyW/J0mh3H+MIgvryiN0RksTyiN0KAX7v/30KAX7vAH3+DPflD3TRFXPQGW3GLZPU+q9gyNhqeQwiCIL48ojdE5PD8ojdCAF+7/99CAF+7wB9+Qf24hVxzBpwzRxsxiyS1umdSs7dbkbxaAeD9/KI3ROVwfKI3QcBfu4AfQcBfu4AffUD9d4bbskfbswfbMcwkdzbmT3v43nn4HcHg/fyiN0UlcDyiN0GAX7t/30GAX7tAH30AvTcHm7JIm7MImzJPJPrv6AwKPl3o/JUBoL38YjdFJa/8YjdBgF+7P98BgF+7AB89ADz2R9uzCRuzyVtzU2dAqGyHFYfV4oVJQWC9vGI3RSWv/GI3QUBfur/fAUBfuoAfPX889UicNIlcNQmbtBgsheQx/9mOi+MMgIFg/XyiN0VlsDyiN0EAX7o/3wEAX7oAHzz9/TRJHLYJXLYJm/SbcogjNjiZEgZnEnsBIP08ojeFZbA8ojeAgF+5/98AgF+5wB88fT0ziRz3SVz3CRy13PaI4/j0VxUEq9Z2QSD9PKH3haVwfKH3gECfuf/ewECfucAfPDw9MwkdOAkdOAhdNt15SaS6MZSXhPAYc4Eg/Tyh98XlcHyh9//An7n/3v/An7nAHzu7vTKJXXiJHXiH3XedOssluy+SmQTy2XKA4Pz84fgGJXC84fg+wN+5wB7+wN+5wB77Ov0ySZ14yV15B524XLwM5jvu0VnE89myQOD8/OG4hmVw/OG4vkRfecAfPkRfecAfOrp9MgndeQldeUdd+Jw8jmZ8LpDaRTQZ8gDg/LzhuMblMTzhuP2FHznAHz2FHznAHzo5/THJ3XlJnXmHHfjbvM8me+5QmkX0GbHBIPy84bkG5TF84bk9BZ76AB89BZ76AB85uX0xyh15yZ25xp45m30PZruuEFpGNBlxgSD8vOG5RyUxfOG5fMXe+cBfPMXe+cBfOXk9MkodecmdugWeutt8z+c7LZCaBnPZMUFg/L0heYclMb0hebzF3vnAXvzF3vnAXvk5PTPJ3XnJXboEHzxbfI+neu0Q2cazWPFBYPz9IXmHJTG9IXm8xZ75gF78xZ75gF75OX02iR25yN36Ap99m3wPJ3ptkZlGstixgaD9fWF5hyTxvWF5vUSfOUBe/USfOUBe+bn9eYhd+Yfd+cEfvtv7jiZ57xKYxjGYcgHg/f1heYak8b1heb5A37lAXv5A37lAXvq6vXvHHjlG3jnAX78dO4vlObFTWIUv1/MCIL59YbkF5PG9Ybk/QJ+5QF7/QJ+5QF77/D29hd55RZ55/1++njuII/i0lBhC7Vb1AmC/PSG4xWSxvSG4wIBfuYBewIBfuYBe/X39wESeuYReuf4ffd88A6L3uJQYf+rV+AKggD0huESkcf0huEHAH7oAXwHAH7oAXz9APcPDHvnC3vo9H32ffH6idn1T2Hzo1PwC4ME84fgDpDI84fgDP996gB8DAB96gB8BQr4HQZ86AV86e589nvy5orVDEth5Z1OBA2DB/KH3wuPyfKH3xH/fewAfBEAfewAfA0U+SoBfOoAfOzoe/l289WRzyJFYtmdSRwQhAvxh94Ijsrxh94V/3ztAH0VAHztAH0UHfo2/Xzs/H3v43v9cPTInMo2P2LQpEUzE4QP8YjeBo7L8YjeGP587v99GAB87gB9GST5Pvt87Pl98uN7AGr4vafJRjdlzLFHRBaFEfGI3gSNzfGI3hr+e+//fRr/e+8AfR0q+UH5fOz4ffPlewNm/LatzFAwac3ATkwXhRHwiN4EjM7wiN4a/nvv/30a/3vvAH0gLflC+Hzu9n306nwIYwCyr9BTLG3UzVVOGIYS8YffBIzP8YffGv577/99Gv977wB9IS/5Pfd97/V99fF9DGMBsqfVTi9w399YVBiGEvGH4AWL0PGH4Bn+e+//fRn/e+8AfSAu+S72ffD1fff8fQ5lALWd2kU4cO/zUl8YhRHyh+EHi9Hyh+EZ/nzv/30Z/3zvAH0eK/ob9Xzw9H33CH0Qavm9m9hARWoFA0VpF4UQ84biCIvS84biGP587v99GAB87gB9Gyb6C/N87/N9+BN7EW7myKPGPlNaHwszcxaFD/SG5AqL0/SG5Bj+fO7/fRgAfO4AfRcg+v/xfO/yffkcehFqydi6qDhfPjcIHHsVhA31heUMitX1heUX/3ztAH0XAHztAH0SGvv38nzv8n37IngQVaXs3YwiZBRK+/J9FIQM9oXnDorV9oXnF/987QB8FwB87QB8DRX79PV98PR9/h56DC2K/vyCA1beVe21ZBSEDfeF6Q+K1feF6Rf/fOwAfBcAfOwAfAkQ+vX6ffT5fgMRfQgIggULheYnsVrgjisUhA73hOoPi9T3hOoW/3zrAHwWAHzrAHwICfn5AX75/n4KBn4D+oIEDI7L36tXyI/6FIUQ94TrEIvU94TrFAB86gB8FAB86gB8BgH3/Qh+/wR9DwB+AvaDCwCXuqXJQ6yr2BKED/iE7ROM0/iE7REAfecAfBEAfecAfAH39wAMfQMIfBP9fgPvhhvtoa+K6ieX0cwRhA34g+4VjNP4g+4OAH3mAXsOAH3mAXv78PcBDn0FCnwW/H4E5Yol2bKlgwATi/TUD4MM+YPvF43T+YPvDAF95QF7DAF95QF79uv2AhJ9Bw17GPx+BOGNKsjDoYMKCIYQ5A6DC/mD8BmN0vmD8AsBfuUBewsBfuUBe/To9QIUfAgPexn+fgTkji64z6WCCwOIJfQNgwv5g/AajtH5g/ALAX7lAXsLAX7lAXvz6PUDFXwJEXob/34F7I4xq9urggYBiy4HDYML+YPwGY7R+YPwDAF95QF7DAF95QF78+r1BBV8CxJ5HQF+CPeLL6HlsoIBBY4uHA6DDfiD7xiO0fiD7w4BfeUBew4BfeUBe/bu9QQUexEUdyMGfQsEhyKZ5L2D+xKTJzIQhBH4g+8VjdD4g+8RAH3kAHsRAH3kAHv68/YAFXoYFnQrD3wND4MLldfMivApmxxFFIYa9YL+EI7N+obgE/996f98EwB96QB8//n3+BR5HxdxMh16DBOE9JnA35zcRKULVhqLJ/OEFAqQx/2NzBX+fPH+fRX/fPEAfQQA9+8SeCEYcDUodwkNheeppvLAwFiy7mEfkTPyiCIFk8H+lL8W8Xv0/n0W/Hz0/30ICPjoEHkgGHA0LHYC/4Tozo0F+KFSzcJhIpQ384koApW9/pm4GO979v1+GPx89v9+Cg/45g56HRhyMCl3+fmD7/SDBS+WMQulVyGRM/aHIwSVvvyYuRnwevf+fhn8e/f/fgwV+ecLexkXdSokePELheYHgwpSoxdWszIdjCf4hBUHksP5lMAb/Xv4/34b/3v4AH4MGfvoB3wUE3gjIHnuKpHWHIoha8AReuH+GYcb+YIFCo/J+I7LHf579wB+Hf979wB+DBz76AR9Dw96HB157kmmzjGaN3roFncS2RaFE/iD9AyOzPeJ1x7+evQBfR4AevQBfQwd++gDfgoMexYaeu1jwtE+rkl5FB1lNcsUhA73hecNjc33huId/nvvAX0dAHvvAX0MHPvmAn4ECX0RGXrrc9vbQbxUbDUmWUvPE4QM94bjDo3O94XlHP977QJ9HAB77QJ9Chj74wB+AAZ9DRl66nrq6je8W1xIMFdV3xKECfeF5A6NzveF5Bv/e+0CfRsAe+0CfQcU++D/fvwDfggZeeh97vsksFtMTj9eVPsRgwj3heUPjs73heUa/3vtAn0aAHvtAn0ED/vd/H74/34EGXnneuQLEJ9PPUpSZEUjEIMH94XlEI3O94XlGf987QJ9GQB87QJ9AQr72/p99ft+ABh55m7KHf6RPDE8ZF0hTw+DBveF5hCNzveF5hj/fO0CfRgAfO0Cff4F/Nv6ffH5fvsTeudPpyn3hyMqInI77G0PgwX2hecRjc/2hecVAHzuA30VAHzuA338APvf/Hzs+373BnvnH4wn+oMOHfd6/bVlDoMD9YXnEY3P9YXnEgB97wN9EgB97wN9+/v86AF86f999PV75f6FGfaC/fvPdL+kOAyDAvWF5xGNz/WF5w8Afe8DfQ8Afe8Dffv3+/UEfOsDffXteN/+gw/mh+rQ0GqUvwoLgwL1hecSjs71hecMAX3vA30MAX3vA3379Pr9B3ztBX3z7HfbEIYZzZLdtu5khu/lC4IB9YXnFI7O9YXnCQF+7wN9CQF+7wN9+fH6/wp87Qh97+l33ieTMrSm064MX4we2AuCAPaF5xaOzvaF5wcCfu8PfAcCfu8PfPjv+QAOfOwLfOvkd+E8qkaivsyvHlyeRNcLgwD2hecXj872hecHAn7wA30HAn7wA3357fkDEHvqDHvo4HbiTMNQmNTHtydfsl3dC4L/94XnGI/N94XnBQJ+8AN9BQJ+8AN9+O35BBB76Ax75t1241jYUZPjx8QtZcRr5QuC//eF5hiPzfeF5gUCfvADfQUCfvADffjv+QYQeuYMeuTcduRf5E6O7c3TM2rSdO0Lgv/2heYXj8z2heYHAn7xA30HAn7xA3358fkGD3rjC3rh3HbmYuVKi/DU4Ths2Xj3C4L/9oXlFo/M9oXlCQJ+8gN9CQJ+8gN9+vT5Bg554Ap539x36WTdRIns3O06bth3AguCAPWG5BWPy/WG5AoBfvIDfQoBfvIDffz2+QYNeNwJed3cd+xjzTyK4uH6N3HOcw8LgwD1huMTj8v1huMLAX7zAn0LAX7zAn3++fkGC3jaB3nc3XjtW7cwjtPkCS11vmceC4MA9IbjEo/L9IbjDAF98wJ9DAF98wJ9//z6BQl32QZ53N9470edIJi86R0beKpQLgyDAPSG4xGPzPSG4w0BffQCfQ0BffQCfQH++gMIeNkGed7hefEliAyto+wz+nOZKD0MgwD0huIRj8z0huINAX30An0NAX30An0BAPsBBnjaBXrf5Xry/IL7zI/tPs5imfBGDIMA84biEI7M84biDQF99QJ9DQF99QJ9AgL7/gR42AR63+9889+I6u+F6TCnS7S4Rg2D//OH4RCPy/OH4Q4AffYCfg4AffYCfgMF/PkBd9YBed3/ffPXkNgSh+EamEHilz4Pg//0h98Oj8v0h98QAH33An4QAH33An4GCfzz/nbT/njaDX3z2JPPHovdHJY99JI9EYP/9IjdDY/L9IjdE/999wJ+EwB99wJ+CQv87vt10vt42hR78N6RzhCI3SOXPO6WQhGD//OI3QyPyvOI3RT/fPYBfhQAfPYBfgoM/en5dtT6ed0We+7qjdH4huEjmT/rmUYRg//ziN0Mj8rziN0U/3z2An4UAHz2An4JDP3n+XfX+3rfF3vw9oja6YboIZxE4Z5JEYMA9IfeDI7L9IfeFP989QJ+FAB89QJ+CQz95/p42vx74xd78/2F4+OH6yikTNSnThKDAfSH3wyOy/SH3xb+fPMBfRYAfPMBfQgL/Of8ed3+fOkYfPgCheXfiecvr1XKs1QTgwL0h+ANjsz0h+AY/XzwAX0Y/3zwAX0ICvzo/nri/33uF3z+Cobh2ozhMLhbxbtXFIQE9IbhDo7N9IbhGOp67QB9GPt87QB9Bwn76v986AB99BZ8BBKI3teO3TK6XMK8VhSEBfWG4w+NzvWG4xfoeusAfBf6fOsAfAYI+u4BfOwBfvkVfAkViN/Xjt00t1nAt1AThAX1huQQjc/1huQW7XvsAHwW+3zsAHwEB/rzAn3xAn7/EXwOE4fj3Y3cM7BTwa5IEYMF9YXmEY3Q9YXmFP987wJ9FAB87wJ9Awf6+AR+9gR+BAl8FAqG5OqK2iulS8ihPQ+DBvaF5xKM0faF5xIAffEDfRIAffEDfQIG+vsGfvgFfgYAexz7heP9iNgdlz/ZkS4Ogwb2hekTjNL2hekQAX3wA30QAX3wA30ABfn9B377BX4I93kj7IjeCovTC4408IkmDIMG9oTrFIzT9oTrDgF97w98DgF97w98/gT5/Qd+/wV9DPR4JuiL2QuNzQSMMvaJKAuDBvaE7BWM1PaE7AwCfe4QfAwCfe4QfP0C+f0HfgIFfRDzdyjxidkDjc0FjDLviikLgwj1hO0Vi9X1hO0NAn3uEHwNAn3uEHz9Afr9B34EBH0S9HYrAIjZ+YzPBo0z6osqC4MJ9YTuFIvW9YTuDQJ97RF7DQJ97RF7/AD6/QV+BgJ8FPR2KwqH3fSL0gqPNuaMKwqDCvWE7xSL1/WE7wwCfe0RewwCfe0Re/wA+v0EfggBfBb0disMhuH1itUQkTrhjy4Kgwr0hPAUitf0hPAMAn3tEnsMAn3tEnv8APr+BH4JAXwW9nYqCYXl+InWFJQ+35IzCoML9ITwFIrY9ITwDAJ97RJ7DAJ97RJ7/AD6/gN+CgB8Fvd2KgaF5vqJ1hSXQ+KTNwqDC/SE8BOK2PSE8A0Cfe0Sew0Cfe0Se/0A+v4CfgkAfBb4dykDheb8itUQmEXokjkKgwv0hPATitj0hPANAn3tEnsNAn3tEnv9Afv+An4IAHwU+XcoAIXl/orVCZdG75E4CoML9ITvE4rY9ITvDQJ97hJ7DQJ97hJ7/gH7/gJ+CAB9E/p4J/2F4wCK1QGVQvWPNgqDC/SE7xKK2PSE7w4Cfe4Rew4Cfe4Re/4C+/4CfgcAfRL6eCf6huIBitT7kTz7jTMKgwr0hO8Sitf0hO8OAn3uEXsOAn3uEXv+Avv+An4FAH0R+3gn+IbgAorT9Y83AIwxCoMK9ITuEorX9ITuDgJ97RF7DgJ97RF7/gL7/wJ+BQB9Eft4JveH3wKK0/WPNgCMMQqDCfSE7hKK1/SE7g4Cfe0Qew4Cfe0Qe/4C+/8CfgUAfRD7eCb5huABitP3kDn+jTIKgwn0hO4Sitb0hO4OAn3tEHsOAn3tEHv+Avv/An4EAH0Q+ngm/IXj/orV+pA6+40zCoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+BAB9D/t4Jf6F5/2J1/+QO/eNMwqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8CfgMAfQ77eCX/hOn8iNkDkTzzjjQKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv/An4DAX0O+3gl/4Tp+4jaBZI98I81CoMJ9ITtEovW9ITtDgJ97RB8DgJ97RB8/gL7/wJ+AwF9Dvt5JP+E6fqI2gWSPfCPNgqDCfSE7RKL1vSE7Q4Cfe0QfA4Cfe0QfP4C+/8DfgMBfQ77eST+hOn6iNoDkj3wjzYKgwn0hO0Si9b0hO0OAn3tEHwOAn3tEHz+Avv+",30],up:[186,"AX7/A34KBXof+oTr/Ifc+o83/Y41CYIG8oXqDovT8oXqEQB95v57EQB95gB7AAb9/wF+/wN+CgN6H/qE6/yH3PqPN/2ONQmCBvKF6g6L0/KF6hEAfeb+exEAfeYAewAG/f8Cfv8DfgoCeh/7hOv9iNr6jzj8jzcJggbyheoOi9PyheoRAH3n/nsRAH3nAHsABv3+An7/An4LBHof/ITo/YjZ/JE89pE7CYMG8oXqDovS8oXqEAB95/58EAB95wB8AAX9+wJ+AAF9DAN5If6F5PqI2v6SPu2SOwqDCPGF6w6M0vGF6xAAfeb+exAAfeYAe/4E/PYDfgMBfRABeCYBhuL2iNoCkDrjkzkKgwrxhOwOjNHxhOwQAH3k/nsQAH3kAHv9AvvwBH4FAnwUAHcqBYbg84nYBo423ZU3CoMM8YTtDozQ8YTtDwB95P57DwB95AB7+//76gV+BwN8Fv52LQmH3vGK1QiONNiVNQmDDPGE7g6Nz/GE7g4AfeX/ew4AfeUAe/n9++MGfgkEfBj7dS0Lh97wjNIJjTPUlDAJgw3whO4Ojc7whO4OAH3m/3sOAH3mAHv4/PrcCH0LBXsb+HYrDIfg8Y7NCY0z0JQrCIMN74TuDo3O74TuDQB95v97DQB95gB79vr61Qh9DAV7HPd3KAyG4/OOywWONc6SJQeDDe+E7g6Oze+E7g0AfeX/ew0AfeUAe/T3+s8KfQwGexv1eCQMhef2j8n8jzfNkR8Ggwzuhe4Ojszuhe4NAH3k/3sNAH3kAHvy9PrJC30LBnsb9XofCoTs+pDI8JE5y5EZBYML7YXuDY7L7YXuDAB95P97DAB95AB78fH6xgt9Cgd7GvZ7GwWD8P6QxuOVO8iQEgSDC+2F7g2Py+2F7goAfuQAewoAfuQAe/Dv+sgMfQoIexj4fBX+g/QBkcXWmj3FkQoEggrshe0Nj8rshe0KAH7kAHsKAH7kAHvw7frPDX0ICnwW+H0N94P4ApLDy6A+wpICA4IJ7IXsDI/J7IXsCgB+5AB7CgB+5AB78O362Q59Bwx8FPV9BfGD+wCTwcOmQL+U/QOCB+uG6wuPyeuG6woAfuP/ewoAfuMAe/Lv+uUPfQUOfBLxff/tg/79k8C+q0G8lvwCggbrhukKj8nrhukLAH7j/3sLAH7jAHv18vrxEH0DEHwP7Hz77oP/+JPBvq1EuZgAAoIG64boCY/K64boDAB95P57DAB95AB79/b6/BB9ARF8C+d79/KD//GRxsWrSLWbCQOCBeuG5wmOyuuG5w0AfeT+ew0AfeT/e/r6+wUOff4QfQfjevf1g/vqjs7Wp06vohgEggTrhuYJjsvrhuYOAH3k/nsOAH3k/3v8/vwKDX38Dn0E33n4+4L44Y3X7KRUqa4pBYIE7YblCY7L7YblDwB95v57DwB95v97/wD8CQt9+Qx9Ad15+gSC99qN3wapW6TAOgeCBO6G5QqOzO6G5RAAfef+exAAfef/ewED/AQKffkKfgHbefwOg/jSjuUhuWOi1kkJggTvhuULjszvhuUSAH3o/nwSAH3o/3wCBfv9CX34CX4A23gCHIX9yZHrN9dppPFVCoIE8YblDY7N8YblEwB96f58EwB96f98Awb69Ql99wh+/9p3DS2KBr6W80H+bKsQWwyDBPKG5Q6OzfKG5RQAfOn+fBQAfOn/fAMG+uwJffYIfv7ZdRg/lBGynfw/Jme2L1sNgwT0huUPjs30huUVAHzp/nwVAHzp/3wCBfnkCn32B37+13MhT6Icp6cEMkZcx0pVDYMD9IXlEI7N9IXlFQB86f58FQB86f98AgT53At99wh+/9VvKVqwJJ2zCSFdTtldTA2DA/WF5hGOzfWF5hUAfOj+fBUAfOj/fAEC+dcMffgIfgHUbDBivSqVvwwObEDsaUMNgwP1heYRjs71heYVAHzo/nwVAHzo/3z///nTDX36CX4E1Gg3Z8guj8oN+3M0/m87DYMD9YXnEo7O9YXnFQB85/57FQB85wB7/v350A59/Al9CNVlPmvRMIrVC+l0Kg5xNg2DA/WF5xKNz/WF5xQAfOf+exQAfOcAe/78+dAOff8KfQ3XYUVt2TCG4QracyIdbzMNgwT1hegSjc/1hegUAHzm/nsUAHzmAHv9+/nQDn0CCnwR2l1McN8whOsIzW8eKmszDYME9YXpEo3Q9YXpEwB95v97EwB95gB7/fr50g59BQl8F95YVHHjL4PzBsJqHDVmMw6DBvWE6hGM0fWE6hMAfeX/exMAfeUAe/36+dUNfQkJeh3iUlty5jCC+wi8Zho+YTQOgwf1hOsRjNL1hOsTAH3l/3sTAH3lAHv++/naDH0OCXkj50xicucwgv8KuGQaRFw0DoMJ9YTsEIvT9YTsFAB85f97FAB85QB7/v364gp8FAl3Ku1FaHLmL4MAC7ZiG0hZNQ+DDPWE7hCL1PWE7hYAfOX/exYAfOUAe/7/+usJexwIdDHxPW1z5SuC/wu1YB9KVjgPhBD0hPAPi9X0hPAW/3zk/3sWAHzkAHv+AfryCHgmB3A59TRydOEmgvoItl8lR1U8EYUW9IPzDorV9IPzF/984v96FwB84gB6/wL6+AVzMgZqQ/gqd3LVH4TsAb1gLj5WRBOIH/ODAQyK1faE7Bf+fOb+excAfOYAewAF+fsGbT4GZEz5IHpqvhCL1PPNYEAsVVIWjCrxhRUJitT4h98X/nzt/X0X/3zt/30CB/n8CGhHB19S+Bp7UaDxpbTW7k9hCERqGJA074gjB4vS+YnYFv588e58Fv988Px9BAj6/AhmSgddVPMceiiUzNGosxkIe9z6eRiSOO6KKQWM0PmL0hf+fPTtfBf/fPT7fQQI/PsIa0IGY07pL3MQl7znqakrn0TTlTAXjzTviCQFjc34jNAX/nz07XwX/3z0+30ECPv1BHI2A2pE5VlVAaKs/K+gHYjp6IjhFIop74UXB47L94vSF/588u58FwB88vt9Agb77gF2KwFxOOVzK+6+lh7GlBGQye2M0xKHHvGDCwmOy/aK1hf+fPDwfBcAfPD8fQAD++0Ceh4Bdi3geRDh0Y8u0pQIlb3vkccQhRTyg/8Ljsv1iNoX/3zt/X0XAHzt/33+//vzA3wVAXgl23gA3tCQLdGUB5e785XADoQO84TxDI7M9IbjFv986f58FgB86f98/QD7+gN9EQB6H9l39ua/lyfFlwuQx/CQyA2DC/OF6g2OzfOF6hX/fOb+exUAfOYAe/0A+/8DfQwAfBnXdvPypaocrqUTiODniOENgwn0heoOjc70heoVAHzn/3sVAHznAHz9/vsAA34I/3wU2Hf3/43MD5W/GIUH3ocGDYMJ9IXqD43P9IXqFAB86P98FAB86AB8/P37AQN+BP59ENp4/wmD9QKI2heQNdqTMw2DCfSE7A+N0PSE7BQAfOj/fBQAfOgAfPv8+wEDfgD+fQzbeAQKhRv0hOsRrV3dsVwNgwr0hO0QjNH0hO0UAHzo/3wUAHzoAHz6/PoABH7+/30L23gGBI0054X3B9R25dFyDYMK9ITtEIzR9ITtEwB96P98EwB96AB8+vv6/wR+//59Ddx5BgGUQN+GAPf3fevpeg2DC/SE7hGM0vSE7hMAfej/fBMAfegAfPr6+v4DfgH9fQ7deQX/lkTehwbmDnru9XwNgwv1hO4RjNP1hO4TAH3oAHwTAH3oAHz6+fr7A34C/H0P3nkG/pRB44YH1Rh07vF8DYML9YTvEYzT9YTvEwB96AB8EwB96AB8+fj6+QJ+Avx9EN15Bv6PN+uEA8UTbu3heQ2DC/WE7xGM0/WE7xMAfekAfBMAfekAfPn3+vgCfgP6fRHdeQgBiSjyg/m3AWfsy3ANgwv1hO8RjNP1hO8TAH3pAHwTAH3pAHz49/v4AH4E+X0R3nkKBoUZ+IPvsOZe7LNhDYML9YTvEYzT9YTvEwB96QB8EwB96QB8+Pb7+v9+BPd8Et95DA+DCwCE57HMU+ieSw2DCvWE7xKM0/WE7xMAfekAfBMAfekAfPf2+/39fgX1fBLgeQ4WhAEJhuG8ulDjkDENgwn1hO8SjNP1hO8TAX3pAHwTAX3pAHz39fsA/H4H83wT4HkQHIX7EonZzLFT34kaDYMJ9YTvEozT9YTvEwF96QB8EwF96QB89/T7Afx+CPJ8FN54EiKH+RiO0NuvWduICg6DCfWE7hKM0/WE7hMAfeoAfBMAfeoAfPj0+/v7fgnxexXeeBQoifsdksrpsmDYif8Ogwn1hO4SjNP1hO4TAH3pAHwTAH3pAHz38vvz+34J8HsV33cXLYr9H5PJ9bRk0ov3DoMJ9YTvEozT9YTvEwB96QB8EwB96QB89/H77vt+CfB7FuN3HjGM/R+SygCzZMqP9A6DCvWE7xKM0vWE7xMAfekAfBMAfekAfPfw++/7fgrwexfqdSgyjfobkcoKsGHAlPUOgwr1hO8SjNL1hO8TAH3oAHwTAH3oAHz28Pv3+30K8HsX83E2Mo31FZDJFa1ds535DYMK9YTvEYzS9YTvEwB96AF8EwB96AF89/H7BPt9CvB7GP5rQzGN7g2RxiGsWKOrAQ2DCvSE7xGM0vSE7xMAfOgBfBMAfOgBfPfy+xD6fQzwehsIY000kOcAk8Asq1KVvgwNgwr0hO8QjNL0hO8UAHzoAXwUAHzoAXz39PsY+X0P8XkeDl1UOpTh8pi6Nq1NjdMYDIML9ITvEIzS9ITvFAB86AF8FAB86AF89/X7G/l9EfF5IQ5XWkCZ3eedtj60T4npIwyDDPSE7w+L0/SE7xUAfOgBfBUAfOgBfPj2+xf6fRLyeCMIT2JGntzco7NCwliL/y8Ngwz0hPAPi9P0hPAVAHzoAXwVAHzoAXz59vsN+30T9Hgk/klnT6Tcz6qyPtZlkxU7DYMM9ITwEIvU9ITwFQB86AF8FQB86AF8+ff7Aft9E/V4JfVGaFir4cKyszXvcZ8oRg2DDfSE8BCL1PSE8BUAfOcBfBUAfOcBfPn3+/f8fRP2dyftRGhhs+i0u7YmCXivN08Ngw31g/ERi9T1g/EVAHznAXwVAHznAXz59vvw/n0T93co50Noar7xqMa7FB95wUJXDYMN9YPxEYvU9YPxFQB86AF8FQB86AF8+Pb76f99E/h3KOBDZnHJ+p7QwAAvddNKXA2DDvWD8RGL1fWD8RUAfOcBfBUAfOcBfPj1++MAfBT4dyncQ2R20wGX2cbvOW/kTV8Ngw71g/ISi9X1g/IUAHznAXwUAHznAXz49fvfAXwU+Xcp2UNjeNsGk9/L4UBo8U9hDoMN9YPyEovV9YPyFAB86AF8FAB86AF8+PT73AF8FPl3KtdDYnrhC4/kz9ZEYfxQYQ6DDfaD8hKL1faD8hQAfOgBfBQAfOgBfPj0+9sBfBT5dyrVQ2J65RCN59PLSFkHUWAOgw32g/ISi9X2g/IUAHzoAXwUAHzoAXz49fvbAXwU+Xcp1UNieuoUi+rXwkpREVJeDoMN9oPxE4vV9oPxFQB86AF8FQB86AF8+Pb73QF9E/l3KNdEYnvvGIjw3bpLSRxSXA+DDPeD8ROL1feD8RUAfOgBfBUAfOgBfPj2++AAfRL5dyfbRGN79RqG9uO0SkQnUVkPgwv3g/ATi9T3g/AVAHzpAXwVAHzpAXz4+PvmAH0S+ngn30Vke/schfnnr0hAL1BVEIMK94PvFIzU94PvFQB86QF8FQB86QF8+fn76wF9Evp4JuVFZnsAHIT77KtGPTZPURCDCfiE7hSM0/iE7hYAfOoBfBYAfOoBfPn6+vEBfRH6eCbrRWd7BByD/vCoQzw9Tk4Rgwn4hO0UjNP4hO0XAHzrAXwXAHzrAXz6/Pr4AX0R+3gm8kVoewgagwL0pkA8QktNEYMJ+ITsE4zS+ITsGP986wF8GAB86wF8+/37/gF9Evt4JvlFaXwKFoMG9aY+P0RHTxKECfiE7BOM0viE7Bn/e+oAfBkAe+oAfP3++wMBfBb7dyr+Qmt9BwyDBvCqPUVBQ1UThAz4hOwSjNL4hOwb/nvqAHwb/3vqAHz/APoHAXsc/HUwAj1ufvn7hfnmtj5SNENdFIUS94TuEYzT94TtHP176v98HP976gB8AwT6CgF6If9zMwM8b3XY55HX1NU/ZBBAbBWGFvaD9Q6L0/aF5hz+e+//fRz/e+8AfQgJ+wv+eiAAdDEERmlWrtawssUNJ3fYDXcWhhj2g/gLi9P1huEd/nv0/30dAHv0AH0NEvsJ/nsaAXcrCGFQMZfOxp7KO+BrwrVQFoYV9YTtCYvT9IXmHv568gB9HgB68gB9EBX7Bf99EwF5Iwx1LBWQytySzTumQdiRLRSFEfOF5gmL0vOF5x3+e/EAfR0Ae/EAfRAU+wD/fQ0BexwLfQ75kMb1jsspjiT1jzYRhA3yhuYJjNHyhuYb/3vxAH0bAHvxAH0OEvz+/34KAnwYCH7935XH+YrWGIYSF5lFDoMK8YbmCYzQ8YbmGv978QB9GgB78QB9CQ/9/f9+BwJ8FAd99NSXyu+G5w2DCjatTwyDCPGG5gmMz/GG5hj/fPEAfRgAfPEAfQUN/f0AfgQCfREIffDZlMzohPkOgw1JwVEKgwfwhucKjc/whucWAHzxAH0WAHzxAH0CC/3+An4EBH0QC3zu6Y7P6IQFFIYWTs1UCIIG74XoC43P74XoFAB87wF9FAB87wF9/gf8/wR+AwV9Dw187vyJ2O6ECBqKI0bRXgaCBO6F6QuMz+6F6REBfe4BfREBfe4BffoD/f8GfgIGfQ8PfPEMheX1gwMekTMzy2YEggXtheoLjM/theoQAX3sAXwQAX3sAXz4//39B34CB30OD331FoX0+IL7HJtHHb5nA4IF7YXrC43P7YXrDgF96wF8DgF96wF89vz9+Ql+AQh9DQ19+xyFAfeD7xOrWwWrXQKCBeyF7AuNzuyF7AwBfeoBfAwBfeoBfPX6/fYLfgIJfQ4NfQIihwb2huEDu2ntmkgCggfshesLjc3shesLAX3qAXwLAX3qAXz2+vv2DH0FCn0QEX0GLYr9947M7MVt2pU2A4IJ7IXrCo3M7IXrCwB+6gF8CwB+6gF8+fr7+g19DAx7FxR8BC+R3Peatt/KbciaMASDDeyG6wiNzeyG6wsAfeoBfAsAfeoBfP79+v4RfBITeR4TfQEVnLbro67tzXK3pzQHgxLshuoGjc7shuoN/33qAXwNAH3qAXwHBfoBF3sTHncdHXsF+pm4yqW7DNp3q71BDYUW64boAovR64boEv597gB9EgB97gB9FBj5ERh7DSV3EzNyEgKH3q2h+iTodrnfYhSGGumH5v+K1emH5hn+fPb+fhn/fPYAfiQw+CsTfQMgeggrch8ThPLSqlAt4XEOEXwYhxrph+X+idjph+Ud/nv6/n4d/3v6/34qOPglB37/FHwG/XscGojiINNxMdNrbSwtFYYX64fkAInW64fkHv56+v9+HgB6+gB+JDb6Ef9+BQt9C9V1ERyP0Fz9VjjMZGImuhWGFeuH4wGK1euH4x/+evz/fh8AevwAfiQ8+wz9fgcGfQzNchEfkst6Bh8/zGAXJYoZhhbqiOH/idbqiOEg/nr+/n4g/3r+AH4rRvkV+n4EAn4I13YTIpDRfv4GRtVf4SmNGocV6ojh/4nX6ojhIP56/f5+IP96/f9+MEz5HPd+//1+A994ERyM2HztD03cXdsykxqGFOqI4f+J1+qI4SH+evr+fiH/evr/fi9M+Rv0ff37fgHieQ8NiN1y2idR2ln9PJEahhPth+ICidjth+Ig/nr5/n4g/3r5AH4sRvoV9H39+X4D5noPAIfeYMo+UdFVMDucGIYT74bjBYnX74bjH/56+f9+HwB6+QB+Jj/6D/V9/vp+Bep7EviH3Eq9TUvEUlwttxiGE/KG5QmJ1/KG5R//evn/fh8AevkAfh83+Qn3fv77fgfuehf3iNk0sFJBuFB1HNwXhhL0hecMidj0hecf/3r6AH4fAHr6AH4aMPkE+X7+/H4K8Hod+YnWIKRQOK9OfQz/F4YT9oTpD4nZ9oTpH/96+gB+HwB6+gB+Fyv4//t+AP59DPJ5IvmK1AyaSTCnS3v8HRiGE/eE6xGJ2feE6x8AevsAfh8AevsAfhQn+Pv9fgH/fQ/ydyf3i9L8lEEtn0Nx7DUYhhP5hOwTidr5hOwfAHr7AH4fAHr7AH4RI/f2/34DAX0S8XUt9IzQ7o81Kpc4Yt1HGIYT+YTuFInb+YTuHwB6+wB+HwB6+wB+Dh/38AB+BQF8Fe5yM/GNzuSMKCeRLlDQVRiGE/qD7xWJ2/qD7x8AevsAfh8AevsAfgwb9+oBfgYCfBfqbzfwj8rcihokjSU8xV4YhhP7g+8Witv7g+8fAHr8AX4fAHr8AX4KF/flA34HA3sa5G058JLF2IkLIIofKLxiGIYT+4PwForb+4PwHwB6/AF+HwB6/AF+CBP34AR+CgN7HN1rOfKUwdiJ/R2IHBSzYheGE/uD8ReK2vuD8R8AevwBfh8AevwBfgYP99sEfQwDeh7WaTj2lb7ciPAaiBsBrF4WhRL6g/EXitr6g/EeAHr8AX4eAHr8AX4DC/fWBH0NAXofz2g1+5W+44nkF4ge8KZWFYUS+oPyF4rZ+oPyHQB7/AF+HQB7/AF+AAb40QV9DgB6IMpoLwKTwOyJ2xWJIuKhTBSFEfmD8heL2PmD8hwBe/sBfhwBe/sBfvwB+MsEfQ/+eiDFaCkJkMb0itUSiijXnEEShBD4g/MXi9f4g/MaAXv5An4aAXv5An75/PjGBH0Q/XogwmgiD43Q/YvRDowvz5k2EYQP94PzF4zV94PzGAF8+AJ+GAF8+AJ+9vf4wQR9D/x6H79pGxKJ3ASMzwaPN8qWKg+EDvaD8xaM1PaD8xcBfPcCfhcBfPcCfvPy+bsFfQ77eh29aRQThugLjM/7lEDHlSEOgw31g/MWjNT1g/MVAXz2An4VAXz2An7w7fm3BX0N+nscvWoNEoTzEI3Q7ZpHxZQaDYMM9YPzFozT9YPzFAF89QJ+FAF89QJ+7uj5sgR9Dfl7G75rCg2D/RWN0d+iTcOUFQyDC/SD8xWM0vSD8xMBffQCfRMBffQCfe3l+rAEfQ35exrAbAsFggMYjtHSqlDBlBELgwrzg/IUjNLzg/IRAX3zAn0RAX3zAn3s4vqyBH0M+HsZw20O/4IHG4/QxrBPwZQNCoMJ8oTyE4zS8oTyEQF98gJ9EQF98gJ97OD7vAN9DPh7GMdvEfqCCR2Qzry0SsGTCQqDCPGE8RKM0vGE8RABffECfRABffECfe3i+84DfQz5fBjOchH5ggggksq1tUXCkgcKgwfxhPAQjNLxhPAQAX3wAX0QAX3wAX3x5fzkBH0L/HwX1nYQ+oIDIZXGtbVExZELC4MH8YTuDovT8YTuEgF97gF9EgF97gF99uz89gV+Cf98Ft54Dv2C+x2Uxr+1TsiRGAyDCPGF6w2L0/GF6xUAfO8BfRUAfO8Bff70/QAEfgcBfBTkeg0FgvcSj8vQv2HKmjIOgwnyheoMi9PyheoZAHvxAH0ZAHvxAH0C+/0EA34FAX0R6HsSFYT5BIrT4th0y7NUD4MJ84XpDYvT84XpHAB78gB9HAB78gB9BAH+AwJ+AgF9Dut5HSmJAfSG4+78fdHfcBCDCPSF6A6L0/SF6B0Ae/MAfR0Ae/MAfQUF/f4Cfv8BfgvtdCw8kg/khfrvIXjeE3gRgwj1hegOi9P1hegeAHrzAH0eAHrzAH0FBv34An78AX4J7m08SJ4h1osT6kFq8D1tEYMH9oXoD4vT9oXoHgB68gB9HgB68gB9BQf99AJ+/AB+CPFmSU2rNMuWLOFYVQBZWRKDB/aF6BCL0/aF6B0Ae/IAfR0Ae/IAfQQH/fQCfv0Afgr0YFFPuEPFpT/WZT4NakMSgwf2hegQi9P2hegdAHvxAH0dAHvxAH0EBvz0An4AAX0O9VtWTcRPwLFLzWwpGHIvEoMH9oXoEIvT9oXoHgB68QB9HgB68QB9BAb89AN+BAJ9EvZXW0nLWL65UMduGCF1IBKECPaF6RCL0/aF6R4AevEAfR4AevEAfQQG/PQEfgkDfBj4Ul9Gz129vlTDbgoodhMShAn2hekQjNP2hekeAHrwAH0eAHrwAH0DBvv3BH0OA3of+kxkQchcwbtVw277LnUBE4QL9oTqEIzT9oTqIP967wB9IAB67wB9Awb7+wN9EQN5IvpLZTS1V86qTtN2CCV4BhOEDPaE6g+M0vaE6iH+eu0AfSEAeu0AfQMH+/0DfQ0Ceh31VVwmqFHXnULvdC4QcjQThAv2hOkPjNH2hOkh/3ruAH0hAHruAH0CB/z8A34JAnsa72hFJaRO1ps/93E3CW0+EoQK9oXoD4zQ9oXoIP967wB9IAB67wB9AgX7/QR+CAF8F+pxMialTtSeQvZyNAhyNhKECfaF6A+N0PaF6B7/eu8AfR4Aeu8AfQIF+/4DfggAfBbodicnpU7SoEP2cDgGcTgRgwj2hegPjc/2hege/3rvAH0eAHrvAH0CBPv+An4G/3wU53cgJ6JK0Z9B92tBBm87EYMI9oXnD43O9oXnH/967wB9HwB67wB9AQT7/wJ+A/99EeV4HCeeRdGcPfhkTARrQhGDB/aF5g6NzvaF5iD/evAAfSAAevAAfQED/AABfgL+fQ/leBkmmj/SmTj4W1cCZUsRgwf2heYOjc32heYg/3rwAH0gAHrwAH0BA/wBAX4C/n0P5HkVJJU40pYz+FBhAVxWEYMG9oXmDo3N9oXmIP968AB9IAB68AB9AQP8AgB+Av59D+R5EyORMNOTLPhCa/9QYhGDBvWF5g6NzvWF5iD/evAAfSAAevAAfQED/AIAfgL+fQ/kehEhjSjVjyL4MHT9P20Rgwf1heYOjc71heYg/3rxAH0gAHrxAH0BA/wDAH4D/n0Q5XoQIIog2IsX+hp7+yl3EYMH9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/59D+Z6Dx6HFduIC/r/fvkNfRKDB/WF5g6NzvWF5iD/evEAfSAAevEAfQID/AMAfgP+fQ/new8chQnghvz54Xr57XwSgwf2heYOjc72heYh/3rxAH0hAHrxAH0CA/wDAH4D/X0P53sOFoT75obv+8Jt+8hxEYMG9YXmDo3O9YXmIP968QB9IAB68QB9AgP8AwB+A/19D+h7DQ2E7+6G5/+mWPulVxGDBvWF5Q6NzfWF5SD/evEAfSAAevEAfQIE/AP/fgP9fRDoew0Aheb6huAHkTv6jjYRgwb1heUOjs31heUf/3ryAH0fAHryAH0BBPwC/34D/X0R6XsM9YfeBorTC4cj/YYhEYMG9YXlD47N9YXlHf978wB9HQB78wB9AQT8Av9+Bf19E+l7DPKL1AyQxw6GHPuFHBGDBvWF5Q6OzfWF5R3/e/MAfR0Ae/MAfQIF/AEAfgb+fBPpew32jM8JksMQhx32hRoRgwb1heUOjc71heUd/3vzAH0dAHvzAH0CBfwBAH4G/n0T6nsQ+4zQAJHFEYcf84UaEIMH9YXmD43O9YXmHQB78wB9HQB78wB9AgT8AAB+B/58FOt7Ev+J1/qNzBOII+6HHhCDB/WF5w+Nz/WF5xwAe/IAfRwAe/IAfQEE/AAAfgf+fBTrexQBhuH5idYUiyvqiygQgwj1hegPjc/1hegcAHvyAH0cAHvyAH0BBPwAAH4G/n0T63oWAoTo+ofdEpE56JE3EIMI9YXoD4zQ9YXoHAB78gB9HAB78gB9AQP8/wF+Bv99Eux6FwSD7fuG4Q6ZR+uZRQ+DCPWF6Q+M0fWF6RwAe/IAfRwAe/IAfQED/P8BfgX/fRLsehgFg/H7huMHoVPwn08Pgwj1hekPjNH1hekcAHvyAH0cAHvyAH0BA/z/AH4F/30R7HoYBoPy+oXjAadZ9qNUD4MI9YXpD4zS9YXpGwB78gB9GwB78gB9AAP8/gB+BP99EO16GQWD8vqG4/ypW/ujVA+DCPSF6g+M0vSF6hsAe/IAfRsAe/IAfQED/P4BfgT/fRDtehkDg/D8huH5plj+n1EPgwj0heoPjNL0heobAHvyAX0bAHvyAX0BA/z+",30]},t=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=t.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(e[c][1]):Buffer.from(e[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let d=a(c),m=e[c][0],f=Math.max(0,Math.min(m-1.001,l*e[c][2])),v=Math.floor(f),x=f-v,E=h=>(d[v*s+h]+(d[(v+1)*s+h]-d[v*s+h])*x)/126,M={pL:0,pR:0};return t.forEach((h,y)=>{M[h]=[E(y*3),E(y*3+1),E(y*3+2)]}),n.forEach((h,y)=>{M[h]=E(t.length*3+y)*2}),M}i.LightActs={at:o,secs:c=>e[c][0]/e[c][2]},typeof ul<"u"&&ul.exports&&(ul.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var G0=wn((A2,fl)=>{(function(i){"use strict";let e={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},t={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,y)=>Object.assign({},y==="body"?e:y==="wear"?n:t,(s[h]||{})[y]);function a(h,y){let S=Math.pow(h.H/159,.35),A=y.leftUpperLeg[1],T=y.leftFoot[1],w=y.leftLowerLeg[1],p=y.neck[1],b=y.head[1],D=(h.H/100-S*(1.59-b)-T*S)/((w-T)*h.leg*h.shin+(A-w)*h.leg+(p-A)*h.tor+(b-p)*h.nk),u=(S+D)/2,g={hips:[D*h.hi*1.045,D*h.tor,D*(1+(h.hi-1)*.8)],spine:[D*h.wa*1.03,D*h.tor,D*(1+(h.wa-1)*.9)],chest:[D*(h.wa+h.ch)/2*1.05,D*h.tor,D*h.ch*1.05],upperChest:[D*h.ch*1.05,D*h.tor,D*h.ch*1.05],neck:[D*(1+(h.ch-1)*.4),D*h.nk,D],head:[S,S,S]};for(let _ of["left","right"])g[_+"Shoulder"]=[D*(1+(h.sh-h.ch)*2.2+(h.ch-1)),D,D],g[_+"UpperArm"]=[D*h.arm,D*h.gA,D*h.gA],g[_+"LowerArm"]=[D*h.arm,D*h.gF,D*h.gF],g[_+"Hand"]=[u,u,u],g[_+"UpperLeg"]=[D*h.gT,D*h.leg,D*h.gT],g[_+"LowerLeg"]=[D*h.gC,D*h.leg*h.shin,D*h.gC],g[_+"Foot"]=g[_+"Toes"]=[S,S,S];return g}let o=(h,y,S)=>{let A=a(r(h,"body"),y),T=y.leftUpperLeg[1],w=y.leftLowerLeg[1],p=y.leftFoot[1];return((T-w)*A.leftUpperLeg[1]+(w-p)*A.leftLowerLeg[1]+p*A.leftFoot[1])/T/S};function c(h,y,S,A,T){let w=a(r(h,"body"),A),p=o(h,A,T),b=y.length,D={},u=[],g=[];y.forEach(($,O)=>{D[$]=O,u[O]=S[$]==null?-1:D[S[$]],g[O]=w[$].map(B=>B/T)});let _=y.map($=>A[$]),R=y.map(()=>[0,0,0]),I=["left","right"].map($=>({u:D[$+"UpperLeg"],l:D[$+"LowerLeg"],f:D[$+"Foot"],t:D[$+"Toes"],b:[A[$+"Toes"][0],0,A[$+"Toes"][2]]})),C=($,O,B)=>{let z=O*12,W=[0,0,0];for(let J=0;J<3;J++)W[J]=$[z+J*4]*B[0]+$[z+J*4+1]*B[1]+$[z+J*4+2]*B[2]+$[z+J*4+3];return W},P=($,O,B)=>{let z=O*12,W=_[O];for(let J=0;J<3;J++)$[z+J*4+3]=B[J]-($[z+J*4]*W[0]+$[z+J*4+1]*W[1]+$[z+J*4+2]*W[2])},k=($,O,B,z)=>{let W=O*12,J=B[1]*z[2]-B[2]*z[1],j=B[2]*z[0]-B[0]*z[2],ee=B[0]*z[1]-B[1]*z[0],U=B[0]*z[0]+B[1]*z[1]+B[2]*z[2],ce=1/(1+U),re=[U+J*J*ce,J*j*ce-ee,J*ee*ce+j,J*j*ce+ee,U+j*j*ce,j*ee*ce-J,J*ee*ce-j,j*ee*ce+J,U+ee*ee*ce];for(let Y=0;Y<3;Y++){let le=$[W+Y],Z=$[W+4+Y],ae=$[W+8+Y];for(let me=0;me<3;me++)$[W+me*4+Y]=re[me*3]*le+re[me*3+1]*Z+re[me*3+2]*ae}},V=($,O)=>[$[0]-O[0],$[1]-O[1],$[2]-O[2]],G=$=>Math.hypot($[0],$[1],$[2]),q=$=>{let O=G($)||1;return[$[0]/O,$[1]/O,$[2]/O]};return $=>{let O=I.map(W=>C($,W.u,_[W.u])),B=I.map(W=>C($,W.f,W.b));for(let W=0;W<b;W++){let J=W*12,j=u[W],ee=_[W],U=R[W];if(j<0){let ce=C($,W,ee);U[0]=ce[0],U[1]=ce[1],U[2]=ce[2]}else{let ce=j*12,re=_[j];for(let Y=0;Y<3;Y++)U[Y]=R[j][Y]+$[ce+Y*4]*(ee[0]-re[0])+$[ce+Y*4+1]*(ee[1]-re[1])+$[ce+Y*4+2]*(ee[2]-re[2])}for(let ce=0;ce<3;ce++)for(let re=0;re<3;re++)$[J+ce*4+re]*=g[W][re];P($,W,U)}let z=[0,1,2].map(W=>(p*(O[0][W]+O[1][W])-R[I[0].u][W]-R[I[1].u][W])/2);for(let W=0;W<b;W++)for(let J=0;J<3;J++)R[W][J]+=z[J],$[W*12+J*4+3]+=z[J];return I.forEach((W,J)=>{let j=R[W.u],ee=R[W.l],U=R[W.f],ce=C($,W.f,W.b),re=G(V(ee,j)),Y=G(V(U,ee)),le=[0,1,2].map(N=>p*B[J][N]+U[N]-ce[N]),Z=V(le,j),ae=Math.min(G(Z),(re+Y)*.9998),me=q(Z),Me=V(ee,j),ve=Me[0]*me[0]+Me[1]*me[1]+Me[2]*me[2],De=q(Me.map((N,he)=>N-me[he]*ve)),Ce=(re*re+ae*ae-Y*Y)/(2*ae),Te=Math.sqrt(Math.max(0,re*re-Ce*Ce)),ie=j.map((N,he)=>N+me[he]*Ce+De[he]*Te),Le=j.map((N,he)=>N+me[he]*ae);k($,W.u,q(V(ee,j)),q(V(ie,j))),k($,W.l,q(V(U,ee)),q(V(Le,ie))),P($,W.u,j),P($,W.l,ie);for(let N of[W.f,W.t])for(let he=0;he<3;he++)$[N*12+he*4+3]+=Le[he]-U[he]}),$}}let l=h=>{let y=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/y,h[1]/y,h[2]/y]},d=(h,y,S)=>l(h.map((A,T)=>A+(y[T]-A)*S));function m(h,y){let S=r(y,"move"),A=Object.assign({},h),T=Math.PI/180;for(let[b,D]of[["L",1],["R",-1]])A["a"+b]=d([D*.2,-.97,.05],h["a"+b],S.arm),A["f"+b]=d([D*.05,-.96,.27],h["f"+b],S.arm);A.sp=d([0,1,0],h.sp,S.body),A.ch=d([0,1,0],h.ch,S.body),A.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*S.turn;let w=S.head*T,p=A.hy;A.hd=l(h.hd.map((b,D)=>b+[Math.sin(p),0,Math.cos(p)][D]*Math.tan(w)));{let b=Math.hypot(A.hd[0],A.hd[2]),D=Math.atan2(b,A.hd[1]),u=26*T,g=u*Math.tanh(D/u),_=b>1e-4?Math.sin(g)/b:0;A.hd=[A.hd[0]*_,Math.cos(g),A.hd[2]*_]}return A}let f=h=>Math.atan2(Math.sin(h),Math.cos(h)),v=(h,y,S)=>{let A=Object.assign({},h);for(let T in y){let w=y[T],p=h[T];A[T]=Array.isArray(w)?Array.isArray(p)?l(p.map((b,D)=>b+(w[D]-b)*S)):w:typeof p=="number"||p==null?(p||0)+(T==="hy"||T==="pt"||T==="tw"?f(w-(p||0)):w-(p||0))*S:w}return A},x={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},E=null;function M(h,y,S){let A=i.LightActs,T=r(y,"move"),w=A.secs("wait"),p=1.6,b=(S*T.tempo+40-T.late)%(w+p),D=Math.min(1,b/1.2,Math.max(0,w-b)/1.2);if(D<=0)return h;let u=D*D*(3-2*D),g=A.at("wait",b),_=Object.assign({},h);E=E||A.at("wait",0);for(let R in x){let I=u*x[R]*(R==="sp"||R==="ch"?T.body:R==="hd"?1:T.arm);_[R]=l(h[R].map((C,P)=>C+(g[R][P]-E[R][P])*I))}return _.hy=(h.hy||0)+.5*Math.tanh(f(g.hy-E.hy)*T.turn/.5)*u,_.tw=(h.tw||0)+f(g.tw-E.tw)*u*T.body*.6,_}i.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:m,blend:v,sway:M},typeof fl<"u"&&fl.exports&&(fl.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var V0=wn((T2,dl)=>{(function(i){"use strict";let t=Math.PI*2,n=(h,y,S)=>Math.max(y,Math.min(S,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,y)=>({wear:y||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(h,y)=>{let S=Math.cos(y),A=Math.sin(y),T=h[1]*S-h[2]*A;h[2]=h[1]*A+h[2]*S,h[1]=T};function d(h,y,S,A){let T=Math.max(1,Math.ceil(A/.006)),w=A/T,p=t*a.f,b=y.on&&y.v>.8?n(y.load,0,4)-1:0,D=y.tired||0;for(let I=0;I<T;I++)h.sv+=(b*9.8-p*p*h.s-2*a.z*(1-D*.3)*p*h.sv)*w,h.s+=h.sv*w,h.h+=(h.s-h.h)*(1-Math.exp(-w/.045));let u=Math.PI/180,g=n(h.s,-.035,.045),_=n(h.h,-.035,.045),R=1+D*.4;l(S.ch,g*a.chest*R*u),l(S.hd,_*a.nod*R*u);for(let I of r)S["f"+I][1]-=g*a.arm;return h.br=-g*a.sh,S}function m(h,y,S,A,T){let w=h.o,p=w.l;h.a||(h.a=y.slice());let b=Math.max(1,Math.ceil(T/.008)),D=T/b,u=h.a,g=0;for(let _=0;_<3;_++)g=Math.max(g,Math.abs(y[_]-u[_]));if(g>.5){h.a=y.slice();return}h.w||(h.w=h.x.map(_=>_.map((R,I)=>R+u[I])));for(let _=1;_<=b;_++){let R=y.map((C,P)=>u[P]+(C-u[P])*_/b),I=R;for(let C=0;C<2;C++){let P=h.w[C],k=h.v[C],V=P.slice();for(let q=0;q<3;q++){let $=R[q]-(q===1?p*(C+1):0),O=(q===1?-9.8:0)+S[q]*w.drag*(1+C*.35)-A[q]-w.c*k[q]-w.k*(P[q]-$);k[q]+=O*D,P[q]+=k[q]*D}let G=Math.hypot(P[0]-I[0],P[1]-I[1],P[2]-I[2])||1;if(G>p)for(let q=0;q<3;q++)P[q]=I[q]+(P[q]-I[q])*p/G;for(let q=0;q<3;q++)k[q]=n((P[q]-V[q])/D,-9,9);I=P}}h.a=y.slice();for(let _=0;_<2;_++)for(let R=0;R<3;R++)h.out[_][R]=h.w[_][R]-y[R]+(R===1?p*(_+1):0)}let f=(h,y)=>h>0?y*Math.tanh(h/y):h;function v(h,y,S){h.out.forEach((A,T)=>{let w=h.o.l/.17*(T+1),p=A[0]*y+A[2]*S,b=A[0]*S-A[2]*y,D=f(p,.022*w),u=Math.sign(b)*f(Math.abs(b),.055*w);A[0]=D*y+u*S,A[2]=D*S-u*y,A[1]=f(A[1],.03*w+.6*Math.max(0,-D))})}let x={max:.075,half:45,idle:1.1,wave:[3,3.2]};function E(h,y,S,A){let T=Math.max(S,x.idle),w=Math.hypot(y[0],y[2]),p=Math.min(1,A*6),b=h.flow;if(w>.05){b[0]+=(y[0]/w-b[0])*p,b[1]+=(y[2]/w-b[1])*p;let u=Math.hypot(b[0],b[1])||1;b[0]/=u,b[1]/=u}b[2]=(b[2]+A*(x.wave[0]+x.wave[1]*T)/Math.sqrt(h.wear.topW))%(t*100);let D=u=>x.max*T*T/(T*T+x.half*u);h.flap[0]+=(D(h.wear.topW)-h.flap[0])*p,h.flap[1]+=(D(h.wear.legW)*.8-h.flap[1])*p,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function M(h,y,S,A,T,w){if(!T)return h;let p=y.v*(y.size||1),b=Math.sin(A),D=Math.cos(A),u=y.wf==null?p:y.wf,g=y.ws||0,_=Math.hypot(u,g),R=_*u,I=_*g,C=[-b*R+D*I,.1*R,-D*R-b*I],P=(y.acc||0)*5.4,k=y.al||0,V=[b*P+D*k,0,D*P-b*k],G=h.tm=(h.tm||Math.random()*9)+T,q=_*_*.055*(Math.sin(G*31)+.6*Math.sin(G*47+1));if(C[1]+=q,C[0]+=D*q*.6,C[2]-=b*q*.6,m(h.hair,S.hea,C,V,T),v(h.hair,b,D),m(h.cloth,S.pel,C,V,T),E(h,C,_,T),w===0)return h;let $=y.tired||0,O=y.slope||0,B=n(y.load||0,0,4)/3.4,z=y.on&&p>.5?1:0;return r.forEach((W,J)=>{let j=y.f[W],ee=j.g&&z,U=j.s||0,ce=j.u||0,re=h.act[W],Y=h.sh[W],le=(De,Ce,Te)=>s((Te-De)/(Ce-De)),Z=1+.3*Math.max(0,y.acc),ae=z?ee?[B*(1.05-le(.4,.95,U))*Z+Math.max(0,-O)*2.5,.6*(1-le(.1,.6,U)),B*(.35+.75*le(.15,.55,U))*Z+Math.max(0,O)*2.5]:[.3*le(.6,.85,ce)+.2*(1-le(.1,.4,ce)),.85*le(.6,.85,ce),.35*le(.8,1,ce)]:[y.set*.6,y.set*.3,y.set*.6];for(let De=0;De<3;De++){let Ce=n(ae[De],0,1.15);re[De]+=(Ce-re[De])*(1-Math.exp(-T/(Ce>re[De]?.022:.05)))}if(ee&&!h.was[W]){let De=a.shake[2]*n(p/6.5,0,1.2)*(1+$*.25-O*2);Y[1]-=De,Y[3]-=De*.8}h.was[W]=ee;let me=Math.max(1,Math.ceil(T/.004)),Me=T/me;for(let De=0;De<me;De++)for(let Ce of[0,2]){let Te=Ce?re[2]:Math.max(re[0],re[1]),ie=t*(a.shake[0]+4*Te);Y[Ce+1]+=(-ie*ie*Y[Ce]-2*(a.shake[1]+.2*Te)*ie*Y[Ce+1])*Me,Y[Ce]+=Y[Ce+1]*Me}let ve=w??1;for(let De=0;De<3;De++){let Ce=h.mu[J*4+De],Te=Y[De===2?2:0]*ve;Ce[0]=a.bulge[De]*re[De]*ve,Ce[1]=b*Te*-.35,Ce[2]=Te,Ce[3]=D*Te*-.35}}),h}i.LightWeight={create:c,body:d,soft:M,P:a,F:x},typeof dl<"u"&&dl.exports&&(dl.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var W0=wn((E2,pl)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,d=.62,m=(b,D,u)=>Math.max(D,Math.min(u,b)),f=(b,D,u)=>b+(D-b)*u,v=b=>(b=m(b,0,1),b*b*(3-2*b)),x=b=>(b%1+1)%1;function E(b,D){let u=0;for(;u<b.length-2&&b[u+1][0]<=D;)u++;let g=b[u],_=b[u+1],R=b[u-1]||[2*g[0]-_[0],g[1]],I=b[u+2]||[2*_[0]-g[0],_[1]],C=_[0]-g[0],P=m((D-g[0])/C,0,1),k=(_[1]-R[1])/(_[0]-R[0])*C,V=(I[1]-g[1])/(I[0]-g[0])*C,G=P*P,q=G*P;return(2*q-3*G+1)*g[1]+(q-2*G+P)*k+(-2*q+3*G)*_[1]+(q-G)*V}let M={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=b=>.36+.24*b,y=(b,D)=>({ph:.1,k:0,v:0,SL:.6,size:D||1,st:Object.assign({},M,b),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(b,D,u,g){D=Math.max(0,D)/b.size,b.v=D,b.k+=((D>.12?1:0)-b.k)*(1-Math.exp(-u/.22)),b.slope+=((g||0)-b.slope)*(1-Math.exp(-u/.3)),b.SL=h(D)*b.st.len*(1-.5*Math.abs(b.slope));let _=b.ph;b.ph+=D*u/(2*b.SL),b.hit="";for(let[R,I]of[["right",0],["left",.5]])x(b.ph+I)<x(_+I)&&(b.hit=R)}let A=b=>b<.09?-17*(1-v(b/.09)):b<.36?0:52*Math.pow(v((b-.36)/.36),1.15);function T(b,D){let u=D*e;return u<0?[b-c+c*Math.cos(u)+a*Math.sin(u),a*Math.cos(u)-c*Math.sin(u)]:[b+o-o*Math.cos(u)+a*Math.sin(u),o*Math.sin(u)+a*Math.cos(u)]}function w(b,D,u,g){let _=b-u,R=g-D,I=Math.hypot(_,R);return I=m(I,.3,l),{th:(Math.atan2(_,R)+Math.acos(m((n*n+I*I-s*s)/(2*n*I),-1,1)))/e,kn:180-Math.acos(m((n*n+s*s-I*I)/(2*n*s),-1,1))/e}}function p(b,D){let u=b.st,g=b.k,_=x(b.ph),R=2*b.SL,I=b.slope,C=Math.cos(t*_),P=D||0,k=f(.862,.853+.021*u.bounce*Math.cos(t*2*(_-.31))-Math.max(0,I)*.05,g),V=.085*u.twist*g*Math.cos(t*(_-.98)),G=-V*.9,q=u.sp+2.2*g+I*40,$=q*.6-1.2*P,O=-.017*g*Math.sin(t*(_+0)),B=.05*g*Math.sin(t*(_-.04)),z={w:-1,hy:0,ph:_,amp:1,roll:0,pt:V,tw:G,pdrop:-B,px:0},W=(U,ce)=>[U,-Math.cos(ce),Math.sin(ce)],J=k-.03,j=.5*d*R*.98;b.load=1;for(let[U,ce,re]of[["R",-1,0],["L",1,.5]]){let Y=x(_+re),le=-Math.sin(V)*r*ce-.03*Math.sin(q*e),Z=b.f[U],ae,me,Me,ve=N=>{let he=A(N),Fe=T(j-N*R-.035,he),ke=I*Fe[0];return Object.assign(w(Fe[0],Fe[1]+ke,le,J),{b:he})};if(Z.g=Y<d,Y<d){let N=ve(Y);ae=N.th,me=N.kn,Me=N.b,Z.s=Y/d}else{let N=(Y-d)/(1-d),he=ve(d),Fe=ve(d-.03),ke=ve(0),xe=T(j-.035,-17),st=(he.kn-Fe.kn)/.03*(1-d),Ye=(he.th-Fe.th)/.03*(1-d),Ge=Math.max(60,he.kn+14)+Math.max(0,I)*90;me=E([[-.12,he.kn-st*.12],[0,he.kn],[.32,Ge],[.55,Ge*.78],[.8,f(Ge,ke.kn,.72)],[1,ke.kn],[1.1,ke.kn+2]],N),ae=E([[-.12,he.th-Ye*.12],[0,he.th],[.32,f(he.th,ke.th+6,.62)],[.62,ke.th+6+Math.max(0,I)*60],[.85,ke.th+3],[1,ke.th],[1.1,ke.th-2]],N),Me=f(f(he.b,4,v(N/.5)),-17,v((N-.45)/.5)),Z.s=1,Z.u=N}let De=w(-.02+ce*.012,a,le,J);ae=f(De.th,ae,g),me=f(De.kn,me,g),Me=f(0,Me,g);let Ce=Me*e-Math.atan(I)*(Y<d?1:.5);z["t"+U]=W(ce*f(.03,-.045,g)-O*.4,ae*e),z["s"+U]=W(ce*-.012*g-O*.4,(ae-me)*e),z["d"+U]=[Math.sin(ce*.09)*Math.cos(Ce),-Math.sin(Ce),Math.cos(Ce)];{let N=Y<d?1-v((Me-2)/-6):1-v((Y-d)/.12),he=z["d"+U];z["e"+U]=[f(he[0],ce*.09,N),f(he[1],I,N),f(he[2],1,N)]}z["p"+U]=0,z["y"+U]=ce*.09;let Te=Math.cos(t*(Y-.52)),ie=(Te>0?17:21)*Te*u.arm*g-3,Le=14+u.elbow+(Te>0?17:5)*Te*g*u.arm+3;z["a"+U]=[ce*(.15+u.out),-Math.cos(ie*e),Math.sin(ie*e)],z["f"+U]=[ce*-.02,-Math.cos((ie+Le)*e),Math.sin((ie+Le)*e)],z["g"+U]=.01*Te*g}z.br=P*.35,z.lo=-k,z.sp=[O,Math.cos(q*e),Math.sin(q*e)],z.ch=[-O*.9,Math.cos($*e),Math.sin($*e)];let ee=u.hd+1.2*g*Math.cos(t*2*(_-.1));return z.hd=[O*.3,Math.cos(ee*e),Math.sin(ee*e)],z}i.LightGait={create:y,step:S,pose:p,stepLen:h,SD:d},typeof pl<"u"&&pl.exports&&(pl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Wr=wn((B2,yl)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=typeof yl<"u"&&yl.exports,s=n?ll():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(C,P){let k=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(C,P)}finally{Object.assign(s.L,k)}}let o=(C,P,k)=>Math.max(P,Math.min(k,C)),c=(C,P,k)=>C+(P-C)*k,l=C=>(C=o(C,0,1),C*C*(3-2*C)),d=C=>(C%1+1)%1,m=(C,P)=>1-Math.exp(-C/P);function f(C,P,k,V,G){let q=2/V,$=q*G,O=1/(1+$+.48*$*$+.235*$*$*$),B="~"+P,z=C[P]-k,W=((C[B]||0)+q*z)*G;C[B]=((C[B]||0)-q*W)*O,C[P]=k+(z+W)*O}let v=(C,P,k)=>C.map((V,G)=>V+P[G]*(k??1)),x=(C,P)=>C.map((k,V)=>k-P[V]),E=(C,P)=>C[0]*P[0]+C[1]*P[1]+C[2]*P[2],M=C=>Math.hypot(C[0],C[1],C[2]),h=C=>{let P=M(C)||1;return C.map(k=>k/P)},y=(C,P)=>[C[1]*P[2]-C[2]*P[1],C[2]*P[0]-C[0]*P[2],C[0]*P[1]-C[1]*P[0]],S=(C,P,k)=>C.map((V,G)=>V+(P[G]-V)*k);function A(C,P){P=d(P);let k=C.length,V=k-1;for(let Z=0;Z<k;Z++)C[Z][0]<=P&&(V=Z);P<C[0][0]&&(V=k-1);let G=Z=>{let ae=Math.floor(Z/k),me=C[(Z%k+k)%k];return[me,me[0]+ae]},[q,$]=G(V),[O,B]=G(V+1),[z,W]=G(V-1),[J,j]=G(V+2),ee=P<$?P+1:P,U=B-$,ce=(ee-$)/U,re=ce*ce,Y=re*ce,le=[];for(let Z=1;Z<q.length;Z++){let ae=(q[Z]-z[Z])/($-W),me=(O[Z]-q[Z])/U,Me=(J[Z]-O[Z])/(j-B),ve=(Te,ie,Le,N)=>Te*ie<=0?0:(Le+N)*3/((2*N+Le)/Te+(N+2*Le)/ie),De=ve(ae,me,$-W,U)*U,Ce=ve(me,Me,U,j-B)*U;le.push((2*Y-3*re+1)*q[Z]+(Y-2*re+ce)*De+(-2*Y+3*re)*O[Z]+(Y-re)*Ce)}return le}function T(C,P,k,V,G){let q=x(P,C),$=h(q),O=o(M(q),Math.abs(k-V)+.02,(k+V)*.9995),B=(k*k+O*O-V*V)/(2*k*O),z=Math.sqrt(Math.max(0,1-B*B)),W=h(x(G,$.map(U=>U*E(G,$)))),J=v($.map(U=>U*B),W,z),j=J.map(U=>U*k),ee=$.map(U=>U*O);return[J,h(x(ee,j))]}let w=(C,P,k)=>{let V=[Math.cos(P),k||0,-Math.sin(P)];return h(x(V,C.map(G=>G*E(C,V))))};function p(C,P,k){let V=h(C.sp),G=h(C.ch),q=w(G,C.tw||0,-(C.pdrop||0)*.5),$=y(q,G),O=Math.max(0,k[1]+.25);return v(v(v(v(V.map(B=>B*r.lo),G,r.up),q,(r.sh-O*.022)*P),G,-.034+O*.05+(C.br||0)*.02),$,C[P>0?"gL":"gR"]||0)}function b(C,P){let k=h([Math.cos(C.pt||0),C.pdrop||0,-Math.sin(C.pt||0)]);return v(k.map(V=>V*r.hip*P),h(C.sp),-.03)}function D(C,P,k,V){let G=h(x(k,[P*.15,.35,0])),q=G;for(let $=0;$<4;$++)[G,q]=T(p(C,P,G),k,r.ua,r.fa,V);return[G,q]}function u(C,P,k){if(k<=0)return C;if(k>=1)return P;let V=Object.assign({},C);for(let G in P){let q=C[G],$=P[G];V[G]=Array.isArray($)?Array.isArray(q)?h(S(q,$,k)):$:typeof $=="number"?c(typeof q=="number"?q:$,$,k):$}return V}let g=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,_=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function R(C){let P=C.size||1,k=C.off||[0,0,0],V=C.tip||0,G=C.bank||0,q=Math.atan(C.slope||0),$=C.yaw||0,O=C.at||[0,0,0],B=Math.cos(V),z=Math.sin(V),W=Math.cos(G),J=Math.sin(G),j=Math.cos(q),ee=Math.sin(q),U=Math.cos($),ce=Math.sin($),re=Y=>{let[le,Z,ae]=Y;return[Z,ae]=[Z*B-ae*z,Z*z+ae*B],[le,Z]=[le*W+Z*J,Z*W-le*J],[Z,ae]=[Z*j+ae*ee,ae*j-Z*ee],[le*U+ae*ce,Z,ae*U-le*ce]};return{dir:re,pt:Y=>v(re([(Y[0]+k[0])*P,(Y[1]+k[1])*P,(Y[2]+k[2])*P]),O)}}function I(C,P){let k=a({q:C,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let G in k)V[G]=_.test(G)?P.pt(k[G]):g.test(G)?P.dir(k[G]):k[G];return V}i.TriCore={D:e,TAU:t,L:r,clamp:o,mix:c,ss:l,cyc:d,ease:m,soft:f,add:v,sub:x,dot:E,len:M,norm:h,cross:y,lerp:S,loop:A,reach:T,arm:D,hip:b,shoulder:p,blend:u,frame:R,place:I,joints:a},n&&(yl.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var Z0=wn((N2,_l)=>{(function(i){"use strict";let e=typeof _l<"u"&&_l.exports,t={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(T,w)=>{let p=n[w],b=T.frame*T.frame,D=r[w]?T.muU:T.muL,u=Math.max(.25,T.fat*(1+T.low*s[w]));return[p[0]*b,p[1]*D,p[2]*u,p[3]*(.75+.25*b)]},d=T=>T.reduce((w,p)=>w+p,0),m=T=>T[0]*t.bone+T[1]*t.mus+T[2]*t.fat+T[3]*t.org,f=T=>{T=Object.assign({},a,T);let w={};for(let p in n)w[p]=Math.sqrt(d(l(T,p))/d(n[p]))*(p==="hi"&&T.pel||1);return w},v={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},x={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},E={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},M=[.4151,.5754,.4559,.3612,.4416];function h(T){T=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,T);let w=T.H/c,p={nk:1,tor:T.tor,arm:T.arm,leg:T.leg,shin:T.leg*T.shin},b={},D=[0,0,0,0],u=0,g=0,_=x[T.sex],R=E[T.sex]||M;for(let z in v){let[W,J,j]=v[z],ee=_?_[z]:W,U=J?J.split(" "):null,ce=U?U.map(ae=>l(T,ae)):[[.15,.25,.12,.48]],re=U?U.map(ae=>n[ae]):ce,Y=d(re.map(m)),le=(z==="head"?Math.pow(w,1.05):w*w*w)*p[j]*(z==="trunk"?.6+.4*T.sh:1),Z=o*ee/100*le*d(ce.map(m))/Y;b[z]=Z,u+=Z,[t.bone,t.mus,t.fat,t.org].forEach((ae,me)=>{let Me=o*ee/100*le*d(ce.map(ve=>ve[me]))*ae/Y;D[me]+=Me,me===1&&(z==="thigh"||z==="shank")&&(g+=Me)})}let I=.353*T.leg,C=.415*T.leg*T.shin,P=.101,k=.47*T.tor,V=T.H/100/(1.59+(I+C-.768)+(k-.47)),G=(P+C+I)*V,q=G+k*V,$={head:q+.17*V,trunk:q-R[0]*(k+.03)*V,upperArm:q-(.05+R[1]*.22*T.arm)*V,foreArm:q-(.05+.22*T.arm+R[2]*.215*T.arm)*V,hand:q-(.05+.435*T.arm+.05)*V,thigh:G-R[3]*I*V,shank:(P+C*(1-R[4]))*V,foot:.04},O=0;for(let z in b)O+=b[z]*$[z];let B=g/(.55*w);return{mass:u,height:T.H/100,bmi:u/Math.pow(T.H/100,2),com:O/u,leg:G,radius:.19*w*T.sh,fat:D[2]/u,muscle:D[1]/u,power:B/u,parts:b,tissue:{bone:D[0],muscle:D[1],fat:D[2],other:D[3]}}}let y=h({}).power,S=T=>{let w=h(T);return w.power/=y,w},A={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:f,body:S,MADE:A,DEN:t},e&&(_l.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var $0=wn((k2,Ml)=>{(function(i){"use strict";let e=typeof Ml<"u"&&Ml.exports,t=e?Wr():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=t,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,d={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},m=3.2,f=(S,A)=>S<A?S/A*l:l+(S-A)/(1-A)*(1-l),v=(S,A,T)=>r(d[S],f(s(A),T))[0]/m,x=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function E(S,A,T,w){w=w||{};let p=A.v*(A.size||1),b=A.on&&p>.5?a((p-.5)/1.8):0,D=n(.62+.13*p,.6,1.5)*.92,u=n((w.acc||0)/4,-1,1),g=w.slope||0;for(let[_,R]of[["R",0],["L",.5]]){let I=s(A.ph+R),C=A.sd||.3,P=I>.8||I<.2?D:.55+.45*D,k=S.act[_],V=B=>v(B,I,C)*P,G=Math.cos(t.TAU*(I-.29)),q=-Math.sin(t.TAU*(I-.29)),$=I<C?Math.sin(Math.PI*I/C):0,O=[V("glut")*(1+.4*Math.max(0,u)+2.5*Math.max(0,g)),V("quad")*(1+.35*Math.max(0,-u)+1.5*Math.abs(g)),V("ham")*(1+.3*Math.max(0,u)),V("calf")*(1+.35*Math.max(0,u)+1.8*Math.max(0,g)),V("shin"),V("psoas")*(1+.3*Math.max(0,u)),.12+.38*D*Math.max(0,q-.3*G),.12+.45*D*Math.max(0,-q+.3*G),.28+.18*D*Math.max(0,G),.1+.25*D*Math.max(0,-q),.18+.4*D*$,.15+.35*D*Math.max(0,Math.sin(t.TAU*I))];for(let B=0;B<c;B++){let z=n(O[B],0,1)*b+.04*(1-b);k[B]+=(z-k[B])*(1-Math.exp(-T/(z>k[B]?.02:.045)))}}return S}let M=(S,A)=>{for(let T of["L","R"])for(let w=0;w<c;w++)S.act[T][w]+=(.04-S.act[T][w])*(1-Math.exp(-A/.15))},h=(S,A,T)=>{let w=n(1-Math.abs(S-A)/T,0,1);return w*w*(3-2*w)};function y(S,A,T,w,p,b){let D=Math.abs(S),u=a(w*1.1+.4),g=a(-w*1.1+.4);if(/UpperLeg$/.test(b)&&A<.8){let _=(.868-A)/.353,R=h(_,.55,.52);return u>g?[1,R*u]:[2,R*g]}if(/LowerLeg$/.test(b)){let _=(.515-A)/.415;return g>u*.9?[3,h(_,.3,.42)*g]:[4,h(_,.36,.4)*u]}if(/^hips$|UpperLeg$/.test(b))return w<0?[0,h(A,.865,.11)*g]:[5,h(A,.86,.09)*u*(D>.03?1:.3)];if(/UpperArm$/.test(b)){let _=(D-.109)/.22;return _<.32?[w>0?6:7,h(_,.1,.34)]:p>-.1&&w>-.3?[8,h(_,.62,.38)]:[9,h(_,.58,.42)]}return/Shoulder$/.test(b)?[w>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(b)?w<-.25?[10,h(A,1.12,.2)*g*(D<.11?1:.5)]:D>.055?[11,h(A,1.05,.12)]:[11,.35*h(A,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:o,N:c,EMG:d,at:v,create:x,step:E,rest:M,where:y},e&&(Ml.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var df=wn(($2,El)=>{(function(i){"use strict";let e=typeof El<"u"&&El.exports,t=e?Wr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:d,soft:m,add:f,sub:v,norm:x,lerp:E,reach:M,arm:h}=t,y={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,A=78*n,T=.012,w=.105,p=.336,b=.268,D=.405,u=.575,g=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([Y,le])=>Y/le),_=Y=>Y,R=(Y,le)=>15+18*Math.cos(s*(Y-.75))+(le?le.heel:0),I=(Y,le)=>[0,S*Math.cos(s*Y),S*Math.sin(s*Y)].map((Z,ae)=>Z+le[ae]),C=(Y,le,Z)=>{let ae=le*n,me=[Math.sin(Z)*Math.cos(ae),-Math.sin(ae),Math.cos(Z)*Math.cos(ae)],Me=[0,-Math.cos(ae),-Math.sin(ae)];return[f(f(Y,me,-.098),Me,-(r.ank+T)),me]},P=(Y,le)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(Y[1]-le[1],Y[2]-le[2]),2))/(2*r.thigh*r.shin),-1,1))/n,k={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(Y,le)=>{let Z=ae=>[0,Math.cos(ae*n),Math.sin(ae*n)];Y.sp=Z(le[0]),Y.ch=Z(le[1]),Y.hd=Z(le[2])},G=(()=>{let Y={pt:0,tw:0,pdrop:0};V(Y,k.lo);let le=t.hip(Y,1),Z=.5,ae=1,me=De=>{let Ce=180;for(let Te=0;Te<60;Te++)Ce=Math.min(Ce,P([0,De*Math.sin(A)+le[1],-De*Math.cos(A)+le[2]],C(I(Te/60,[0,0,0]),R(Te/60),0)[0]));return Ce};for(let De=0;De<40;De++){let Ce=(Z+ae)/2;me(Ce)>37?Z=Ce:ae=Ce}let Me=[0,Z*Math.sin(A),-Z*Math.cos(A)],ve=Object.assign({},Y);return V(ve,k.aero),{pel:Me,lo:f(Me,t.shoulder(Y,1,[0,-.6,.8])),aero:f(Me,t.shoulder(ve,1,[0,-.9,.3]))}})();function q(Y,le,Z,ae){let me=(Z+ae)/(r.ua+r.fa),Me=.422*me,ve=-.3*me,De=[.17,Y[1]+ve,Y[2]+Math.sqrt(Me*Me-ve*ve-.03*.03)],Ce=f(le,[-.03,-Z*Math.cos(20*n),Z*Math.sin(20*n)]);return{hood:De,pad:Ce,bar:f(Ce,[-.03,.035,ae*.98])}}let $=Object.assign({crank:S,seat:f(G.pel,[0,-.098,-.015]),foot:w,wheel:p,bb:b},q(G.lo,G.aero,r.ua,r.fa)),O=(Y,le,Z,ae,me)=>{Y.G=Object.assign({},$,q(le,Z,ae,me))},B=(Y,le)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},y,Y),up:0,hover:0,stop:1,on:0,G:$,size:le||1});function z(Y,le,Z){let ae=Math.max(0,le.v||0),me=(Le,N,he)=>m(Y,Le,N,he*1.6,Z);Y.v=ae,Y.w+=ae*Z/p,Y.gt-=Z;let Me=Le=>ae/(s*p*g[Le])*60,ve=78*Y.st.cad*(le.stand>.5?.82:1),De=96*Y.st.cad;Y.gt<=0&&(Me(Y.g)>De&&Y.g<g.length-1?(Y.g++,Y.gt=.45):Me(Y.g)<ve&&Y.g>0&&(Y.g--,Y.gt=.45));let Ce=ae<.35;me("stop",Ce?1:0,.22);let Te=le.coast||le.air||Ce,ie=Te?0:Me(Y.g)/60;if(Te){let Le=Ce?0:.25,N=Ce?1:.5,he=l((Le-Y.ph)/N)*N;Y.cad=Math.min(Y.cad+Z*2,he<.004?0:Math.max(.12,Math.min(1.6,he*5))),Y.ph+=Math.min(he,Y.cad*Z),he<.004&&(Y.cad=0)}else me("cad",ie,.12),Y.ph+=Y.cad*Z;me("lean",a(le.lean||0,0,1),.3),me("hover",le.air?1:0,.1),me("up",a(Math.max(le.stand||0,le.air?.55:0),0,1),.22),me("on",Te?0:1,.2)}let W=Y=>.07*Y.st.sway*c(Y.up)*Y.on*Math.sin(s*Y.ph)+.07*c(Y.stop),J=Y=>b/Y.size;function j(Y){let le=W(Y),Z=Math.cos(le),ae=Math.sin(le),me=J(Y);return Me=>{let ve=Me[0],De=Me[1]+me;return[ve*Z+De*ae,De*Z-ve*ae,Me[2]]}}function ee(Y){let le=Y.G,Z=c(Y.up),ae=c(Y.lean)*(1-Z),me=c(Y.stop),Me=c(Y.hover),ve={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(Y.w*.05),pt:0,tw:0,gL:0,gR:0},De=Y.ph,Ce=Math.sin(s*De),Te=Y.on,ie=Y.st,Le=Ge=>o(o(o(k.lo[Ge],k.aero[Ge],ae),k.up[Ge],Z),[16,24,4][Ge],me)+(Ge===2?ie.head:0)+(Ge<2?6*Me:0);V(ve,[Le(0)+Z*Te*2*Math.cos(s*2*De),Le(1),Le(2)]),ve.pt=.035*Te*(1+Z)*Math.cos(s*De),ve.tw=-.03*Te*(1+1.6*Z)*Math.cos(s*De),ve.pdrop=.03*Te*Ce*(1+Z);let N=J(Y),he=f(G.pel,[0,N,0]),Fe=[0,N+G.pel[1]+.02+.022*Math.cos(s*2*(De-.14))*Te-.05*Me,o(-.06,-.12,Me)],ke=[.03,.845,.03],xe=E(E(he,Fe,Z),ke,me);xe[0]+=-.028*Z*Te*Ce,Y.pel=xe;let st=j(Y),Ye=Ge=>v(st(Ge),xe);for(let[Ge,H,L]of[["R",-1,0],["L",1,.5]]){let se=l(De+L),Ee=H*.06,ye=o(R(se,ie),14,1-Te)+7*Z*Te+Me*4,Be=Ye(f(I(se,[0,0,0]),[H*w,0,0])),[K,Q]=C(Be,ye,Ee);if(H>0&&me>0){let[Se,be]=C([.2-xe[0],T*0-xe[1],.1-xe[2]],2,.16);K=E(K,Se,me),K[1]+=.1*Math.sin(Math.PI*me),Q=x(E(Q,be,me))}let[oe,_e]=M(t.hip(ve,H),K,r.thigh,r.shin,[H*(.05+ie.knee)+H*.03*Z,.35,1]);ve["t"+Ge]=oe,ve["s"+Ge]=_e,ve["d"+Ge]=Q,ve["e"+Ge]=Q,ve["p"+Ge]=0,ve["y"+Ge]=Ee;let Re=E(le.hood,le.bar,ae);Re[1]+=.05*Math.sin(Math.PI*ae),Y.hand=Re;let X=Ye([H*Re[0],Re[1],Re[2]]),de=E([H*.75,-1,-.3],[H*.35,-1,.1],ae);[ve["a"+Ge],ve["f"+Ge]]=h(ve,H,X,de)}return ve.lo=-xe[1],ve}let U=(Y,le,Z)=>t.frame({size:le.unit?1:Y.size,off:Z,bank:le.bank,slope:le.slope,yaw:le.yaw,at:le.at}),ce=(Y,le,Z)=>t.place(le,U(Y,Z,Y.pel||f(G.pel,[0,J(Y),0])));function re(Y,le){let Z=Y.G,ae=j(Y),me=U(Y,le),Me=Y.size,ve=(N,he,Fe)=>me.pt(ae([N,he,Fe])),De=p/Me,Ce=De-b/Me,Te={size:Me,radius:p,spin:Y.w},ie=Z.hood[2]-.115,Le=Z.hood[1]-.045;Te.bb=ve(0,0,0),Te.rear=ve(0,Ce,-D),Te.front=ve(0,Ce,Math.max(u,(p+.27)/Me)),Te.seat=ve(0,Z.seat[1],Z.seat[2]),Te.nose=ve(0,Z.seat[1]-.005,Z.seat[2]+.16),Te.tail=ve(0,Z.seat[1]+.012,Z.seat[2]-.1),Te.tailL=ve(.068,Z.seat[1]+.01,Z.seat[2]-.085),Te.tailR=ve(-.068,Z.seat[1]+.01,Z.seat[2]-.085),Te.seatTop=ve(0,Z.seat[1]*.8,Z.seat[2]*.8),Te.headTop=ve(0,Le-.05,ie-.075),Te.headLow=ve(0,Le-.17,ie-.035),Te.stem=ve(0,Le,ie);for(let[N,he]of[["L",1],["R",-1]]){let Fe=Y.hand||Z.hood;Te["wrist"+N]=ve(he*Fe[0],Fe[1],Fe[2]),Te["bar"+N]=ve(he*Z.hood[0],Le,ie),Te["hood"+N]=ve(he*Z.hood[0],Z.hood[1]-.02,Z.hood[2]+.02),Te["lever"+N]=ve(he*Z.hood[0],Z.hood[1]+.045,Z.hood[2]+.075),Te["drop1"+N]=ve(he*Z.hood[0],Z.hood[1]-.12,Z.hood[2]-.005),Te["drop2"+N]=ve(he*Z.hood[0],Z.hood[1]-.145,Z.hood[2]-.12),Te["pad"+N]=ve(he*Z.pad[0],Z.pad[1]-.035,Z.pad[2]),Te["aero"+N]=ve(he*Z.bar[0],Z.bar[1]-.03,Z.bar[2]+.03),Te["tip"+N]=ve(he*Z.bar[0],Z.bar[1]+.03,Z.bar[2]+.1);let ke=Y.ph+(he>0?.5:0),xe=I(ke,[0,0,0]);Te["arm"+N]=ve(he*.055,xe[1],xe[2]),Te["ped"+N]=ve(he*w,xe[1],xe[2]),Te["pedal"+N]=ve(he*(w+.045),xe[1],xe[2]),Te["bb"+N]=ve(he*.055,0,0)}return Te.dir=N=>me.dir(((he,Fe,ke)=>[N[0]*Fe+N[1]*ke,N[1]*Fe-N[0]*ke,N[2]])(0,Math.cos(W(Y)),Math.sin(W(Y)))),Te}i.TriBike={create:B,step:z,pose:ee,body:ce,parts:re,GEOM:$,tune:O,TRUNK:k,STYLE:y,GEAR:g,pitch:R,bend:P,tilt:W},e&&(El.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var pf=wn((ew,Rl)=>{(function(i){"use strict";let e=typeof Rl<"u"&&Rl.exports,t=e?Wr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:d,soft:m,add:f,norm:v,loop:x,arm:E,blend:M}=t,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},y=.13,S=O=>O<1.3?o(.4,.61,a((O-.7)/.6,0,1)):.61+(O-1.3)*.596,A=(O,B)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:B||1,st:Object.assign({},h,O)}),T=O=>{O.one||(O.one=1)};function w(O,B,z){let W=Math.max(0,B.v||0)/O.size,J=O.ph;m(O,"v",W,.6,z),m(O,"un",a(B.under||0,0,1),.6,z),m(O,"sp",O.v>.25||B.push>.05||O.one?1:0,.75,z),O.hit="",m(O,"push",B.push==null?a(O.v/1.3,0,1):a(B.push,0,1),.45,z),O.ph+=S(O.v)*O.st.rate*z,O.fp+=z*.55,Math.floor(O.ph)!==Math.floor(J)&&(O.hit="left",O.n++),Math.floor(O.ph+.5)!==Math.floor(J+.5)&&(O.hit="right",O.n++);let j=O.push>.08||O.one,ee=O.up;if((j||l(O.up)>.22)&&(O.up+=z*o(.42,.72,O.push)),Math.floor(O.up)!==Math.floor(ee)&&(O.one=0,j||(O.up=Math.floor(O.up))),O.kp+=O.un<.5?(O.ph-J)*3:z*o(1.1,2.1,O.push),O.un<.5){let U=O.ph*3-O.kp;O.kp+=(U-Math.round(U))*d(z,.4)}}let p=(r.ua+r.fa)/.475,b=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],D=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],u=[.785,1],g=.875,_=(O,B)=>O<B?O/B*.43:.43+(O-B)/(1-B)*.57,R=(O,B)=>O<.43?O/.43*B:B+(O-.43)/.57*(1-B),I=O=>a(.43-a((O.v-1.3)/.52,0,1)*.13+O.st.glide,.25,.55);function C(O,B,z,W,J,j){for(let[ee,U,ce]of[["L",1,0],["R",-1,.5]]){let re=s*(B+ce),Y=(j||0)+z*Math.sin(re),le=Math.pow(.5+.5*Math.cos(re+.35),1.4),Z=4+W*le,ae=Y-Z,me=24+11*Math.cos(re),Me=J*.6,ve=(De,Ce)=>[U*De+Math.sin(Me)*Math.sin(Ce*n),-Math.cos(Ce*n),Math.cos(Me)*Math.sin(Ce*n)];O["t"+ee]=v(ve(-.045,Y)),O["s"+ee]=v(ve(-.03,ae)),O["d"+ee]=v(ve(-.1,ae+me)),O["e"+ee]=v(ve(-.1,ae+me-6)),O["p"+ee]=0,O["y"+ee]=0}}let P=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function k(O,B){let z=O.st,W=P(),J=I(O),j=R(g,J),ee=a((O.v-.7)/1.1,0,1),U=l(O.ph),ce=0,re=Math.floor(O.ph);if(z.breath)for(let[Me,ve]of[[1,0],[-1,.5]]){let De=O.ph+ve,Ce=Math.floor(De-j+.5),Te=Ce*2+(Me<0?-1:0),ie=z.breath===2?Me===z.side:(Te%z.breath+z.breath)%z.breath===0,Le=De-Ce-j+.085;ie&&(ce+=Me*(1-c((Math.abs(Le)-.055)/.135)))}O.br=Math.abs(ce);let Y=(52+9*Math.abs(ce))*z.roll,le=Math.cos(s*(U-j));W.tw=Y*n*le,W.pt=25*n*z.roll*Math.cos(s*(U-j-.03)),W.hy=ce*88*n,W.br=O.br*.6;let Z=B.sight||0,ae=-12-z.head-48*Z,me=-4-10*Z;W.sp=[0,1,0],W.ch=[0,Math.cos(me*n),Math.sin(me*n)],W.hd=v([ce*.03,Math.cos(ae*n*(1-.6*O.br)),Math.sin(ae*n*(1-.6*O.br))]);for(let[Me,ve,De]of[["L",1,0],["R",-1,.5]]){let Ce=_(l(U+De),J),[Te,ie,Le,N,he,Fe]=x(b,Ce),ke=t.shoulder(W,ve,[0,o(-.9,.7,c((ie+.45)/.9)),0]),xe=Ce>.4&&Ce<.7?1-Math.abs(Ce-.55)/.15:0;W["g"+Me]=0,[W["a"+Me],W["f"+Me]]=E(W,ve,f(ke,[ve*Te,ie,Le].map(st=>st*p)),[ve*N*o(1,z.elbow,xe),he,Fe])}return C(W,O.kp+.12,o(6,10,ee)*z.kick,o(17,30,ee)*z.kick,W.pt,11),W}function V(O){let B=P(),z=l(O.up),W=Math.sin(s*(z-.42))*o(2,5,O.push),J=-6-16*c((z-.45)/.2)*(1-c((z-.8)/.18));B.sp=[0,Math.cos(W*.6*n),Math.sin(W*.6*n)],B.ch=[0,Math.cos(-W*n),Math.sin(-W*n)],B.hd=[0,Math.cos(J*n),Math.sin(J*n)],B.pt=.05*Math.sin(s*O.kp);for(let[j,ee]of[["L",1],["R",-1]]){let[U,ce,re,Y,le,Z]=x(D,z),ae=t.shoulder(B,ee,[0,o(-.9,.9,c((ce+.45)/.9)),0]);B["g"+j]=0,[B["a"+j],B["f"+j]]=E(B,ee,f(ae,[ee*U,ce,re].map(me=>me*p)),[ee*Y,le,Z])}return C(B,O.kp,o(7,14,O.push)*O.st.kick,o(22,46,O.push)*O.st.kick,0,1),B}function G(O){let B=P(),z=O.fp,W=Math.sin(s*z*.4);B.sp=[0,Math.cos(5*n),Math.sin(5*n)],B.ch=[.02*W,Math.cos(3*n),Math.sin(3*n)],B.hd=[0,1,-.03],B.br=.3*W,B.tw=.05*W;for(let[J,j,ee]of[["L",1,0],["R",-1,.08]]){let U=s*(z+ee),ce=t.shoulder(B,j,[0,-.5,0]);B["g"+J]=0,[B["a"+J],B["f"+J]]=E(B,j,f(ce,[j*(.19+.11*Math.sin(U)),-.2+.035*Math.cos(U),.27-.06*Math.sin(U)]),[j*.8,-.6,-.4])}for(let[J,j,ee]of[["L",1,0],["R",-1,.5]]){let U=s*(z*.9+ee),ce=34+17*Math.sin(U),re=50+24*Math.cos(U-.3),Y=(le,Z)=>v([j*le,-Math.cos(Z*n),Math.sin(Z*n)]);B["t"+J]=Y(.14,ce),B["s"+J]=Y(.02,ce-re),B["d"+J]=Y(.05,ce-re+42+10*Math.sin(U)),B["e"+J]=B["d"+J],B["p"+J]=0,B["y"+J]=0}return B}function q(O,B){B=B||{};let z=c(O.sp),W=c(O.un),J=null;if(z>0&&W<1&&(J=k(O,B)),z>0&&W>0){let j=V(O);J=J?M(J,j,W):j}if(z<1){let j=G(O);J=J?M(j,J,z):j}return J.lay=z,J}function $(O,B,z){let W=B.lay==null?1:B.lay,J=c(O.un),j=o(82*n,o(6.5*n,0,J)+(z.pitch||0),W),ee=z.at||[0,0,0],U=z.unit?1:O.size,ce=.008*Math.sin(s*2*O.ph)*W*(1-J),re=(o(-.62,-y,W)+ce)*U*(1-J)+.015*Math.sin(s*O.fp*.4)*(1-W);return t.place(B,t.frame({size:U,tip:Math.PI/2-j,yaw:z.yaw,bank:z.bank,at:[ee[0],ee[1]+re,ee[2]]}))}i.TriSwim={create:A,step:w,pose:q,body:$,pull:T,rate:S,glide:I,crawl:k,STYLE:h,DEEP:y,REC:u,warp:_,unwarp:R},e&&(Rl.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var wu=0,_c=1,Su=2;var Cr=1,Au=2,zs=3,Ii=0,It=1,Pt=2,Zi=0,Hs=1,Mc=2,bc=3,wc=4,lo=5;var $i=100,Tu=101,Eu=102,Ru=103,Cu=104,co=200,ho=201,Lu=202,Iu=203,Sc=204,Ac=205,uo=206,fo=207,Pu=208,Du=209,Fu=210,Bu=211,Nu=212,ku=213,Uu=214,Ia=0,Pa=1,Da=2,Is=3,Ps=4,Fa=5,Ds=6,Ba=7,Tc=0,Ou=1,zu=2,Jn=0,Ec=1,Rc=2,Cc=3,Lc=4,Ic=5,Pc=6,Dc=7;var Fc=300,fi=301,Pi=302,Lr=303,Ir=304,Na=1e3,Yn=1001,ka=1002,At=1003,po=1004;var Bc=1005;var en=1006,Hu=1007;var di=1008;var gn=1009,Nc=1010,kc=1011,Gs=1012,mo=1013,kn=1014,sn=1015,Un=1016,go=1017,vo=1018,es=1020,Uc=35902,Oc=35899,zc=1021,Hc=1022,vn=1023,Qn=1026,Kn=1027,Gc=1028,xo=1029,Di=1030,yo=1031;var _o=1033,Pr=33776,Dr=33777,Fr=33778,Br=33779,Mo=35840,bo=35841,wo=35842,So=35843,Ao=36196,To=37492,Eo=37496,Ro=37488,Co=37489,Nr=37490,Lo=37491,Io=37808,Po=37809,Do=37810,Fo=37811,Bo=37812,No=37813,ko=37814,Uo=37815,Oo=37816,zo=37817,Ho=37818,Go=37819,Vo=37820,Wo=37821,Xo=36492,Yo=36494,qo=36495,Qo=36283,jo=36284,kr=36285,Jo=36286;var cr=2300,Ua=2301,Ca=2302,pc=2303,mc=2400,gc=2401,vc=2402;var Gu=3200;var Vc=0,Vu=1,xn="",Zt="srgb",hr="srgb-linear",ur="linear",_t="srgb";var La=7680;var Wu=519,Xu=512,Yu=513,qu=514,Wc=515,Qu=516,ju=517,Xc=518,Yc=519,Ju=35044,qc=35048;var Qc="300 es",Tn=2e3,fr=2001;function Nd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kd.Float16Array=Float16Array);function Ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=dr("canvas");return i.style.display="block",i}var $h={},Fs=null;function jc(...i){let e="THREE."+i.shift();Fs?Fs("log",e,...i):console.log(e,...i)}function Zu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Zu(i);let e="THREE."+i.shift();if(Fs)Fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Zu(i);let e="THREE."+i.shift();if(Fs)Fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qn(...i){let e=i.join(" ");e in $h||($h[e]=!0,nt(...i))}function $u(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var e0={[Ia]:Ia,[Da]:Ds,[Ps]:Ps,[Is]:Fa,[Pa]:Pa,[Ds]:Da,[Ba]:Ba,[Fa]:Is},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,Oa=180/Math.PI;function Ur(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Od(i,e){return(i%e+e)%e}function Yl(i,e,t){return(1-t)*i+t*e}function Ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var th=class th{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};th.prototype.isVector2=!0;var it=th,En=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],m=n[s+3],f=r[a+0],v=r[a+1],x=r[a+2],E=r[a+3];if(m!==E||c!==f||l!==v||d!==x){let M=c*f+l*v+d*x+m*E;M<0&&(f=-f,v=-v,x=-x,E=-E,M=-M);let h=1-o;if(M<.9995){let y=Math.acos(M),S=Math.sin(y);h=Math.sin(h*y)/S,o=Math.sin(o*y)/S,c=c*h+f*o,l=l*h+v*o,d=d*h+x*o,m=m*h+E*o}else{c=c*h+f*o,l=l*h+v*o,d=d*h+x*o,m=m*h+E*o;let y=1/Math.sqrt(c*c+l*l+d*d+m*m);c*=y,l*=y,d*=y,m*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],m=r[a],f=r[a+1],v=r[a+2],x=r[a+3];return e[t]=o*x+d*m+c*v-l*f,e[t+1]=c*x+d*f+l*m-o*v,e[t+2]=l*x+d*v+o*f-c*m,e[t+3]=d*x-o*m-c*f-l*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),m=o(r/2),f=c(n/2),v=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*d*m+l*v*x,this._y=l*v*m-f*d*x,this._z=l*d*x+f*v*m,this._w=l*d*m-f*v*x;break;case"YXZ":this._x=f*d*m+l*v*x,this._y=l*v*m-f*d*x,this._z=l*d*x-f*v*m,this._w=l*d*m+f*v*x;break;case"ZXY":this._x=f*d*m-l*v*x,this._y=l*v*m+f*d*x,this._z=l*d*x+f*v*m,this._w=l*d*m-f*v*x;break;case"ZYX":this._x=f*d*m-l*v*x,this._y=l*v*m+f*d*x,this._z=l*d*x-f*v*m,this._w=l*d*m+f*v*x;break;case"YZX":this._x=f*d*m+l*v*x,this._y=l*v*m+f*d*x,this._z=l*d*x-f*v*m,this._w=l*d*m-f*v*x;break;case"XZY":this._x=f*d*m-l*v*x,this._y=l*v*m-f*d*x,this._z=l*d*x+f*v*m,this._w=l*d*m+f*v*x;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],m=t[10],f=n+o+m;if(f>0){let v=.5/Math.sqrt(f+1);this._w=.25/v,this._x=(d-c)*v,this._y=(r-l)*v,this._z=(a-s)*v}else if(n>o&&n>m){let v=2*Math.sqrt(1+n-o-m);this._w=(d-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+l)/v}else if(o>m){let v=2*Math.sqrt(1+o-n-m);this._w=(r-l)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+d)/v}else{let v=2*Math.sqrt(1+m-n-o);this._w=(a-s)/v,this._x=(r+l)/v,this._y=(c+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nh=class nh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+c*l+a*m-o*d,this.y=n+c*d+o*l-r*m,this.z=s+c*m+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nh.prototype.isVector3=!0;var ne=nh,ql=new ne,eu=new En,ih=class ih{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],m=n[7],f=n[2],v=n[5],x=n[8],E=s[0],M=s[3],h=s[6],y=s[1],S=s[4],A=s[7],T=s[2],w=s[5],p=s[8];return r[0]=a*E+o*y+c*T,r[3]=a*M+o*S+c*w,r[6]=a*h+o*A+c*p,r[1]=l*E+d*y+m*T,r[4]=l*M+d*S+m*w,r[7]=l*h+d*A+m*p,r[2]=f*E+v*y+x*T,r[5]=f*M+v*S+x*w,r[8]=f*h+v*A+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],m=d*a-o*l,f=o*c-d*r,v=l*r-a*c,x=t*m+n*f+s*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=m*E,e[1]=(s*l-d*n)*E,e[2]=(o*n-s*a)*E,e[3]=f*E,e[4]=(d*t-s*c)*E,e[5]=(s*r-o*t)*E,e[6]=v*E,e[7]=(n*c-l*t)*E,e[8]=(a*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ih.prototype.isMatrix3=!0;var at=ih,Ql=new at,tu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xn?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:ur,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var pt=Gd();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=dr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vd=0,Bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jl(s[a].image)):r.push(jl(s[a]))}else r=jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Wd=0,Jl=new ne,Vt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=en,a=di,o=vn,c=gn,l=i.DEFAULT_ANISOTROPY,d=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ur(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Fc;Vt.DEFAULT_ANISOTROPY=1;var sh=class sh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],m=c[8],f=c[1],v=c[5],x=c[9],E=c[2],M=c[6],h=c[10];if(Math.abs(d-f)<.01&&Math.abs(m-E)<.01&&Math.abs(x-M)<.01){if(Math.abs(d+f)<.1&&Math.abs(m+E)<.1&&Math.abs(x+M)<.1&&Math.abs(l+v+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,A=(v+1)/2,T=(h+1)/2,w=(d+f)/4,p=(m+E)/4,b=(x+M)/4;return S>A&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=p/n):A>T?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=w/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=p/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((M-x)*(M-x)+(m-E)*(m-E)+(f-d)*(f-d));return Math.abs(y)<.001&&(y=1),this.x=(M-x)/y,this.y=(m-E)/y,this.z=(f-d)/y,this.w=Math.acos((l+v+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sh.prototype.isVector4=!0;var qe=sh,Ha=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var oo=class oo{constructor(e,t,n,s,r,a,o,c,l,d,m,f,v,x,E,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,m,f,v,x,E,M)}set(e,t,n,s,r,a,o,c,l,d,m,f,v,x,E,M){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=m,h[14]=f,h[3]=v,h[7]=x,h[11]=E,h[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let f=a*d,v=a*m,x=o*d,E=o*m;t[0]=c*d,t[4]=-c*m,t[8]=l,t[1]=v+x*l,t[5]=f-E*l,t[9]=-o*c,t[2]=E-f*l,t[6]=x+v*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*d,v=c*m,x=l*d,E=l*m;t[0]=f+E*o,t[4]=x*o-v,t[8]=a*l,t[1]=a*m,t[5]=a*d,t[9]=-o,t[2]=v*o-x,t[6]=E+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*d,v=c*m,x=l*d,E=l*m;t[0]=f-E*o,t[4]=-a*m,t[8]=x+v*o,t[1]=v+x*o,t[5]=a*d,t[9]=E-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*d,v=a*m,x=o*d,E=o*m;t[0]=c*d,t[4]=x*l-v,t[8]=f*l+E,t[1]=c*m,t[5]=E*l+f,t[9]=v*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,v=a*l,x=o*c,E=o*l;t[0]=c*d,t[4]=E-f*m,t[8]=x*m+v,t[1]=m,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=v*m+x,t[10]=f-E*m}else if(e.order==="XZY"){let f=a*c,v=a*l,x=o*c,E=o*l;t[0]=c*d,t[4]=-m,t[8]=l*d,t[1]=f*m+E,t[5]=a*d,t[9]=v*m-x,t[2]=x*m-v,t[6]=o*d,t[10]=E*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xd,e,Yd)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Mi.crossVectors(n,un),Mi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Mi.crossVectors(n,un)),Mi.normalize(),sa.crossVectors(un,Mi),s[0]=Mi.x,s[4]=sa.x,s[8]=un.x,s[1]=Mi.y,s[5]=sa.y,s[9]=un.y,s[2]=Mi.z,s[6]=sa.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],m=n[5],f=n[9],v=n[13],x=n[2],E=n[6],M=n[10],h=n[14],y=n[3],S=n[7],A=n[11],T=n[15],w=s[0],p=s[4],b=s[8],D=s[12],u=s[1],g=s[5],_=s[9],R=s[13],I=s[2],C=s[6],P=s[10],k=s[14],V=s[3],G=s[7],q=s[11],$=s[15];return r[0]=a*w+o*u+c*I+l*V,r[4]=a*p+o*g+c*C+l*G,r[8]=a*b+o*_+c*P+l*q,r[12]=a*D+o*R+c*k+l*$,r[1]=d*w+m*u+f*I+v*V,r[5]=d*p+m*g+f*C+v*G,r[9]=d*b+m*_+f*P+v*q,r[13]=d*D+m*R+f*k+v*$,r[2]=x*w+E*u+M*I+h*V,r[6]=x*p+E*g+M*C+h*G,r[10]=x*b+E*_+M*P+h*q,r[14]=x*D+E*R+M*k+h*$,r[3]=y*w+S*u+A*I+T*V,r[7]=y*p+S*g+A*C+T*G,r[11]=y*b+S*_+A*P+T*q,r[15]=y*D+S*R+A*k+T*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],m=e[6],f=e[10],v=e[14],x=e[3],E=e[7],M=e[11],h=e[15],y=c*v-l*f,S=o*v-l*m,A=o*f-c*m,T=a*v-l*d,w=a*f-c*d,p=a*m-o*d;return t*(E*y-M*S+h*A)-n*(x*y-M*T+h*w)+s*(x*S-E*T+h*p)-r*(x*A-E*w+M*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],m=e[9],f=e[10],v=e[11],x=e[12],E=e[13],M=e[14],h=e[15],y=t*o-n*a,S=t*c-s*a,A=t*l-r*a,T=n*c-s*o,w=n*l-r*o,p=s*l-r*c,b=d*E-m*x,D=d*M-f*x,u=d*h-v*x,g=m*M-f*E,_=m*h-v*E,R=f*h-v*M,I=y*R-S*_+A*g+T*u-w*D+p*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/I;return e[0]=(o*R-c*_+l*g)*C,e[1]=(s*_-n*R-r*g)*C,e[2]=(E*p-M*w+h*T)*C,e[3]=(f*w-m*p-v*T)*C,e[4]=(c*u-a*R-l*D)*C,e[5]=(t*R-s*u+r*D)*C,e[6]=(M*A-x*p-h*S)*C,e[7]=(d*p-f*A+v*S)*C,e[8]=(a*_-o*u+l*b)*C,e[9]=(n*u-t*_-r*b)*C,e[10]=(x*w-E*A+h*y)*C,e[11]=(m*A-d*w-v*y)*C,e[12]=(o*D-a*g-c*b)*C,e[13]=(t*g-n*D+s*b)*C,e[14]=(E*S-x*T-M*y)*C,e[15]=(d*T-m*S+f*y)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,m=o+o,f=r*l,v=r*d,x=r*m,E=a*d,M=a*m,h=o*m,y=c*l,S=c*d,A=c*m,T=n.x,w=n.y,p=n.z;return s[0]=(1-(E+h))*T,s[1]=(v+A)*T,s[2]=(x-S)*T,s[3]=0,s[4]=(v-A)*w,s[5]=(1-(f+h))*w,s[6]=(M+y)*w,s[7]=0,s[8]=(x+S)*p,s[9]=(M-y)*p,s[10]=(1-(f+E))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),c=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let l=1/a,d=1/o,m=1/c;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=m,Pn.elements[9]*=m,Pn.elements[10]*=m,t.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Tn,c=!1){let l=this.elements,d=2*r/(t-e),m=2*r/(n-s),f=(t+e)/(t-e),v=(n+s)/(n-s),x,E;if(c)x=r/(a-r),E=a*r/(a-r);else if(o===Tn)x=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===fr)x=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=m,l[9]=v,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=E,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,c=!1){let l=this.elements,d=2/(t-e),m=2/(n-s),f=-(t+e)/(t-e),v=-(n+s)/(n-s),x,E;if(c)x=1/(a-r),E=a/(a-r);else if(o===Tn)x=-2/(a-r),E=-(a+r)/(a-r);else if(o===fr)x=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=m,l[9]=0,l[13]=v,l[2]=0,l[6]=0,l[10]=x,l[14]=E,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};oo.prototype.isMatrix4=!0;var Mt=oo,xs=new ne,Pn=new Mt,Xd=new ne(0,0,0),Yd=new ne(1,1,1),Mi=new ne,sa=new ne,un=new ne,iu=new Mt,su=new En,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],m=s[2],f=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return su.setFromEuler(this),this.setFromQuaternion(su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qd=0,ru=new ne,ys=new En,ri=new Mt,ra=new ne,rr=new ne,Qd=new ne,jd=new En,au=new ne(1,0,0),ou=new ne(0,1,0),lu=new ne(0,0,1),cu={type:"added"},Jd={type:"removed"},_s={type:"childadded",child:null},Kl={type:"childremoved",child:null},Zl=!0,$l=!0,pn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new Ai,n=new En,s=new ne(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new at}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(au,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(au,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(rr,ra,this.up):ri.lookAt(ra,rr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ri),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),_s.child=e,this.dispatchEvent(_s),_s.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let m=c[l];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),m=a(e.shapes),f=a(e.skeletons),v=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=e}};pn.DEFAULT_UP=new ne(0,1,0);var tn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let E of e.hand.values()){let M=t.getJointPose(E,n),h=this._getHandJoint(l,E);M!==null&&(h.matrix.fromArray(M.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=M.radius),h.visible=M!==null}let d=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],f=d.position.distanceTo(m.position),v=.02,x=.005;l.inputState.pinching&&f>v+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=v-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Od(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ec(a,r,e+1/3),this.g=ec(a,r,e),this.b=ec(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=t0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return pt.workingToColorSpace(Qt.copy(this),e),Math.round(mt(Qt.r*255,0,255))*65536+Math.round(mt(Qt.g*255,0,255))*256+Math.round(mt(Qt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=d<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Zt){pt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Xi),Dn.s===0&&(Dn.h=Xi.h),Xi.s===0&&(Xi.h=Dn.h);let n=Yl(Dn.h,Xi.h,t),s=Yl(Dn.s,Xi.s,t),r=Yl(Dn.l,Xi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new lt;lt.NAMES=t0;var gr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new ne,ai=new ne,tc=new ne,oi=new ne,Ms=new ne,bs=new ne,hu=new ne,nc=new ne,ic=new ne,sc=new ne,rc=new qe,ac=new qe,oc=new qe,vr=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ai.subVectors(n,t),tc.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ai),c=Fn.dot(tc),l=ai.dot(ai),d=ai.dot(tc),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,v=(l*c-o*d)*f,x=(a*d-o*c)*f;return r.set(1-v-x,x,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(o,oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rc,r.x),a.addScaledVector(ac,r.y),a.addScaledVector(oc,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ai.subVectors(e,t),Fn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),bs.subVectors(r,n),nc.subVectors(e,n);let c=Ms.dot(nc),l=bs.dot(nc);if(c<=0&&l<=0)return t.copy(n);ic.subVectors(e,s);let d=Ms.dot(ic),m=bs.dot(ic);if(d>=0&&m<=d)return t.copy(s);let f=c*m-d*l;if(f<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Ms,a);sc.subVectors(e,r);let v=Ms.dot(sc),x=bs.dot(sc);if(x>=0&&v<=x)return t.copy(r);let E=v*l-c*x;if(E<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(bs,o);let M=d*x-v*m;if(M<=0&&m-d>=0&&v-x>=0)return hu.subVectors(r,s),o=(m-d)/(m-d+(v-x)),t.copy(s).addScaledVector(hu,o);let h=1/(M+E+f);return a=E*h,o=f*h,t.copy(n).addScaledVector(Ms,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ar),oa.subVectors(this.max,ar),ws.subVectors(e.a,ar),Ss.subVectors(e.b,ar),As.subVectors(e.c,ar),!lc(Zd,ws,Ss,As,oa)))return!1;bi.subVectors(Ss,ws),wi.subVectors(As,Ss),Yi.subVectors(ws,As);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Yi.z,Yi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Yi.z,0,-Yi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Yi.y,Yi.x,0];return lc(t,ws,Ss,As,oa)?(la.crossVectors(bi,wi),t=[la.x,la.y,la.z],lc(t,ws,Ss,As,oa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Bn=new ne,aa=new Ti,ws=new ne,Ss=new ne,As=new ne,bi=new ne,wi=new ne,Yi=new ne,ar=new ne,oa=new ne,la=new ne,qi=new ne,Zd=[1,0,0,0,1,0,0,0,1];function lc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=e.dot(qi),l=t.dot(qi),d=n.dot(qi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Bt=new ne,ca=new it,$d=0,Rt=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$d++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ju,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?Jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.array)}};var xr=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nn=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ep=new Ti,or=new ne,cc=new ne,ks=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ep.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(cc)),this.expandByPoint(or.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tp=0,An=new Mt,hc=new pn,Ts=new ne,fn=new Ti,lr=new Ti,Wn=new ne,ha=new ne,ua=new ne,Wt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nd(e)?yr:xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,fn.min),ua.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(ha.addVectors(fn.min,lr.min),ua.addVectors(fn.max,lr.max),fn.expandByPoint(ha),fn.expandByPoint(ua)):(fn.expandByPoint(lr.min),fn.expandByPoint(lr.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Wn.fromBufferAttribute(o,l),c&&(Ts.fromBufferAttribute(e,l),Wn.add(Ts)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new ne,c[D]=new ne;let d=new ne,m=new ne,f=new ne,v=new it,x=new it,E=new it,M=new ne,h=new ne;function y(D,u,g){l[D]=l[u]=l[g]=1,d.fromBufferAttribute(n,D),m.fromBufferAttribute(n,u),f.fromBufferAttribute(n,g),v.fromBufferAttribute(r,D),x.fromBufferAttribute(r,u),E.fromBufferAttribute(r,g),m.sub(d),f.sub(d),x.sub(v),E.sub(v);let _=1/(x.x*E.y-E.x*x.y);isFinite(_)&&(M.copy(m).multiplyScalar(E.y).addScaledVector(f,-x.y).multiplyScalar(_),h.copy(f).multiplyScalar(x.x).addScaledVector(m,-E.x).multiplyScalar(_),o[D].add(M),o[u].add(M),o[g].add(M),c[D].add(h),c[u].add(h),c[g].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let D=0,u=S.length;D<u;++D){let g=S[D],_=g.start,R=g.count;for(let I=_,C=Math.min(e.count,_+R);I<C;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let A=new ne,T=new ne,w=new ne,p=new ne;function b(D){w.fromBufferAttribute(s,D),p.copy(w);let u=o[D];A.copy(u),A.sub(w.multiplyScalar(w.dot(u))).normalize(),A.lengthSq()===0&&(Math.abs(p.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(p,A).normalize()),T.crossVectors(p,u);let _=T.dot(c[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,_)}for(let D=0,u=n.count;D<u;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,v=n.count;f<v;f++)n.setXYZ(f,0,0,0);let s=new ne,r=new ne,a=new ne,o=new ne,c=new ne,l=new ne,d=new ne,m=new ne;if(e)for(let f=0,v=e.count;f<v;f+=3){let x=e.getX(f+0),E=e.getX(f+1),M=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,M),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,E),l.fromBufferAttribute(n,M),o.add(d),c.add(d),l.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(M,l.x,l.y,l.z)}else for(let f=0,v=t.count;f<v;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,m=o.normalized,f=new l.constructor(c.length*d),v=0,x=0;for(let E=0,M=c.length;E<M;E++){o.isInterleavedBufferAttribute?v=c[E]*o.data.stride+o.offset:v=c[E]*d;for(let h=0;h<d;h++)f[x++]=l[v++]}return new Rt(f,d,m)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,m=l.length;d<m;d++){let f=l[d],v=e(f,n);c.push(v)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let m=0,f=l.length;m<f;m++){let v=l[m];d.push(v.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],m=r[l];for(let f=0,v=m.length;f<v;f++)d.push(m[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uc=new ne,np=new ne,ip=new at,Nn=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uc.subVectors(n,t).cross(np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ip.getNormalMatrix(e),s=this.coplanarPoint(uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sp=0,Ji=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Hs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Ac,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new ne,fc=new ne,fa=new ne,da=new ne,Va=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fc.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),da.copy(this.origin).sub(fc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=da.dot(this.direction),c=-da.dot(fa),l=da.lengthSq(),d=Math.abs(1-a*a),m,f,v,x;if(d>0)if(m=a*c-o,f=a*o-c,x=r*d,m>=0)if(f>=-x)if(f<=x){let E=1/d;m*=E,f*=E,v=m*(m+a*f+2*o)+f*(a*m+f+2*c)+l}else f=r,m=Math.max(0,-(a*f+o)),v=-m*m+f*(f+2*c)+l;else f=-r,m=Math.max(0,-(a*f+o)),v=-m*m+f*(f+2*c)+l;else f<=-x?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-c),r),v=-m*m+f*(f+2*c)+l):f<=x?(m=0,f=Math.min(Math.max(-r,-c),r),v=f*(f+2*c)+l):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-c),r),v=-m*m+f*(f+2*c)+l);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),v=-m*m+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(fc).addScaledVector(fa,f),v}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,c=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,c=(e.min.z-f.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,m=e.x-a.x,f=e.y-a.y,v=e.z-a.z,x=t.x-a.x,E=t.y-a.y,M=t.z-a.z,h=n.x-a.x,y=n.y-a.y,S=n.z-a.z,A=Math.abs(c),T=Math.abs(l),w=Math.abs(d),p,b,D,u,g,_,R,I,C,P,k,V;if(A>=T&&A>=w?(D=c,_=m,C=x,V=h,c>=0?(p=l,b=d,u=f,g=v,R=E,I=M,P=y,k=S):(p=d,b=l,u=v,g=f,R=M,I=E,P=S,k=y)):T>=w?(D=l,_=f,C=E,V=y,l>=0?(p=d,b=c,u=v,g=m,R=M,I=x,P=S,k=h):(p=c,b=d,u=m,g=v,R=x,I=M,P=h,k=S)):(D=d,_=v,C=M,V=S,d>=0?(p=c,b=l,u=m,g=f,R=x,I=E,P=h,k=y):(p=l,b=c,u=f,g=m,R=E,I=x,P=y,k=h)),D===0)return null;let G=p/D,q=b/D,$=1/D,O=u-G*_,B=g-q*_,z=R-G*C,W=I-q*C,J=P-G*V,j=k-q*V,ee=J*W-j*z,U=O*j-B*J,ce=z*B-W*O;if(s){if(ee<0||U<0||ce<0)return null}else if((ee<0||U<0||ce<0)&&(ee>0||U>0||ce>0))return null;let re=ee+U+ce;if(re===0)return null;let Y=$*(ee*_+U*C+ce*V);return(re>0?Y<0:Y>0)?null:this.at(Y/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wa=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uu=new Mt,Qi=new Va,pa=new ks,fu=new ne,ma=new ne,ga=new ne,va=new ne,du=new ne,pu=new ne,mu=new ne,xa=new it,ya=new it,_a=new it,dc=new qe,Ma=new qe,gu=new ne,ba=new ne,Ct=class extends pn{constructor(e=new Wt,t=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Ma.setScalar(0);for(let l=0,d=a.length;l<d;l++){let m=c[l];m!==0&&(dc.fromBufferAttribute(a[l],t),o?Ma.addScaledVector(dc,m):Ma.addScaledVector(dc.sub(n),m))}n.add(Ma)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(pa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(pa,fu)===null||Qi.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(uu.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(uu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,f=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,E=f.length;x<E;x++){let M=f[x],h=a[M.materialIndex],y=Math.max(M.start,v.start),S=Math.min(o.count,Math.min(M.start+M.count,v.start+v.count));for(let A=y,T=S;A<T;A+=3){let w=o.getX(A),p=o.getX(A+1),b=o.getX(A+2);s=wa(this,h,e,n,l,d,m,w,p,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),E=Math.min(o.count,v.start+v.count);for(let M=x,h=E;M<h;M+=3){let y=o.getX(M),S=o.getX(M+1),A=o.getX(M+2);s=wa(this,a,e,n,l,d,m,y,S,A),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,E=f.length;x<E;x++){let M=f[x],h=a[M.materialIndex],y=Math.max(M.start,v.start),S=Math.min(c.count,Math.min(M.start+M.count,v.start+v.count));for(let A=y,T=S;A<T;A+=3){let w=A,p=A+1,b=A+2;s=wa(this,h,e,n,l,d,m,w,p,b),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),E=Math.min(c.count,v.start+v.count);for(let M=x,h=E;M<h;M+=3){let y=M,S=M+1,A=M+2;s=wa(this,a,e,n,l,d,m,y,S,A),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}}};function rp(i,e,t,n,s,r,a,o){let c;if(e.side===It?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ii,o),c===null)return null;ba.copy(o),ba.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ba);return l<t.near||l>t.far?null:{distance:l,point:ba.clone(),object:i}}function wa(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,ma),i.getVertexAttribute("position",c,ga),i.getVertexAttribute("position",l,va);let d=rp(i,e,t,n,ma,ga,va,gu);if(d){let m=new ne;vr.getBarycoord(gu,ma,ga,va,m),s&&(i.getVertexAttribute("uv",o,xa),i.getVertexAttribute("uv",c,ya),i.getVertexAttribute("uv",l,_a),d.uv=new it().addScaledVector(xa,m.x).addScaledVector(ya,m.y).addScaledVector(_a,m.z)),r&&(i.getVertexAttribute("uv1",o,xa),i.getVertexAttribute("uv1",c,ya),i.getVertexAttribute("uv1",l,_a),d.uv1=new it().addScaledVector(xa,m.x).addScaledVector(ya,m.y).addScaledVector(_a,m.z)),a&&(i.getVertexAttribute("normal",o,du),i.getVertexAttribute("normal",c,pu),i.getVertexAttribute("normal",l,mu),d.normal=new ne().addScaledVector(du,m.x).addScaledVector(pu,m.y).addScaledVector(mu,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new ne,materialIndex:0};vr.getNormal(ma,ga,va,f.normal),d.face=f,d.barycoord=m}return d}var Ei=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=At,d=At,m,f){super(null,a,o,c,l,d,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ji=new ks,ap=new it(.5,.5),Sa=new ne,Ki=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],m=r[5],f=r[6],v=r[7],x=r[8],E=r[9],M=r[10],h=r[11],y=r[12],S=r[13],A=r[14],T=r[15];if(s[0].setComponents(l-a,v-d,h-x,T-y).normalize(),s[1].setComponents(l+a,v+d,h+x,T+y).normalize(),s[2].setComponents(l+o,v+m,h+E,T+S).normalize(),s[3].setComponents(l-o,v-m,h-E,T-S).normalize(),n)s[4].setComponents(c,f,M,A).normalize(),s[5].setComponents(l-c,v-f,h-M,T-A).normalize();else if(s[4].setComponents(l-c,v-f,h-M,T-A).normalize(),t===Tn)s[5].setComponents(l+c,v+f,h+M,T+A).normalize();else if(t===fr)s[5].setComponents(c,f,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=ap.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new Mt,Xa=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ki),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Mr=class extends Vt{constructor(e=[],t=fi,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends Vt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends Vt{constructor(e,t,n=kn,s,r,a,o=At,c=At,l,d=Qn,m=1){if(d!==Qn&&d!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:m};super(f,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends ui{constructor(e,t=kn,n=fi,s,r,a=At,o=At,c,l=Qn){let d={width:e,height:e,depth:1},m=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Us=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],m=[],f=0,v=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(d,3)),this.setAttribute("uv",new nn(m,2));function x(E,M,h,y,S,A,T,w,p,b,D){let u=A/p,g=T/b,_=A/2,R=T/2,I=w/2,C=p+1,P=b+1,k=0,V=0,G=new ne;for(let q=0;q<P;q++){let $=q*g-R;for(let O=0;O<C;O++){let B=O*u-_;G[E]=B*y,G[M]=$*S,G[h]=I,l.push(G.x,G.y,G.z),G[E]=0,G[M]=0,G[h]=w>0?1:-1,d.push(G.x,G.y,G.z),m.push(O/p),m.push(1-q/b),k+=1}}for(let q=0;q<b;q++)for(let $=0;$<p;$++){let O=f+$+C*q,B=f+$+C*(q+1),z=f+($+1)+C*(q+1),W=f+($+1)+C*q;c.push(O,B,W),c.push(B,z,W),V+=6}o.addGroup(v,V,D),v+=V,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ar=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,m=e/o,f=t/c,v=[],x=[],E=[],M=[];for(let h=0;h<d;h++){let y=h*f-a;for(let S=0;S<l;S++){let A=S*m-r;x.push(A,-y,0),E.push(0,0,1),M.push(S/o),M.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){let S=y+l*h,A=y+l*(h+1),T=y+1+l*(h+1),w=y+1+l*h;v.push(S,A,w),v.push(A,T,w)}this.setIndex(v),this.setAttribute("position",new nn(x,3)),this.setAttribute("normal",new nn(E,3)),this.setAttribute("uv",new nn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xu(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=ts(i[t]);for(let s in n)e[s]=n[s]}return e}function xu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function op(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var n0={clone:ts,merge:jt},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ya=class extends Lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qa=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=e,o=2*t-n;break;case vc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gc:a=e,c=2*n-t;break;case vc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,v=this._weightNext,x=(n-t)/(s-t),E=x*x,M=E*x,h=-f*M+2*f*E-f*x,y=(1+f)*M+(-1.5-2*f)*E+(-.5+f)*x+1,S=(-1-v)*M+(1.5+v)*E+.5*x,A=v*M-v*E;for(let T=0;T!==o;++T)r[T]=h*a[d+T]+y*a[l+T]+S*a[c+T]+A*a[m+T];return r}},Ja=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),m=1-d;for(let f=0;f!==o;++f)r[f]=a[l+f]*m+a[c+f]*d;return r}},Ka=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Za=class extends Ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(n-t)/(s-t),E=1-x;for(let M=0;M!==o;++M)r[M]=a[l+M]*E+a[c+M]*x;return r}let f=o*2,v=e-1;for(let x=0;x!==o;++x){let E=a[l+x],M=a[c+x],h=v*f+x*2,y=m[h],S=m[h+1],A=e*f+x*2,T=d[A],w=d[A+1],p=up(n,t,y,T,s);r[x]=i0(p,E,S,w,M)}return r}};function i0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function up(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=i0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=hp(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Aa(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cr:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Aa(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Aa(this.settings)&&(_u(this.settings.inTangents,e),_u(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){tt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ud(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let m=o*n,f=m-n,v=m+n;for(let x=0;x!==n;++x){let E=t[m+x];if(E!==t[f+x]||E!==t[v+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*n,f=a*n;for(let v=0;v!==n;++v)t[f+v]=t[m+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _u(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ua;var Ci=class extends mn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=cr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var eo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="number";var to=class extends Ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)En.slerpFlat(r,0,a,l-o,a,l,c);return r}},Tr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends mn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=cr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,m){return l.push(d,m),this},this.removeHandler=function(d){let m=l.indexOf(d);return m!==-1&&l.splice(m,2),this},this.getHandler=function(d){for(let m=0,f=l.length;m<f;m+=2){let v=l[m],x=l[m+1];if(v.global&&(v.lastIndex=0),v.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},s0=new io,so=class{constructor(e){this.manager=e!==void 0?e:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ta=new ne,Ea=new En,Xn=new ne,Er=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Ea,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ta,Ea,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Si=new ne,Mu=new it,bu=new it,$t=class extends Er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Mu,bu),t.subVectors(bu,Mu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ro=class extends Er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rr=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rs=-90,Cs=1,Os=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let r=new $t(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let a=new $t(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let o=new $t(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let c=new $t(Rs,Cs,e,t);c.layers=this.layers,this.add(c);let l=new $t(Rs,Cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(m,f,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ao=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",fp=new RegExp("["+Zc+"]","g"),$c="[^"+Zc+"]",dp="[^"+Zc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",$c),mp=/(WCOD+)?/.source.replace("WCOD",dp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),xp=new RegExp("^"+pp+mp+gp+vp+"$"),yp=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],xc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(e){let t=xp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(n)||Ra.includes(t.objectIndex)||Ra.includes(s)||Ra.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=xc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fy=new Float32Array(1);var rh=class rh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};rh.prototype.isMatrix2=!0;var yc=rh;function eh(i,e,t,n){let s=_p(n);switch(t){case zc:return i*e;case Gc:return i*e/s.components*s.byteLength;case xo:return i*e/s.components*s.byteLength;case Di:return i*e*2/s.components*s.byteLength;case yo:return i*e*2/s.components*s.byteLength;case Hc:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case _o:return i*e*4/s.components*s.byteLength;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:case So:return Math.max(i,16)*Math.max(e,8)/4;case Mo:case wo:return Math.max(i,8)*Math.max(e,8)/2;case Ao:case To:case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Nr:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case Yo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _p(i){switch(i){case gn:case Nc:return{byteLength:1,components:1};case Gs:case kc:case Un:return{byteLength:2,components:1};case go:case vo:return{byteLength:2,components:4};case kn:case mo:case sn:return{byteLength:4,components:1};case Uc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function T0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wp(i){let e=new WeakMap;function t(c,l){let d=c.array,m=c.usage,f=d.byteLength,v=i.createBuffer();i.bindBuffer(l,v),i.bufferData(l,d,m),c.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,d){let m=l.array,f=l.updateRanges;if(i.bindBuffer(d,c),f.length===0)i.bufferSubData(d,0,m);else{f.sort(s);let v=0;for(let x=1;x<f.length;x++){let E=f[v],M=f[x];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++v,f[v]=M)}f.length=v+1;for(let x=0,E=f.length;x<E;x++){let M=f[x];i.bufferSubData(d,M.start*m.BYTES_PER_ELEMENT,m,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,l),d.version=c.version}}return{get:r,remove:a,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Qp=`vec3 transformedNormal = objectNormal;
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
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mm=`#ifdef USE_ANISOTROPY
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,Mm=`uniform sampler2D dfgLUT;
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
}`,bm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Sp,alphahash_pars_fragment:Ap,alphamap_fragment:Tp,alphamap_pars_fragment:Ep,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Lp,aomap_pars_fragment:Ip,batching_pars_vertex:Pp,batching_vertex:Dp,begin_vertex:Fp,beginnormal_vertex:Bp,bsdfs:Np,iridescence_fragment:kp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Op,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:Yp,common:qp,defaultnormal_vertex:Qp,displacementmap_pars_vertex:jp,displacementmap_vertex:Jp,emissivemap_fragment:Kp,emissivemap_pars_fragment:Zp,colorspace_fragment:$p,colorspace_pars_fragment:em,envmap_fragment:tm,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:sm,envmap_physical_pars_fragment:mm,envmap_vertex:rm,fog_vertex:am,fog_pars_vertex:om,fog_fragment:lm,fog_pars_fragment:cm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:vm,lights_phong_fragment:xm,lights_phong_pars_fragment:ym,lights_physical_fragment:_m,lights_physical_pars_fragment:Mm,lights_fragment_begin:bm,lights_fragment_maps:wm,lights_fragment_end:Sm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Lm,map_pars_fragment:Im,map_particle_fragment:Pm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Bm,morphinstance_vertex:Nm,morphcolor_vertex:km,morphnormal_vertex:Um,morphtarget_pars_vertex:Om,morphtarget_vertex:zm,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Jm,opaque_fragment:Km,packing:Zm,premultiplied_alpha_fragment:$m,project_vertex:eg,dithering_fragment:tg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:vg,transmission_pars_fragment:xg,uv_pars_fragment:yg,uv_pars_vertex:_g,uv_vertex:Mg,worldpos_vertex:bg,background_vert:wg,background_frag:Sg,backgroundCube_vert:Ag,backgroundCube_frag:Tg,cube_vert:Eg,cube_frag:Rg,depth_vert:Cg,depth_frag:Lg,distance_vert:Ig,distance_frag:Pg,equirect_vert:Dg,equirect_frag:Fg,linedashed_vert:Bg,linedashed_frag:Ng,meshbasic_vert:kg,meshbasic_frag:Ug,meshlambert_vert:Og,meshlambert_frag:zg,meshmatcap_vert:Hg,meshmatcap_frag:Gg,meshnormal_vert:Vg,meshnormal_frag:Wg,meshphong_vert:Xg,meshphong_frag:Yg,meshphysical_vert:qg,meshphysical_frag:Qg,meshtoon_vert:jg,meshtoon_frag:Jg,points_vert:Kg,points_frag:Zg,shadow_vert:$g,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},Hr=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:Zi});r.uniforms.tEquirect.value=t;let a=new Ct(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=en),new Os(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},el=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Ct(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===fi||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,e,t){return new Hr(i,{minFilter:di,generateMipmaps:e,type:Un,colorSpace:hr,depthBuffer:t})}function Ws(i,e,t){return new Lt({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:It,blending:Zi,depthTest:!1,depthWrite:!1})}function r0(i){return Ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a0(i){return Ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i1=256,o0=256,s1=512,lh=class{constructor(e){this._cubeMapGenerator=new el(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ko(6/r),16),i1),o=Math.min(2*a,o0),c=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tl(a,!1,!1),n.texture.minFilter=en);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=r1());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(m.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fi||e.mapping===Pi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ko(s),o0),s1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function r1(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},$n={basic:{uniforms:jt([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:jt([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:jt([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:jt([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:jt([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new lt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:jt([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:jt([Xe.points,Xe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:jt([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:jt([Xe.common,Xe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:jt([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:jt([Xe.sprite,Xe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:jt([Xe.common,Xe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:jt([Xe.lights,Xe.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};$n.physical={uniforms:jt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Zo={r:0,b:0,g:0},a1=new Mt,E0=new at;E0.set(-1,0,0,0,1,0,0,0,1);function o1(i,e,t,n,s,r){let a=new lt(0),o=s===!0?0:1,c,l,d=null,m=0,f=null,v=new WeakMap,x=null;function E(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let p=w.mapping;(p===fi||p===Pi||p===Lr||p===Ir)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=M(T):w=e.get(w)}return w}function M(T){let w=T.background,p=v.get(T);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},v.set(T,p));let b=T.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==b){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new lh(i)),p.renderTarget=x.fromTexture(w,b,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function h(T){let w=!1,p=E(T);p===null?S(a,o):p&&p.isColor&&(S(p,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,w){let p=E(w);p&&p.isCubeTexture?(l===void 0&&(l=new Ct(new Us(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:ts($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,D,u){this.matrixWorld.copyPosition(u.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(E0),l.material.toneMapped=pt.getTransfer(p.colorSpace)!==_t,(d!==p||m!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=p,m=p.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Ct(new Ar(2,2),new Lt({name:"BackgroundMaterial",uniforms:ts($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=pt.getTransfer(p.colorSpace)!==_t,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(d!==p||m!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=p,m=p.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function S(T,w){T.getRGB(Zo,Kc(i)),t.buffers.color.setClear(Zo.r,Zo.g,Zo.b,w,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:h,addToRenderList:y,dispose:A}}function l1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(g,_,R,I,C){let P=!1,k=m(g,I,R,_);r!==k&&(r=k,l(r.object)),P=v(g,I,R,C),P&&x(g,I,R,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,A(g,_,R,I),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function d(g){return i.deleteVertexArray(g)}function m(g,_,R,I){let C=I.wireframe===!0,P=n[_.id];P===void 0&&(P={},n[_.id]=P);let k=g.isInstancedMesh===!0?g.id:0,V=P[k];V===void 0&&(V={},P[k]=V);let G=V[R.id];G===void 0&&(G={},V[R.id]=G);let q=G[C];return q===void 0&&(q=f(c()),G[C]=q),q}function f(g){let _=[],R=[],I=[];for(let C=0;C<t;C++)_[C]=0,R[C]=0,I[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:R,attributeDivisors:I,object:g,attributes:{},index:null}}function v(g,_,R,I){let C=r.attributes,P=_.attributes,k=0,V=R.getAttributes();for(let G in V)if(V[G].location>=0){let $=C[G],O=P[G];if(O===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&(O=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&(O=g.instanceColor)),$===void 0||$.attribute!==O||O&&$.data!==O.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function x(g,_,R,I){let C={},P=_.attributes,k=0,V=R.getAttributes();for(let G in V)if(V[G].location>=0){let $=P[G];$===void 0&&(G==="instanceMatrix"&&g.instanceMatrix&&($=g.instanceMatrix),G==="instanceColor"&&g.instanceColor&&($=g.instanceColor));let O={};O.attribute=$,$&&$.data&&(O.data=$.data),C[G]=O,k++}r.attributes=C,r.attributesNum=k,r.index=I}function E(){let g=r.newAttributes;for(let _=0,R=g.length;_<R;_++)g[_]=0}function M(g){h(g,0)}function h(g,_){let R=r.newAttributes,I=r.enabledAttributes,C=r.attributeDivisors;R[g]=1,I[g]===0&&(i.enableVertexAttribArray(g),I[g]=1),C[g]!==_&&(i.vertexAttribDivisor(g,_),C[g]=_)}function y(){let g=r.newAttributes,_=r.enabledAttributes;for(let R=0,I=_.length;R<I;R++)_[R]!==g[R]&&(i.disableVertexAttribArray(R),_[R]=0)}function S(g,_,R,I,C,P,k){k===!0?i.vertexAttribIPointer(g,_,R,C,P):i.vertexAttribPointer(g,_,R,I,C,P)}function A(g,_,R,I){E();let C=I.attributes,P=R.getAttributes(),k=_.defaultAttributeValues;for(let V in P){let G=P[V];if(G.location>=0){let q=C[V];if(q===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(q=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(q=g.instanceColor)),q!==void 0){let $=q.normalized,O=q.itemSize,B=e.get(q);if(B===void 0)continue;let z=B.buffer,W=B.type,J=B.bytesPerElement,j=W===i.INT||W===i.UNSIGNED_INT||q.gpuType===mo;if(q.isInterleavedBufferAttribute){let ee=q.data,U=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,ce=q.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)h(G.location+re,ee.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let re=0;re<G.locationSize;re++)M(G.location+re);i.bindBuffer(i.ARRAY_BUFFER,z);for(let re=0;re<G.locationSize;re++)S(G.location+re,O/G.locationSize,W,$,U*J,(ce+O/G.locationSize*re)*J,j)}else{if(q.isInstancedBufferAttribute){for(let ee=0;ee<G.locationSize;ee++)h(G.location+ee,q.meshPerAttribute);g.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ee=0;ee<G.locationSize;ee++)M(G.location+ee);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ee=0;ee<G.locationSize;ee++)S(G.location+ee,O/G.locationSize,W,$,O*J,O/G.locationSize*ee*J,j)}}else if(k!==void 0){let $=k[V];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(G.location,$);break;case 3:i.vertexAttrib3fv(G.location,$);break;case 4:i.vertexAttrib4fv(G.location,$);break;default:i.vertexAttrib1fv(G.location,$)}}}}y()}function T(){D();for(let g in n){let _=n[g];for(let R in _){let I=_[R];for(let C in I){let P=I[C];for(let k in P)d(P[k].object),delete P[k];delete I[C]}}delete n[g]}}function w(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let R in _){let I=_[R];for(let C in I){let P=I[C];for(let k in P)d(P[k].object),delete P[k];delete I[C]}}delete n[g.id]}function p(g){for(let _ in n){let R=n[_];for(let I in R){let C=R[I];if(C[g.id]===void 0)continue;let P=C[g.id];for(let k in P)d(P[k].object),delete P[k];delete C[g.id]}}}function b(g){for(let _ in n){let R=n[_],I=g.isInstancedMesh===!0?g.id:0,C=R[I];if(C!==void 0){for(let P in C){let k=C[P];for(let V in k)d(k[V].object),delete k[V];delete C[P]}delete R[I],Object.keys(R).length===0&&delete n[_]}}}function D(){u(),a=!0,r!==s&&(r=s,l(r.object))}function u(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:u,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:E,enableAttribute:M,disableUnusedAttributes:y}}function c1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let f=0;for(let v=0;v<d;v++)f+=l[v];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function h1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==vn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==gn&&p!==sn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(nt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:v,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:M,maxAttributes:h,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:A,maxSamples:T,samples:w}}function u1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let v=m.length!==0||f||n!==0||s;return s=f,n=m.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=d(m,f,0)},this.setState=function(m,f,v){let x=m.clippingPlanes,E=m.clipIntersection,M=m.clipShadows,h=i.get(m);if(!s||x===null||x.length===0||r&&!M)r?d(null):l();else{let y=r?0:n,S=y*4,A=h.clippingState||null;c.value=A,A=d(x,f,S,v);for(let T=0;T!==S;++T)A[T]=t[T];h.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(m,f,v,x){let E=m!==null?m.length:0,M=null;if(E!==0){if(M=c.value,x!==!0||M===null){let h=v+E*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(M===null||M.length<h)&&(M=new Float32Array(h));for(let S=0,A=v;S!==E;++S,A+=4)a.copy(m[S]).applyMatrix4(y,o),a.normal.toArray(M,A),M[A+3]=a.constant}c.value=M,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,M}}var l0=256,f1=3,d1=20,R0=256,C0=16,p1=3,m1=new ne,g1=new lt,nl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new el(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=m1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,f=c.autoClearColor,v=c.autoClearDepth,x=c.autoClearStencil,E=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(e.background=c.getClearColor(g1));let M=new Os(n,s,d);return M.position.copy(o),M.update(c,e),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=v,c.autoClearStencil=x,e.background=E,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(l0,Ko(e))}_fromTexture(e,t){e.mapping===fi||e.mapping===Pi?this._setSize(e.image.length===0?l0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=tl(e,!1,!1),n=Math.log2(e)-f1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=x1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/C0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-p1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(R0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function v1(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${R0}u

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
	`)}function x1(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C0}},`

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
	`)}function y1(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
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
	`)}function _1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,v=!1){return f==null?null:v?a(f):r(f)}function r(f){if(f&&f.isTexture){let v=f.mapping;if(v===Lr||v===Ir)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let E=new Hr(x.height);return E.fromEquirectangularTexture(i,f),e.set(f,E),f.addEventListener("dispose",l),o(E.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let v=f.mapping,x=v===Lr||v===Ir,E=v===fi||v===Pi;if(x||E){let M=t.get(f),h=M!==void 0?M.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return n===null&&(n=new nl(i)),M=x?n.fromEquirectangular(f,M):n.fromCubemap(f,M),M.texture.pmremVersion=f.pmremVersion,t.set(f,M),M.texture;if(M!==void 0)return M.texture;{let y=f.image;return x&&y&&y.height>0||E&&y&&c(y)?(n===null&&(n=new nl(i)),M=x?n.fromEquirectangular(f):n.fromCubemap(f),M.texture.pmremVersion=f.pmremVersion,t.set(f,M),f.addEventListener("dispose",d),M.texture):null}}}return f}function o(f,v){return v===Lr?f.mapping=fi:v===Ir&&(f.mapping=Pi),f}function c(f){let v=0,x=6;for(let E=0;E<x;E++)f[E]!==void 0&&v++;return v===x}function l(f){let v=f.target;v.removeEventListener("dispose",l);let x=e.get(v);x!==void 0&&(e.delete(v),x.dispose())}function d(f){let v=f.target;v.removeEventListener("dispose",d);let x=t.get(v);x!==void 0&&(t.delete(v),x.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function M1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function b1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let M in x.attributes)e.remove(x.attributes[M]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let E=r.get(x);E&&(e.remove(E),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,E){return s[E.id]!==void 0||(E.addEventListener("dispose",o),s[E.id]=new WeakRef(E),a.register(E,E.id,E),t.memory.geometries++),E}function d(x){let E=x.attributes;for(let M in E)e.update(E[M],i.ARRAY_BUFFER)}function m(x){let E=x.index,M=x.attributes.position,h=0;if(M===void 0)return;let y=E!==null?E.count:M.count-1,S=M.count>=65535?yr:xr,A=new S(Math.ceil(y/3)*6,1),T=A.array;if(E!==null){let p=E.array;h=E.version;for(let b=0,D=0;b<y;b+=3){let u=p[b+0],g=p[b+1],_=p[b+2];T[D++]=u,T[D++]=g,T[D++]=g,T[D++]=_,T[D++]=_,T[D++]=u}}else{h=M.version;for(let p=0,b=0;p<y;p+=3){let D=p+0,u=p+1,g=p+2;T[b++]=D,T[b++]=u,T[b++]=u,T[b++]=g,T[b++]=g,T[b++]=D}}A.version=h;let w=r.get(x);w&&e.remove(w),r.set(x,A)}function f(x){let E=r.get(x);if(E){let M=x.index;M!==null&&E.version<M.version&&m(x)}else m(x);return r.get(x)}function v(){for(let x in s){let E=s[x].deref();E!==void 0&&c(E)}}return{get:l,update:d,getWireframeAttribute:f,dispose:v}}function w1(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,f){i.drawElements(n,f,r,m*a),t.update(f,n,1)}function l(m,f,v){v!==0&&(i.drawElementsInstanced(n,f,r,m*a,v),t.update(f,n,v))}function d(m,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,v);let E=0;for(let M=0;M<v;M++)E+=f[M];t.update(E,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function S1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){let n=new WeakMap,s=new qe;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==m){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;v===!0&&(S=1),x===!0&&(S=2),E===!0&&(S=3);let A=o.attributes.position.count*S,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let w=new Float32Array(A*T*4*m),p=new pr(w,A,T,m);p.type=sn,p.needsUpdate=!0;let b=S*4;for(let u=0;u<m;u++){let g=M[u],_=h[u],R=y[u],I=A*T*4*u;for(let C=0;C<g.count;C++){let P=C*b;v===!0&&(s.fromBufferAttribute(g,C),w[I+P+0]=s.x,w[I+P+1]=s.y,w[I+P+2]=s.z,w[I+P+3]=0),x===!0&&(s.fromBufferAttribute(_,C),w[I+P+4]=s.x,w[I+P+5]=s.y,w[I+P+6]=s.z,w[I+P+7]=0),E===!0&&(s.fromBufferAttribute(R,C),w[I+P+8]=s.x,w[I+P+9]=s.y,w[I+P+10]=s.z,w[I+P+11]=R.itemSize===4?s.w:1)}}f={count:m,texture:p,size:new it(A,T)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let E=0;E<l.length;E++)v+=l[E];let x=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function T1(i,e,t,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,m=l.geometry,f=e.get(l,m);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let v=l.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return f}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var E1={[Ec]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Lc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Dc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function R1(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Wt;d.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new nn([0,2,0,0,2,0],2));let m=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ct(d,m),v=new ro(-1,1,1,-1,0,1),x=null,E=null,M=!1,h,y=null,S=[],A=!1,T=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),c!==null&&c.setSize(w,p);for(let b=0;b<S.length;b++){let D=S[b];D.setSize&&D.setSize(w,p)}},this.setEffects=function(w){S=w,A=S.length>0&&S[0].isRenderPass===!0;let p=a.width,b=a.height;S.length>0&&o===null&&(o=new dn(p,b,{type:Un,depthBuffer:!1,stencilBuffer:!1}),c=new dn(p,b,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(u=>u.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new ui(p,b),r===!0&&(l.format=Kn,l.type=es)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let u=0;u<S.length;u++){let g=S[u];g.setSize&&g.setSize(p,b),D&&g.needsDepthTexture===!0&&g.setDepthTexture&&g.setDepthTexture(l)}},this.begin=function(w,p){if(M||w.toneMapping===Jn&&S.length===0)return!1;if(y=p,p!==null){let b=p.width,D=p.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return A===!1&&w.setRenderTarget(a),h=w.toneMapping,w.toneMapping=Jn,!0},this.hasRenderPass=function(){return A},this.end=function(w){w.toneMapping=h,M=!0;let p=performance.now(),b=(p-T)/1e3;T=p;let D=a,u=o;for(let g=0;g<S.length;g++){let _=S[g];_.enabled!==!1&&(_.render(w,u,D,b),_.needsSwap!==!1&&(D=u,u=u===o?c:o))}if(x!==w.outputColorSpace||E!==w.toneMapping){x=w.outputColorSpace,E=w.toneMapping,m.defines={},pt.getTransfer(x)===_t&&(m.defines.SRGB_TRANSFER="");let g=E1[E];g&&(m.defines[g]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(y),w.render(f,v),y=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),m.dispose()}}var L0=new Vt,I0=new ui(1,1),P0=new wr(1),D0=new pr,F0=new Ga,B0=new Mr,c0=[],h0=[],u0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=c0[s];if(r===void 0&&(r=new Float32Array(s),c0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sl(i,e){let t=h0[e];t===void 0&&(t=new Int32Array(e),h0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;d0.set(n),i.uniformMatrix2fv(this.addr,!1,d0),zt(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;f0.set(n),i.uniformMatrix3fv(this.addr,!1,f0),zt(t,n)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;u0.set(n),i.uniformMatrix4fv(this.addr,!1,u0),zt(t,n)}}function N1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function rl(i){return i.version===0&&(i.compareFunction=Yc,i.needsUpdate=!0),i}function W1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(I0):r=L0,t.setTexture2D(e||r,s)}function X1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||F0,s)}function Y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(P0):r=B0,t.setTextureCube(e||r,s)}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||D0,s)}function Q1(i){switch(i){case 5126:return C1;case 35664:return L1;case 35665:return I1;case 35666:return P1;case 35674:return D1;case 35675:return F1;case 35676:return B1;case 5124:case 35670:return N1;case 35667:case 35671:return k1;case 35668:case 35672:return U1;case 35669:case 35673:return O1;case 5125:return z1;case 36294:return H1;case 36295:return G1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return q1}}function j1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function K1(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Z1(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function $1(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ev(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tv(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nv(i,e){i.uniform1iv(this.addr,e)}function iv(i,e){i.uniform2iv(this.addr,e)}function sv(i,e){i.uniform3iv(this.addr,e)}function rv(i,e){i.uniform4iv(this.addr,e)}function av(i,e){i.uniform1uiv(this.addr,e)}function ov(i,e){i.uniform2uiv(this.addr,e)}function lv(i,e){i.uniform3uiv(this.addr,e)}function cv(i,e){i.uniform4uiv(this.addr,e)}function hv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(I0):a=L0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function uv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||F0,r[a])}function fv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(P0):a=B0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function dv(i,e,t){let n=this.cache,s=e.length,r=sl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||D0,r[a])}function pv(i){switch(i){case 5126:return j1;case 35664:return J1;case 35665:return K1;case 35666:return Z1;case 35674:return $1;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return dv}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q1(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function p0(i,e){i.seq.push(e),i.map[e.id]=e}function mv(i,e,t){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),a=ah.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){p0(t,l===void 0?new ch(o,i,e):new hh(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new uh(o),p0(t,m)),t=m}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);mv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function m0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gv=37297,vv=0;function xv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var g0=new at;function yv(i){pt._getMatrix(g0,pt.workingColorSpace,i);let e=`mat3( ${g0.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case ur:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function v0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xv(i.getShaderSource(e),o)}else return r}function _v(i,e){let t=yv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mv={[Ec]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[Lc]:"ACESFilmic",[Pc]:"AgX",[Dc]:"Neutral",[Ic]:"Custom"};function bv(i,e){let t=Mv[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new ne;function wv(){pt.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zr(i){return i!==""}function x0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function y0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(Ev,Rv)}function Rv(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fh(t)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(i){return i.replace(Cv,Lv)}function Lv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function M0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Iv={[Cr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Pv(i){return Iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dv={[Pi]:"ENVMAP_MODE_REFRACTION"};function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bv={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function Nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function kv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Pv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Fv(t),m=Nv(t),f=Sv(t),v=Av(r),x=s.createProgram(),E,M,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(zr).join(`
`),E.length>0&&(E+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(zr).join(`
`),M.length>0&&(M+=`
`)):(E=[M0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),M=[M0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Jn?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,_v("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=fh(a),a=x0(a,t),a=y0(a,t),o=fh(o),o=x0(o,t),o=y0(o,t),a=_0(a),o=_0(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,E=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,M=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let y=h+E+a,S=h+M+o,A=m0(s,s.VERTEX_SHADER,y),T=m0(s,s.FRAGMENT_SHADER,S);s.attachShader(x,A),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(u){if(i.debug.checkShaderErrors){let g=s.getProgramInfoLog(x)||"",_=s.getShaderInfoLog(A)||"",R=s.getShaderInfoLog(T)||"",I=g.trim(),C=_.trim(),P=R.trim(),k=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,T);else{let G=v0(s,A,"vertex"),q=v0(s,T,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+u.name+`
Material Type: `+u.type+`

Program Info Log: `+I+`
`+G+`
`+q)}else I!==""?nt("WebGLProgram: Program Info Log:",I):(C===""||P==="")&&(V=!1);V&&(u.diagnostics={runnable:k,programLog:I,vertexShader:{log:C,prefix:E},fragmentShader:{log:P,prefix:M}})}s.deleteShader(A),s.deleteShader(T),p=new Vs(s,x),b=Tv(s,x)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,gv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}var Uv=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ph(e),t.set(e,n)),n}},ph=class{constructor(e){this.id=Uv++,this.code=e,this.usedTimes=0}};function Ov(i){return i===Di||i===Nr||i===kr}function zv(i,e,t,n,s,r){let a=new mr,o=new dh,c=new Set,l=[],d=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(p){return c.add(p),p===0?"uv":`uv${p}`}function x(p,b,D,u,g,_){let R=u.fog,I=g.geometry,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?u.environment:null,P=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=e.get(p.envMap||C,P),V=f[p.type],G=n.precision;p.precision!==null&&(G=n.getMaxPrecision(p.precision),G!==p.precision&&nt("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=q!==void 0?q.length:0,O=0;I.morphAttributes.position!==void 0&&(O=1),I.morphAttributes.normal!==void 0&&(O=2),I.morphAttributes.color!==void 0&&(O=3);let B,z,W,J;if(V){let Ne=$n[V];B=Ne.vertexShader,z=Ne.fragmentShader}else{B=p.vertexShader,z=p.fragmentShader;let Ne=o.getVertexShaderStage(p),Ve=o.getFragmentShaderStage(p);o.update(p,Ne,Ve),W=Ne.id,J=Ve.id}let j=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),U=g.isInstancedMesh===!0,ce=g.isBatchedMesh===!0,re=!!p.map,Y=!!p.matcap,le=!!k,Z=le&&k.isPMREMTexture===!0,ae=!!p.aoMap,me=!!p.lightMap,Me=!!p.bumpMap&&p.wireframe===!1,ve=!!p.normalMap,De=!!p.displacementMap,Ce=!!p.emissiveMap,Te=!!p.metalnessMap,ie=!!p.roughnessMap,Le=p.anisotropy>0,N=p.clearcoat>0,he=p.diffuseRoughness>0,Fe=p.dispersion>0,ke=p.retroreflectivity>0,xe=p.iridescence>0,st=p.sheen>0,Ye=p.transmission>0,Ge=Le&&!!p.anisotropyMap,H=N&&!!p.clearcoatMap,L=N&&!!p.clearcoatNormalMap,se=N&&!!p.clearcoatRoughnessMap,Ee=he&&!!p.diffuseRoughnessMap,ye=xe&&!!p.iridescenceMap,Be=xe&&!!p.iridescenceThicknessMap,K=st&&!!p.sheenColorMap,Q=st&&!!p.sheenRoughnessMap,oe=!!p.specularMap,_e=!!p.specularColorMap,Re=!!p.specularIntensityMap,X=Ye&&!!p.transmissionMap,de=Ye&&!!p.thicknessMap,Se=!!p.gradientMap,be=!!p.alphaMap,we=p.alphaTest>0,Ae=!!p.alphaHash,Ie=!!p.extensions,ue=Jn;p.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ue=Z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,He={shaderID:V,shaderType:p.type,shaderName:p.name,vertexShader:B,fragmentShader:z,defines:p.defines,customVertexShaderID:W,customFragmentShaderID:J,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:ce,batchingColor:ce&&g._colorsTexture!==null,instancing:U,instancingColor:U&&g.instanceColor!==null,instancingMorph:U&&g.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:re,matcap:Y,envMap:le,envMapMode:le&&k.mapping,envMapPMREM:Z,envMapMaxLod:Z?Ue.length-1:null,envMapSize:Z?Ue[0].width:null,aoMap:ae,lightMap:me,bumpMap:Me,normalMap:ve,displacementMap:De,emissiveMap:Ce,normalMapObjectSpace:ve&&p.normalMapType===Vu,normalMapTangentSpace:ve&&p.normalMapType===Vc,packedNormalMap:ve&&p.normalMapType===Vc&&Ov(p.normalMap.format),metalnessMap:Te,roughnessMap:ie,anisotropy:Le,anisotropyMap:Ge,clearcoat:N,clearcoatMap:H,clearcoatNormalMap:L,clearcoatRoughnessMap:se,diffuseRoughness:he,diffuseRoughnessMap:Ee,dispersion:Fe,retroreflection:ke,iridescence:xe,iridescenceMap:ye,iridescenceThicknessMap:Be,sheen:st,sheenColorMap:K,sheenRoughnessMap:Q,specularMap:oe,specularColorMap:_e,specularIntensityMap:Re,transmission:Ye,transmissionMap:X,thicknessMap:de,gradientMap:Se,opaque:p.transparent===!1&&p.blending===Hs&&p.alphaToCoverage===!1,alphaMap:be,alphaTest:we,alphaHash:Ae,combine:p.combine,mapUv:re&&v(p.map.channel),aoMapUv:ae&&v(p.aoMap.channel),lightMapUv:me&&v(p.lightMap.channel),bumpMapUv:Me&&v(p.bumpMap.channel),normalMapUv:ve&&v(p.normalMap.channel),displacementMapUv:De&&v(p.displacementMap.channel),emissiveMapUv:Ce&&v(p.emissiveMap.channel),metalnessMapUv:Te&&v(p.metalnessMap.channel),roughnessMapUv:ie&&v(p.roughnessMap.channel),anisotropyMapUv:Ge&&v(p.anisotropyMap.channel),clearcoatMapUv:H&&v(p.clearcoatMap.channel),clearcoatNormalMapUv:L&&v(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&v(p.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&v(p.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(p.iridescenceThicknessMap.channel),sheenColorMapUv:K&&v(p.sheenColorMap.channel),sheenRoughnessMapUv:Q&&v(p.sheenRoughnessMap.channel),specularMapUv:oe&&v(p.specularMap.channel),specularColorMapUv:_e&&v(p.specularColorMap.channel),specularIntensityMapUv:Re&&v(p.specularIntensityMap.channel),transmissionMapUv:X&&v(p.transmissionMap.channel),thicknessMapUv:de&&v(p.thicknessMap.channel),alphaMapUv:be&&v(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ve||Le),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!I.attributes.uv&&(re||be),fog:!!R,useFog:p.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&ve===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ee,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:O,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:_.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:re&&p.map.isVideoTexture===!0&&pt.getTransfer(p.map.colorSpace)===_t,decodeVideoTextureEmissive:Ce&&p.emissiveMap.isVideoTexture===!0&&pt.getTransfer(p.emissiveMap.colorSpace)===_t,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Pt,flipSided:p.side===It,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ie&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&p.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function E(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)b.push(D),b.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(M(b,p),h(b,p)),b.push(p.customProgramCacheKey),b.join()}function M(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function h(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let b=f[p.type],D;if(b){let u=$n[b];D=n0.clone(u.uniforms)}else D=p.uniforms;return D}function S(p,b){let D=d.get(b);return D!==void 0?++D.usedTimes:(D=new kv(i,b,p,s),l.push(D),d.set(b,D)),D}function A(p){if(--p.usedTimes===0){let b=l.indexOf(p);l[b]=l[l.length-1],l.pop(),d.delete(p.cacheKey),p.destroy()}}function T(p){o.remove(p)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:E,getUniforms:y,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:l,dispose:w}}function Hv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function b0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function w0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let v=0;return f.isInstancedMesh&&(v+=2),f.isSkinnedMesh&&(v+=1),v}function o(f,v,x,E,M,h){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:v,material:x,materialVariant:a(f),groupOrder:E,renderOrder:f.renderOrder,z:M,group:h},i[e]=y):(y.id=f.id,y.object=f,y.geometry=v,y.material=x,y.materialVariant=a(f),y.groupOrder=E,y.renderOrder=f.renderOrder,y.z=M,y.group=h),e++,y}function c(f,v,x,E,M,h,y){y.reversedDepth===!0&&(M=-M);let S=o(f,v,x,E,M,h);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function l(f,v,x,E,M,h){let y=o(f,v,x,E,M,h);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function d(f,v){t.length>1&&t.sort(f||Gv),n.length>1&&n.sort(v||b0),s.length>1&&s.sort(v||b0)}function m(){for(let f=e,v=i.length;f<v;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:d}}function Vv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new w0,i.set(n,[a])):s>=r.length?(a=new w0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ne,color:new lt};break;case"SpotLight":t={position:new ne,direction:new ne,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function Xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yv=0;function qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qv(i){let e=new Wv,t=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ne,r=new Mt,a=new Mt;function o(l){let d=0,m=0,f=0,v=0,x=0,E=0,M=0,h=0,y=0,S=0,A=0,T=0,w=0,p=0,b=0,D=0;l.sort(qv);for(let g=0,_=l.length;g<_;g++){let R=l[g],I=R.color,C=R.intensity,P=R.distance,k=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Di?k=R.shadow.map.texture:k=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)d+=I.r*C,m+=I.g*C,f+=I.b*C;else if(R.isSunLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,q=t.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=q,n.sunShadowMap[x]=k;let $=G.getViewportCount();for(let O=0;O<$;O++)n.sunShadowMatrix[E+O]=G.getMatrix(O),n.sunShadowCascade[E+O]=G._cascadeData[O];E+=$,x++}n.sun[v]=V,v++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,q=t.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[M]=q,n.directionalShadowMap[M]=k,n.directionalShadowMatrix[M]=R.shadow.matrix,T++}n.directional[M]=V,M++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(I).multiplyScalar(C),V.distance=P,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[y]=V;let G=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,G.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[y]=G.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=k,p++}y++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(I).multiplyScalar(C),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=V,S++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let G=R.shadow,q=t.get(R);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[h]=q,n.pointShadowMap[h]=k,n.pointShadowMatrix[h]=R.shadow.matrix,w++}n.point[h]=V,h++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(C),V.groundColor.copy(R.groundColor).multiplyScalar(C),n.hemi[A]=V,A++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=f;let u=n.hash;(u.sunLength!==v||u.directionalLength!==M||u.pointLength!==h||u.spotLength!==y||u.rectAreaLength!==S||u.hemiLength!==A||u.numSunShadows!==x||u.numDirectionalShadows!==T||u.numPointShadows!==w||u.numSpotShadows!==p||u.numSpotMaps!==b)&&(n.sun.length=v,n.directional.length=M,n.spot.length=y,n.rectArea.length=S,n.point.length=h,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,u.sunLength=v,u.directionalLength=M,u.pointLength=h,u.spotLength=y,u.rectAreaLength=S,u.hemiLength=A,u.numSunShadows=x,u.numDirectionalShadows=T,u.numPointShadows=w,u.numSpotShadows=p,u.numSpotMaps=b,n.version=Yv++)}function c(l,d){let m=0,f=0,v=0,x=0,E=0,M=0,h=d.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let A=l[y];if(A.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(h),m++}else if(A.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),f++}else if(A.isSpotLight){let T=n.spot[x];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),x++}else if(A.isRectAreaLight){let T=n.rectArea[E];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),a.identity(),r.copy(A.matrixWorld),r.premultiply(h),a.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),E++}else if(A.isPointLight){let T=n.point[v];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(h),v++}else if(A.isHemisphereLight){let T=n.hemi[M];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(h),M++}}}return{setup:o,setupView:c,state:n}}function S0(i){let e=new Qv(i),t=[],n=[],s=[];function r(m){d.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function c(){e.setup(t),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function l(m){e.setupView(t,m)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function jv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new S0(i),e.set(s,[o])):r>=a.length?(o=new S0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jv=`void main() {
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
}`,Zv=[new ne(1,0,0),new ne(-1,0,0),new ne(0,1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1)],$v=[new ne(0,-1,0),new ne(0,-1,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,-1,0),new ne(0,-1,0)],A0=new Mt,Or=new ne,oh=new ne;function ex(i,e,t){let n=new Ki,s=new it,r=new it,a=new qe,o=new qa,c=new Qa,l={},d=t.maxTextureSize,m={[Ii]:It,[It]:Ii,[Pt]:Pt},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Jv,fragmentShader:Kv}),v=f.clone();v.defines.HORIZONTAL_PASS=1;let x=new Wt;x.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Ct(x,f),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let h=this.type;this.render=function(w,p,b){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||w.length===0)return;this.type===Au&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let D=i.getRenderTarget(),u=i.getActiveCubeFace(),g=i.getActiveMipmapLevel(),_=i.state;_.setBlending(Zi),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let R=h!==this.type;R&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(C=>C.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,C=w.length;I<C;I++){let P=w[I],k=P.shadow;if(k===void 0){nt("WebGLShadowMap:",P,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let V=k.getFrameExtents();s.multiply(V),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/V.y),s.y=r.y*V.y,k.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===zs){if(P.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new dn(s.x,s.y,{format:Di,type:Un,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=P.name+".shadowMap",k.map.depthTexture=new ui(s.x,s.y,sn),k.map.depthTexture.name=P.name+".shadowMapDepth",k.map.depthTexture.format=Qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At}else P.isPointLight?(k.map=new Hr(s.x),k.map.depthTexture=new wr(s.x,kn)):(k.map=new dn(s.x,s.y),k.map.depthTexture=new ui(s.x,s.y,kn)),k.map.depthTexture.name=P.name+".shadowMap",k.map.depthTexture.format=Qn,this.type===Cr?(k.map.depthTexture.compareFunction=G?Xc:Wc,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();P.isPointLight!==!0&&k.updateMatrices(P,b);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let O=0;O<q;O++){let B=k.getCamera(O);if(P.isPointLight){let z=k.camera,W=k.matrix,J=P.distance||z.far;J!==z.far&&(z.far=J,z.updateProjectionMatrix()),Or.setFromMatrixPosition(P.matrixWorld),z.position.copy(Or),oh.copy(z.position),oh.add(Zv[O]),z.up.copy($v[O]),z.lookAt(oh),z.updateMatrixWorld(),W.makeTranslation(-Or.x,-Or.y,-Or.z),A0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(A0,z.coordinateSystem,z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,O),i.clear();else{O===0&&(i.setRenderTarget(k.map),i.clear());let z=k.getViewport(O);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),_.viewport(a)}n=k.getFrustum(O),A(p,b,B,P,$,this.type)}k.isPointLightShadow!==!0&&this.type===zs&&y(k,b),k.needsUpdate=!1}h=this.type,M.needsUpdate=!1,i.setRenderTarget(D,u,g)};function y(w,p){let b=e.update(E);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,v.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,v.needsUpdate=!0),w.mapPass===null?w.mapPass=new dn(s.x,s.y,{format:Di,type:Un}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,b,f,E,null),v.uniforms.shadow_pass.value=w.mapPass.texture,v.uniforms.resolution.value.set(w.map.width,w.map.height),v.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,b,v,E,null)}function S(w,p,b,D){let u=null,g=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(g!==void 0)u=g;else if(u=b.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let _=u.uuid,R=p.uuid,I=l[_];I===void 0&&(I={},l[_]=I);let C=I[R];C===void 0&&(C=u.clone(),I[R]=C,p.addEventListener("dispose",T)),u=C}if(u.visible=p.visible,u.wireframe=p.wireframe,D===zs?u.side=p.shadowSide!==null?p.shadowSide:p.side:u.side=p.shadowSide!==null?p.shadowSide:m[p.side],u.alphaMap=p.alphaMap,u.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,u.map=p.map,u.clipShadows=p.clipShadows,u.clippingPlanes=p.clippingPlanes,u.clipIntersection=p.clipIntersection,u.displacementMap=p.displacementMap,u.displacementScale=p.displacementScale,u.displacementBias=p.displacementBias,u.wireframeLinewidth=p.wireframeLinewidth,u.linewidth=p.linewidth,b.isPointLight===!0&&u.isMeshDistanceMaterial===!0){let _=i.properties.get(u);_.light=b}return u}function A(w,p,b,D,u,g){if(w.visible===!1)return;if(w.layers.test(u)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&g===zs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=e.update(w),C=w.material;if(Array.isArray(C)){let P=I.groups;for(let k=0,V=P.length;k<V;k++){let G=P[k],q=C[G.materialIndex];if(q&&q.visible){let $=S(w,q,D,g);w.onBeforeShadow(i,w,p,b,I,$,G),i.renderBufferDirect(b,null,I,$,w,G),w.onAfterShadow(i,w,p,b,I,$,G)}}}else if(C.visible){let P=S(w,C,D,g);w.onBeforeShadow(i,w,p,b,I,P,null),i.renderBufferDirect(b,null,I,P,w,null),w.onAfterShadow(i,w,p,b,I,P,null)}}let R=w.children;for(let I=0,C=R.length;I<C;I++)A(R[I],p,b,D,u,g)}function T(w){w.target.removeEventListener("dispose",T);for(let b in l){let D=l[b],u=w.target.uuid;u in D&&(D[u].dispose(),delete D[u])}}}function tx(i,e){function t(){let X=!1,de=new qe,Se=null,be=new qe(0,0,0,0);return{setMask:function(we){Se!==we&&!X&&(i.colorMask(we,we,we,we),Se=we)},setLocked:function(we){X=we},setClear:function(we,Ae,Ie,ue,Ue){Ue===!0&&(we*=ue,Ae*=ue,Ie*=ue),de.set(we,Ae,Ie,ue),be.equals(de)===!1&&(i.clearColor(we,Ae,Ie,ue),be.copy(de))},reset:function(){X=!1,Se=null,be.set(-1,0,0,0)}}}function n(){let X=!1,de=!1,Se=null,be=null,we=null;return{setReversed:function(Ae){if(de!==Ae){let Ie=e.get("EXT_clip_control");Ae?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),de=Ae;let ue=we;we=null,this.setClear(ue)}},getReversed:function(){return de},setTest:function(Ae){Ae?ee(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Ae){Se!==Ae&&!X&&(i.depthMask(Ae),Se=Ae)},setFunc:function(Ae){if(de&&(Ae=e0[Ae]),be!==Ae){switch(Ae){case Ia:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ps:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ds:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ae}},setLocked:function(Ae){X=Ae},setClear:function(Ae){we!==Ae&&(we=Ae,de&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){X=!1,Se=null,be=null,we=null,de=!1}}}function s(){let X=!1,de=null,Se=null,be=null,we=null,Ae=null,Ie=null,ue=null,Ue=null;return{setTest:function(He){X||(He?ee(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(He){de!==He&&!X&&(i.stencilMask(He),de=He)},setFunc:function(He,Ne,Ve){(Se!==He||be!==Ne||we!==Ve)&&(i.stencilFunc(He,Ne,Ve),Se=He,be=Ne,we=Ve)},setOp:function(He,Ne,Ve){(Ae!==He||Ie!==Ne||ue!==Ve)&&(i.stencilOp(He,Ne,Ve),Ae=He,Ie=Ne,ue=Ve)},setLocked:function(He){X=He},setClear:function(He){Ue!==He&&(i.clearStencil(He),Ue=He)},reset:function(){X=!1,de=null,Se=null,be=null,we=null,Ae=null,Ie=null,ue=null,Ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,d={},m={},f={},v=new WeakMap,x=[],E=null,M=!1,h=null,y=null,S=null,A=null,T=null,w=null,p=null,b=new lt(0,0,0),D=0,u=!1,g=null,_=null,R=null,I=null,C=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=V>=2);let q=null,$={},O=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),z=new qe().fromArray(O),W=new qe().fromArray(B);function J(X,de,Se,be){let we=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(X,Ae),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<Se;Ie++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(de+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ae}let j={};j[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Is),ve(!1),De(_c),ee(i.CULL_FACE),me(Zi);function ee(X){d[X]!==!0&&(i.enable(X),d[X]=!0)}function U(X){d[X]!==!1&&(i.disable(X),d[X]=!1)}function ce(X,de){return X===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===de&&f[i.READ_FRAMEBUFFER]===de?!1:(i.bindFramebuffer(i.FRAMEBUFFER,de),f[i.DRAW_FRAMEBUFFER]=de,f[i.READ_FRAMEBUFFER]=de,!0):f[X]===de?!1:(i.bindFramebuffer(X,de),f[X]=de,!0)}function re(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),f[X]||null}function Y(X,de){let Se=x,be=!1;if(X){Se=v.get(de),Se===void 0&&(Se=[],v.set(de,Se));let we=X.textures;if(Se.length!==we.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ie=we.length;Ae<Ie;Ae++)Se[Ae]=i.COLOR_ATTACHMENT0+Ae;Se.length=we.length,be=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,be=!0);be&&i.drawBuffers(Se)}function le(X){return E!==X?(i.useProgram(X),E=X,!0):!1}let Z={[$i]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};Z[Ru]=i.MIN,Z[Cu]=i.MAX;let ae={[co]:i.ZERO,[ho]:i.ONE,[Lu]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[uo]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[fo]:i.ONE_MINUS_DST_ALPHA,[Bu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function me(X,de,Se,be,we,Ae,Ie,ue,Ue,He){if(X===Zi){M===!0&&(U(i.BLEND),M=!1);return}if(M===!1&&(ee(i.BLEND),M=!0),X!==lo){if(X!==h||He!==u){if((y!==$i||T!==$i)&&(i.blendEquation(i.FUNC_ADD),y=$i,T=$i),He)switch(X){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",X);break}else switch(X){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",X);break}S=null,A=null,w=null,p=null,b.set(0,0,0),D=0,h=X,u=He}return}we=we||de,Ae=Ae||Se,Ie=Ie||be,(de!==y||we!==T)&&(i.blendEquationSeparate(Z[de],Z[we]),y=de,T=we),(Se!==S||be!==A||Ae!==w||Ie!==p)&&(i.blendFuncSeparate(ae[Se],ae[be],ae[Ae],ae[Ie]),S=Se,A=be,w=Ae,p=Ie),(ue.equals(b)===!1||Ue!==D)&&(i.blendColor(ue.r,ue.g,ue.b,Ue),b.copy(ue),D=Ue),h=X,u=!1}function Me(X,de){X.side===Pt?U(i.CULL_FACE):ee(i.CULL_FACE);let Se=X.side===It;de&&(Se=!Se),ve(Se),X.blending===Hs&&X.transparent===!1?me(Zi):me(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let be=X.stencilWrite;o.setTest(be),be&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Te(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(X){g!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),g=X)}function De(X){X!==wu?(ee(i.CULL_FACE),X!==_&&(X===_c?i.cullFace(i.BACK):X===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),_=X}function Ce(X){X!==R&&(k&&i.lineWidth(X),R=X)}function Te(X,de,Se){X?(ee(i.POLYGON_OFFSET_FILL),(I!==de||C!==Se)&&(I=de,C=Se,a.getReversed()&&(de=-de,Se=-Se),i.polygonOffset(de,Se))):U(i.POLYGON_OFFSET_FILL)}function ie(X){X?ee(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Le(X){X===void 0&&(X=i.TEXTURE0+P-1),q!==X&&(i.activeTexture(X),q=X)}function N(X,de,Se){Se===void 0&&(q===null?Se=i.TEXTURE0+P-1:Se=q);let be=$[Se];be===void 0&&(be={type:void 0,texture:void 0},$[Se]=be),(be.type!==X||be.texture!==de)&&(q!==Se&&(i.activeTexture(Se),q=Se),i.bindTexture(X,de||j[X]),be.type=X,be.texture=de)}function he(){let X=$[q];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function ke(){try{i.compressedTexImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function xe(){try{i.texSubImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function st(){try{i.texSubImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function H(){try{i.texStorage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function L(){try{i.texStorage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function se(){try{i.texImage2D(...arguments)}catch(X){tt("WebGLState:",X)}}function Ee(){try{i.texImage3D(...arguments)}catch(X){tt("WebGLState:",X)}}function ye(X){return m[X]!==void 0?m[X]:i.getParameter(X)}function Be(X,de){m[X]!==de&&(i.pixelStorei(X,de),m[X]=de)}function K(X){z.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),z.copy(X))}function Q(X){W.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),W.copy(X))}function oe(X,de){let Se=l.get(de);Se===void 0&&(Se=new WeakMap,l.set(de,Se));let be=Se.get(X);be===void 0&&(be=i.getUniformBlockIndex(de,X.name),i.uniformBlockBinding(de,be,be),Se.set(X,be))}function _e(X,de,Se){let we=l.get(de).get(X);c[we]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,Se),c[we]=Se)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},q=null,$={},f={},c={},v=new WeakMap,x=[],E=null,M=!1,h=null,y=null,S=null,A=null,T=null,w=null,p=null,b=new lt(0,0,0),D=0,u=!1,g=null,_=null,R=null,I=null,C=null,z.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:U,bindFramebuffer:ce,getBoundFramebuffer:re,drawBuffers:Y,useProgram:le,setBlending:me,setMaterial:Me,setFlipSided:ve,setCullFace:De,setLineWidth:Ce,setPolygonOffset:Te,setScissorTest:ie,activeTexture:Le,bindTexture:N,unbindTexture:he,compressedTexImage2D:Fe,compressedTexImage3D:ke,texImage2D:se,texImage3D:Ee,pixelStorei:Be,getParameter:ye,updateUBOMapping:oe,uniformBlockBinding:_e,texStorage2D:H,texStorage3D:L,texSubImage2D:xe,texSubImage3D:st,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ge,scissor:K,viewport:Q,reset:Re}}function nx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,d=new WeakMap,m=new Set,f,v=new WeakMap,x=new Set,E=new FinalizationRegistry(H=>x.delete(H)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(H,L){return M?new OffscreenCanvas(H,L):dr("canvas")}function y(H,L,se){let Ee=1,ye=Ge(H);if((ye.width>se||ye.height>se)&&(Ee=se/Math.max(ye.width,ye.height)),Ee<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Be=Math.floor(Ee*ye.width),K=Math.floor(Ee*ye.height);f===void 0&&(f=h(Be,K));let Q=L?h(Be,K):f;return Q.width=Be,Q.height=K,Q.getContext("2d").drawImage(H,0,0,Be,K),nt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Be+"x"+K+")."),Q}else return"data"in H&&nt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),H;return H}function S(H){return H.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:H.generateMipmaps}function A(H){i.generateMipmap(H)}function T(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(H,L,se,Ee,ye,Be=!1){if(H!==null){if(i[H]!==void 0)return i[H];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let K;Ee&&(K=e.get("EXT_texture_norm16"),K||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=L;if(L===i.RED&&(se===i.FLOAT&&(Q=i.R32F),se===i.HALF_FLOAT&&(Q=i.R16F),se===i.UNSIGNED_BYTE&&(Q=i.R8),se===i.UNSIGNED_SHORT&&K&&(Q=K.R16_EXT),se===i.SHORT&&K&&(Q=K.R16_SNORM_EXT)),L===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(Q=i.R8UI),se===i.UNSIGNED_SHORT&&(Q=i.R16UI),se===i.UNSIGNED_INT&&(Q=i.R32UI),se===i.BYTE&&(Q=i.R8I),se===i.SHORT&&(Q=i.R16I),se===i.INT&&(Q=i.R32I)),L===i.RG&&(se===i.FLOAT&&(Q=i.RG32F),se===i.HALF_FLOAT&&(Q=i.RG16F),se===i.UNSIGNED_BYTE&&(Q=i.RG8),se===i.UNSIGNED_SHORT&&K&&(Q=K.RG16_EXT),se===i.SHORT&&K&&(Q=K.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(Q=i.RG8UI),se===i.UNSIGNED_SHORT&&(Q=i.RG16UI),se===i.UNSIGNED_INT&&(Q=i.RG32UI),se===i.BYTE&&(Q=i.RG8I),se===i.SHORT&&(Q=i.RG16I),se===i.INT&&(Q=i.RG32I)),L===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),se===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),se===i.UNSIGNED_INT&&(Q=i.RGB32UI),se===i.BYTE&&(Q=i.RGB8I),se===i.SHORT&&(Q=i.RGB16I),se===i.INT&&(Q=i.RGB32I)),L===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),se===i.UNSIGNED_INT&&(Q=i.RGBA32UI),se===i.BYTE&&(Q=i.RGBA8I),se===i.SHORT&&(Q=i.RGBA16I),se===i.INT&&(Q=i.RGBA32I)),L===i.RGB&&(se===i.UNSIGNED_SHORT&&K&&(Q=K.RGB16_EXT),se===i.SHORT&&K&&(Q=K.RGB16_SNORM_EXT),se===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),L===i.RGBA){let oe=Be?ur:pt.getTransfer(ye);se===i.FLOAT&&(Q=i.RGBA32F),se===i.HALF_FLOAT&&(Q=i.RGBA16F),se===i.UNSIGNED_BYTE&&(Q=oe===_t?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT&&K&&(Q=K.RGBA16_EXT),se===i.SHORT&&K&&(Q=K.RGBA16_SNORM_EXT),se===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function p(H,L){let se;return H?L===null||L===kn||L===es?se=i.DEPTH24_STENCIL8:L===sn?se=i.DEPTH32F_STENCIL8:L===Gs&&(se=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===kn||L===es?se=i.DEPTH_COMPONENT24:L===sn?se=i.DEPTH_COMPONENT32F:L===Gs&&(se=i.DEPTH_COMPONENT16),se}function b(H,L){return S(H)===!0||H.isFramebufferTexture&&H.minFilter!==At&&H.minFilter!==en?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function D(H){let L=new WeakRef(H);n.get(H).__ref=L,x.add(L),E.register(H,L,L)}function u(H){let L=n.get(H).__ref;L!==void 0&&(x.delete(L),E.unregister(L))}function g(H){R(H.target)}function _(H){I(H.target)}function R(H){H.removeEventListener("dispose",g),u(H),P(H),H.isVideoTexture&&d.delete(H),H.isHTMLTexture&&m.delete(H)}function I(H){H.removeEventListener("dispose",_),u(H),V(H)}function C(){for(let H of x){let L=H.deref();L!==void 0&&(L.isRenderTarget===!0?I(L):R(L))}x.clear(),m.clear()}function P(H){let L=n.get(H);if(L.__webglInit===void 0)return;let se=H.source,Ee=v.get(se);if(Ee){let ye=Ee[L.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&k(H),Object.keys(Ee).length===0&&v.delete(se)}n.remove(H)}function k(H){let L=n.get(H);i.deleteTexture(L.__webglTexture);let se=H.source,Ee=v.get(se);delete Ee[L.__cacheKey],a.memory.textures--}function V(H){let L=n.get(H);L.__depthDisposeCallback&&L.__depthDisposeCallback();let se=H.depthTexture;if(se&&se.renderTarget===H&&R(se),H.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(L.__webglFramebuffer[ye]))for(let Be=0;Be<L.__webglFramebuffer[ye].length;Be++)i.deleteFramebuffer(L.__webglFramebuffer[ye][Be]);else i.deleteFramebuffer(L.__webglFramebuffer[ye]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[ye])}else{if(Array.isArray(L.__webglFramebuffer))for(let ye=0;ye<L.__webglFramebuffer.length;ye++)i.deleteFramebuffer(L.__webglFramebuffer[ye]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let ye=0;ye<L.__webglColorRenderbuffer.length;ye++)L.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[ye]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Ee=H.textures;for(let ye=0,Be=Ee.length;ye<Be;ye++){let K=n.get(Ee[ye]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(Ee[ye])}n.remove(H)}let G=0;function q(){G=0}function $(){return G}function O(H){G=H}function B(){let H=G;return H>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,H}function z(H){let L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.mipmapsAutoUpdate),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function W(H,L){let se=n.get(H);if(H.isVideoTexture&&st(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&se.__version!==H.version){let Ee=H.image;if(Ee===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{me(se,H,L);return}}else H.isExternalTexture&&(se.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+L)}function J(H,L){let se=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&se.__version!==H.version){me(se,H,L);return}else H.isExternalTexture&&(se.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+L)}function j(H,L){let se=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&se.__version!==H.version){me(se,H,L);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+L)}function ee(H,L){let se=n.get(H);if(H.version>0&&se.__version!==H.version){Me(se,H,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+L)}let U={[Na]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},ce={[At]:i.NEAREST,[po]:i.NEAREST_MIPMAP_NEAREST,[Bc]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Hu]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},re={[Xu]:i.NEVER,[Yc]:i.ALWAYS,[Yu]:i.LESS,[Wc]:i.LEQUAL,[qu]:i.EQUAL,[Xc]:i.GEQUAL,[Qu]:i.GREATER,[ju]:i.NOTEQUAL};function Y(H,L){let se=L.magFilter,Ee=L.minFilter;if(L.type===sn&&L.format!==Qn&&L.format!==Kn&&e.has("OES_texture_float_linear")===!1&&((se!==At||Ee!==At&&Ee!==po)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=At,Ee=Ee!==At&&Ee!==en&&L.mipmaps.length>0?po:At),i.texParameteri(H,i.TEXTURE_WRAP_S,U[L.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,U[L.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,U[L.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,ce[se]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,ce[Ee]),L.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,re[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===At||L.minFilter!==Bc&&L.minFilter!==di||L.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");i.texParameterf(H,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function le(H,L){let se=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",g),D(L));let Ee=L.source,ye=v.get(Ee);ye===void 0&&(ye={},v.set(Ee,ye));let Be=z(L);if(Be!==H.__cacheKey){ye[Be]===void 0&&(ye[Be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,se=!0),ye[Be].usedTimes++;let K=ye[H.__cacheKey];K!==void 0&&(ye[H.__cacheKey].usedTimes--,K.usedTimes===0&&k(L)),H.__cacheKey=Be,H.__webglTexture=ye[Be].texture}return se}function Z(H,L,se){return Math.floor(Math.floor(H/se)/L)}function ae(H,L,se,Ee){let Be=H.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,se,Ee,L.data);else{Be.sort((Re,X)=>Re.start-X.start);let K=0;for(let Re=1;Re<Be.length;Re++){let X=Be[K],de=Be[Re],Se=X.start+X.count,be=Z(de.start,L.width,4),we=Z(X.start,L.width,4);de.start<=Se+1&&be===we&&Z(de.start+de.count-1,L.width,4)===be?X.count=Math.max(X.count,de.start+de.count-X.start):(++K,Be[K]=de)}Be.length=K+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let Re=0,X=Be.length;Re<X;Re++){let de=Be[Re],Se=Math.floor(de.start/4),be=Math.ceil(de.count/4),we=Se%L.width,Ae=Math.floor(Se/L.width),Ie=be,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,we,Ae,Ie,ue,se,Ee,L.data)}H.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function me(H,L,se){let Ee=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Ee=i.TEXTURE_3D);let ye=le(H,L),Be=L.source;t.bindTexture(Ee,H.__webglTexture,i.TEXTURE0+se);let K=n.get(Be);if(Be.version!==K.__version||ye===!0){if(t.activeTexture(i.TEXTURE0+se),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let ue=pt.getPrimaries(pt.workingColorSpace),Ue=L.colorSpace===xn?null:pt.getPrimaries(L.colorSpace),He=L.colorSpace===xn||ue===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let oe=y(L.image,!1,s.maxTextureSize);oe=Ye(L,oe);let _e=r.convert(L.format,L.colorSpace),Re=r.convert(L.type),X=w(L.internalFormat,_e,Re,L.normalized,L.colorSpace,L.isVideoTexture);Y(Ee,L);let de,Se=L.mipmaps,be=L.isVideoTexture!==!0,we=K.__version===void 0||ye===!0,Ae=Be.dataReady,Ie=b(L,oe);if(L.isDepthTexture)X=p(L.format===Kn,L.type),we&&(be?t.texStorage2D(i.TEXTURE_2D,1,X,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,X,oe.width,oe.height,0,_e,Re,null));else if(L.isDataTexture)if(Se.length>0){be&&we&&t.texStorage2D(i.TEXTURE_2D,Ie,X,Se[0].width,Se[0].height);for(let ue=0,Ue=Se.length;ue<Ue;ue++)de=Se[ue],be?Ae&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,de.width,de.height,_e,Re,de.data):t.texImage2D(i.TEXTURE_2D,ue,X,de.width,de.height,0,_e,Re,de.data);L.generateMipmaps=!1}else be?(we&&t.texStorage2D(i.TEXTURE_2D,Ie,X,oe.width,oe.height),Ae&&ae(L,oe,_e,Re)):t.texImage2D(i.TEXTURE_2D,0,X,oe.width,oe.height,0,_e,Re,oe.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){be&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,X,Se[0].width,Se[0].height,oe.depth);for(let ue=0,Ue=Se.length;ue<Ue;ue++)if(de=Se[ue],L.format!==vn)if(_e!==null)if(be){if(Ae)if(L.layerUpdates.size>0){let He=eh(de.width,de.height,L.format,L.type);for(let Ne of L.layerUpdates){let Ve=de.data.subarray(Ne*He/de.data.BYTES_PER_ELEMENT,(Ne+1)*He/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ne,de.width,de.height,1,_e,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,de.width,de.height,oe.depth,_e,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,X,de.width,de.height,oe.depth,0,de.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,de.width,de.height,oe.depth,_e,Re,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,X,de.width,de.height,oe.depth,0,_e,Re,de.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{be&&we&&t.texStorage2D(i.TEXTURE_2D,Ie,X,Se[0].width,Se[0].height);for(let ue=0,Ue=Se.length;ue<Ue;ue++)de=Se[ue],L.format!==vn?_e!==null?be?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,de.width,de.height,_e,de.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,X,de.width,de.height,0,de.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ae&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,de.width,de.height,_e,Re,de.data):t.texImage2D(i.TEXTURE_2D,ue,X,de.width,de.height,0,_e,Re,de.data)}else if(L.isDataArrayTexture)if(be){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,X,oe.width,oe.height,oe.depth),Ae)if(L.layerUpdates.size>0){let ue=eh(oe.width,oe.height,L.format,L.type);for(let Ue of L.layerUpdates){let He=oe.data.subarray(Ue*ue/oe.data.BYTES_PER_ELEMENT,(Ue+1)*ue/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,oe.width,oe.height,1,_e,Re,He)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,Re,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,oe.width,oe.height,oe.depth,0,_e,Re,oe.data);else if(L.isData3DTexture)be?(we&&t.texStorage3D(i.TEXTURE_3D,Ie,X,oe.width,oe.height,oe.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,Re,oe.data)):t.texImage3D(i.TEXTURE_3D,0,X,oe.width,oe.height,oe.depth,0,_e,Re,oe.data);else if(L.isFramebufferTexture){if(we)if(be)t.texStorage2D(i.TEXTURE_2D,Ie,X,oe.width,oe.height);else{let ue=oe.width,Ue=oe.height;for(let He=0;He<Ie;He++)t.texImage2D(i.TEXTURE_2D,He,X,ue,Ue,0,_e,Re,null),ue>>=1,Ue>>=1}}else if(L.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==ue){ue.appendChild(oe),m.add(L),ue.onpaint=Ve=>{let rt=Ve.changedElements;for(let Tt of m)rt.includes(Tt.image)&&(Tt.needsUpdate=!0)},ue.requestPaint();return}let Ue;try{Ue=ue.getElementImageDefaultSize(oe)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;ue.requestPaint();return}let He=Math.ceil(Ue.width),Ne=Math.ceil(Ue.height);if(He===0||Ne===0)return;(we||H.__width!==He||H.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),H.__width=He,H.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:He,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(be&&we){let ue=Ge(Se[0]);t.texStorage2D(i.TEXTURE_2D,Ie,X,ue.width,ue.height)}for(let ue=0,Ue=Se.length;ue<Ue;ue++)de=Se[ue],be?Ae&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,_e,Re,de):t.texImage2D(i.TEXTURE_2D,ue,X,_e,Re,de);L.generateMipmaps=!1}else if(be){if(we){let ue=Ge(oe);t.texStorage2D(i.TEXTURE_2D,Ie,X,ue.width,ue.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Re,oe)}else t.texImage2D(i.TEXTURE_2D,0,X,_e,Re,oe);S(L)&&L.mipmapsAutoUpdate===!0&&A(Ee),K.__version=Be.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function Me(H,L,se){if(L.image.length!==6)return;let Ee=le(H,L),ye=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+se);let Be=n.get(ye);if(ye.version!==Be.__version||Ee===!0){t.activeTexture(i.TEXTURE0+se);let K=pt.getPrimaries(pt.workingColorSpace),Q=L.colorSpace===xn?null:pt.getPrimaries(L.colorSpace),oe=L.colorSpace===xn||K===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let _e=L.isCompressedTexture||L.image[0].isCompressedTexture,Re=L.image[0]&&L.image[0].isDataTexture,X=[];for(let Ne=0;Ne<6;Ne++)!_e&&!Re?X[Ne]=y(L.image[Ne],!0,s.maxCubemapSize):X[Ne]=Re?L.image[Ne].image:L.image[Ne],X[Ne]=Ye(L,X[Ne]);let de=X[0],Se=r.convert(L.format,L.colorSpace),be=r.convert(L.type),we=w(L.internalFormat,Se,be,L.normalized,L.colorSpace),Ae=L.isVideoTexture!==!0,Ie=Be.__version===void 0||Ee===!0,ue=ye.dataReady,Ue=b(L,de);Y(i.TEXTURE_CUBE_MAP,L);let He;if(L.isDepthTexture){if(we=p(L.format===Kn,L.type),Ie)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,de.width,de.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,de.width,de.height,0,Se,be,null)}else if(_e){Ae&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,we,de.width,de.height);for(let Ne=0;Ne<6;Ne++){He=X[Ne].mipmaps;for(let Ve=0;Ve<He.length;Ve++){let rt=He[Ve];L.format!==vn?Se!==null?Ae?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve,0,0,rt.width,rt.height,Se,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve,we,rt.width,rt.height,0,rt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve,0,0,rt.width,rt.height,Se,be,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve,we,rt.width,rt.height,0,Se,be,rt.data)}}}else{if(He=L.mipmaps,Ae&&Ie){He.length>0&&Ue++;let Ne=Ge(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,we,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Re){Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,X[Ne].width,X[Ne].height,Se,be,X[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,X[Ne].width,X[Ne].height,0,Se,be,X[Ne].data);for(let Ve=0;Ve<He.length;Ve++){let Tt=He[Ve].image[Ne].image;Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve+1,0,0,Tt.width,Tt.height,Se,be,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve+1,we,Tt.width,Tt.height,0,Se,be,Tt.data)}}else{Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Se,be,X[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,we,Se,be,X[Ne]);for(let Ve=0;Ve<He.length;Ve++){let rt=He[Ve];Ae?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve+1,0,0,Se,be,rt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Ve+1,we,Se,be,rt.image[Ne])}}}S(L)&&L.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Be.__version=ye.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function ve(H,L,se,Ee,ye,Be){let K=r.convert(se.format,se.colorSpace),Q=r.convert(se.type),oe=w(se.internalFormat,K,Q,se.normalized,se.colorSpace),_e=n.get(L),Re=n.get(se);if(Re.__renderTarget=L,!_e.__hasExternalTextures){let X=Math.max(1,L.width>>Be),de=Math.max(1,L.height>>Be);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,Be,oe,X,de,L.depth,0,K,Q,null):t.texImage2D(ye,Be,oe,X,de,0,K,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,H),xe(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,ye,Re.__webglTexture,0,ke(L)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,ye,Re.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(H,L,se){if(i.bindRenderbuffer(i.RENDERBUFFER,H),L.depthBuffer){let Ee=L.depthTexture,ye=Ee&&Ee.isDepthTexture?Ee.type:null,Be=p(L.stencilBuffer,ye),K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(L),Be,L.width,L.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(L),Be,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Be,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,H)}else{let Ee=L.textures;for(let ye=0;ye<Ee.length;ye++){let Be=Ee[ye],K=r.convert(Be.format,Be.colorSpace),Q=r.convert(Be.type),oe=w(Be.internalFormat,K,Q,Be.normalized,Be.colorSpace);xe(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(L),oe,L.width,L.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(L),oe,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,oe,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(H,L,se){let Ee=L.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=n.get(L.depthTexture);ye.__renderTarget=L;let Be=Ee?L.depthTexture.image[0]:L.depthTexture.image;(!ye.__webglTexture||Be.width!==L.width||Be.height!==L.height)&&(Be.width=L.width,Be.height=L.height,L.depthTexture.needsUpdate=!0),Ee?ee(L.depthTexture,0):W(L.depthTexture,0);let K=ye.__webglTexture,Q=ke(L),oe=Ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+se:i.TEXTURE_2D,_e=L.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Qn)xe(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,oe,K,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_e,oe,K,0);else if(L.depthTexture.format===Kn)xe(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,oe,K,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,_e,oe,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(H){let L=n.get(H),se=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){let Ee=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Ee){let ye=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Ee.removeEventListener("dispose",ye)};Ee.addEventListener("dispose",ye),L.__depthDisposeCallback=ye}L.__boundDepthTexture=Ee}if(H.depthTexture&&!L.__autoAllocateDepthBuffer)if(se)for(let Ee=0;Ee<6;Ee++)Ce(L.__webglFramebuffer[Ee],H,Ee);else H.texture.mipmaps.length>0?Ce(L.__webglFramebuffer[0],H,0):Ce(L.__webglFramebuffer,H,0);else if(se){L.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[Ee]),L.__webglDepthbuffer[Ee]===void 0)L.__webglDepthbuffer[Ee]=i.createRenderbuffer(),De(L.__webglDepthbuffer[Ee],H,!1);else{let ye=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=L.__webglDepthbuffer[Ee];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Be)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),De(L.__webglDepthbuffer,H,!1);else{let ye=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(H,L,se){let Ee=n.get(H);L!==void 0&&ve(Ee.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&Te(H)}function Le(H){let L=H.texture,se=n.get(H),Ee=n.get(L);H.addEventListener("dispose",_),D(H);let ye=H.textures,Be=H.isWebGLCubeRenderTarget===!0,K=ye.length>1;if(K||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=L.version,a.memory.textures++),Be){se.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(L.mipmaps.length>0){se.__webglFramebuffer[Q]=[];for(let oe=0;oe<L.mipmaps.length;oe++)se.__webglFramebuffer[Q][oe]=i.createFramebuffer()}else se.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(L.mipmaps.length>0){se.__webglFramebuffer=[];for(let Q=0;Q<L.mipmaps.length;Q++)se.__webglFramebuffer[Q]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(K)for(let Q=0,oe=ye.length;Q<oe;Q++){let _e=n.get(ye[Q]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(H.samples>0&&xe(H)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let Q=0;Q<ye.length;Q++){let oe=ye[Q];se.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[Q]);let _e=r.convert(oe.format,oe.colorSpace),Re=r.convert(oe.type),X=w(oe.internalFormat,_e,Re,oe.normalized,oe.colorSpace,H.isXRRenderTarget===!0),de=ke(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,X,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,se.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),De(se.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),Y(i.TEXTURE_CUBE_MAP,L);for(let Q=0;Q<6;Q++)if(L.mipmaps.length>0)for(let oe=0;oe<L.mipmaps.length;oe++)ve(se.__webglFramebuffer[Q][oe],H,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe);else ve(se.__webglFramebuffer[Q],H,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(L)?A(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}else if(K){for(let Q=0,oe=ye.length;Q<oe;Q++){let _e=ye[Q],Re=n.get(_e),X=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(X=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Re.__webglTexture),Y(X,_e),ve(se.__webglFramebuffer,H,_e,i.COLOR_ATTACHMENT0+Q,X,0),S(_e)&&A(X)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Q=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,Ee.__webglTexture),Y(Q,L),L.mipmaps.length>0)for(let oe=0;oe<L.mipmaps.length;oe++)ve(se.__webglFramebuffer[oe],H,L,i.COLOR_ATTACHMENT0,Q,oe);else ve(se.__webglFramebuffer,H,L,i.COLOR_ATTACHMENT0,Q,0);S(L)?A(Q):L.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&Te(H)}function N(H){let L=H.textures;for(let se=0,Ee=L.length;se<Ee;se++){let ye=L[se];if(S(ye)&&ye.mipmapsAutoUpdate===!0){let Be=T(H),K=n.get(ye).__webglTexture;t.bindTexture(Be,K),A(Be),t.unbindTexture()}}}let he=[];function Fe(H){if(H.samples>0){if(xe(H)===!1){let L=H.textures,se=H.width,Ee=H.height,ye=i.COLOR_BUFFER_BIT,Be=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(H),Q=L.length>1;if(Q)for(let _e=0;_e<L.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let _e=0;_e<L.length;_e++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[_e]);let Re=n.get(L[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,se,Ee,0,0,se,Ee,ye,i.NEAREST),c===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+_e),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&he.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let _e=0;_e<L.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,K.__webglColorRenderbuffer[_e]);let Re=n.get(L[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let L=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function ke(H){return Math.min(s.maxSamples,H.samples)}function xe(H){let L=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function st(H){let L=a.render.frame;d.get(H)!==L&&(d.set(H,L),H.update())}function Ye(H,L){let se=H.colorSpace,Ee=H.format,ye=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||se!==hr&&se!==xn&&(pt.getTransfer(se)===_t?(Ee!==vn||ye!==gn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",se)),L}function Ge(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=q,this.getTextureUnits=$,this.setTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=j,this.setTextureCube=ee,this.rebindTextures=ie,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=xe,this.dispose=C}function ix(i,e){function t(n,s=xn){let r,a=pt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===kc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===mo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===Hc)return i.RGB;if(n===vn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===yo)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===Pr||n===Dr||n===Fr||n===Br)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===bo||n===wo||n===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===To||n===Eo||n===Ro||n===Co||n===Nr||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===To)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ro)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Po||n===Do||n===Fo||n===Bo||n===No||n===ko||n===Uo||n===Oo||n===zo||n===Ho||n===Go||n===Vo||n===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Yo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===jo||n===kr||n===Jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,m=null,f=null,v=null,x=null,E=typeof XRWebGLBinding<"u",M=new mh,h={},y=t.getContextAttributes(),S=null,A=null,T=[],w=[],p=new it,b=null,D=null,u=new $t;u.viewport=new qe;let g=new $t;g.viewport=new qe;let _=[u,g],R=new ao,I=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let W=T[z];return W===void 0&&(W=new Ns,T[z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(z){let W=T[z];return W===void 0&&(W=new Ns,T[z]=W),W.getGripSpace()},this.getHand=function(z){let W=T[z];return W===void 0&&(W=new Ns,T[z]=W),W.getHandSpace()};function P(z){let W=w.indexOf(z.inputSource);if(W===-1)return;let J=T[W];J!==void 0&&(J.update(z.inputSource,z.frame,l||a),J.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let z=0;z<T.length;z++){let W=w[z];W!==null&&(w[z]=null,T[z].disconnect(W))}I=null,C=null,M.reset();for(let z in h)delete h[z];if(e.setRenderTarget(S),v=null,f=null,m=null,s=null,A=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),D!==null){let z=D.camera;z.fov=D.fov,z.zoom=D.zoom,z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:v},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,j=null,ee=null;y.depth&&(ee=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=y.stencil?Kn:Qn,j=y.stencil?es:kn);let U={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(U),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new dn(f.textureWidth,f.textureHeight,{format:vn,type:gn,depthTexture:new ui(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),A=new dn(v.framebufferWidth,v.framebufferHeight,{format:vn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function V(z){for(let W=0;W<z.removed.length;W++){let J=z.removed[W],j=w.indexOf(J);j>=0&&(w[j]=null,T[j].disconnect(J))}for(let W=0;W<z.added.length;W++){let J=z.added[W],j=w.indexOf(J);if(j===-1){for(let U=0;U<T.length;U++)if(U>=w.length){w.push(J),j=U;break}else if(w[U]===null){w[U]=J,j=U;break}if(j===-1)break}let ee=T[j];ee&&ee.connect(J)}}function G(z,W){W===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(W.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let W=z.near,J=z.far;M.texture!==null&&(M.depthNear>0&&(W=M.depthNear),M.depthFar>0&&(J=M.depthFar)),R.near=g.near=u.near=W,R.far=g.far=u.far=J,(I!==R.near||C!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,C=R.far),R.layers.mask=z.layers.mask|6,u.layers.mask=R.layers.mask&-5,g.layers.mask=R.layers.mask&-3;let j=z.parent,ee=R.cameras;G(R,j);for(let U=0;U<ee.length;U++)G(ee[U],j);R.projectionMatrix.copy(u.projectionMatrix),R.projectionMatrixInverse.copy(u.projectionMatrixInverse),D===null&&z.isPerspectiveCamera&&(D={camera:z,fov:z.fov,zoom:z.zoom}),q(z,R,j)};function q(z,W,J){J===null?z.matrix.copy(W.matrixWorld):(z.matrix.copy(J.matrixWorld),z.matrix.invert(),z.matrix.multiply(W.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(W.projectionMatrix),z.projectionMatrixInverse.copy(W.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Oa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&v===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=z)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(R)},this.getCameraTexture=function(z){return h[z]};let $=null;function O(z,W){if(d=W.getViewerPose(l||a),x=W,d!==null){let J=d.views;v!==null&&(e.setRenderTargetFramebuffer(A,v.framebuffer),e.setRenderTarget(A));let j=!1;J.length!==R.cameras.length&&(R.cameras.length=0,j=!0);for(let re=0;re<J.length;re++){let Y=J[re],le=null;if(v!==null)le=v.getViewport(Y);else{let ae=m.getViewSubImage(f,Y);le=ae.viewport,re===0&&(e.setRenderTargetTextures(A,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(A))}let Z=_[re];Z===void 0&&(Z=new $t,Z.layers.enable(re),Z.viewport=new qe,_[re]=Z),Z.matrix.fromArray(Y.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(le.x,le.y,le.width,le.height),re===0&&(R.matrix.copy(Z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),j===!0&&R.cameras.push(Z)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){m=n.getBinding();let re=m.getDepthInformation(J[0]);re&&re.isValid&&re.texture&&M.init(re,s.renderState)}if(ee&&ee.includes("camera-access")&&E){e.state.unbindTexture(),m=n.getBinding();for(let re=0;re<J.length;re++){let Y=J[re].camera;if(Y){let le=h[Y];le||(le=new Sr,h[Y]=le);let Z=m.getCameraImage(Y);le.sourceTexture=Z}}}}for(let J=0;J<T.length;J++){let j=w[J],ee=T[J];j!==null&&ee!==void 0&&ee.update(j,W,l||a)}$&&$(z,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let B=new T0;B.setAnimationLoop(O),this.setAnimationLoop=function(z){$=z},this.dispose=function(){}}},ax=new Mt,N0=new at;N0.set(-1,0,0,0,1,0,0,0,1);function ox(i,e){function t(M,h){M.matrixAutoUpdate===!0&&M.updateMatrix(),h.value.copy(M.matrix)}function n(M,h){h.color.getRGB(M.fogColor.value,Kc(i)),h.isFog?(M.fogNear.value=h.near,M.fogFar.value=h.far):h.isFogExp2&&(M.fogDensity.value=h.density)}function s(M,h,y,S,A){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(M,h):h.isMeshLambertMaterial?(r(M,h),h.envMap&&(M.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(M,h),m(M,h)):h.isMeshPhongMaterial?(r(M,h),d(M,h),h.envMap&&(M.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(M,h),f(M,h),h.isMeshPhysicalMaterial&&v(M,h,A)):h.isMeshMatcapMaterial?(r(M,h),x(M,h)):h.isMeshDepthMaterial?r(M,h):h.isMeshDistanceMaterial?(r(M,h),E(M,h)):h.isMeshNormalMaterial?r(M,h):h.isLineBasicMaterial?(a(M,h),h.isLineDashedMaterial&&o(M,h)):h.isPointsMaterial?c(M,h,y,S):h.isSpriteMaterial?l(M,h):h.isShadowMaterial?(M.color.value.copy(h.color),M.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(M,h){M.opacity.value=h.opacity,h.color&&M.diffuse.value.copy(h.color),h.emissive&&M.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(M.map.value=h.map,t(h.map,M.mapTransform)),h.alphaMap&&(M.alphaMap.value=h.alphaMap,t(h.alphaMap,M.alphaMapTransform)),h.bumpMap&&(M.bumpMap.value=h.bumpMap,t(h.bumpMap,M.bumpMapTransform),M.bumpScale.value=h.bumpScale,h.side===It&&(M.bumpScale.value*=-1)),h.normalMap&&(M.normalMap.value=h.normalMap,t(h.normalMap,M.normalMapTransform),M.normalScale.value.copy(h.normalScale),h.side===It&&M.normalScale.value.negate()),h.displacementMap&&(M.displacementMap.value=h.displacementMap,t(h.displacementMap,M.displacementMapTransform),M.displacementScale.value=h.displacementScale,M.displacementBias.value=h.displacementBias),h.emissiveMap&&(M.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,M.emissiveMapTransform)),h.specularMap&&(M.specularMap.value=h.specularMap,t(h.specularMap,M.specularMapTransform)),h.alphaTest>0&&(M.alphaTest.value=h.alphaTest);let y=e.get(h),S=y.envMap,A=y.envMapRotation;S&&(M.envMap.value=S,M.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(A)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(N0),M.reflectivity.value=h.reflectivity,M.ior.value=h.ior,M.refractionRatio.value=h.refractionRatio),h.lightMap&&(M.lightMap.value=h.lightMap,M.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,M.lightMapTransform)),h.aoMap&&(M.aoMap.value=h.aoMap,M.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,M.aoMapTransform))}function a(M,h){M.diffuse.value.copy(h.color),M.opacity.value=h.opacity,h.map&&(M.map.value=h.map,t(h.map,M.mapTransform))}function o(M,h){M.dashSize.value=h.dashSize,M.totalSize.value=h.dashSize+h.gapSize,M.scale.value=h.scale}function c(M,h,y,S){M.diffuse.value.copy(h.color),M.opacity.value=h.opacity,M.size.value=h.size*y,M.scale.value=S*.5,h.map&&(M.map.value=h.map,t(h.map,M.uvTransform)),h.alphaMap&&(M.alphaMap.value=h.alphaMap,t(h.alphaMap,M.alphaMapTransform)),h.alphaTest>0&&(M.alphaTest.value=h.alphaTest)}function l(M,h){M.diffuse.value.copy(h.color),M.opacity.value=h.opacity,M.rotation.value=h.rotation,h.map&&(M.map.value=h.map,t(h.map,M.mapTransform)),h.alphaMap&&(M.alphaMap.value=h.alphaMap,t(h.alphaMap,M.alphaMapTransform)),h.alphaTest>0&&(M.alphaTest.value=h.alphaTest)}function d(M,h){M.specular.value.copy(h.specular),M.shininess.value=Math.max(h.shininess,1e-4)}function m(M,h){h.gradientMap&&(M.gradientMap.value=h.gradientMap)}function f(M,h){M.metalness.value=h.metalness,h.metalnessMap&&(M.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,M.metalnessMapTransform)),M.roughness.value=h.roughness,h.roughnessMap&&(M.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,M.roughnessMapTransform)),h.envMap&&(M.envMapIntensity.value=h.envMapIntensity)}function v(M,h,y){M.ior.value=h.ior,h.diffuseRoughness>0&&(M.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),h.sheen>0&&(M.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),M.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(M.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,M.sheenColorMapTransform)),h.sheenRoughnessMap&&(M.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,M.sheenRoughnessMapTransform))),h.clearcoat>0&&(M.clearcoat.value=h.clearcoat,M.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(M.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,M.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(M.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===It&&M.clearcoatNormalScale.value.negate())),h.dispersion>0&&(M.dispersion.value=h.dispersion),h.retroreflectivity>0&&(M.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(M.iridescence.value=h.iridescence,M.iridescenceIOR.value=h.iridescenceIOR,M.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(M.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,M.iridescenceMapTransform)),h.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),h.transmission>0&&(M.transmission.value=h.transmission,M.transmissionSamplerMap.value=y.texture,M.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(M.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,M.transmissionMapTransform)),M.thickness.value=h.thickness,h.thicknessMap&&(M.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=h.attenuationDistance,M.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(M.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(M.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=h.specularIntensity,M.specularColor.value.copy(h.specularColor),h.specularColorMap&&(M.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,M.specularColorMapTransform)),h.specularIntensityMap&&(M.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,M.specularIntensityMapTransform))}function x(M,h){h.matcap&&(M.matcap.value=h.matcap)}function E(M,h){let y=e.get(h).light;M.referencePosition.value.setFromMatrixPosition(y.matrixWorld),M.nearDistance.value=y.shadow.camera.near,M.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lx(i,e,t,n){let s={},r={};function a(y,S){let A=S.program;n.uniformBlockBinding(y,A,s[y.id])}function o(y,S){let A=s[y.id];A===void 0&&(x(y),A=c(y),s[y.id]=A,y.addEventListener("dispose",M));let T=S.program;n.updateUBOMapping(y,T);let w=e.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let S=i.createBuffer(),A=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],A=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,p=A.length;w<p;w++){let b=A[w];if(Array.isArray(b))for(let D=0,u=b.length;D<u;D++)d(b[D],w,D,T);else d(b,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,S,A,T){if(f(y,S,A,T)===!0){let w=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let D=0;D<p.length;D++){let u=p[D],g=E(u,!0);m(u,y.__data,b),b+=g.storage/Float32Array.BYTES_PER_ELEMENT}}else m(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function m(y,S,A){typeof y=="number"||typeof y=="boolean"?S[A]=y:y.isMatrix3?(S[A]=y.elements[0],S[A+1]=y.elements[1],S[A+2]=y.elements[2],S[A+3]=0,S[A+4]=y.elements[3],S[A+5]=y.elements[4],S[A+6]=y.elements[5],S[A+7]=0,S[A+8]=y.elements[6],S[A+9]=y.elements[7],S[A+10]=y.elements[8],S[A+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-A),A):y.toArray(S,A)}function f(y,S,A,T){let w=y.value,p=S+"_"+A;if(Array.isArray(w)){T[p]===void 0&&(T[p]=[]);let b=T[p],D=!1;for(let u=0;u<w.length;u++)v(w[u],b,u)===!0&&(D=!0);return D}return v(w,T,p)}function v(y,S,A){if(S[A]===void 0)return typeof y=="number"||typeof y=="boolean"?S[A]=y:ArrayBuffer.isView(y)?S[A]=y.slice():S[A]=y.clone(),!0;{let T=S[A];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function x(y){let S=y.uniforms,A=0,T=16;for(let p=0,b=S.length;p<b;p++){let D=Array.isArray(S[p])?S[p]:[S[p]];for(let u=0,g=D.length;u<g;u++){let _=D[u],R=Array.isArray(_.value)?_.value:[_.value],I=Array.isArray(S[p])||Array.isArray(_.value),C=A;for(let k=0,V=R.length;k<V;k++){let G=R[k],q=E(G,I),$=A%T,O=$%q.boundary,B=$+O;A+=O,B!==0&&T-B<q.storage&&(A+=T-B),k===0&&(C=A),A+=q.storage}let P=_.type==="int"?Int32Array:_.type==="uint"?Uint32Array:Float32Array;_.__data=new P((A-C)/Float32Array.BYTES_PER_ELEMENT),_.__offset=C}}let w=A%T;return w>0&&(A+=T-w),y.__size=A,y.__cache={},this}function E(y,S){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function M(y){let S=y.target;S.removeEventListener("dispose",M),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:h}}var cx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function hx(){return Zn===null&&(Zn=new Ei(cx,16,16,Di,Un),Zn.name="DFG_LUT",Zn.minFilter=en,Zn.magFilter=en,Zn.wrapS=Yn,Zn.wrapT=Yn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var il=class{constructor(e={}){let{canvas:t=Ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:v=gn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let E=v,M=new Set([_o,yo,xo]),h=new Set([gn,kn,Gs,es,go,vo]),y=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,p=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let u=this,g=!1,_=null,R=null,I=null,C=null;this._outputColorSpace=Zt;let P=0,k=0,V=null,G=-1,q=null,$=new qe,O=new qe,B=null,z=new lt(0),W=0,J=t.width,j=t.height,ee=1,U=null,ce=null,re=new qe(0,0,J,j),Y=new qe(0,0,J,j),le=!1,Z=new Ki,ae=new Xa,me=!1,Me=!1,ve=new Mt,De=new ne,Ce=new qe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Le(){return V===null?ee:1}let N=n;function he(F,te){return t.getContext(F,te)}let Fe,ke,xe,st,Ye,Ge,H,L,se,Ee,ye,Be,K,Q,oe,_e,Re,X,de,Se,be,we,Ae;try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),N===null){let te="webgl2";if(N=he(te,F),N===null)throw he(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(F){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),tt("WebGLRenderer: "+F.message),F}function Ie(){Fe=new M1(N),Fe.init(),be=new ix(N,Fe),ke=new h1(N,Fe,e,be),xe=new tx(N,Fe),ke.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),R=N.createFramebuffer(),I=N.createFramebuffer(),C=N.createFramebuffer(),st=new S1(N),Ye=new Hv,Ge=new nx(N,Fe,xe,Ye,ke,be,st),H=new _1(u),L=new wp(N),we=new l1(N,L),se=new b1(N,L,st,we),Ee=new T1(N,se,L,we,st),X=new A1(N,ke,Ge),oe=new u1(Ye),ye=new zv(u,H,Fe,ke,we,oe),Be=new ox(u,Ye),K=new Vv,Q=new jv(Fe),Re=new o1(u,H,xe,Ee,x,c),_e=new ex(u,Ee,ke),Ae=new lx(N,st,ke,xe),de=new c1(N,Fe,st),Se=new w1(N,Fe,st),st.programs=ye.programs,u.capabilities=ke,u.extensions=Fe,u.properties=Ye,u.renderLists=K,u.shadowMap=_e,u.state=xe,u.info=st}E!==gn&&(D=new R1(E,t.width,t.height,o,s,r));let ue=new gh(u,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=Fe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Fe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(F){F===void 0||F===ee||(ee=F,this.setSize(J,j,!1))},this.getSize=function(F){return F.set(J,j)},this.setSize=function(F,te,ge=!0){if(ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=F,j=te,t.width=Math.floor(F*ee),t.height=Math.floor(te*ee),ge===!0&&(t.style.width=F+"px",t.style.height=te+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,F,te)},this.getDrawingBufferSize=function(F){return F.set(J*ee,j*ee).floor()},this.setDrawingBufferSize=function(F,te,ge){J=F,j=te,ee=ge,t.width=Math.floor(F*ge),t.height=Math.floor(te*ge),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,F,te)},this.setEffects=function(F){if(E===gn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let te=0;te<F.length;te++)if(F[te].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy($)},this.getViewport=function(F){return F.copy(re)},this.setViewport=function(F,te,ge,fe){F.isVector4?re.set(F.x,F.y,F.z,F.w):re.set(F,te,ge,fe),xe.viewport($.copy(re).multiplyScalar(Le()).round())},this.getScissor=function(F){return F.copy(Y)},this.setScissor=function(F,te,ge,fe){F.isVector4?Y.set(F.x,F.y,F.z,F.w):Y.set(F,te,ge,fe),xe.scissor(O.copy(Y).multiplyScalar(Le()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(F){xe.setScissorTest(le=F)},this.setOpaqueSort=function(F){U=F},this.setTransparentSort=function(F){ce=F},this.getClearColor=function(F){return F.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(F=!0,te=!0,ge=!0){let fe=0;if(F){let pe=!1;if(V!==null){let Oe=V.texture.format;pe=M.has(Oe)}if(pe){let Oe=V.texture.type,Qe=h.has(Oe),ze=Re.getClearColor(),We=Re.getClearAlpha(),$e=ze.r,et=ze.g,ot=ze.b;Qe?(y[0]=$e,y[1]=et,y[2]=ot,y[3]=We,N.clearBufferuiv(N.COLOR,0,y)):(S[0]=$e,S[1]=et,S[2]=ot,S[3]=We,N.clearBufferiv(N.COLOR,0,S))}else fe|=N.COLOR_BUFFER_BIT}te&&(fe|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(fe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&N.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),_=F},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),D!==null&&D.dispose(),Re.dispose(),K.dispose(),Q.dispose(),Ge.dispose(),Ye.dispose(),H.dispose(),Ee.dispose(),se.dispose(),we.dispose(),Ae.dispose(),ye.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ii),ue.removeEventListener("sessionend",ds),kt.stop()};function Ue(F){F.preventDefault(),jc("WebGLRenderer: Context Lost."),g=!0}function He(){jc("WebGLRenderer: Context Restored."),g=!1;let F=st.autoReset,te=_e.enabled,ge=_e.autoUpdate,fe=_e.needsUpdate,pe=_e.type;Ie(),st.autoReset=F,_e.enabled=te,_e.autoUpdate=ge,_e.needsUpdate=fe,_e.type=pe}function Ne(F){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ve(F){let te=F.target;te.removeEventListener("dispose",Ve),rt(te)}function rt(F){Tt(F),Ye.remove(F)}function Tt(F){let te=Ye.get(F).programs;te!==void 0&&(te.forEach(function(ge){ye.releaseProgram(ge)}),(F.isShaderMaterial||F.isNodeMaterial)&&ye.releaseShaderCache(F))}this.renderBufferDirect=function(F,te,ge,fe,pe,Oe){te===null&&(te=Te);let Qe=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,ze=sr(F,te,ge,fe,pe);xe.setMaterial(fe,Qe);let We=ge.index,$e=1;if(fe.wireframe===!0){if(We=se.getWireframeAttribute(ge),We===void 0)return;$e=2}let et=ge.drawRange,ot=ge.attributes.position,Je=et.start*$e,ct=(et.start+et.count)*$e;Oe!==null&&(Je=Math.max(Je,Oe.start*$e),ct=Math.min(ct,(Oe.start+Oe.count)*$e)),We!==null?(Je=Math.max(Je,0),ct=Math.min(ct,We.count)):ot!=null&&(Je=Math.max(Je,0),ct=Math.min(ct,ot.count));let Et=ct-Je;if(Et<0||Et===1/0)return;we.setup(pe,fe,ze,ge,We);let yt,bt=de;if(We!==null&&(yt=L.get(We),bt=Se,bt.setIndex(yt)),pe.isMesh)fe.wireframe===!0?(xe.setLineWidth(fe.wireframeLinewidth*Le()),bt.setMode(N.LINES)):bt.setMode(N.TRIANGLES);else if(pe.isLine){let Xt=fe.linewidth;Xt===void 0&&(Xt=1),xe.setLineWidth(Xt*Le()),pe.isLineSegments?bt.setMode(N.LINES):pe.isLineLoop?bt.setMode(N.LINE_LOOP):bt.setMode(N.LINE_STRIP)}else pe.isPoints?bt.setMode(N.POINTS):pe.isSprite&&bt.setMode(N.TRIANGLES);if(pe.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))bt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Xt=pe._multiDrawStarts,Ke=pe._multiDrawCounts,Kt=pe._multiDrawCount,vt=We?L.get(We).bytesPerElement:1,Vi=Ye.get(fe).currentProgram.getUniforms();for(let Yt=0;Yt<Kt;Yt++)Vi.setValue(N,"_gl_DrawID",Yt),bt.render(Xt[Yt]/vt,Ke[Yt])}else if(pe.isInstancedMesh)bt.renderInstances(Je,Et,pe.count);else if(ge.isInstancedBufferGeometry){let Xt=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Ke=Math.min(ge.instanceCount,Xt);bt.renderInstances(Je,Et,Ke)}else bt.render(Je,Et)};function dt(F,te,ge,fe){_!==null&&F.isNodeMaterial&&_.setObject(fe,F),me===!0&&oe.setState(F,ge,!1),F.transparent===!0&&F.side===Pt&&F.forceSinglePass===!1?(F.side=It,F.needsUpdate=!0,Gi(F,te,fe),F.side=Ii,F.needsUpdate=!0,Gi(F,te,fe),F.side=Pt):Gi(F,te,fe)}this.compile=function(F,te,ge=null){ge===null&&(ge=F),_!==null&&_.renderStart(F,te,ge),w=Q.get(ge),w.init(te),b.push(w),ge.traverseVisible(function(pe){pe.isLight&&pe.layers.test(te.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),F!==ge&&F.traverseVisible(function(pe){pe.isLight&&pe.layers.test(te.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),w.setupLights(),_!==null&&_.updateLights(w.state.lightsArray),Me=this.localClippingEnabled,me=oe.init(this.clippingPlanes,Me),me===!0&&oe.setGlobalState(this.clippingPlanes,te),_!==null&&_e.render(w.state.shadowsArray,ge,te);let fe=new Set;return F.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Oe=pe.material;if(Oe)if(Array.isArray(Oe))for(let Qe=0;Qe<Oe.length;Qe++){let ze=Oe[Qe];dt(ze,ge,te,pe),fe.add(ze)}else dt(Oe,ge,te,pe),fe.add(Oe)}),w=b.pop(),_!==null&&_.renderEnd(),fe},this.compileAsync=function(F,te,ge=null){let fe=this.compile(F,te,ge);return new Promise(pe=>{function Oe(){if(fe.forEach(function(Qe){let We=Ye.get(Qe).currentProgram;(We===void 0||We.isReady())&&fe.delete(Qe)}),fe.size===0){pe(F);return}setTimeout(Oe,10)}Fe.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Gn=null;function ni(F){Gn&&Gn(F)}function ii(){kt.stop()}function ds(){kt.start()}let kt=new T0;kt.setAnimationLoop(ni),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(F){Gn=F,ue.setAnimationLoop(F),F===null?kt.stop():kt.start()},ue.addEventListener("sessionstart",ii),ue.addEventListener("sessionend",ds),this.render=function(F,te){if(te!==void 0&&te.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;_!==null&&_.renderStart(F,te);let ge=ue.enabled===!0&&ue.isPresenting===!0,fe=D!==null&&(V===null||ge)&&D.begin(u,V);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(te),te=ue.getCamera()),F.isScene===!0&&F.onBeforeRender(u,F,te,V),w=Q.get(F,b.length),w.init(te),w.state.textureUnits=Ge.getTextureUnits(),b.push(w),ve.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?ae.setFromArrayCamera(te):Z.setFromProjectionMatrix(ve,Tn,te.reversedDepth),Me=this.localClippingEnabled,me=oe.init(this.clippingPlanes,Me),T=K.get(F,p.length),T.init(),p.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Qe=u.xr.getDepthSensingMesh();Qe!==null&&cn(Qe,te,-1/0,u.sortObjects)}cn(F,te,0,u.sortObjects),T.finish(),_!==null&&_.updateLights(w.state.lightsArray),u.sortObjects===!0&&T.sort(U,ce),ie=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ie&&Re.addToRenderList(T,F),this.info.autoReset===!0&&this.info.reset(),me===!0&&oe.beginShadows();let pe=w.state.shadowsArray;if(_e.render(pe,F,te),me===!0&&oe.endShadows(),(fe&&D.hasRenderPass())===!1){let Qe=T.opaque,ze=T.transmissive;if(w.setupLights(),te.isArrayCamera){let We=te.cameras;if(ze.length>0)for(let $e=0,et=We.length;$e<et;$e++){let ot=We[$e];ps(Qe,ze,F,ot)}ie&&Re.render(F);for(let $e=0,et=We.length;$e<et;$e++){let ot=We[$e];hn(T,F,ot,ot.viewport)}}else ze.length>0&&ps(Qe,ze,F,te),ie&&Re.render(F),hn(T,F,te)}V!==null&&k===0&&(Ge.updateMultisampleRenderTarget(V),Ge.updateRenderTargetMipmap(V)),fe&&D.end(u),F.isScene===!0&&F.onAfterRender(u,F,te),we.resetDefaultState(),G=-1,q=null,b.pop(),b.length>0?(w=b[b.length-1],Ge.setTextureUnits(w.state.textureUnits),me===!0&&oe.setGlobalState(u.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?T=p[p.length-1]:T=null,_!==null&&_.renderEnd()};function cn(F,te,ge,fe){if(F.visible===!1)return;if(F.layers.test(te.layers)){if(F.isGroup)ge=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(te);else if(F.isLight)w.pushLight(F),F.castShadow&&w.pushShadow(F);else if(F.isSprite){let Qe=te.isArrayCamera?ae:Z;if(!F.frustumCulled||F.intersectsFrustum(Qe)){fe&&Ce.setFromMatrixPosition(F.matrixWorld).applyMatrix4(ve);let ze=Ee.update(F),We=F.material;We.visible&&T.push(F,ze,We,ge,Ce.z,null,te)}}else if(F.isMesh||F.isLine||F.isPoints){let Qe=te.isArrayCamera?ae:Z;if(!F.frustumCulled||F.intersectsFrustum(Qe)){let ze=Ee.update(F),We=F.material;if(fe&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ce.copy(F.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ce.copy(ze.boundingSphere.center)),Ce.applyMatrix4(F.matrixWorld).applyMatrix4(ve)),Array.isArray(We)){let $e=ze.groups;for(let et=0,ot=$e.length;et<ot;et++){let Je=$e[et],ct=We[Je.materialIndex];ct&&ct.visible&&T.push(F,ze,ct,ge,Ce.z,Je,te)}}else We.visible&&T.push(F,ze,We,ge,Ce.z,null,te)}}}let Oe=F.children;for(let Qe=0,ze=Oe.length;Qe<ze;Qe++)cn(Oe[Qe],te,ge,fe)}function hn(F,te,ge,fe){let{opaque:pe,transmissive:Oe,transparent:Qe}=F;w.setupLightsView(ge),me===!0&&oe.setGlobalState(u.clippingPlanes,ge),fe&&xe.viewport($.copy(fe)),pe.length>0&&yi(pe,te,ge),Oe.length>0&&yi(Oe,te,ge),Qe.length>0&&yi(Qe,te,ge),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ps(F,te,ge,fe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[fe.id]===void 0){let Je=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[fe.id]=new dn(1,1,{generateMipmaps:!0,type:Je?Un:gn,minFilter:di,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Oe=w.state.transmissionRenderTarget[fe.id],Qe=fe.viewport||$;Oe.setSize(Qe.z*u.transmissionResolutionScale,Qe.w*u.transmissionResolutionScale);let ze=u.getRenderTarget(),We=u.getActiveCubeFace(),$e=u.getActiveMipmapLevel();u.setRenderTarget(Oe),u.getClearColor(z),W=u.getClearAlpha(),W<1&&u.setClearColor(16777215,.5),u.clear(),ie&&Re.render(ge);let et=u.toneMapping;u.toneMapping=Jn;let ot=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),w.setupLightsView(fe),me===!0&&oe.setGlobalState(u.clippingPlanes,fe),yi(F,ge,fe),Ge.updateMultisampleRenderTarget(Oe),Ge.updateRenderTargetMipmap(Oe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ct=0,Et=te.length;ct<Et;ct++){let yt=te[ct],{object:bt,geometry:Xt,material:Ke,group:Kt}=yt;if(Ke.side===Pt&&bt.layers.test(fe.layers)){let vt=Ke.side;Ke.side=It,Ke.needsUpdate=!0,bn(bt,ge,fe,Xt,Ke,Kt),Ke.side=vt,Ke.needsUpdate=!0,Je=!0}}Je===!0&&(Ge.updateMultisampleRenderTarget(Oe),Ge.updateRenderTargetMipmap(Oe))}u.setRenderTarget(ze,We,$e),u.setClearColor(z,W),ot!==void 0&&(fe.viewport=ot),u.toneMapping=et}function yi(F,te,ge){let fe=te.isScene===!0?te.overrideMaterial:null;for(let pe=0,Oe=F.length;pe<Oe;pe++){let Qe=F[pe],{object:ze,geometry:We,group:$e}=Qe,et=Qe.material;et.allowOverride===!0&&fe!==null&&(et=fe),ze.layers.test(ge.layers)&&bn(ze,te,ge,We,et,$e)}}function bn(F,te,ge,fe,pe,Oe){_!==null&&pe.isNodeMaterial&&_.setObject(F,pe),F.onBeforeRender(u,te,ge,fe,pe,Oe),F.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),pe.onBeforeRender(u,te,ge,fe,F,Oe),pe.transparent===!0&&pe.side===Pt&&pe.forceSinglePass===!1?(pe.side=It,pe.needsUpdate=!0,u.renderBufferDirect(ge,te,fe,pe,F,Oe),pe.side=Ii,pe.needsUpdate=!0,u.renderBufferDirect(ge,te,fe,pe,F,Oe),pe.side=Pt):u.renderBufferDirect(ge,te,fe,pe,F,Oe),F.onAfterRender(u,te,ge,fe,pe,Oe)}function Hi(F){let te=0;for(let ge of F)ge.texture!==null&&te++;return te}function Gi(F,te,ge){te.isScene!==!0&&(te=Te);let fe=Ye.get(F),pe=w.state.lights,Oe=w.state.shadowsArray,Qe=pe.state.version,ze=ye.getParameters(F,pe.state,Oe,te,ge,w.state.lightProbeGridArray),We=ye.getProgramCacheKey(ze),$e=fe.programs;fe.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?te.environment:null,fe.fog=te.fog;let et=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;fe.envMap=H.get(F.envMap||fe.environment,et),fe.envMapRotation=fe.environment!==null&&F.envMap===null?te.environmentRotation:F.envMapRotation,$e===void 0&&(F.addEventListener("dispose",Ve),$e=new Map,fe.programs=$e,fe.programVariants=new Map);let ot=$e.get(We);if(ot!==void 0){if(fe.currentProgram===ot&&fe.lightsStateVersion===Qe)return ms(F,ze),ot}else ze.uniforms=ye.getUniforms(F),_!==null&&F.isNodeMaterial&&_.build(F,ge,ze),F.onBeforeCompile(ze,u),ot=ye.acquireProgram(ze,We),$e.set(We,ot),fe.uniforms=ze.uniforms;let Je=fe.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Je.clippingPlanes=oe.uniform),ms(F,ze),fe.needsLights=na(F),fe.lightsStateVersion=Qe,fe.needsLights&&(Je.ambientLightColor.value=pe.state.ambient,Je.sunLights.value=pe.state.sun,Je.sunLightShadows.value=pe.state.sunShadow,Je.directionalLights.value=pe.state.directional,Je.directionalLightShadows.value=pe.state.directionalShadow,Je.spotLights.value=pe.state.spot,Je.spotLightShadows.value=pe.state.spotShadow,Je.rectAreaLights.value=pe.state.rectArea,Je.ltc_1.value=pe.state.rectAreaLTC1,Je.ltc_2.value=pe.state.rectAreaLTC2,Je.pointLights.value=pe.state.point,Je.pointLightShadows.value=pe.state.pointShadow,Je.hemisphereLights.value=pe.state.hemi,Je.sunShadowMatrix.value=pe.state.sunShadowMatrix,Je.sunShadowCascade.value=pe.state.sunShadowCascade,Je.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Je.spotLightMatrix.value=pe.state.spotLightMatrix,Je.spotLightMap.value=pe.state.spotLightMap,Je.pointShadowMatrix.value=pe.state.pointShadowMatrix),fe.numLightProbeGrids=Hi(w.state.lightProbeGridArray),fe.currentProgram=ot,fe.uniformsList=null,ot}function ir(F,te,ge,fe,pe){let Oe=Ye.get(F),Qe=Oe.currentProgram.id+","+fe+","+pe,ze=Oe.programVariants.get(Qe);return ze===void 0?(ze=Gi(F,te,ge),Oe.programVariants.set(Qe,ze)):(Oe.currentProgram=ze,Oe.uniformsList=null,Oe.outputColorSpace=fe,Oe.toneMapping=pe),ze}function si(F){if(F.uniformsList===null){let te=F.currentProgram.getUniforms();F.uniformsList=Vs.seqWithValue(te.seq,F.uniforms)}return F.uniformsList}function ms(F,te){let ge=Ye.get(F);ge.outputColorSpace=te.outputColorSpace,ge.batching=te.batching,ge.batchingColor=te.batchingColor,ge.instancing=te.instancing,ge.instancingColor=te.instancingColor,ge.instancingMorph=te.instancingMorph,ge.skinning=te.skinning,ge.morphTargets=te.morphTargets,ge.morphNormals=te.morphNormals,ge.morphColors=te.morphColors,ge.morphTargetsCount=te.morphTargetsCount,ge.numClippingPlanes=te.numClippingPlanes,ge.numIntersection=te.numClipIntersection,ge.vertexAlphas=te.vertexAlphas,ge.vertexTangents=te.vertexTangents,ge.toneMapping=te.toneMapping}function sr(F,te,ge,fe,pe){te.isScene!==!0&&(te=Te),Ge.resetTextureUnits();let Oe=te.fog,Qe=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?te.environment:null,ze=V===null?u.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:pt.workingColorSpace,We=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,$e=H.get(fe.envMap||Qe,We),et=fe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,ot=!!ge.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Je=!!ge.morphAttributes.position,ct=!!ge.morphAttributes.normal,Et=!!ge.morphAttributes.color,yt=Jn;fe.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(yt=u.toneMapping);let bt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Xt=bt!==void 0?bt.length:0,Ke=Ye.get(fe),Kt=w.state.lights;if(me===!0&&(Me===!0||F!==q)){let wt=F===q&&fe.id===G;oe.setState(fe,F,wt)}let vt=!1,Vi=!1;fe.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Kt.state.version||pe.isBatchedMesh&&Ke.batching===!1||!pe.isBatchedMesh&&Ke.batching===!0||pe.isBatchedMesh&&Ke.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&Ke.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&Ke.instancing===!1||!pe.isInstancedMesh&&Ke.instancing===!0||pe.isSkinnedMesh&&Ke.skinning===!1||!pe.isSkinnedMesh&&Ke.skinning===!0||pe.isInstancedMesh&&Ke.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&Ke.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&Ke.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&Ke.instancingMorph===!1&&pe.morphTexture!==null||Ke.envMap!==$e||fe.fog===!0&&Ke.fog!==Oe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==oe.numPlanes||Ke.numIntersection!==oe.numIntersection)||Ke.vertexAlphas!==et||Ke.vertexTangents!==ot||Ke.morphTargets!==Je||Ke.morphNormals!==ct||Ke.morphColors!==Et||Ke.morphTargetsCount!==Xt||Ke.numLightProbeGrids!==Hi(w.state.lightProbeGridArray)?vt=!0:(Ke.outputColorSpace!==ze||Ke.toneMapping!==yt)&&(Vi=!0):(vt=!0,Ke.__version=fe.version);let Yt=Ke.currentProgram;(vt===!0||Vi===!0)&&(Yt=Vi===!0?ir(fe,te,pe,ze,yt):Gi(fe,te,pe),_&&fe.isNodeMaterial&&_.onUpdateProgram(fe,Yt,Ke));let ia=!1,_i=!1,Wi=!1,gt=Yt.getUniforms(),Ht=Ke.uniforms;if(xe.useProgram(Yt.program)&&(ia=!0,_i=!0,Wi=!0),fe.id!==G&&(G=fe.id,_i=!0),ia||q!==F){xe.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),gt.setValue(N,"projectionMatrix",F.projectionMatrix),gt.setValue(N,"viewMatrix",F.matrixWorldInverse);let Ut=gt.map.cameraPosition;Ut!==void 0&&Ut.setValue(N,De.setFromMatrixPosition(F.matrixWorld)),ke.logarithmicDepthBuffer&&gt.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&gt.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),q!==F&&(q=F,_i=!0,Wi=!0)}if(Ke.needsLights&&(Kt.state.sunShadowMap.length>0&&gt.setValue(N,"sunShadowMap",Kt.state.sunShadowMap,Ge),Kt.state.directionalShadowMap.length>0&&gt.setValue(N,"directionalShadowMap",Kt.state.directionalShadowMap,Ge),Kt.state.spotShadowMap.length>0&&gt.setValue(N,"spotShadowMap",Kt.state.spotShadowMap,Ge),Kt.state.pointShadowMap.length>0&&gt.setValue(N,"pointShadowMap",Kt.state.pointShadowMap,Ge)),pe.isSkinnedMesh){gt.setOptional(N,pe,"bindMatrix"),gt.setOptional(N,pe,"bindMatrixInverse");let wt=pe.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),gt.setValue(N,"boneTexture",wt.boneTexture,Ge))}pe.isBatchedMesh&&(gt.setOptional(N,pe,"batchingTexture"),gt.setValue(N,"batchingTexture",pe._matricesTexture,Ge),gt.setOptional(N,pe,"batchingIdTexture"),gt.setValue(N,"batchingIdTexture",pe._indirectTexture,Ge),gt.setOptional(N,pe,"batchingColorTexture"),pe._colorsTexture!==null&&gt.setValue(N,"batchingColorTexture",pe._colorsTexture,Ge));let In=ge.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&X.update(pe,ge,Yt),(_i||Ke.receiveShadow!==pe.receiveShadow)&&(Ke.receiveShadow=pe.receiveShadow,gt.setValue(N,"receiveShadow",pe.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&te.environment!==null&&(Ht.envMapIntensity.value=te.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=hx()),_i){if(gt.setValue(N,"toneMappingExposure",u.toneMappingExposure),Ke.needsLights&&gs(Ht,Wi),Oe&&fe.fog===!0&&Be.refreshFogUniforms(Ht,Oe),Be.refreshMaterialUniforms(Ht,fe,ee,j,w.state.transmissionRenderTarget[F.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let wt=A,Ut=0;for(let Vn of w.state.lightProbeGridArray)Vn.texture!==null&&(wt.textures[Ut]=Vn.texture,wt.min[Ut]=Vn.boundingBox.min,wt.max[Ut]=Vn.boundingBox.max,wt.resolution[Ut]=Vn.resolution,wt.intensity[Ut]=Vn.intensity,Ut++);for(let Vn in wt)wt[Vn].length=Ut;Ht.probesSH.value=wt.textures,Ht.probesMin.value=wt.min,Ht.probesMax.value=wt.max,Ht.probesResolution.value=wt.resolution,Ht.probesIntensity.value=wt.intensity}Vs.upload(N,si(Ke),Ht,Ge)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Vs.upload(N,si(Ke),Ht,Ge),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&gt.setValue(N,"center",pe.center),gt.setValue(N,"modelViewMatrix",pe.modelViewMatrix),gt.setValue(N,"normalMatrix",pe.normalMatrix),gt.setValue(N,"modelMatrix",pe.matrixWorld),fe.uniformsGroups!==void 0){let wt=fe.uniformsGroups;for(let Ut=0,Vn=wt.length;Ut<Vn;Ut++){let Jh=wt[Ut];Ae.update(Jh,Yt),Ae.bind(Jh,Yt)}}return Yt}function gs(F,te){F.ambientLightColor.needsUpdate=te,F.sunLights.needsUpdate=te,F.sunLightShadows.needsUpdate=te,F.directionalLights.needsUpdate=te,F.directionalLightShadows.needsUpdate=te,F.pointLights.needsUpdate=te,F.pointLightShadows.needsUpdate=te,F.spotLights.needsUpdate=te,F.spotLightShadows.needsUpdate=te,F.rectAreaLights.needsUpdate=te,F.hemisphereLights.needsUpdate=te}function na(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(F,te,ge){let fe=Ye.get(F);fe.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),Ye.get(F.texture).__webglTexture=te,Ye.get(F.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ge,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,te){let ge=Ye.get(F);ge.__webglFramebuffer=te,ge.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(F,te=0,ge=0){V=F,P=te,k=ge;let fe=null,pe=!1,Oe=!1;if(F){let ze=Ye.get(F);if(ze.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(N.FRAMEBUFFER,ze.__webglFramebuffer),$.copy(F.viewport),O.copy(F.scissor),B=F.scissorTest,xe.viewport($),xe.scissor(O),xe.setScissorTest(B),G=-1;return}else if(ze.__webglFramebuffer===void 0)Ge.setupRenderTarget(F);else if(ze.__hasExternalTextures)Ge.rebindTextures(F,Ye.get(F.texture).__webglTexture,Ye.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let et=F.depthTexture;if(ze.__boundDepthTexture!==et){if(et!==null&&Ye.has(et)&&(F.width!==et.image.width||F.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(F)}}let We=F.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Oe=!0);let $e=Ye.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray($e[te])?fe=$e[te][ge]:fe=$e[te],pe=!0):F.samples>0&&Ge.useMultisampledRTT(F)===!1?fe=Ye.get(F).__webglMultisampledFramebuffer:Array.isArray($e)?fe=$e[ge]:fe=$e,$.copy(F.viewport),O.copy(F.scissor),B=F.scissorTest}else $.copy(re).multiplyScalar(ee).round(),O.copy(Y).multiplyScalar(ee).round(),B=le;if(ge!==0&&(fe=R),xe.bindFramebuffer(N.FRAMEBUFFER,fe)&&xe.drawBuffers(F,fe),xe.viewport($),xe.scissor(O),xe.setScissorTest(B),pe){let ze=Ye.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+te,ze.__webglTexture,ge)}else if(Oe){let ze=te;for(let We=0;We<F.textures.length;We++){let $e=Ye.get(F.textures[We]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+We,$e.__webglTexture,ge,ze)}}else if(F!==null&&ge!==0){let ze=Ye.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ze.__webglTexture,ge)}G=-1};function Dt(F){let te=Ye.get(F);return(te.__readFormat!==F.format||te.__readType!==F.type)&&(te.__readFormat=F.format,te.__readType=F.type,te.__formatReadable=ke.textureFormatReadable(F.format),te.__typeReadable=ke.textureTypeReadable(F.type)),te}this.readRenderTargetPixels=function(F,te,ge,fe,pe,Oe,Qe,ze=0){if(!(F&&F.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ye.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Qe!==void 0&&(We=We[Qe]),Array.isArray(We)&&(We=We[0]),We){let $e=xe.getBoundFramebuffer(N.READ_FRAMEBUFFER);xe.bindFramebuffer(N.READ_FRAMEBUFFER,We);try{let et=F.textures[ze],ot=et.format,Je=et.type;F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze);let ct=Dt(et);if(ct.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=F.width-fe&&ge>=0&&ge<=F.height-pe&&N.readPixels(te,ge,fe,pe,be.convert(ot),be.convert(Je),Oe)}finally{xe.bindFramebuffer(N.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(F,te,ge,fe,pe,Oe,Qe,ze=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ye.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Qe!==void 0&&(We=We[Qe]),Array.isArray(We)&&(We=We[0]),We)if(te>=0&&te<=F.width-fe&&ge>=0&&ge<=F.height-pe){let $e=xe.getBoundFramebuffer(N.READ_FRAMEBUFFER);xe.bindFramebuffer(N.READ_FRAMEBUFFER,We);let et=F.textures[ze],ot=et.format,Je=et.type;F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze);let ct=Dt(et);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,Oe.byteLength,N.STREAM_READ),N.readPixels(te,ge,fe,pe,be.convert(ot),be.convert(Je),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(N.READ_FRAMEBUFFER,$e);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $u(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Oe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Et),N.deleteSync(yt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,te=null,ge=0){let fe=Math.pow(2,-ge),pe=Math.floor(F.image.width*fe),Oe=Math.floor(F.image.height*fe),Qe=te!==null?te.x:0,ze=te!==null?te.y:0;Ge.setTexture2D(F,0),xe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,ge,0,0,Qe,ze,pe,Oe),xe.unbindTexture()},this.copyTextureToTexture=function(F,te,ge=null,fe=null,pe=0,Oe=0){let Qe,ze,We,$e,et,ot,Je,ct,Et,yt=F.isCompressedTexture?F.mipmaps[Oe]:F.image;if(ge!==null)Qe=ge.max.x-ge.min.x,ze=ge.max.y-ge.min.y,We=ge.isBox3?ge.max.z-ge.min.z:1,$e=ge.min.x,et=ge.min.y,ot=ge.isBox3?ge.min.z:0;else{let gt=Math.pow(2,-pe);Qe=Math.floor(F.width*gt),ze=Math.floor(F.height*gt),F.isDataArrayTexture?We=yt.depth:F.isData3DTexture?We=Math.floor(yt.depth*gt):We=1,$e=0,et=0,ot=0}fe!==null?(Je=fe.x,ct=fe.y,Et=fe.z):(Je=0,ct=0,Et=0);let bt=be.convert(te.format),Xt=be.convert(te.type),Ke;te.isData3DTexture?(Ge.setTexture3D(te,0),Ke=N.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(Ge.setTexture2DArray(te,0),Ke=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(te,0),Ke=N.TEXTURE_2D),xe.activeTexture(N.TEXTURE0),xe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,te.flipY),xe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),xe.pixelStorei(N.UNPACK_ALIGNMENT,te.unpackAlignment);let Kt=xe.getParameter(N.UNPACK_ROW_LENGTH),vt=xe.getParameter(N.UNPACK_IMAGE_HEIGHT),Vi=xe.getParameter(N.UNPACK_SKIP_PIXELS),Yt=xe.getParameter(N.UNPACK_SKIP_ROWS),ia=xe.getParameter(N.UNPACK_SKIP_IMAGES);xe.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,$e),xe.pixelStorei(N.UNPACK_SKIP_ROWS,et),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,ot);let _i=F.isDataArrayTexture||F.isData3DTexture,Wi=te.isDataArrayTexture||te.isData3DTexture;if(F.isDepthTexture){let gt=Ye.get(F),Ht=Ye.get(te),In=Ye.get(gt.__renderTarget),wt=Ye.get(Ht.__renderTarget);xe.bindFramebuffer(N.READ_FRAMEBUFFER,In.__webglFramebuffer),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ut=0;Ut<We;Ut++)_i&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ye.get(F).__webglTexture,pe,ot+Ut),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ye.get(te).__webglTexture,Oe,Et+Ut)),N.blitFramebuffer($e,et,$e+Qe,et+ze,Je,ct,Je+Qe,ct+ze,N.DEPTH_BUFFER_BIT,N.NEAREST);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(pe!==0||F.isRenderTargetTexture||Ye.has(F)){let gt=Ye.get(F),Ht=Ye.get(te);xe.bindFramebuffer(N.READ_FRAMEBUFFER,I),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,C);for(let In=0;In<We;In++)_i?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.__webglTexture,pe,ot+In):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,pe),Wi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,Oe,Et+In):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ht.__webglTexture,Oe),pe!==0?N.blitFramebuffer($e,et,$e+Qe,et+ze,Je,ct,Je+Qe,ct+ze,N.COLOR_BUFFER_BIT,N.NEAREST):Wi?N.copyTexSubImage3D(Ke,Oe,Je,ct,Et+In,$e,et,Qe,ze):N.copyTexSubImage2D(Ke,Oe,Je,ct,$e,et,Qe,ze);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Wi?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Ke,Oe,Je,ct,Et,Qe,ze,We,bt,Xt,yt.data):te.isCompressedArrayTexture?N.compressedTexSubImage3D(Ke,Oe,Je,ct,Et,yt.width,yt.height,We,bt,yt.data):N.texSubImage3D(Ke,Oe,Je,ct,Et,Qe,ze,We,bt,Xt,yt):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Oe,Je,ct,Qe,ze,bt,Xt,yt.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Oe,Je,ct,yt.width,yt.height,bt,yt.data):N.texSubImage2D(N.TEXTURE_2D,Oe,Je,ct,Qe,ze,bt,Xt,yt);xe.pixelStorei(N.UNPACK_ROW_LENGTH,Kt),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,Vi),xe.pixelStorei(N.UNPACK_SKIP_ROWS,Yt),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,ia),Oe===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&N.generateMipmap(Ke),xe.unbindTexture()},this.initRenderTarget=function(F){Ye.get(F).__webglFramebuffer===void 0&&Ge.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Ge.setTextureCube(F,0):F.isData3DTexture?Ge.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Ge.setTexture2DArray(F,0):Ge.setTexture2D(F,0),xe.unbindTexture()},this.resetState=function(){P=0,k=0,V=null,xe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Ys=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Gr=(i,e,t)=>({value:new ne(i,e,t)}),k0=new Ei(new Uint8Array([255,255,255,255]),1,1);k0.needsUpdate=!0;var U0={uT:{value:0},uRes:{value:new it(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new lt},uTop:{value:new lt},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Gr(.4,.8,.45),uSunC:Gr(.6,.6,.6),uSkyC:Gr(.5,.5,.5),uGndC:Gr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new qe(0,-999,0,0))},uLampC:Gr(1,.72,.4),uSh:{value:k0},uShM:{value:new Mt},uShOn:{value:0}},ns=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var Nt=U0;var ux="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var fx=()=>new Lt({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},U0),side:Pt,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${ux}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${Ys?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var al=class{constructor(e){this.max=e;let t=this.geo=new Rr;t.setAttribute("position",new nn([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new _r(new Float32Array(e*s),s);r.setUsage(qc),t.setAttribute(n,r)}this.mesh=new Ct(t,fx()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(e,t,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(e,r*3),a.iB.array.set(t,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(e,t,n,s){for(let r=0;r<e.length-(n?0:1);r++)this.line(e[r],e[(r+1)%e.length],t,s)}end(){this.geo.instanceCount=this.n;for(let e of["iA","iB","iC","iG"])this.geo.attributes[e].needsUpdate=!0}};var bw=Sn(ll()),ww=Sn(O0()),Sw=Sn(z0()),Aw=Sn(H0()),Tw=Sn(G0()),Ew=Sn(V0()),Rw=Sn(W0());var ml=i=>new ne(i[0],i[1],i[2]),yn=(i,e,t,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new Mt().makeBasis(o,c,new ne().crossVectors(o,c))};return new En().setFromRotationMatrix(s(ml(t),ml(n)).multiply(s(ml(i),ml(e)).transpose()))};function X0(i){let e=i.humanoid,t=y=>e.getNormalizedBoneNode(y),n=y=>e.getRawBoneNode(y),s=y=>y.getWorldPosition(new ne);i.scene.updateMatrixWorld(!0);let r={};for(let y of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[y]=s(n(y));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=t("hips").position.clone(),c={},l=(y,S,A)=>{c[y]=S;let T=t(y);T&&T.quaternion.copy(A?c[A].clone().invert().multiply(S):S)},d=[1,0,0],m=[0,1,0],f=[0,0,1],v=y=>y.map(S=>-S),x=(y,S,A)=>y.map((T,w)=>T+(S[w]-T)*A),E=(y,S)=>y.map((A,T)=>A-S[T]),M=(y,S)=>[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]];function h(y,S){l("hips",yn(m,d,y.up,y.left)),l("spine",yn(m,d,x(y.up,y.cu,.4),x(y.left,y.cl,.35)),"hips"),l("chest",yn(m,d,x(y.up,y.cu,.8),x(y.left,y.cl,.7)),"spine"),l("upperChest",yn(m,d,y.cu,y.cl),"chest");let A=M(y.hu,y.hf);l("neck",yn(m,d,x(y.cu,y.hu,.5),x(y.cl,A,.5)),"upperChest"),l("head",yn(m,d,y.hu,A),"neck");for(let[w,p,b]of[["left","L",1],["right","R",-1]]){let D=E(y["kn"+p],y["hi"+p]),u=E(y["an"+p],y["kn"+p]),g=y.left,_=v(m);l(w+"UpperLeg",yn(_,d,D,g),"hips"),l(w+"LowerLeg",yn(_,d,u,g),w+"UpperLeg"),l(w+"Foot",yn(f,m,y["fw"+p],v(y["so"+p])),w+"LowerLeg"),l(w+"Toes",yn(f,m,y["tw"+p],x(v(y["so"+p]),m,.2)),w+"Foot");let R=E(y["el"+p],y["sh"+p]),I=y["fd"+p],C=[b,0,0],P=[0,-b,0],k=M(R,I);Math.hypot(...k)<.04&&(k=M(R,y.cf));let V=Math.max(0,R[1]/.25+.2)*.45,G=E(y["sh"+p],y.che),q=G[0]*y.cf[0]+G[1]*y.cf[1]+G[2]*y.cf[2],$=x(x(y.cl.map(J=>J*b),y.cu,V-.06+(S.br||0)*.1),y.cf,q*3.2);l(w+"Shoulder",yn(C,f,$,y.cf),"upperChest"),l(w+"UpperArm",yn(C,P,R,k),w+"Shoulder"),l(w+"LowerArm",yn(C,P,I,k),w+"UpperArm"),l(w+"Hand",c[w+"LowerArm"].clone(),w+"LowerArm");let O=S.open?.12:1;for(let J of["Index","Middle","Ring","Little"])for(let[j,ee]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let U=t(w+J+j);U&&U.rotation.set(0,0,-b*ee*O)}let B=t(w+"ThumbMetacarpal"),z=t(w+"ThumbProximal"),W=t(w+"ThumbDistal");B&&B.rotation.set(0,b*.35*O,-b*.25*O),z&&z.rotation.set(0,b*.55*O,0),W&&W.rotation.set(0,b*.6*O,0)}let T=((y.hiL[1]+y.hiR[1])/2-.07)*a+r.leftFoot.y;t("hips").position.set(o.x+y.pel[0]*a,o.y+T-r.leftUpperLeg.y,o.z+y.pel[2]*a)}return{N:t,RAW:n,wp:s,rest:r,legS:a,pose:h}}var Y0=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};var dx=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],px=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,mx=(i,e)=>{let t=0;for(let[n,s,r,a,o,c]of dx){let l=Math.abs(e-n);l>180&&(l=360-l),t+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return t};var q0=(i,e,t)=>{if(e<.1||e>.63)return 0;let n=mx(e,Math.atan2(Math.abs(i)-.077,t-px(e))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*Y0(.16,.26,e)*(1-Y0(.56,.63,e))};var vh=Math.PI/2,On=(i,e,t)=>Math.max(e,Math.min(t,i)),is=(i,e,t)=>(t=On((t-i)/(e-i),0,1),t*t*(3-2*t)),vl=(i,e)=>Math.exp(-i*i/(2*e*e)),pi=(i,e,t,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],d=Math.hypot(c,l)||1e-9,m=e[0]-i[0],f=e[1]-i[1],v=Math.hypot(m,f),x=Math.acos(On((c*m+l*f)/(d*v),-1,1))*57.3;if(x>=n||d>=v*s)return[0,0,0];let E=Math.cos(x/n*vh)**2,M=E*(d<v?Math.sin(d/v*vh)**1.5:Math.cos((d-v)/(v*(s-1))*vh)**1.2)*t*.001;return[-c/d*M,-l/d*M,d<v?r*.001*E*Math.sin(d/v*Math.PI):0]},rn=(i,e,t,n)=>(s,r)=>{let a=vl(s-i[0],e)*vl(r-i[1],t)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},Fi=(...i)=>(e,t)=>{let n=[0,0,0];for(let s of i){let r=s(e,t);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},gx={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},gi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],gl=gi.length,mi=Object.fromEntries(gi.map((i,e)=>[i,e])),xh=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],vx=([i,e,t,n,s,r,a,o,c,l])=>{let d=Math.min(12.5,s*1e3),m=x=>1+s*1.6/Math.hypot(s-x[0],r-x[1]),f=[.06,e-.016],v=[.058,r+.002];return{frontM:pi([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:pi([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:Fi(pi([.002,o-.02],[a+.01,o],5.2,42,1.55),rn([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:Fi(pi([.002,e-.012],[a*.55,o-.006],3.2,34,1.5),rn([.004,e+.006],.006,.006,[0,0,.8])),palp:Fi(rn([i,e-n*.95],t*.75,n*.62,[0,2.2,0]),rn([i,e+n*1.05],t*.8,n*.55,[0,-1.5,0])),orb:Fi(rn([i+.004,e-n-.014],.02,.0105,[-.3,3.6,1.6]),rn([i,e-n*.95],t*.8,n*.6,[0,1.8,0]),rn([i+t*1.15,e+.004],.01,.014,[-1.6,.2,.4]),rn([c,l],.014,.008,[-.4,-1,0])),lev:rn([i,e+n],t*.85,n*.55,[0,2.8,0]),zyg:Fi(pi(f,[s,r],d*.62,40,m(f),1.2),rn([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Fi(pi([.02,e-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),rn([.01,1.409],.006,.007,[1,1.6,.3])),ris:pi(v,[s,r],d*.42,30,m([.058,r])),dep:pi([s+.012,r-.034],[s,r],d*.36,24,1.25),depL:pi([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Fi(rn([0,r-.02],.012,.008,[0,3.4,1]),rn([0,r-.004],.01,.004,[0,1.3,.6])),oris:(x,E)=>{let M=1-is(.012,.03,Math.hypot(x,(E-r)*1.6));return[-x*.3*M,-(E-r)*.18*M,1.6*.001*M*vl(x,.012)]},mass:Fi(rn([.052,r+.004],.01,.014,[1.3,.2,.6]),(x,E)=>{let M=(1-is(.01,.022,Math.abs(x)))*vl(E-r,.007);return[0,-(E-r)*.38*M,-.4*.001*M]}),jaw:(x,E)=>{let M=is(r-.002,r-.03,E)*(1-is(.045,.07,Math.abs(x)));return[0,-6*.001*M,-1.2*.001*M]}}},xx={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function yx(i,e){let t=1-On(i.mouth*1.6,0,1),n=Math.max(is(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);e.fill(0);let r=(a,o)=>{e[mi[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*t)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*t),r("oris",.3*n*t),r("jaw",On(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),e}var Vr=(i,e,t,n,s)=>Math.abs(i[e*3]-t)+Math.abs(i[e*3+1]-n)+Math.abs(i[e*3+2]-s)<9;function Q0(i,e,t){let n=gx[i.id],s=xx[i.id];if(!n)return null;let r=i.n,a=e.attributes.position.array,o=e.attributes.normal.array,c=e.attributes.shade.array,l=e.attributes.si.array,d=e.attributes.mb.array,m=e.attributes.ma.array,f=e.attributes.sway.array,v=[],x=[];for(let j=0;j<r;j++){if(l[j*4]!==5||f[j])continue;let ee=Vr(c,j,255,210,200)?0:Vr(c,j,220,211,220)?1:Vr(c,j,255,255,255)?2:Vr(c,j,200,154,154)?3:Vr(c,j,240,232,232)?4:-1;ee>=0&&(v.push(j),x.push(ee))}let E=v.length;if(!E)return null;let M=(j,ee)=>i.lo[ee]+a[j*3+ee]/65535*(i.hi[ee]-i.lo[ee]),h=v.map(j=>M(j,0)),y=v.map(j=>M(j,1)),S=v.map(j=>M(j,2)),A=[];for(let j=0;j<E;j++)!x[j]&&S[j]>-.02&&o[v[j]*3+2]>20&&A.push(j);let T=(j,ee)=>{let U=0,ce=0;for(let re of A){let Y=(h[re]-j)**2+(y[re]-ee)**2+4e-6,le=1/(Y*Y);U+=le*S[re],ce+=le}return U/ce},w=.004,p=vx(n),b=gi.map(()=>[]);for(let j=0;j<E;j++){let ee=h[j],U=y[j],ce=S[j];if(ce<-.045||x[j]===4)continue;let re=is(-.045,-.01,ce),Y=null,le=0;gi.forEach((Z,ae)=>{if(!(x[j]===1&&Z!=="palp"&&Z!=="orb"&&Z!=="lev"))for(let me of[1,-1]){let Me=is(-.004,.004,me*ee)*re;if(!Me)continue;let ve=p[Z](me*ee,U),De=ve[0]*me*Me*xh[ae],Ce=ve[1]*Me*xh[ae];Math.abs(De)+Math.abs(Ce)+Math.abs(ve[2])<2e-5||(Y===null&&(Y=ce>0?(T(ee+w,U)-T(ee-w,U))/(2*w):0,le=ce>0?(T(ee,U+w)-T(ee,U-w))/(2*w):0),b[ae].push(j,me>0?0:1,De,Ce,ve[2]*Me*xh[ae]+On(Y,-1.5,1.5)*De+On(le,-1.5,1.5)*Ce))}})}let D=b.map(j=>Float32Array.from(j)),u=new Float32Array(E*3),g=new Float32Array(E*3);v.forEach((j,ee)=>{for(let U=0;U<3;U++)u[ee*3+U]=d[j*3+U]/127*i.mo,g[ee*3+U]=m[j*3+U]/127*i.mo});let _=new t(new Float32Array(r*3),3);_.setUsage(35048),e.setAttribute("mb",_);let R=[];{let j=v[0],ee=j;for(let U of v)U>ee+40&&(R.push([j*3,(ee-j+1)*3]),j=U),ee=U;R.push([j*3,(ee-j+1)*3])}let I=new Float32Array(gl),C=new Float32Array(gl),P=new Float32Array(E*3),k={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(n[3]/.014)**1.5),G=gi.map(j=>(s.g[j]||1)*(j==="palp"?V:1)),q=gi.map(j=>s.r[j]||0),$=gi.map(j=>s.lr&&s.lr[j]||[1,1]),O=s.r.close||0,B=gi.map(j=>s.e&&s.e[j]||0),z=r*7%10,W=0,J=(j,ee)=>{P.fill(0);let U=[0,0],ce=1-W;for(let le=0;le<2;le++)U[le]=On(O*ce+j[mi.orb]*.42+j[mi.palp]*.22-j[mi.lev]*.15,-.12,1)*(1-ee)+ee;let re=j[mi.jaw]*.84;for(let le=0;le<E;le++){let Z=h[le]>0?U[0]:U[1];for(let ae=0;ae<3;ae++)P[le*3+ae]=u[le*3+ae]*Z+g[le*3+ae]*re;x[le]===4&&(P[le*3+2]=-.0024-.0016*Math.max(0,Z))}for(let le=0;le<gl;le++){let Z=j[le];if(Z<.004)continue;let ae=D[le],me=Math.min(1.5,Z*$[le][0]),Me=Math.min(1.5,Z*$[le][1]);for(let ve=0;ve<ae.length;ve+=5){let De=ae[ve]*3,Ce=ae[ve+1]?Me:me;P[De]+=ae[ve+2]*Ce,P[De+1]+=ae[ve+3]*Ce,P[De+2]+=ae[ve+4]*Ce}}let Y=_.array;for(let le=0;le<E;le++){let Z=v[le]*3;Y[Z]=P[le*3],Y[Z+1]=P[le*3+1],Y[Z+2]=P[le*3+2]}_.clearUpdateRanges();for(let[le,Z]of R)_.addUpdateRange(le,Z);_.needsUpdate=!0};return{now:C,count:E,names:gi,write:J,drive(j,ee){for(let ce in k)k[ce]=On(j[ce]||0,0,1);yx(k,I),z+=ee,W+=(On(k.ef*1.3+k.joy+k.grit+k.wow,0,1)-W)*(ee>0?Math.min(1,ee*4):1);let U=1+.07*Math.sin(z*31)*k.ef;for(let ce=0;ce<gl;ce++){let re=On((I[ce]*G[ce]+B[ce]*k.ef)*1.2*(ce===mi.mass||ce===mi.palp?U:1)+q[ce]*(1-.6*W)*(ce===mi.zyg?1-k.ef:1),0,1.4),Y=re>C[ce];C[ce]+=(re-C[ce])*(ee>0?Math.min(1,ee*(ce===mi.jaw?22:Y?12:4)):1)}J(C,On(j.blink||0,0,1))}}}var ei=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let e of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])ei.push(i+e);var xl=ei.length,Bi={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Bi[i+"Shoulder"]="upperChest",Bi[i+"UpperLeg"]="hips";for(let[e,t]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Bi[i+e]=i+t}function _x(i){let e={},t=new pn;for(let s of ei){let r=e[s]=new pn,a=i[s],o=Bi[s]?i[Bi[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(Bi[s]?e[Bi[s]]:t).add(r)}let n=X0({scene:t,humanoid:{getNormalizedBoneNode:s=>e[s]||null,getRawBoneNode:s=>e[s]}});return(s,r,a)=>{n.pose(s,r),t.updateMatrixWorld(!0),ei.forEach((o,c)=>{let l=e[o].matrixWorld.elements,d=i[o],m=c*12;for(let f=0;f<3;f++){let v=l[f],x=l[4+f],E=l[8+f];a[m+f*4]=v,a[m+f*4+1]=x,a[m+f*4+2]=E,a[m+f*4+3]=l[12+f]-(v*d[0]+x*d[1]+E*d[2])}})}}var _h=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${xl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,j0=_h+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Mx=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,J0=Mx+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,bx=_h+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",wx="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Sx={uKey:{value:new ne(-.38,.66,.65)},uKeyC:{value:new ne(.86,.8,.8)},uAmb:{value:new ne(.2,.2,.27)},uRim:{value:new ne(.1,.12,.3)},uFog:{value:0},uFogC:{value:new ne},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new Mt},uSd:{value:null},uSdM:{value:new Mt}},Ax=["haru","mio","tou"];function Tx(i,e){let t=e.n,n=new Int8Array(t*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,d=v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v)),m=(v,x,E,M)=>d(1-Math.abs(v-x)/(v<x?E:M)),f=e.joints;for(let v=0;v<t;v++){if(c[v]||l[v]>50)continue;let x=e.lo[1]+s[v*3+1]/65535*(e.hi[1]-e.lo[1]),E=r[v*3+2]/127;["left","right"].forEach((M,h)=>{let y=ei.indexOf(M+"UpperLeg"),S=y+1,A=0;for(let g=0;g<4;g++)(a[v*4+g]===y||a[v*4+g]===S)&&(A+=o[v*4+g]/255);if(A<.3)return;let T=e.lo[0]+s[v*3]/65535*(e.hi[0]-e.lo[0]),w=e.lo[2]+s[v*3+2]/65535*(e.hi[2]-e.lo[2]);n[v*4+3]=Math.round(Ax.includes(e.id)?0:q0(T,x,w)*127);let p=f[M+"UpperLeg"][1],b=f[M+"LowerLeg"][1],D=f[M+"Foot"][1];[g=>m((p-g)/(p-b),.52,.42,.4)*d(E*.9+.45),g=>m((p-g)/(p-b),.6,.28,.34)*d(-E*.9+.35),g=>m((b-g)/(b-D),.27,.22,.42)*d(-E*.8+.5)].forEach((g,_)=>{let R=g(x)*A;R>n[v*4+1]/127&&(n[v*4]=h*4+_,n[v*4+1]=Math.round(Math.min(1,R)*127),n[v*4+2]=Math.round(Math.max(-1,Math.min(1,(g(x+.01)-g(x-.01))/.02*A/20))*127))})})}return n}function Ex(i,e){let t=e.n,n=new Int8Array(t*2),s=w=>i.attributes[w].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),d=s("sway"),m=s("glow"),f=w=>(w=Math.max(0,Math.min(1,w)),w*w*(3-2*w)),v=globalThis.LightPeople&&globalThis.LightPeople.get(e.id,"wear");if(!v)return n;let x=(w,p)=>e.lo[p]+r[w*3+p]/65535*(e.hi[p]-e.lo[p]),E=w=>l[w*3]<<16|l[w*3+1]<<8|l[w*3+2],M=new Uint8Array(t),h=new Map;for(let w=0;w<t;w++){let p=0;for(let _=1;_<4;_++)c[w*4+_]>c[w*4+p]&&(p=_);let b=M[w]=o[w*4+p],D=x(w,1);if(d[w]||m[w]||l[w*3]>250&&l[w*3+1]<216)continue;let u=E(w),g=h.get(u)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(u,g),b===3&&g.chest++,g.y1=Math.max(g.y1,D),D>.3&&D<.5&&g.shin++,D>.3&&(g.y0=Math.min(g.y0,D)),b>5&&b<9&&(g.x1=Math.max(g.x1,Math.abs(x(w,0))))}let y=[...h.entries()].sort((w,p)=>p[1].chest-w[1].chest)[0];if(!y)return n;let S=y[1],A=w=>w>5&&w<9||w>13&&w<17,T=w=>w===10||w===11||w===18||w===19;for(let w=0;w<t;w++){let p=h.get(E(w)),b=M[w];if(!p||d[w]||m[w])continue;let D=x(w,0),u=x(w,1),g=a[w*3+2]/127,_=E(w)===y[0],R=0,I=0;if(A(b)){let C=Math.max(0,Math.min(1,(Math.abs(D)-.17)/(S.x1-.17)));R=(S.x1>.42?Math.sin(Math.PI*C):C)*v.top,I=D>0?1:-1}else if(_&&b<4)R=(.3+.7*f((1.15-u)/.32))*f((1.34-u)/.1)*(1-f(g*2)*f((u-.95)/.08))*v.top;else if(p.y1>.8&&(!_||S.shin>9)&&(T(b)||b===0)&&u>.03){let C=p.shin>9?.1:p.y0;R=(p.shin>9?.55:.25+.75*f((.8-u)/Math.max(.05,.8-C)))*f((.74-u)/.14)*f((u-.08)/.1)*v.leg,I=.5}n[w*2]=Math.round(Math.min(1,R)*127),n[w*2+1]=Math.round(I*127)}return n}var yh={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function K0(i,e){let t={},n=null;async function s(c,l,d){let m=await fetch(c);if(!m.ok)throw new Error("lite.bin "+m.status);let f=new Uint8Array(await m.arrayBuffer());f[0]===31&&f[1]===139&&(f=new Uint8Array(await new Response(new Blob([f]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let v=new DataView(f.buffer),x=v.getUint32(0,!0),E=JSON.parse(new TextDecoder().decode(f.subarray(4,4+x))),M=4+x;for(let h of E){let y=f.slice(M+h.at,M+h.at+h.bin).buffer,S=0,A=(R,I)=>{let C=new R(y,S,I);return S+=C.byteLength,C},T=new Wt,w=h.n,p=(R,I,C,P)=>T.setAttribute(R,new Rt(I,C,P)),b=A(Uint16Array,h.ni);T.setIndex(new Rt(b,1)),p("position",A(Uint16Array,w*3),3,!0),p("uv",A(Uint16Array,w*2),2,!0),p("normal",A(Int8Array,w*3),3,!0);let D=A(Int8Array,w*12);["mb","ma","mh","ms"].forEach((R,I)=>{let C=new Int8Array(w*3);for(let P=0;P<w;P++)for(let k=0;k<3;k++)C[P*3+k]=D[P*12+I*3+k];p(R,C,3,!0)}),p("sway",A(Uint8Array,w),1,!0),p("shade",A(Uint8Array,w*3),3,!0),p("line",A(Uint8Array,w*3),3,!0),p("glow",A(Uint8Array,w),1,!0),p("si",A(Uint8Array,w*4),4,!1),p("sw",A(Uint8Array,w*4),4,!0),T.setAttribute("mu",new Rt(Tx(T,h),4,!0)),T.setAttribute("fl",new Rt(Ex(T,h),2,!0));let u=Q0(h,T,Rt),g=await createImageBitmap(new Blob([f.slice(M+h.at+h.bin,M+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),_=new Vt(g);_.flipY=!1,_.colorSpace=xn,_.anisotropy=4,_.generateMipmaps=!0,_.minFilter=di,_.needsUpdate=!0,t[l||h.id]={h,g:T,t:_,face:u},n=n||_x(h.joints),d&&d(Object.keys(t).length/E.length)}return E}let r=await s(i,"",e),a=_h+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,d){let m=Object.assign({},c.U,{uK:{value:l},uLn:{value:d}});return new Lt({uniforms:m,vertexShader:a,fragmentShader:o,side:d?It:Pt})},has:c=>!!t[c],add:(c,l)=>s(c,l),drop(c){let l=t[c];l&&(l.g.dispose(),l.t.dispose(),delete t[c])},make(c){let{h:l,g:d,t:m,face:f}=t[c],v=l.id,x=globalThis.LightPeople?globalThis.LightPeople.shaper(v,ei,Bi,l.joints,l.h):null,E=Array.from({length:xl*3},()=>new qe),M=new Float32Array(xl*12),h=Array.from({length:4},()=>new qe(0,0,0,.112)),y=[new qe,new qe],S=(P,k)=>{let V=ei.indexOf(P)*12,G=l.joints[P],q=M,$=O=>q[V+O*4]*G[0]+q[V+O*4+1]*G[1]+q[V+O*4+2]*G[2]+q[V+O*4+3];k.x=$(0),k.y=$(1),k.z=$(2)},A=Object.assign({map:{value:m},uB:{value:E},uLo:{value:new ne(...l.lo)},uSz:{value:new ne(...l.hi.map((P,k)=>P-l.lo[k]))},uSw:{value:new ne},uAt:{value:new ne},uGr:{value:0},uWf:{value:0},uLm:{value:new ne},uMo:{value:new qe},uSm:{value:new ne},uCm:{value:new ne},uCt:{value:new ne},uMu:{value:Array.from({length:8},()=>new qe(0,0,0,0))},uTeam:{value:new ne(1,1,1)},uFlu:{value:new qe(...yh[v]||yh.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new qe},uSoft:{value:l.soft||0},uMir:{value:new ne},uLg:{value:h},uFw:{value:new qe(0,1,0,0)},uFa:{value:new ne},uTo:{value:y}},Sx),T=P=>new Lt(Object.assign({uniforms:A},P)),w=new tn,p=new Wt;for(let P in d.attributes)p.setAttribute(P,d.attributes[P]);p.setIndex(d.index),p.setDrawRange(0,l.nl);let b=new Ct(d,T({vertexShader:j0,fragmentShader:J0,side:Pt})),D=new Ct(p,T({vertexShader:bx,fragmentShader:wx,side:It}));for(let P of[b,D])P.frustumCulled=!1,w.add(P);b.renderOrder=1,D.renderOrder=2;let u=new Ct(d,T({vertexShader:j0,fragmentShader:J0,side:Pt,defines:{MIR:1},depthWrite:!1,depthFunc:Ds,blending:lo,blendSrc:fo,blendDst:uo,blendSrcAlpha:co,blendDstAlpha:ho}));u.frustumCulled=!1,u.renderOrder=.5,u.visible=!1,w.add(u);let g=new ne,_=new ne,R=new ne,I=null,C=0;return{id:v,G:w,body:b,mir:u,face:f,h:l.h*(x?globalThis.LightPeople.legs(v,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:D,U:A,bone:(P,k)=>{let V=ei.indexOf(P)*12,G=l.joints[P],q=M,$=O=>(q[V+O*4]*G[0]+q[V+O*4+1]*G[1]+q[V+O*4+2]*G[2]+q[V+O*4+3])*l.h;return(k||new ne).set($(0),$(1),$(2)).add(A.uAt.value)},set(P,k,V){let G=V.weight;{let W=yh[v];if(W){let J=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*W[4];A.uFlk.value+=(J-A.uFlk.value)*Math.min(1,(V.dt||0)/W[5])}}n(P,{open:!1,br:(V.br||0)-.3+(G&&G.br||0)},M),x&&x(M);for(let W=0;W<xl*3;W++)E[W].fromArray(M,W*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((W,J)=>S(W,h[J])),S("spine",y[0]),S("upperChest",y[1]),A.uAt.value.set(k[0],k[1],k[2]);{let W=V.bb||0,J=V.ex||0;A.uBr.value.set(.009*W,.02*W,.0042*W-.003*J,.0035*W)}if(f?(A.uMo.value.set(1,0,0,0),V.near===!1?f.skip=1:(f.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},f.skip?0:Math.min(.05,V.dt||0)),f.skip=0)):A.uMo.value.set((V.blink||0)*l.mo,(V.mouth||0)*l.mo,(V.smile||0)*l.mo,(V.fight||0)*l.mo),G){A.uSm.value.fromArray(G.hair.out[0]),A.uSw.value.fromArray(G.hair.out[1]),A.uCm.value.fromArray(G.cloth.out[0]),A.uCt.value.fromArray(G.cloth.out[1]),G.mu.forEach((W,J)=>A.uMu.value[J].fromArray(W)),A.uFw.value.fromArray(G.flow),A.uFa.value.fromArray(G.flap);return}let q=Math.min(.05,V.dt||0),$=P.pel[1];if(I!=null&&q){let W=($-I)/q;R.set(0,-(W-C)*.012,0),C+=(W-C)*Math.min(1,q*20)}else R.set(0,0,0);I=$,R.y=Math.max(-.12,Math.min(.12,R.y-C*.05));let O=V.wind||[0,0,0];R.x+=O[0],R.y+=O[1],R.z+=O[2],_.addScaledVector(R.sub(g).multiplyScalar(130).addScaledVector(_,-12),q),g.addScaledVector(_,q),g.length()>.6&&g.setLength(.6),A.uSw.value.copy(g),A.uSm.value.copy(g).multiplyScalar(.39),A.uSm.value.y-=.03*Math.hypot(g.x,g.z),A.uSw.value.y-=.12*Math.hypot(g.x,g.z),A.uCm.value.copy(A.uSm.value),A.uCt.value.copy(A.uSw.value)}}}}}var Lw=Sn(Wr()),Iw=Sn(Z0()),Pw=Sn($0());var Rx=[[0,"frontM","\u307E\u3086\u306E\u5185\u304C\u308F\u3092\u4E0A\u3052\u308B","\u524D\u982D\u7B4B\uFF08\u5185\u304C\u308F\uFF09","\u5FC3\u914D\u3001\u3055\u3073\u3057\u3055","1"],[1,"frontL","\u307E\u3086\u306E\u5916\u304C\u308F\u3092\u4E0A\u3052\u308B","\u524D\u982D\u7B4B\uFF08\u5916\u304C\u308F\uFF09","\u304A\u3069\u308D\u304D","2"],[2,"corr","\u307E\u3086\u3092\u5BC4\u305B\u308B","\u76BA\u7709\u7B4B","\u96C6\u4E2D\u3001\u6012\u308A\u3001\u75DB\u307F","4"],[3,"proc","\u307E\u3086\u306E\u9593\u3092\u4E0B\u3052\u308B","\u9F3B\u6839\u7B4B","\u306B\u3089\u3080","4\u30FB9"],[4,"lev","\u76EE\u3092\u898B\u3072\u3089\u304F","\u4E0A\u307E\u3076\u305F\u3092\u4E0A\u3052\u308B\u7B4B","\u304A\u3069\u308D\u304D\u3001\u6C17\u3065\u304D","5"],[5,"palp","\u307E\u3076\u305F\u306B\u529B\u3092\u5165\u308C\u308B","\u773C\u8F2A\u7B4B\uFF08\u307E\u3076\u305F\uFF09","\u76EE\u3092\u7D30\u3081\u308B","7"],[6,"orb","\u307B\u304A\u3092\u4E0A\u3052\u3066\u76EE\u3092\u7D30\u3081\u308B","\u773C\u8F2A\u7B4B\uFF08\u5916\u304C\u308F\uFF09","\u7B11\u3063\u305F\u76EE","6"],[7,"shut","\u76EE\u3092\u3068\u3058\u308B","\u773C\u8F2A\u7B4B\uFF08\u307E\u3070\u305F\u304D\uFF09","\u307E\u3070\u305F\u304D\u3001\u306D\u3080\u3044","43\u30FB45"],[8,"nas","\u9F3B\u306B\u3057\u308F\u3092\u5BC4\u305B\u308B","\u4E0A\u5507\u9F3B\u7FFC\u6319\u7B4B","\u3044\u3084\u306A\u6C17\u6301\u3061","9"],[9,"levL","\u4E0A\u304F\u3061\u3073\u308B\u3092\u4E0A\u3052\u308B","\u4E0A\u5507\u6319\u7B4B","\u6B6F\u3092\u898B\u305B\u308B","10"],[10,"zygm","\u4E0A\u304F\u3061\u3073\u308B\u306E\u6A2A\u3092\u5F15\u304F","\u5C0F\u982C\u9AA8\u7B4B","\u6CE3\u304D\u305D\u3046\u306A\u53E3","11"],[11,"zyg","\u53E3\u306E\u89D2\u3092\u5F15\u304D\u4E0A\u3052\u308B","\u5927\u982C\u9AA8\u7B4B","\u307B\u307B\u3048\u307F","12"],[12,"can","\u53E3\u306E\u89D2\u3060\u3051\u4E0A\u3052\u308B","\u53E3\u89D2\u6319\u7B4B","\u3044\u305F\u305A\u3089\u306A\u53E3","13"],[13,"bucc","\u53E3\u306E\u89D2\u3092\u6A2A\u3078\u304A\u3057\u3053\u3080","\u982C\u7B4B","\u304C\u307E\u3093\u3001\u3048\u304F\u307C","14"],[14,"dep","\u53E3\u306E\u89D2\u3092\u4E0B\u3052\u308B","\u53E3\u89D2\u4E0B\u5236\u7B4B","\u3055\u3073\u3057\u3055","15"],[15,"depL","\u4E0B\u304F\u3061\u3073\u308B\u3092\u4E0B\u3052\u308B","\u4E0B\u5507\u4E0B\u5236\u7B4B","\u4E0B\u306E\u6B6F\u3092\u898B\u305B\u308B","16"],[16,"ment","\u3042\u3054\u306E\u5148\u3092\u304A\u3057\u4E0A\u3052\u308B","\u304A\u3068\u304C\u3044\u7B4B","\u6CE3\u304F\u306E\u3092\u3053\u3089\u3048\u308B","17"],[17,"puck","\u53E3\u3092\u3059\u307C\u3081\u308B","\u53E3\u8F2A\u7B4B\uFF08\u3059\u307C\u3081\u308B\uFF09","\u3059\u306D\u308B\u3001\u8003\u3048\u308B","18"],[18,"ris","\u53E3\u3092\u6A2A\u306B\u5F15\u304F","\u7B11\u7B4B","\u3053\u308F\u3044\u3001\u5BD2\u3044","20"],[19,"press","\u304F\u3061\u3073\u308B\u3092\u7D50\u3076","\u53E3\u8F2A\u7B4B\uFF08\u3057\u3081\u308B\uFF09","\u8A00\u308F\u306A\u3044\u3067\u304A\u304F","23\u30FB24"],[20,"part","\u53E3\u3082\u3068\u3092\u3086\u308B\u3081\u308B","\u53E3\u8F2A\u7B4B\u306E\u529B\u3092\u306C\u304F","\u307B\u3063\u3068\u3059\u308B","25"],[21,"jaw","\u3042\u3054\u3092\u4E0B\u3052\u308B","\u984E\u4E8C\u8179\u7B4B\u306A\u3069","\u53E3\u3092\u3042\u3051\u308B","26\u30FB27"],[22,"mass","\u6B6F\u3092\u304B\u307F\u3057\u3081\u308B","\u54AC\u7B4B","\u529B\u3092\u51FA\u3059","31"],[23,"puff","\u307B\u304A\u3092\u3075\u304F\u3089\u307E\u305B\u308B","\u982C\u7B4B\uFF08\u3075\u304F\u3089\u3080\uFF09","\u3080\u304F\u308C\u308B","34"],[24,"eyeX","\u76EE\u3092\u6A2A\u3078\u52D5\u304B\u3059","\u5916\u76F4\u7B4B\u30FB\u5185\u76F4\u7B4B","\u76EE\u3092\u305D\u3089\u3059","61\u30FB62"],[25,"eyeU","\u76EE\u3092\u4E0A\u3078\u52D5\u304B\u3059","\u4E0A\u76F4\u7B4B","\u601D\u3044\u51FA\u3059","63"],[26,"eyeD","\u76EE\u3092\u4E0B\u3078\u52D5\u304B\u3059","\u4E0B\u76F4\u7B4B","\u3066\u308C\u308B","64"],[27,"pupL","\u77B3\u5B54\u304C\u5927\u304D\u304F\u306A\u308B","\u77B3\u5B54\u6563\u5927\u7B4B","\u597D\u304D\u306A\u7269\u3001\u6697\u3044\u6240\u3001\u3053\u308F\u3044",""],[28,"pupS","\u77B3\u5B54\u304C\u5C0F\u3055\u304F\u306A\u308B","\u77B3\u5B54\u62EC\u7D04\u7B4B","\u307E\u3076\u3057\u3044\u3001\u304A\u3069\u308D\u304D",""],[32,"neckX","\u9996\u3092\u307E\u308F\u3059","\u80F8\u9396\u4E73\u7A81\u7B4B","\u9854\u3092\u305D\u3089\u3059","51\u30FB52"],[33,"neckZ","\u9996\u3092\u304B\u305F\u3080\u3051\u308B","\u659C\u89D2\u7B4B","\u3075\u3057\u304E\u306B\u601D\u3046","55\u30FB56"],[34,"neckD","\u3046\u3064\u3080\u304F","\u9838\u9577\u7B4B","\u843D\u3061\u3053\u3080","54"],[35,"neckU","\u4E0A\u3092\u5411\u304F","\u677F\u72B6\u7B4B","\u307B\u3063\u3068\u3059\u308B","53"],[36,"neckF","\u9996\u3092\u524D\u3078\u51FA\u3059","\u80F8\u9396\u4E73\u7A81\u7B4B\uFF08\u4E21\u304C\u308F\uFF09","\u306E\u305E\u304F","57"],[40,"trap","\u80A9\u3092\u3059\u304F\u3081\u308B","\u50E7\u5E3D\u7B4B\uFF08\u4E0A\uFF09","\u5BD2\u3044\u3001\u3053\u308F\u3044",""],[41,"rhom","\u80A9\u3092\u5F8C\u308D\u3078\u5F15\u304F","\u83F1\u5F62\u7B4B\u30FB\u50E7\u5E3D\u7B4B\uFF08\u4E2D\uFF09","\u80F8\u3092\u306F\u308B",""],[42,"pecm","\u80A9\u3092\u524D\u3078\u4E38\u3081\u308B","\u5C0F\u80F8\u7B4B","\u3061\u3062\u3053\u307E\u308B",""],[43,"delF","\u8155\u3092\u524D\u3078\u4E0A\u3052\u308B","\u4E09\u89D2\u7B4B\uFF08\u524D\uFF09","\u624B\u3092\u306E\u3070\u3059",""],[44,"delS","\u8155\u3092\u6A2A\u3078\u4E0A\u3052\u308B","\u4E09\u89D2\u7B4B\uFF08\u6A2A\uFF09","\u5E83\u3052\u308B",""],[45,"delB","\u8155\u3092\u5F8C\u308D\u3078\u5F15\u304F","\u4E09\u89D2\u7B4B\uFF08\u5F8C\u308D\uFF09","\u8D70\u308B\u8155",""],[48,"bic","\u3072\u3058\u3092\u66F2\u3052\u308B","\u4E0A\u8155\u4E8C\u982D\u7B4B","",""],[49,"tri","\u3072\u3058\u3092\u306E\u3070\u3059","\u4E0A\u8155\u4E09\u982D\u7B4B","",""],[50,"fore","\u624B\u9996\u3092\u66F2\u3052\u308B","\u524D\u8155\u306E\u7B4B","",""],[51,"grip","\u624B\u3092\u306B\u304E\u308B","\u6307\u3092\u66F2\u3052\u308B\u7B4B","\u304C\u307E\u3093",""],[52,"spread","\u624B\u3092\u3072\u3089\u304F","\u6307\u3092\u306E\u3070\u3059\u7B4B","\u304A\u3069\u308D\u304D",""],[56,"back","\u80CC\u3059\u3058\u3092\u306E\u3070\u3059","\u810A\u67F1\u8D77\u7ACB\u7B4B","",""],[57,"abs","\u80CC\u4E2D\u3092\u4E38\u3081\u308B","\u8179\u76F4\u7B4B","",""],[58,"obl","\u4F53\u3092\u3072\u306D\u308B","\u8179\u659C\u7B4B","",""],[60,"dia","\u606F\u3092\u5438\u3046","\u6A2A\u9694\u819C","\u606F",""],[61,"rib","\u80F8\u3067\u5927\u304D\u304F\u606F\u3092\u3059\u308B","\u808B\u9593\u7B4B","\u606F\u304C\u4E0A\u304C\u308B",""],[62,"out","\u606F\u3092\u306F\u304F","\u8179\u6A2A\u7B4B","\u305F\u3081\u606F",""],[64,"glut","\u3057\u308A","\u5927\u81C0\u7B4B","",""],[65,"quad","\u524D\u3082\u3082","\u5927\u817F\u56DB\u982D\u7B4B","",""],[66,"ham","\u3082\u3082\u88CF","\u30CF\u30E0\u30B9\u30C8\u30EA\u30F3\u30B0\u30B9","",""],[67,"calf","\u3075\u304F\u3089\u306F\u304E","\u4E0B\u817F\u4E09\u982D\u7B4B","",""],[68,"shin","\u3059\u306D","\u524D\u811B\u9AA8\u7B4B","",""],[69,"psoas","\u8170\u306E\u524D","\u8178\u8170\u7B4B","",""],[72,"blush","\u307B\u304A\u304C\u8D64\u304F\u306A\u308B","\u8840\u306E\u3081\u3050\u308A","\u3066\u308C\u308B",""],[73,"shake","\u3075\u308B\u3048\u308B","","\u5BD2\u3044\u3001\u3053\u308F\u3044",""],[75,"glint","\u76EE\u306E\u5149\u304C\u3075\u3048\u308B","","\u3046\u308C\u3057\u3044\u3001\u5E0C\u671B",""],[76,"dull","\u76EE\u306E\u5149\u304C\u3078\u308B","","\u3064\u304B\u308C\u305F\u3001\u5FC3\u304C\u306F\u306A\u308C\u308B",""],[74,"tear","\u306A\u307F\u3060\u304C\u51FA\u308B","\u6D99\u817A","0.5\u307E\u3067\u306F\u76EE\u306B\u305F\u307E\u308A\u3001\u305D\u306E\u5148\u306F\u3001\u307B\u304A\u3092\u6D41\u308C\u308B",""]],Mh=Rx.map(([i,e,t,n,s,r])=>({no:i,id:e,name:t,muscle:n,use:s,au:r})),qs=80,ef=32,Ze=Object.fromEntries(Mh.map(i=>[i.id,i.no]));var ss=()=>({L:new Float32Array(qs),R:new Float32Array(qs)});var Ft=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),an=(i,e,t)=>(t=Ft((t-i)/(e-i)),t*t*(3-2*t)),ht=(i,e)=>Math.exp(-i*i/(2*e*e)),Ni=.001,bl=1.38627,wl=-.02471,Xr=64,Sl=.03,je=Object.fromEntries(Object.entries(Ze).filter(([,i])=>i<ef)),qr=[je.frontM,je.frontL,je.corr,je.proc,je.palp,je.orb,je.nas,je.levL,je.zygm,je.zyg,je.can,je.bucc,je.dep,je.depL,je.ment,je.puck,je.ris,je.press,je.part,je.jaw,je.mass,je.puff],vi=qr.length;function Cx(i){let{ex:e,ey:t,ew:n,eh:s,bi:r,bo:a,by:o,mx:c,my:l}=i,d=a-r,m=(h,y)=>y===2?1:ht(h-o,.01),f=h=>1-an(r+d*.12,r+d*.78,h),v=h=>an(r+d*.25,r+d*.8,h)*(1-an(a,a+.012,h)*.5),x=(h,y,S=.0085)=>ht(h-c,S)*ht(y-l,S),E=(h,y)=>(1-an(c*.9,c*1.9,h))*ht(y-l,.008),M=(h,y)=>ht(h-e,n*.8)*ht(y-(t-s),.006);return{frontM:(h,y,S)=>[0,8.8*m(y,S)*f(h),0],frontL:(h,y,S)=>[0,6.4*m(y,S)*v(h)+2.2*m(y,S)*f(h)*(S===2?1:.6),0],corr:(h,y,S)=>[-4.6*m(y,S)*f(h)*an(.002,.014,h),-6.3*m(y,S)*f(h)+1*m(y,S)*v(h),.7*ht(h-.01,.006)*ht(y-o+.004,.007)],proc:(h,y,S)=>[0,-3.4*m(y,S)*f(h)-1.6*ht(h,.01)*ht(y-o+.01,.007),.5*ht(h,.006)*ht(y-t-.01,.006)],palp:(h,y,S)=>[0,S===2?-.6:3.6*M(h,y),0],orb:(h,y,S)=>{let A=ht(h-e-.002,.019)*ht(y-(t-s-.012),.01);return S===2?[0,-.9,0]:[-.5*A,5.2*M(h,y)+3.4*A,1.9*A]},nas:(h,y,S)=>[0,(S===2?-1.8*f(h):0)+3*ht(h-.01,.007)*ht(y-1.407,.01)+2.4*ht(h-c*.6,.007)*ht(y-l-.004,.005),.8*ht(h-.008,.005)*ht(y-1.425,.008)],levL:(h,y,S,A)=>[A[0]*.4,A[1]*.95+1.4*ht(h-.016,.009)*ht(y-l-.012,.008),A[2]*.6],zygm:(h,y)=>[1.6*x(h,y,.007),2.6*ht(h-c*.75,.006)*ht(y-l-.002,.006),0],zyg:(h,y)=>{let S=ht(h-c,.0072+.18*c)*ht(y-l,.0085),A=ht(h-.034,.013)*ht(y-1.402,.011);return[5.6*S+.8*A,5.2*S-.3*ht(h,c*.55)*ht(y-l,.007)+2.6*A,-.6*S+1.5*A]},can:(h,y)=>{let S=x(h,y,.0065);return[.6*S,4.8*S,0]},bucc:(h,y)=>{let S=x(h,y,.0065);return[2.6*S,.3*S,-1.6*S]},dep:(h,y)=>{let S=x(h,y,.008);return[1*S,-5.8*S+1*ht(h,c*.55)*ht(y-l,.007),0]},depL:(h,y,S,A,T)=>[T[0]*.3,T[1]*.45,T[2]*.45],ment:(h,y)=>[0,2.8*ht(h,.013)*ht(y-l+.012,.008)+1.9*ht(h,c*.6)*ht(y-l+.001,.0045),1*ht(h,.01)*ht(y-l+.012,.007)],puck:(h,y)=>{let S=E(h,y);return[-h*1e3*.42*S,-(y-l)*1e3*.1*S,3*S]},ris:(h,y)=>{let S=x(h,y,.0085);return[5.4*S,-.4*S,-.8*S]},press:(h,y)=>{let S=E(h,y);return[-h*1e3*.05*S,-(y-l)*1e3*.42*S,-1*S]},part:(h,y,S,A,T)=>[0,A[1]*.26+T[1]*.2,T[2]*.2],jaw:(h,y,S,A,T)=>{let w=an(l-.004,l-.028,y)*(1-an(.04,.068,h));return[T[0]*.35+A[0]*.2,Math.min(T[1]*1.12,-7*w)+A[1]*.22,T[2]*.95-.9*w]},mass:(h,y)=>{let S=ht(h-.052,.01)*ht(y-l-.004,.013),A=E(h,y);return[1.1*S,-(y-l)*1e3*.25*A,.6*S]},puff:(h,y)=>{let S=ht(h-.036,.018)*ht(y-l-.007,.017);return[3.4*S,.4*S,3*S]}}}var Al=(i,e,t,n,s)=>Math.abs(i.getX(e)*255-t)+Math.abs(i.getY(e)*255-n)+Math.abs(i.getZ(e)*255-s)<9,Yr=(i,e,t,n)=>i.includes(e)?i.replaceAll(e,t):(console.warn("muscle/skin.js: \u898B\u3064\u304B\u3089\u306A\u3044\u6240",n),i);function tf(i){let e=[];i.root.traverse(ie=>{ie.isMesh&&ie.geometry.attributes.mb&&/uniform vec4 uMo/.test(ie.material.vertexShader||"")&&e.push(ie)});let t=e.find(ie=>/vec3 mime\(\)/.test(ie.material.vertexShader)&&!ie.material.transparent),n=t&&t.material.uniforms;if(!n||!n.uHead)return null;let s=n.uHead.value,r=n.uLo.value,a=n.uSz.value,o=n.uAtF.value,c=t.geometry.attributes,l=[],d=new Map,m=(ie,Le)=>{let N=ie.position.array,he=Le*3;return`${N[he]},${N[he+1]},${N[he+2]},${ie.glow.array[Le]},${ie.shade.array[he+1]}`},f=(ie,Le)=>{if(Math.round(ie.si.getX(Le))!==5||ie.sway.getX(Le)>.004)return-1;let N=Al(ie.shade,Le,240,176,164)?0:Al(ie.shade,Le,255,255,255)?1:Al(ie.shade,Le,220,211,220)?3:Al(ie.shade,Le,200,154,154)?4:-1;if(N<0)return-1;let he=(r.z+ie.position.getZ(Le)*a.z-wl)/s+wl,Fe=(r.y+ie.position.getY(Le)*a.y-bl)/s+bl;return he<-.045||Fe<1.335?-1:N===1&&Fe>1.468?2:N},v=ie=>{let Le=ie.position.count,N=new Float32Array(Le).fill(-1);for(let he=0;he<Le;he++){let Fe=f(ie,he);if(Fe<0)continue;let ke=m(ie,he),xe=d.get(ke);if(xe===void 0){xe=l.length,d.set(ke,xe);let st=Ye=>[Ye.getX(he)*Sl/s,Ye.getY(he)*Sl/s,Ye.getZ(he)*Sl/s];l.push({k:Fe,x:(r.x+ie.position.getX(he)*a.x)/s,y:(r.y+ie.position.getY(he)*a.y-bl)/s+bl,z:(r.z+ie.position.getZ(he)*a.z-wl)/s+wl,b:st(ie.mb),a:st(ie.ma),nz:ie.normal.getZ(he)})}N[he]=xe}return N},x=new Map;for(let ie of e)x.has(ie.geometry)||x.set(ie.geometry,v(ie.geometry.attributes));for(let[ie,Le]of x)ie.setAttribute("fid",new Rt(Le,1));let E=(ie,Le=()=>!0)=>l.filter(N=>N.k===ie&&N.x>.004&&Le(N)),M=(ie,Le)=>[Math.min(...ie.map(N=>N[Le])),Math.max(...ie.map(N=>N[Le]))],h=E(3),y=E(2),[S,A]=M(h,"x"),[T,w]=M(h,"y"),[p,b]=M(y,"x"),D=y.filter(ie=>ie.x<p+(b-p)*.7),u=E(0,ie=>Math.abs(ie.y-o.x)<.006&&Math.abs(ie.a[1])<.0022&&ie.a[0]>.0018),g=u.length?u.reduce((ie,Le)=>ie+Le.x,0)/u.length:.015,_={ex:(S+A)/2,ew:(A-S)/2,ey:(T+w)/2,eh:(w-T)/2,bi:p,bo:b,by:D.reduce((ie,Le)=>ie+Le.y,0)/D.length,mx:g,my:o.x+6e-4},R=Cx(_),I=l.filter(ie=>ie.k===0&&ie.z>-.02&&ie.nz>.15),C=(ie,Le)=>{let N=0,he=0;for(let Fe of I){let ke=(Fe.x-ie)**2+(Fe.y-Le)**2+9e-6,xe=1/(ke*ke);N+=xe*Fe.z,he+=xe}return N/he},P=.005,k=l.length,V=new Float32Array(k*vi*3),G=new Float32Array(k),q=new Uint8Array(k),$=new Float32Array(k*3),O=new Float32Array(k*3),B=new Float32Array(k),z=(n.uSeam.value.x||_.ey-.0116)-.0024;l.forEach((ie,Le)=>{let N=Math.abs(ie.x),he=ie.x<0?-1:1,Fe=an(-.045,-.005,ie.z),ke=ie.k===0||ie.k===4;q[Le]=he<0?1:0,G[Le]=.5*(1-an(0,.004,N));let xe=ke&&ie.a[1]>0?ie.a.map((se,Ee)=>se*(Ee?1:he)/Ni):[0,0,0],st=ke&&ie.a[1]<0?ie.a.map((se,Ee)=>se*(Ee?1:he)/Ni):[0,0,0];if(ke&&Math.abs(ie.a[1])<.0022)for(let se=0;se<3;se++)st[se]=ie.a[se]*(se?1:he)/Ni;let Ye=0,Ge=0;ie.z>.005&&ie.k!==3&&(Ye=Ft((C(N+P,ie.y)-C(N-P,ie.y))/(2*P),-1.4,1.4),Ge=Ft((C(N,ie.y+P)-C(N,ie.y-P))/(2*P),-1.2,1.2)),qr.forEach((se,Ee)=>{if(ie.k===3)return;let ye=Object.keys(je).find(oe=>je[oe]===se);if(ie.k===1&&ye!=="palp"&&ye!=="orb")return;let Be=R[ye](N,ie.y,ie.k,xe,st),K=(Le*vi+Ee)*3,Q=ie.k!==4&&!["jaw","depL","levL","part"].includes(ye);V[K]=Be[0]*Ni*Fe,V[K+1]=Be[1]*Ni*Fe,V[K+2]=(Be[2]*Ni+(Q?Ye*Be[0]*Ni+Ge*Be[1]*Ni:0))*Fe});let H=ie.b[1]<=0?$:O;for(let se=0;se<3;se++)H[Le*3+se]=ie.b[se];let L=(N-_.ex)/_.ew;B[Le]=ie.k===0||ie.k===1?Math.max(0,1-L*L*.9)*(ie.b[1]<-.001?Ft(-ie.b[1]/.012):ie.k===1?1:ie.y<z+.006?an(z-.014,z-.001,ie.y):0):0});let W=Math.ceil(k/Xr),J=new Float32Array(Xr*W*4),j=new Ei(J,Xr,W,vn,sn);j.magFilter=j.minFilter=At,j.needsUpdate=!0;let ee={uFmT:{value:j},uFmLid:{value:0},uFmArc:{value:new it},uFmGap:{value:new ne},uFmFur:{value:new qe},uFmSm:{value:new qe},uFmTear:{value:new ne},uFmIris:{value:new ne},uFmSee:{value:0},uFmHeat:{value:new lt("#ff5a3c")}},U=`attribute float fid;uniform highp sampler2D uFmT;uniform float uFmLid;vec4 mus4(){if(fid<0.)return vec4(0.);int i=int(fid+.5);return texelFetch(uFmT,ivec2(i%${Xr},i/${Xr}),0);}
`,ce="(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)",re="(uLo.x+position.x*uSz.x<0.?uFmLid:uMo.x)";for(let ie of e){let Le=ie.material,N=Le.vertexShader,he=Le.fragmentShader,Fe=/vec3 mime\(\)/.test(N),ke=ie===t||Fe&&ie.material.transparent;if(N=Yr(N,ce,"mus4().xyz","\u9854\u306E\u70B9"),Fe&&(N=N.replace(/vec3 mime\(\)\{/,`vec3 mime(){return vec3(0.);}
vec3 mimeOld(){`),N=Yr(N,"smoothstep(.021,.029,uMo.x)",`smoothstep(.021,.029,${re})`,"\u76EE\u306E\u7389"),N=N.replace(/float k=max\(uMo\.z,uMo\.y\)\/\.03/,"float k=uFmGap.y").replace(/vMo=vec3\(o\.x,k,[^;]*;/,"vMo=vec3(o.x,k,o.y-uFmGap.x+x2*uFmGap.z);"),N="uniform vec3 uFmGap;varying float vHot;"+N.replace(/void main\(\)\{/,"void main(){vHot=mus4().w;")),Le.vertexShader=U+N,ke){he=Yr(he,"vec3 b=t.rgb,","vec3 b=vGw>.1&&vGw<.14?wet(iris(t.rgb)):vGw>.04&&vGw<.055?wet(t.rgb):t.rgb,","\u77B3"),he=he.replace(/void main\(\)\{/,Ix(_)+"void main(){"),he=he.replace(/void main\(\)\{/,`float lidM(){return vH.x<0.?uFmLid:uMo.x;}
void main(){`);let xe=he.indexOf("void main(){");he=he.slice(0,xe)+he.slice(xe).replaceAll("uMo.x","lidM()"),he=Yr(he,"lidM()/.03)+.0010)discard","lidM()/.03)+.0010+(vH.x<0.?uFmArc.y:uFmArc.x)*max(0.,1.-u*u*.9))discard","\u307E\u3076\u305F\u306E\u7DDA"),he=Yr(he,"vec2 q=vec2(a-uChkS.x",Lx(_)+"vec2 q=vec2(a-uChkS.x","\u3057\u308F"),he="uniform float uFmLid,uFmSee;uniform vec2 uFmArc;uniform vec4 uFmFur,uFmSm;uniform vec3 uFmHeat,uFmTear,uFmIris;varying float vHot;"+he,he=he.replace(/gl_FragColor=vec4\(fogged\(clamp\(c,0\.,1\.\),vP\),1\.\);/,"if(uFmSee>.01&&eye<.5)c=mix(c,mix(c*uFmHeat*1.25,uFmHeat,.35),uFmSee*.62*smoothstep(.04,1.,vHot));$&")}else{let xe=he.indexOf("void main(){");he=he.slice(0,xe).replace("uniform vec4 uMo;","uniform vec4 uMo;uniform float uFmLid;")+he.slice(xe).replaceAll("uMo.x","(vH.x<0.?uFmLid:uMo.x)")}Le.fragmentShader=he,Object.assign(Le.uniforms,ee),Le.needsUpdate=!0}let Y=ie=>{let Le=0,N=9;return l.forEach((he,Fe)=>{if(he.k!==4&&he.k!==0||he.a[1]<.003||Math.abs(he.y-le)>.012||he.z<.055)return;let ke=he.y-le+Math.max(0,Math.abs(he.x-ie)-.0012)*6;ke<N&&(N=ke,Le=Fe)}),Le},le=o.x,Z=Y(0),ae=Y(g*.68),me=new Float32Array(vi*2),Me=qr.map(ie=>(ie===je.jaw||ie===je.part,1)),ve=[0,0],De={marks:_,points:k,V:ee,move(ie,Le={}){let N=Ft(Le.blink||0),he=Math.max(ie.L[je.jaw],ie.R[je.jaw]),Fe=[0,0],ke=[0,0],xe=[0,0];qr.forEach((K,Q)=>{me[Q]=ie.L[K]*Me[Q],me[Q+vi]=ie.R[K]*Me[Q]});for(let K=0;K<2;K++){let Q=K?ie.R:ie.L,oe=Q[je.orb],_e=Ft(Q[je.shut]+.3*oe+.17*Q[je.palp]+.1*Q[je.nas]+.1*Q[je.corr]-.12*Q[je.lev]),Re=_e+(1-_e)*an(.64,.8,_e),X=Ft(Math.max(Re,N+Re*(1-N)),0,1);ve[K]=X,ke[K]=X-.14*Q[je.lev]*(1-X)*(1-.6*oe),xe[K]=X,Fe[K]=oe*an(.35,1,X)*.0125*an(.3,.9,oe)}let st=1-.85*Ft(he*2.2);for(let K of[je.press,je.ment,je.puff]){let Q=qr.indexOf(K);me[Q]*=st,me[Q+vi]*=st}for(let K=0;K<k;K++){let Q=q[K],oe=Q*vi,_e=vi-oe,Re=G[K],X=K*4,de=0,Se=0,be=0,we=0;for(let He=0;He<vi;He++){let Ne=me[oe+He],Ve=me[_e+He];if(Ne<.003&&Ve<.003)continue;let rt=(K*vi+He)*3,Tt=Ne*(1-Re)+Ve*Re,dt=Ne*(1-Re)-Ve*Re,Gn=V[rt],ni=V[rt+1],ii=V[rt+2];de+=Gn*dt,Se+=ni*Tt,be+=ii*Tt,we+=(Math.abs(Gn)+Math.abs(ni)+Math.abs(ii))*Tt}Q&&(de=-de);let Ae=ke[Q],Ie=xe[Q],ue=K*3;de+=$[ue]*Ae+O[ue]*Ie,Se+=$[ue+1]*Ae+O[ue+1]*Ie+B[K]*Fe[Q],be+=$[ue+2]*Ae+O[ue+2]*Ie;let Ue=Le.see?we+Math.abs($[ue+1])*Math.abs(ke[Q]-N):0;J[X]=de*s,J[X+1]=Se*s,J[X+2]=be*s,J[X+3]=Ue/.005}j.needsUpdate=!0;let Ye=Math.max(ie.L[je.levL],ie.R[je.levL]),Ge=Math.max(ie.L[je.part],ie.R[je.part]),H=Ft(he*1.1+Ye*.8+Ge*.5+.5*Math.max(ie.L[je.depL],ie.R[je.depL]));n.uMo.value.set(ve[0]*.03,0,0,0),ee.uFmLid.value=ve[1]*.03,ee.uFmArc.value.set(Fe[0],Fe[1]);let L=l[Z].y+J[Z*4+1]/s,se=l[ae].y+J[ae*4+1]/s,Ee=l[Z].x,ye=l[ae].x+J[ae*4]/s,Be=Ft((L-se)/Math.max(2e-5,ye*ye-Ee*Ee),-40,40);ee.uFmGap.value.set(L-.0026*H+Be*Ee*Ee,H,Be),n.uOpen.value=an(.06,.26,H),n.uFace.value.set(0,0,0,0),ee.uFmFur.value.set(Ft((ie.L[je.corr]+ie.R[je.corr])/2),Ft((ie.L[je.nas]+ie.R[je.nas])/2),Ft((ie.L[je.ment]+ie.R[je.ment])/2)*st,0),ee.uFmSm.value.set(Ft(.7*ie.L[je.zyg]+.6*ie.L[je.levL]+.5*ie.L[je.bucc]),Ft(.7*ie.R[je.zyg]+.6*ie.R[je.levL]+.5*ie.R[je.bucc]),Ft(ie.L[je.orb]),Ft(ie.R[je.orb])),ee.uFmIris.value.set(Ft(Math.max(ie.L[Ze.pupL],ie.R[Ze.pupL])-Math.max(ie.L[Ze.pupS],ie.R[Ze.pupS]),-1,1),ie.L[Ze.glint],ie.L[Ze.dull]),ee.uFmTear.value.set(ie.L[Ze.tear],ie.R[Ze.tear],Le.t||0),ee.uFmSee.value=Le.see||0}},Ce=0,Te=n.uMark.value.z;return De.iris=ee.uFmIris.value,De.follow=(ie,Le={})=>{let N=n.uGaze.value,{L:he,R:Fe}=ie,ke=he[je.eyeX]-Fe[je.eyeX],xe=(he[je.eyeU]+Fe[je.eyeU])/2-(he[je.eyeD]+Fe[je.eyeD])/2;N.x=Ft(N.x/.0046+ke,-1,1)*.0046,N.y=Ft(N.y/.003+xe,-1,1)*.003,De.move(ie,{...Le,blink:Math.max(Le.blink||0,n.uMo.value.x/Sl)}),N.z=-.007*Ft(Math.max(ve[0],ve[1])*2-1),n.uMark.value.z!==Ce&&(Te=n.uMark.value.z),Ce=n.uMark.value.z=Te+.55*Math.max(he[Ze.blush],Fe[Ze.blush])},De}var Lx=i=>`{float z0=0.;vec2 g=vec2(a-.0062-(y-${(i.by-.004).toFixed(4)})*.16,y-${(i.by-.003).toFixed(4)});z0+=uFmFur.x*uFmFur.x*.75*gs(g.x,.00085)*smoothstep(.0085,.0035,abs(g.y));z0+=uFmFur.y*.5*gs(y-1.4440-a*.25,.0009)*smoothstep(.009,.004,a);z0+=uFmFur.y*.35*gs(y-1.4395-a*.25,.0009)*smoothstep(.008,.004,a);
float sm=x>0.?uFmSm.x:uFmSm.y,ob=x>0.?uFmSm.z:uFmSm.w,t=(1.4035-y)/.020,nx=.0165+.0100*t+.0035*t*t+.002*sm;z0+=sm*sm*.13*gs(a-nx,.0013)*smoothstep(-.05,.25,t)*smoothstep(1.05,.6,t);
float ue=(a-${i.ex.toFixed(4)})/${(i.ew*.8).toFixed(4)};z0+=ob*.24*(1.-.7*clamp(lidM()/.03,0.,1.))*gs(y-(${(i.ey-i.eh-.0045).toFixed(4)}+ob*.0035+ue*ue*.004),.0010)*smoothstep(1.,.5,abs(ue));z0+=uFmFur.z*uFmFur.z*.40*gs(y-(${(i.my-.0098).toFixed(4)}-x*x*14.),.0011)*smoothstep(.0085,.004,a);
b*=mix(vec3(1.),vec3(.80,.55,.52),clamp(z0,0.,.85));
float tr=x>0.?uFmTear.x:uFmTear.y;if(tr>.02){float lo=${(i.ey-i.eh-.0016).toFixed(4)}+ob*.002+ue*ue*.0035,run=clamp(tr*2.-1.,0.,1.),tx=a-${(i.ex+.004).toFixed(4)}+(y-lo)*.10+.0006*sin(y*420.),ph=fract(uFmTear.z*.55+(x>0.?0.:.43)),dy=lo-.004-ph*.047,wl=.0007+.0003*sin(y*700.);
float st=run*smoothstep(wl+.0004,wl-.0002,abs(tx))*step(y,lo)*smoothstep(lo-.052*run-.004,lo-.052*run,y),q=length(vec2(tx,(y-dy)*(y>dy?.55:1.))),dr=run*smoothstep(.0023,.0018,q)*smoothstep(1.,.85,ph);
b=mix(b,vec3(.90,.96,1.),max(st*.62,dr*.88));b=mix(b,vec3(1.),dr*smoothstep(.0009,.0005,length(vec2(tx+.0006,y-dy-.0007))));}}`,Ix=i=>`vec3 wet(vec3 b){float u=(abs(vH.x)-${i.ex.toFixed(4)})/${i.ew.toFixed(4)},lo=${(i.ey-.014).toFixed(4)}+u*u*.0060,tr=clamp(max(uFmTear.x,uFmTear.y)*2.,0.,1.);b=mix(b,vec3(1.,.80,.78),tr*.45*smoothstep(lo+.008,lo,vH.y));return mix(b,vec3(1.15),tr*smoothstep(.0017,.0007,abs(vH.y-lo-.0010-.0003*sin(uFmTear.z*3.+vH.x*300.))));}
vec3 iris(vec3 o){vec2 s=vec2(.0128,.0138),e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/s;float r=length(e),R=.39*(1.+uFmIris.x*(uFmIris.x>0.?.62:.52)),k=r<R?.39/R:(.39+(r-R)*(1.-.39)/(1.-R))/max(r,.001);vec2 d=e*(min(k,3.)-1.)*s*vec2(vH.x<0.?-1.:1.,1.),hx=dFdx(vH.xy),hy=dFdy(vH.xy);float de=hx.x*hy.y-hx.y*hy.x,te=max(uFmTear.x,uFmTear.y);
vec3 b=o;if(r<1.&&abs(uFmIris.x)>.01&&abs(de)>1e-14){vec2 q=vec2(d.x*hy.y-d.y*hy.x,hx.x*d.y-hx.y*d.x)/de;b=texture2D(map,vU+q.x*dFdx(vU)+q.y*dFdy(vU)).rgb;float w=smoothstep(.70,.85,min(o.r,min(o.g,o.b))),w2=smoothstep(.70,.85,min(b.r,min(b.g,b.b)));b=mix(b,o,max(w,w2));if(w2>w)b=mix(b,o,.6);}
float lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.55,.85,min(b.r,min(b.g,b.b)));b=mix(b,vec3(.30,.24,.25)+b*.12,uFmIris.z*wh*.85);b=mix(b,vec3(lu)*.72,uFmIris.z*.45);
vec2 p=vec2(vH.x<0.?-e.x:e.x,e.y);float g=max(uFmIris.y,te*.8),wv=te*.05*sin(uFmTear.z*7.+p.x*9.);b+=g*vec3(.34,.27,.20)*smoothstep(.95,.55,r)*smoothstep(.05,-.75,e.y+wv);
float sp=smoothstep(.17,.12,length((p-vec2(-.42,-.42+wv))*vec2(1.,1.15)))+smoothstep(.10,.06,length(p-vec2(.10,-.62-wv)));b=mix(b,vec3(1.),clamp(sp,0.,1.)*g);return b;}
`;var bh={calm:{name:"\u3075\u3064\u3046",use:"\u529B\u3092\u629C\u3044\u305F\u9854",a:{}},smile:{name:"\u307B\u307B\u3048\u3080",use:"\u3046\u308C\u3057\u3044\u6642\u306E\u3001\u9759\u304B\u306A\u7B11\u3044",a:{orb:.5,zyg:.7,frontL:.15,part:.1,glint:.3},t:{zyg:.1},hold:2.4},laugh:{name:"\u7B11\u3046",use:"\u58F0\u3092\u51FA\u3057\u3066\u7B11\u3046",a:{orb:1,shut:.75,zyg:1,jaw:.75,levL:.45,frontL:.45,neckU:.25,trap:.2,rib:.6,glint:.3},t:{zyg:.05,jaw:.12,shut:.22,neckU:.2},hold:2.2,shake:.1},polite:{name:"\u4F5C\u308A\u7B11\u3044",use:"\u76EE\u304C\u7B11\u3063\u3066\u3044\u306A\u3044",a:{zyg:.72,ris:.22,bucc:.12,lev:.05,dull:.45},on:.7,off:.4,hold:3.6},relief:{name:"\u307B\u3063\u3068\u3059\u308B",use:"\u529B\u304C\u629C\u3051\u308B",a:{frontM:.42,shut:.55,orb:.35,zyg:.42,part:.55,neckU:.2,out:.9,pupL:.2},t:{shut:.1,zyg:.45,part:.25},on:1.5,hold:2.4},shy:{name:"\u3066\u308C\u308B",use:"\u76EE\u3092\u305D\u3089\u3057\u3066\u304B\u3089\u3001\u7B11\u3044\u3092\u304A\u3055\u3048\u308B",a:{eyeD:.75,eyeX:[.7,0],orb:.4,zyg:.62,press:.45,ment:.2,frontM:.35,neckD:.5,neckX:[.55,0],blush:1,pupL:.4,glint:.4},t:{eyeD:0,eyeX:0,press:.55,zyg:.95,orb:.95,neckX:1.1,neckD:.9,blush:.6},hold:3.2},startle:{name:"\u304A\u3069\u308D\u304F",use:"\u3073\u3063\u304F\u308A\u3057\u305F\u6642",a:{frontM:.95,frontL:1,lev:1,jaw:.72,part:.4,neckU:.12,trap:.25,dia:.8,pupS:.75},t:{jaw:.08},on:.4,hold:1},joy:{name:"\u3046\u308C\u3057\u304F\u3066\u304A\u3069\u308D\u304F",use:"\u304A\u304F\u308A\u7269\u3092\u3082\u3089\u3063\u305F\u6642",a:{frontM:.7,frontL:.95,lev:.65,orb:.38,zyg:.95,jaw:.6,levL:.35,dia:.6,blush:.4,pupL:.6,glint:1},t:{orb:.35,zyg:.22,jaw:.15},on:.6,hold:2},sad:{name:"\u3055\u3073\u3057\u3044",use:"\u5225\u308C\u306E\u3042\u3068",a:{frontM:1,corr:.5,shut:.24,dep:1,ment:.45,eyeD:.5,neckD:.45,pecm:.3,dull:.5},t:{dep:.3,neckD:.5},on:1.3,hold:3.2},tears:{name:"\u306A\u307F\u3060\u3092\u3053\u3089\u3048\u308B",use:"\u304F\u3061\u3073\u308B\u3092\u7D50\u3093\u3067\u3001\u304C\u307E\u3093\u3059\u308B",a:{frontM:1,corr:.75,palp:.55,dep:.65,ment:.95,press:.65,zygm:.3,neckD:.2,trap:.25,tear:.5},t:{ment:.25,press:.35,tear:.5},shake:.12,hold:3},cry:{name:"\u6CE3\u304F",use:"\u3053\u3089\u3048\u304D\u308C\u306A\u304F\u306A\u3063\u305F\u6642",a:{frontM:1,corr:.8,palp:.6,shut:.25,dep:.8,ment:.6,zygm:.6,ris:.35,jaw:.22,part:.4,neckD:.35,trap:.4,rib:.7,blush:.5,tear:1,glint:.3},t:{jaw:.4,part:.4,tear:.7},shake:.14,hold:4},worry:{name:"\u5FC3\u914D\u3059\u308B",use:"\u3060\u3044\u3058\u3087\u3046\u3076\u304B\u306A",a:{frontM:.85,corr:.55,lev:.2,part:.35,bucc:.2,neckF:.3,neckZ:[.25,0]},hold:2.6},fear:{name:"\u3053\u308F\u3044",use:"\u6025\u306B\u6697\u304F\u306A\u3063\u305F\u6642",a:{frontM:.9,frontL:.55,corr:.6,lev:.95,ris:.75,part:.5,jaw:.12,trap:.7,dia:.7,neckU:.1,pupS:.6,dull:.3},t:{ris:.15},on:.5,shake:.1,hold:2},angry:{name:"\u6012\u308B",use:"\u304C\u307E\u3093\u3067\u304D\u306A\u3044\u6642",a:{corr:1,proc:.85,lev:.15,palp:.75,press:.6,dep:.9,mass:.6,nas:.15,neckD:.12,pupS:.45},t:{press:.15},hold:2.6},sulk:{name:"\u3080\u304F\u308C\u308B",use:"\u3059\u306D\u3066\u3001\u6A2A\u3092\u5411\u304F",a:{corr:.55,frontL:.15,palp:.35,puck:.6,ment:.45,puff:.8,eyeX:[0,.9],neckX:[0,.35]},t:{puff:.3,puck:.2,eyeX:.1},hold:3},yuck:{name:"\u3044\u3084\u304C\u308B",use:"\u306B\u304C\u3044\u7269\u3092\u98DF\u3079\u305F\u6642",a:{nas:1,corr:.65,palp:.7,levL:.42,dep:.45,ment:.3,neckU:.12,neckX:[.2,0]},on:.7,hold:1.8},pain:{name:"\u75DB\u3044",use:"\u8DB3\u3092\u3072\u306D\u3063\u305F\u6642",a:{corr:.95,orb:.7,palp:.8,shut:.55,nas:.6,levL:.45,ris:.55,mass:.6,trap:.4},on:.5,hold:1.6},glare:{name:"\u307E\u3076\u3057\u3044",use:"\u65E5\u3056\u3057\u306B\u76EE\u3092\u7D30\u3081\u308B",a:{corr:.55,palp:.95,orb:.55,nas:.25,levL:.12,neckD:.2,pupS:.9},on:.5,hold:2.4},tired:{name:"\u3064\u304B\u308C\u305F",use:"\u9577\u304F\u8D70\u3063\u305F\u3042\u3068",a:{frontM:.4,shut:.42,part:.7,jaw:.24,dep:.2,neckD:.4,rib:1,pecm:.4,dull:.6},on:1.6,hold:3.4},sleepy:{name:"\u306D\u3080\u3044",use:"\u307E\u3076\u305F\u304C\u91CD\u3044",a:{shut:.68,frontL:.4,frontM:.25,part:.3,neckD:.35,neckZ:[0,.4],dull:.4},on:2,hold:3.4},focus:{name:"\u96C6\u4E2D\u3059\u308B",use:"\u7D30\u304B\u3044\u7269\u3092\u898B\u308B",a:{corr:.42,palp:.42,press:.35,neckF:.4,neckD:.12,pupS:.25},hold:3},effort:{name:"\u529B\u3092\u51FA\u3059",use:"\u5742\u3092\u304B\u3051\u4E0A\u304C\u308B",a:{corr:.95,proc:.6,palp:.6,orb:.3,mass:1,levL:.42,ris:.55,depL:.45,trap:.35,rib:.8},on:.7,shake:.1,hold:2.4},think:{name:"\u8003\u3048\u308B",use:"\u601D\u3044\u51FA\u305D\u3046\u3068\u3059\u308B",a:{eyeU:.7,eyeX:[0,.7],frontL:[.65,.1],corr:[0,.4],puck:.35,bucc:[.35,0],neckZ:[.35,0],dull:.15},t:{puck:.3},hold:3},trouble:{name:"\u3053\u307E\u3063\u3066\u7B11\u3046",use:"\u307E\u3086\u306F\u4E0B\u304C\u308A\u3001\u53E3\u306F\u7B11\u3046",a:{frontM:.95,corr:.3,orb:.3,zyg:.55,bucc:.3,part:.2,neckZ:[0,.3]},t:{zyg:.3},hold:2.6}},H2=Object.keys(bh);var Px=["sense","force","speed","settle","move","people","fresh"],Tl=(...i)=>Object.fromEntries(Px.map((e,t)=>[e,i[t]])),nf=["smile","laugh","polite","relief","joy","trouble"],Dx=["sad","tears","worry","angry","pain"],Fx={nagi:{name:"\u30CD\u30BB\u30DE",gain:.72,temper:Tl(.85,.3,.15,.2,.35,.3,.45),rest:{zyg:.1},mul:{jaw:.6,levL:.6},wait:{lev:.45,frontL:.12},say:["\u9854\u306B\u51FA\u308B\u306E\u304C\u3001\u304A\u305D\u3044","\u51FA\u308B\u524D\u306B\u3001\u76EE\u3060\u3051\u304C\u5C11\u3057\u958B\u304F","\u7B11\u3063\u3066\u3082\u3001\u53E3\u306F\u3042\u307E\u308A\u3042\u3051\u306A\u3044","\u6D88\u3048\u308B\u306E\u3082\u3001\u3086\u3063\u304F\u308A"],hurt:{first:{},then:{sad:.5,knit:.2},wait:6}},ren:{name:"\u30D3\u30E2\u30CA",gain:1.25,temper:Tl(.55,.9,.9,.85,.9,.9,.9),rest:{zyg:.28,orb:.08,frontL:.08},mul:{jaw:1.15},after:{on:nf,s:.7,a:{eyeX:[0,.8],lev:.25,frontM:.35}},say:["\u3059\u3050\u306B\u3001\u5927\u304D\u304F\u51FA\u308B","\u53E3\u304C\u5927\u304D\u304F\u3042\u304F","\u7B11\u3063\u305F\u3042\u3068\u3001\u76F8\u624B\u3092\u3061\u3089\u3063\u3068\u898B\u308B","\u50B7\u3064\u304F\u3068\u3001\u5148\u306B\u7B11\u3046"],hurt:{first:{smile:.8},then:{sad:.35},wait:1.2}},kaya:{name:"\u30AB\u30D4\u30DE",gain:.8,temper:Tl(.6,.15,.6,.25,.75,.5,.2),rest:{press:.12},mul:{jaw:.3,levL:.3,part:.5},side:{zyg:[1.35,.55]},add:[{on:nf,a:{press:.35,ment:.1}},{on:Dx,a:{press:.4,ment:.15,eyeX:[0,.75],neckX:[0,.35]},late:.35}],say:["\u5C0F\u3055\u304F\u3057\u304B\u51FA\u306A\u3044","\u53E3\u3092\u3080\u3059\u3093\u3067\u3001\u304A\u3055\u3048\u308B","\u7B11\u3046\u6642\u306F\u3001\u7247\u304C\u308F\u3060\u3051\u4E0A\u304C\u308B","\u3064\u3089\u3044\u6642\u306F\u3001\u76EE\u3092\u305D\u3089\u3059"],hurt:{first:{smile:.25},then:{knit:.35,sad:.3},wait:2.5}}},sf={name:"",temper:Tl(.5,.5,.5,.5,.5,.5,.5),rest:{},say:[],hurt:{first:{},then:{sad:.4},wait:1}},ki={smile:{zyg:.95,orb:.55},sad:{frontM:1,corr:.35,dep:.85,ment:.3,eyeD:.6,neckD:.6},knit:{corr:1,proc:.3},brow:{frontL:1,frontM:.8}},rf={A:{name:"\u3072\u304B\u3048\u3081",k:.6,top:1},B:{name:"\u81EA\u7136",k:1,top:1},C:{name:"\u5927\u304D\u3081",k:1.45,top:1.3}};function af(i,e,t="B",n=!1){let s=n?sf:{...sf,...Fx[i]},r=e||s.temper,a=(l,d,m)=>l+(d-l)*m,o=rf[t]||rf.B,c=(n?1:s.gain??.35+.9*r.force)*o.k;return{...s,id:i,temper:r,level:t,top:o.top,k:o.k,gain:c,eyes:1-(1-c)*.55,late:.1+1.05*Math.pow(1-r.speed,1.5),rise:.35+.5*(1-r.speed),fall:.4+2*Math.pow(1-r.settle,1.5),stay:1.2*(1-r.settle),left:.25*(1-r.settle),nod:a(.6,1.25,r.move)}}var rs=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),of=i=>Array.isArray(i)?i:[i,i],Bx=new Set(["frontM","frontL","corr","proc","lev","palp","orb","shut"]),Nx=new Set(["startle","pain","glare","effort","yuck","fear"]),kx=new Set([Ze.eyeX,Ze.eyeU,Ze.eyeD,Ze.pupL,Ze.pupS]),Ux=new Set([Ze.neckX,Ze.neckZ,Ze.neckD,Ze.neckU,Ze.neckF,Ze.blush,Ze.tear]),lf=Mh.map(i=>i.no),Ox=new Set(["tear","pupL","pupS","glint","dull"]),zx=new Set([Ze.shut,Ze.palp,Ze.orb,Ze.press,Ze.puck,Ze.lev,Ze.blush,Ze.tear,Ze.pupL,Ze.pupS,Ze.glint,Ze.dull]);function cf(i,{temper:e,level:t="B",plain:n=!1}={}){let s=af(i,e,t,n),r=T=>T<24&&!zx.has(T)?s.top:1,a=ss(),o=ss(),c=ss(),l=ss(),d=new Float32Array(qs).fill(.5),m=[],f=0,v=null,x="calm",E=(T,w,p,b)=>{for(let D in w){let u=Ze[D],[g,_]=of(w[D]),R=s.side&&!b&&s.side[D]||[1,1],I=p*(b||!s.mul?1:s.mul[D]??1);T.L[u]=Math.max(T.L[u],rs(g*I*R[0],0,r(u))),T.R[u]=Math.max(T.R[u],rs(_*I*R[1],0,r(u)))}},M=(T,w)=>(Ze[T]>=24&&Ze[T]<40?Math.min(1,.6+.4*s.gain):Ox.has(T)?1:Bx.has(T)?s.eyes:s.gain)*w;function h(T,w=1,p={}){let b=bh[T];if(!b)return;let D=Nx.has(T)?.3:1,u=p.late??s.late*D,g=(s.add||[]).filter(I=>I.on.includes(T)),_=p.hold??(b.hold||2.4)+s.stay;if(x=T,m=[],!Object.keys(b.a).length)return;let R={};for(let I in b.a)R[I]=of(b.a[I]).map(C=>C*M(I,w));s.wait&&u>.4&&m.push({t0:f,from:0,end:u+.15,a:s.wait,d:{},on:.5,off:.5,raw:1}),m.push({t0:f,from:u,end:u+_,a:R,d:b.t||{},on:b.on||1,off:b.off||1,left:s.left,shake:b.shake||0,beat:T==="laugh"});for(let I of g)m.push({t0:f,from:u+(I.late||.1),end:u+_,a:I.a,d:{},on:1,off:1,raw:1});s.after&&s.after.on.includes(T)&&m.push({t0:f,from:u+_+.1,end:u+_+.1+s.after.s,a:s.after.a,d:{},on:.4,off:.7,raw:1})}function y(){let T=g=>{let _={};for(let R in g)for(let I in ki[R])_[I]=Math.max(_[I]||0,Math.min(1,ki[R][I]*g[R]*1.25*Math.sqrt(s.k)));return _},w=s.hurt,p=T(w.first),b=T(w.then),D=w.wait;x="hurt",m=[],s.wait&&m.push({t0:f,from:0,end:.9,a:s.wait,d:{},on:.5,off:1,raw:1}),Object.keys(p).length&&m.push({t0:f,from:.12,end:D+.1,a:p,d:{},on:.7,off:.6,raw:1}),m.push({t0:f,from:D,end:D+3+s.stay,a:b,d:{},on:1.4,off:1.2,left:s.left,raw:1});let u=(s.add||[]).find(g=>g.on.includes("sad"));u&&m.push({t0:f,from:D+.2,end:D+3+s.stay,a:u.a,d:{},on:1,off:1,raw:1})}function S(T){f+=T;for(let p of lf)l.L[p]=l.R[p]=0,d[p]=s.fall;let w=m.some(p=>f-p.t0>p.from&&f-p.t0<p.end&&!p.a.zyg&&(p.a.corr||p.a.dep||p.a.frontM||p.a.jaw||p.a.puck));E(l,s.rest,w?.1:1,1),v=null;for(let p of m){let b=f-p.t0;if(b<p.from)continue;let D=b>p.end;if(D&&!p.left){for(let g in p.a)d[Ze[g]]=Math.min(d[Ze[g]],s.fall*p.off);continue}let u=D?p.left*Math.exp(-(b-p.end)/3):1;for(let g in p.a)b<p.from+(p.d[g]||0)*(.6+s.rise*.6)||(E(l,{[g]:p.a[g]},u,p.raw),d[Ze[g]]=D?s.fall*p.off:s.rise*p.on);!D&&p.shake&&(v=p)}for(let p of lf)for(let b of["L","R"]){let D=kx.has(p)?.09:Ux.has(p)?Math.max(.7,d[p]*1.2):d[p]*(b==="R"?1.04:1),u=4.7/D,g=c[b][p]-l[b][p],_=o[b][p]+u*g,R=Math.exp(-u*T);c[b][p]=l[b][p]+(g+_*T)*R,o[b][p]=(o[b][p]-u*_*T)*R,a[b][p]=rs(c[b][p]*(p>=24?1:b==="L"?1.03:.97),0,r(p))}if(v){let p=v.beat,b=v.shake*(p?1.6:1);for(let D of["L","R"]){let u=p?Math.max(0,Math.sin(f*27)):Math.sin(f*57)*.6+Math.sin(f*83+1)*.4;if(p)a[D][Ze.jaw]*=1-b*u,a[D][Ze.trap]=rs(a[D][Ze.trap]*(1+2.5*b*u));else for(let g of[Ze.ment,Ze.press,Ze.ris,Ze.frontM,Ze.palp,Ze.mass])a[D][g]=rs(a[D][g]*(1+b*u))}}return a}return{A:a,W:s,play:h,hurt:y,step:S,pose:(T=[0,0])=>({at:[rs(T[0]+(a.L[Ze.neckX]-a.R[Ze.neckX])*.8,-.95,.95),rs(T[1]+(a.L[Ze.neckU]-a.L[Ze.neckD])*.5,-.4,.4)],feel:{shrug:(a.L[Ze.trap]+a.R[Ze.trap])/2,tire:Math.max(a.L[Ze.rib],.4*a.L[Ze.out])}}),rest:()=>{m=[],x="calm"},get now(){return x},get t(){return f}}}var hf=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Hx=new Set(["frontM","frontL","corr","proc","palp","orb","shut"]),uf={knit:ki.knit,brow:ki.brow,sad:ki.sad,squint:{palp:.95,corr:.35,orb:.35},tire:{frontM:.25,shut:.12,part:.45}};function ff(i,e){let t=tf(i);if(!t)return null;let n=cf(e),s=n.W,r=ss(),a=!1,o=(l,d)=>{for(let m in l){let f=Ze[m],v=l[m]*d*(Hx.has(m)?s.eyes:s.gain)*((s.mul&&s.mul[m])??1),x=s.side&&s.side[m]||[1,1];r.L[f]=Math.max(r.L[f],hf(v*x[0])),r.R[f]=Math.max(r.R[f],hf(v*x[1]))}},c=(l,d)=>{let m=Ze[l];r.L[m]=Math.max(r.L[m],d),r.R[m]=Math.max(r.R[m],d)};return{d:n,f:t,play:n.play,hurt:n.hurt,body(l,d,m){let f=n.pose(d||[0,0]),v=Math.abs(f.at[0]-(d?d[0]:0))+Math.abs(f.at[1]-(d?d[1]:0));return{look:d||v>.02?f.at:null,feel:{...l,shrug:Math.max(l&&l.shrug||0,f.feel.shrug,m?.45*m.shoulder:0),tire:Math.max(l&&l.tire||0,f.feel.tire)}}},step(l,d,m){m.joy&&!a&&n.play("joy"),a=!!m.joy,n.step(Math.min(l,.1));for(let v=0;v<qs;v++)r.L[v]=n.A.L[v],r.R[v]=n.A.R[v];o(ki.smile,m.smile*(1-.8*d.sad));for(let v in uf)d[v]>.01&&o(uf[v],d[v]);let f=m.body;f&&(c("part",.75*f.mouth),c("jaw",.3*f.mouth),c("blush",.8*f.flush)),t.follow(r,{t:m.t})}}}var Fw=Sn(df()),Bw=Sn(pf());var mf={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},gf={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},vf={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var xf={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},yf=(i,e)=>{let t={H:e.H};for(let n in xf[i])t[n]=+(xf[i][n]*(e[n]||1)).toFixed(4);return t};var Gx=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],Vx=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],wh=i=>Gx.includes(i)?"m":Vx.includes(i)?"f":"";var _f={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:1.03,nk:1.06},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},Cl=Object.fromEntries(Object.keys(_f).map(i=>[i,yf(wh(i),_f[i])])),Mf={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:.96,muU:1.02,muL:1.46,fat:.95,low:.05},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:1,muU:.9,muL:1.08,fat:.84,low:-.15},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.96,muU:1.14,muL:1.08,fat:.9,low:0},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.95,frame:1,muU:1.48,muL:1.32,fat:.62,low:-.25},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.97,frame:1.08,muU:1.16,muL:1.14,fat:.58,low:-.4},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.99,frame:1,muU:1.5,muL:1.06,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},Sh={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},bf={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},wf={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Sf={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Af={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},Tf={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},on={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},ti=(i,e,t)=>({tL:[i,-1,.01],sL:[e,-1,-.07],dL:[t,0,.98],eL:[t,0,.98],tR:[-i,-1,.01],sR:[-e,-1,-.07],dR:[-t,0,.98],eR:[-t,0,.98]}),Ll={taku:{...on,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...ti(.13,.1,.26)},sou:{...on,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...ti(.09,.06,.2)},kai:{...on,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...ti(.13,.1,.24)},nagi:{...on,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...on,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...on,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...on,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...on,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...ti(.09,.06,.2)},mio:{...on,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...ti(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...on,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...ti(.1,.07,.2)},tomo:{...on,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...ti(.08,.05,.22)},shino:{...on,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...ti(.05,.03,.16)},ritsu:{...on,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...ti(.08,.05,.16)},maki:{...on,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...ti(.14,.11,.26)}},Ah={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},Qs={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.845,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var js=Math.PI*2;var Ef=(i,e)=>i.map((t,n)=>t-e[n]),Wx=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],Th=i=>{let e=Math.hypot(...i)||1;return i.map(t=>t/e)},Rf=240,Il=44,Xx=[.13,.14,.17],Yx=[.62,.65,.7];function Cf(i,e,t,n,s,r){r&&(s=n,n=Xx);let a=r?.64:1,o=r?Yx:n,c=r?.16:.55,l=(f,v,x,E)=>i.line(f,v,E||n,(x||1)*a),d=e.dir([1,0,0]),m=(f,v)=>f.map((x,E)=>x+d[E]*v);for(let f of[e.rear,e.front]){let v=e.dir([0,1,0]),x=e.dir([0,0,1]),E=(M,h,y)=>f.map((S,A)=>S+(v[A]*Math.cos(M)+x[A]*Math.sin(M))*h+d[A]*y);for(let M=0;M<Il;M++){let h=M/Il*js,y=(M+1)/Il*js;l(E(h,e.radius,0),E(y,e.radius,0),1.7),M%2===0&&l(E(h,e.radius-.045,0),E(y+js/Il,e.radius-.045,0),.7,o)}for(let M=0;M<10;M++){let h=e.spin+M/10*js,y=M%2?.03:-.03;l(E(h,.02,y),E(h,e.radius-.045,0),c,o)}}for(let[f,v]of[[e.bb,e.seatTop],[e.seatTop,e.headTop],[e.bb,e.headLow],[e.headTop,e.headLow]])l(f,v,2.4,s);l(e.seatTop,e.tail.map((f,v)=>(f+e.nose[v])/2),1.6);for(let f of[.045,-.045])l(m(e.bb,f*.7),m(e.rear,f),1.2,s),l(m(e.seatTop,f*.4),m(e.rear,f),1.2,s),l(m(e.headLow,f*.8),m(e.front,f),1.4,s);i.poly([e.nose,e.tailL,e.tail,e.tailR],n,!0,r?2:1.5),l(e.headTop,e.stem,1.8),l(e.barL,e.barR,1.7);for(let f of["L","R"])l(e["bar"+f],e["hood"+f],1.9),l(e["hood"+f],e["lever"+f],1.9),l(e["lever"+f],e["drop1"+f],1.2),l(e["drop1"+f],e["drop2"+f],1.7),l(e.stem,e["pad"+f],.9),l(e["pad"+f],e["aero"+f],1.3),l(e["aero"+f],e["tip"+f],1.3);{let f=Th(Ef(e.armL,e.armR)),v=Th(Wx(d,f)),x=.082,E=m(e.bb,-.05);for(let M=0;M<16;M++){let h=y=>E.map((S,A)=>{let T=Th(Ef(f,d.map(w=>w*f.reduce((p,b,D)=>p+b*d[D],0))));return S+(T[A]*Math.cos(y)+v[A]*Math.sin(y))*x});l(h(M/16*js),h((M+1)/16*js),1)}l(E,m(e.rear,-.05),.6)}for(let f of["L","R"])l(e["bb"+f],e["arm"+f],2),l(e["arm"+f],e["pedal"+f],2.2);l(e.bbL,e.bbR,1.6)}var Ui=Math.PI/180,qx=(i,e,t)=>Math.max(e,Math.min(t,i)),Gt=(i,e,t)=>i+(e-i)*t,Qx=i=>(i=qx(i,0,1),i*i*(3-2*i)),zn=i=>{let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},Js=i=>[0,Math.cos(i*Ui),Math.sin(i*Ui)];function Lf(i,e){let t=78*i,n=34*i,s={w:.5,hy:0,amp:1,roll:0,pt:0,tw:0,pdrop:0,sp:Js(4+40*i),ch:Js(2+34*i),hd:Js(2+8*i),br:.1};for(let[r,a]of[["L",1],["R",-1]])s["t"+r]=zn([.09*a,-Math.cos(t*Ui),Math.sin(t*Ui)]),s["s"+r]=zn([.02*a,-Math.cos(n*Ui),-Math.sin(n*Ui)]),s["d"+r]=s["e"+r]=[0,0,1],s["p"+r]=0,s["y"+r]=0,s["a"+r]=zn([a*.3,-.9,-.75*i*e]),s["f"+r]=zn([a*.05,e>0?-.8:-.25,e>0?.1:.9]),s["g"+r]=0;return s}function If(i){let e=Qr(2.5,0);for(let[t,n]of[["L",1],["R",-1]])e["a"+t]=zn([n*.25,Gt(.55,-.75,i),Gt(.8,.3,i)]),e["f"+t]=zn([-n*.05,Gt(.35,-.9,i),Gt(.9,.35,i)]);return e}function Qr(i,e){let t=Qx((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:Js(Gt(3,9,t)),ch:Js(Gt(1,7,t)),hd:Js(Gt(10,-3,t)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*Ui),Math.sin(o*Ui)],r={L:[Gt(24,74,t),Gt(30,86,t)],R:[Gt(6,-24,t),Gt(26,40,t)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],d=s(o,c-l+72-20*t);n["t"+a]=zn(s(o,c)),n["s"+a]=zn(s(o,c-l)),n["d"+a]=n["e"+a]=zn(d),n["p"+a]=0,n["y"+a]=0;let m=Math.sin(e*9+o)*.06*(1-t);n["a"+a]=zn([o*Gt(.85,.42,t),Gt(.12,-.75,t)+m,o>0?Gt(0,-.5,t):Gt(.1,.6,t)]),n["f"+a]=zn([o*Gt(.7,.05,t),Gt(.3,-.05,t),Gt(.35,.9,t)]),n["g"+a]=0}return n}var Pf={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var as=Pf.scooter,Df=as.half[1],Ff=Math.PI/180,Eh=i=>[0,Math.cos(i*Ff),Math.sin(i*Ff)];function Bf(i,e,t){let{L:n}=i,s=1/e,r=[as.seat[0]*s,(as.seat[1]+Df)*s,as.seat[2]*s],a=i.clamp((t.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:Eh(9+4*a),ch:Eh(16+5*a),hd:Eh(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let d=[l*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[m,f]=i.reach(i.hip(o,l),d,n.thigh,n.shin,[l*.1,1,.9]),v=i.norm([l*.12,.02,1]);o["t"+c]=m,o["s"+c]=f,o["d"+c]=o["e"+c]=v,o["p"+c]=0,o["y"+c]=l*.12;let x=[l*as.hands[0]*s-r[0],(as.hands[1]+Df)*s-r[1],as.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=i.arm(o,l,x,[l*.7,-1,-.2])}return o.lo=-r[1],i.place(o,i.frame({size:1,off:r,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}function Nf(i,e,t){let{L:n}=i,s=t.ride,r=i.ss((t.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),d={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(t.bank||0)*.6,1,o+.03+.05*r]),ch:i.norm([c*.6-(t.bank||0)*.8,1,o*.7+.02+.04*r]),hd:i.norm([a-(t.bank||0),1,.05])},m=[c*.8,n.ank+n.thigh+n.shin+.03-l,o*.8+.01];for(let[v,x]of[["L",1],["R",-1]]){let E=[x*(.1+.04*r)-m[0],n.ank-m[1],(x>0?.05+.06*r:-.03-.07*r)-m[2]],[M,h]=i.reach(i.hip(d,x),E,n.thigh,n.shin,[x*.25,0,1]),y=i.norm([x*.28,0,1]);d["t"+v]=M,d["s"+v]=h,d["d"+v]=d["e"+v]=y,d["p"+v]=0,d["y"+v]=x*.28;let S=.2+.2*r+x*c*1.5;d["a"+v]=i.norm([x*S,-1,-.06-o]),d["f"+v]=i.norm([x*(S*.7),-1,.22+.2*r-o])}let f=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return d.lo=-m[1],i.place(f>.01?i.blend(d,{...Qr(1.5,s.t),lo:d.lo},f*.8):d,i.frame({size:1,off:m,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}var uw=Math.PI*2,kf=(i,e,t)=>i+(e-i)*t,Of=(i,e,t)=>Math.max(e,Math.min(t,i)),Pl=i=>(i=Of(i,0,1),i*i*(3-2*i)),jx={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},Jx={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},Uf=["squint","knit","brow","sad","smile","shrug","tire"];function zf(i,e){let t={...Jx,...jx[i]},n=(e||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(Uf.map(M=>[M,0]))},a=0,o=0,c=1,l=1.5,d=-1,m=0,f=0,v=0,x=0,E=4;return r.step=(M,h,y,S=0,A=null)=>{if(h=h||{},(c-=M)<0){let u=s()<.45,g=t.wide*(1-.8*S);a=u?0:(s()-.5)*1*g,o=u?0:(s()-.55)*.35*g,c=t.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&d<0&&(d=0)}let T=y?y[0]:a,w=y?y[1]:o,p=1-Math.exp(-M/.035),b=1-Math.exp(-M/.32);r.x+=(T-r.x)*p,r.y+=(w-r.y)*p,r.hx+=(T*.55-r.hx)*b,r.hy+=(w*.5-r.hy)*b,d<0&&(l-=M)<0&&(d=0,m=s()<.18?1:0,l=t.blink*(.4+1.2*s())),d>=0&&(d+=M,r.blink=d<.07?Pl(d/.07):d<.1?1:1-Pl((d-.1)/.15),d>.27&&(r.blink=0,d=m?-0:-1,m&&(m=0,d=0))),(E-=M)<0&&(x=s()<.5?0:.35+.5*s(),E=3+4*s()),v+=(x-v)*(1-Math.exp(-M/.7));for(let u of Uf){let g=u==="squint"||u==="shrug"?.12:u==="smile"||u==="sad"?t.late:.3;r.f[u]+=((h[u]||0)-r.f[u])*(1-Math.exp(-M/g))}f=(f+M*kf(t.breath,38,r.f.tire)/60)%1;let D=f<.4?Pl(f/.4):1-Pl((f-.4)/.5);return r.breath=A?A.swell:(D-.45)*kf(1,1.8,r.f.tire),r.wake+=M,r.smile=Of(t.smile+.35*v+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var Dl=5,Hf=i=>{let e=Sh[i]||Sh[wh(i)]||[],t=[];for(let n=0;n<Dl;n++){let[s,r,a,o,c]=e[n]||[0,1,0,0,0];t.push(new qe(s,1/r,a,o),new qe(c,0,0,0))}return{value:t}},Gf=()=>({value:Array.from({length:Dl*2},(i,e)=>new qe(0,e%2?0:1,0,0))}),Fl=`uniform vec4 uFig[${Dl*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${Dl};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var Kx=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),Cn={base:{n:"\u4E0B\u5730\u3068\u7C89",of:{veil:{n:"\u3057\u305A\u304F\u306E\u4E0B\u5730",say:"\u8D64\u307F\u306E\u3080\u3089\u3092\u306A\u3089\u3057\u3001\u5C11\u3057\u3064\u3084\u3092\u8DB3\u3059",even:.55,dew:.35},cloud:{n:"\u96F2\u306E\u7C89",say:"\u3066\u304B\u308A\u3092\u304A\u3055\u3048\u3066\u3001\u3055\u3089\u3055\u3089\u306B",even:.7,matte:.9},pearl:{n:"\u6C34\u7389\u30AF\u30C3\u30B7\u30E7\u30F3",say:"\u3080\u3089\u3092\u306A\u3089\u3057\u3066\u3001\u306C\u308C\u305F\u3088\u3046\u306A\u3064\u3084\u306B",even:.85,dew:1},shade:{n:"\u6728\u304B\u3052\u306E\u7C89",say:"\u307B\u304A\u306E\u4E0B\u3068\u9F3B\u306E\u6A2A\u306B\u3001\u3046\u3059\u3044\u5F71\u3092\u8DB3\u3059",even:.4,matte:.3,con:.9}}},cheek:{n:"\u307B\u304A\u7D05",of:{coral:{n:"\u3055\u3093\u3054",say:"\u307B\u304A\u306E\u771F\u3093\u4E2D\u306B\u3001\u4E38\u304F",c:"#f07c66",k:.5,at:[.046,0,.015,.0085],tilt:0},rose:{n:"\u3070\u3089",say:"\u307B\u304A\u9AA8\u306B\u305D\u3063\u3066\u3001\u306A\u306A\u3081\u4E0A\u3078",c:"#dd6a78",k:.52,at:[.052,.003,.02,.007],tilt:.5},sunny:{n:"\u65E5\u3060\u307E\u308A",say:"\u9F3B\u306E\u4E0A\u307E\u3067\u3001\u6A2A\u306B\u5E83\u304F",c:"#ee8a5a",k:.46,at:[.042,.004,.02,.0075],tilt:.05,nose:.6},plum:{n:"\u3059\u3082\u3082",say:"\u6FC3\u3044\u808C\u306B\u3082\u306F\u3063\u304D\u308A\u51FA\u308B\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#c04a68",k:.55,at:[.05,.002,.018,.008],tilt:.35}}},lid:{n:"\u30A2\u30A4\u30B7\u30E3\u30C9\u30A6",of:{sand:{n:"\u7802\u6D5C",say:"\u808C\u306B\u306A\u3058\u3080\u3001\u3046\u3059\u3044\u8336",c:"#c89272",k:.6,out:["#9a644a",.45],under:["#e0a88c",.3]},dusk:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u304B\u3089\u3001\u76EE\u3058\u308A\u306E\u8D64\u8336\u3078",c:"#e0824c",k:.75,out:["#9c3f34",.75],under:["#e08a5c",.45]},rain:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306B\u3001\u7D30\u304B\u3044\u5149",c:"#6cb6c8",k:.75,out:["#2f6f8c",.65],under:["#9fd4dc",.4],spark:.5},violet:{n:"\u3059\u307F\u308C",say:"\u3046\u3059\u3080\u3089\u3055\u304D\u306B\u3001\u76EE\u3058\u308A\u3060\u3051\u6FC3\u304F",c:"#a98ac8",k:.7,out:["#6a4a8c",.65],under:["#c8a8d8",.35],spark:.25},smoke:{n:"\u591C\u9053",say:"\u7070\u307F\u306E\u8336\u3092\u3001\u76EE\u306E\u307E\u308F\u308A\u5168\u4F53\u306B",c:"#6a5048",k:.85,out:["#33262a",.85],under:["#6a5048",.6]},lamp:{n:"\u706F\u306E\u91D1",say:"\u91D1\u306E\u7C92\u304C\u3001\u5411\u304D\u3092\u5909\u3048\u308B\u3068\u5149\u308B",c:"#d8a050",k:.7,out:["#8a5530",.6],under:["#f0cc80",.45],spark:1}}},line:{n:"\u30A2\u30A4\u30E9\u30A4\u30F3",of:{ink:{n:"\u3059\u307F",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u76EE\u3058\u308A\u3067\u5C11\u3057\u306F\u306D\u4E0A\u3052\u308B",c:"#120c10",k:.9,wing:.5,low:.25},wing:{n:"\u3064\u3070\u3081",say:"\u9ED2\u306E\u7DDA\u3092\u3001\u9577\u304F\u306F\u306D\u4E0A\u3052\u308B",c:"#0e0a0e",k:1,wing:1.25,low:.45},tea:{n:"\u3053\u3052\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336\u306E\u7DDA\u3002\u76EE\u3058\u308A\u306F\u4E0B\u3052\u304E\u307F",c:"#4a2a1e",k:.95,wing:.25,low:.35},navy:{n:"\u591C\u306E\u7D3A",say:"\u8FD1\u304F\u3067\u898B\u308B\u3068\u9752\u3044\u7DDA",c:"#152052",k:1,wing:.7,low:.5},wine:{n:"\u3076\u3069\u3046\u9152",say:"\u8D64\u3080\u3089\u3055\u304D\u306E\u7DDA\u3092\u3001\u4E0B\u307E\u3076\u305F\u306B\u3082",c:"#4e1428",k:1,wing:.6,low:.8}}},lash:{n:"\u307E\u3064\u3052",of:{soft:{n:"\u7D30\u3044\u304F\u3057",say:"1\u672C\u305A\u3064\u3001\u77ED\u304F\u3068\u304B\u3059",len:.55},long:{n:"\u9577\u3044\u304F\u3057",say:"\u76EE\u3058\u308A\u3078\u5411\u304B\u3063\u3066\u9577\u304F",len:1},both:{n:"\u4E0A\u4E0B\u306E\u304F\u3057",say:"\u4E0B\u306E\u307E\u3064\u3052\u3082\u3001\u306F\u3063\u304D\u308A",len:.95,low:1}}},brow:{n:"\u307E\u3086",of:{ash:{n:"\u7070\u8336",say:"\u8D64\u307F\u3092\u304A\u3055\u3048\u305F\u8336",c:"#5c5048",k:.85},warm:{n:"\u660E\u308B\u3044\u8336",say:"\u9AEA\u3088\u308A\u5C11\u3057\u660E\u308B\u304F",c:"#8a5c3c",k:.85},black:{n:"\u3059\u307F\u8272",say:"\u306F\u3063\u304D\u308A\u6FC3\u304F",c:"#1c1718",k:.9},red:{n:"\u308C\u3093\u304C",say:"\u8D64\u307F\u306E\u8336",c:"#7c3a2e",k:.85}}},lip:{n:"\u53E3\u7D05\u3068\u3064\u3084",of:{beige:{n:"\u6728\u306E\u5B9F",say:"\u843D\u3061\u7740\u3044\u305F\u3001\u3046\u3059\u3044\u8336",c:"#c07a66",k:.75,gloss:.7},vermil:{n:"\u6731",say:"\u306F\u3063\u304D\u308A\u3057\u305F\u6731\u8272",c:"#dc3c28",k:.95,gloss:.8},berry:{n:"\u306B\u3058\u3080\u5B9F",say:"\u5185\u304C\u308F\u307B\u3069\u6FC3\u3044\u3001\u8D64\u3080\u3089\u3055\u304D",c:"#b02448",k:.95,gloss:.9,grad:1},brick:{n:"\u308C\u3093\u304C",say:"\u3064\u3084\u306E\u306A\u3044\u3001\u6DF1\u3044\u8D64\u8336",c:"#96382c",k:1,gloss:0,matte:1},water:{n:"\u6C34\u306E\u3064\u3084",say:"\u8272\u306F\u305D\u306E\u307E\u307E\u3001\u3064\u3084\u3060\u3051",c:"#e08f86",k:.45,gloss:2.6},peach:{n:"\u6843\u306E\u3064\u3084",say:"\u7D30\u304B\u3044\u5149\u306E\u5165\u3063\u305F\u6843\u8272",c:"#ee7f74",k:.75,gloss:2,spark:.8}}},glow:{n:"\u5149\u306E\u7C89",of:{pearl:{n:"\u771F\u73E0",say:"\u307B\u304A\u9AA8\u3068\u9F3B\u3059\u3058\u306B\u3001\u767D\u3044\u5149",c:"#fff4ee",k:.6},honey:{n:"\u306F\u3061\u307F\u3064",say:"\u91D1\u8272\u306E\u5149",c:"#ffd890",k:.65,spark:.3},shell:{n:"\u685C\u8C9D",say:"\u6843\u8272\u306E\u5149\u306B\u3001\u7D30\u304B\u3044\u7C92",c:"#ffc4c8",k:.65,spark:.7}}},nail:{n:"\u722A\u306E\u8272",wait:!0,of:{clear:{n:"\u900F\u660E",say:"\u3064\u3084\u3060\u3051",c:"#f6c8bc",k:.45},vermil:{n:"\u6731",say:"1\u8272\u3067\u3001\u306F\u3063\u304D\u308A",c:"#d8362a",k:1},rain:{n:"\u96E8\u306E\u3057\u305A\u304F",say:"\u5148\u3078\u884C\u304F\u307B\u3069\u3001\u9752\u304F",c:"#cfe8ec",c2:"#2f86a4",k:1,style:2},moon:{n:"\u4E09\u65E5\u6708",say:"\u5148\u3060\u3051\u767D\u304F",c:"#f2c0b2",c2:"#ffffff",k:.9,style:1},night:{n:"\u591C\u306E\u753A",say:"\u7D3A\u306B\u3001\u706F\u306E\u3088\u3046\u306A\u7C92",c:"#1c2650",c2:"#ffd070",k:1,style:3},tea:{n:"\u30DF\u30EB\u30AF\u8336",say:"\u3084\u308F\u3089\u304B\u3044\u8336",c:"#b98468",k:1}}}},Ks={none:{n:"\u7D20\u9854",say:"\u4F55\u3082\u3064\u3051\u306A\u3044",of:{}},morning:{n:"\u671D\u306E\u753A",say:"\u306A\u3058\u3080\u8272\u3060\u3051\u3067\u3001\u624B\u65E9\u304F",of:{base:"veil",cheek:"coral",lid:"sand",line:"tea",lash:"soft",brow:"ash",lip:"beige",nail:"clear"}},after:{n:"\u96E8\u4E0A\u304C\u308A",say:"\u6C34\u8272\u306E\u307E\u3076\u305F\u3068\u3001\u306C\u308C\u305F\u3064\u3084",of:{base:"pearl",cheek:"rose",lid:"rain",line:"navy",lash:"long",lip:"peach",glow:"pearl",nail:"rain"}},sunset:{n:"\u5915\u3084\u3051",say:"\u3060\u3044\u3060\u3044\u3068\u6731\u3092\u3001\u5E83\u304F",of:{base:"veil",cheek:"sunny",lid:"dusk",line:"tea",lash:"both",brow:"warm",lip:"vermil",glow:"honey",nail:"vermil"}},night:{n:"\u706F\u306E\u591C",say:"\u591C\u9053\u306E\u76EE\u3082\u3068\u306B\u3001\u91D1\u306E\u5149",of:{base:"shade",cheek:"plum",lid:"smoke",line:"wing",lash:"both",brow:"black",lip:"brick",glow:"honey",nail:"night"}}},xi={lotion:{n:"\u3057\u305A\u304F\u306E\u5316\u7CA7\u6C34",say:"\u808C\u306B\u3046\u308B\u304A\u3044\u3002\u671D\u304B\u3089\u5915\u65B9\u307E\u3067",moist:1,eye:.1,half:6},cream:{n:"\u591C\u306E\u30AF\u30EA\u30FC\u30E0",say:"\u3057\u3063\u3068\u308A\u3057\u305F\u3064\u3084\u304C\u3001\u9577\u304F\u3064\u3065\u304F",moist:1.15,blood:.25,eye:.15,half:14},sun:{n:"\u3072\u306A\u305F\u306E\u65E5\u713C\u3051\u6B62\u3081",say:"\u65E5\u306A\u305F\u306B\u3044\u3066\u3082\u3001\u8D64\u304F\u306A\u308A\u306B\u304F\u3044",guard:.88,moist:.2,half:4},pack:{n:"\u96E8\u3050\u3082\u306E\u30D1\u30C3\u30AF",say:"\u3044\u3061\u3070\u3093\u3046\u308B\u304A\u3046\u3002\u3088\u304F\u4F11\u3093\u3060\u9854\u306B",moist:1.6,blood:.35,eye:.35,half:9},warm:{n:"\u76EE\u3082\u3068\u306E\u6E29\u3081\u5E03",say:"\u76EE\u306E\u4E0B\u306E\u304F\u307E\u304C\u3001\u3046\u3059\u304F\u306A\u308B",eye:.8,blood:.3,half:8},cheek:{n:"\u307B\u304A\u306E\u6E29\u3081\u30B8\u30A7\u30EB",say:"\u307B\u304A\u306B\u8840\u8272\u304C\u3082\u3069\u308B",blood:1.35,moist:.3,half:3},hair:{n:"\u3064\u3070\u304D\u8272\u306E\u9AEA\u6CB9",say:"\u9AEA\u306E\u3064\u3084\u306E\u5E2F\u304C\u3001\u306F\u3063\u304D\u308A\u3059\u308B",hair:1.5,half:16},lip:{n:"\u307F\u3064\u308D\u3046\u306E\u68D2",say:"\u304F\u3061\u3073\u308B\u306E\u3001\u304B\u3055\u3064\u304D\u304C\u6D88\u3048\u308B",lip:1.2,half:4}},Zx=["moist","blood","eye","hair","lip","guard"],Rh={moist:-.85,blood:-.7,eye:.85,hair:-.8,lip:-.8,guard:0};function Ch(i={}){let e=new Map,t={burn:i.burn||0,base:{moist:0,blood:0,eye:0,hair:0,lip:0,guard:0,...i}};return t.use=n=>(xi[n]&&e.set(n,1),t),t.step=(n,s=0)=>{let r=Math.max(1,Math.ceil(n*4));for(let a=0;a<r;a++){t.burn=Math.max(0,Math.min(1.2,t.burn+(s*(1-t.now().guard)*.2-.01)*n/r));for(let[o,c]of e){let l=c*.5**(n/r/xi[o].half);l<.02?e.delete(o):e.set(o,l)}}return t},t.now=()=>{let n={...t.base};for(let[s,r]of e)for(let a of Zx)xi[s][a]&&(n[a]=a==="eye"?n[a]*(1-Math.min(1,xi[s][a]*r)):a==="guard"?Math.max(n[a],xi[s][a]*Math.min(1,r*1.6)):n[a]+xi[s][a]*r*(n[a]<0?1:.75));return n.moist=Math.min(1.1,n.moist),n.blood=Math.min(1,n.blood),n.hair=Math.min(1,n.hair),n.lip=Math.min(1,n.lip),n.burn=t.burn,n},t}var ln=()=>({value:new qe}),Vf=()=>({uBase:ln(),uCare:ln(),uCare2:ln(),uChkS:{value:new qe(.047,0,.0145,.008)},uChkT:ln(),uLidO:ln(),uLidU:ln(),uSpk:ln(),uLine:ln(),uLineS:ln(),uLashS:ln(),uBrowC:ln(),uLipF:{value:new qe(1,0,0,0)},uHi:ln(),uNail:ln(),uNail2:ln()}),Lh=(i,e)=>{let t=v=>Cn[v].of[e[v]]||null,n=(v,x,E)=>i[v].value.set(...x?Kx(x):[0,0,0],E||0),s=t("base")||{},r=t("cheek"),a=t("lid"),o=t("line"),c=t("lash")||{},l=t("brow"),d=t("lip"),m=t("glow")||{},f=t("nail")||{};i.uBase.value.set(s.even||0,s.matte||0,s.con||0,s.dew||0),r?(n("uChk",r.c,r.k),i.uChkS.value.set(r.at[0],r.at[1],r.at[2],r.at[3]),i.uChkT.value.set(r.tilt||0,r.nose||0,0,0)):(i.uChkS.value.set(.047,0,.0145,.008),i.uChkT.value.set(0,0,0,0)),a&&n("uLid",a.c,a.k),n("uLidO",a&&a.out[0],a&&a.out[1]),n("uLidU",a&&a.under[0],a&&a.under[1]),n("uLine",o&&o.c,o&&o.k),i.uLineS.value.set(o?o.wing:0,o?o.low:0,0,0),i.uLashS.value.set(c.len||0,c.low||0,0,0),n("uBrowC",l&&l.c,l&&l.k),d?(n("uLipC",d.c,d.k),i.uLipF.value.set(d.gloss==null?1:d.gloss,d.grad||0,d.matte||0,d.spark||0)):i.uLipF.value.set(1,0,0,0),n("uHi",m.c,m.k),i.uSpk.value.set(a&&a.spark||0,m.spark||0,f.style||0,0),n("uNail",f.c,f.k),n("uNail2",f.c2||f.c,0)},Wf=(i,e)=>{i.uCare.value.set(e.moist||0,e.blood||0,e.eye||0,e.hair||0),i.uCare2.value.set(e.lip||0,e.burn||0,0,0)},Xf="uniform vec4 uBase,uCare,uCare2,uChkS,uChkT,uLidO,uLidU,uSpk,uLine,uLineS,uLashS,uBrowC,uLipF,uHi,uNail,uNail2,uLow;",Yf=`float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// \u8272\u3092\u3001\u4E0B\u306E\u808C\u306E\u660E\u308B\u3055\u306B\u5408\u308F\u305B\u3066\u306E\u305B\u308B
vec3 dye(vec3 b,vec3 c,float k){float l=dot(b,vec3(.4,.45,.15));return mix(b,mix(b*c*1.10,c*(l*.95+.08),.55),clamp(k,0.,1.));}
// \u5149\u306E\u7C92\uFF1A\u5C0F\u3055\u306A\u56DB\u89D2\u3054\u3068\u306B\u3001\u5411\u304D\u304C\u3061\u304C\u3046
float spark(vec2 q,float s,vec3 v,float dens){vec2 c=floor(q/s),f=fract(q/s)-.5;float r=h2(c),a=h2(c+7.)*6.283;vec3 n=normalize(vec3(cos(a)*.55,sin(a)*.55,1.));return step(1.-dens,r)*smoothstep(.42,.10,length(f))*pow(max(0.,dot(n,normalize(vec3(v.x*1.4,v.y*1.4,v.z)))),18.);}
float curve(vec4 k,float a){float u=(a-.04475)/.02178;return k.x+u*(k.y+u*(k.z+u*k.w));}
// 1\u5217\u306E\u7D30\u3044\u6BDB\uFF1A\u6839\u3082\u3068 h=0 \u304B\u3089\u5148 h=len \u3078\u7D30\u304F\u306A\u308B\u3002\u5916\u3078\u884C\u304F\u307B\u3069\u3001\u5916\u3078\u305F\u304A\u308C\u308B
float hairs(float u,float h,float len,float n,float lean){float t=h/len;if(t<0.||t>1.)return 0.;float x=u*n-t*lean*(u+.35),f=abs(fract(x)-.5),w=.20*(1.-t)+.015,e=fwidth(x);return smoothstep(w+e,w-e*.5,f)*step(e,.6);}
`,qf=`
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
`;var $x={nagi:{k:1,r:[.0128,.0138],col:[[.11,.06,.045],[.43,.25,.15],[.85,.62,.36],[1,.85,.62]]},ren:{k:2,r:[.0107,.0115],col:[[.05,.09,.06],[.2,.33,.22],[.56,.7,.4],[.9,.94,.66]]},kaya:{k:3,r:[.0113,.0122],col:[[.08,.05,.1],[.3,.22,.34],[.66,.52,.7],[.92,.8,.94]]}},Qf=i=>{let e=$x[i];return{uIr:{value:e?e.k:0},uIrL:{value:new it},uIrR:{value:new it(...e?e.r:[1,1])},...Object.fromEntries([0,1,2,3].map(t=>[`uIr${t}`,{value:new ne(...e?e.col[t]:[0,0,0])}]))}},jf="uniform float uIr;uniform vec2 uIrL,uIrR;uniform vec3 uIr0,uIr1,uIr2,uIr3;varying vec2 vEv;",Jf="vEv=vec2(dot(bone(vec3(1.,0.,0.),0.),normalize(cameraPosition-vP)),dot(bone(vec3(0.,1.,0.),0.),normalize(cameraPosition-vP)));",Kf=`if(eye>.5&&vGw>.1&&uIr>.5){vec2 e0=vec2(vH.x-sign(vH.x)*.0411,vH.y-1.4425)/uIrR,e=e0+clamp(-vEv*.42,-.28,.28)*max(0.,1.-dot(e0,e0)),h=e0-uIrL;float r=length(e),re=length(e0),an=atan(e.y,e.x),w=0.;vec3 dk=uIr0,md=uIr1,lt=uIr2,gw=uIr3,g;
 #define DOT(c,rx,ry) smoothstep(1.08,.92,length((h-(c))/vec2(rx,ry)))
 if(uIr<1.5){g=mix(lt,dk,smoothstep(-.65,.45,e.y));g=mix(g,gw,.28*pow(.5+.5*sin(an*30.),3.)*smoothstep(.36,.55,r)*smoothstep(.85,.6,r)*smoothstep(.3,-.2,e.y));g=mix(g,dk,smoothstep(.40,.32,length(e-vec2(0.,.06))));g=mix(g,gw,smoothstep(.13,.07,abs(length(e-vec2(0.,-.02))-.64))*smoothstep(-.12,-.46,e.y));w=max(max(DOT(vec2(-.36,.38),.22,.27),DOT(vec2(.38,-.30),.11,.11)),max(DOT(vec2(.54,-.04),.065,.065),DOT(vec2(.18,-.52),.055,.055)));}
 else if(uIr<2.5){g=mix(lt,md,smoothstep(-.3,.6,e.y));g=mix(g,gw,pow(.5+.5*cos(an*14.),5.)*smoothstep(.24,.34,r)*smoothstep(.80,.50,r));g=mix(g,gw,.9*smoothstep(.55,.1,length((e-vec2(0.,-.55))/vec2(1.5,1.))));g=mix(g,dk,smoothstep(.29,.22,r));w=max(DOT(vec2(-.36,.38),.20,.20),DOT(vec2(.38,-.32),.12,.12));}
 else{g=mix(md*.85,dk,smoothstep(-.3,.25,e.y));g=mix(g,lt,.5*smoothstep(.5,.1,length((e-vec2(0.,-.6))/vec2(1.3,1.))));g=mix(g,dk,smoothstep(.38,.31,r));w=DOT(vec2(-.28,.16),.26,.085);}
 float rg=smoothstep(.28,.45,r)*smoothstep(.95,.62,r);g*=1.+(.16*sin(an*23.+r*9.)+.10*sin(an*57.-r*17.))*rg;g+=gw*(uIr<1.5?.24:uIr<2.5?.14:.30)*rg*smoothstep(.1,.9,dot(e/max(r,.001),normalize(vec2(.4,-.45))));
 g=mix(g,dk,smoothstep(.80,.93,re));b=mix(g,vec3(1.),w);}
`,Zf=`if(eye>.5&&uIr>.5&&(vGw<.06||vGw>.1)){float ir=step(.1,vGw),ex=abs(abs(vH.x)-.0411),yo=uFold.x>0.?curve(uFold,abs(vH.x)):1.4545;c*=mix(vec3(1.),vec3(.66,.62,.76),smoothstep(-.0095,-.0005,vH.y-yo)*.75);c*=mix(vec3(1.),vec3(.82,.78,.84),(1.-ir)*smoothstep(.0105,.0215,ex));if(uLow.x>0.)c+=vec3(.20,.17,.16)*exp(-pow((vH.y-curve(uLow,abs(vH.x))-.0011)/.0006,2.))*smoothstep(.017,.006,ex);}
`;var td={nagi:{lipY:1.37992,mouthW:.01187,bow:12.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],low:[1.42894,89e-5,.01117,.00239],seam:[1.43165,.00185,.00385,.00109],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.37527,mouthW:.01194,bow:10.1,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.45251,23e-5,-.00821,.00237],low:[1.43261,.00151,.00852,.00153],seam:[1.43462,.00192,.00308,8e-4],tip:"#d08a4e",shine:"#f3cfa6",cast:"#4a2b22",nape:0},kaya:{lipY:1.37794,mouthW:.0109,bow:8.3,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,gap:0,fold:[1.45217,78e-5,-.0073,.00216],low:[1.43186,.0019,.00729,.0015],seam:[1.434,.0026,.00248,66e-5],tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},ey={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},ty={ren:{bare:{cheek:["#eaa294",.1],lip:["#cf7a70",.5]},day:{cheek:["#e8937f",.17]}}},nd=i=>!!td[i]&&!Ys,os=i=>new ne(...[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255)),Ih=([i,e])=>{let t=os(i);return new qe(t.x,t.y,t.z,e)};function Nl(i,e,t){let n={...ey[t],...(ty[e]||{})[t]||{}};i.uLipC.value.copy(Ih(n.lip)),i.uChk.value.copy(Ih(n.cheek)),i.uLid.value.copy(Ih(n.lid)),Lh(i,{})}function id(i,e,t={}){Nl(i,e,"bare"),Lh(i,t)}var sd=Wf,jr={fair:{name:"\u3059\u304D\u3068\u304A\u308B\u767D",tone:"#fcebe2",sh:[.99,1,1.03],dew:1.2,mark:[0,0,.12]},rose:{name:"\u8D64\u307F\u306E\u767D",tone:"#fbdcd6",sh:[1,.98,1.01],dew:1,mark:[0,0,.3]},base:{name:"\u307E\u3093\u4E2D\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f9e0d4",sh:[1,1,1],dew:1,mark:[0,0,0]},warm:{name:"\u9EC4\u307F\u306E\u30D9\u30FC\u30B8\u30E5",tone:"#f3d2b8",sh:[1.02,.99,.97],dew:.8,mark:[0,0,0]},peach:{name:"\u3064\u3084\u306E\u3042\u308B\u6843\u8272",tone:"#f8d3c2",sh:[1.02,.98,.99],dew:2.2,mark:[0,0,.22]},freckle:{name:"\u305D\u3070\u304B\u3059",tone:"#f8dac8",sh:[1.01,.99,.98],dew:.7,mark:[.15,1.1,.12]},mole:{name:"\u307B\u304F\u308D",tone:"#f8dfd0",sh:[1,.99,1],dew:1,mark:[0,0,.05],mole:[.0405,1.4275,-.0205,1.3775]},tan:{name:"\u590F\u306E\u65E5\u3084\u3051",tone:"#f2cfb8",sh:[.99,.98,.97],dew:1.1,mark:[1,.3,.16]},olive:{name:"\u30AA\u30EA\u30FC\u30D6",tone:"#dfbd97",sh:[1.02,1,.94],dew:.7,mark:[0,0,0]},wheat:{name:"\u3055\u3089\u3055\u3089\u306E\u5C0F\u9EA6\u8272",tone:"#d6a47f",sh:[.99,.98,.98],dew:.1,mark:[0,0,.04]},deep:{name:"\u3064\u3084\u306E\u3042\u308B\u6FC3\u3044\u5C0F\u9EA6\u8272",tone:"#bd8563",sh:[.95,.97,1],dew:1.8,mark:[0,0,0]},brown:{name:"\u6DF1\u3044\u8336",tone:"#8d5b44",sh:[.92,.95,1.02],dew:2,mark:[0,0,0]}},ny={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#f8dccb",mark:[.2,0,.02]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function Fh(i,e,t){let n=jr[t]||ny[e]||jr.base,s=os(n.tone),r=os(jr.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,n.dew==null?1:n.dew),i.uSkSh.value.set(...n.sh||[1,1,1]),i.uMole.value.set(...n.mole||[9,9,9,9])}var Bl={none:{name:"\u3064\u3051\u306A\u3044",k:0},brown:{name:"\u306A\u3058\u3080\u8336",ring:"#24140f",mid:"#7a4a2c",lit:"#c98d58",edge:[.5,.12],ray:[0,0],size:1.02,k:.9},rim:{name:"\u9ED2\u3075\u3061",ring:"#120d12",mid:"#6b4230",lit:"#d39a63",edge:[1,.24],ray:[0,0],size:1.06,k:.9},honey:{name:"\u306F\u3061\u307F\u3064",ring:"#5a2f12",mid:"#c98426",lit:"#ffd977",in:["#8a4a18",.5],edge:[.35,.1],ray:[.5,1],size:1.02,k:1},hazel:{name:"\u30D8\u30FC\u30BC\u30EB",ring:"#2b2a18",mid:"#77803c",lit:"#cfcf86",in:["#a4602a",.9],edge:[.6,.13],ray:[.4,1],size:1.02,k:1},green:{name:"\u7070\u307F\u306E\u7DD1",ring:"#16302b",mid:"#5b8f7c",lit:"#c3e2cb",in:["#8a7a4a",.5],edge:[.7,.14],ray:[.45,1],size:1.03,k:1},gray:{name:"\u30B0\u30EC\u30FC",ring:"#23262e",mid:"#7d8894",lit:"#d8e0e6",in:["#6e5a4e",.45],edge:[.75,.15],ray:[.35,1],size:1.03,k:1},blue:{name:"\u96E8\u306E\u9752",ring:"#14284a",mid:"#4a86b8",lit:"#b5e2f4",edge:[.8,.14],ray:[.5,1],size:1.03,k:1},aqua:{name:"\u6C34\u8272",ring:"#0f4a5a",mid:"#3fb3bd",lit:"#c6f7ee",in:["#e2e08c",.45],edge:[.6,.12],ray:[.7,2],size:1.04,k:1},violet:{name:"\u3059\u307F\u308C",ring:"#2a1a4a",mid:"#8468b4",lit:"#dccbf4",edge:[.8,.15],ray:[.6,2],size:1.04,k:1},pink:{name:"\u3055\u304F\u3089\u8336",ring:"#4a1f28",mid:"#b56a72",lit:"#ffd0c8",in:["#8a4a36",.6],edge:[.55,.13],ray:[.5,3],size:1.04,k:1},gold:{name:"\u4E8C\u8272\u306E\u91D1\u3068\u9752",ring:"#132b4c",mid:"#3d7fae",lit:"#aee0f0",in:["#f0b43c",1],edge:[.9,.16],ray:[.8,1],size:1.05,k:1}};function Bh(i,e){let t=Bl[e]||Bl.none,n=s=>os(s||"#000000");i.uLn0.value.set(...n(t.ring),t.k),i.uLn1.value.set(...n(t.mid),(t.size||1)-1),i.uLn2.value.set(...n(t.lit),(t.edge||[0])[0]),i.uLn3.value.set(...n((t.in||[])[0]),(t.in||[0,0])[1]),i.uLn4.value.set((t.edge||[0,.1])[1],...t.ray||[0,0],0)}var rd=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,Ph=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],Dh=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],$f=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],ed=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],iy=i=>i.toFixed(4),Zs=(i,e,t,n)=>`const vec${n-t} ${i}[${e.length}]=vec${n-t}[${e.length}](${e.map(s=>`vec${n-t}(${s.slice(t,n).map(iy).join(",")})`).join(",")});`,sy=`${Zs("LA",Ph,0,3)}${Zs("LB",Ph,3,6)}${Zs("RA",Dh,0,3)}${Zs("RB",Dh,3,6)}${Zs("FO",$f,0,4)}${Zs("PA",ed,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${Ph.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${Dh.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${$f.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${ed.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,ry=`${ns}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uBow,uFull,uGap,uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin,uSkSh;uniform vec4 uMole,uLn0,uLn1,uLn2,uLn3,uLn4,uMo,uFold,uSeam,uMark,uLipC,uChk,uLid,uAtF;${Xf}${jf}varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${rd}
${sy}
float gs(float x,float w){x/=w;return exp(-x*x);}
${Yf}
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
  vec2 e=vec2((a-uAtF.z-.002)/.0225,(y-1.4421-.0105)/.0085);b*=mix(vec3(1.),uLid.rgb/max(uLid.r,.01)*.92,uLid.a*(1.-step(.001,uLidO.a))*smoothstep(1.,.2,dot(e,e)));${qf}}}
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
${Kf}if(eye>.5&&vGw>.1&&uLn0.a>0.){ // \u30AB\u30E9\u30FC\u30B3\u30F3\u30BF\u30AF\u30C8\uFF1A\u3082\u3068\u306E\u7D75\u306E\u660E\u308B\u3055\u3092\u3001\u30EC\u30F3\u30BA\u306E\u8272\u306B\u304A\u304D\u304B\u3048\u308B
 vec2 e=vec2(abs(vH.x)-.0411,vH.y-1.4425)/vec2(.0128,.0138);float r=length(e),an=atan(e.y,e.x),lu=dot(b,vec3(.35,.5,.15)),wh=smoothstep(.62,.80,min(b.r,min(b.g,b.b))),pu=smoothstep(.36,.42,length(e*vec2(1.05,.88)-vec2(0.,.02)));
 vec3 g=mix(uLn0.rgb,uLn1.rgb,smoothstep(.10,.42,lu));g=mix(g,uLn2.rgb,smoothstep(.42,.82,lu));g=mix(g,uLn3.rgb*(.55+.9*lu),uLn3.a*smoothstep(.72,.40,r));
 float w=uLn4.z<1.5?pow(.5+.5*sin(an*26.+2.*sin(an*7.)),2.)*smoothstep(.40,.62,r):uLn4.z<2.5?smoothstep(.10,-.02,abs(r-(.60+.13*abs(sin(an*4.))))-.03):smoothstep(.30,.12,length(vec2(fract(an*2.8648)-.5,(r-.70)*5.)));
 g=mix(g,uLn2.rgb*(.55+.6*lu),uLn4.y*w*.55*smoothstep(1.,.8,r)*(1.-.7*smoothstep(.0,.6,e.y)));g=mix(g,uLn0.rgb,uLn2.a*smoothstep(1.-uLn4.x*1.8,1.-uLn4.x*.5,r));b=mix(b,g,uLn0.a*(1.-wh)*pu);}
if(vGw>.06&&vGw<.1)b=vH.y>1.4650?mix(b,uBrowC.rgb,uBrowC.a):mix(b,uLine.rgb,uLine.a);
if(eye>.5){float iris=step(.1,vGw),lid=iris*smoothstep(1.4405,1.4475,vH.y);c=b*mix(vec3(1.),vec3(.50,.47,.56),lid*step(b.r,.8)*.70)*mix(vec3(1.),L,.55);float ip=iris*step(b.r+b.g+b.b,2.3);c=mix(c,c*vec3(.80,.70,.66),ip);c+=ip*(vec3(.03,.06,.10)*gs(vH.y-1.4480,.0040)+vec3(.12,.09,.05)*gs(vH.y-1.4340,.0040));}
${Zf}
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function ad(i,e,t,n,s,r=.5){let a=td[i],o={...Vf(),...Qf(i),uLow:{value:new qe(...a.low||[0,0,0,0])},uFold:{value:new qe(...a.fold||[0,0,0,0])},uSeam:{value:new qe(...a.seam||[0,0,0,0])},uGap:{value:a.gap??1},uOpen:{value:0},uSmile:{value:0},uBow:{value:a.bow??6},uFull:{value:a.full??1},uGrip:{value:0},uFig:Hf(i),uCast:{value:os(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new ne(1,1,1)},uSkSh:{value:new ne(1,1,1)},uMole:{value:new qe(9,9,9,9)},uMark:{value:new qe},uLn0:{value:new qe},uLn1:{value:new qe},uLn2:{value:new qe},uLn3:{value:new qe},uLn4:{value:new qe(.1,0,0,0)},uTip:{value:os(a.tip)},uShine:{value:os(a.shine)},uGaze:{value:new ne},uFace:{value:new qe},uLipC:{value:new qe},uChk:{value:new qe},uLid:{value:new qe},uAtF:{value:new qe(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};Nl(o,i,"bare"),Fh(o,i),Bh(o,"none");let c=`uniform float uSmile;uniform vec4 uLn0,uLn1;uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);{float cm1=exp(-dot(m/.0075,m/.0075));o.y+=cm1*(uSmile*.0042-uFace.w*.0034);o.x+=s*cm1*uSmile*.0014;o.z-=cm1*uSmile*.0008;}return o*${s.toFixed(4)};}uniform vec4 uLineS;vec3 wing(){if(glow<.07||glow>.1||uLineS.x<.001)return vec3(0.);vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471);float k=max(0.,abs(q.x)-.0672);return q.y>1.4640?vec3(0.):vec3(sign(q.x)*.95,.62,-.75)*k*uLineS.x*${s.toFixed(4)};}
`,l=m=>m.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)-vec3(0.,0.,.022*smoothstep(.021,.029,uMo.x)*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1))*step(glow,.14))+vec3((uLo.xy+position.xy*uSz.xy-vec2(sign(uLo.x+position.x*uSz.x)*.0349,1.4341))*uLn1.a*uLn0.a*step(.1,glow),0.)*step(glow,.14)+mime()+wing()+(");return{mat:new Lt({uniforms:Object.assign({},e.uniforms,Nt,t,o),side:Pt,fragmentShader:ry,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;varying vec2 vEv;`+od(l(e.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${(a.lipY+.0018).toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`).replace(/\}\s*$/,Jf+"}")}),U:o}}var ay=Fl+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,od=i=>i.replace("vec3 place(){",ay+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function ld(i,e){let t=i.attributes.glow,n=[];for(let a=0;a<t.count;a+=3){let o=t.getX(a);o>.06&&o<.1&&n.push(a,a+1,a+2)}let s=new Wt;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new Ct(s,new Lt({uniforms:e.mat.uniforms,side:Pt,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+e.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+e.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function cd(i,e,t,n=1,s={}){let r=i.material,a=new Ct(i.geometry,new Lt({side:It,uniforms:Object.assign({},r.uniforms,Nt,e,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+od(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${t.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${ns}${rd}uniform vec4 uMo;varying vec3 vL,vH;varying float vT;void main(){if(uMo.x>.012&&vT<0.&&vH.z>.0&&vH.y>1.424&&vH.y<1.466&&abs(vH.x)>.016&&abs(vH.x)<.0735)discard;if(vT<0.&&vH.z>.04&&(abs(vH.x)<.021&&abs(vH.y-1.380)<.013||abs(abs(vH.x)-.041)<.0245&&abs(vH.y-1.441)<.0135))discard;${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>(abs(vH.x)<.022?1.357:1.372)&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var pd=window.LightJoints,Nh=window.LightGait,$s=window.LightStride,oy=window.LightStand,kl=window.LightWeight,ls=window.LightPeople,Oh=window.TriCore,Hn=window.TriBike,Jr=window.TriSwim,Zr=window.TriBody,Ln=window.TriMuscle,ly={...mf,...Sf},cy={...gf,...Af},hy={...vf,...Tf},{clamp:Jt,mix:Hl,ss:kh,soft:Ww,sub:Kr,add:Uh,len:Ul,reach:uy,norm:hd,lerp:ud}=Oh,fy={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...wf},fd=[["L","left",1],["R","right",-1]],Ol=(i,e,t)=>{if(t<=0)return i;if(t>=1)return e;let n={};for(let s in e){let r=i[s],a=e[s];n[s]=r==null?a:typeof a=="number"?Hl(r,a,t):a.map((o,c)=>Hl(r[c],o,t))}return n};ls.TABLE.asa=ls.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Cl)ls.TABLE[i]={body:{...Cl[i]},...bf[i]},Zr.MADE[i]=Mf[i];var zh=i=>Object.assign({},ls.get(i,"body"),Zr.BASE,Zr.MADE[i]);function dd(i,e){let t=Object.assign(zh(i),e||{});return Object.assign(ls.TABLE[i].body,t,Zr.girths(t)),Zr.body(t)}async function md(i){let e=await K0(i),t={};for(let n of e.ids)t[n]=dd(n);return{ids:e.ids,body:n=>t[n],flesh:zh,shape:(n,s)=>t[n]=dd(n,s),make:n=>xy(e,n,t[n])}}var dy=(i,e,t,n,s,r)=>{if(!Ll[i])return oy.joints(i==="asa"?"rina":i,e,t,n);let a=ls.sway(r&&Ah[i]?Object.assign({},Ll[i],Ah[i]):Ll[i],i,n),o=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*t],br:.25*t});if(s){let c=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,l=s.f.shrug;o.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*l],o.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],o.pdrop=a.pdrop*(1+.25*c),o.hy=a.hy+s.hx,o.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let d of r?["aL","fL"]:["aL","aR","fL","fR"])o[d]=[a[d][0]*(1+.05*s.breath-.35*l),a[d][1],a[d][2]+.012*c+(d[0]==="f"?.12:.05)*l]}return pd.joints({q:o,yaw:e,bank:0},[0,0,0])},py=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,my=`${ns}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${Ys?"":`{${py}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,zl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],gy=i=>{i=Jt(i,2,6.5);let e=0;for(;e<zl.length-2&&i>zl[e+1][0];)e++;let[t,n]=zl[e],[s,r]=zl[e+1];return Math.min(1,Hl(n,r,(i-t)/(s-t))/$s.stepLen(i))},vy=i=>(i.aR=hd(ud(i.aR,[-.34,-.9,-.26],.68)),i.fR=hd(ud(i.fR,[-.16,-.3,.94],.68)),i);function xy(i,e,t){let n=i.make(e),s=n.h,r=new tn,a=new Float32Array(Ln.N*2),o={uInk:{value:new lt(1,1,1)},uBg:Nt.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new lt(1,.36,.12)},uAct:{value:a}},c=zh(e),l=n.body.geometry.toNonIndexed(),d=l.attributes.position,m=d.count,f=l.attributes.si.array,v=l.attributes.sw.array,x=l.attributes.normal.array,E=l.attributes.mu.array,M=n.U.uLo.value,h=n.U.uSz.value,y=new Float32Array(m*3);for(let U=0;U<m;U++){let ce=0;for(let Me=1;Me<4;Me++)v[U*4+Me]>v[U*4+ce]&&(ce=Me);let re=M.x+d.getX(U)*h.x,Y=M.y+d.getY(U)*h.y,le=M.z+d.getZ(U)*h.z,Z=l.attributes.sway.array[U]>0,[ae,me]=Z?[0,0]:Ln.where(re,Y,le,x[U*3+2]/127,x[U*3+1]/127,ei[f[U*4+ce]]);y[U*3]=U%3,y[U*3+1]=ae+(re<0?Ln.N:0),y[U*3+2]=me,ae===8&&me>0&&(E[U*4]=(re>0?0:4)+3,E[U*4+1]=Math.round(me*127))}l.setAttribute("cm",new Rt(y,3)),l.deleteAttribute("line");let S=n.body.material,A=nd(e)?ad(e,S,o,Ln.N*2,Qs[e]||.9,Jt(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,T=A?A.mat:new Lt({uniforms:Object.assign({},S.uniforms,Nt,o),side:Pt,fragmentShader:my,vertexShader:`attribute vec3 cm;uniform float uAct[${Ln.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(Qs[e]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(Qs[e]?".036":".055")+",q.z)*step("+(Qs[e]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),w=new Ct(l,T);w.frustumCulled=!1,r.add(w),A&&r.add(cd(n.line,{},Qs[e]||.9,A.U.uNape.value,A.U),ld(l,A));let p=A?zf(e,e.charCodeAt(0)+e.length):null,b={color:new lt(1,1,1)},D=new al(Rf);r.add(D.mesh),D.mesh.visible=!1;let u=new lt,g=Nh.create({},s),_=$s.create(ly[e]||{},s),R=kl.create(fy[e],ls.get(e,"wear")),I=Ln.create(),C=Hn.create(cy[e],s),P=Jr.create(hy[e],s),k=_.st.len||1;$s.stand(_,0),$s.go(_);let V=0,G=2,q="",$=0,O={k:0},B=new ne,z=U=>n.bone(U,B).toArray(),W=(U,ce,re)=>pd.joints({q:U,yaw:ce,lo:U.lo,bank:-(re||0)},[0,0,0]),J=Cl[e]?3:2;function j(U,ce,re,Y){let le=Uh(ce,U.hiL.map((me,Me)=>(me+U.hiR[Me])/2*s)),Z={dt:0,bb:re.bb,wind:re.wind,lid:re.lid,blink:re.blink,smile:re.smile},ae=ce;for(let me=0,Me=Y?J:1;me<Me;me++){n.set(U,ae,Z);let ve=z("leftUpperLeg"),De=z("rightUpperLeg");if(ae=ae.map((Ce,Te)=>Ce+le[Te]-(ve[Te]+De[Te])/2),Y)for(let[Ce,Te]of fd){let ie=z(Te+"UpperArm"),Le=z(Te+"LowerArm"),N=z(Te+"Hand"),he=le.map((Ye,Ge)=>Ye-(ve[Ge]+De[Ge])/2),Fe=Uh(ie,he),ke=Kr(U["el"+Ce],U["sh"+Ce]),[xe,st]=uy(Fe,Y[Ce],Ul(Kr(Le,ie)),Ul(Kr(N,Le)),ke);U["el"+Ce]=Uh(U["sh"+Ce],xe,.25),U["fd"+Ce]=st}}return n.set(U,ae,re),ae}{let U=[0,1].map(ce=>{let re=Hn.create({},s);for(let Me=0;Me<90;Me++)Hn.step(re,{v:9,lean:ce},.05);let Y=Hn.body(re,Hn.pose(re),{unit:1,at:[0,0,0]});j(Y,[0,0,0],{dt:0});let le=z("leftUpperArm"),Z=z("rightUpperArm"),ae=z("leftLowerArm"),me=z("leftHand");return{sh:[(le[0]-Z[0])/2/s,((le[1]+Z[1])/2-Hn.GEOM.bb)/s,(le[2]+Z[2])/2/s],ua:Ul(Kr(ae,le))/s,fa:Ul(Kr(me,ae))/s}});Hn.tune(C,U[0].sh,U[1].sh,U[0].ua,U[0].fa)}let ee;return{id:e,root:r,look:o,bikeMat:b,face:U=>{U||(ee=null)},play:(U,ce)=>ee&&ee.play(U,ce),hurt:()=>ee&&ee.hurt(),dressy:!!A,makeup:U=>A&&Nl(A.U,e,U),skin:U=>A&&Fh(A.U,e,U),lens:U=>A&&Bh(A.U,U),cosme:U=>A&&id(A.U,e,U),care:U=>A&&sd(A.U,U),body:t,act:I.act,bike:C,run:_,get hit(){return q},get stroke(){return P.ph},head:()=>n.bone("head"),bone:U=>n.bone(U),set(U,ce,re){q="";let Y=U.yaw,le=Math.sin(Y),Z=Math.cos(Y),ae=[U.x,U.y,U.z];V+=((U.air?1:0)-V)*(1-Math.exp(-re/.07)),(G-=re)<-.14&&(G=2+Math.random()*3);let me={dt:re,wind:[0,0,0],blink:G<0?1:0,lid:G<0?1:0,smile:U.joy?.7:.15,mouth:0,ef:0};if(D.mesh.visible=U.mode==="bike"&&!U.ride,p){let Me=null;if(U.look){let N=n.bone("head",B),he=U.look[0]-N.x,Fe=U.look[1]-N.y-.06,ke=U.look[2]-N.z,xe=Math.atan2(he*Math.cos(Y)-ke*Math.sin(Y),he*Math.sin(Y)+ke*Math.cos(Y));Me=[Jt(xe,-.95,.95),Jt(Math.atan2(Fe,Math.hypot(he,ke)),-.4,.4)]}ee===void 0&&(ee=ff(this,e));let ve=U.feel;if(ee){let N=ee.body(ve,Me,U.body);Me=N.look,ve=N.feel}let De=p.step(re,ve,Me,U.v>.5?1:0,U.body),Ce=De.f,Te=A.U;me.blink=me.lid=Math.max(De.blink,.42*Ce.squint);{let N=Math.max(De.smile,U.joy?.85:0),he=Jt((N-.45)/.35,0,1),Fe=he*he*(3-2*he);Te.uSmile.value=N*(1-Fe)*1.5,me.smile=N*Fe}me.bb=De.breath*1.1;let ie=Jt((De.x-De.hx)*1.5,-1,1),Le=Jt((De.y-De.hy)*2.4,-1,1);Te.uGrip.value=U.hold?1:0;{let N=.02+.09*Ce.sad;Te.uIrL.value.set(N*Math.sin(ce*1.1),.5*N*Math.cos(ce*1.7))}Te.uOpen.value=Jt(me.smile*4,0,1),Te.uGaze.value.set(.0046*ie,.003*Le,-.007*Jt(me.blink*2-1,0,1)),Te.uFace.value.set(Ce.brow-.35*Ce.squint+.06*De.breath,Ce.knit+.3*Ce.squint,Ce.squint+.5*me.smile,Ce.sad),ee&&(me.blink=me.lid=De.blink,me.smile=0)}if(U.ride){let Me=U.go||0;me.wind=[-le*Me*.035,.012*Me,-Z*Me*.035],U.ride.kind==="scooter"?j(Bf(Oh,s,U),ae,me,U.ride.hands):j(Nf(Oh,s,U),ae,me),Ln.rest(I,re)}else if(U.mode==="bike"){let Me=Math.tan(Jt(U.tilt||0,-1,1)),ve=!U.coast&&!U.air&&!U.dash&&Me>(O.k>.5?.04:.08)&&U.v<9&&U.v>.8?1:0;O.k=ve,Hn.step(C,{v:U.v,lean:U.dash?1:0,stand:ve,coast:U.coast,air:U.air},re);let De=Hn.pose(C),Ce={yaw:Y,bank:U.bank||0,slope:Me},Te=Hn.body(C,De,{unit:1,at:[0,0,0],...Ce}),ie=Hn.parts(C,{at:ae,...Ce});me.wind=[-le*U.v*.035,.012*U.v,-Z*U.v*.035],j(Te,ae,me,{L:ie.wristL,R:ie.wristR}),Ln.rest(I,re);let Le=b.color.getRGB(u,Zt).toArray(),N=o.uInk.value.toArray();D.begin(),Cf(D,ie,0,Le,N.map((he,Fe)=>Hl(he,Le[Fe],.45)),!Ys),D.end()}else if(U.mode==="swim"){let Me=Math.sin(ce*1.7)*.05;U.dash&&!P.one&&P.push<.6&&Jr.pull(P),Jr.step(P,{v:U.v,under:U.surf?0:1,push:U.dash?1:Jt(U.v/3.4,0,.85)},re);let ve=kh(P.sp),De=Jr.body(P,Jr.pose(P,{}),{unit:1,at:[0,0,0],yaw:Y,pitch:U.pitch||0,bank:U.bank||0});P.hit&&U.surf&&(q=P.hit),me.wind=[-le*U.v*.05+Z*Me,.07*(1-ve)-(U.vy||0)*.05,-Z*U.v*.05-le*Me],j(De,ae,me),Ln.rest(I,re)}else{let Me=U.v,ve=kh((Me-1.9)/.9),De=re?(Me-$)/re:0;$=Me,Nh.step(g,Math.min(Me,2.4),re,U.slope||0),_.st.len=k*gy(Math.max(Me,2.2)),$s.step(_,{v:Math.max(Me,2.2),a:Jt(U.acc==null?De:U.acc,-5,5),slope:U.slope||0},re),!U.air&&Me>.4&&(q=Me>2.2?_.hit:g.hit);let Ce=U.hold?vy:N=>N,Te=ve<1?W(Ce(Nh.pose(g,Math.sin(ce*1.7)*.4)),Y):null;if(ve>0){let N=$s.pose(_,{dig:Jt((Me-4.5)/3.5,0,.55)});U.air&&(_.load=0),kl.body(R,_,N,re);let he=W(Ce(N),Y,U.bank);Te=Te?Ol(Te,he,ve):he}let ie=Jt(1-Me/.5,0,1);ie>0&&(Te=Ol(Te,dy(e,Y,Math.sin(ce*1.7),ce,p,U.hold),ie)),V>.01&&(Te=Ol(Te,W(U.climb?If(Jt((U.y-U.climb.from)/Math.max(.3,U.climb.y-U.climb.from),0,1)):Qr(U.vy||0,ce),Y),kh(V))),U.squat&&(Te=Ol(Te,W(Lf(U.squat,U.load?1:-1),Y),Jt(U.squat*3,0,1))),U.air||ve<=0?Ln.rest(I,re):Ln.step(I,_,re,{acc:U.acc||0,slope:U.slope||0});let Le=_.v;_.v=Me/s,kl.soft(R,_,Te,Y,re),_.v=Le,fd.forEach(([N],he)=>{let Fe=I.act[N],ke=R.mu,xe=kl.P.bulge;ke[he*4][0]=xe[0]*Fe[1]*c.muL,ke[he*4+1][0]=xe[1]*Fe[2]*c.muL,ke[he*4+2][0]=xe[2]*Fe[3]*c.muL,ke[he*4+3][0]=.006*Fe[8]*c.muU}),me.weight=R,n.set(Te,ae,me)}ee&&p&&ee.step(re,p.f,{smile:p.smile,joy:U.joy,body:U.body,t:ce}),this.lid=me.lid,a.set(I.act.L,0),a.set(I.act.R,Ln.N)}}}var yy={none:0,poplin:1,jersey:2,linen:3,denim:4,rib:5,organza:6,tights:7,skin:8,leather:9,rubber:10,wood:11,mesh:12,seer:13},_y=`${Fl}attribute vec4 si,sw;attribute vec3 ex;uniform vec4 uB[66];uniform vec4 uBr;uniform vec3 uLo,uSz,uAt,uSway,uHip;uniform vec4 uStick;uniform vec3 uAim;uniform vec3 uGrip,uHang[2],uJ[6],uArm[6];uniform vec3 uRope[16];uniform float uRopeOn;uniform float uInk,uSink,uDent,uH,uGrow,uPad,uEdge,uCape;uniform vec2 uLift,uSheet,uTuck,uDrape;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY,vS;uniform float uDen;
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
  vN=n;vP=p*uH+uAt;/* \u8F2A\u90ED\u7DDA\uFF1A\u5916\u3078\u5C11\u3057\u3075\u304F\u3089\u307E\u305B\u305F\u88CF\u306E\u9762 */if(uEdge>0.)vP+=n*max(.0004,distance(cameraPosition,vP)*uEdge);vec4 e=viewMatrix*vec4(vP,1.);gl_Position=projectionMatrix*e;/* \u5916\u306E\u670D\u307B\u3069\u3001\u5965\u884C\u304D\u3060\u3051\u5C11\u3057\u624B\u524D\u306B\u7F6E\u304F\uFF1A\u91CD\u306A\u308A\u304C\u3074\u3063\u305F\u308A\u306E\u6240\u3067\u3001\u4E0B\u306E\u670D\u3084\u808C\u304C\u3061\u3089\u3064\u304B\u306A\u3044 */e.z+=mix(uLift.x,uLift.y,smoothstep(1.19,1.25,q.y))-(uEdge>0.?max(uCape*.12,uInk):0.);/* y\uFF1D\u80A9\u3072\u3082\u306E\u6240 */e.z-=uSink*smoothstep(.185,.135,abs(q.x))*smoothstep(1.1,1.16,q.y);/* \u8155\u3092\u4E0B\u308D\u3059\u3068\u3001\u80A9\u306E\u808C\u304C\u524D\u3078\u3075\u304F\u3089\u3080\uFF1A\u305D\u3067\u3050\u308A\u306E\u6240\u306F\u3001\u5E03\u3092\u624B\u524D\u306B\u898B\u305B\u308B */if(uEdge>0.&&abs(q.x)<.06&&q.y>.7&&q.y<.93)e.z-=.03;/* \u307E\u305F\u306E\u6298\u308A\u76EE\u3067\u3001\u8F2A\u90ED\u7DDA\u304C\u9ED2\u3044\u7A74\u306B\u898B\u3048\u306A\u3044\u3088\u3046\u306B */vec4 g=projectionMatrix*e;gl_Position.z=g.z/g.w*gl_Position.w;}`,My=`${ns}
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
  gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),a);}`;function Hh(i,e,t,n){let s=o=>{let c=new ne(1,1,1);return o&&c.set(...[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)/255)),c},r=Object.assign({},Nt,i,{map:{value:t},uLo:{value:new ne(...e.lo)},uSz:{value:new ne(...e.hi.map((o,c)=>o-e.lo[c]))},uSheet:{value:new it(...e.size)},uBack:{value:new qe(...n.back?s(n.back).toArray():[0,0,0],n.back?1:0)},uTone:{value:n.tone&&n.tone.isVector3?n.tone:s(n.tone)},uBase:{value:s(n.base)},uUnder:{value:n.under&&n.under.isVector3?n.under:s(n.under)},uWeave:{value:yy[n.weave||"none"]},uAmt:{value:n.amt==null?n.weave&&n.weave!=="none"?1:0:n.amt},uAlpha:{value:n.alpha==null?1:n.alpha},uDen:{value:n.den||0},uGloss:{value:n.gloss||0},uScale:{value:n.scale||1},uGrow:{value:n.grow||0},uDepth:{value:0},uStick:{value:n.stick||new qe(0,0,0,0)},uAim:{value:n.aim||new ne(0,0,1)},uGrip:{value:n.grip||new ne},uCape:{value:n.cape||0},uEdge:{value:n.edge||0},uToon:{value:n.toon||0},uDrape:{value:new it(...n.drape||[2.2,1])},uDent:{value:n.dent||0},uSink:{value:n.sink||0},uRope:{value:n.rope||Array.from({length:16},()=>new ne)},uRopeOn:{value:n.rope?1:0},uInk:{value:n.ink||0},uDim:{value:new ne(...n.dim||[.95,1,1.12])},uFine:{value:new qe(...n.fine?n.fine.slice(0,4):[-9,-9,99,99])},uPad:{value:n.pad||0},uLift:{value:new it(n.lift||0,n.strap||n.lift||0)},uTuck:{value:new it(...n.tuck||[0,0])},uClip:{value:new it(...n.clip||[-9,9])}}),a=o=>new Lt(Object.assign({uniforms:r,vertexShader:_y,fragmentShader:My,side:Pt},o));return n.edge?[a({side:It})]:n.alpha<1?[a({colorWrite:!1,depthWrite:!0}),a({transparent:!0,depthWrite:!1,depthFunc:Ps})]:[a({})]}var by=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),Wh=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),wy=i=>"#"+i.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join(""),Oi=(i,e,t)=>{let n=Wh(i),s=Wh(e);return wy(n.map((r,a)=>r+(s[a]-r)*t))},ft=Math.PI*2,er=(i,e,t,n)=>{let[s,r,a,o]=i,c=0;for(let l=r-e;l<r+o+e;l+=e*.86,c++)for(let d=s-e+c%2*e/2;d<s+a+e;d+=e)n(d+(t()-.5)*e*.34,l+(t()-.5)*e*.34,t)},Gh=(i,e)=>{i.beginPath();let t=e.length,n=(r,a)=>[(r[0]+a[0])/2,(r[1]+a[1])/2],s=n(e[t-1],e[0]);i.moveTo(...s);for(let r=0;r<t;r++)i.quadraticCurveTo(...e[r],...n(e[r],e[(r+1)%t]));i.fill()},Vh={none(){},stripe(i,e,t){i.fillStyle=t.c;for(let n=Math.ceil(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)t.from!=null&&n<t.from||t.to!=null&&n>t.to||(i.fillRect(e[0],n,e[2],t.w),t.twin&&i.fillRect(e[0],n+t.w*2.1,e[2],t.w))},pin(i,e,t){i.fillStyle=t.c;let n=Math.ceil(e[2]/2/t.g);for(let s=-n;s<=n;s++){let r=s*t.g+(t.off||0);i.fillRect(r-t.w/2,e[1],t.w,e[3]),t.twin&&i.fillRect(r+t.w*1.6,e[1],t.w,e[3]),t.c2&&(i.fillStyle=t.c2,i.fillRect(r+t.g/2-t.w*.2,e[1],t.w*.4,e[3]),i.fillStyle=t.c)}},gingham(i,e,t){i.fillStyle=t.c,i.globalAlpha=.5;for(let n=Math.floor(e[0]/t.g)*t.g;n<e[0]+e[2];n+=t.g)i.fillRect(n,e[1],t.g/2,e[3]);for(let n=Math.floor(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)i.fillRect(e[0],n,e[2],t.g/2);i.globalAlpha=1},madras(i,e,t){let n=[[0,.5,t.c],[.62,.06,t.c2],[.76,.14,t.c3||t.c2],[.94,.03,t.c2]];for(let s of[0,1])for(let[r,a,o]of n){i.fillStyle=o,i.globalAlpha=.42;let c=e[s],l=c+e[2+s];for(let d=Math.floor(c/t.g)*t.g+r*t.g;d<l;d+=t.g)s?i.fillRect(e[0],d,e[2],a*t.g):i.fillRect(d,e[1],a*t.g,e[3])}i.globalAlpha=1},dots(i,e,t,n){i.fillStyle=t.c;let s=t.g,r=0;for(let a=Math.floor(e[1]/s)*s;a<e[1]+e[3]+s;a+=s*.5,r++)for(let o=Math.floor(e[0]/s)*s+r%2*s/2;o<e[0]+e[2]+s;o+=s)i.beginPath(),i.arc(o,a,t.w,0,ft),i.fill()},leaf(i,e,t,n){er(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*ft);let o=t.g*(.42+.16*a());if(a()<.62){i.fillStyle=a()<.5?t.c:t.c2;for(let c=-4;c<=4;c++)i.save(),i.rotate(c*.3),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.12,o*.5,0,o*(1-Math.abs(c)*.09)),i.quadraticCurveTo(-o*.12,o*.5,0,0),i.fill(),i.restore()}else{i.fillStyle=t.c3;for(let c=0;c<5;c++)i.save(),i.rotate(c*ft/5),Gh(i,[[0,0],[o*.3,o*.22],[o*.26,o*.56],[0,o*.5],[-o*.26,o*.56],[-o*.3,o*.22]]),i.restore();i.fillStyle=t.c4||t.c,i.beginPath(),i.arc(0,0,o*.1,0,ft),i.fill()}i.restore()})},floret(i,e,t,n){er(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*ft);let o=t.g*(.17+.07*a());i.strokeStyle=t.c2,i.lineWidth=t.g*.03,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.8,-o*1.1,o*.4,-o*2.3),i.stroke(),i.fillStyle=t.c2,Gh(i,[[o*.5,-o*1.2],[o*1.5,-o*1.1],[o*1.1,-o*1.8]]),i.fillStyle=a()<.7?t.c:t.c3||t.c;for(let c=0;c<5;c++)i.beginPath(),i.arc(Math.cos(c*ft/5)*o*.62,Math.sin(c*ft/5)*o*.62,o*.46,0,ft),i.fill();i.fillStyle=t.c4||"#f6d670",i.beginPath(),i.arc(0,0,o*.32,0,ft),i.fill(),i.restore()})},ripple(i,e,t,n){er(e,t.g,n,(s,r,a)=>{let o=3+Math.floor(a()*3),c=a()*ft,l=t.g*(.08+.03*a());i.strokeStyle=a()<.75?t.c:t.c2;for(let d=1;d<=o;d++)i.lineWidth=t.g*.022*(1.4-d/o*.7),i.beginPath(),i.ellipse(s,r,l*d*1.35,l*d*.8,0,c+d*.7,c+d*.7+ft*(.62+.3*a())),i.stroke();a()<.3&&(i.fillStyle=t.c3,i.beginPath(),i.arc(s+l,r+l*.4,t.g*.03,0,ft),i.fill())})},pinwheel(i,e,t,n){er(e,t.g,n,(s,r,a)=>{let o=t.g*(.24+.12*a()),c=[t.c,t.c2,t.c3];i.save(),i.translate(s,r),i.rotate(a()*ft);let l=Math.floor(a()*3);for(let d=0;d<4;d++)i.save(),i.rotate(d*ft/4),i.fillStyle=c[(l+d%2)%3],i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.quadraticCurveTo(o*.9,o*.62,o*.42,o*.46),i.closePath(),i.fill(),i.restore();i.fillStyle=t.c4||"#fff",i.beginPath(),i.arc(0,0,o*.13,0,ft),i.fill(),i.restore()})},asagao(i,e,t,n){er(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate((a()-.5)*1.2);let o=t.g*(.2+.07*a()),c=a()<.6?t.c:t.c2;i.strokeStyle=t.c3,i.lineWidth=t.g*.018,i.beginPath(),i.moveTo(-o*.6,-o*2),i.bezierCurveTo(o*1.4,-o*1.6,-o*1.3,-o*.7,0,0),i.stroke(),i.fillStyle=t.c3;for(let l of[-1,1])i.save(),i.translate(l*o*.7,-o*1.15),i.rotate(l*.7),Gh(i,[[0,-o*.5],[o*.42,-o*.05],[o*.2,o*.42],[0,o*.2],[-o*.2,o*.42],[-o*.42,-o*.05]]),i.restore();i.fillStyle=c,i.beginPath();for(let l=0;l<=40;l++){let d=l/40*ft,m=o*(1+.05*Math.cos(d*5));i.lineTo(Math.cos(d)*m,Math.sin(d)*m)}i.fill(),i.fillStyle="rgba(255,255,255,.86)";for(let l=0;l<5;l++)i.save(),i.rotate(l*ft/5),i.beginPath(),i.moveTo(-o*.05,0),i.lineTo(0,o*.86),i.lineTo(o*.05,0),i.fill(),i.restore();i.beginPath(),i.arc(0,0,o*.27,0,ft),i.fill(),i.restore()})},flock(i,e,t,n){i.fillStyle=t.c,er(e,t.g,n,(s,r,a)=>{i.beginPath();for(let o=0;o<6;o++){let c=o/6*ft;i.moveTo(s,r),i.arc(s+Math.cos(c)*t.w,r+Math.sin(c)*t.w,t.w*.5,0,ft)}i.fill()})},drops(i,e,t,n){for(let s=0;s<(t.n||420);s++){let r=t.bot+(t.top-t.bot)*n()**1.9,a=e[0]+e[2]*n(),o=.0012+.0042*n()**3;i.fillStyle=t.c2,i.globalAlpha=.5,i.beginPath(),i.ellipse(a+o*.25,r-o*.3,o,o*1.25,0,0,ft),i.fill(),i.globalAlpha=.95,i.fillStyle=t.c,i.beginPath(),i.ellipse(a,r,o*.86,o*1.08,0,0,ft),i.fill()}i.globalAlpha=1},dip(i,e,t){let n=i.createLinearGradient(0,t.from,0,t.to);n.addColorStop(0,t.c),n.addColorStop(1,t.c+"00"),i.fillStyle=n,i.fillRect(...e)},block(i,e,t){for(let[n,s,r]of t.b)i.fillStyle=r,i.fillRect(e[0],n,e[2],s-n)}},Sy={wave(i,e){i.strokeStyle=e.c,i.lineCap="round";for(let t=0;t<4;t++){i.lineWidth=.0075-t*.0012,i.beginPath();for(let n=0;n<=60;n++){let s=(n/60-.5)*e.s*(1-t*.13),r=-t*e.s*.115+Math.sin(n/60*ft*2.5+t*1.1)*e.s*.036;n?i.lineTo(s,r):i.moveTo(s,r)}i.stroke()}},two(i,e){i.fillStyle=e.c,i.fillRect(-e.s/2,.004,e.s,e.w||.012),i.fillStyle=e.c2||e.c,i.fillRect(-e.s/2,-.004-(e.w||.012),e.s,e.w||.012)},sun(i,e){i.fillStyle=e.c,i.beginPath(),i.arc(0,0,e.s*.3,0,ft),i.fill(),i.lineWidth=e.s*.055,i.strokeStyle=e.c2,i.lineCap="round";for(let t=0;t<14;t++){let n=t/14*ft;i.beginPath(),i.moveTo(Math.cos(n)*e.s*.39,Math.sin(n)*e.s*.39),i.lineTo(Math.cos(n)*e.s*(.47+.05*(t%2)),Math.sin(n)*e.s*(.47+.05*(t%2))),i.stroke()}},wheel(i,e){i.strokeStyle=e.c,i.lineWidth=e.s*.05;for(let t of[-.27,.27])i.beginPath(),i.arc(t*e.s,0,e.s*.2,0,ft),i.stroke();i.lineWidth=e.s*.04,i.lineJoin="round",i.beginPath(),i.moveTo(-.27*e.s,0),i.lineTo(-.1*e.s,.23*e.s),i.lineTo(.17*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.closePath(),i.moveTo(-.1*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.moveTo(.27*e.s,0),i.lineTo(.14*e.s,.32*e.s),i.lineTo(.21*e.s,.35*e.s),i.stroke()}};function gd(i,e,t){let[n,s]=i.size,r=document.createElement("canvas");r.width=Math.round(n*t),r.height=Math.round(s*t);let a=r.getContext("2d"),o=e.c||"#ffffff",c=e.edge||Oi(o,"#1c1830",.28),l=[...i.name+o].reduce((u,g)=>u*31+g.charCodeAt(0)>>>0,7),d=e.alpha<1;a.fillStyle=o,a.fillRect(0,0,r.width,r.height);let m=(u,g)=>{let _=i.panels[u];if(!_)return;let[R,I,C,P,k,V]=_;a.save(),a.beginPath(),a.rect((R-.005)*t,(I-.005)*t,(C+.01)*t,(P+.01)*t),a.clip(),a.setTransform(t,0,0,-t,(R-k)*t,(I+P+V)*t),g(a,[k-.01,V-.01,C+.02,P+.02],u),a.restore()},f=(u,g)=>u.forEach(_=>m(_,g)),v=(u,g,_,R)=>{a.strokeStyle=R||"#2a2444",a.lineCap="round",a.lineJoin="round";for(let I=5;I>0;I--)a.globalAlpha=_/5,a.lineWidth=g*I/5,a.beginPath(),u.length===4?(a.moveTo(...u[0]),a.bezierCurveTo(...u[1],...u[2],...u[3])):u.forEach((C,P)=>P?a.lineTo(...C):a.moveTo(...C)),a.stroke();a.globalAlpha=1},x=(u,g,_)=>{a.strokeStyle=g||c,a.lineWidth=_||.0016,a.setLineDash([.006,.0032]),a.beginPath(),u.forEach((R,I)=>I?a.lineTo(...R):a.moveTo(...R)),a.stroke(),a.setLineDash([])},E=(u,g,_)=>{a.strokeStyle=_||c,a.lineWidth=g||.002,a.beginPath(),u.forEach((R,I)=>I?a.lineTo(...R):a.moveTo(...R)),a.stroke()},M=["front","back","sleeve","sfront","sback","collar","pocket","eri","upper"].filter(u=>i.panels[u]),h=[].concat(e.print||[]);for(let u of h)f(u.on||M.filter(g=>g!=="eri"&&g!=="upper"),(g,_,R)=>Vh[u.p](g,_,u,by(l+R.length*977+R.charCodeAt(1))));e.sleeve&&m("sleeve",(u,g)=>{u.fillStyle=e.sleeve,u.fillRect(...g)});for(let[u,g]of Object.entries(e.parts||{}))m(u,(_,R)=>{_.fillStyle=g,_.fillRect(...R)});for(let u of e.mark||[])m(u.on,g=>{g.save(),g.translate(u.u,u.v),u.rot&&g.rotate(u.rot),Sy[u.m](g,u),g.restore()});let y=d?.4:1,S=i.name,A=i.panels.front?i.panels.front[5]+.03:0;if(/tee|singlet|camp|over|blouse|sheer|veil/.test(S)){for(let u of["front","back"])m(u,()=>{for(let g of[1,-1])v([[g*.215,1.15],[g*.17,1.135],[g*.12,1.11],[g*.07,1.1]],.02,.066*y),v([[g*.21,1.12],[g*.17,1.08],[g*.13,1.02],[g*.115,.95]],.02,.054*y),v([[g*.2,1],[g*.16,.985],[g*.1,.995],[g*.05,.98]],.02,.038*y),v([[g*.13,A+0],[g*.125,A+.06],[g*.14,A+.1],[g*.15,A+.15]],.024,.041*y)});m("sleeve",()=>{for(let u of[-.14,-.02,.1])v([[u,.17],[u+.02,.21],[u-.01,.25],[u+.015,i.hide.arm||.3]],.02,.046*y)})}if(/wide|shorts|runner/.test(S))for(let u of["front","back"])m(u,()=>{for(let g of[1,-1])v([[g*.02,.8],[g*.06,.825],[g*.1,.83],[g*.16,.86]],.022,.066),v([[g*.025,.78],[g*.06,.77],[g*.1,.745],[g*.14,.75]],.02,.05),v([[g*.11,.72],[g*.1,.6],[g*.115,.45],[g*.105,A]],.034,.041)});let T=Wh(o).reduce((u,g)=>u+g,0)<330,w=e.fold?e.fold:T?Oi(o,"#060a1c",.5):Oi(o,"#1b2c5e",.34),p=(u,g,_,R,I=.62)=>{let C=[],P=[];for(let k=0;k<=14;k++){let V=k/14,G=1-V,q=G*G*u[0]+2*G*V*g[0]+V*V*_[0],$=G*G*u[1]+2*G*V*g[1]+V*V*_[1],O=2*G*(g[0]-u[0])+2*V*(_[0]-g[0]),B=2*G*(g[1]-u[1])+2*V*(_[1]-g[1]),z=Math.hypot(O,B)||1,W=R*Math.sin(Math.PI*V**.7)*.5;C.push([q-B/z*W,$+O/z*W]),P.unshift([q+B/z*W*.35,$-O/z*W*.35])}a.fillStyle=w,a.globalAlpha=I,a.beginPath(),[...C,...P].forEach((k,V)=>V?a.lineTo(...k):a.moveTo(...k)),a.fill(),a.globalAlpha=1},b=u=>{u(1),u(-1)};if(S==="slim")for(let u of["front","back"])m(u,()=>b(g=>{let _=g*.072;e.press&&(E([[_+g*.0025,.9],[_+g*.0025,.3]],.0022,e.press+"55"),E([[_,.9],[_,.3]],.0018,w+"66")),E([[g*.2,.98],[g*.2,.18]],.0016,w),x([[g*.1965,.98],[g*.1965,.18]],c,.0012),p([g*.012,.8],[g*.05,.812],[g*.1,.835],.006,.26),g>0?(p([.13,.545],[.1,.52],[.06,.528],.007,.34),p([.035,.7],[.07,.66],[.085,.6],.007,.26)):p([-.12,.49],[-.09,.478],[-.05,.492],.006,.3),p([g*.055,.985],[g*.06,.95],[g*.063,.9],.006);for(let[R,I,C,P]of[[.03,.3,.12,.009],[.16,.275,.07,.01],[.035,.25,.13,.009],[.15,.232,.06,.008],[.04,.215,.14,.007]])p([g*R,I+.012],[g*(R+C)/2,I-.012],[g*C,I+.004],P,.5)}));if(S==="cape"&&e.bind)for(let u of["front","back"])m(u,(g,_)=>{let R=C=>.965-.12*Math.cos(C-.85)-.09*Math.max(0,Math.cos(C-.85))**5;g.fillStyle=e.bind,g.beginPath();let I=[];for(let C=0;C<=160;C++){let P=_[0]+_[2]*C/160,k=u==="front"?P/.24:-Math.sign(P||1)*(Math.PI-Math.abs(P)/.24);I.push([P,R(k)+.011])}g.moveTo(_[0],_[1]),I.forEach(C=>g.lineTo(...C)),g.lineTo(_[0]+_[2],_[1]),g.fill()});if(S==="cape")for(let u of["front","back"])m(u,()=>{for(let[g,_,R]of[[-.3,.98,.022],[-.19,.9,.026],[-.08,.86,.02],[.04,.8,.026],[.14,.86,.02],[.25,.84,.028],[.34,.98,.02]])p([g*.62,1.27],[g*.92,1.12],[g*1.06,_],R)});if(S==="kachi"&&(m("front",()=>{for(let[u,g,_,R,I]of[[[.085,1.2],[.06,1.1],[-.09,1.012],.012,.42],[[.13,1.13],[.07,1.05],[-.08,1.004],.012,.42],[[.14,1.06],[.06,1.015],[-.075,.998],.009,.36],[[-.13,1.1],[-.125,1.05],[-.11,1.01],.009,.36],[[-.1,.965],[0,.93],[.1,.8],.016,.4],[[-.1,.96],[-.03,.86],[.02,.66],.018,.4],[[-.105,.96],[-.1,.85],[-.07,.6],.014,.34],[[-.12,.96],[-.2,.85],[-.24,.62],.014,.34],[[.17,.95],[.21,.8],[.24,.55],.016,.3]])p(u,g,_,R,I)}),m("back",()=>{for(let[u,g,_,R,I]of[[[-.1,1.2],[-.09,1.1],[-.06,1.01],.01,.34],[[.1,1.2],[.09,1.1],[.05,1.01],.01,.34],[[-.08,.96],[-.12,.8],[-.17,.5],.018,.34],[[.02,.96],[.02,.8],[.05,.42],.018,.34],[[.11,.96],[.15,.8],[.22,.5],.018,.34]])p(u,g,_,R,I)}),m("sash",(u,g)=>{u.strokeStyle=w,u.globalAlpha=.5,u.lineWidth=.0016;for(let _ of[.02,.031,.041])u.beginPath(),u.moveTo(g[0],_),u.lineTo(g[0]+g[2],_+.002),u.stroke();u.globalAlpha=1})),S==="strawhat"){let u=g=>{for(let _=0;_<46;_++){let R=_/46;g(R,_)}};m("brim",g=>{u((_,R)=>{let I=.31*_;g.strokeStyle=R%2?"#dfc288":"#efdbae",g.lineWidth=.007,g.beginPath(),g.ellipse(0,0,I+.001,I+.02*_+.001,0,0,ft),g.stroke(),g.strokeStyle="#b58b4c",g.globalAlpha=.55,g.lineWidth=9e-4,g.beginPath(),g.ellipse(0,0,I+.0035,I+.02*_+.0035,0,0,ft),g.stroke(),g.globalAlpha=.4;let C=Math.max(8,Math.round(I*ft/.0075));for(let P=0;P<C;P++){let k=P/C*ft,V=(P+R)%2?1:-1;g.beginPath(),g.moveTo(Math.cos(k)*(I-.003),Math.sin(k)*(I+.02*_-.003)),g.lineTo(Math.cos(k+V*.0035/Math.max(I,.01))*(I+.003),Math.sin(k+V*.0035/Math.max(I,.01))*(I+.02*_+.003)),g.stroke()}g.globalAlpha=1})}),m("crown",(g,_)=>{for(let R=1.48,I=0;R<1.65;R+=.0067,I++){g.fillStyle=I%2?"#dfc288":"#efdbae",g.fillRect(_[0],R,_[2],.0067),g.fillStyle="#b58b4c88",g.fillRect(_[0],R,_[2],9e-4),g.strokeStyle="#b58b4c66",g.lineWidth=9e-4;for(let C=-.45;C<.45;C+=.0075)g.beginPath(),g.moveTo(C,R),g.lineTo(C+(I%2?.0035:-.0035),R+.0067),g.stroke()}})}if(S==="midriff"&&(m("front",()=>{v([[0,1.1],[6e-4,1.07],[-6e-4,1.035],[0,1]],.012,.1,"#b0705c"),v([[0,1.0005],[4e-4,.9985],[0,.9965],[0,.995]],.006,.5,"#8a4a3c")}),m("back",()=>v([[0,1.18],[0,1.1],[0,1.03],[0,.96]],.016,.14,"#b0705c"))),S==="maki"&&(m("front",()=>{for(let[u,g,_,R,I,C]of[[-.1,.96,-.16,.45,.018,.34],[-.03,.96,-.05,.4,.018,.34],[.05,.96,.06,.62,.014,.4],[-.17,.92,-.27,.5,.016,.3],[.09,.965,0,.84,.01,.4],[.09,.97,-.08,.93,.008,.4]])p([u,g],[(u+_)/2,(g+R)/2+.03],[_,R],I,C)}),m("back",()=>{for(let u of[-.13,-.07,-.01,.06,.12])p([u,.96],[u*1.4,.75],[u*2.1,.4],.018,.34)})),S==="bando"&&m("front",()=>b(u=>{for(let[g,_,R]of[[1.185,1.15,.009],[1.155,1.14,.008],[1.12,1.13,.008]])p([u*.13,g],[u*.07,(g+_)/2],[u*.006,_],R,.36)})),S==="kazenuno")for(let u of["back"])m(u,()=>b(g=>{for(let[_,R,I,C,P]of[[.02,1.2,.03,.6,.014],[.06,1.2,.09,.6,.014],[.1,1.15,.16,.62,.014]])p([g*_,R],[g*(_+I)/2,(R+C)/2],[g*I,C],P,.3)}));if(S==="dogi")for(let u of["front","back"])m(u,()=>b(g=>{p([g*.1,.96],[g*.115,.85],[g*.12,.66],.013,.34),p([g*.165,.86],[g*.17,.75],[g*.165,.62],.012,.3)}));if(/^(halter|bando|yback|maki|kumiobi)$/.test(S)&&(m("band",(u,g)=>{u.fillStyle=e.band||o,u.fillRect(...g),e.band2&&(u.fillStyle=e.band2,u.fillRect(g[0],.008,g[2],.0035))}),m("obi",(u,g)=>{for(let _ of[.967,.972,.977,.987,.992,.997])E([[g[0],_],[g[0]+g[2],_]],9e-4,c)}),m("end",(u,g)=>{for(let _ of[-.009,-.0045,0,.0045,.009])E([[_,g[1]],[_,g[1]+g[3]]],9e-4,c)})),S==="yback"&&e.wing&&f(["front","back"],u=>b(g=>{u.fillStyle=e.wing,u.beginPath(),u.moveTo(g*.2,1.06),u.lineTo(g*.105,1.06),u.quadraticCurveTo(g*.1,1.13,g*.135,1.2),u.lineTo(g*.2,1.24),u.fill(),u.strokeStyle=e.wing2,u.lineWidth=.003,u.beginPath(),u.moveTo(g*.105,1.06),u.quadraticCurveTo(g*.1,1.13,g*.135,1.2),u.stroke()})),S==="handwrap"&&m("cloth",(u,g)=>{u.strokeStyle=c,u.lineWidth=9e-4;for(let _=.4;_<.66;_+=.0085)u.beginPath(),u.moveTo(g[0],_),u.lineTo(g[0]+g[2],_+.012),u.stroke()}),S==="jump"){for(let u of["front","back"])m(u,()=>b(g=>{p([g*.15,1.1],[g*.11,1.06],[g*.09,1],.009,.4),x([[g*.02,1.2],[g*.02,1.2]],c)}));m("front",()=>{E([[0,1.11],[0,.95]],.0022,w),x([[.007,1.11],[.007,.95]],c,.0012),x([[-.007,1.11],[-.007,.95]],c,.0012)}),m("back",()=>E([[0,1.3],[0,.95]],.0016,w)),m("pocket",(u,g)=>{x([[g[0],1.0535],[g[0]+g[2],1.0535]],c,.0011)})}if(S==="bell")for(let u of["front","back"])m(u,()=>b(g=>{let _=g*.078;E([[_,.98],[_+g*.02,.09]],.0016,w+"88"),E([[g*.2,.98],[g*.2,.05]],.0016,w),x([[g*.1965,.98],[g*.1965,.05]],c,.0012);for(let[R,I,C,P,k]of[[.05,.5,.025,.12,.014],[.12,.46,.15,.13,.016],[.085,.4,.09,.14,.012]])p([g*R,I],[g*(R+C)/2,(I+P)/2],[g*C,P],k,.34);p([g*.012,.8],[g*.05,.812],[g*.1,.835],.007,.3),p([g*.12,.55],[g*.08,.53],[g*.04,.545],.007,.32)}));if(S==="shirt"){for(let u of["front","back"])m(u,()=>b(g=>{p([g*.16,1.14],[g*.12,1.1],[g*.09,1.09],.008,.36)}));m("cuff",(u,g)=>{u.fillStyle=Oi(o,"#ffffff",.12),u.fillRect(...g),x([[g[0],.008],[g[0]+g[2],.008]],c,.0012)}),m("sleeve",()=>{for(let u of[-.12,.03,.14])p([u,.27],[u+.015,.23],[u+.05,.215],.008,.36)})}if(/^(muffler|tails)$/.test(S)&&f(["wool","wool2"],(u,g)=>{if(S==="tails"){u.fillStyle=c;for(let _ of[-.52,-.545,-.64,-.665])u.fillRect(g[0],_,g[2],.0075);for(let _ of[-.022,.004,.024])p([_,0],[_*1.3,-.3],[_*.9,-.6],.006,.4)}else for(let _=-8;_<=8;_++)p([_*.032,.02],[_*.032+.03,.15],[_*.032+.02,.28],.008,.45)}),S==="watch"&&m("face",(u,g)=>{u.fillStyle=e.dial,u.fillRect(...g),u.strokeStyle=e.mark,u.lineCap="round";for(let _=0;_<12;_++){let R=_/12*ft,I=_%3?.0105:.0095;u.lineWidth=_%3?6e-4:.0012,u.beginPath(),u.moveTo(Math.cos(R)*I,.02+Math.sin(R)*I),u.lineTo(Math.cos(R)*.0117,.02+Math.sin(R)*.0117),u.stroke()}u.lineWidth=.0012,u.beginPath(),u.moveTo(0,.02),u.lineTo(.004,.0255),u.moveTo(0,.02),u.lineTo(-.0065,.0225),u.stroke()}),S==="visor"&&e.band2&&m("band",(u,g)=>{u.fillStyle=e.band2,u.fillRect(g[0],1.4985,g[2],.004)}),/^(flow|linenpant)$/.test(S))for(let u of["front","back"])m(u,()=>b(g=>{E([[g*.075,.99],[g*.082,.7],[g*.09,A]],.0016,w+"88");for(let[_,R,I,C,P]of[[.05,.93,.05,.5,.013],[.12,.95,.14,.42,.015],[.03,.62,.045,A+.04,.014],[.17,.7,.18,A+.05,.016]])p([g*_,R],[g*(_+I)/2+g*.008,(R+C)/2],[g*I,C],P,.3)}));if(S==="haori"){for(let u of["front","back"])m(u,()=>b(g=>{for(let[_,R,I,C,P]of[[.1,1.2,.13,.7,.016],[.15,1.1,.24,.5,.02],[.2,.95,.36,.42,.02],[.05,1,.07,.45,.016]])p([g*_,R],[g*(_+I)/2,(R+C)/2-.05],[g*I,C],P,.3)}));m("sleeve",()=>{for(let u of[-.2,-.08,.05,.18])p([u,.17],[u+.02,.28],[u-.01,.42],.012,.3)})}/^(vtop|vback)$/.test(S)&&(m("front",()=>b(u=>{p([u*.14,1.07],[u*.11,1.02],[u*.1,.98],.009,.32),p([u*.05,1.08],[u*.045,1.03],[u*.05,.98],.008,.26)})),m("back",()=>b(u=>{p([u*.14,1.12],[u*.1,1.06],[u*.08,.98],.009,.3)}))),S==="obisash"&&m("sash",(u,g)=>{for(let _=0;_<9;_++){u.fillStyle=_%2?w:Oi(o,"#ffffff",.25),u.globalAlpha=.35,u.beginPath();for(let R=0;R<=60;R++){let I=g[0]+g[2]*R/60;u.lineTo(I,.985+_*.0088+.003*Math.sin(I*22+_*2))}for(let R=60;R>=0;R--){let I=g[0]+g[2]*R/60;u.lineTo(I,.988+_*.0088+.003*Math.sin(I*22+_*2)+.0014*Math.sin(I*40))}u.fill()}u.globalAlpha=1}),S==="basket"&&m("weave",(u,g)=>{for(let R=0,I=g[1];I<g[1]+g[3];I+=.0115,R++)for(let C=0,P=g[0];P<g[0]+g[2];P+=.0115*1.6,C++){let k=(C+R)%2;u.fillStyle=k?o:Oi(o,c,.4),u.fillRect(P,I,.0115*1.6,.0115),u.fillStyle=c,u.globalAlpha=.6,k?(u.fillRect(P,I,.0115*1.6,.0012),u.fillRect(P,I+.0115*.5,.0115*1.6,7e-4)):(u.fillRect(P,I,.0014,.0115),u.fillRect(P+.0115*.8,I,7e-4,.0115)),u.globalAlpha=1}e.band&&(u.fillStyle=e.band,u.fillRect(g[0],-.222,g[2],.024))}),S==="scarf"&&m("silk",(u,g)=>{u.fillStyle=e.c2,u.fillRect(g[0],.0125,g[2],.0022),u.fillRect(g[0],-.0147,g[2],.0022),u.strokeStyle=e.c2,u.lineWidth=.0013;for(let _=g[0];_<g[0]+g[2];_+=.022)for(let R of[.004,.0072])u.beginPath(),u.arc(_,-.004,R,0,Math.PI),u.stroke()});let D=e.stitch===void 0?c:e.stitch;if(i.panels.front&&D&&(f(["front","back"],(u,g)=>{if(!/yukata|vtop|vback/.test(S))for(let _ of[.016,.0185])x([[g[0],A+_+(S==="blouse"?.02:0)],[g[0]+g[2],A+_+(S==="blouse"?.02:0)]],D)}),m("sleeve",(u,g)=>{let _=g[1]+g[3]-.04;x([[g[0],_-.016],[g[0]+g[2],_-.016]],D)})),/wide|shorts|runner|slim|flow|linenpant|bell/.test(S)&&(m("front",()=>{E([[0,.99],[0,.8]],.0016),/runner|flow|linenpant/.test(S)||(a.strokeStyle=c,a.lineWidth=.0016,a.beginPath(),a.moveTo(.022,.97),a.lineTo(.022,.88),a.quadraticCurveTo(.018,.862,0,.855),a.stroke());for(let u of[1,-1])a.strokeStyle=c,a.lineWidth=.0022,a.beginPath(),a.moveTo(u*.105,.965),a.quadraticCurveTo(u*.12,.9,u*.2,.885),a.stroke()}),m("back",()=>{if(E([[0,.99],[0,.8]],.0016),!/runner|flow|linenpant/.test(S))for(let u of[1,-1]){let g=u*.095;E([[g-.045,.915],[g+.045,.915],[g+.045,.835],[g,.815],[g-.045,.835],[g-.045,.915]],.0018)}}),e.side&&f(["front","back"],(u,g,_)=>{u.fillStyle=e.side;for(let R of[1,-1])u.fillRect(R>0?.212:-.4,g[1],.188,g[3])}),m("rib",(u,g)=>{u.fillStyle=e.waist||o,u.fillRect(...g),e.cord&&(u.strokeStyle=e.cord,u.lineWidth=.004)})),m("rib",(u,g)=>{e.rib&&(u.fillStyle=e.rib,u.fillRect(...g))}),m("pocket",(u,g)=>{E([[g[0]+.02,g[1]+g[3]-.042],[g[0]+g[2]-.02,g[1]+g[3]-.042]],.0018)}),m("collar",()=>{}),m("button",(u,g)=>{u.fillStyle=e.button||Oi(o,"#ffffff",.6),u.fillRect(...g),u.fillStyle="rgba(30,20,40,.55)";for(let[_,R]of[[-1,-1],[1,1],[-1,1],[1,-1]])u.beginPath(),u.arc(_*.0011,.01+R*.0011,7e-4,0,ft),u.fill()}),S==="yukata"&&(m("front",(u,g)=>v([[-.03,.9],[-.05,.7],[-.045,.4],[-.06,.1]],.016,.16)),m("back",()=>E([[0,.08],[0,1.4]],.0016)),f(["sfront","sback"],(u,g)=>{v([[.2,1.2],[.24,1.1],[.23,1],[.27,.93]],.016,.13),v([[.36,1.2],[.34,1.1],[.38,1],[.36,.93]],.016,.11)}),m("eri",(u,g)=>{u.fillStyle=e.eri||o,u.fillRect(...g)}),m("obi",(u,g)=>{u.fillStyle=e.obi,u.fillRect(...g),Vh.stripe(u,g,{w:.0035,g:.027,c:e.obi2}),u.fillStyle=e.obi3||e.obi2,u.fillRect(g[0],1.044,g[2],.009)}),m("knot",(u,g)=>{u.fillStyle=e.obi,u.fillRect(...g),Vh.stripe(u,g,{w:.0035,g:.027,c:e.obi2}),v([[-.17,.05],[-.1,.02],[-.05,.02],[-.02,.012]],.013,.3),v([[.17,.05],[.1,.02],[.05,.02],[.02,.012]],.013,.3)})),i.kind==="shoe"){let u=e.sole||"#f6f3ea",g=i.panels.upper&&(_=>m("upper",(R,I)=>{for(let C of[0,.16])R.save(),R.beginPath(),R.rect(I[0],C?.158:-.02,I[2],C?.2:.178),R.clip(),R.translate(0,C),_(R,I),R.restore()}));m("sole",(_,R)=>{if(_.fillStyle=u,_.fillRect(...R),e.sole2&&(_.fillStyle=e.sole2,_.fillRect(R[0],S==="canvas"?.014:-.02,R[2],S==="canvas"?.004:.027)),S==="espa")for(let I=0;I<90;I++)_.fillStyle=I%2?"#c79a5a":"#e4c48a",_.save(),_.translate(-.15+I*.0037,0),_.transform(1,0,.6,1,0,0),_.fillRect(0,-.02,.0037,.06),_.restore()}),S==="racer"&&g(_=>{_.fillStyle=e.c2,_.beginPath(),_.moveTo(-.11,0),_.lineTo(-.045,0),_.quadraticCurveTo(-.045,.06,-.07,.125),_.lineTo(-.12,.125),_.fill(),_.beginPath(),_.moveTo(.145,0),_.lineTo(.09,0),_.quadraticCurveTo(.098,.028,.08,.08),_.lineTo(.15,.08),_.fill(),_.strokeStyle=e.c3,_.lineWidth=.007,_.lineCap="round";for(let R of[0,.014])_.beginPath(),_.moveTo(-.034+R,.028),_.quadraticCurveTo(.012+R,.034,.036+R,.062),_.stroke()}),S==="hitop"&&(g(_=>{x([[-.045,.02],[-.04,.12]],e.c3||c),x([[.05,.02],[.034,.055],[.03,.125]],e.c3||c),_.fillStyle=e.c2,_.beginPath(),_.moveTo(-.13,0),_.lineTo(-.06,0),_.quadraticCurveTo(-.055,.05,-.085,.075),_.lineTo(-.13,.075),_.fill(),x([[-.062,.02],[-.06,.05],[-.085,.072]],e.c3||c),_.beginPath(),_.moveTo(.097,0),_.quadraticCurveTo(.09,.04,.1,.07),_.lineTo(.17,.07),_.lineTo(.17,0),_.fill(),x([[.094,.02],[.091,.04],[.098,.065]],e.c3||c)}),m("sole",(_,R)=>{_.fillStyle=e.sole,_.fillRect(...R),_.fillStyle=e.sole2,_.fillRect(R[0],.0165,R[2],.0035)}),m("cap",(_,R)=>{_.fillStyle=u,_.fillRect(...R)}),m("lace",(_,R)=>{_.fillStyle=e.lace,_.fillRect(...R)})),S==="canvas"&&g(_=>{x([[-.03,.02],[-.028,.1]],e.c3||c),x([[.022,.02],[.03,.05],[.02,.09]],e.c3||c),_.fillStyle=e.c2||c,_.fillRect(-.105,.05,.022,.06)}),m("cap",(_,R)=>{_.fillStyle=u,_.fillRect(...R)}),m("lace",(_,R)=>{_.fillStyle=e.lace||"#ffffff",_.fillRect(...R)}),S==="wedge"&&m("sole",(_,R)=>{for(let I=0;I<6;I++)for(let C=0;C<95;C++)_.fillStyle=(I+C)%2?"#c79a5a":"#e4c48a",_.save(),_.translate(-.16+C*.0038,-.034+I*.0068),_.transform(1,0,I%2?.5:-.5,1,0,0),_.fillRect(0,0,.0038,.0068),_.restore()}),S==="sport"&&g(_=>{_.fillStyle=e.c2||c,_.fillRect(-.15,.046,.32,.0014),_.fillRect(-.15,.053,.32,.0014)}),m("buckle",(_,R)=>{_.fillStyle=e.metal||"#e6d3a0",_.fillRect(...R)}),m("wood",(_,R)=>{_.fillStyle=e.wood||"#d9b07c",_.fillRect(...R),e.top&&(_.fillStyle=e.top,_.fillRect(R[0],.0065,R[2],.02))}),m("strap",(_,R)=>{if(_.fillStyle=e.strap||"#c8354a",_.fillRect(...R),e.strap2){_.fillStyle=e.strap2;for(let I=0;I<26;I++)_.beginPath(),_.arc(-.1+I*.008,.03+I%2*.004-.002,.0011,0,ft),_.fill()}})}return/legs|ankles/.test(S)&&e.leg&&m("skin",(u,g)=>{let _=e.leg;if(_.p==="dots"){u.fillStyle=_.c;for(let C=0,P=.1;P<.8;P+=.02,C++)for(let k=-.36+C%2*.0125;k<.36;k+=.025)u.beginPath(),u.arc(k,P,.0034,0,ft),u.fill()}let R=.3456,I=C=>{for(let P of[-.18,.18])u.save(),u.beginPath(),u.rect(P-.178,0,.356,.9),u.clip(),u.translate(P,0),C(),u.restore()};if(_.p==="ribs"&&I(()=>{let C=R/36;for(let P=-19;P<=19;P++)u.fillStyle=_.c,u.fillRect((P+.5)*C-C*.2,0,C*.4,.9),u.fillStyle=_.c2,u.fillRect(P*C-C*.14,0,C*.28,.9)}),_.p==="cable"&&I(()=>{let C=R/6,P=.036,k=.0112;for(let V=-3;V<=3;V++){let G=V*C;for(let q of[-.5,-.4,.4,.5])u.fillStyle=_.c,u.fillRect(G+q*C-.0011,0,.0022,.9);u.fillStyle=Oi(o,_.c,.45),u.fillRect(G-k*1.55,0,k*3.1,.9);for(let q=-P;q<.9;q+=P/2)for(let[$,O]of[[.0118,_.c],[.0088,o],[.0036,_.c2]])u.strokeStyle=O,u.lineWidth=$,u.lineCap="round",u.beginPath(),u.moveTo(G-k*.78,q),u.bezierCurveTo(G-k*.78,q+P*.3,G+k*.78,q+P*.22,G+k*.78,q+P*.52),u.stroke()}}),_.p==="net"&&I(()=>{let C=R/34,P=C*1.35;u.strokeStyle=u.fillStyle=_.c,u.lineWidth=_.w||.0014;for(let k=-100;k<40;k++)for(let V of[1,-1])u.beginPath(),u.moveTo(V*k*C,0),u.lineTo(V*(k*C+.9/P*C),.9),u.stroke();for(let k=0;k*P/2<.9;k++)for(let V=-18;V<=18;V++)u.beginPath(),u.arc((V+k%2/2)*C,k*P/2,.0013,0,ft),u.fill()}),_.p==="argyle"&&I(()=>{let C=R/6,P=.098;for(let k=-1;k*P/2<.95;k++)for(let V=-4;V<=4;V++){let G=(V+(k&1)/2)*C,q=k*P/2;u.fillStyle=k&1?_.c:_.c2,u.beginPath(),u.moveTo(G,q-P/2),u.lineTo(G+C/2,q),u.lineTo(G,q+P/2),u.lineTo(G-C/2,q),u.fill()}u.strokeStyle=_.c3,u.lineWidth=.0013,u.setLineDash([.004,.002]);for(let k=-30;k<30;k++)for(let V of[1,-1])u.beginPath(),u.moveTo((k+.25)*C*V,0),u.lineTo((k+.25+.9/P)*C*V,.9),u.stroke();u.setLineDash([])}),_.p==="flora"&&I(()=>{let C=R/4;u.fillStyle=u.strokeStyle=_.c,u.lineCap="round";for(let P=-3;P<=3;P++){let k=P*C,V=(P&1)*.06;u.lineWidth=.0016,u.beginPath();for(let G=0;G<=.9;G+=.006){let q=k+Math.sin((G+V)/.12*ft)*C*.2;G?u.lineTo(q,G):u.moveTo(q,G)}u.stroke();for(let G=-.12+V;G<.95;G+=.06){let q=Math.round((G-V)/.06),$=q%2?1:-1,O=k+$*C*.2;u.save(),u.translate(O+$*.006,G+.03-.03*(q%2,0));for(let B=0;B<5;B++)u.save(),u.rotate(B*ft/5+q),u.beginPath(),u.ellipse(0,.0082,.0046,.0066,0,0,ft),u.fill(),u.restore();u.restore();for(let B of[-1,1])u.save(),u.translate(k-$*C*.12,G+.012*B),u.rotate($*(.9+.5*B)),u.beginPath(),u.ellipse(0,.007,.0028,.0075,0,0,ft),u.fill(),u.restore()}}}),_.p==="rib"){u.fillStyle=_.c;for(let C=-.36;C<.36;C+=.0125)u.fillRect(C,0,.0036,.9)}if(_.p==="seam"){u.fillStyle=_.c;for(let C of[-.18,.18])u.fillRect(C+Math.sign(C)*.079,0,.007,.9)}if(_.p==="panel"){u.fillStyle=_.c;for(let C of[-1,1])u.beginPath(),u.moveTo(C*.235,.8),u.bezierCurveTo(C*.235,.6,C*.27,.5,C*.25,.3),u.lineTo(C*.262,.1),u.lineTo(C*.285,.1),u.bezierCurveTo(C*.275,.3,C*.3,.5,C*.262,.8),u.fill()}if(_.p==="diamond"){u.strokeStyle=_.c,u.lineWidth=.0016;let C=.03;for(let P=-1.2;P<1.2;P+=C)u.beginPath(),u.moveTo(P,0),u.lineTo(P+.42,.9),u.moveTo(P,0),u.lineTo(P-.42,.9),u.stroke()}}),r}var cs={weave:"poplin"},$r={weave:"jersey"},_n={weave:"linen"},Ay={weave:"denim"};var Jw={nagi:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u80CC\u4E2D\u3060\u3051\u306B\u3001\u6CE2\u306E\u3057\u3057\u3085\u3046",wear:[["tee",{...$r,c:"#eef1ee",rib:"#dfe5e3",mark:[{on:"back",m:"wave",u:0,v:1.13,s:.2,c:"#2f7f95"}]}],["wide",{..._n,c:"#39607c",edge:"#22415a",waist:"#33566f"}]],shoe:["canvas",{c:"#e9e4d6",c2:"#39607c",lace:"#ffffff",sole2:"#39607c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u8272\u306E\u30B7\u30A2\u30FC\u30B7\u30E3\u30C4\u3092\u3001\u767D\u3044\u30BF\u30F3\u30AF\u30C8\u30C3\u30D7\u306B\u91CD\u306D\u308B",wear:[["singlet",{...$r,c:"#f6f3ea"}],["shorts",{..._n,c:"#2f4f6b",waist:"#2f4f6b"}],["sheer",{weave:"organza",c:"#8fd3e8",alpha:.4,edge:"#4f9db8",button:"#ffffff"}]],shoe:["strappy",{c:"#8a6a4c",sole:"#c9a57c"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"3\u6BB5\u306E\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u4E0B\u3078\u884C\u304F\u307B\u3069\u3001\u8272\u304C\u6DF1\u3044",wear:[["dress",{weave:"poplin",c:"#dcecee",edge:"#7fa9b4",print:[{p:"block",b:[[.2,.488,"#5f9fb4"],[.488,.738,"#9cc8d2"]]}]}]],shoe:["espa",{..._n,c:"#f4efe2"}]},{id:"run",n:"\u904B\u52D5",say:"\u8EFD\u3044\u7DE8\u307F\u76EE\u306E\u30B7\u30E3\u30C4\u3068\u3001\u3072\u3056\u4E0B\u307E\u3067\u306E\u904B\u52D5\u7528\u30BF\u30A4\u30C4",wear:[["singlet",{weave:"mesh",c:"#2a8c9c",edge:"#17606e",mark:[{on:"back",m:"two",u:0,v:1.12,s:.16,w:.02,c:"#f2b84a",c2:"#dff0ee"}]}],["runner",{weave:"poplin",c:"#1f3344",side:"#dff0ee",waist:"#16283a"}]],tights:{c:"#22313f",den:.985,hem:.3,foot:0,leg:{p:"panel",c:"#2f5e70"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#f2b84a",c2:"#e08a2c",c3:"#ffffff",sole:"#ffffff",sole2:"#2a8c9c"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u767D\u5730\u306B\u3001\u85CD\u306E\u6C34\u306E\u8F2A",wear:[["yukata",{...cs,c:"#f3f4ef",edge:"#c9d3d6",eri:"#f3f4ef",print:[{p:"ripple",g:.135,c:"#27517e",c2:"#5d9bb8",c3:"#d9604f"}],obi:"#27517e",obi2:"#4b7ba6",obi3:"#e8c56a"}]],shoe:["geta",{wood:"#c99a64",strap:"#27517e",strap2:"#ffffff"}]}],ren:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u5927\u304D\u306A\u8449\u306E\u958B\u895F\u30B7\u30E3\u30C4",wear:[["camp",{weave:"poplin",c:"#f4c23a",edge:"#b9841c",button:"#fff6dc",print:[{p:"leaf",g:.125,c:"#1f5f58",c2:"#2f8a6c",c3:"#e4503f",c4:"#fbe7a6"}]}],["shorts",{...Ay,c:"#34507e",edge:"#d99a4a",stitch:"#d99a4a",waist:"#34507e"}]],shoe:["sport",{c:"#e4503f",c2:"#f7d9a0",sole:"#2a2f3c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u7389\u306E\u30C1\u30E5\u30FC\u30EB\u3092\u3001\u8D64\u3044\u30B9\u30AB\u30FC\u30C8\u306B\u91CD\u306D\u308B",wear:[["tee",{...$r,c:"#fbf7ec",rib:"#e4503f",hemTuck:1,print:[{p:"stripe",w:.009,g:.034,c:"#26304a",from:.9,to:1.2}]}],["skirt",{...cs,c:"#d8463c",waist:"#d8463c",rib:"#26304a"}],["tulle",{weave:"organza",c:"#ffc9bd",alpha:.26,edge:"#f2a497",stitch:null,print:[{p:"dots",g:.085,w:.0062,c:"#26304a"}]}]],tights:{c:"#26304a",den:.72,leg:{p:"dots",c:"#141a2c"}},shoe:["canvas",{c:"#e4503f",c2:"#26304a",lace:"#ffffff",sole2:"#26304a"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u683C\u5B50\u306E\u30B7\u30E3\u30C4\u3092\u7FBD\u304A\u308B",wear:[["tee",{...$r,c:"#26304a",rib:"#26304a",mark:[{on:"front",m:"sun",u:0,v:1.1,s:.15,c:"#f4c23a",c2:"#f4c23a"}]}],["shorts",{..._n,c:"#f1e6cc",waist:"#f1e6cc"}],["over",{..._n,c:"#fbf3df",edge:"#c96f4a",print:[{p:"madras",g:.105,c:"#e8743c",c2:"#2b8c8c",c3:"#f4c23a"}]}]],shoe:["espa",{...cs,c:"#e8743c"}]},{id:"run",n:"\u904B\u52D5",say:"\u5927\u304D\u306A\u6C34\u7389\u3068\u3001\u5DE6\u53F3\u3067\u8272\u306E\u3061\u304C\u3046\u305D\u3067",wear:[["tee",{weave:"mesh",c:"#f4c23a",rib:"#26304a",sleeve:"#26304a",edge:"#b9841c",print:[{p:"dots",g:.13,w:.026,c:"#fff1c4",on:["front","back"]},{p:"block",b:[[.8,.9,"#e4503f"]],on:["front","back"]}]}],["runner",{weave:"poplin",c:"#26304a",side:"#e4503f",waist:"#26304a"}]],tights:{c:"#1c2233",den:.985,hem:.12,foot:0,leg:{p:"panel",c:"#e4503f"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#e4503f",c2:"#a92c2c",c3:"#ffe08a",sole:"#ffffff",sole2:"#26304a"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u7D3A\u5730\u306B\u3001\u56DE\u308B\u98A8\u8ECA",wear:[["yukata",{...cs,c:"#232c4c",edge:"#131a33",eri:"#232c4c",print:[{p:"pinwheel",g:.135,c:"#f4c23a",c2:"#e4503f",c3:"#f6efe0",c4:"#232c4c"}],obi:"#f4c23a",obi2:"#e39a2a",obi3:"#e4503f"}]],shoe:["geta",{wood:"#7a4a32",strap:"#e4503f",strap2:"#ffe9b8"}]}],kaya:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"2\u672C\u305A\u3064\u306A\u3089\u3076\u3001\u7D30\u3044\u3057\u307E",wear:[["blouse",{...cs,c:"#fbf8f0",edge:"#cfc4c4",rib:"#fbf8f0",button:"#e2dccb",print:[{p:"pin",w:.0028,g:.032,twin:1,c:"#7f6aa0"}]}],["skirt",{..._n,c:"#5c4674",rib:"#4d3a63"}]],tights:{c:"#2b2336",den:.62},shoe:["strappy",{c:"#3a2c3f",sole:"#6b5148",gloss:.3}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u82B1\u3092\u6563\u3089\u3057\u305F\u30B7\u30A2\u30FC\u306E\u7FBD\u7E54\u308A",wear:[["tee",{...$r,c:"#f7f2ea",rib:"#efe7dc",mark:[{on:"front",m:"two",u:0,v:1.09,s:.1,w:.005,c:"#d9553f",c2:"#7f6aa0"}]}],["wide",{..._n,c:"#efe9dd",waist:"#efe9dd",edge:"#c4b9a8"}],["veil",{weave:"organza",c:"#c9b3df",alpha:.42,edge:"#9c80ba",stitch:null,print:[{p:"flock",g:.07,w:.0052,c:"#f8f1ff"}]}]],shoe:["strappy",{c:"#c9a06a",sole:"#e2c79c",gloss:.3}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u6731\u8272\u306E\u5C0F\u82B1\u306E\u30EF\u30F3\u30D4\u30FC\u30B9",wear:[["dress",{...cs,c:"#fbf4ea",edge:"#d8a493",print:[{p:"floret",g:.062,c:"#d9553f",c2:"#7a8f62",c3:"#8d74ae"}]}]],shoe:["espa",{..._n,c:"#d9553f"}]},{id:"run",n:"\u904B\u52D5",say:"\u80F8\u306B2\u672C\u306E\u7DDA\u3002\u3059\u305D\u306B\u5207\u308C\u3053\u307F",wear:[["singlet",{weave:"mesh",c:"#e4553c",edge:"#a8331f",print:[{p:"stripe",w:.014,g:9,twin:1,c:"#fff6ea"},{p:"block",b:[[1.075,1.089,"#fff6ea"],[1.103,1.117,"#fff6ea"]]}]}],["runner",{weave:"poplin",c:"#2c2440",waist:"#2c2440"}]],tights:{c:"#2c2440",den:.985,hem:.46,foot:0,gloss:.12},shoe:["racer",{weave:"mesh",c:"#fbf6ec",c2:"#e4553c",c3:"#2c2440",sole:"#ffffff",sole2:"#e4553c"}]},{id:"yukata",n:"\u6D74\u8863",say:"2\u672C\u306E\u3057\u307E\u306B\u3001\u671D\u9854",wear:[["yukata",{...cs,c:"#4a3a66",edge:"#2e2244",eri:"#4a3a66",print:[{p:"pin",w:.004,g:.052,twin:1,c:"#6b5890"},{p:"asagao",g:.17,c:"#e98fa6",c2:"#a9c4ee",c3:"#7fae8c"}],obi:"#f0e2c4",obi2:"#d9b98a",obi3:"#d9553f"}]],shoe:["geta",{wood:"#3b2a2c",strap:"#e98fa6",strap2:"#ffffff"}]}]};var vd={nagi:[{id:"cape",line:34e-5,toon:1,n:"\u96E8\u4E0A\u304C\u308A\u306E\u30B1\u30FC\u30D7",say:"\u5DE6\u306E\u524D\u304C\u9577\u3044\u3001\u306A\u306A\u3081\u306E\u3059\u305D\u3002\u96E8\u306E\u8272\u306E\u3001\u3046\u3059\u3044\u5E03",wear:[["knit",{weave:"none",c:"#343b45",edge:"#20252d",rib:"#343b45",print:[{p:"pin",w:.0022,g:.0085,c:"#2a3039"}]}],["slim",{weave:"denim",amt:.6,c:"#7f92a4",edge:"#4c5e72",waist:"#7f92a4",fold:"#223044",press:"#a9bac8",print:[{p:"dip",c:"#2b3a4b",from:.2,to:.86}]}],["cape",{weave:"none",c:"#a9dbe0",edge:"#6fb3bd",back:"#4d8f9e",gloss:.35,bind:"#2f7c8b",print:[{p:"drops",c:"#e4f7f8",c2:"#5fa9b5",top:1.2,bot:.74}],parts:{cord:"#e23b56"}}],["umbrella",{weave:"none",c:"#e23b56",parts:{wood:"#c79a62",metal:"#dfe5e8",strap:"#b02840"}}]],shoe:["rain",{weave:"none",c:"#f1f5f5",edge:"#b9c9cd",sole:"#2f7c8b",gloss:.5,parts:{lip:"#2f7c8b"}}]}],ren:[{id:"kaze-tomaru",line:34e-5,toon:1,n:"\u6B62\u307E\u308B\u98A8\u306E\u30DE\u30D5\u30E9\u30FC",say:"\u9996\u306B2\u56DE\u307E\u3044\u305F\u8D64\u3044\u30DE\u30D5\u30E9\u30FC\u304C\u3001\u6B62\u307E\u3063\u3066\u3044\u3066\u3082\u5F8C\u308D\u3078\u6D41\u308C\u308B\u3002\u7D3A\u306E\u3064\u306A\u304E\u306B\u3001\u304B\u3089\u3057\u8272\u306E\u30B7\u30E3\u30C4",wear:[["shirt",{weave:"poplin",amt:.4,c:"#d99a3a",back:"#b5772a",edge:"#7a4a18",stitch:null,dim:[1.16,1.02,1.25]}],["jump",{weave:"denim",amt:.6,c:"#2d3856",back:"#232c47",edge:"#5b6a92",stitch:null,fold:"#161d33",parts:{trim:"#3c4a70",snap:"#d8b46a"}}],["bell",{weave:"denim",amt:.6,c:"#2d3856",edge:"#5b6a92",waist:"#2d3856",fold:"#161d33"}],["belt",{weave:"leather",c:"#8a5630",gloss:.25,parts:{buckle:"#d8b46a"}}],["muffler",{weave:"none",c:"#c9362f",edge:"#8d1f1f",dim:[1.1,.95,1.05]}],["tails",{weave:"none",c:"#c9362f",edge:"#8d1f1f",dim:[1.1,.95,1.05]}]],shoe:["hitop",{weave:"leather",c:"#8a5630",edge:"#4f2d16",c2:"#7a4926",lace:"#e8d6b0",sole:"#3a2a22",sole2:"#3a2a22",gloss:.15}]}]},Kw=[{id:"nagi-no",who:"kaya",n:"\u51EA\u306E\u30AB\u30B7\u30E5\u30AF\u30FC\u30EB",say:"\u524D\u3067\u91CD\u306D\u3066\u53F3\u306E\u8170\u3067\u7D50\u3076\u3001\u9577\u3044\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u3059\u305D\u306F\u524D\u304C\u77ED\u304F\u3001\u5F8C\u308D\u304C\u9577\u3044",items:"\u9EA6\u308F\u3089\u5E3D\u5B50\u3001\u771F\u73E01\u7C92\u306E\u9996\u98FE\u308A\u3001\u91D1\u306E\u5E73\u3089\u306A\u30B5\u30F3\u30C0\u30EB",band:0,wear:[["kachi",{weave:"poplin",amt:.6,c:"#fbfcfa",edge:"#c9dde4",back:"#cfe6ee",stitch:null,fold:"#a9cbd9",print:[{p:"dip",c:"#a4d8e8",from:.2,to:.95}],parts:{trim:"#d9b25a",sash:"#f3f8f8"}}],["strawhat",{weave:"none",c:"#ead2a0",edge:"#b98f52",parts:{ribbon:"#5fa9c4",tail:"#5fa9c4"}}],["pearl",{weave:"none",c:"#fffaf2",gloss:.6,parts:{chain:"#d9b25a"}}]],shoe:["strappy",{c:"#d9b25a",sole:"#ecd9a8",gloss:.6}]},{id:"yubae",who:"kaya",band:0,n:"\u5915\u6620\u3048\u306EV\u30CD\u30C3\u30AF",say:"\u305D\u3067\u306E\u306A\u3044V\u30CD\u30C3\u30AF\u3068\u3001\u8170\u306E\u9AD8\u3044\u5E83\u3044\u30BA\u30DC\u30F3\u3002\u3046\u3059\u3044\u9577\u3044\u7FBD\u7E54\u308A\u3092\u91CD\u306D\u308B",items:"\u3057\u305A\u304F\u5F62\u306E\u91D1\u306E\u8033\u98FE\u308A\u3001\u7D30\u3044\u9769\u306E\u5E2F\u3001\u7DE8\u3093\u3060\u304B\u3054\u30D0\u30C3\u30B0",wear:[["vtop",{weave:"poplin",amt:.6,c:"#f08a72",back:"#e07c66",edge:"#c65a48",stitch:null,fold:"#b9474a",parts:{trim:"#fbd9b8"}}],["flow",{..._n,amt:.6,c:"#f9c9a8",back:"#eeb48e",edge:"#d99a78",waist:"#f9c9a8",fold:"#d08a62",print:[{p:"dip",c:"#ee9a72",from:.05,to:.55}]}],["haori",{weave:"organza",c:"#f7a58a",alpha:.42,edge:"#e2765c",stitch:null,fold:"#dc6f5a",print:[{p:"dip",c:"#ea7a80",from:.3,to:.95,on:["front","back"]}],parts:{trim:"#0f6b6b"}}],["belt",{weave:"leather",c:"#0f6b6b",gloss:.3,parts:{buckle:"#e6bd58"}}],["hoops",{weave:"none",c:"#e6bd58",gloss:.8}],["basket",{weave:"none",c:"#dcb277",edge:"#8f6233",band:"#0f6b6b",parts:{handle:"#8a5a34"}}]],shoe:["strappy",{c:"#0f6b6b",sole:"#d9b98a",gloss:.3}]},{id:"yoru",who:"kaya",band:0,n:"\u591C\u306E\u6D77\u306E\u30EA\u30CD\u30F3",say:"\u9EBB\u306E\u3001\u4E0A\u4E0B\u304C\u7D9A\u304F\u3064\u306A\u304E\u3002\u80CC\u4E2D\u3092\u5C11\u3057\u958B\u3051\u3001\u5E45\u306E\u5E83\u3044\u5E03\u3067\u8170\u3092\u3057\u3081\u308B",items:"\u7D79\u306E\u30B9\u30AB\u30FC\u30D5\u3001\u9280\u306E\u8155\u8F2A\u3001\u30B5\u30F3\u30B0\u30E9\u30B9\u3001\u9EBB\u3072\u3082\u306E\u539A\u5E95\u30B5\u30F3\u30C0\u30EB",wear:[["vback",{..._n,amt:.8,c:"#2b3b63",back:"#26345a",edge:"#141f3d",stitch:null,fold:"#17233f",parts:{trim:"#3c4f7d"}}],["linenpant",{..._n,amt:.8,c:"#2b3b63",edge:"#141f3d",waist:"#2b3b63",fold:"#17233f"}],["obisash",{..._n,amt:.5,c:"#efe6d2",edge:"#c9bb9c",fold:"#b6a684"}],["scarf",{weave:"none",c:"#e9edf2",c2:"#5e76ac",gloss:.5}],["bangle",{weave:"none",c:"#d7dde6",gloss:.9}],["shades",{weave:"none",c:"#2a2f3c",gloss:.7,parts:{lens:"#0c0f18",frame:"#c4ccd8"}}]],shoe:["wedge",{..._n,c:"#efe6d2",gloss:.05}]},{id:"namiuchi",who:"nagi",n:"\u6CE2\u3046\u3061\u304E\u308F\u306E\u30A2\u30B9\u30EA\u30FC\u30C8",say:"\u9996\u3067\u3068\u3081\u308B\u77ED\u3044\u4E0A\u7740\u3068\u3001\u308F\u304D\u306B\u5207\u308C\u3053\u307F\u306E\u3042\u308B\u8170\u306E\u9AD8\u3044\u30BA\u30DC\u30F3\u3002\u80CC\u4E2D\u306F\u3001\u3072\u3082\u304C\u4EA4\u308F\u308B",items:"\u7DE8\u307F\u3072\u3082\u306E\u5E2F\u3001\u30D0\u30A4\u30B6\u30FC\u3001\u9632\u6C34\u306E\u8155\u6642\u8A08\u3001\u8DB3\u9996\u306E\u3072\u3082\u3001\u6C34\u8FBA\u306E\u30B5\u30F3\u30C0\u30EB",wear:[["halter",{weave:"jersey",amt:.6,c:"#f2705a",back:"#d95a48",edge:"#c24a3a",stitch:null,band:"#ffffff",band2:"#0f6b6b",parts:{trim:"#ffffff"}}],["inner",{weave:"jersey",amt:.5,c:"#0f6b6b",edge:"#0a4a4c",waist:"#0f6b6b"}],["surf",{weave:"poplin",amt:.6,c:"#fbfaf5",back:"#e9e6dc",edge:"#c9cfcc",waist:"#f2705a",side:"#f2705a",fold:"#b9c6cc",parts:{trim:"#0f6b6b"}}],["braid",{weave:"none",c:"#ffffff",parts:{a:"#0f6b6b",b:"#fff6e6",c:"#f2b45a"}}],["visor",{weave:"none",c:"#fbfaf5",edge:"#c9cfcc",band2:"#f2705a",parts:{brim:"#f2705a"}}],["watch",{weave:"none",c:"#0f6b6b",gloss:.4,dial:"#12343a",mark:"#ffffff",parts:{strap:"#0f6b6b",case:"#d7dde6"}}],["anklet",{weave:"none",c:"#ffffff",parts:{cord:"#fff6e6",bead:"#0f6b6b"}}]],shoe:["sport",{c:"#0f6b6b",c2:"#f7d9a0",sole:"#f1ede0",sole2:"#f2705a"}]},{id:"kaze",who:"kaya",band:0,n:"\u7802\u306E\u98A8\u306E\u8E0A\u308A\u5B50",say:"\u80A9\u3092\u51FA\u3057\u305F\u5E2F\u306E\u4E0A\u7740\u3068\u3001\u7247\u304C\u308F\u304C\u958B\u304F\u5DFB\u304D\u30B9\u30AB\u30FC\u30C8\u3002\u5185\u304C\u308F\u306B\u3001\u540C\u3058\u8272\u306E\u77ED\u3044\u30BA\u30DC\u30F3\u3092\u306F\u304F",items:"\u98FE\u308A\u7389\u306E\u8170\u3072\u3082\u3001\u91CD\u306D\u305F\u8155\u8F2A\u3001\u65E5\u3088\u3051\u306E\u9577\u3044\u5E03\u3001\u7DE8\u307F\u4E0A\u3052\u306E\u30B5\u30F3\u30C0\u30EB",wear:[["bando",{weave:"poplin",amt:.5,c:"#a8482f",back:"#8f3b26",edge:"#7a2f1e",stitch:null,fold:"#6d2417",band:"#d9a441",parts:{trim:"#d9a441"}}],["inner",{weave:"jersey",amt:.5,c:"#a8482f",edge:"#7a2f1e",waist:"#a8482f"}],["maki",{weave:"poplin",amt:.5,c:"#e2c08e",back:"#cfa872",edge:"#b98d56",stitch:null,fold:"#b07a48",rib:"#a8482f",print:[{p:"dip",c:"#b4573a",from:.24,to:.74}],parts:{trim:"#d9a441"}}],["kazenuno",{weave:"organza",c:"#8fcbe0",alpha:.4,edge:"#4f9db8",stitch:null,fold:"#4f9db8",parts:{trim:"#d9a441"}}],["beads",{weave:"none",c:"#ffffff",gloss:.6,parts:{gold:"#e0b04a",sky:"#4fa9cc"}}],["stack",{weave:"none",c:"#ffffff",gloss:.7,parts:{gold:"#e0b04a",sky:"#4fa9cc"}}]],shoe:["laceup",{c:"#8a4a2c",sole:"#d9b98a",gloss:.2}]},{id:"asageiko",who:"ren",n:"\u671D\u7A3D\u53E4\u306E\u683C\u95D8\u5BB6",say:"\u534A\u305D\u3067\u306E\u9053\u7740\u306E\u4E0A\u7740\u3068\u3001\u308F\u304D\u306B\u5207\u308C\u3053\u307F\u306E\u3042\u308B\u3001\u3072\u3056\u4E0A\u306E\u30BA\u30DC\u30F3\u3002\u4E2D\u306B\u3001\u767D\u3044\u904B\u52D5\u7528\u306E\u4E0A\u7740\u3092\u7740\u308B",items:"\u6731\u306E\u5E2F\u3001\u624B\u3068\u624B\u9996\u306E\u5E03\u3001\u8DB3\u9996\u306E\u30B5\u30DD\u30FC\u30BF\u30FC\u3001\u9AEA\u3092\u307E\u3068\u3081\u308B\u3072\u3082",wear:[["yback",{weave:"jersey",amt:.6,c:"#fbf8f0",back:"#e6e0d2",edge:"#c9c1ae",stitch:null,band:"#fbf8f0",parts:{trim:"#d8452f"}}],["dogigi",{weave:"linen",amt:.9,scale:.8,c:"#efe6d2",back:"#d9ceb4",edge:"#c0b291",fold:"#b3a583",stitch:null,eri:"#24305a",parts:{eri:"#24305a",trim:"#24305a"}}],["inner",{weave:"jersey",amt:.5,c:"#24305a",edge:"#131b38",waist:"#24305a"}],["dogi",{weave:"linen",amt:.7,c:"#efe6d2",back:"#d9ceb4",edge:"#c0b291",waist:"#efe6d2",fold:"#b3a583",side:"#24305a",parts:{trim:"#24305a"}}],["kumiobi",{weave:"poplin",amt:.5,c:"#d8452f",edge:"#a92c1c"}],["handwrap",{weave:"linen",amt:.6,c:"#f3ecdc",edge:"#c0b291"}]],shoe:["support",{weave:"jersey",c:"#24305a",gloss:0}]}],Ty=["tee","singlet","camp","over","blouse","dress","yukata","knit","kachi","vtop","vback","halter","bando","yback","dogigi","shirt","jump"],Ey=["skirt","wide","shorts","runner","dress","yukata","slim","kachi","flow","linenpant","inner","bell"];function xd(i){let e=i.wear.filter(([,n])=>!(n.alpha<1)).map(([n])=>n),t=[];return e.some(n=>Ty.includes(n)&&n!=="over")||t.push("\u900F\u3051\u306A\u3044\u4E0A\u7740\u304C\u306A\u3044"),e.some(n=>Ey.includes(n))||t.push("\u900F\u3051\u306A\u3044\u30B9\u30AB\u30FC\u30C8\u304B\u30BA\u30DC\u30F3\u304C\u306A\u3044"),t}var Ry=/^slim$/,yd=[.941,.69,.643];async function _d(i){let e=await fetch(i);if(!e.ok)throw new Error("wear.bin "+e.status);let t=new Uint8Array(await e.arrayBuffer());t[0]===31&&t[1]===139&&(t=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let n=new DataView(t.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a={};for(let l of s)a[l.name]={h:l,make(){if(this.g)return this.g;let d=t.slice(r+l.at,r+l.at+l.bin).buffer,m=new Wt,f=l.n,v=0,x=(E,M)=>{let h=new E(d,v,M);return v+=h.byteLength,h};m.setIndex(new Rt(x(Uint16Array,l.ni),1));for(let[E,M,h,y]of[["position",Uint16Array,3,1],["uv",Uint16Array,2,1],["normal",Int8Array,3,1],["si",Uint8Array,4,0],["sw",Uint8Array,4,1],["ex",Uint8Array,3,1]])m.setAttribute(E,new Rt(x(M,f*h),h,!!y));return this.g=m}};let o=l=>{let d=l.geometry,m=d.attributes,f=l.material.uniforms,v=f.map.value.image,x=document.createElement("canvas");x.width=v.width,x.height=v.height;let E=x.getContext("2d",{willReadFrequently:!0});E.drawImage(v,0,0);let M=E.getImageData(0,0,x.width,x.height).data,h=[];for(let y=0;y<m.position.count;y++){if(m.sway.getX(y)>0||Math.hypot(...yd.map((w,p)=>m.shade.getComponent(y,p)-w))>.03)continue;let S=Math.abs(f.uLo.value.x+m.position.getX(y)*f.uSz.value.x),A=f.uLo.value.y+m.position.getY(y)*f.uSz.value.y;if(!(S>.5||A>1.31&&A<1.36&&S<.05))continue;let T=(Math.min(x.height-1,Math.floor(m.uv.getY(y)*x.height))*x.width+Math.min(x.width-1,Math.floor(m.uv.getX(y)*x.width)))*4;h.push([M[T],M[T+1],M[T+2]])}return h.length?(h.sort((y,S)=>y[0]+y[1]+y[2]-S[0]-S[1]-S[2]),h[Math.floor(h.length*.6)].map(y=>y/255)):[.95,.8,.7]};function c(l,d,m){m=m||{};let f=xd(d);if(f.length)throw new Error(d.id+"\uFF1A"+f.join("\u3001"));let v=l.root.children.find(K=>K.isMesh&&K.geometry.attributes.shade),x=v.material.uniforms,E=v.geometry,M=m.px||900,h=new tn,y=[],S=o(v),A=new ne,T=()=>{if(!x.uSkin)return A.fromArray(S);A.fromArray(S).multiply(x.uSkin.value)};T();let w=d.wear.filter(([,K])=>!(K.alpha<1)).map(([K])=>a[K].h.hide),p=Math.max(0,...w.map(K=>K.arm||0)),b=x.uFig&&p>=.225,D=l.root.children.filter(K=>K.isMesh&&K.geometry.attributes.shade).map(K=>{let Q=K.geometry,oe=Q.attributes,_e=Q.index,Re=_e?_e.count:oe.position.count,X=_e?be=>_e.getX(be):be=>be,de=[],Se=(be,we)=>d.band===0&&we>1.4&&Math.hypot(...[.788,.737,.796].map((Ae,Ie)=>oe.shade.getComponent(be,Ie)-Ae))<.012;for(let be=0;be<Re;be+=3){let we=X(be),Ae=Math.abs(x.uLo.value.x+oe.position.getX(we)*x.uSz.value.x),Ie=x.uLo.value.y+oe.position.getY(we)*x.uSz.value.y,ue=oe.sway.getX(we)>0||Math.abs(oe.shade.getZ(we)-.353)<.004,Ue=Math.hypot(...yd.map((He,Ne)=>oe.shade.getComponent(we,Ne)-He))<.03;Se(we,Ie)||(ue||Ie>1.355||Ue&&(Ae>(b&&Ie>1.1?p-.012:.53)||Ae<.075&&Ie>1.308))&&de.push(we,X(be+1),X(be+2))}return Q.setIndex(de),[Q,_e]}),u=Array.from({length:6},()=>new ne),g=Array.from({length:6},()=>new ne),_={uB:x.uB,uFig:x.uFig||Gf(),uBr:x.uBr,uH:x.uH,uAt:x.uAt,uSway:{value:new ne},uHip:{value:new ne},uHang:{value:[new ne(0,-1,0),new ne(0,-1,0)]},uJ:{value:u},uArm:{value:g}},R=(()=>{let K=document.createElement("canvas");K.width=K.height=4;let Q=K.getContext("2d");return Q.fillStyle="#fff",Q.fillRect(0,0,4,4),K})();function I(K,Q,oe){let _e=a[K];if(!_e)throw new Error("\u670D\u304C\u306A\u3044 "+K);let Re=_e.make(),X=new br(Q?gd(_e.h,Q,Math.min(Q.px||M,2048/Math.max(..._e.h.size))):R);X.colorSpace=xn,X.flipY=!1,X.anisotropy=8;let de=d.line&&!(oe.alpha<1)?d.line:0,Se=Hh(_,_e.h,X,{toon:d.toon,...oe}).concat(de?Hh(_,_e.h,X,{...oe,edge:de}):[]),be=Se.map((we,Ae)=>{let Ie=new Ct(Re,we);return Ie.frustumCulled=!1,Ie.renderOrder=oe.alpha<1?20+Ae:0,h.add(Ie),Ie});return y.push({name:K,L:be,t:X,g:Re}),be}let C=(K,Q)=>K.forEach(oe=>oe.geometry=Q),P=(K,Q)=>{let oe=a[K],_e=oe.make().clone(),Re=_e.attributes.position,X=oe.h.lo,de=oe.h.hi,Se=[];for(let be=0;be<_e.index.count;be+=3){let we=[0,1,2].map(Ae=>_e.index.getX(be+Ae));we.some(Ae=>Q(Math.abs(X[0]+Re.getX(Ae)*(de[0]-X[0])),X[1]+Re.getY(Ae)*(de[1]-X[1])))&&Se.push(...we)}return _e.setIndex(Se),_e},k=Math.min(9,...w.map(K=>K.leg||9)),V=a[d.shoe[0]].h.hide.foot,G=d.tights,q={weave:"skin",amt:0,tone:A};if(!b){let K=I("arms",null,{...q,sink:.035});p&&C(K,P("arms",Q=>Q>p))}d.wear.some(([K])=>/^(halter|bando|yback)$/.test(K))&&I("midriff",{c:"#ffffff"},q);{let K=I("chest",null,{...q,grow:-.0015});p&&C(K,P("chest",(Q,oe)=>Q<.07&&(oe>1.335||!d.wear.some(([_e])=>/^(shirt|crew)$/.test(_e)))))}let $=G?{weave:G.weave||"tights",base:G.c,tone:null,under:A,den:G.den,gloss:G.gloss||0,amt:G.den<.9?.25:.5}:null,O=k>1?.8:k;(!G||G.hem)&&!a[d.shoe[0]].h.hide.shin&&C(I("legs",null,q),P("legs",(K,Q)=>Q<(G?G.hem+.02:O))),G&&C(I("legs",{c:G.c,leg:G.leg,px:G.leg?2200:0},{...$,grow:.0016,lift:.001}),P("legs",(K,Q)=>Q<O&&Q>(G.hem||0))),V&&G&&G.foot!==0&&a.ankles&&I("ankles",{c:G.c,leg:G.leg,px:G.leg?2200:0},{...$,grow:.0016,lift:.001}),V||(G&&G.foot!==0?I("feet",{c:G.c},{...$,grow:4e-4}):I("feet",{c:"#ffffff",parts:{nail:"#ffd9d0"}},q));let B=new qe(0,-1,0,1),z=new ne,W=new qe(0,-1,0,1),J=new ne,j=new ne(0,0,1),ee=.745,U=0,ce=K=>d.wear.some(([Q])=>Q===K),re=d.wear.filter(([K])=>a[K].h.hide.hem),Y=ce("skirt"),le=Y?9:Math.min(9,...re.filter(([K,Q])=>K!=="over"&&!(Q.alpha<1)).map(([K])=>a[K].h.hide.hem)),Z={tee:.013,singlet:.012,camp:.016,blouse:.014,over:.026,sheer:.025,veil:.03,tulle:.026,haori:.052,parka:.03},ae={knit:.005,taper:.01,slim:.01,barrel:.01,trail:.022,float:.03,bishop:.006,letter:.02,lapel:.026,belt:.026,post:.023,cape:.034,umbrella:.004,strawhat:.004,pearl:.012,kachi:.006,flow:.01,linenpant:.01,basket:.003,hoops:.004,scarf:.004,bangle:.003,shades:.014,obisash:.014,inner:.004,halter:.006,bando:.006,yback:.006,surf:.016,dogi:.008,maki:.016,braid:.022,beads:.022,kumiobi:.016,visor:.004,watch:.003,anklet:.003,stack:.003,handwrap:.004,dogigi:.011,crew:.005,parka:.016,tapered:.008,bellwatch:.004,vest:.014,pack:.02,shirt:.005,jump:.009,bell:.01,muffler:.02,tails:.004,socks:.002},me=ce("tails")?Array.from({length:16},()=>new ne):null,Me=me&&me.map(()=>new ne),ve=new ne(0,0,1),De=0;for(let[K,Q]of d.wear){let oe=re.some(([Re])=>Re===K),_e=Y&&oe&&!(Q.alpha<1);I(K,Q,{stick:K==="umbrella"?B:K==="basket"?W:null,grip:K==="basket"?J:z,aim:K==="basket"?j:K==="tails"?ve:null,rope:K==="tails"?me:null,back:Q.back,dim:Q.dim,ink:K==="parka"?.006:0,lift:ae[K]?ae[K]:Q.alpha<1?.045:K==="over"?.013:oe?.009:Y?.014:.004,strap:K==="parka"?.03:K==="jump"?.012:K==="yback"&&ce("dogigi")?.003:K==="singlet"||K==="dress"||K==="knit"?.034:/^(kachi|vtop|vback)$/.test(K)?.02:/^(halter|yback)$/.test(K)?.012:0,weave:Q.weave,base:Q.c,alpha:Q.alpha,gloss:Q.gloss,amt:Q.amt,scale:Q.scale,pad:_e?0:Z[K],drape:oe?[1.5,0]:null,toon:K==="maki"?.05:/^(flow|linenpant|surf|dogi|inner)$/.test(K)?.3:d.toon&&Ry.test(K)?.45:d.toon,cape:K==="cape"?.043:0,dent:/^(cape|umbrella|strawhat|pearl|hoops|scarf|bangle|basket|shades|surf|dogi|braid|beads|kumiobi|visor|watch|anklet|stack|handwrap|bellwatch|socks|muffler|tails|pack)$/.test(K)?0:K==="maki"?.026:K==="singlet"||K==="dress"||K==="kachi"||K==="vtop"||K==="vback"||K==="knit"?.05:K==="parka"?.064:.046,tuck:_e?[.985,.19]:null,clip:K==="inner"?[-9,ce("maki")?.94:.87]:_e?[.978,9]:!oe&&!/^(kumiobi|yback|handwrap|crew|bellwatch|socks|shirt|pack)$/.test(K)&&le<9&&!(Q.alpha<1)?[-9,le+(ce("parka")?.012:.03)]:null}).forEach(Re=>{K!=="over"&&oe&&ce("over")&&(Re.geometry=P(K,(X,de)=>X<(de>1?.1:.15)))})}{let[K,Q]=d.shoe;I(K,Q,{lift:.003,fine:a[K].h.panels.upper,weave:Q.weave||(K==="strappy"?"leather":K==="geta"?"wood":K==="canvas"?"poplin":"none"),gloss:Q.gloss==null?.06:Q.gloss})}l.root.add(h);let Ce=a[d.shoe[0]].h.lift*x.uH.value,Te=K=>({p:K.clone(),v:new ne}),ie=Te(new ne),Le=[Te(new ne(0,-1,0)),Te(new ne(0,-1,0))],N=new ne,he=new ne,Fe=new ne,ke=new ne,xe=!0,st=(K,Q,oe,_e)=>{for(let Re=0,X=Math.max(1,Math.ceil(_e/.008)),de=_e/X;Re<X;Re++)K.v.addScaledVector(N.copy(he).sub(K.p).multiplyScalar(Q).addScaledVector(K.v,-oe),de),K.p.addScaledVector(K.v,de)},Ye=(K,Q)=>(Q.copy(l.bone(K)).sub(x.uAt.value).divideScalar(x.uH.value),Q),Ge=[[.07,1.288,-.1],[.058,1.284,-.103]],H=.1,L=new ne,se=new ne;function Ee(K,Q,oe,_e,Re){ve.set(oe,0,_e);let X=(be,we)=>{let[Ae,Ie,ue]=Ge[be],Ue=9;return we.set(Q[Ue].x*Ae+Q[Ue].y*Ie+Q[Ue].z*ue+Q[Ue].w,Q[Ue+1].x*Ae+Q[Ue+1].y*Ie+Q[Ue+1].z*ue+Q[Ue+1].w,Q[Ue+2].x*Ae+Q[Ue+2].y*Ie+Q[Ue+2].z*ue+Q[Ue+2].w)},de=xe?160:Math.max(1,Math.ceil(Math.min(K,.05)/.008)),Se=xe?.01:Math.min(K,.05)/de;for(let be=0;be<de;be++){De+=Se;for(let we=0;we<2;we++){let Ae=we*8;if(X(we,L),xe&&!be)for(let Ie=0;Ie<8;Ie++)me[Ae+Ie].copy(L),me[Ae+Ie].x-=oe*Ie*.05,me[Ae+Ie].z-=_e*Ie*.05,me[Ae+Ie].y-=Ie*.08,Me[Ae+Ie].set(0,0,0);me[Ae].copy(L);for(let Ie=1;Ie<8;Ie++){let ue=me[Ae+Ie],Ue=Me[Ae+Ie],He=.8+.2*Math.sin(De*.9+we),Ne=1.55*He+Re*1.15,Ve=(.35+Re*.22)*Ie/7,rt=Math.sin(De*(3.1+Re*.8)-Ie*.95+we*1.3)*Ve,Tt=Math.sin(De*(3.9+Re*.9)-Ie*1.1+we*2.1)*Ve*.8,dt=.35-.5*we;se.set(-oe*Ne+_e*(rt+dt),Tt+.12*Re,-_e*Ne-oe*(rt+dt)).sub(Ue).multiplyScalar(3.2),se.y-=6.2,Ue.addScaledVector(se,Se),se.copy(ue),ue.addScaledVector(Ue,Se),Me[Ae+Ie]._x0=se.x,Ue._y0=se.y,Ue._z0=se.z}for(let Ie=0;Ie<6;Ie++)for(let ue=1;ue<8;ue++){let Ue=me[Ae+ue-1],He=me[Ae+ue];se.copy(He).sub(Ue);let Ne=se.length()||1e-4,Ve=(Ne-H)/Ne;ue===1?He.addScaledVector(se,-Ve):(Ue.addScaledVector(se,Ve*.5),He.addScaledVector(se,-Ve*.5))}for(let Ie=1;Ie<8;Ie++){let ue=me[Ae+Ie],Ue=Me[Ae+Ie],He=ue.y>1?0:1,Ne=He?_.uHip.value.x:L.x*.2+_.uHip.value.x*.8,Ve=_.uHip.value.z,rt=-((ue.x-Ne)*oe+(ue.z-Ve)*_e),Tt=(ue.y>1.02?.115:.155)+.012*we;rt<Tt&&ue.y>.42&&(ue.x-=oe*(Tt-rt)*.6,ue.z-=_e*(Tt-rt)*.6),ue.y<.05&&(ue.y=.05),Ue.set((ue.x-Ue._x0)/Se,(ue.y-Ue._y0)/Se,(ue.z-Ue._z0)/Se).clampLength(0,8)}}}}function ye(K,Q){Q=Q||{},T();let oe=Q.yaw||0,_e=Q.v||0,Re=x.uB.value,X=Math.sin(oe),de=Math.cos(oe);["leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot"].forEach((be,we)=>Ye(be,u[we])),["leftUpperArm","leftLowerArm","leftHand","rightUpperArm","rightLowerArm","rightHand"].forEach((be,we)=>Ye(be,g[we]));{let be=g[4],we=g[5];z.copy(we).addScaledVector(N.copy(we).sub(be).normalize(),.075);let Ae=Math.min(1,(z.y+Ce/x.uH.value)/ee),Ie=Math.sqrt(1-Ae*Ae),ue=Math.cos(oe),Ue=Math.sin(oe);N.set((-.8*ue+.6*Ue)*Ie,-Ae,(.8*Ue+.6*ue)*Ie);let He=Math.max(0,Math.min(1,(_e-.8)/1.2));U+=(He-U)*(xe?1:1-Math.exp(-K/.18));let Ne=.42*Math.max(0,Math.min(1,((we.x-(u[0].x+u[3].x)/2)*X+(we.z-(u[0].z+u[3].z)/2)*de)/.2));N.lerp(he.set(-X*Ne-ue*.08,-.9,-de*Ne+Ue*.08),U).normalize(),B.set(N.x,N.y,N.z,1),z.addScaledVector(N,-.035*U),z.x-=ue*.02*U,z.z+=Ue*.02*U}if(Q.hold){let we=(Ae,Ie,ue,Ue,He)=>He.set(Re[51].x*Ae+Re[51].y*Ie+Re[51].z*ue+Re[51].w*Ue,Re[52].x*Ae+Re[52].y*Ie+Re[52].z*ue+Re[52].w*Ue,Re[53].x*Ae+Re[53].y*Ie+Re[53].z*ue+Re[53].w*Ue);we(-.6125,1.2475,-.025,1,z),we(0,0,-1,0,N).normalize(),N.y-=.7*(1-.6*U),N.normalize(),B.set(N.x,N.y,N.z,1),z.addScaledVector(N,-.03*U)}{let be=g[1],we=g[2],Ae=Math.sin(oe),Ie=Math.cos(oe),ue=Math.min(1,_e/5);J.copy(we).addScaledVector(N.copy(we).sub(be).normalize(),.078),J.x+=Ie*.012,J.z-=Ae*.012,N.set(Ie*(.1+.16*ue)-X*.24*ue,-1,-Ae*(.1+.16*ue)-de*.24*ue).normalize(),W.set(N.x,N.y,N.z,1),j.set(X,0,de)}me&&(xe||K>0)&&Ee(K,Re,X,de,_e),_.uHip.value.copy(u[0]).add(u[3]).multiplyScalar(.5);let Se=_.uHip.value;xe&&Fe.copy(Se),ke.copy(Se).sub(Fe).divideScalar(Math.max(K,.001)),Fe.copy(Se),he.set(-X*Math.min(.09,_e*.017)-ke.x*.05,-Math.max(-.4,Math.min(.4,ke.y))*.05,-de*Math.min(.09,_e*.017)-ke.z*.05),xe&&(ie.p.copy(he),ie.v.set(0,0,0)),st(ie,90,11,Math.min(K,.05)),_.uSway.value.copy(ie.p),[["left",1],["right",-1]].forEach(([,be],we)=>{let Ae=(we?15:7)*3;he.set(-Re[Ae].y,-Re[Ae+1].y,-Re[Ae+2].y).multiplyScalar(.22);let Ie=Math.max(0,-Re[Ae+1].x*be),ue=.3+.55*Ie+_e*.05,Ue=.16+.1*Ie;he.x+=Math.cos(oe)*be*Ue-X*ue,he.z+=-Math.sin(oe)*be*Ue-de*ue,he.y-=1,he.normalize(),xe&&(Le[we].p.copy(he),Le[we].v.set(0,0,0)),st(Le[we],70,9,Math.min(K,.05)),_.uHang.value[we].copy(Le[we].p)}),xe=!1}return{root:h,step:ye,off:()=>{l.root.remove(h);for(let[K,Q]of D)K.setIndex(Q);for(let K of y){K.t.dispose();for(let Q of K.L)Q.material.dispose(),Q.geometry!==K.g&&Q.geometry.dispose()}},lift:Ce,reset(){xe=!0},tris:y.reduce((K,Q)=>K+Q.L[0].geometry.index.count/3,0)+E.index.count/3,draws:y.reduce((K,Q)=>K+Q.L.length,1),skin:A,U:_,made:y}}return{dress:c,items:a}}var xt=i=>document.getElementById(i),Xh=(i,e,t)=>Math.max(e,Math.min(t,i)),zi=new URLSearchParams(location.search),ea=i=>Object.entries(i).map(([e,t])=>[e,t.name||t.n,t.say||""]),nr={skin:[["","\u3082\u3068\u306E\u808C",""],...ea(jr)],lens:ea(Bl),set:ea(Ks),care:[...ea(xi),["all","\u305C\u3093\u3076","\u4E0A\u306E\u54C1\u3092\u3001\u5168\u90E8\u4F7F\u3063\u305F\u6642"]]};for(let i in Cn)nr[i]=[["","\u3064\u3051\u306A\u3044",""],...ea(Cn[i].of)];var wd=[["set","\u3072\u3068\u305D\u308D\u3044"],...Object.keys(Cn).filter(i=>!Cn[i].wait).map(i=>[i,Cn[i].n])],Cy={make:"\u5316\u7CA7",care:"\u624B\u5165\u308C",skin:"\u808C",lens:"\u30B3\u30F3\u30BF\u30AF\u30C8"},Sd={face:[-.22,.02,1,0,.86],eye:[-.12,.02,2,.002,1],lip:[.12,.02,2,-.05,.6],body:[-.5,.03,0,0,1]},Ly={lid:"eye",line:"eye",lash:"eye",brow:"eye",lip:"lip",warm:"eye",lens:"eye"},Iy={day:[[.5,.46,.38],[.66,.7,.76],[.5,.5,.48]],dusk:[[.62,.38,.22],[.5,.48,.62],[.42,.36,.36]],cloud:[[.14,.14,.14],[.8,.84,.88],[.6,.62,.64]]},Ad=(i,e)=>nr[i].some(([t])=>t===e),Gl=(i,e)=>Ad(i,zi.get(i))?zi.get(i):e,Pe={tab:Cy[zi.get("tab")]?zi.get("tab"):"make",kind:wd.some(([i])=>i===zi.get("kind"))?zi.get("kind"):"set",skin:Gl("skin",""),lens:Gl("lens","none"),set:Gl("set","after"),sel:{},care:Gl("care","lotion"),hour:3,before:!1,light:"day",yaw:-.22,pitch:.02,near:1,dy:0,zoom:.86,to:null};Object.assign(Pe.sel,Ks[Pe.set].of);for(let i in Cn)Ad(i,zi.get(i))&&(Pe.sel[i]=zi.get(i));var Mn=null,Md=0,Yh=0,tr=new il({canvas:xt("cv"),antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Td=new gr,hs=new $t(24,1,.02,60);tr.setClearColor(0,0);hs.layers.enable(1);Nt.uBg.value.setRGB(.9,.95,.97);Nt.uTop.value.setRGB(.8,.9,.96);Nt.uFog.value=0;Nt.uDay.value=1;Nt.uKeep.value=0;Nt.uSun.value.set(.5,.72,.62).normalize();var qh=()=>{let i=Iy[Pe.light];Nt.uSunC.value.set(...i[0]),Nt.uSkyC.value.set(...i[1]),Nt.uGndC.value.set(...i[2]),xt("stage").dataset.light=Pe.light},ta=()=>Pe.tab==="make"?Pe.kind:Pe.tab,Ed=(i=ta())=>Cn[i]?Pe.sel[i]||"":Pe[i],Py=(i,e)=>{let t=Ch(Rh),n=i==="sun"?1:0;if(i==="all")for(let s in xi)t.use(s);else i&&t.use(i);return t.step(e,n).now()};function us(){if(!Mn)return;Mn.skin(Pe.skin),Mn.lens(Pe.lens);let i=ta(),e={...Pe.sel};Pe.tab==="care"?e={}:Pe.before&&(i==="set"?e={}:delete e[i]),Mn.cosme(e),Mn.care(Pe.tab!=="care"?{}:Pe.before?Ch(Rh).step(Pe.hour,Pe.care==="sun"?1:0).now():Py(Pe.care,Pe.hour))}var Qh=i=>{Md+=i,Mn.set({mode:"run",hold:!0,x:0,y:Mn.w.lift,z:0,yaw:0,v:0,vy:0,bank:0,pitch:0,tilt:0,surf:0,coast:!1},Md,i),Mn.w.step(i,{v:0,yaw:0,hold:1})};function jh(){let i=xt("stage").clientWidth,e=xt("stage").clientHeight,t=Math.min(2,devicePixelRatio||1);if((tr.domElement.width!==Math.floor(i*t)||tr.domElement.height!==Math.floor(e*t))&&(tr.setPixelRatio(t),tr.setSize(i,e,!1),Nt.uRes.value.set(i/2,e/2),Nt.uPx.value=.62),!Mn)return;let n=i/e,s=Mn.head(),r=Math.min(1,Pe.near),a=Math.max(0,Pe.near-1),o=.8*(1-r)+(s.y+.02+.025*a)*r+Pe.dy,c=Math.max(1.86*(1-r)+(.38-.27*a)*r,(1.02*(1-r)+(.32-.16*a)*r)/n),l=c/2/Math.tan(hs.fov*Math.PI/360)*Pe.zoom+.2*(1-r),d=Math.cos(Pe.pitch),m=s.x*r,f=s.z*r;hs.aspect=n,hs.position.set(m+Math.sin(Pe.yaw)*d*l,o+Math.sin(Pe.pitch)*l,f+Math.cos(Pe.yaw)*d*l),hs.lookAt(m,o,f),hs.updateProjectionMatrix(),tr.render(Td,hs)}function fs(){let i=ta(),e=nr[i],t=e.findIndex(([r])=>r===Ed(i)),n=Pe.tab==="care";for(let r of xt("tabs").children)r.setAttribute("aria-selected",r.dataset.v===Pe.tab);xt("kinds").hidden=Pe.tab!=="make";for(let r of xt("kinds").children){let a=r.dataset.v;r.setAttribute("aria-pressed",a===Pe.kind),r.classList.toggle("on",a!=="set"&&!!Pe.sel[a])}xt("what").textContent=t<0?"\u81EA\u5206\u3067\u5408\u308F\u305B\u305F\u5316\u7CA7":e[t][1],xt("say").textContent=t<0?"":e[t][2],xt("nth").textContent=t<0?"":`${t+1} / ${e.length}`,xt("ba").hidden=!(Pe.tab==="make"||n);for(let r of xt("ba").children)r.setAttribute("aria-pressed",r.dataset.v==="1"===Pe.before);xt("time").hidden=!n,xt("hour").value=Pe.hour,xt("hn").textContent=Pe.care==="sun"?`\u65E5\u306A\u305F\u3067 ${Pe.hour}\u6642\u9593`:`\u4F7F\u3063\u3066\u304B\u3089 ${Pe.hour}\u6642\u9593`,xt("fict").hidden=!(Pe.tab==="make"||n);let s=new URLSearchParams;if(Pe.skin&&s.set("skin",Pe.skin),Pe.lens!=="none"&&s.set("lens",Pe.lens),Pe.tab!=="make"&&s.set("tab",Pe.tab),n&&s.set("care",Pe.care),Pe.tab==="make"){Pe.kind!=="set"&&s.set("kind",Pe.kind),Pe.set&&s.set("set",Pe.set);let r=Ks[Pe.set]?Ks[Pe.set].of:{};for(let a in Cn)(Pe.sel[a]||"")!==(r[a]||"")&&s.set(a,Pe.sel[a]||"")}history.replaceState(null,"",s.size?"?"+s:location.pathname)}function Vl(i){let e=ta(),t=nr[e],n=t.findIndex(([r])=>r===Ed(e)),s=t[(Math.max(n,0)+i+t.length)%t.length][0];Pe.before=!1,Cn[e]?s?Pe.sel[e]=s:delete Pe.sel[e]:Pe[e]=s,e==="set"&&(Pe.sel={...Ks[s].of}),e==="care"&&(Pe.hour=s==="sun"?6:3,Wl()),us(),fs()}var Rd=i=>{Pe.to=Sd[i];for(let e of xt("views").children)e.dataset.v&&e.setAttribute("aria-pressed",e.dataset.v===i)},Wl=()=>Rd(Ly[Pe.tab==="care"?Pe.care:ta()]||"face");for(let[i,e]of wd){let t=document.createElement("button");t.dataset.v=i,t.textContent=e,xt("kinds").append(t)}xt("kinds").addEventListener("click",i=>{let e=i.target.closest("button");e&&(Pe.kind=e.dataset.v,Pe.before=!1,Cn[Pe.kind]&&!Pe.sel[Pe.kind]&&(Pe.sel[Pe.kind]=nr[Pe.kind][1][0]),e.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),us(),fs(),Wl())});xt("ba").addEventListener("click",i=>{let e=i.target.closest("button");e&&(Pe.before=e.dataset.v==="1",us(),fs())});xt("hour").addEventListener("input",()=>{Pe.hour=+xt("hour").value,us(),fs()});xt("prev").addEventListener("click",()=>Vl(-1));xt("next").addEventListener("click",()=>Vl(1));xt("tabs").addEventListener("click",i=>{let e=i.target.closest("button");e&&(Pe.tab=e.dataset.v,Pe.before=!1,us(),fs(),Wl())});var bd={day:"\u6674\u308C",dusk:"\u5915\u65B9",cloud:"\u304F\u3082\u308A"};xt("views").addEventListener("click",i=>{let e=i.target.closest("button");if(!e)return;if(e.dataset.v)return Rd(e.dataset.v);let t=Object.keys(bd);Pe.light=t[(t.indexOf(Pe.light)+1)%t.length],xt("sun").textContent=bd[Pe.light],qh()});{let i=xt("cv"),e=new Map,t=0;i.addEventListener("pointerdown",n=>{i.setPointerCapture(n.pointerId),e.set(n.pointerId,[n.clientX,n.clientY]),t=0,Pe.to=null}),i.addEventListener("pointermove",n=>{let s=e.get(n.pointerId);if(s&&(e.size===1&&(Pe.yaw-=(n.clientX-s[0])*.008,Pe.pitch=Xh(Pe.pitch+(n.clientY-s[1])*.004,-.3,.7)),s[0]=n.clientX,s[1]=n.clientY,e.size===2)){let[r,a]=[...e.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);t&&(Pe.zoom=Xh(Pe.zoom*t/o,.3,1.8)),t=o}});for(let n of["pointerup","pointercancel"])i.addEventListener(n,s=>{e.delete(s.pointerId),t=0});i.addEventListener("wheel",n=>{n.preventDefault(),Pe.zoom=Xh(Pe.zoom*Math.exp(n.deltaY*.001),.3,1.8)},{passive:!1}),addEventListener("keydown",n=>{n.target.id!=="hour"&&(n.key==="ArrowLeft"?Vl(-1):n.key==="ArrowRight"&&Vl(1))})}function Cd(i){Pe.still||requestAnimationFrame(Cd);let e=Math.min(.05,(i-Yh)/1e3||0);if(Yh=i,!(document.hidden||!Mn)){if(Pe.to){let t=1-Math.exp(-e*8),[n,s,r,a,o]=Pe.to;Pe.yaw+=(n-Pe.yaw)*t,Pe.pitch+=(s-Pe.pitch)*t,Pe.near+=(r-Pe.near)*t,Pe.dy+=(a-Pe.dy)*t,Pe.zoom+=(o-Pe.zoom)*t}Qh(e),jh()}}window.__h={st:Pe,step:Qh,draw:jh,wear:us,show:fs,light:qh,VIEW:Sd,LIST:nr,get now(){return Mn}};Pe.care==="sun"&&(Pe.hour=6);qh();fs();Wl();{let i=xt("kinds").querySelector("[aria-pressed=true]");i&&i.scrollIntoView({inline:"center",block:"nearest"})}[Pe.yaw,Pe.pitch,Pe.near,Pe.dy,Pe.zoom]=Pe.to;(async()=>{let[i,e]=await Promise.all([md("frame.bin?v=16"),_d("wear-hero.bin?v=3")]),t=i.make("nagi");t.look.uInk.value.setRGB(.14,.2,.29),t.look.uTint.value=1,t.look.uMus.value=0,t.w=e.dress(t,vd.nagi.at(-1),{px:innerWidth<800?700:900}),Mn=t,Td.add(t.root),us();for(let n=0;n<90;n++)Qh(1/60);xt("msg").hidden=!0,jh(),requestAnimationFrame(n=>{Yh=n,Cd(n)})})().catch(i=>{console.error(i),xt("msg").textContent="\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
