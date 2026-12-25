(()=>{var Od=Object.create;var Bh=Object.defineProperty;var zd=Object.getOwnPropertyDescriptor;var kd=Object.getOwnPropertyNames;var Hd=Object.getPrototypeOf,Gd=Object.prototype.hasOwnProperty;var Nh=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var gn=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Vd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of kd(e))!Gd.call(i,s)&&s!==t&&Bh(i,s,{get:()=>e[s],enumerable:!(n=zd(e,s))||n.enumerable});return i};var vn=(i,e,t)=>(t=i!=null?Od(Hd(i)):{},Vd(e||!i||!i.__esModule?Bh(t,"default",{value:i,enumerable:!0}):t,i));var Jo=gn((vb,Qo)=>{(function(i){"use strict";let e=(u,p,v)=>u.map((T,g)=>T+p[g]*(v??1)),t=(u,p)=>u.map((v,T)=>v-p[T]),n=(u,p)=>u[0]*p[0]+u[1]*p[1]+u[2]*p[2],s=u=>{let p=Math.hypot(u[0],u[1],u[2])||1;return[u[0]/p,u[1]/p,u[2]/p]},r=(u,p)=>[u[1]*p[2]-u[2]*p[1],u[2]*p[0]-u[0]*p[2],u[0]*p[1]-u[1]*p[0]],a=(u,p,v)=>u.map((T,g)=>T+(p[g]-T)*v),o=(u,p,v)=>u+(p-u)*v,c=(u,p,v)=>Math.max(p,Math.min(v,u)),l={shin:.395,thigh:.39,ank:.07,lo:.15,up:.225,neck:.062,head:.103,hip:.078,sh:.15,ua:.25,fa:.225};function f(u,p,v){let T=s(a(p,s(e(u,p,.42)),v)),g=n(T,u),h=c(g,-.342,.588),y=s(r(u,[1,0,0])),S=t(T,u.map(R=>R*g)),A=n(S,y)>.02?s(S):y;return s(e(A.map(R=>R*Math.sqrt(1-h*h)),u,h))}function m(u,p){let v=u.q,T=s(v.sp),g=(O,L,z)=>{let G=[Math.cos(L),z||0,-Math.sin(L)],j=n(O,G);return s(t(G,[O[0]*j,O[1]*j,O[2]*j]))},h=s([Math.cos(v.pt||0),v.pdrop||0,-Math.sin(v.pt||0)]),y=g(T,v.pt||0,(v.pdrop||0)*.6),S={};S.pel=[0,0,0],S.wai=e(S.pel,T,l.lo);let A=s(v.ch),R=g(A,v.tw||0,-(v.pdrop||0)*.5),_=r(R,A),d=s(v.hd);S.che=e(S.wai,A,l.up),S.nec=e(e(S.che,s(a(A,d,.4)),l.neck),_,.008),S.hea=e(e(S.nec,d,l.head*.92),[0,0,1],.012);for(let[O,L]of[["L",1],["R",-1]]){let z=v["g"+O]||0,G=s(v["a"+O]),j=Math.max(0,G[1]+.25);S["sh"+O]=e(e(e(S.che,R,(l.sh-j*.022)*L),A,-.034+j*.05+(v.br||0)*.02),_,z),S["el"+O]=e(S["sh"+O],G,l.ua);let J=s(v["f"+O]);S["wr"+O]=e(S["el"+O],J,l.fa),S["fd"+O]=J,S["ha"+O]=e(S["wr"+O],J,.075),S["hi"+O]=e(e(S.pel,h,l.hip*L),T,-.03);let k=s(v["t"+O]),Z=s(v["s"+O]);S["kn"+O]=e(S["hi"+O],k,l.thigh),S["an"+O]=e(S["kn"+O],Z,l.shin);let ie=v["p"+O],re=v["y"+O]||0,Y=[Math.sin(re),0,Math.cos(re)],se=s(t(Y,[Z[0]*n(Y,Z)*.3,Z[1]*n(Y,Z)*.3,Z[2]*n(Y,Z)*.3])),q=v["d"+O]?s(v["d"+O]):f(Z,Y,c(ie,0,1)),ee=s(r([1,0,0],q));!v["d"+O]&&ee[1]>0&&Math.abs(ee[1])>.02&&ie<.2&&ee.forEach((_e,he)=>ee[he]=-_e);let ue=n(ee,Z)<0?ee.map(_e=>-_e):ee;S["fw"+O]=q,S["so"+O]=ue,S["tw"+O]=v["e"+O]?s(v["e"+O]):s(e(q,ue,-.62*c(ie,0,1)*(Z[2]<-.1&&Z[1]<-.5?1:.25))),S["he"+O]=e(e(S["an"+O],q,-.052),ue,l.ank),S["ba"+O]=e(e(S["an"+O],q,.098),ue,l.ank),S["to"+O]=e(S["ba"+O],S["tw"+O],.062),S["b0"+O]=S["he"+O],S["b1"+O]=e(S["ba"+O],ue,.004),S["b2"+O]=S["to"+O]}let M=9;for(let O of["b0L","b1L","b2L","b0R","b1R","b2R"])M=Math.min(M,S[O][1]);u.lo!=null&&(M=u.lo);let F=v.w>=0?o(S.anL[2],S.anR[2],v.w):0,x=Math.cos(u.yaw),b=Math.sin(u.yaw),w=Math.cos(u.bank||0),D=Math.sin(u.bank||0),H=O=>{let L=O[1]-M,z=O[0]*w-L*D,G=O[0]*D+L*w,j=O[2]-F;return[z*x+j*b+p[0],G,-z*b+j*x+p[2]]},C=H([0,0,0]),P=O=>t(H(O),C),N={},V=/^(so|fw|tw|fd)[LR]$/;for(let O in S)N[O]=V.test(O)?P(S[O]):H(S[O]);N.low=M,N.up=P(T),N.left=P(y),N.cu=P(A),N.cl=P(R),N.cf=P(_),N.pf=P(r(y,T)),N.hu=P(d);let W=v.hy||0,X=[Math.sin(W),0,Math.cos(W)],K=n(d,X);return N.hf=P(s(t(X,d.map(O=>O*K)))),N.bodyL=P([1,0,0]),N.ground=[p[0],0,p[2]],N}i.LightJoints={L:l,joints:m},typeof Qo<"u"&&Qo.exports&&(Qo.exports=i.LightJoints)})(typeof window<"u"?window:globalThis)});var Df=gn((xb,jo)=>{(function(i){"use strict";let e={sora:{sp:[.05,.999,0],ch:[-.03,.998,.047],hd:[-.231,.966,.119],pt:0,tw:-.034,pdrop:-.05,hy:-.148,aL:[.318,-.948,.017],fL:[.126,-.98,.153],tL:[.167,-.983,.074],sL:[.008,-.951,-.309],dL:[.391,-.224,.893],eL:[.391,-.224,.893],pL:0,aR:[-.946,.037,-.321],fR:[.606,.702,.375],tR:[.001,-1,-.018],sR:[.003,-.998,-.057],dR:[-.05,.002,.999],eR:[-.05,.002,.999],pR:0},coco:{sp:[0,1,0],ch:[.12,.992,.04],hd:[.281,.959,-.033],pt:0,tw:.005,pdrop:0,hy:.167,aL:[.962,.246,.117],fL:[-.031,.865,.501],tL:[.017,-1,-.023],sL:[.013,-.998,-.062],dL:[.12,0,.993],eL:[.12,0,.993],pL:0,aR:[-.635,-.77,-.061],fR:[-.474,-.72,.507],tR:[-.097,-.984,-.15],sR:[.058,-.237,-.97],dR:[-.091,-.974,-.207],eR:[-.091,-.974,-.207],pR:0},rina:{sp:[0,1,0],ch:[0,.999,-.04],hd:[-.021,.992,-.121],pt:0,tw:.03,pdrop:0,hy:-.05,aL:[.721,-.689,-.072],fL:[-.375,-.796,.474],tL:[.163,-.985,-.051],sL:[.152,-.982,-.109],dL:[.182,-.02,.983],eL:[.182,-.02,.983],pL:0,aR:[-.72,-.688,-.09],fR:[.388,-.796,.464],tR:[-.163,-.985,-.051],sR:[-.152,-.982,-.109],dR:[-.182,-.02,.983],eR:[-.182,-.02,.983],pR:0},yuna:{sp:[0,1,0],ch:[0,1,-.03],hd:[.027,.986,.165],pt:0,tw:0,pdrop:0,hy:.192,aL:[.448,-.891,-.067],fL:[-.218,.015,.976],tL:[-.021,-1,-.02],sL:[-.022,-.998,-.059],dL:[.03,0,1],eL:[.03,0,1],pL:0,aR:[-.228,-.974,-.008],fR:[-.221,-.969,.113],tR:[.021,-1,-.02],sR:[.022,-.998,-.059],dR:[-.03,0,1],eR:[-.03,0,1],pR:0},toki:{sp:[0,1,0],ch:[.034,.995,.094],hd:[.02,.998,.057],pt:.35,tw:.469,pdrop:0,hy:.07,aL:[.122,-.722,-.681],fL:[.363,-.923,.129],tL:[.151,-.922,.358],sL:[.091,-.971,.219],dL:[.363,.389,.847],eL:[.363,.389,.847],pL:0,aR:[-.136,-.791,.597],fR:[.529,.247,.812],tR:[-.139,-.935,-.326],sR:[-.238,-.711,-.662],dR:[.117,-.877,.467],eR:[.117,-.877,.467],pR:0},mata:{sp:[0,1,0],ch:[.03,.998,-.051],hd:[.182,.983,.026],pt:0,tw:.048,pdrop:0,hy:-.073,aL:[.181,-.835,.519],fL:[-.864,-.045,.502],tL:[-.001,-1,-.021],sL:[-.002,-.998,-.06],dL:[.04,0,.999],eL:[.04,0,.999],pL:0,aR:[-.654,-.544,.526],fR:[.79,.465,.4],tR:[-.124,-.99,.071],sR:[-.031,-.985,-.17],dR:[-.363,-.088,.928],eR:[-.363,-.088,.928],pR:0},kagami:{sp:[.027,1,.012],ch:[-.067,.998,-.019],hd:[-.196,.973,.123],pt:-.42,tw:-.522,pdrop:-.03,hy:.013,aL:[.228,-.72,-.656],fL:[-.51,-.807,-.297],tL:[.009,-1,-.019],sL:[.033,-.997,-.073],dL:[-.408,-.02,.913],eL:[-.408,-.02,.913],pL:0,aR:[-.482,-.738,-.473],fR:[.579,-.812,.068],tR:[-.09,-.963,-.252],sR:[.14,-.786,-.602],dR:[-.397,-.839,.372],eR:[-.397,-.839,.372],pR:0},biri:{sp:[0,.993,.12],ch:[0,.667,.745],hd:[-.063,.983,.171],pt:0,tw:0,pdrop:0,hy:-.098,aL:[.159,-.986,-.044],fL:[-.031,-.999,.012],tL:[.087,-.949,.304],sL:[.007,-.941,-.338],dL:[.124,-.001,.992],eL:[.124,-.001,.992],pL:0,aR:[-.159,-.986,-.044],fR:[.034,-.999,.014],tR:[-.087,-.949,.304],sR:[-.007,-.941,-.338],dR:[-.124,-.001,.992],eR:[-.124,-.001,.992],pR:0},sumi:{sp:[0,1,0],ch:[-.016,1,.026],hd:[-.131,.989,.068],pt:-.55,tw:-.6,pdrop:0,hy:-.277,aL:[.209,-.976,.061],fL:[.137,-.978,.154],tL:[.015,-.998,-.062],sL:[.035,-.995,-.096],dL:[-.522,-.04,.852],eL:[-.522,-.04,.852],pL:0,aR:[-.881,-.353,.316],fR:[.565,.779,.273],tR:[.044,-.992,.119],sR:[.116,-.993,0],dR:[-.514,0,.858],eR:[-.514,0,.858],pR:0}},t={rina:.25,coco:.9,mata:.5,biri:.7,sumi:.2},n=i.LightJoints||typeof Nh<"u"&&Jo();function s(r,a,o,c){let l=c!=null&&i.LightActs&&i.LightPeople?i.LightPeople.sway(e[r]||e.rina,r,c):e[r]||e.rina,f=o||0,m=Object.assign({},l,{ch:[l.ch[0],l.ch[1],l.ch[2]-.012*f],br:.25*f});return n.joints({q:m,yaw:a||0,bank:0},[0,0,0])}i.LightStand={ids:Object.keys(e),joints:s,smile:r=>t[r]||0},typeof jo<"u"&&jo.exports&&(jo.exports=i.LightStand)})(typeof window<"u"?window:globalThis)});var Ff=gn((_b,Ko)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=9.8,l=.052,f=.062,m=(L,z,G)=>Math.max(z,Math.min(G,L)),u=(L,z,G)=>L+(z-L)*G,p=L=>(L=m(L,0,1),L*L*(3-2*L)),v=L=>(L%1+1)%1,T=L=>{let z=Math.hypot(...L)||1;return L.map(G=>G/z)},g=(L,z,G)=>T(L.map((j,J)=>u(j,z[J],G)));function h(L,z){let G=0;for(;G<L.length-2&&L[G+1][0]<=z;)G++;let j=L[G],J=L[G+1],k=L[G-1]||[2*j[0]-J[0],j[1]],Z=L[G+2]||[2*J[0]-j[0],J[1]],ie=J[0]-j[0],re=m((z-j[0])/ie,0,1),Y=(J[1]-k[1])/(J[0]-k[0])*ie,se=(Z[1]-j[1])/(Z[0]-j[0])*ie,q=re*re,ee=q*re;return(2*ee-3*q+1)*j[1]+(ee-2*q+re)*Y+(-2*ee+3*q)*J[1]+(ee-q)*se}let y={knee:1,kick:1,arm:1,elbow:0,out:0,lean:0,bounce:1,twist:1,head:0,len:1},S=L=>Math.min(.62+.205*L,1.6+.051*L),A=L=>Math.min(.95,.59+.055*L),R=5.4,_=(n+s)*.997,d=64,M=.17,F=-.27,x=[{px:0,Y:.845,sp:2,ch:3,hd:2,bL:2,bR:16,tw:.04,pt:-.02,arm:{aL:[-5,.15,24],aR:[1,.15,26]}},{px:.11,Y:.748,sp:36,ch:41,hd:15,bL:7,bR:40,tw:.2,pt:-.12,arm:{aL:[-56,.2,92],aR:[42,.14,88]}}];function b(L,z){return{ph:.5,acc:0,v:0,sd:.3,SL:.62,st:Object.assign({},y,L),size:z||1,n:0,hit:"",set:0,on:!1,t:0,slope:0,tired:0,load:1,CL:0,leap:null,pre:0,abs:0,did:-1,f:{L:{z:M,b:2,g:!0},R:{z:F,b:22,g:!0}}}}function w(L,z){let G=x[0],j=x[1],J=p(z),k=u(G.px,j.px,J);L.on=!1,L.set=J,L.f.L.z=M-k,L.f.R.z=F-k,L.slope=0,L.load=1,L.f.L.b=u(G.bL,j.bL,J),L.f.R.b=u(G.bR,j.bR,J),L.px=k*L.size}function D(L){L.on=!0,L.t=0,L.ph=.5,L.acc=.9,L.f.L.g=!0,L.f.R.g=!1,L.f.L.len=L.f.L.z+.5,L.f.L.z0=L.f.L.z,L.f.R.u0=.5,L.f.L.b0=null}let H=(L,z,G,j)=>4+1.55*Math.max(0,L-5.5)+Math.atan(z/c)/e+Math.atan(.0049*G*Math.abs(G)/c)/e+j*(j>0?26:17),C=L=>-.05-.27*Math.max(0,L.acc)+.16*Math.max(0,-L.acc)+(L.CL||A(L.v))*.47,P=L=>p(Math.max(0,L.acc)/.5),N=3.9;function V(L,z,G){let j=Math.max(0,z.v)/L.size;L.t+=G,L.v=j,L.acc+=(m((z.a||0)/R,-.6,1)-L.acc)*(1-Math.exp(-G/.1)),L.slope+=((z.slope||0)-L.slope)*(1-Math.exp(-G/.15)),L.tired=z.tired||0;let J=L.slope;L.SL=u(S(j),Math.min(S(j),Math.max(.6,j/N)),L.on?P(L):0)*L.st.len*(1-.6*J)*(1-.22*m((Math.abs(z.bend||0)-.35)/.65,0,1)),L.CL=A(j)*(1+1.2*J)*(1+.1*L.tired),L.sd=m(L.CL/(2*L.SL),.12,.42);let k=j*G,Z=L.ph;L.hit="";let ie=z.hop;if(L.pre=0,L.leap){let re=L.leap;L.sd=re.c2/2,L.ph+=G*(1-re.c2)/2/re.tf,Math.floor(L.ph*2)>re.n&&(L.leap=null,L.abs=1,L.absT=re.tf)}else{let re=m(L.sd*2,.05,.98),Y=v(L.ph*2);if(L.abs&&Y>re&&(L.abs=0),ie&&ie.id!==L.did&&L.on){let q=ie.d/L.size,ee=v(re-Y),ue=Math.max(0,Math.round(q/L.SL-ee)),_e=(ee+ue)*L.SL;_e>.12&&(L.SL*=m(q/_e,.84,1.18)),ue===0&&Y<re&&(L.pre=1,L.preT=ie.tf)}L.ph+=k/(2*L.SL);let se=v(L.ph*2);L.pre&&se>=re&&(L.leap={tf:ie.tf,c2:re,n:Math.floor(L.ph*2)},L.did=ie.id,L.pre=0)}for(let re of["R","L"]){let Y=re==="R"?0:.5,se=v(L.ph+Y),q=v(Z+Y),ee=L.f[re];se<q&&(ee.g=!0,ee.out=!1,ee.z=C(L),ee.z0=ee.z,ee.len=L.CL,L.hit=re==="R"?"right":"left",L.n++),ee.g&&(ee.z-=k,ee.s=m((ee.z0-ee.z)/ee.len,0,1),(ee.out||ee.z<=ee.z0-ee.len||se>=Math.max(L.sd,.44))&&(ee.g=!1,ee.u0=Math.min(se,.6)))}}let W=(L,z)=>(z*15+4*(1-p(L/.25)))*(1-p((L-.3)/.2))+(58+8*z)*Math.pow(p((L-.34)/.86),1.05);function X(L,z,G,j,J){let k=Math.atan(J||0);j-=L*(J||0);let Z,ie,re,Y;do Z=z*e-k,ie=L-o*Math.cos(Z)+a*Math.sin(Z)-G,re=j-(o*Math.sin(Z)+a*Math.cos(Z)+.004),Y=Math.hypot(ie,re),z+=.4;while(Y>_&&ie<0&&z<d);let se=Y>_;return Y=m(Y,.3,_),{th:(Math.atan2(ie,re)+Math.acos(m((n*n+Y*Y-s*s)/(2*n*Y),-1,1)))/e,out:se,kn:180-Math.acos(m((n*n+s*s-Y*Y)/(2*n*s),-1,1))/e,b:Z}}function K(L,z){z=z||{};let G=L.st,j=L.v,J=Math.max(0,L.acc),k=Math.max(0,-L.acc),Z=z.tired||0,ie=L.on&&z.dig||0,re=ie*(1-Z*.28),Y=P(L),se=L.on?p((ie-.62)/.34)*(1-Z*.25)*(1-.6*Y):0,q=z.br||0,ee=L.slope,ue=L.sd,_e=m(j/6.5,0,1.1),he=v(L.ph),Ae=x[0],Me=x[1],we=G.rd||{},Ge=Ve=>u(Ae[Ve],Me[Ve]+(we[Ve]||0),L.set),le=L.on?p(L.t/.42):0,B=Math.cos(t*2*he),xe=L.on?m(.35+j/4,0,1):0,Se=H(j*L.size,L.acc*R*L.size,z.wind==null?j*L.size:z.wind,ee)+G.lean+15*Y+2.2*B*_e,Ie=Se*.93-3*B*_e+Z*4+re*1.5-q*2.2,me=Math.min(Se*.42,22)-4+Z*2.5*(1+Math.sin(t*2*he)*.8)-q*1.5*(ie+Z)+G.head,je=.17*xe*G.twist*Math.cos(t*(he-.8))*(1+J*.5+re*.2),Be=-je*(1.75+.95*re+.45*se+.4*Z),Te=L.SL/Math.max(1.2,j),U=v(he*2),E=m(ue*2,.05,.98),ne=Te*E,ve=L.leap?L.leap.tf:Te-ne,fe=L.leap?Math.sin(Math.PI*m((U-E)/(1-E),0,1)):0,Ee=c*ve/2,Ce=.835-.085*J-.012*Z,de=(U-E)/(1-E)*ve,ge=Ve=>Math.min(.1,c*Ve/2*ne/Math.PI*1.1),Pe=Math.min(.05,Ee*ne/Math.PI*1.25+.006)*G.bounce*(1+Z*.3),ke=p(U/E),Q=L.pre?u(Pe,Math.max(Pe,ge(L.preT)),ke):L.abs?u(Math.max(Pe,ge(L.absT)),Pe,ke):Pe,pe=Math.sin(Math.PI*m(U/E,0,1));L.load=L.on?U<E?1+Q*Math.pow(Math.PI/ne,2)/c*pe:0:1;let be=U<E?Ce-Q*pe:Ce+(Ee*de-c*de*de/2)*(L.leap?1:G.bounce);Se+=3*fe,Ie-=2*fe,le<1&&(Se=u(Ge("sp"),Se,le),Ie=u(Ge("ch"),Ie,le),me=u(Ge("hd"),me,le),je=u(Ge("pt"),je,le),Be=u(Ge("tw"),Be,le),be=u(Ge("Y"),be,le));let Re=U<E?Math.sin(Math.PI*U/E):0,Fe=he<.5?-1:1,Ne=Fe*(.022*Re*_e+.03*Z*Math.sin(Math.PI*U))*le,Ze=Fe*.07*Re*_e*le,ye={w:-1,hy:0,ph:he,amp:1,roll:0,pt:je,tw:Be,pdrop:Ze,px:L.on?0:L.px||0},nt=(Ve,ht)=>[Ve,-Math.cos(ht),Math.sin(ht)],Ye=(25+5.6*Math.min(j,7.6))*G.knee*(1-Z*.13)+J*6+re*(19-15*Y)+se*9+ee*90,Ue=(52+10*Math.min(j,7.4))*G.kick*(1-Z*.07)-J*24+re*8+se*6;for(let[Ve,ht,Jt]of[["R",-1,0],["L",1,.5]]){let dt=L.f[Ve],Ii=v(he+Jt),es=[Math.sin(ht*.05),0,Math.cos(.05)],ts=-.03*Math.sin(Se*e)-Math.sin(je)*r*ht,ns=be-.03*Math.cos(Se*e),Lt,tn,nn;ye["y"+Ve]=ht*.05;let is=Ct=>[es[0]*Math.cos(Ct),-Math.sin(Ct),Math.cos(Ct)];if(dt.g){L.on&&(dt.b=L.n<1&&Ve==="L"?u(dt.b0=dt.b0==null?dt.b:dt.b0,62,p((dt.s||0)/.95)):W(dt.s||0,J)+60*ee*(1-p((dt.s||0)/.3)));let Ct=X(dt.z,dt.b,ts,ns,ee);Lt=Ct.th,tn=Ct.kn,nn=is(Ct.b),dt.th=Lt,dt.kn=tn,dt.ba=Ct.b,dt.out=Ct.out&&L.on&&dt.z<0,ye["e"+Ve]=[es[0],ee-.02,1],ye["p"+Ve]=m(Ct.b/1.1,0,1)}else{let Ct=dt.u=m((Ii-(dt.u0||0))/(1-(dt.u0||0)),0,1),I=.17*xe*G.twist*Math.cos(t*(Jt-.8+(ht<0,0)))*(1+J*.5),$=X(C(L),W(0,J)+60*ee,-.03*Math.sin(Se*e)-Math.sin(I)*r*ht,Ce-.03,ee),ce={th:dt.th,kn:dt.kn};if(ce.th==null){let it=X(dt.z,dt.b,ts,ns,ee);ce.th=dt.th=it.th,ce.kn=dt.kn=it.kn}let ae=Math.max(Ye,$.th+8),oe=Math.max(Ue,ce.kn+10);Lt=h([[-.1,ce.th+7],[0,ce.th],[.1,ce.th+1-6*se],[.3,u(ce.th,ae,.36-.05*se)],[.55,ae*.94],[.68,ae],[.84,u(ae,$.th,.45)],[1,$.th],[1.1,$.th-9]],Ct),tn=h([[-.1,ce.kn-4],[0,ce.kn],[.14,u(ce.kn,oe,.6-.12*se)],[.36,oe],[.56,oe*.9],[.76,u(oe,$.kn,.55)],[.92,Math.max(9,u(oe,$.kn,.97))],[1,$.kn],[1.1,$.kn+6]],Ct),fe&&(Ii>.5?(Lt+=20*fe,tn=Math.max(8,tn-6*fe)):(Lt-=9*fe,tn+=16*fe));let Le=dt.ba==null?dt.b*e:dt.ba,He=$.b,De=.045*Math.sin(Math.PI*m(Ct,0,1)),Oe=0,Qe,Ke;do{let it=(Lt-tn)*e,We=it+(88-36*Math.exp(-Ct*9))*e;nn=g(g([es[0]*.8,-Math.cos(We),Math.sin(We)],is(Le),1-p(Ct/.22)),is(He),p((Ct-.66)/.34)),Ke=g([es[0],ee-.02,1],nn,p(Ct/.16));let at=ns-n*Math.cos(Lt*e)-s*Math.cos(it),wt=Math.hypot(nn[0],nn[2]),mt=-a*wt*(nn[2]<0?-1:1);Qe=Math.min(at+mt-l*nn[1],at+mt+o*nn[1],at+mt+o*nn[1]+f*Ke[1])-De-ee*(ts+n*Math.sin(Lt*e)+s*Math.sin(it)),Qe<0&&(Lt+=Math.min(3,-Qe*90),tn+=Math.min(6,-Qe*180))}while(Qe<-.001&&++Oe<14);ye["p"+Ve]=.2,ye["e"+Ve]=Ke}ye["d"+Ve]=nn,ye["t"+Ve]=nt(-ht*.05+ht*.03*Z,Lt*e),ye["s"+Ve]=nt(-ht*.015,(Lt-tn)*e);let di=Math.cos(t*(Ii-.29)),mn=di*(1+.3*re*(1-di*di)),Li=-ht*(z.bend||0),Di=(14+26*_e+J*15+re*25+se*12)*G.arm*(1-Z*.16)*(Li>0?1+.22*Li:1+.32*Li),Ys=O(L,Ve),Kn=-13-27*Y+Di*(1-.24*Y)*mn+(mn>0?3:0)-4*re,ss=93+G.elbow+(11+24*re)*Math.max(0,mn)+11*Math.min(0,mn)-14*Math.exp(-Math.pow((mn+.1)/.35,2))-Z*6-re*10*Math.max(0,-mn),qs=.16+.12*Math.max(0,-mn)+Z*.16+G.out+.12*Math.max(0,Li)+.2*fe,rs=L.on?p(L.t/.3):0;Kn=u(Ys[0],Kn,rs),qs=u(Ys[1],qs,rs),ss=u(Ys[2],ss,rs);let Vr=(Kn+ss)*e;Kn*=e,ye["a"+Ve]=[ht*qs,-Math.cos(Kn),Math.sin(Kn)],ye["f"+Ve]=[-ht*u(.05,.42,m(.5+mn*.5,0,1))*u(.3,1,rs),-Math.cos(Vr),Math.sin(Vr)],ye["g"+Ve]=mn*.03*_e}return ye.br=q*.9+Z*.7+ie*.25,ye.lo=-be,ye.sp=[Ne,Math.cos(Se*e),Math.sin(Se*e)],ye.ch=[-Ne*.7+(z.turn||0),Math.cos(Ie*e),Math.sin(Ie*e)],ye.hd=[Ne*.3+Math.sin(t*he)*(.03*Z+.05*Z*ie),Math.cos(me*e),Math.sin(me*e)],ye}let O=(L,z)=>x[0].arm["a"+z].map((G,j)=>u(G,x[1].arm["a"+z][j]+(L.st.rd&&j!==1?j?L.st.rd.el||0:(z==="L"?-1:1)*(L.st.rd.arm||0):0),L.set));i.LightStride={create:b,stand:w,go:D,step:V,pose:K,STYLE:y,AMAX:R,stepLen:S,contact:A,lean:H},typeof Ko<"u"&&Ko.exports&&(Ko.exports=i.LightStride)})(typeof window<"u"?window:globalThis)});var Bf=gn((Mb,Zo)=>{(function(i){"use strict";let e={wait:[142,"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",15],joy:[171,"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",30],up:[186,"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",30]},t=["sp","ch","hd","aL","aR","fL","fR","tL","tR","sL","sR","dL","dR","eL","eR"],n=["pt","tw","pdrop","hy"],s=t.length*3+n.length,r={},a=c=>r[c]||(r[c]=Int8Array.from(typeof atob=="function"?atob(e[c][1]):Buffer.from(e[c][1],"base64").toString("binary"),l=>l.charCodeAt(0)));function o(c,l){let f=a(c),m=e[c][0],u=Math.max(0,Math.min(m-1.001,l*e[c][2])),p=Math.floor(u),v=u-p,T=h=>(f[p*s+h]+(f[(p+1)*s+h]-f[p*s+h])*v)/126,g={pL:0,pR:0};return t.forEach((h,y)=>{g[h]=[T(y*3),T(y*3+1),T(y*3+2)]}),n.forEach((h,y)=>{g[h]=T(t.length*3+y)*2}),g}i.LightActs={at:o,secs:c=>e[c][0]/e[c][2]},typeof Zo<"u"&&Zo.exports&&(Zo.exports=i.LightActs)})(typeof window<"u"?window:globalThis)});var Nf=gn((bb,$o)=>{(function(i){"use strict";let e={H:159,leg:1,shin:1,tor:1,arm:1,sh:1,ch:1,wa:1,hi:1,gT:1,gC:1,gA:1,gF:1,nk:1},t={arm:1,body:1,head:0,turn:1,tempo:1,smile:1,late:0},n={top:1,leg:.8,topW:1,legW:.9},s={rina:{body:{H:161,leg:1.01,gT:.98,gC:1.02},move:{},wear:{leg:.9,legW:.8}},yuna:{body:{H:173,leg:1.05,tor:.96,arm:1.03,sh:1.08,wa:.94,hi:.96,gT:.96},move:{arm:.72,body:.75,head:-3,turn:.8,tempo:.95,smile:.6,late:.15},wear:{top:.8,leg:.7,topW:.6,legW:.6}},coco:{body:{H:149,leg:.945,tor:1.03,arm:.96,sh:1.03,ch:1.06,wa:1.18,hi:1.13,gT:1.25,gC:1.2,gA:1.19,gF:1.12},move:{arm:1.18,body:1.2,head:-4,turn:1.1,tempo:1.12,smile:1.1},wear:{top:1.1,leg:1,topW:1.2}},sora:{body:{H:167,leg:1.03,shin:1.03,arm:1.06,sh:.91,ch:.92,wa:.89,hi:.93,gT:.87,gC:.88,gA:.85,gF:.9,nk:1.06},move:{arm:.65,body:.9,head:7,turn:.8,tempo:.84,smile:.6,late:.45},wear:{top:1.1,topW:.5,legW:1.3}},toki:{body:{H:163,sh:1.14,ch:1.07,wa:1.04,hi:.99,gT:1.06,gC:1.06,gA:1.26,gF:1.2},move:{arm:.85,body:.9,head:2,turn:1.15,tempo:1.18,smile:.7},wear:{top:.9,leg:1,topW:.8}},mata:{body:{H:157,leg:.975,tor:1.02,sh:1,ch:1.09,wa:1.24,hi:1.16,gT:1.19,gC:1.09,gA:1.2,gF:1.08},move:{arm:.58,body:.8,head:7,turn:.7,tempo:.88,smile:.6,late:.3},wear:{topW:1.1}},kagami:{body:{H:170,leg:.96,tor:1.05,arm:1.03,sh:1.17,ch:1.1,wa:1.1,hi:1.04,gT:1.08,gC:1.04,gA:1.17,gF:1.1},move:{arm:.78,body:.85,head:5,turn:1.15,tempo:.92,smile:.65,late:.2},wear:{top:1.1,leg:1.1,topW:1.2,legW:.8}},biri:{body:{H:153,leg:.98,tor:.985,wa:1.03,hi:1.08,gT:1.25,gC:1.23,gA:1.02,gF:1.05},move:{arm:1.05,body:1.1,head:1,tempo:1.06,late:.1},wear:{topW:.7,legW:.8}},sumi:{body:{H:158,leg:1.04,shin:1.05,arm:1.03,sh:.92,ch:.94,wa:.91,hi:.98,gT:.93,gC:.93,gA:.88,gF:.92,nk:1.1},move:{arm:.48,body:.7,head:8,turn:.7,tempo:.85,smile:.5,late:.5},wear:{leg:.5,topW:.9}}},r=(h,y)=>Object.assign({},y==="body"?e:y==="wear"?n:t,(s[h]||{})[y]);function a(h,y){let S=Math.pow(h.H/159,.35),A=y.leftUpperLeg[1],R=y.leftFoot[1],_=y.leftLowerLeg[1],d=y.neck[1],M=y.head[1],F=(h.H/100-S*(1.59-M)-R*S)/((_-R)*h.leg*h.shin+(A-_)*h.leg+(d-A)*h.tor+(M-d)*h.nk),x=(S+F)/2,b={hips:[F*h.hi*1.045,F*h.tor,F*(1+(h.hi-1)*.8)],spine:[F*h.wa*1.03,F*h.tor,F*(1+(h.wa-1)*.9)],chest:[F*(h.wa+h.ch)/2*1.05,F*h.tor,F*h.ch*1.05],upperChest:[F*h.ch*1.05,F*h.tor,F*h.ch*1.05],neck:[F*(1+(h.ch-1)*.4),F*h.nk,F],head:[S,S,S]};for(let w of["left","right"])b[w+"Shoulder"]=[F*(1+(h.sh-h.ch)*2.2+(h.ch-1)),F,F],b[w+"UpperArm"]=[F*h.arm,F*h.gA,F*h.gA],b[w+"LowerArm"]=[F*h.arm,F*h.gF,F*h.gF],b[w+"Hand"]=[x,x,x],b[w+"UpperLeg"]=[F*h.gT,F*h.leg,F*h.gT],b[w+"LowerLeg"]=[F*h.gC,F*h.leg*h.shin,F*h.gC],b[w+"Foot"]=b[w+"Toes"]=[S,S,S];return b}let o=(h,y,S)=>{let A=a(r(h,"body"),y),R=y.leftUpperLeg[1],_=y.leftLowerLeg[1],d=y.leftFoot[1];return((R-_)*A.leftUpperLeg[1]+(_-d)*A.leftLowerLeg[1]+d*A.leftFoot[1])/R/S};function c(h,y,S,A,R){let _=a(r(h,"body"),A),d=o(h,A,R),M=y.length,F={},x=[],b=[];y.forEach((K,O)=>{F[K]=O,x[O]=S[K]==null?-1:F[S[K]],b[O]=_[K].map(L=>L/R)});let w=y.map(K=>A[K]),D=y.map(()=>[0,0,0]),H=["left","right"].map(K=>({u:F[K+"UpperLeg"],l:F[K+"LowerLeg"],f:F[K+"Foot"],t:F[K+"Toes"],b:[A[K+"Toes"][0],0,A[K+"Toes"][2]]})),C=(K,O,L)=>{let z=O*12,G=[0,0,0];for(let j=0;j<3;j++)G[j]=K[z+j*4]*L[0]+K[z+j*4+1]*L[1]+K[z+j*4+2]*L[2]+K[z+j*4+3];return G},P=(K,O,L)=>{let z=O*12,G=w[O];for(let j=0;j<3;j++)K[z+j*4+3]=L[j]-(K[z+j*4]*G[0]+K[z+j*4+1]*G[1]+K[z+j*4+2]*G[2])},N=(K,O,L,z)=>{let G=O*12,j=L[1]*z[2]-L[2]*z[1],J=L[2]*z[0]-L[0]*z[2],k=L[0]*z[1]-L[1]*z[0],Z=L[0]*z[0]+L[1]*z[1]+L[2]*z[2],ie=1/(1+Z),re=[Z+j*j*ie,j*J*ie-k,j*k*ie+J,j*J*ie+k,Z+J*J*ie,J*k*ie-j,j*k*ie-J,J*k*ie+j,Z+k*k*ie];for(let Y=0;Y<3;Y++){let se=K[G+Y],q=K[G+4+Y],ee=K[G+8+Y];for(let ue=0;ue<3;ue++)K[G+ue*4+Y]=re[ue*3]*se+re[ue*3+1]*q+re[ue*3+2]*ee}},V=(K,O)=>[K[0]-O[0],K[1]-O[1],K[2]-O[2]],W=K=>Math.hypot(K[0],K[1],K[2]),X=K=>{let O=W(K)||1;return[K[0]/O,K[1]/O,K[2]/O]};return K=>{let O=H.map(G=>C(K,G.u,w[G.u])),L=H.map(G=>C(K,G.f,G.b));for(let G=0;G<M;G++){let j=G*12,J=x[G],k=w[G],Z=D[G];if(J<0){let ie=C(K,G,k);Z[0]=ie[0],Z[1]=ie[1],Z[2]=ie[2]}else{let ie=J*12,re=w[J];for(let Y=0;Y<3;Y++)Z[Y]=D[J][Y]+K[ie+Y*4]*(k[0]-re[0])+K[ie+Y*4+1]*(k[1]-re[1])+K[ie+Y*4+2]*(k[2]-re[2])}for(let ie=0;ie<3;ie++)for(let re=0;re<3;re++)K[j+ie*4+re]*=b[G][re];P(K,G,Z)}let z=[0,1,2].map(G=>(d*(O[0][G]+O[1][G])-D[H[0].u][G]-D[H[1].u][G])/2);for(let G=0;G<M;G++)for(let j=0;j<3;j++)D[G][j]+=z[j],K[G*12+j*4+3]+=z[j];return H.forEach((G,j)=>{let J=D[G.u],k=D[G.l],Z=D[G.f],ie=C(K,G.f,G.b),re=W(V(k,J)),Y=W(V(Z,k)),se=[0,1,2].map(B=>d*L[j][B]+Z[B]-ie[B]),q=V(se,J),ee=Math.min(W(q),(re+Y)*.9998),ue=X(q),_e=V(k,J),he=_e[0]*ue[0]+_e[1]*ue[1]+_e[2]*ue[2],Ae=X(_e.map((B,xe)=>B-ue[xe]*he)),Me=(re*re+ee*ee-Y*Y)/(2*ee),we=Math.sqrt(Math.max(0,re*re-Me*Me)),Ge=J.map((B,xe)=>B+ue[xe]*Me+Ae[xe]*we),le=J.map((B,xe)=>B+ue[xe]*ee);N(K,G.u,X(V(k,J)),X(V(Ge,J))),N(K,G.l,X(V(Z,k)),X(V(le,Ge))),P(K,G.u,J),P(K,G.l,Ge);for(let B of[G.f,G.t])for(let xe=0;xe<3;xe++)K[B*12+xe*4+3]+=le[xe]-Z[xe]}),K}}let l=h=>{let y=Math.hypot(h[0],h[1],h[2])||1;return[h[0]/y,h[1]/y,h[2]/y]},f=(h,y,S)=>l(h.map((A,R)=>A+(y[R]-A)*S));function m(h,y){let S=r(y,"move"),A=Object.assign({},h),R=Math.PI/180;for(let[M,F]of[["L",1],["R",-1]])A["a"+M]=f([F*.2,-.97,.05],h["a"+M],S.arm),A["f"+M]=f([F*.05,-.96,.27],h["f"+M],S.arm);A.sp=f([0,1,0],h.sp,S.body),A.ch=f([0,1,0],h.ch,S.body),A.hy=(h.tw||0)+((h.hy||0)-(h.tw||0))*S.turn;let _=S.head*R,d=A.hy;A.hd=l(h.hd.map((M,F)=>M+[Math.sin(d),0,Math.cos(d)][F]*Math.tan(_)));{let M=Math.hypot(A.hd[0],A.hd[2]),F=Math.atan2(M,A.hd[1]),x=26*R,b=x*Math.tanh(F/x),w=M>1e-4?Math.sin(b)/M:0;A.hd=[A.hd[0]*w,Math.cos(b),A.hd[2]*w]}return A}let u=h=>Math.atan2(Math.sin(h),Math.cos(h)),p=(h,y,S)=>{let A=Object.assign({},h);for(let R in y){let _=y[R],d=h[R];A[R]=Array.isArray(_)?Array.isArray(d)?l(d.map((M,F)=>M+(_[F]-M)*S)):_:typeof d=="number"||d==null?(d||0)+(R==="hy"||R==="pt"||R==="tw"?u(_-(d||0)):_-(d||0))*S:_}return A},v={sp:1,ch:1,hd:1,aL:.25,aR:.25,fL:.25,fR:.25},T=null;function g(h,y,S){let A=i.LightActs,R=r(y,"move"),_=A.secs("wait"),d=1.6,M=(S*R.tempo+40-R.late)%(_+d),F=Math.min(1,M/1.2,Math.max(0,_-M)/1.2);if(F<=0)return h;let x=F*F*(3-2*F),b=A.at("wait",M),w=Object.assign({},h);T=T||A.at("wait",0);for(let D in v){let H=x*v[D]*(D==="sp"||D==="ch"?R.body:D==="hd"?1:R.arm);w[D]=l(h[D].map((C,P)=>C+(b[D][P]-T[D][P])*H))}return w.hy=(h.hy||0)+.5*Math.tanh(u(b.hy-T.hy)*R.turn/.5)*x,w.tw=(h.tw||0)+u(b.tw-T.tw)*x*R.body*.6,w}i.LightPeople={TABLE:s,get:r,scales:a,legs:o,shaper:c,move:m,blend:p,sway:g},typeof $o<"u"&&$o.exports&&($o.exports=i.LightPeople)})(typeof window<"u"?window:globalThis)});var Uf=gn((Ab,el)=>{(function(i){"use strict";let t=Math.PI*2,n=(h,y,S)=>Math.max(y,Math.min(S,h)),s=h=>(h=n(h,0,1),h*h*(3-2*h)),r=["L","R"],a={f:4.2,z:.42,chest:85,nod:60,arm:5,sh:14,hair:{l:.17,drag:.36,c:3.6,k:14},cloth:{l:.14,drag:.26,c:4.6,k:40},bulge:[.009,.007,.01],shake:[13,.2,.5]},o=h=>({o:h,x:[[0,-h.l,0],[0,-2*h.l,0]],v:[[0,0,0],[0,0,0]],a:null,out:[[0,0,0],[0,0,0]]}),c=(h,y)=>({wear:y||{topW:1,legW:1},flow:[0,1,0,0],flap:[0,0,0],s:0,sv:0,h:0,hair:o(Object.assign({},a.hair,{l:a.hair.l*(h||1)})),cloth:o(a.cloth),act:{L:[.1,.1,.1],R:[.1,.1,.1]},sh:{L:[0,0,0,0],R:[0,0,0,0]},was:{L:!0,R:!0},mu:Array.from({length:8},()=>[0,0,0,0])}),l=(h,y)=>{let S=Math.cos(y),A=Math.sin(y),R=h[1]*S-h[2]*A;h[2]=h[1]*A+h[2]*S,h[1]=R};function f(h,y,S,A){let R=Math.max(1,Math.ceil(A/.006)),_=A/R,d=t*a.f,M=y.on&&y.v>.8?n(y.load,0,4)-1:0,F=y.tired||0;for(let H=0;H<R;H++)h.sv+=(M*9.8-d*d*h.s-2*a.z*(1-F*.3)*d*h.sv)*_,h.s+=h.sv*_,h.h+=(h.s-h.h)*(1-Math.exp(-_/.045));let x=Math.PI/180,b=n(h.s,-.035,.045),w=n(h.h,-.035,.045),D=1+F*.4;l(S.ch,b*a.chest*D*x),l(S.hd,w*a.nod*D*x);for(let H of r)S["f"+H][1]-=b*a.arm;return h.br=-b*a.sh,S}function m(h,y,S,A,R){let _=h.o,d=_.l;h.a||(h.a=y.slice());let M=Math.max(1,Math.ceil(R/.008)),F=R/M,x=h.a,b=0;for(let w=0;w<3;w++)b=Math.max(b,Math.abs(y[w]-x[w]));if(b>.5){h.a=y.slice();return}h.w||(h.w=h.x.map(w=>w.map((D,H)=>D+x[H])));for(let w=1;w<=M;w++){let D=y.map((C,P)=>x[P]+(C-x[P])*w/M),H=D;for(let C=0;C<2;C++){let P=h.w[C],N=h.v[C],V=P.slice();for(let X=0;X<3;X++){let K=D[X]-(X===1?d*(C+1):0),O=(X===1?-9.8:0)+S[X]*_.drag*(1+C*.35)-A[X]-_.c*N[X]-_.k*(P[X]-K);N[X]+=O*F,P[X]+=N[X]*F}let W=Math.hypot(P[0]-H[0],P[1]-H[1],P[2]-H[2])||1;if(W>d)for(let X=0;X<3;X++)P[X]=H[X]+(P[X]-H[X])*d/W;for(let X=0;X<3;X++)N[X]=n((P[X]-V[X])/F,-9,9);H=P}}h.a=y.slice();for(let w=0;w<2;w++)for(let D=0;D<3;D++)h.out[w][D]=h.w[w][D]-y[D]+(D===1?d*(w+1):0)}let u=(h,y)=>h>0?y*Math.tanh(h/y):h;function p(h,y,S){h.out.forEach((A,R)=>{let _=h.o.l/.17*(R+1),d=A[0]*y+A[2]*S,M=A[0]*S-A[2]*y,F=u(d,.022*_),x=Math.sign(M)*u(Math.abs(M),.055*_);A[0]=F*y+x*S,A[2]=F*S-x*y,A[1]=u(A[1],.03*_+.6*Math.max(0,-F))})}let v={max:.075,half:45,idle:1.1,wave:[3,3.2]};function T(h,y,S,A){let R=Math.max(S,v.idle),_=Math.hypot(y[0],y[2]),d=Math.min(1,A*6),M=h.flow;if(_>.05){M[0]+=(y[0]/_-M[0])*d,M[1]+=(y[2]/_-M[1])*d;let x=Math.hypot(M[0],M[1])||1;M[0]/=x,M[1]/=x}M[2]=(M[2]+A*(v.wave[0]+v.wave[1]*R)/Math.sqrt(h.wear.topW))%(t*100);let F=x=>v.max*R*R/(R*R+v.half*x);h.flap[0]+=(F(h.wear.topW)-h.flap[0])*d,h.flap[1]+=(F(h.wear.legW)*.8-h.flap[1])*d,h.flap[2]=n(h.cloth.out[1][1]*.4,-.02,.025)/h.wear.topW}function g(h,y,S,A,R,_){if(!R)return h;let d=y.v*(y.size||1),M=Math.sin(A),F=Math.cos(A),x=y.wf==null?d:y.wf,b=y.ws||0,w=Math.hypot(x,b),D=w*x,H=w*b,C=[-M*D+F*H,.1*D,-F*D-M*H],P=(y.acc||0)*5.4,N=y.al||0,V=[M*P+F*N,0,F*P-M*N],W=h.tm=(h.tm||Math.random()*9)+R,X=w*w*.055*(Math.sin(W*31)+.6*Math.sin(W*47+1));if(C[1]+=X,C[0]+=F*X*.6,C[2]-=M*X*.6,m(h.hair,S.hea,C,V,R),p(h.hair,M,F),m(h.cloth,S.pel,C,V,R),T(h,C,w,R),_===0)return h;let K=y.tired||0,O=y.slope||0,L=n(y.load||0,0,4)/3.4,z=y.on&&d>.5?1:0;return r.forEach((G,j)=>{let J=y.f[G],k=J.g&&z,Z=J.s||0,ie=J.u||0,re=h.act[G],Y=h.sh[G],se=(Ae,Me,we)=>s((we-Ae)/(Me-Ae)),q=1+.3*Math.max(0,y.acc),ee=z?k?[L*(1.05-se(.4,.95,Z))*q+Math.max(0,-O)*2.5,.6*(1-se(.1,.6,Z)),L*(.35+.75*se(.15,.55,Z))*q+Math.max(0,O)*2.5]:[.3*se(.6,.85,ie)+.2*(1-se(.1,.4,ie)),.85*se(.6,.85,ie),.35*se(.8,1,ie)]:[y.set*.6,y.set*.3,y.set*.6];for(let Ae=0;Ae<3;Ae++){let Me=n(ee[Ae],0,1.15);re[Ae]+=(Me-re[Ae])*(1-Math.exp(-R/(Me>re[Ae]?.022:.05)))}if(k&&!h.was[G]){let Ae=a.shake[2]*n(d/6.5,0,1.2)*(1+K*.25-O*2);Y[1]-=Ae,Y[3]-=Ae*.8}h.was[G]=k;let ue=Math.max(1,Math.ceil(R/.004)),_e=R/ue;for(let Ae=0;Ae<ue;Ae++)for(let Me of[0,2]){let we=Me?re[2]:Math.max(re[0],re[1]),Ge=t*(a.shake[0]+4*we);Y[Me+1]+=(-Ge*Ge*Y[Me]-2*(a.shake[1]+.2*we)*Ge*Y[Me+1])*_e,Y[Me]+=Y[Me+1]*_e}let he=_??1;for(let Ae=0;Ae<3;Ae++){let Me=h.mu[j*4+Ae],we=Y[Ae===2?2:0]*he;Me[0]=a.bulge[Ae]*re[Ae]*he,Me[1]=M*we*-.35,Me[2]=we,Me[3]=F*we*-.35}}),h}i.LightWeight={create:c,body:f,soft:g,P:a,F:v},typeof el<"u"&&el.exports&&(el.exports=i.LightWeight)})(typeof window<"u"?window:globalThis)});var Of=gn((wb,tl)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=.39,s=.395,r=.078,a=.07,o=.098,c=.052,l=(n+s)*.999,f=.62,m=(M,F,x)=>Math.max(F,Math.min(x,M)),u=(M,F,x)=>M+(F-M)*x,p=M=>(M=m(M,0,1),M*M*(3-2*M)),v=M=>(M%1+1)%1;function T(M,F){let x=0;for(;x<M.length-2&&M[x+1][0]<=F;)x++;let b=M[x],w=M[x+1],D=M[x-1]||[2*b[0]-w[0],b[1]],H=M[x+2]||[2*w[0]-b[0],w[1]],C=w[0]-b[0],P=m((F-b[0])/C,0,1),N=(w[1]-D[1])/(w[0]-D[0])*C,V=(H[1]-b[1])/(H[0]-b[0])*C,W=P*P,X=W*P;return(2*X-3*W+1)*b[1]+(X-2*W+P)*N+(-2*X+3*W)*w[1]+(X-W)*V}let g={arm:1,elbow:0,out:0,sp:0,hd:0,twist:1,len:1,bounce:1},h=M=>.36+.24*M,y=(M,F)=>({ph:.1,k:0,v:0,SL:.6,size:F||1,st:Object.assign({},g,M),slope:0,hit:"",load:1,acc:0,on:!1,set:0,tired:0,f:{L:{},R:{}}});function S(M,F,x,b){F=Math.max(0,F)/M.size,M.v=F,M.k+=((F>.12?1:0)-M.k)*(1-Math.exp(-x/.22)),M.slope+=((b||0)-M.slope)*(1-Math.exp(-x/.3)),M.SL=h(F)*M.st.len*(1-.5*Math.abs(M.slope));let w=M.ph;M.ph+=F*x/(2*M.SL),M.hit="";for(let[D,H]of[["right",0],["left",.5]])v(M.ph+H)<v(w+H)&&(M.hit=D)}let A=M=>M<.09?-17*(1-p(M/.09)):M<.36?0:52*Math.pow(p((M-.36)/.36),1.15);function R(M,F){let x=F*e;return x<0?[M-c+c*Math.cos(x)+a*Math.sin(x),a*Math.cos(x)-c*Math.sin(x)]:[M+o-o*Math.cos(x)+a*Math.sin(x),o*Math.sin(x)+a*Math.cos(x)]}function _(M,F,x,b){let w=M-x,D=b-F,H=Math.hypot(w,D);return H=m(H,.3,l),{th:(Math.atan2(w,D)+Math.acos(m((n*n+H*H-s*s)/(2*n*H),-1,1)))/e,kn:180-Math.acos(m((n*n+s*s-H*H)/(2*n*s),-1,1))/e}}function d(M,F){let x=M.st,b=M.k,w=v(M.ph),D=2*M.SL,H=M.slope,C=Math.cos(t*w),P=F||0,N=u(.862,.853+.021*x.bounce*Math.cos(t*2*(w-.31))-Math.max(0,H)*.05,b),V=.085*x.twist*b*Math.cos(t*(w-.98)),W=-V*.9,X=x.sp+2.2*b+H*40,K=X*.6-1.2*P,O=-.017*b*Math.sin(t*(w+0)),L=.05*b*Math.sin(t*(w-.04)),z={w:-1,hy:0,ph:w,amp:1,roll:0,pt:V,tw:W,pdrop:-L,px:0},G=(Z,ie)=>[Z,-Math.cos(ie),Math.sin(ie)],j=N-.03,J=.5*f*D*.98;M.load=1;for(let[Z,ie,re]of[["R",-1,0],["L",1,.5]]){let Y=v(w+re),se=-Math.sin(V)*r*ie-.03*Math.sin(X*e),q=M.f[Z],ee,ue,_e,he=B=>{let xe=A(B),Se=R(J-B*D-.035,xe),Ie=H*Se[0];return Object.assign(_(Se[0],Se[1]+Ie,se,j),{b:xe})};if(q.g=Y<f,Y<f){let B=he(Y);ee=B.th,ue=B.kn,_e=B.b,q.s=Y/f}else{let B=(Y-f)/(1-f),xe=he(f),Se=he(f-.03),Ie=he(0),me=R(J-.035,-17),je=(xe.kn-Se.kn)/.03*(1-f),Be=(xe.th-Se.th)/.03*(1-f),Te=Math.max(60,xe.kn+14)+Math.max(0,H)*90;ue=T([[-.12,xe.kn-je*.12],[0,xe.kn],[.32,Te],[.55,Te*.78],[.8,u(Te,Ie.kn,.72)],[1,Ie.kn],[1.1,Ie.kn+2]],B),ee=T([[-.12,xe.th-Be*.12],[0,xe.th],[.32,u(xe.th,Ie.th+6,.62)],[.62,Ie.th+6+Math.max(0,H)*60],[.85,Ie.th+3],[1,Ie.th],[1.1,Ie.th-2]],B),_e=u(u(xe.b,4,p(B/.5)),-17,p((B-.45)/.5)),q.s=1,q.u=B}let Ae=_(-.02+ie*.012,a,se,j);ee=u(Ae.th,ee,b),ue=u(Ae.kn,ue,b),_e=u(0,_e,b);let Me=_e*e-Math.atan(H)*(Y<f?1:.5);z["t"+Z]=G(ie*u(.03,-.045,b)-O*.4,ee*e),z["s"+Z]=G(ie*-.012*b-O*.4,(ee-ue)*e),z["d"+Z]=[Math.sin(ie*.09)*Math.cos(Me),-Math.sin(Me),Math.cos(Me)];{let B=Y<f?1-p((_e-2)/-6):1-p((Y-f)/.12),xe=z["d"+Z];z["e"+Z]=[u(xe[0],ie*.09,B),u(xe[1],H,B),u(xe[2],1,B)]}z["p"+Z]=0,z["y"+Z]=ie*.09;let we=Math.cos(t*(Y-.52)),Ge=(we>0?17:21)*we*x.arm*b-3,le=14+x.elbow+(we>0?17:5)*we*b*x.arm+3;z["a"+Z]=[ie*(.15+x.out),-Math.cos(Ge*e),Math.sin(Ge*e)],z["f"+Z]=[ie*-.02,-Math.cos((Ge+le)*e),Math.sin((Ge+le)*e)],z["g"+Z]=.01*we*b}z.br=P*.35,z.lo=-N,z.sp=[O,Math.cos(X*e),Math.sin(X*e)],z.ch=[-O*.9,Math.cos(K*e),Math.sin(K*e)];let k=x.hd+1.2*b*Math.cos(t*2*(w-.1));return z.hd=[O*.3,Math.cos(k*e),Math.sin(k*e)],z}i.LightGait={create:y,step:S,pose:d,stepLen:h,SD:f},typeof tl<"u"&&tl.exports&&(tl.exports=i.LightGait)})(typeof window<"u"?window:globalThis)});var Lr=gn((Lb,al)=>{(function(i){"use strict";let e=Math.PI/180,t=Math.PI*2,n=typeof al<"u"&&al.exports,s=n?Jo():i.LightJoints,r=Object.assign({},s.L,{thigh:.353,shin:.415,ank:.101,hip:.077,up:.24,sh:.115,ua:.22,fa:.215});function a(C,P){let N=Object.assign({},s.L);Object.assign(s.L,r);try{return s.joints(C,P)}finally{Object.assign(s.L,N)}}let o=(C,P,N)=>Math.max(P,Math.min(N,C)),c=(C,P,N)=>C+(P-C)*N,l=C=>(C=o(C,0,1),C*C*(3-2*C)),f=C=>(C%1+1)%1,m=(C,P)=>1-Math.exp(-C/P);function u(C,P,N,V,W){let X=2/V,K=X*W,O=1/(1+K+.48*K*K+.235*K*K*K),L="~"+P,z=C[P]-N,G=((C[L]||0)+X*z)*W;C[L]=((C[L]||0)-X*G)*O,C[P]=N+(z+G)*O}let p=(C,P,N)=>C.map((V,W)=>V+P[W]*(N??1)),v=(C,P)=>C.map((N,V)=>N-P[V]),T=(C,P)=>C[0]*P[0]+C[1]*P[1]+C[2]*P[2],g=C=>Math.hypot(C[0],C[1],C[2]),h=C=>{let P=g(C)||1;return C.map(N=>N/P)},y=(C,P)=>[C[1]*P[2]-C[2]*P[1],C[2]*P[0]-C[0]*P[2],C[0]*P[1]-C[1]*P[0]],S=(C,P,N)=>C.map((V,W)=>V+(P[W]-V)*N);function A(C,P){P=f(P);let N=C.length,V=N-1;for(let q=0;q<N;q++)C[q][0]<=P&&(V=q);P<C[0][0]&&(V=N-1);let W=q=>{let ee=Math.floor(q/N),ue=C[(q%N+N)%N];return[ue,ue[0]+ee]},[X,K]=W(V),[O,L]=W(V+1),[z,G]=W(V-1),[j,J]=W(V+2),k=P<K?P+1:P,Z=L-K,ie=(k-K)/Z,re=ie*ie,Y=re*ie,se=[];for(let q=1;q<X.length;q++){let ee=(X[q]-z[q])/(K-G),ue=(O[q]-X[q])/Z,_e=(j[q]-O[q])/(J-L),he=(we,Ge,le,B)=>we*Ge<=0?0:(le+B)*3/((2*B+le)/we+(B+2*le)/Ge),Ae=he(ee,ue,K-G,Z)*Z,Me=he(ue,_e,Z,J-L)*Z;se.push((2*Y-3*re+1)*X[q]+(Y-2*re+ie)*Ae+(-2*Y+3*re)*O[q]+(Y-re)*Me)}return se}function R(C,P,N,V,W){let X=v(P,C),K=h(X),O=o(g(X),Math.abs(N-V)+.02,(N+V)*.9995),L=(N*N+O*O-V*V)/(2*N*O),z=Math.sqrt(Math.max(0,1-L*L)),G=h(v(W,K.map(Z=>Z*T(W,K)))),j=p(K.map(Z=>Z*L),G,z),J=j.map(Z=>Z*N),k=K.map(Z=>Z*O);return[j,h(v(k,J))]}let _=(C,P,N)=>{let V=[Math.cos(P),N||0,-Math.sin(P)];return h(v(V,C.map(W=>W*T(C,V))))};function d(C,P,N){let V=h(C.sp),W=h(C.ch),X=_(W,C.tw||0,-(C.pdrop||0)*.5),K=y(X,W),O=Math.max(0,N[1]+.25);return p(p(p(p(V.map(L=>L*r.lo),W,r.up),X,(r.sh-O*.022)*P),W,-.034+O*.05+(C.br||0)*.02),K,C[P>0?"gL":"gR"]||0)}function M(C,P){let N=h([Math.cos(C.pt||0),C.pdrop||0,-Math.sin(C.pt||0)]);return p(N.map(V=>V*r.hip*P),h(C.sp),-.03)}function F(C,P,N,V){let W=h(v(N,[P*.15,.35,0])),X=W;for(let K=0;K<4;K++)[W,X]=R(d(C,P,W),N,r.ua,r.fa,V);return[W,X]}function x(C,P,N){if(N<=0)return C;if(N>=1)return P;let V=Object.assign({},C);for(let W in P){let X=C[W],K=P[W];V[W]=Array.isArray(K)?Array.isArray(X)?h(S(X,K,N)):K:typeof K=="number"?c(typeof X=="number"?X:K,K,N):K}return V}let b=/^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/,w=/^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;function D(C){let P=C.size||1,N=C.off||[0,0,0],V=C.tip||0,W=C.bank||0,X=Math.atan(C.slope||0),K=C.yaw||0,O=C.at||[0,0,0],L=Math.cos(V),z=Math.sin(V),G=Math.cos(W),j=Math.sin(W),J=Math.cos(X),k=Math.sin(X),Z=Math.cos(K),ie=Math.sin(K),re=Y=>{let[se,q,ee]=Y;return[q,ee]=[q*L-ee*z,q*z+ee*L],[se,q]=[se*G+q*j,q*G-se*j],[q,ee]=[q*J+ee*k,ee*J-q*k],[se*Z+ee*ie,q,ee*Z-se*ie]};return{dir:re,pt:Y=>p(re([(Y[0]+N[0])*P,(Y[1]+N[1])*P,(Y[2]+N[2])*P]),O)}}function H(C,P){let N=a({q:C,yaw:0,lo:0,bank:0},[0,0,0]),V={};for(let W in N)V[W]=w.test(W)?P.pt(N[W]):b.test(W)?P.dir(N[W]):N[W];return V}i.TriCore={D:e,TAU:t,L:r,clamp:o,mix:c,ss:l,cyc:f,ease:m,soft:u,add:p,sub:v,dot:T,len:g,norm:h,cross:y,lerp:S,loop:A,reach:R,arm:F,hip:M,shoulder:d,blend:x,frame:D,place:H,joints:a},n&&(al.exports=i.TriCore)})(typeof window<"u"?window:globalThis)});var Yf=gn((Db,ol)=>{(function(i){"use strict";let e=typeof ol<"u"&&ol.exports,t={bone:1.4,mus:1.06,fat:.92,org:1},n={ch:[.08,.32,.2,.4],wa:[.05,.27,.3,.38],hi:[.13,.43,.34,.1],gT:[.05,.56,.39,0],gC:[.13,.65,.22,0],gA:[.08,.55,.37,0],gF:[.16,.64,.2,0]},s={ch:-.5,wa:-.6,hi:.7,gT:.8,gC:.4,gA:-.4,gF:-.3},r={ch:1,wa:1,hi:0,gT:0,gC:0,gA:1,gF:1},a={frame:1,muU:1,muL:1,fat:1,low:0},o=51.5,c=159,l=(R,_)=>{let d=n[_],M=R.frame*R.frame,F=r[_]?R.muU:R.muL,x=Math.max(.25,R.fat*(1+R.low*s[_]));return[d[0]*M,d[1]*F,d[2]*x,d[3]*(.75+.25*M)]},f=R=>R.reduce((_,d)=>_+d,0),m=R=>R[0]*t.bone+R[1]*t.mus+R[2]*t.fat+R[3]*t.org,u=R=>{R=Object.assign({},a,R);let _={};for(let d in n)_[d]=Math.sqrt(f(l(R,d))/f(n[d]))*(d==="hi"&&R.pel||1);return _},p={head:[6.68,null,"nk"],trunk:[42.57,"ch wa hi","tor"],upperArm:[2.55*2,"gA","arm"],foreArm:[1.38*2,"gF","arm"],hand:[.56*2,null,"arm"],thigh:[14.78*2,"gT","leg"],shank:[4.81*2,"gC","shin"],foot:[1.29*2,null,"leg"]},v={m:{head:6.9,trunk:48.9,upperArm:5.4,foreArm:3.2,hand:1.2,thigh:22,shank:10.2,foot:2.2},f:{head:7.5,trunk:45.7,upperArm:5.2,foreArm:3,hand:1.2,thigh:24.6,shank:10.6,foot:2.2}},T={m:[.493,.529,.415,.475,.406],f:[.506,.523,.423,.458,.41]},g=[.4151,.5754,.4559,.3612,.4416];function h(R){R=Object.assign({H:c,leg:1,shin:1,tor:1,arm:1,sh:1,nk:1},a,R);let _=R.H/c,d={nk:1,tor:R.tor,arm:R.arm,leg:R.leg,shin:R.leg*R.shin},M={},F=[0,0,0,0],x=0,b=0,w=v[R.sex],D=T[R.sex]||g;for(let z in p){let[G,j,J]=p[z],k=w?w[z]:G,Z=j?j.split(" "):null,ie=Z?Z.map(ee=>l(R,ee)):[[.15,.25,.12,.48]],re=Z?Z.map(ee=>n[ee]):ie,Y=f(re.map(m)),se=(z==="head"?Math.pow(_,1.05):_*_*_)*d[J]*(z==="trunk"?.6+.4*R.sh:1),q=o*k/100*se*f(ie.map(m))/Y;M[z]=q,x+=q,[t.bone,t.mus,t.fat,t.org].forEach((ee,ue)=>{let _e=o*k/100*se*f(ie.map(he=>he[ue]))*ee/Y;F[ue]+=_e,ue===1&&(z==="thigh"||z==="shank")&&(b+=_e)})}let H=.353*R.leg,C=.415*R.leg*R.shin,P=.101,N=.47*R.tor,V=R.H/100/(1.59+(H+C-.768)+(N-.47)),W=(P+C+H)*V,X=W+N*V,K={head:X+.17*V,trunk:X-D[0]*(N+.03)*V,upperArm:X-(.05+D[1]*.22*R.arm)*V,foreArm:X-(.05+.22*R.arm+D[2]*.215*R.arm)*V,hand:X-(.05+.435*R.arm+.05)*V,thigh:W-D[3]*H*V,shank:(P+C*(1-D[4]))*V,foot:.04},O=0;for(let z in M)O+=M[z]*K[z];let L=b/(.55*_);return{mass:x,height:R.H/100,bmi:x/Math.pow(R.H/100,2),com:O/x,leg:W,radius:.19*_*R.sh,fat:F[2]/x,muscle:F[1]/x,power:L/x,parts:M,tissue:{bone:F[0],muscle:F[1],fat:F[2],other:F[3]}}}let y=h({}).power,S=R=>{let _=h(R);return _.power/=y,_},A={rina:{frame:1.01,muU:1.01,muL:1.09,fat:.92,low:-.15},yuna:{frame:.98,muU:1.16,muL:1.11,fat:.66,low:.01},coco:{frame:.93,muU:1.12,muL:1.49,fat:1.81,low:-.21},sora:{frame:1.03,muU:.81,muL:.74,fat:.63,low:.37},toki:{frame:.92,muU:1.5,muL:1.12,fat:1.27,low:-.18},mata:{frame:1.03,muU:1.04,muL:1.15,fat:1.9,low:-.18},kagami:{frame:.97,muU:1.22,muL:1,fat:1.51,low:-.13},biri:{frame:.96,muU:1.1,muL:1.6,fat:1.13,low:.15},sumi:{frame:1.03,muU:.84,muL:.83,fat:.75,low:.37}};i.TriBody={CUT:n,BASE:a,girths:u,body:S,MADE:A,DEN:t},e&&(ol.exports=i.TriBody)})(typeof window<"u"?window:globalThis)});var qf=gn((Fb,ll)=>{(function(i){"use strict";let e=typeof ll<"u"&&ll.exports,t=e?Lr():i.TriCore,{clamp:n,cyc:s,loop:r,ss:a}=t,o=["\u3057\u308A","\u524D\u3082\u3082","\u3082\u3082\u88CF","\u3075\u304F\u3089\u306F\u304E","\u3059\u306D","\u8170\u306E\u524D","\u80A9\u306E\u524D","\u80A9\u306E\u5F8C\u308D","\u529B\u3053\u3076","\u8155\u306E\u88CF","\u80CC\u4E2D","\u308F\u304D\u8179"],c=o.length,l=.37,f={glut:[[.03,1.8],[.08,2],[.16,1.5],[.27,.5],[.4,.25],[.62,.3],[.75,.55],[.85,.9],[.95,1.7]],quad:[[.02,2.2],[.08,3.1],[.16,2.7],[.25,1],[.34,.35],[.44,.4],[.6,.3],[.75,.3],[.85,.65],[.95,1.3]],ham:[[.03,1.2],[.1,.95],[.2,.8],[.33,.45],[.45,.3],[.6,.5],[.75,1.05],[.85,2.2],[.95,1.65]],calf:[[.02,1.4],[.08,2],[.17,2.9],[.25,2.3],[.33,.8],[.42,.25],[.65,.2],[.85,.5],[.95,1]],shin:[[.02,1.2],[.08,.9],[.18,.45],[.3,.5],[.4,.85],[.55,1.1],[.72,1.2],[.85,1.5],[.95,1]],psoas:[[.05,.2],[.2,.35],[.33,1.2],[.45,2.3],[.55,1.6],[.66,.6],[.85,.25]]},m=3.2,u=(S,A)=>S<A?S/A*l:l+(S-A)/(1-A)*(1-l),p=(S,A,R)=>r(f[S],u(s(A),R))[0]/m,v=()=>({act:{L:new Float32Array(c),R:new Float32Array(c)},a0:{L:0,R:0}});function T(S,A,R,_){_=_||{};let d=A.v*(A.size||1),M=A.on&&d>.5?a((d-.5)/1.8):0,F=n(.62+.13*d,.6,1.5)*.92,x=n((_.acc||0)/4,-1,1),b=_.slope||0;for(let[w,D]of[["R",0],["L",.5]]){let H=s(A.ph+D),C=A.sd||.3,P=H>.8||H<.2?F:.55+.45*F,N=S.act[w],V=L=>p(L,H,C)*P,W=Math.cos(t.TAU*(H-.29)),X=-Math.sin(t.TAU*(H-.29)),K=H<C?Math.sin(Math.PI*H/C):0,O=[V("glut")*(1+.4*Math.max(0,x)+2.5*Math.max(0,b)),V("quad")*(1+.35*Math.max(0,-x)+1.5*Math.abs(b)),V("ham")*(1+.3*Math.max(0,x)),V("calf")*(1+.35*Math.max(0,x)+1.8*Math.max(0,b)),V("shin"),V("psoas")*(1+.3*Math.max(0,x)),.12+.38*F*Math.max(0,X-.3*W),.12+.45*F*Math.max(0,-X+.3*W),.28+.18*F*Math.max(0,W),.1+.25*F*Math.max(0,-X),.18+.4*F*K,.15+.35*F*Math.max(0,Math.sin(t.TAU*H))];for(let L=0;L<c;L++){let z=n(O[L],0,1)*M+.04*(1-M);N[L]+=(z-N[L])*(1-Math.exp(-R/(z>N[L]?.02:.045)))}}return S}let g=(S,A)=>{for(let R of["L","R"])for(let _=0;_<c;_++)S.act[R][_]+=(.04-S.act[R][_])*(1-Math.exp(-A/.15))},h=(S,A,R)=>{let _=n(1-Math.abs(S-A)/R,0,1);return _*_*(3-2*_)};function y(S,A,R,_,d,M){let F=Math.abs(S),x=a(_*1.1+.4),b=a(-_*1.1+.4);if(/UpperLeg$/.test(M)&&A<.8){let w=(.868-A)/.353,D=h(w,.55,.52);return x>b?[1,D*x]:[2,D*b]}if(/LowerLeg$/.test(M)){let w=(.515-A)/.415;return b>x*.9?[3,h(w,.3,.42)*b]:[4,h(w,.36,.4)*x]}if(/^hips$|UpperLeg$/.test(M))return _<0?[0,h(A,.865,.11)*b]:[5,h(A,.86,.09)*x*(F>.03?1:.3)];if(/UpperArm$/.test(M)){let w=(F-.109)/.22;return w<.32?[_>0?6:7,h(w,.1,.34)]:d>-.1&&_>-.3?[8,h(w,.62,.38)]:[9,h(w,.58,.42)]}return/Shoulder$/.test(M)?[_>0?6:7,.45]:/^(spine|chest|upperChest)$/.test(M)?_<-.25?[10,h(A,1.12,.2)*b*(F<.11?1:.5)]:F>.055?[11,h(A,1.05,.12)]:[11,.35*h(A,1.03,.1)]:[0,0]}i.TriMuscle={NAMES:o,N:c,EMG:f,at:p,create:v,step:T,rest:g,where:y},e&&(ll.exports=i.TriMuscle)})(typeof window<"u"?window:globalThis)});var Qf=gn((Bb,cl)=>{(function(i){"use strict";let e=typeof cl<"u"&&cl.exports,t=e?Lr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:f,soft:m,add:u,sub:p,norm:v,lerp:T,reach:g,arm:h}=t,y={cad:1,sway:1,heel:0,knee:0,head:0},S=.145,A=78*n,R=.012,_=.105,d=.336,M=.268,F=.405,x=.575,b=[[34,32],[34,28],[34,25],[34,22],[34,19],[50,25],[50,22],[50,19],[50,17],[50,15],[50,14],[50,13],[50,12],[50,11]].map(([Y,se])=>Y/se),w=Y=>Y,D=(Y,se)=>15+18*Math.cos(s*(Y-.75))+(se?se.heel:0),H=(Y,se)=>[0,S*Math.cos(s*Y),S*Math.sin(s*Y)].map((q,ee)=>q+se[ee]),C=(Y,se,q)=>{let ee=se*n,ue=[Math.sin(q)*Math.cos(ee),-Math.sin(ee),Math.cos(q)*Math.cos(ee)],_e=[0,-Math.cos(ee),-Math.sin(ee)];return[u(u(Y,ue,-.098),_e,-(r.ank+R)),ue]},P=(Y,se)=>180-Math.acos(a((r.thigh*r.thigh+r.shin*r.shin-Math.pow(Math.hypot(Y[1]-se[1],Y[2]-se[2]),2))/(2*r.thigh*r.shin),-1,1))/n,N={lo:[34.5,54.2,14],aero:[55,75,26],up:[45,57,11]},V=(Y,se)=>{let q=ee=>[0,Math.cos(ee*n),Math.sin(ee*n)];Y.sp=q(se[0]),Y.ch=q(se[1]),Y.hd=q(se[2])},W=(()=>{let Y={pt:0,tw:0,pdrop:0};V(Y,N.lo);let se=t.hip(Y,1),q=.5,ee=1,ue=Ae=>{let Me=180;for(let we=0;we<60;we++)Me=Math.min(Me,P([0,Ae*Math.sin(A)+se[1],-Ae*Math.cos(A)+se[2]],C(H(we/60,[0,0,0]),D(we/60),0)[0]));return Me};for(let Ae=0;Ae<40;Ae++){let Me=(q+ee)/2;ue(Me)>37?q=Me:ee=Me}let _e=[0,q*Math.sin(A),-q*Math.cos(A)],he=Object.assign({},Y);return V(he,N.aero),{pel:_e,lo:u(_e,t.shoulder(Y,1,[0,-.6,.8])),aero:u(_e,t.shoulder(he,1,[0,-.9,.3]))}})();function X(Y,se,q,ee){let ue=(q+ee)/(r.ua+r.fa),_e=.422*ue,he=-.3*ue,Ae=[.17,Y[1]+he,Y[2]+Math.sqrt(_e*_e-he*he-.03*.03)],Me=u(se,[-.03,-q*Math.cos(20*n),q*Math.sin(20*n)]);return{hood:Ae,pad:Me,bar:u(Me,[-.03,.035,ee*.98])}}let K=Object.assign({crank:S,seat:u(W.pel,[0,-.098,-.015]),foot:_,wheel:d,bb:M},X(W.lo,W.aero,r.ua,r.fa)),O=(Y,se,q,ee,ue)=>{Y.G=Object.assign({},K,X(se,q,ee,ue))},L=(Y,se)=>({ph:.25,w:0,cad:0,g:5,gt:0,v:0,lean:0,st:Object.assign({},y,Y),up:0,hover:0,stop:1,on:0,G:K,size:se||1});function z(Y,se,q){let ee=Math.max(0,se.v||0),ue=(le,B,xe)=>m(Y,le,B,xe*1.6,q);Y.v=ee,Y.w+=ee*q/d,Y.gt-=q;let _e=le=>ee/(s*d*b[le])*60,he=78*Y.st.cad*(se.stand>.5?.82:1),Ae=96*Y.st.cad;Y.gt<=0&&(_e(Y.g)>Ae&&Y.g<b.length-1?(Y.g++,Y.gt=.45):_e(Y.g)<he&&Y.g>0&&(Y.g--,Y.gt=.45));let Me=ee<.35;ue("stop",Me?1:0,.22);let we=se.coast||se.air||Me,Ge=we?0:_e(Y.g)/60;if(we){let le=Me?0:.25,B=Me?1:.5,xe=l((le-Y.ph)/B)*B;Y.cad=Math.min(Y.cad+q*2,xe<.004?0:Math.max(.12,Math.min(1.6,xe*5))),Y.ph+=Math.min(xe,Y.cad*q),xe<.004&&(Y.cad=0)}else ue("cad",Ge,.12),Y.ph+=Y.cad*q;ue("lean",a(se.lean||0,0,1),.3),ue("hover",se.air?1:0,.1),ue("up",a(Math.max(se.stand||0,se.air?.55:0),0,1),.22),ue("on",we?0:1,.2)}let G=Y=>.07*Y.st.sway*c(Y.up)*Y.on*Math.sin(s*Y.ph)+.07*c(Y.stop),j=Y=>M/Y.size;function J(Y){let se=G(Y),q=Math.cos(se),ee=Math.sin(se),ue=j(Y);return _e=>{let he=_e[0],Ae=_e[1]+ue;return[he*q+Ae*ee,Ae*q-he*ee,_e[2]]}}function k(Y){let se=Y.G,q=c(Y.up),ee=c(Y.lean)*(1-q),ue=c(Y.stop),_e=c(Y.hover),he={w:-1,hy:0,amp:1,roll:0,pdrop:0,br:.15*Math.sin(Y.w*.05),pt:0,tw:0,gL:0,gR:0},Ae=Y.ph,Me=Math.sin(s*Ae),we=Y.on,Ge=Y.st,le=Te=>o(o(o(N.lo[Te],N.aero[Te],ee),N.up[Te],q),[16,24,4][Te],ue)+(Te===2?Ge.head:0)+(Te<2?6*_e:0);V(he,[le(0)+q*we*2*Math.cos(s*2*Ae),le(1),le(2)]),he.pt=.035*we*(1+q)*Math.cos(s*Ae),he.tw=-.03*we*(1+1.6*q)*Math.cos(s*Ae),he.pdrop=.03*we*Me*(1+q);let B=j(Y),xe=u(W.pel,[0,B,0]),Se=[0,B+W.pel[1]+.02+.022*Math.cos(s*2*(Ae-.14))*we-.05*_e,o(-.06,-.12,_e)],Ie=[.03,.845,.03],me=T(T(xe,Se,q),Ie,ue);me[0]+=-.028*q*we*Me,Y.pel=me;let je=J(Y),Be=Te=>p(je(Te),me);for(let[Te,U,E]of[["R",-1,0],["L",1,.5]]){let ne=l(Ae+E),ve=U*.06,fe=o(D(ne,Ge),14,1-we)+7*q*we+_e*4,Ee=Be(u(H(ne,[0,0,0]),[U*_,0,0])),[Ce,de]=C(Ee,fe,ve);if(U>0&&ue>0){let[be,Re]=C([.2-me[0],R*0-me[1],.1-me[2]],2,.16);Ce=T(Ce,be,ue),Ce[1]+=.1*Math.sin(Math.PI*ue),de=v(T(de,Re,ue))}let[ge,Pe]=g(t.hip(he,U),Ce,r.thigh,r.shin,[U*(.05+Ge.knee)+U*.03*q,.35,1]);he["t"+Te]=ge,he["s"+Te]=Pe,he["d"+Te]=de,he["e"+Te]=de,he["p"+Te]=0,he["y"+Te]=ve;let ke=T(se.hood,se.bar,ee);ke[1]+=.05*Math.sin(Math.PI*ee),Y.hand=ke;let Q=Be([U*ke[0],ke[1],ke[2]]),pe=T([U*.75,-1,-.3],[U*.35,-1,.1],ee);[he["a"+Te],he["f"+Te]]=h(he,U,Q,pe)}return he.lo=-me[1],he}let Z=(Y,se,q)=>t.frame({size:se.unit?1:Y.size,off:q,bank:se.bank,slope:se.slope,yaw:se.yaw,at:se.at}),ie=(Y,se,q)=>t.place(se,Z(Y,q,Y.pel||u(W.pel,[0,j(Y),0])));function re(Y,se){let q=Y.G,ee=J(Y),ue=Z(Y,se),_e=Y.size,he=(B,xe,Se)=>ue.pt(ee([B,xe,Se])),Ae=d/_e,Me=Ae-M/_e,we={size:_e,radius:d,spin:Y.w},Ge=q.hood[2]-.115,le=q.hood[1]-.045;we.bb=he(0,0,0),we.rear=he(0,Me,-F),we.front=he(0,Me,Math.max(x,(d+.27)/_e)),we.seat=he(0,q.seat[1],q.seat[2]),we.nose=he(0,q.seat[1]-.005,q.seat[2]+.16),we.tail=he(0,q.seat[1]+.012,q.seat[2]-.1),we.tailL=he(.068,q.seat[1]+.01,q.seat[2]-.085),we.tailR=he(-.068,q.seat[1]+.01,q.seat[2]-.085),we.seatTop=he(0,q.seat[1]*.8,q.seat[2]*.8),we.headTop=he(0,le-.05,Ge-.075),we.headLow=he(0,le-.17,Ge-.035),we.stem=he(0,le,Ge);for(let[B,xe]of[["L",1],["R",-1]]){let Se=Y.hand||q.hood;we["wrist"+B]=he(xe*Se[0],Se[1],Se[2]),we["bar"+B]=he(xe*q.hood[0],le,Ge),we["hood"+B]=he(xe*q.hood[0],q.hood[1]-.02,q.hood[2]+.02),we["lever"+B]=he(xe*q.hood[0],q.hood[1]+.045,q.hood[2]+.075),we["drop1"+B]=he(xe*q.hood[0],q.hood[1]-.12,q.hood[2]-.005),we["drop2"+B]=he(xe*q.hood[0],q.hood[1]-.145,q.hood[2]-.12),we["pad"+B]=he(xe*q.pad[0],q.pad[1]-.035,q.pad[2]),we["aero"+B]=he(xe*q.bar[0],q.bar[1]-.03,q.bar[2]+.03),we["tip"+B]=he(xe*q.bar[0],q.bar[1]+.03,q.bar[2]+.1);let Ie=Y.ph+(xe>0?.5:0),me=H(Ie,[0,0,0]);we["arm"+B]=he(xe*.055,me[1],me[2]),we["ped"+B]=he(xe*_,me[1],me[2]),we["pedal"+B]=he(xe*(_+.045),me[1],me[2]),we["bb"+B]=he(xe*.055,0,0)}return we.dir=B=>ue.dir(((xe,Se,Ie)=>[B[0]*Se+B[1]*Ie,B[1]*Se-B[0]*Ie,B[2]])(0,Math.cos(G(Y)),Math.sin(G(Y)))),we}i.TriBike={create:L,step:z,pose:k,body:ie,parts:re,GEOM:K,tune:O,TRUNK:N,STYLE:y,GEAR:b,pitch:D,bend:P,tilt:G},e&&(cl.exports=i.TriBike)})(typeof window<"u"?window:globalThis)});var Jf=gn((Nb,hl)=>{(function(i){"use strict";let e=typeof hl<"u"&&hl.exports,t=e?Lr():i.TriCore,{D:n,TAU:s,L:r,clamp:a,mix:o,ss:c,cyc:l,ease:f,soft:m,add:u,norm:p,loop:v,arm:T,blend:g}=t,h={roll:1,kick:1,rate:1,glide:0,elbow:1,breath:2,side:1,head:0},y=.13,S=O=>O<1.3?o(.4,.61,a((O-.7)/.6,0,1)):.61+(O-1.3)*.596,A=(O,L)=>({ph:0,kp:0,up:0,fp:0,v:0,sp:0,un:0,push:0,one:0,n:0,br:0,hit:"",size:L||1,st:Object.assign({},h,O)}),R=O=>{O.one||(O.one=1)};function _(O,L,z){let G=Math.max(0,L.v||0)/O.size,j=O.ph;m(O,"v",G,.6,z),m(O,"un",a(L.under||0,0,1),.6,z),m(O,"sp",O.v>.25||L.push>.05||O.one?1:0,.75,z),O.hit="",m(O,"push",L.push==null?a(O.v/1.3,0,1):a(L.push,0,1),.45,z),O.ph+=S(O.v)*O.st.rate*z,O.fp+=z*.55,Math.floor(O.ph)!==Math.floor(j)&&(O.hit="left",O.n++),Math.floor(O.ph+.5)!==Math.floor(j+.5)&&(O.hit="right",O.n++);let J=O.push>.08||O.one,k=O.up;if((J||l(O.up)>.22)&&(O.up+=z*o(.42,.72,O.push)),Math.floor(O.up)!==Math.floor(k)&&(O.one=0,J||(O.up=Math.floor(O.up))),O.kp+=O.un<.5?(O.ph-j)*3:z*o(1.1,2.1,O.push),O.un<.5){let Z=O.ph*3-O.kp;O.kp+=(Z-Math.round(Z))*f(z,.4)}}let d=(r.ua+r.fa)/.475,M=[[0,-.03,.375,.02,.75,.1,-.75],[.13,-.03,.448,.07,.8,.1,-.6],[.4,0,.462,.11,.85,.1,-.5],[.455,.03,.39,.205,.9,.2,-.45],[.51,.03,.225,.35,.92,.3,-.3],[.57,-.02,.01,.4,.95,.15,-.2],[.67,0,-.255,.305,.85,0,-.5],[.733,.05,-.425,.085,.6,0,-.8],[.768,.075,-.42,-.02,.5,0,-.9],[.835,.185,-.245,-.11,.35,0,-1],[.9,.205,.035,-.115,.35,0,-1],[.955,.1,.27,-.07,.5,0,-.9]],F=[[0,-.115,.455,.01,1,0,.1],[.22,-.115,.455,.01,1,0,.1],[.33,.16,.41,.06,1,.2,-.3],[.45,.2,.06,.24,1,.3,-.35],[.57,.01,-.33,.18,1,0,-.5],[.65,-.005,-.445,.03,1,0,-.4],[.76,-.03,-.32,.12,1,-.2,.1],[.87,-.08,.08,.19,.9,-.5,.4],[.95,-.11,.36,.1,1,-.2,.3]],x=[.785,1],b=.875,w=(O,L)=>O<L?O/L*.43:.43+(O-L)/(1-L)*.57,D=(O,L)=>O<.43?O/.43*L:L+(O-.43)/.57*(1-L),H=O=>a(.43-a((O.v-1.3)/.52,0,1)*.13+O.st.glide,.25,.55);function C(O,L,z,G,j,J){for(let[k,Z,ie]of[["L",1,0],["R",-1,.5]]){let re=s*(L+ie),Y=(J||0)+z*Math.sin(re),se=Math.pow(.5+.5*Math.cos(re+.35),1.4),q=4+G*se,ee=Y-q,ue=24+11*Math.cos(re),_e=j*.6,he=(Ae,Me)=>[Z*Ae+Math.sin(_e)*Math.sin(Me*n),-Math.cos(Me*n),Math.cos(_e)*Math.sin(Me*n)];O["t"+k]=p(he(-.045,Y)),O["s"+k]=p(he(-.03,ee)),O["d"+k]=p(he(-.1,ee+ue)),O["e"+k]=p(he(-.1,ee+ue-6)),O["p"+k]=0,O["y"+k]=0}}let P=()=>({w:-1,lo:0,hy:0,pt:0,tw:0,pdrop:0,amp:1,roll:0,br:0});function N(O,L){let z=O.st,G=P(),j=H(O),J=D(b,j),k=a((O.v-.7)/1.1,0,1),Z=l(O.ph),ie=0,re=Math.floor(O.ph);if(z.breath)for(let[_e,he]of[[1,0],[-1,.5]]){let Ae=O.ph+he,Me=Math.floor(Ae-J+.5),we=Me*2+(_e<0?-1:0),Ge=z.breath===2?_e===z.side:(we%z.breath+z.breath)%z.breath===0,le=Ae-Me-J+.085;Ge&&(ie+=_e*(1-c((Math.abs(le)-.055)/.135)))}O.br=Math.abs(ie);let Y=(52+9*Math.abs(ie))*z.roll,se=Math.cos(s*(Z-J));G.tw=Y*n*se,G.pt=25*n*z.roll*Math.cos(s*(Z-J-.03)),G.hy=ie*88*n,G.br=O.br*.6;let q=L.sight||0,ee=-12-z.head-48*q,ue=-4-10*q;G.sp=[0,1,0],G.ch=[0,Math.cos(ue*n),Math.sin(ue*n)],G.hd=p([ie*.03,Math.cos(ee*n*(1-.6*O.br)),Math.sin(ee*n*(1-.6*O.br))]);for(let[_e,he,Ae]of[["L",1,0],["R",-1,.5]]){let Me=w(l(Z+Ae),j),[we,Ge,le,B,xe,Se]=v(M,Me),Ie=t.shoulder(G,he,[0,o(-.9,.7,c((Ge+.45)/.9)),0]),me=Me>.4&&Me<.7?1-Math.abs(Me-.55)/.15:0;G["g"+_e]=0,[G["a"+_e],G["f"+_e]]=T(G,he,u(Ie,[he*we,Ge,le].map(je=>je*d)),[he*B*o(1,z.elbow,me),xe,Se])}return C(G,O.kp+.12,o(6,10,k)*z.kick,o(17,30,k)*z.kick,G.pt,11),G}function V(O){let L=P(),z=l(O.up),G=Math.sin(s*(z-.42))*o(2,5,O.push),j=-6-16*c((z-.45)/.2)*(1-c((z-.8)/.18));L.sp=[0,Math.cos(G*.6*n),Math.sin(G*.6*n)],L.ch=[0,Math.cos(-G*n),Math.sin(-G*n)],L.hd=[0,Math.cos(j*n),Math.sin(j*n)],L.pt=.05*Math.sin(s*O.kp);for(let[J,k]of[["L",1],["R",-1]]){let[Z,ie,re,Y,se,q]=v(F,z),ee=t.shoulder(L,k,[0,o(-.9,.9,c((ie+.45)/.9)),0]);L["g"+J]=0,[L["a"+J],L["f"+J]]=T(L,k,u(ee,[k*Z,ie,re].map(ue=>ue*d)),[k*Y,se,q])}return C(L,O.kp,o(7,14,O.push)*O.st.kick,o(22,46,O.push)*O.st.kick,0,1),L}function W(O){let L=P(),z=O.fp,G=Math.sin(s*z*.4);L.sp=[0,Math.cos(5*n),Math.sin(5*n)],L.ch=[.02*G,Math.cos(3*n),Math.sin(3*n)],L.hd=[0,1,-.03],L.br=.3*G,L.tw=.05*G;for(let[j,J,k]of[["L",1,0],["R",-1,.08]]){let Z=s*(z+k),ie=t.shoulder(L,J,[0,-.5,0]);L["g"+j]=0,[L["a"+j],L["f"+j]]=T(L,J,u(ie,[J*(.19+.11*Math.sin(Z)),-.2+.035*Math.cos(Z),.27-.06*Math.sin(Z)]),[J*.8,-.6,-.4])}for(let[j,J,k]of[["L",1,0],["R",-1,.5]]){let Z=s*(z*.9+k),ie=34+17*Math.sin(Z),re=50+24*Math.cos(Z-.3),Y=(se,q)=>p([J*se,-Math.cos(q*n),Math.sin(q*n)]);L["t"+j]=Y(.14,ie),L["s"+j]=Y(.02,ie-re),L["d"+j]=Y(.05,ie-re+42+10*Math.sin(Z)),L["e"+j]=L["d"+j],L["p"+j]=0,L["y"+j]=0}return L}function X(O,L){L=L||{};let z=c(O.sp),G=c(O.un),j=null;if(z>0&&G<1&&(j=N(O,L)),z>0&&G>0){let J=V(O);j=j?g(j,J,G):J}if(z<1){let J=W(O);j=j?g(J,j,z):J}return j.lay=z,j}function K(O,L,z){let G=L.lay==null?1:L.lay,j=c(O.un),J=o(82*n,o(6.5*n,0,j)+(z.pitch||0),G),k=z.at||[0,0,0],Z=z.unit?1:O.size,ie=.008*Math.sin(s*2*O.ph)*G*(1-j),re=(o(-.62,-y,G)+ie)*Z*(1-j)+.015*Math.sin(s*O.fp*.4)*(1-G);return t.place(L,t.frame({size:Z,tip:Math.PI/2-J,yaw:z.yaw,bank:z.bank,at:[k[0],k[1]+re,k[2]]}))}i.TriSwim={create:A,step:_,pose:X,body:K,pull:R,rate:S,glide:H,crawl:N,STYLE:h,DEEP:y,REC:x,warp:w,unwarp:D},e&&(hl.exports=i.TriSwim)})(typeof window<"u"?window:globalThis)});var Uh={f:{leg:1.045,shin:.8,tor:1.085,arm:1.09,sh:1,nk:1.03},m:{leg:1.05,shin:.81,tor:1.085,arm:1.1,sh:1.12,nk:1}},Oh=(i,e)=>{let t={H:e.H};for(let n in Uh[i])t[n]=+(Uh[i][n]*(e[n]||1)).toFixed(4);return t};var Wd=["taku","sou","kai","hiro","gen","yuto","toma","ryo","jin","nao","dai"],Xd=["chika","aki","mio","saki","tomo","nagi","ren","kaya","shino","ritsu","maki","jun","mei"],wl=i=>Wd.includes(i)?"m":Xd.includes(i)?"f":"";var zh={tomo:{H:150,tor:.99,sh:.97},jun:{H:152,leg:.985,sh:1.05,arm:.985},ren:{H:154,leg:.985,shin:.98,sh:.99},shino:{H:157,leg:.985,shin:.99,tor:1.01},aki:{H:158},mio:{H:159,leg:1.015,shin:1.015},maki:{H:161,leg:.995,sh:1.07},kaya:{H:162,leg:1.035,shin:1.035,tor:.975,sh:.95,nk:1.04},chika:{H:163,leg:1.01,shin:.99},ritsu:{H:165,leg:1.005,tor:1.01,arm:1.035,sh:1.06},nagi:{H:166,leg:1.02,shin:1.015,tor:.985,arm:1.02,sh:1.1},mei:{H:169,leg:1.03,shin:1.02,tor:.98,arm:1.02,sh:.97,nk:1.05},saki:{H:172,tor:1.01,arm:1.02,sh:1.1},hiro:{H:163,arm:1.02,sh:1},gen:{H:166,leg:.98,shin:.985,tor:1.01,sh:1.06},yuto:{H:168},taku:{H:170,tor:1.01,sh:1.04},toma:{H:172,tor:1.015,sh:.98},ryo:{H:174,leg:1.015,shin:1.025,sh:.97},sou:{H:175,leg:1.025,shin:1.02,tor:.985,sh:.98,nk:1.03},jin:{H:177,sh:1.07},nao:{H:179,leg:1.03,shin:1.02,tor:.985,arm:1.02,sh:.95,nk:1.05},kai:{H:183,leg:.985,tor:1.025,arm:1.03,sh:1.12},dai:{H:186,sh:1.08}},Xr=Object.fromEntries(Object.keys(zh).map(i=>[i,Oh(wl(i),zh[i])])),kh={tomo:{sex:"f",frame:.96,muU:.84,muL:1.12,fat:.62,low:0},jun:{sex:"f",frame:1.04,muU:1.35,muL:1.4,fat:1.05,low:-.1},ren:{sex:"f",frame:1.02,muU:1,muL:1.62,fat:.95,low:.2},shino:{sex:"f",frame:1,muU:.94,muL:1.02,fat:1.55,low:.25},aki:{sex:"f",frame:1,muU:1,muL:1.08,fat:.95,low:.05},mio:{sex:"f",frame:.97,muU:.92,muL:1.25,fat:.6,low:.05},maki:{sex:"f",frame:1.04,muU:1.28,muL:1.35,fat:1.25,low:0},kaya:{sex:"f",frame:.96,muU:.8,muL:1,fat:.48,low:.1},chika:{sex:"f",frame:1,muU:1.06,muL:1.4,fat:.7,low:.15},ritsu:{sex:"f",frame:.99,muU:1.1,muL:.92,fat:.7,low:-.05},nagi:{sex:"f",frame:.98,muU:1.16,muL:1,fat:.86,low:.05},mei:{sex:"f",frame:.97,muU:.86,muL:.92,fat:.85,low:.35},saki:{sex:"f",frame:1.05,muU:1.2,muL:1.18,fat:1.2,low:-.05},hiro:{sex:"m",pel:.9,frame:.98,muU:1.12,muL:1.08,fat:.42,low:0},gen:{sex:"m",pel:.92,frame:1.07,muU:1.35,muL:1.5,fat:.95,low:-.2},yuto:{sex:"m",pel:.91,frame:1.02,muU:1.05,muL:1.1,fat:.6,low:-.2},taku:{sex:"m",pel:.91,frame:1.06,muU:1.18,muL:1.5,fat:.62,low:-.3},toma:{sex:"m",pel:.95,frame:1.03,muU:1,muL:1.05,fat:1.55,low:-.3},ryo:{sex:"m",pel:.89,frame:.99,muU:.9,muL:1.15,fat:.34,low:0},sou:{sex:"m",pel:.91,frame:1.02,muU:.98,muL:1.02,fat:.42,low:-.2},jin:{sex:"m",pel:.9,frame:1.05,muU:1.35,muL:1.32,fat:.5,low:-.2},nao:{sex:"m",pel:.9,frame:1,muU:.86,muL:.92,fat:.6,low:-.2},kai:{sex:"m",pel:.9,frame:1.05,muU:1.42,muL:1.04,fat:.52,low:-.3},dai:{sex:"m",pel:.92,frame:1.06,muU:1.14,muL:1.12,fat:.98,low:-.2}},Sl={f:[[1.05,.085,-.09,-.2,.01],[.875,.06,.02,.05,-.008],[1.21,.07,0,-.03,-.006]],m:[[1.05,.1,.02,-.06,.003],[.875,.07,-.02,-.03,0],[1.2,.08,.03,.05,-.006]]},Hh={taku:{move:{arm:.75,body:.8,tempo:.92,smile:.6},wear:{top:.8,leg:.6}},sou:{move:{arm:.8,body:.8,tempo:.96,smile:.5},wear:{top:.9,leg:1}},kai:{move:{arm:.8,body:.85,tempo:.86,smile:.9},wear:{top:.9,leg:1}},nagi:{move:{arm:.8,body:.34,head:-1,tempo:.9,smile:.8},wear:{top:.9,leg:1}},ren:{move:{arm:.9,body:.38,head:0,tempo:1.04},wear:{top:.7,leg:.6}},kaya:{move:{arm:.7,body:.3,head:-1,tempo:.92,smile:.6,late:.2},wear:{top:.8,leg:.9,topW:.6}},chika:{move:{arm:1,body:.95,tempo:1.08,smile:.8},wear:{top:.7,leg:.8}},aki:{move:{arm:.85,body:.85,tempo:1,smile:.7},wear:{top:.8,leg:.9}},mio:{move:{arm:1.05,body:1.05,tempo:1.12,smile:.9},wear:{top:.8,leg:.9}},saki:{move:{arm:.75,body:.8,tempo:.88},wear:{top:.9,leg:1}},tomo:{move:{arm:.8,body:.85,tempo:1.05,smile:.5},wear:{top:.7,leg:.6}},shino:{move:{arm:.8,body:.9,tempo:.85,smile:.9},wear:{top:1,leg:.8}},ritsu:{move:{arm:.6,body:.7,tempo:.86,smile:.4,late:.2},wear:{top:.8,leg:.9}},maki:{move:{arm:.95,body:.95,tempo:.98,smile:.8},wear:{top:.8,leg:.9}}},Gh={chika:1.2,aki:1.1,ren:1.1,kaya:1.1,saki:1.2},Vh={taku:{rd:{sp:2,ch:1,arm:6},len:.96,arm:1.06,bounce:.96,twist:.92},sou:{rd:{ch:-1,el:4},len:1.03,knee:1.05,arm:.92,bounce:.9,twist:.9},kai:{rd:{arm:8},len:.97,arm:1.12,bounce:1.06,twist:1.05},nagi:{rd:{sp:1,ch:1,arm:6},len:.96,arm:1.12,bounce:1.08,twist:1.1},ren:{rd:{sp:2,ch:2,arm:8},len:.95,knee:.97,bounce:.96,lean:1},kaya:{rd:{sp:-1,ch:-2,el:6},len:1.03,knee:1.04,arm:.9,bounce:.86,twist:.92},chika:{rd:{sp:2,arm:6},len:1.04,knee:1.1,kick:1.06,arm:1.14,lean:1},aki:{rd:{sp:1},len:1,bounce:.98},mio:{rd:{arm:4},len:1.03,knee:1.08,kick:1.05,bounce:1.15,arm:1.08},saki:{rd:{sp:1,ch:1,arm:5},len:.98,arm:1.05,twist:1.05},tomo:{rd:{sp:3,ch:2},len:.95,bounce:.94,lean:1},shino:{rd:{ch:-1},len:.92,knee:.94,bounce:.86,arm:.9},ritsu:{rd:{ch:-2,arm:4},len:.98,arm:.94,bounce:.92},maki:{rd:{sp:2,ch:2,arm:4},len:1.02,knee:1.05,arm:1.12,lean:1}},Wh={chika:{cad:1.05,sway:1.05},aki:{cad:1,sway:.9},taku:{cad:.96,sway:.75},sou:{cad:1.04,sway:.9},kai:{cad:.93,sway:1.05},nagi:{cad:.94,sway:1.1},ren:{cad:1.06,sway:.7},kaya:{cad:1.02,sway:.9},mio:{sway:1.1},saki:{cad:.92},tomo:{cad:1.1,sway:.85},shino:{cad:.97,sway:.75},ritsu:{cad:.96,sway:.85},maki:{cad:.95,sway:1.05}},Xh={chika:{kick:1.08,rate:1.04},aki:{kick:1,side:-1},taku:{kick:.85,rate:1.03},sou:{kick:.85,rate:1.04,side:-1},kai:{kick:1.1,glide:.05,breath:3},nagi:{glide:.05,kick:1.1,breath:3},ren:{kick:.9,rate:1.05},kaya:{kick:.85,rate:1.04,side:-1},mio:{kick:1.1,rate:1.05},saki:{kick:1.15,glide:.02},tomo:{kick:.88,rate:1.05},shino:{kick:.8,glide:.03},ritsu:{kick:.85,glide:.05,breath:3},maki:{kick:.95,side:-1}},jt={pt:0,tw:0,pdrop:0,hy:0,pL:0,pR:0},Nn=(i,e,t)=>({tL:[i,-1,.01],sL:[e,-1,-.07],dL:[t,0,.98],eL:[t,0,.98],tR:[-i,-1,.01],sR:[-e,-1,-.07],dR:[-t,0,.98],eR:[-t,0,.98]}),as={taku:{...jt,sp:[0,1,0],ch:[0,.999,-.03],hd:[.04,.998,.04],tw:.05,hy:.08,aL:[.72,-.68,-.14],fL:[-.6,-.66,.45],aR:[-.34,-.94,0],fR:[-.05,-.96,.27],...Nn(.13,.1,.26)},sou:{...jt,sp:[-.03,.999,0],ch:[.04,.999,-.02],hd:[-.05,.998,.05],pdrop:.05,hy:-.06,aL:[.27,-.96,.02],fL:[.04,-.96,.28],aR:[-.3,-.92,.24],fR:[.12,.52,.85],...Nn(.09,.06,.2)},kai:{...jt,sp:[0,1,0],ch:[0,.999,-.05],hd:[.03,.998,.03],tw:-.04,hy:.08,aL:[.4,-.91,-.08],fL:[.16,-.94,.3],aR:[-.4,-.91,-.08],fR:[-.16,-.94,.3],...Nn(.13,.1,.24)},nagi:{...jt,sp:[.05,.998,.02],ch:[-.065,.996,-.05],hd:[.07,.996,.03],pdrop:-.085,tw:.08,hy:-.14,aL:[.3,-.945,-.12],fL:[.1,-.95,.3],aR:[-.27,-.96,-.06],fR:[-.05,-.965,.26],tR:[.055,-.998,0],sR:[.03,-.998,-.06],dR:[-.28,0,.96],eR:[-.28,0,.96],tL:[.22,-.95,.2],sL:[.06,-.985,-.14],dL:[.62,0,.78],eL:[.62,0,.78]},ren:{...jt,sp:[-.04,.999,0],ch:[.05,.998,-.02],hd:[.08,.995,.04],pdrop:.07,tw:-.08,hy:.05,aL:[.74,-.66,-.12],fL:[-.62,-.64,.45],aR:[-.36,-.93,.02],fR:[-.12,-.96,.25],tL:[.2,-.97,.13],sL:[.12,-.98,-.14],dL:[.42,0,.91],eL:[.42,0,.91],tR:[-.03,-1,0],sR:[-.02,-.998,-.06],dR:[-.14,0,.99],eR:[-.14,0,.99]},kaya:{...jt,sp:[.03,.999,0],ch:[.08,.996,0],hd:[.05,.998,.05],tw:.05,hy:.12,aL:[.24,-.97,.02],fL:[.08,-.97,.23],aR:[-.36,.92,.14],fR:[.62,-.42,-.66],tL:[.09,-.995,.03],sL:[.05,-.996,-.08],dL:[.2,0,.98],eL:[.2,0,.98],tR:[-.09,-.995,.02],sR:[-.06,-.996,-.07],dR:[-.2,0,.98],eR:[-.2,0,.98]},chika:{...jt,sp:[.04,.999,0],ch:[-.05,.998,-.02],hd:[-.06,.997,.05],pdrop:-.07,tw:.06,hy:-.04,aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],aL:[.26,-.965,0],fL:[.05,-.96,.27],tR:[-.2,-.97,.13],sR:[-.12,-.98,-.14],dR:[-.42,0,.91],eR:[-.42,0,.91],tL:[.03,-1,0],sL:[.02,-.998,-.06],dL:[.14,0,.99],eL:[.14,0,.99]},aki:{...jt,sp:[0,1,0],ch:[.02,.999,-.02],hd:[.05,.998,.04],hy:.06,aL:[.27,-.96,.04],fL:[.03,-.95,.3],aR:[-.27,-.96,.02],fR:[-.04,-.95,.3],...Nn(.09,.06,.2)},mio:{...jt,sp:[0,.998,.05],ch:[0,.999,-.04],hd:[-.05,.998,.02],hy:-.08,aL:[.4,-.86,-.32],fL:[-.3,-.92,-.24],aR:[-.4,-.86,-.32],fR:[.3,-.92,-.24],...Nn(.07,.04,.12),tR:[-.1,-.985,.14],sR:[-.06,-.97,-.24],pR:0},saki:{...jt,sp:[0,1,0],ch:[0,.999,-.04],hd:[.02,.999,.02],hy:.06,aL:[.28,-.95,0],fL:[.06,-.96,.27],aR:[-.3,-.92,.24],fR:[.45,.3,.84],...Nn(.1,.07,.2)},tomo:{...jt,sp:[0,1,0],ch:[0,.999,-.03],hd:[.06,.996,.06],tw:.06,hy:.1,aL:[.74,-.66,-.14],fL:[-.62,-.64,.45],aR:[-.74,-.66,-.14],fR:[.62,-.64,.45],...Nn(.08,.05,.22)},shino:{...jt,sp:[.03,.999,0],ch:[-.03,.999,0],hd:[-.09,.994,.04],pdrop:-.05,hy:-.06,aL:[.24,-.97,.03],fL:[.02,-.96,.27],aR:[-.36,-.92,.12],fR:[-.26,.86,.44],...Nn(.05,.03,.16)},ritsu:{...jt,sp:[0,1,0],ch:[0,.997,-.07],hd:[0,.998,.05],aL:[.42,.9,-.02],fL:[-.66,.74,-.06],aR:[-.42,.9,-.02],fR:[.66,.74,-.06],...Nn(.08,.05,.16)},maki:{...jt,sp:[.03,.999,0],ch:[-.04,.998,-.04],hd:[-.05,.998,.03],pdrop:-.05,tw:.08,hy:-.04,aL:[.3,-.95,0],fL:[.06,-.95,.3],aR:[-.74,-.66,-.12],fR:[.62,-.64,.45],...Nn(.14,.11,.26)}},Tl={nagi:{aR:[-.36,-.93,.02],fR:[-.12,-.52,.85]}},os={asa:.875,chika:.87,aki:.88,taku:.89,sou:.88,kai:.89,nagi:.85,ren:.86,kaya:.85,mio:.88,saki:.875,tomo:.865,shino:.88,ritsu:.87,maki:.875};var gu=0,nc=1,vu=2;var vr=1,xu=2,Ls=3,wi=0,Tt=1,Et=2,Wi=0,Ds=1,ic=2,sc=3,rc=4,ja=5;var Xi=100,yu=101,_u=102,Mu=103,bu=104,Ka=200,Za=201,Au=202,wu=203,ac=204,oc=205,$a=206,eo=207,Su=208,Tu=209,Eu=210,Ru=211,Cu=212,Pu=213,Iu=214,ya=0,_a=1,Ma=2,bs=3,As=4,ba=5,ws=6,Aa=7,lc=0,Lu=1,Du=2,Vn=0,cc=1,hc=2,uc=3,fc=4,dc=5,pc=6,mc=7;var gc=300,ri=301,Si=302,xr=303,yr=304,wa=1e3,zn=1001,Sa=1002,St=1003,to=1004;var vc=1005;var qt=1006,Fu=1007;var ai=1008;var cn=1009,xc=1010,yc=1011,Fs=1012,no=1013,Pn=1014,Mn=1015,In=1016,io=1017,so=1018,Yi=1020,_c=35902,Mc=35899,bc=1021,Ac=1022,Ln=1023,Hn=1026,Wn=1027,wc=1028,ro=1029,Ti=1030,ao=1031;var oo=1033,_r=33776,Mr=33777,br=33778,Ar=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37488,vo=37489,wr=37490,xo=37491,yo=37808,_o=37809,Mo=37810,bo=37811,Ao=37812,wo=37813,So=37814,To=37815,Eo=37816,Ro=37817,Co=37818,Po=37819,Io=37820,Lo=37821,Do=36492,Fo=36494,Bo=36495,No=36283,Uo=36284,Sr=36285,Oo=36286;var Zs=2300,Ta=2301,va=2302,jl=2303,Kl=2400,Zl=2401,$l=2402;var Bu=3200;var Sc=0,Nu=1,hn="",Ut="srgb",$s="srgb-linear",er="linear",gt="srgb";var xa=7680;var Uu=519,Ou=512,zu=513,ku=514,Tc=515,Hu=516,Gu=517,Ec=518,Rc=519,Vu=35044,Cc=35048;var Pc="300 es",yn=2e3,tr=2001;function Yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qd.Float16Array=Float16Array);function Qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=nr("canvas");return i.style.display="block",i}var Yh={},Ss=null;function Ic(...i){let e="THREE."+i.shift();Ss?Ss("log",e,...i):console.log(e,...i)}function Xu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Xu(i);let e="THREE."+i.shift();if(Ss)Ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Xu(i);let e="THREE."+i.shift();if(Ss)Ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kn(...i){let e=i.join(" ");e in Yh||(Yh[e]=!0,et(...i))}function Yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qu={[ya]:ya,[Ma]:ws,[As]:As,[bs]:ba,[_a]:_a,[ws]:Ma,[Aa]:Aa,[ba]:bs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,Ea=180/Math.PI;function Tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Jd(i,e){return(i%e+e)%e}function Rl(i,e,t){return(1-t)*i+t*e}function zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Lc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Uc=class Uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var st=Uc,_n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],m=n[s+3],u=r[a+0],p=r[a+1],v=r[a+2],T=r[a+3];if(m!==T||c!==u||l!==p||f!==v){let g=c*u+l*p+f*v+m*T;g<0&&(u=-u,p=-p,v=-v,T=-T,g=-g);let h=1-o;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);h=Math.sin(h*y)/S,o=Math.sin(o*y)/S,c=c*h+u*o,l=l*h+p*o,f=f*h+v*o,m=m*h+T*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+v*o,m=m*h+T*o;let y=1/Math.sqrt(c*c+l*l+f*f+m*m);c*=y,l*=y,f*=y,m*=y}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],m=r[a],u=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+f*m+c*p-l*u,e[t+1]=c*v+f*u+l*m-o*p,e[t+2]=l*v+f*p+o*u-c*m,e[t+3]=f*v-o*m-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),m=o(r/2),u=c(n/2),p=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*f*m+l*p*v,this._y=l*p*m-u*f*v,this._z=l*f*v+u*p*m,this._w=l*f*m-u*p*v;break;case"YXZ":this._x=u*f*m+l*p*v,this._y=l*p*m-u*f*v,this._z=l*f*v-u*p*m,this._w=l*f*m+u*p*v;break;case"ZXY":this._x=u*f*m-l*p*v,this._y=l*p*m+u*f*v,this._z=l*f*v+u*p*m,this._w=l*f*m-u*p*v;break;case"ZYX":this._x=u*f*m-l*p*v,this._y=l*p*m+u*f*v,this._z=l*f*v-u*p*m,this._w=l*f*m+u*p*v;break;case"YZX":this._x=u*f*m+l*p*v,this._y=l*p*m+u*f*v,this._z=l*f*v-u*p*m,this._w=l*f*m-u*p*v;break;case"XZY":this._x=u*f*m-l*p*v,this._y=l*p*m-u*f*v,this._z=l*f*v+u*p*m,this._w=l*f*m+u*p*v;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],m=t[10],u=n+o+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Oc=class Oc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+c*l+a*m-o*f,this.y=n+c*f+o*l-r*m,this.z=s+c*m+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Oc.prototype.isVector3=!0;var te=Oc,Cl=new te,qh=new _n,zc=class zc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],m=n[7],u=n[2],p=n[5],v=n[8],T=s[0],g=s[3],h=s[6],y=s[1],S=s[4],A=s[7],R=s[2],_=s[5],d=s[8];return r[0]=a*T+o*y+c*R,r[3]=a*g+o*S+c*_,r[6]=a*h+o*A+c*d,r[1]=l*T+f*y+m*R,r[4]=l*g+f*S+m*_,r[7]=l*h+f*A+m*d,r[2]=u*T+p*y+v*R,r[5]=u*g+p*S+v*_,r[8]=u*h+p*A+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],m=f*a-o*l,u=o*c-f*r,p=l*r-a*c,v=t*m+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=m*T,e[1]=(s*l-f*n)*T,e[2]=(o*n-s*a)*T,e[3]=u*T,e[4]=(f*t-s*c)*T,e[5]=(s*r-o*t)*T,e[6]=p*T,e[7]=(n*c-l*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zc.prototype.isMatrix3=!0;var tt=zc,Pl=new tt,Qh=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let i={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$s]:{primaries:e,whitePoint:n,transfer:er,toXYZ:Qh,fromXYZ:Jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Qh,fromXYZ:Jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var lt=Zd();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=nr("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$d=0,Ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var e0=0,Ll=new te,Ot=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=qt,a=ai,o=Ln,c=cn,l=i.DEFAULT_ANISOTROPY,f=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Tr(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wa:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wa:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=gc;Ot.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],m=c[8],u=c[1],p=c[5],v=c[9],T=c[2],g=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(m-T)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+T)<.1&&Math.abs(v+g)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,A=(p+1)/2,R=(h+1)/2,_=(f+u)/4,d=(m+T)/4,M=(v+g)/4;return S>A&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=d/n):A>R?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=_/s,r=M/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=d/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-v)*(g-v)+(m-T)*(m-T)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-v)/y,this.y=(m-T)/y,this.z=(u-f)/y,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var Je=kc,Ca=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ja=class Ja{constructor(e,t,n,s,r,a,o,c,l,f,m,u,p,v,T,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,f,m,u,p,v,T,g)}set(e,t,n,s,r,a,o,c,l,f,m,u,p,v,T,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=m,h[14]=u,h[3]=p,h[7]=v,h[11]=T,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ja().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*m,v=o*f,T=o*m;t[0]=c*f,t[4]=-c*m,t[8]=l,t[1]=p+v*l,t[5]=u-T*l,t[9]=-o*c,t[2]=T-u*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*m,v=l*f,T=l*m;t[0]=u+T*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*m,t[5]=a*f,t[9]=-o,t[2]=p*o-v,t[6]=T+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*m,v=l*f,T=l*m;t[0]=u-T*o,t[4]=-a*m,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*f,t[9]=T-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*m,v=o*f,T=o*m;t[0]=c*f,t[4]=v*l-p,t[8]=u*l+T,t[1]=c*m,t[5]=T*l+u,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,v=o*c,T=o*l;t[0]=c*f,t[4]=T-u*m,t[8]=v*m+p,t[1]=m,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*m+v,t[10]=u-T*m}else if(e.order==="XZY"){let u=a*c,p=a*l,v=o*c,T=o*l;t[0]=c*f,t[4]=-m,t[8]=l*f,t[1]=u*m+T,t[5]=a*f,t[9]=p*m-v,t[2]=v*m-p,t[6]=o*f,t[10]=T*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),mi.crossVectors(n,sn),mi.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),mi.crossVectors(n,sn)),mi.normalize(),Yr.crossVectors(sn,mi),s[0]=mi.x,s[4]=Yr.x,s[8]=sn.x,s[1]=mi.y,s[5]=Yr.y,s[9]=sn.y,s[2]=mi.z,s[6]=Yr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],m=n[5],u=n[9],p=n[13],v=n[2],T=n[6],g=n[10],h=n[14],y=n[3],S=n[7],A=n[11],R=n[15],_=s[0],d=s[4],M=s[8],F=s[12],x=s[1],b=s[5],w=s[9],D=s[13],H=s[2],C=s[6],P=s[10],N=s[14],V=s[3],W=s[7],X=s[11],K=s[15];return r[0]=a*_+o*x+c*H+l*V,r[4]=a*d+o*b+c*C+l*W,r[8]=a*M+o*w+c*P+l*X,r[12]=a*F+o*D+c*N+l*K,r[1]=f*_+m*x+u*H+p*V,r[5]=f*d+m*b+u*C+p*W,r[9]=f*M+m*w+u*P+p*X,r[13]=f*F+m*D+u*N+p*K,r[2]=v*_+T*x+g*H+h*V,r[6]=v*d+T*b+g*C+h*W,r[10]=v*M+T*w+g*P+h*X,r[14]=v*F+T*D+g*N+h*K,r[3]=y*_+S*x+A*H+R*V,r[7]=y*d+S*b+A*C+R*W,r[11]=y*M+S*w+A*P+R*X,r[15]=y*F+S*D+A*N+R*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],m=e[6],u=e[10],p=e[14],v=e[3],T=e[7],g=e[11],h=e[15],y=c*p-l*u,S=o*p-l*m,A=o*u-c*m,R=a*p-l*f,_=a*u-c*f,d=a*m-o*f;return t*(T*y-g*S+h*A)-n*(v*y-g*R+h*_)+s*(v*S-T*R+h*d)-r*(v*A-T*_+g*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-n*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],m=e[9],u=e[10],p=e[11],v=e[12],T=e[13],g=e[14],h=e[15],y=t*o-n*a,S=t*c-s*a,A=t*l-r*a,R=n*c-s*o,_=n*l-r*o,d=s*l-r*c,M=f*T-m*v,F=f*g-u*v,x=f*h-p*v,b=m*g-u*T,w=m*h-p*T,D=u*h-p*g,H=y*D-S*w+A*b+R*x-_*F+d*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/H;return e[0]=(o*D-c*w+l*b)*C,e[1]=(s*w-n*D-r*b)*C,e[2]=(T*d-g*_+h*R)*C,e[3]=(u*_-m*d-p*R)*C,e[4]=(c*x-a*D-l*F)*C,e[5]=(t*D-s*x+r*F)*C,e[6]=(g*A-v*d-h*S)*C,e[7]=(f*d-u*A+p*S)*C,e[8]=(a*w-o*x+l*M)*C,e[9]=(n*x-t*w-r*M)*C,e[10]=(v*_-T*A+h*y)*C,e[11]=(m*A-f*_-p*y)*C,e[12]=(o*F-a*b-c*M)*C,e[13]=(t*b-n*F+s*M)*C,e[14]=(T*S-v*R-g*y)*C,e[15]=(f*R-m*S+u*y)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,m=o+o,u=r*l,p=r*f,v=r*m,T=a*f,g=a*m,h=o*m,y=c*l,S=c*f,A=c*m,R=n.x,_=n.y,d=n.z;return s[0]=(1-(T+h))*R,s[1]=(p+A)*R,s[2]=(v-S)*R,s[3]=0,s[4]=(p-A)*_,s[5]=(1-(u+h))*_,s[6]=(g+y)*_,s[7]=0,s[8]=(v+S)*d,s[9]=(g-y)*d,s[10]=(1-(u+T))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),c=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);let l=1/a,f=1/o,m=1/c;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=f,Sn.elements[5]*=f,Sn.elements[6]*=f,Sn.elements[8]*=m,Sn.elements[9]*=m,Sn.elements[10]*=m,t.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=yn,c=!1){let l=this.elements,f=2*r/(t-e),m=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),v,T;if(c)v=r/(a-r),T=a*r/(a-r);else if(o===yn)v=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===tr)v=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=m,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yn,c=!1){let l=this.elements,f=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),v,T;if(c)v=1/(a-r),T=a/(a-r);else if(o===yn)v=-2/(a-r),T=-(a+r)/(a-r);else if(o===tr)v=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=m,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ja.prototype.isMatrix4=!0;var vt=Ja,cs=new te,Sn=new vt,t0=new te(0,0,0),n0=new te(1,1,1),mi=new te,Yr=new te,sn=new te,jh=new vt,Kh=new _n,yi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],m=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,Zh=new te,hs=new _n,Zn=new vt,qr=new te,Qs=new te,s0=new te,r0=new _n,$h=new te(1,0,0),eu=new te(0,1,0),tu=new te(0,0,1),nu={type:"added"},a0={type:"removed"},us={type:"childadded",child:null},Dl={type:"childremoved",child:null},Fl=!0,Bl=!0,on=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new te,t=new yi,n=new _n,s=new te(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new tt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Fl,this.matrixWorldAutoUpdate=Bl,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return Zh.copy(e).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Qs,qr,this.up):Zn.lookAt(qr,Qs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Zn),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),us.child=e,this.dispatchEvent(us),us.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a0),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let m=c[l];r(e.shapes,m)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),m=a(e.shapes),u=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl=e}};on.DEFAULT_UP=new te(0,1,0);var Kt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},o0={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let T of e.hand.values()){let g=t.getJointPose(T,n),h=this._getHandJoint(l,T);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let f=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],u=f.position.distanceTo(m.position),p=.02,v=.005;l.inputState.pinching&&u>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function Nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Jd(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nl(a,r,e+1/3),this.g=Nl(a,r,e),this.b=Nl(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return lt.workingToColorSpace(Vt.copy(this),e),Math.round(ct(Vt.r*255,0,255))*65536+Math.round(ct(Vt.g*255,0,255))*256+Math.round(ct(Vt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let m=a-o;switch(l=f<=.5?m/(a+o):m/(2-a-o),a){case n:c=(s-r)/m+(s<r?6:0);break;case s:c=(r-n)/m+2;break;case r:c=(n-s)/m+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ut){lt.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Ni),Tn.s===0&&(Tn.h=Ni.h),Ni.s===0&&(Ni.h=Tn.h);let n=Rl(Tn.h,Ni.h,t),s=Rl(Tn.s,Ni.s,t),r=Rl(Tn.l,Ni.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new rt;rt.NAMES=Qu;var rr=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new te,$n=new te,Ul=new te,ei=new te,fs=new te,ds=new te,iu=new te,Ol=new te,zl=new te,kl=new te,Hl=new Je,Gl=new Je,Vl=new Je,ar=class i{constructor(e=new te,t=new te,n=new te){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),En.subVectors(e,t),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){En.subVectors(s,t),$n.subVectors(n,t),Ul.subVectors(e,t);let a=En.dot(En),o=En.dot($n),c=En.dot(Ul),l=$n.dot($n),f=$n.dot(Ul),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,p=(l*c-o*f)*u,v=(a*f-o*c)*u;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Hl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),Hl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Vl,r.z),a}static isFrontFacing(e,t,n,s){return En.subVectors(n,t),$n.subVectors(e,t),En.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),En.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ds.subVectors(r,n),Ol.subVectors(e,n);let c=fs.dot(Ol),l=ds.dot(Ol);if(c<=0&&l<=0)return t.copy(n);zl.subVectors(e,s);let f=fs.dot(zl),m=ds.dot(zl);if(f>=0&&m<=f)return t.copy(s);let u=c*m-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(n).addScaledVector(fs,a);kl.subVectors(e,r);let p=fs.dot(kl),v=ds.dot(kl);if(v>=0&&p<=v)return t.copy(r);let T=p*l-c*v;if(T<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(ds,o);let g=f*v-p*m;if(g<=0&&m-f>=0&&p-v>=0)return iu.subVectors(r,s),o=(m-f)/(m-f+(p-v)),t.copy(s).addScaledVector(iu,o);let h=1/(g+T+u);return a=T*h,o=u*h,t.copy(n).addScaledVector(fs,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Js),Jr.subVectors(this.max,Js),ps.subVectors(e.a,Js),ms.subVectors(e.b,Js),gs.subVectors(e.c,Js),!Wl(l0,ps,ms,gs,Jr)))return!1;gi.subVectors(ms,ps),vi.subVectors(gs,ms),Ui.subVectors(ps,gs);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ui.z,Ui.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ui.z,0,-Ui.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ui.y,Ui.x,0];return Wl(t,ps,ms,gs,Jr)?(jr.crossVectors(gi,vi),t=[jr.x,jr.y,jr.z],Wl(t,ps,ms,gs,Jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new te,new te,new te,new te,new te,new te,new te,new te],Rn=new te,Qr=new _i,ps=new te,ms=new te,gs=new te,gi=new te,vi=new te,Ui=new te,Js=new te,Jr=new te,jr=new te,Oi=new te,l0=[1,0,0,0,1,0,0,0,1];function Wl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),f=n.dot(Oi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Pt=new te,Kr=new st,c0=0,Rt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?Lc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kd(e,this.array)}};var or=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Zt=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},h0=new _i,js=new te,Xl=new te,Rs=class{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):h0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Xl)),this.expandByPoint(js.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},u0=0,xn=new vt,Yl=new on,vs=new te,rn=new _i,Ks=new _i,Un=new te,Zr=new te,$r=new te,zt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?lr:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zr.addVectors(this.boundingBox.min,rn.min),$r.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Zr),this.boundingBox.expandByPoint($r)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Zr.addVectors(rn.min,Ks.min),$r.addVectors(rn.max,Ks.max),rn.expandByPoint(Zr),rn.expandByPoint($r)):(rn.expandByPoint(Ks.min),rn.expandByPoint(Ks.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Un.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(e,l),Un.add(vs)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new te,c[F]=new te;let f=new te,m=new te,u=new te,p=new st,v=new st,T=new st,g=new te,h=new te;function y(F,x,b){l[F]=l[x]=l[b]=1,f.fromBufferAttribute(n,F),m.fromBufferAttribute(n,x),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,F),v.fromBufferAttribute(r,x),T.fromBufferAttribute(r,b),m.sub(f),u.sub(f),v.sub(p),T.sub(p);let w=1/(v.x*T.y-T.x*v.y);isFinite(w)&&(g.copy(m).multiplyScalar(T.y).addScaledVector(u,-v.y).multiplyScalar(w),h.copy(u).multiplyScalar(v.x).addScaledVector(m,-T.x).multiplyScalar(w),o[F].add(g),o[x].add(g),o[b].add(g),c[F].add(h),c[x].add(h),c[b].add(h))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,x=S.length;F<x;++F){let b=S[F],w=b.start,D=b.count;for(let H=w,C=Math.min(e.count,w+D);H<C;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let A=new te,R=new te,_=new te,d=new te;function M(F){_.fromBufferAttribute(s,F),d.copy(_);let x=o[F];A.copy(x),A.sub(_.multiplyScalar(_.dot(x))).normalize(),A.lengthSq()===0&&(Math.abs(d.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(d,A).normalize()),R.crossVectors(d,x);let w=R.dot(c[F])<0?-1:1;a.setXYZW(F,A.x,A.y,A.z,w)}for(let F=0,x=n.count;F<x;++F)l[F]&&M(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new te,r=new te,a=new te,o=new te,c=new te,l=new te,f=new te,m=new te;if(e)for(let u=0,p=e.count;u<p;u+=3){let v=e.getX(u+0),T=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,g),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,g),o.add(f),c.add(f),l.add(f),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,m=o.normalized,u=new l.constructor(c.length*f),p=0,v=0;for(let T=0,g=c.length;T<g;T++){o.isInterleavedBufferAttribute?p=c[T]*o.data.stride+o.offset:p=c[T]*f;for(let h=0;h<f;h++)u[v++]=l[p++]}return new Rt(u,f,m)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,m=l.length;f<m;f++){let u=l[f],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let m=0,u=l.length;m<u;m++){let p=l[m];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],m=r[l];for(let u=0,p=m.length;u<p;u++)f.push(m[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ql=new te,f0=new te,d0=new tt,Cn=class{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ql.subVectors(n,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},p0=0,Hi=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=Ds,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ni=new te,Ql=new te,ea=new te,ta=new te,Ia=class{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ql.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(Ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=ta.dot(this.direction),c=-ta.dot(ea),l=ta.lengthSq(),f=Math.abs(1-a*a),m,u,p,v;if(f>0)if(m=a*c-o,u=a*o-c,v=r*f,m>=0)if(u>=-v)if(u<=v){let T=1/f;m*=T,u*=T,p=m*(m+a*u+2*o)+u*(a*m+u+2*c)+l}else u=r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*c)+l;else u=-r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*c)+l;else u<=-v?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-c),r),p=-m*m+u*(u+2*c)+l):u<=v?(m=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-c),r),p=-m*m+u*(u+2*c)+l);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ql).addScaledVector(ea,u),p}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-u.z)*m,c=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,c=(e.min.z-u.z)*m),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,m=e.x-a.x,u=e.y-a.y,p=e.z-a.z,v=t.x-a.x,T=t.y-a.y,g=t.z-a.z,h=n.x-a.x,y=n.y-a.y,S=n.z-a.z,A=Math.abs(c),R=Math.abs(l),_=Math.abs(f),d,M,F,x,b,w,D,H,C,P,N,V;if(A>=R&&A>=_?(F=c,w=m,C=v,V=h,c>=0?(d=l,M=f,x=u,b=p,D=T,H=g,P=y,N=S):(d=f,M=l,x=p,b=u,D=g,H=T,P=S,N=y)):R>=_?(F=l,w=u,C=T,V=y,l>=0?(d=f,M=c,x=p,b=m,D=g,H=v,P=S,N=h):(d=c,M=f,x=m,b=p,D=v,H=g,P=h,N=S)):(F=f,w=p,C=g,V=S,f>=0?(d=c,M=l,x=m,b=u,D=v,H=T,P=h,N=y):(d=l,M=c,x=u,b=m,D=T,H=v,P=y,N=h)),F===0)return null;let W=d/F,X=M/F,K=1/F,O=x-W*w,L=b-X*w,z=D-W*C,G=H-X*C,j=P-W*V,J=N-X*V,k=j*G-J*z,Z=O*J-L*j,ie=z*L-G*O;if(s){if(k<0||Z<0||ie<0)return null}else if((k<0||Z<0||ie<0)&&(k>0||Z>0||ie>0))return null;let re=k+Z+ie;if(re===0)return null;let Y=K*(k*w+Z*C+ie*V);return(re>0?Y<0:Y>0)?null:this.at(Y/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},La=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},su=new vt,zi=new Ia,na=new Rs,ru=new te,ia=new te,sa=new te,ra=new te,au=new te,ou=new te,lu=new te,aa=new st,oa=new st,la=new st,Jl=new Je,ca=new Je,cu=new te,ha=new te,bt=class extends on{constructor(e=new zt,t=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ca.setScalar(0);for(let l=0,f=a.length;l<f;l++){let m=c[l];m!==0&&(Jl.fromBufferAttribute(a[l],t),o?ca.addScaledVector(Jl,m):ca.addScaledVector(Jl.sub(n),m))}n.add(ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(na.containsPoint(zi.origin)===!1&&(zi.intersectSphere(na,ru)===null||zi.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(su.copy(r).invert(),zi.copy(e.ray).applyMatrix4(su),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,T=u.length;v<T;v++){let g=u[v],h=a[g.materialIndex],y=Math.max(g.start,p.start),S=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let A=y,R=S;A<R;A+=3){let _=o.getX(A),d=o.getX(A+1),M=o.getX(A+2);s=ua(this,h,e,n,l,f,m,_,d,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),T=Math.min(o.count,p.start+p.count);for(let g=v,h=T;g<h;g+=3){let y=o.getX(g),S=o.getX(g+1),A=o.getX(g+2);s=ua(this,a,e,n,l,f,m,y,S,A),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,T=u.length;v<T;v++){let g=u[v],h=a[g.materialIndex],y=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let A=y,R=S;A<R;A+=3){let _=A,d=A+1,M=A+2;s=ua(this,h,e,n,l,f,m,_,d,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),T=Math.min(c.count,p.start+p.count);for(let g=v,h=T;g<h;g+=3){let y=g,S=g+1,A=g+2;s=ua(this,a,e,n,l,f,m,y,S,A),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function m0(i,e,t,n,s,r,a,o){let c;if(e.side===Tt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===wi,o),c===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ha);return l<t.near||l>t.far?null:{distance:l,point:ha.clone(),object:i}}function ua(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,ia),i.getVertexAttribute("position",c,sa),i.getVertexAttribute("position",l,ra);let f=m0(i,e,t,n,ia,sa,ra,cu);if(f){let m=new te;ar.getBarycoord(cu,ia,sa,ra,m),s&&(i.getVertexAttribute("uv",o,aa),i.getVertexAttribute("uv",c,oa),i.getVertexAttribute("uv",l,la),f.uv=new st().addScaledVector(aa,m.x).addScaledVector(oa,m.y).addScaledVector(la,m.z)),r&&(i.getVertexAttribute("uv1",o,aa),i.getVertexAttribute("uv1",c,oa),i.getVertexAttribute("uv1",l,la),f.uv1=new st().addScaledVector(aa,m.x).addScaledVector(oa,m.y).addScaledVector(la,m.z)),a&&(i.getVertexAttribute("normal",o,au),i.getVertexAttribute("normal",c,ou),i.getVertexAttribute("normal",l,lu),f.normal=new te().addScaledVector(au,m.x).addScaledVector(ou,m.y).addScaledVector(lu,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new te,materialIndex:0};ar.getNormal(ia,sa,ra,u.normal),f.face=u,f.barycoord=m}return f}var Cs=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,c,l=St,f=St,m,u){super(null,a,o,c,l,f,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ki=new Rs,g0=new st(.5,.5),fa=new te,Gi=class{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],m=r[5],u=r[6],p=r[7],v=r[8],T=r[9],g=r[10],h=r[11],y=r[12],S=r[13],A=r[14],R=r[15];if(s[0].setComponents(l-a,p-f,h-v,R-y).normalize(),s[1].setComponents(l+a,p+f,h+v,R+y).normalize(),s[2].setComponents(l+o,p+m,h+T,R+S).normalize(),s[3].setComponents(l-o,p-m,h-T,R-S).normalize(),n)s[4].setComponents(c,u,g,A).normalize(),s[5].setComponents(l-c,p-u,h-g,R-A).normalize();else if(s[4].setComponents(l-c,p-u,h-g,R-A).normalize(),t===yn)s[5].setComponents(l+c,p+u,h+g,R+A).normalize();else if(t===tr)s[5].setComponents(c,u,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=g0.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new vt,Da=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hr=class extends Ot{constructor(e=[],t=ri,n,s,r,a,o,c,l,f){super(e,t,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ur=class extends Ot{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Ot{constructor(e,t,n=Pn,s,r,a,o=St,c=St,l,f=Hn,m=1){if(f!==Hn&&f!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fr=class extends si{constructor(e,t=Pn,n=ri,s,r,a=St,o=St,c,l=Hn){let f={width:e,height:e,depth:1},m=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dr=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ps=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],m=[],u=0,p=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(m,2));function v(T,g,h,y,S,A,R,_,d,M,F){let x=A/d,b=R/M,w=A/2,D=R/2,H=_/2,C=d+1,P=M+1,N=0,V=0,W=new te;for(let X=0;X<P;X++){let K=X*b-D;for(let O=0;O<C;O++){let L=O*x-w;W[T]=L*y,W[g]=K*S,W[h]=H,l.push(W.x,W.y,W.z),W[T]=0,W[g]=0,W[h]=_>0?1:-1,f.push(W.x,W.y,W.z),m.push(O/d),m.push(1-X/M),N+=1}}for(let X=0;X<M;X++)for(let K=0;K<d;K++){let O=u+K+C*X,L=u+K+C*(X+1),z=u+(K+1)+C*(X+1),G=u+(K+1)+C*X;c.push(O,L,G),c.push(L,z,G),V+=6}o.addGroup(p,V,F),p+=V,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vi=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,m=e/o,u=t/c,p=[],v=[],T=[],g=[];for(let h=0;h<f;h++){let y=h*u-a;for(let S=0;S<l;S++){let A=S*m-r;v.push(A,-y,0),T.push(0,0,1),g.push(S/o),g.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){let S=y+l*h,A=y+l*(h+1),R=y+1+l*(h+1),_=y+1+l*h;p.push(S,A,_),p.push(A,R,_)}this.setIndex(p),this.setAttribute("position",new Zt(v,3)),this.setAttribute("normal",new Zt(T,3)),this.setAttribute("uv",new Zt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(uu(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(uu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function v0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Ju={clone:qi,merge:Wt},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new te().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fa=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ba=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends Mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,o=2*t-n;break;case $l:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zl:a=e,c=2*n-t;break;case $l:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),T=v*v,g=T*v,h=-u*g+2*u*T-u*v,y=(1+u)*g+(-1.5-2*u)*T+(-.5+u)*v+1,S=(-1-p)*g+(1.5+p)*T+.5*v,A=p*g-p*T;for(let R=0;R!==o;++R)r[R]=h*a[f+R]+y*a[l+R]+S*a[c+R]+A*a[m+R];return r}},Oa=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(n-t)/(s-t),m=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*m+a[c+u]*f;return r}},za=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends Mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let v=(n-t)/(s-t),T=1-v;for(let g=0;g!==o;++g)r[g]=a[l+g]*T+a[c+g]*v;return r}let u=o*2,p=e-1;for(let v=0;v!==o;++v){let T=a[l+v],g=a[c+v],h=p*u+v*2,y=m[h],S=m[h+1],A=e*u+v*2,R=f[A],_=f[A+1],d=M0(n,t,y,R,s);r[v]=ju(d,T,S,_,g)}return r}};function ju(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function M0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ju(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=_0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),da(e.settings)&&(n.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break;case jl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;da(this.settings)&&(fu(this.settings.inTangents,e),fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;da(this.settings)&&(du(this.settings.inTangents,e),du(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Qd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let m=o*n,u=m-n,p=m+n;for(let v=0;v!==n;++v){let T=t[m+v];if(T!==t[u+v]||T!==t[p+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let m=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[m+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Ta;var bi=class extends ln{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Zs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Ga=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="number";var Va=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)_n.slerpFlat(r,0,a,l-o,a,l,c);return r}},pr=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends ln{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Zs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="vector";var Xa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return l.push(f,m),this},this.removeHandler=function(f){let m=l.indexOf(f);return m!==-1&&l.splice(m,2),this},this.getHandler=function(f){for(let m=0,u=l.length;m<u;m+=2){let p=l[m],v=l[m+1];if(p.global&&(p.lastIndex=0),p.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new Xa,Ya=class{constructor(e){this.manager=e!==void 0?e:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=new te,ma=new _n,On=new te,mr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pa,ma,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xi=new te,pu=new st,mu=new st,Yt=class extends mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(El*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qa=class extends mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var gr=class extends zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ys=-90,_s=1,Is=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(ys,_s,e,t);s.layers=this.layers,this.add(s);let r=new Yt(ys,_s,e,t);r.layers=this.layers,this.add(r);let a=new Yt(ys,_s,e,t);a.layers=this.layers,this.add(a);let o=new Yt(ys,_s,e,t);o.layers=this.layers,this.add(o);let c=new Yt(ys,_s,e,t);c.layers=this.layers,this.add(c);let l=new Yt(ys,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(m,u,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Qa=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fc="\\[\\]\\.:\\/",b0=new RegExp("["+Fc+"]","g"),Bc="[^"+Fc+"]",A0="[^"+Fc.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",Bc),S0=/(WCOD+)?/.source.replace("WCOD",A0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),R0=new RegExp("^"+w0+S0+T0+E0+"$"),C0=["material","materials","bones","map"],ga=["__proto__","constructor","prototype"],ec=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=R0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(ga.includes(n)||ga.includes(t.objectIndex)||ga.includes(s)||ga.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=ec;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);var Hc=class Hc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Hc.prototype.isMatrix2=!0;var tc=Hc;function Nc(i,e,t,n){let s=P0(n);switch(t){case bc:return i*e;case wc:return i*e/s.components*s.byteLength;case ro:return i*e/s.components*s.byteLength;case Ti:return i*e*2/s.components*s.byteLength;case ao:return i*e*2/s.components*s.byteLength;case Ac:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case oo:return i*e*4/s.components*s.byteLength;case _r:case Mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case br:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:case uo:return Math.max(i,16)*Math.max(e,8)/4;case lo:case ho:return Math.max(i,8)*Math.max(e,8)/2;case fo:case po:case go:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case wr:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Do:case Fo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sr:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(i){switch(i){case cn:case xc:return{byteLength:1,components:1};case Fs:case yc:case In:return{byteLength:2,components:1};case io:case so:return{byteLength:2,components:4};case Pn:case no:case Mn:return{byteLength:4,components:1};case _c:case Mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _f(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function D0(i){let e=new WeakMap;function t(c,l){let f=c.array,m=c.usage,u=f.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,f,m),c.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=i.HALF_FLOAT;else if(f instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,f){let m=l.array,u=l.updateRanges;if(i.bindBuffer(f,c),u.length===0)i.bufferSubData(f,0,m);else{u.sort(s);let p=0;for(let v=1;v<u.length;v++){let T=u[p],g=u[v];g.start<=T.start+T.count+1?T.count=Math.max(T.count,g.start+g.count-T.start):(++p,u[p]=g)}u.length=p+1;for(let v=0,T=u.length;v<T;v++){let g=u[v];i.bufferSubData(f,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,Mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ANISOTROPY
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Ip=`uniform sampler2D dfgLUT;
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
}`,Lp=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,ag=`#define TOON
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
}`,og=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:F0,alphahash_pars_fragment:B0,alphamap_fragment:N0,alphamap_pars_fragment:U0,alphatest_fragment:O0,alphatest_pars_fragment:z0,aomap_fragment:k0,aomap_pars_fragment:H0,batching_pars_vertex:G0,batching_vertex:V0,begin_vertex:W0,beginnormal_vertex:X0,bsdfs:Y0,iridescence_fragment:q0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Z0,color_fragment:$0,color_pars_fragment:ep,color_pars_vertex:tp,color_vertex:np,common:ip,defaultnormal_vertex:sp,displacementmap_pars_vertex:rp,displacementmap_vertex:ap,emissivemap_fragment:op,emissivemap_pars_fragment:lp,colorspace_fragment:cp,colorspace_pars_fragment:hp,envmap_fragment:up,envmap_common_pars_fragment:fp,envmap_pars_fragment:dp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:Sp,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:vp,fog_fragment:xp,fog_pars_fragment:yp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:Mp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:Ap,lights_pars_begin:wp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Rp,lights_phong_pars_fragment:Cp,lights_physical_fragment:Pp,lights_physical_pars_fragment:Ip,lights_fragment_begin:Lp,lights_fragment_maps:Dp,lights_fragment_end:Fp,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:zp,map_fragment:kp,map_pars_fragment:Hp,map_particle_fragment:Gp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:Yp,morphcolor_vertex:qp,morphnormal_vertex:Qp,morphtarget_pars_vertex:Jp,morphtarget_vertex:jp,normal_fragment_begin:Kp,normal_fragment_maps:Zp,normal_pars_fragment:$p,normal_pars_vertex:em,normal_vertex:tm,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:rm,iridescence_pars_fragment:am,opaque_fragment:om,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:hm,dithering_fragment:um,dithering_pars_fragment:fm,roughnessmap_fragment:dm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:vm,shadowmask_pars_fragment:xm,skinbase_vertex:ym,skinning_pars_vertex:_m,skinning_vertex:Mm,skinnormal_vertex:bm,specularmap_fragment:Am,specularmap_pars_fragment:wm,tonemapping_fragment:Sm,tonemapping_pars_fragment:Tm,transmission_fragment:Em,transmission_pars_fragment:Rm,uv_pars_fragment:Cm,uv_pars_vertex:Pm,uv_vertex:Im,worldpos_vertex:Lm,background_vert:Dm,background_frag:Fm,backgroundCube_vert:Bm,backgroundCube_frag:Nm,cube_vert:Um,cube_frag:Om,depth_vert:zm,depth_frag:km,distance_vert:Hm,distance_frag:Gm,equirect_vert:Vm,equirect_frag:Wm,linedashed_vert:Xm,linedashed_frag:Ym,meshbasic_vert:qm,meshbasic_frag:Qm,meshlambert_vert:Jm,meshlambert_frag:jm,meshmatcap_vert:Km,meshmatcap_frag:Zm,meshnormal_vert:$m,meshnormal_frag:eg,meshphong_vert:tg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:ag,points_vert:og,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:fg},Cr=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Wi});r.uniforms.tEquirect.value=t;let a=new bt(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=qt),new Is(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Go=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Is(1,10,null),this._boxMesh=new bt(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ri||e.mapping===Si?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,e,t){return new Cr(i,{minFilter:ai,generateMipmaps:e,type:In,colorSpace:$s,depthBuffer:t})}function Ns(i,e,t){return new At({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Tt,blending:Wi,depthTest:!1,depthWrite:!1})}function Zu(i){return Ns(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $u(i){return Ns(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dg=256,ef=256,pg=512,Wc=class{constructor(e){this._cubeMapGenerator=new Go(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zo(6/r),16),dg),o=Math.min(2*a,ef),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=qt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mg());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ri||e.mapping===Si?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zo(s),ef),pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mg(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Yn={basic:{uniforms:Wt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Wt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Wt([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Wt([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Wt([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new rt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Wt([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Wt([ze.points,ze.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Wt([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Wt([ze.common,ze.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Wt([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Wt([ze.sprite,ze.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Wt([ze.common,ze.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Wt([ze.lights,ze.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Yn.physical={uniforms:Wt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var ko={r:0,b:0,g:0},gg=new vt,Mf=new tt;Mf.set(-1,0,0,0,1,0,0,0,1);function vg(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,c,l,f=null,m=0,u=null,p=new WeakMap,v=null;function T(R){let _=R.isScene===!0?R.background:null;if(_&&_.isTexture){let d=_.mapping;(d===ri||d===Si||d===xr||d===yr)&&R.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(R):_=e.get(_)}return _}function g(R){let _=R.background,d=p.get(R);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(R,d));let M=R.backgroundBlurriness;if(d.texture!==_||d.version!==_.pmremVersion||d.blurriness!==M){let F=_.image;if(!(F&&(_.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;v===null&&(v=new Wc(i)),d.renderTarget=v.fromTexture(_,M,d.renderTarget),d.texture!==_&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),_.addEventListener("dispose",d.onTextureDispose),d.texture=_),d.version=_.pmremVersion,d.blurriness=M}return d.renderTarget.texture}function h(R){let _=!1,d=T(R);d===null?S(a,o):d&&d.isColor&&(S(d,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,_){let d=T(_);d&&d.isCubeTexture?(l===void 0&&(l=new bt(new Ps(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:qi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,F,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(_.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mf),l.material.toneMapped=lt.getTransfer(d.colorSpace)!==gt,(f!==d||m!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,m=d.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new bt(new Vi(2,2),new At({name:"BackgroundMaterial",uniforms:qi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=lt.getTransfer(d.colorSpace)!==gt,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function S(R,_){R.getRGB(ko,Dc(i)),t.buffers.color.setClear(ko.r,ko.g,ko.b,_,r)}function A(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(R,_=1){a.set(R),o=_,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:h,addToRenderList:y,dispose:A}}function xg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(b,w,D,H,C){let P=!1,N=m(b,H,D,w);r!==N&&(r=N,l(r.object)),P=p(b,H,D,C),P&&v(b,H,D,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,A(b,w,D,H),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function m(b,w,D,H){let C=H.wireframe===!0,P=n[w.id];P===void 0&&(P={},n[w.id]=P);let N=b.isInstancedMesh===!0?b.id:0,V=P[N];V===void 0&&(V={},P[N]=V);let W=V[D.id];W===void 0&&(W={},V[D.id]=W);let X=W[C];return X===void 0&&(X=u(c()),W[C]=X),X}function u(b){let w=[],D=[],H=[];for(let C=0;C<t;C++)w[C]=0,D[C]=0,H[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:H,object:b,attributes:{},index:null}}function p(b,w,D,H){let C=r.attributes,P=w.attributes,N=0,V=D.getAttributes();for(let W in V)if(V[W].location>=0){let K=C[W],O=P[W];if(O===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(O=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(O=b.instanceColor)),K===void 0||K.attribute!==O||O&&K.data!==O.data)return!0;N++}return r.attributesNum!==N||r.index!==H}function v(b,w,D,H){let C={},P=w.attributes,N=0,V=D.getAttributes();for(let W in V)if(V[W].location>=0){let K=P[W];K===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(K=b.instanceColor));let O={};O.attribute=K,K&&K.data&&(O.data=K.data),C[W]=O,N++}r.attributes=C,r.attributesNum=N,r.index=H}function T(){let b=r.newAttributes;for(let w=0,D=b.length;w<D;w++)b[w]=0}function g(b){h(b,0)}function h(b,w){let D=r.newAttributes,H=r.enabledAttributes,C=r.attributeDivisors;D[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),C[b]!==w&&(i.vertexAttribDivisor(b,w),C[b]=w)}function y(){let b=r.newAttributes,w=r.enabledAttributes;for(let D=0,H=w.length;D<H;D++)w[D]!==b[D]&&(i.disableVertexAttribArray(D),w[D]=0)}function S(b,w,D,H,C,P,N){N===!0?i.vertexAttribIPointer(b,w,D,C,P):i.vertexAttribPointer(b,w,D,H,C,P)}function A(b,w,D,H){T();let C=H.attributes,P=D.getAttributes(),N=w.defaultAttributeValues;for(let V in P){let W=P[V];if(W.location>=0){let X=C[V];if(X===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let K=X.normalized,O=X.itemSize,L=e.get(X);if(L===void 0)continue;let z=L.buffer,G=L.type,j=L.bytesPerElement,J=G===i.INT||G===i.UNSIGNED_INT||X.gpuType===no;if(X.isInterleavedBufferAttribute){let k=X.data,Z=k.isInterleavedBuffer===!0?k.stride:k.itemSize,ie=X.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)h(W.location+re,k.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let re=0;re<W.locationSize;re++)g(W.location+re);i.bindBuffer(i.ARRAY_BUFFER,z);for(let re=0;re<W.locationSize;re++)S(W.location+re,O/W.locationSize,G,K,Z*j,(ie+O/W.locationSize*re)*j,J)}else{if(X.isInstancedBufferAttribute){for(let k=0;k<W.locationSize;k++)h(W.location+k,X.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let k=0;k<W.locationSize;k++)g(W.location+k);i.bindBuffer(i.ARRAY_BUFFER,z);for(let k=0;k<W.locationSize;k++)S(W.location+k,O/W.locationSize,G,K,O*j,O/W.locationSize*k*j,J)}}else if(N!==void 0){let K=N[V];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}y()}function R(){F();for(let b in n){let w=n[b];for(let D in w){let H=w[D];for(let C in H){let P=H[C];for(let N in P)f(P[N].object),delete P[N];delete H[C]}}delete n[b]}}function _(b){if(n[b.id]===void 0)return;let w=n[b.id];for(let D in w){let H=w[D];for(let C in H){let P=H[C];for(let N in P)f(P[N].object),delete P[N];delete H[C]}}delete n[b.id]}function d(b){for(let w in n){let D=n[w];for(let H in D){let C=D[H];if(C[b.id]===void 0)continue;let P=C[b.id];for(let N in P)f(P[N].object),delete P[N];delete C[b.id]}}}function M(b){for(let w in n){let D=n[w],H=b.isInstancedMesh===!0?b.id:0,C=D[H];if(C!==void 0){for(let P in C){let N=C[P];for(let V in N)f(N[V].object),delete N[V];delete C[P]}delete D[H],Object.keys(D).length===0&&delete n[w]}}}function F(){x(),a=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:g,disableUnusedAttributes:y}}function yg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _g(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Ln&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let M=d===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==cn&&d!==Mn&&!M&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(et("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:A,maxSamples:R,samples:_}}function Mg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Cn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||n!==0||s;return s=u,n=m.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=f(m,u,0)},this.setState=function(m,u,p){let v=m.clippingPlanes,T=m.clipIntersection,g=m.clipShadows,h=i.get(m);if(!s||v===null||v.length===0||r&&!g)r?f(null):l();else{let y=r?0:n,S=y*4,A=h.clippingState||null;c.value=A,A=f(v,u,S,p);for(let R=0;R!==S;++R)A[R]=t[R];h.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(m,u,p,v){let T=m!==null?m.length:0,g=null;if(T!==0){if(g=c.value,v!==!0||g===null){let h=p+T*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<h)&&(g=new Float32Array(h));for(let S=0,A=p;S!==T;++S,A+=4)a.copy(m[S]).applyMatrix4(y,o),a.normal.toArray(g,A),g[A+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,g}}var tf=256,bg=3,Ag=20,bf=256,Af=16,wg=3,Sg=new te,Tg=new rt,Wo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Sg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,T=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(e.background=c.getClearColor(Tg));let g=new Is(n,s,f);return g.position.copy(o),g.update(c,e),c.autoClear=m,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=v,e.background=T,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tf,zo(e))}_fromTexture(e,t){e.mapping===ri||e.mapping===Si?this._setSize(e.image.length===0?tf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vo(e,!1,!1),n=Math.log2(e)-bg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Eg(),this._integrationMaterial=Rg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-wg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Eg(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function Rg(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function Cg(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function Pg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===xr||p===yr)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let T=new Cr(v.height);return T.fromEquirectangularTexture(i,u),e.set(u,T),u.addEventListener("dispose",l),o(T.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===xr||p===yr,T=p===ri||p===Si;if(v||T){let g=t.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new Wo(i)),g=v?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return v&&y&&y.height>0||T&&y&&c(y)?(n===null&&(n=new Wo(i)),g=v?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,p){return p===xr?u.mapping=ri:p===yr&&(u.mapping=Si),u}function c(u){let p=0,v=6;for(let T=0;T<v;T++)u[T]!==void 0&&p++;return p===v}function l(u){let p=u.target;p.removeEventListener("dispose",l);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Ig(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let T=r.get(v);T&&(e.remove(T),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function f(v){let T=v.attributes;for(let g in T)e.update(T[g],i.ARRAY_BUFFER)}function m(v){let T=v.index,g=v.attributes.position,h=0;if(g===void 0)return;let y=T!==null?T.count:g.count-1,S=g.count>=65535?lr:or,A=new S(Math.ceil(y/3)*6,1),R=A.array;if(T!==null){let d=T.array;h=T.version;for(let M=0,F=0;M<y;M+=3){let x=d[M+0],b=d[M+1],w=d[M+2];R[F++]=x,R[F++]=b,R[F++]=b,R[F++]=w,R[F++]=w,R[F++]=x}}else{h=g.version;for(let d=0,M=0;d<y;d+=3){let F=d+0,x=d+1,b=d+2;R[M++]=F,R[M++]=x,R[M++]=x,R[M++]=b,R[M++]=b,R[M++]=F}}A.version=h;let _=r.get(v);_&&e.remove(_),r.set(v,A)}function u(v){let T=r.get(v);if(T){let g=v.index;g!==null&&T.version<g.version&&m(v)}else m(v);return r.get(v)}function p(){for(let v in s){let T=s[v].deref();T!==void 0&&c(T)}}return{get:l,update:f,getWireframeAttribute:u,dispose:p}}function Dg(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function c(m,u){i.drawElements(n,u,r,m*a),t.update(u,n,1)}function l(m,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,m*a,p),t.update(u,n,p))}function f(m,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,p);let T=0;for(let g=0;g<p;g++)T+=u[g];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bg(i,e,t){let n=new WeakMap,s=new Je;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==m){let F=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;p===!0&&(S=1),v===!0&&(S=2),T===!0&&(S=3);let A=o.attributes.position.count*S,R=1;A>e.maxTextureSize&&(R=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let _=new Float32Array(A*R*4*m),d=new ir(_,A,R,m);d.type=Mn,d.needsUpdate=!0;let M=S*4;for(let x=0;x<m;x++){let b=g[x],w=h[x],D=y[x],H=A*R*4*x;for(let C=0;C<b.count;C++){let P=C*M;p===!0&&(s.fromBufferAttribute(b,C),_[H+P+0]=s.x,_[H+P+1]=s.y,_[H+P+2]=s.z,_[H+P+3]=0),v===!0&&(s.fromBufferAttribute(w,C),_[H+P+4]=s.x,_[H+P+5]=s.y,_[H+P+6]=s.z,_[H+P+7]=0),T===!0&&(s.fromBufferAttribute(D,C),_[H+P+8]=s.x,_[H+P+9]=s.y,_[H+P+10]=s.z,_[H+P+11]=D.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new st(A,R)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let T=0;T<l.length;T++)p+=l[T];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ng(i,e,t,n,s){let r=new WeakMap;function a(l){let f=s.render.frame,m=l.geometry,u=e.get(l,m);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Ug={[cc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[fc]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function Og(i,e,t,n,s,r){let a=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new zt;f.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let m=new Fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new bt(f,m),p=new qa(-1,1,1,-1,0,1),v=null,T=null,g=!1,h,y=null,S=[],A=!1,R=performance.now();this.setSize=function(_,d){a.setSize(_,d),o!==null&&o.setSize(_,d),c!==null&&c.setSize(_,d);for(let M=0;M<S.length;M++){let F=S[M];F.setSize&&F.setSize(_,d)}},this.setEffects=function(_){S=_,A=S.length>0&&S[0].isRenderPass===!0;let d=a.width,M=a.height;S.length>0&&o===null&&(o=new an(d,M,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new an(d,M,{type:In,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&S.some(x=>x.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&l===null&&(l=new si(d,M),r===!0&&(l.format=Wn,l.type=Yi)),a.dispose(),a.depthTexture=F?l:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let x=0;x<S.length;x++){let b=S[x];b.setSize&&b.setSize(d,M),F&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(_,d){if(g||_.toneMapping===Vn&&S.length===0)return!1;if(y=d,d!==null){let M=d.width,F=d.height;(a.width!==M||a.height!==F)&&this.setSize(M,F)}return A===!1&&_.setRenderTarget(a),h=_.toneMapping,_.toneMapping=Vn,!0},this.hasRenderPass=function(){return A},this.end=function(_){_.toneMapping=h,g=!0;let d=performance.now(),M=(d-R)/1e3;R=d;let F=a,x=o;for(let b=0;b<S.length;b++){let w=S[b];w.enabled!==!1&&(w.render(_,x,F,M),w.needsSwap!==!1&&(F=x,x=x===o?c:o))}if(v!==_.outputColorSpace||T!==_.toneMapping){v=_.outputColorSpace,T=_.toneMapping,m.defines={},lt.getTransfer(v)===gt&&(m.defines.SRGB_TRANSFER="");let b=Ug[T];b&&(m.defines[b]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=F.texture,_.setRenderTarget(y),_.render(u,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),m.dispose()}}var wf=new Ot,Sf=new si(1,1),Tf=new fr(1),Ef=new ir,Rf=new Pa,Cf=new hr,nf=[],sf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function Us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yo(i,e){let t=sf[e];t===void 0&&(t=new Int32Array(e),sf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),Bt(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),Bt(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),Bt(t,n)}}function Yg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function qo(i){return i.version===0&&(i.compareFunction=Rc,i.needsUpdate=!0),i}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qo(Sf):r=wf,t.setTexture2D(e||r,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rf,s)}function n1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qo(Tf):r=Cf,t.setTextureCube(e||r,s)}function i1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ef,s)}function s1(i){switch(i){case 5126:return zg;case 35664:return kg;case 35665:return Hg;case 35666:return Gg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return Yg;case 35667:case 35671:return qg;case 35668:case 35672:return Qg;case 35669:case 35673:return Jg;case 5125:return jg;case 36294:return Kg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function r1(i,e){i.uniform1fv(this.addr,e)}function a1(i,e){let t=Us(e,this.size,2);i.uniform2fv(this.addr,t)}function o1(i,e){let t=Us(e,this.size,3);i.uniform3fv(this.addr,t)}function l1(i,e){let t=Us(e,this.size,4);i.uniform4fv(this.addr,t)}function c1(i,e){let t=Us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h1(i,e){let t=Us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u1(i,e){let t=Us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f1(i,e){i.uniform1iv(this.addr,e)}function d1(i,e){i.uniform2iv(this.addr,e)}function p1(i,e){i.uniform3iv(this.addr,e)}function m1(i,e){i.uniform4iv(this.addr,e)}function g1(i,e){i.uniform1uiv(this.addr,e)}function v1(i,e){i.uniform2uiv(this.addr,e)}function x1(i,e){i.uniform3uiv(this.addr,e)}function y1(i,e){i.uniform4uiv(this.addr,e)}function _1(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qo(Sf):a=wf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function M1(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rf,r[a])}function b1(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qo(Tf):a=Cf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function A1(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ef,r[a])}function w1(i){switch(i){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return v1;case 36295:return x1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return A1}}var Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s1(t.type)}},Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w1(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function lf(i,e){i.seq.push(e),i.map[e.id]=e}function S1(i,e,t){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),a=Gc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){lf(t,l===void 0?new Xc(o,i,e):new Yc(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new qc(o),lf(t,m)),t=m}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);S1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function cf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T1=37297,E1=0;function R1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var hf=new tt;function C1(i){lt._getMatrix(hf,lt.workingColorSpace,i);let e=`mat3( ${hf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case er:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+R1(i.getShaderSource(e),o)}else return r}function P1(i,e){let t=C1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I1={[cc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[fc]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[dc]:"Custom"};function L1(i,e){let t=I1[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ho=new te;function D1(){lt.getLuminanceCoefficients(Ho);let i=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function B1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rr(i){return i!==""}function ff(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(U1,O1)}function O1(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qc(t)}var z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(i){return i.replace(z1,k1)}function k1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var H1={[vr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function G1(i){return H1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V1={[Si]:"ENVMAP_MODE_REFRACTION"};function W1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X1={[lc]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function Y1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X1[i.combine]||"ENVMAP_BLENDING_NONE"}function q1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=G1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=W1(t),m=Y1(t),u=F1(t),p=B1(r),v=s.createProgram(),T,g,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Rr).join(`
`),T.length>0&&(T+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(T=[mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Vn?L1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,P1("linearToOutputTexel",t.outputColorSpace),D1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Qc(a),a=ff(a,t),a=df(a,t),o=Qc(o),o=ff(o,t),o=df(o,t),a=pf(a),o=pf(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,g=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=h+T+a,S=h+g+o,A=cf(s,s.VERTEX_SHADER,y),R=cf(s,s.FRAGMENT_SHADER,S);s.attachShader(v,A),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function _(x){if(i.debug.checkShaderErrors){let b=s.getProgramInfoLog(v)||"",w=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(R)||"",H=b.trim(),C=w.trim(),P=D.trim(),N=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,R);else{let W=uf(s,A,"vertex"),X=uf(s,R,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+H+`
`+W+`
`+X)}else H!==""?et("WebGLProgram: Program Info Log:",H):(C===""||P==="")&&(V=!1);V&&(x.diagnostics={runnable:N,programLog:H,vertexShader:{log:C,prefix:T},fragmentShader:{log:P,prefix:g}})}s.deleteShader(A),s.deleteShader(R),d=new Bs(s,v),M=N1(s,v)}let d;this.getUniforms=function(){return d===void 0&&_(this),d};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(v,T1)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}var Q1=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jc(e),t.set(e,n)),n}},jc=class{constructor(e){this.id=Q1++,this.code=e,this.usedTimes=0}};function J1(i){return i===Ti||i===wr||i===Sr}function j1(i,e,t,n,s,r){let a=new sr,o=new Jc,c=new Set,l=[],f=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return c.add(d),d===0?"uv":`uv${d}`}function v(d,M,F,x,b,w){let D=x.fog,H=b.geometry,C=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?x.environment:null,P=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,N=e.get(d.envMap||C,P),V=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&et("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let X=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,K=X!==void 0?X.length:0,O=0;H.morphAttributes.position!==void 0&&(O=1),H.morphAttributes.normal!==void 0&&(O=2),H.morphAttributes.color!==void 0&&(O=3);let L,z,G,j;if(V){let Ue=Yn[V];L=Ue.vertexShader,z=Ue.fragmentShader}else{L=d.vertexShader,z=d.fragmentShader;let Ue=o.getVertexShaderStage(d),Ve=o.getFragmentShaderStage(d);o.update(d,Ue,Ve),G=Ue.id,j=Ve.id}let J=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),Z=b.isInstancedMesh===!0,ie=b.isBatchedMesh===!0,re=!!d.map,Y=!!d.matcap,se=!!N,q=se&&N.isPMREMTexture===!0,ee=!!d.aoMap,ue=!!d.lightMap,_e=!!d.bumpMap&&d.wireframe===!1,he=!!d.normalMap,Ae=!!d.displacementMap,Me=!!d.emissiveMap,we=!!d.metalnessMap,Ge=!!d.roughnessMap,le=d.anisotropy>0,B=d.clearcoat>0,xe=d.diffuseRoughness>0,Se=d.dispersion>0,Ie=d.retroreflectivity>0,me=d.iridescence>0,je=d.sheen>0,Be=d.transmission>0,Te=le&&!!d.anisotropyMap,U=B&&!!d.clearcoatMap,E=B&&!!d.clearcoatNormalMap,ne=B&&!!d.clearcoatRoughnessMap,ve=xe&&!!d.diffuseRoughnessMap,fe=me&&!!d.iridescenceMap,Ee=me&&!!d.iridescenceThicknessMap,Ce=je&&!!d.sheenColorMap,de=je&&!!d.sheenRoughnessMap,ge=!!d.specularMap,Pe=!!d.specularColorMap,ke=!!d.specularIntensityMap,Q=Be&&!!d.transmissionMap,pe=Be&&!!d.thicknessMap,be=!!d.gradientMap,Re=!!d.alphaMap,Fe=d.alphaTest>0,Ne=!!d.alphaHash,Ze=!!d.extensions,ye=Vn;d.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ye=i.toneMapping);let nt=q?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ye={shaderID:V,shaderType:d.type,shaderName:d.name,vertexShader:L,fragmentShader:z,defines:d.defines,customVertexShaderID:G,customFragmentShaderID:j,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ie,batchingColor:ie&&b._colorsTexture!==null,instancing:Z,instancingColor:Z&&b.instanceColor!==null,instancingMorph:Z&&b.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:re,matcap:Y,envMap:se,envMapMode:se&&N.mapping,envMapPMREM:q,envMapMaxLod:q?nt.length-1:null,envMapSize:q?nt[0].width:null,aoMap:ee,lightMap:ue,bumpMap:_e,normalMap:he,displacementMap:Ae,emissiveMap:Me,normalMapObjectSpace:he&&d.normalMapType===Nu,normalMapTangentSpace:he&&d.normalMapType===Sc,packedNormalMap:he&&d.normalMapType===Sc&&J1(d.normalMap.format),metalnessMap:we,roughnessMap:Ge,anisotropy:le,anisotropyMap:Te,clearcoat:B,clearcoatMap:U,clearcoatNormalMap:E,clearcoatRoughnessMap:ne,diffuseRoughness:xe,diffuseRoughnessMap:ve,dispersion:Se,retroreflection:Ie,iridescence:me,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:je,sheenColorMap:Ce,sheenRoughnessMap:de,specularMap:ge,specularColorMap:Pe,specularIntensityMap:ke,transmission:Be,transmissionMap:Q,thicknessMap:pe,gradientMap:be,opaque:d.transparent===!1&&d.blending===Ds&&d.alphaToCoverage===!1,alphaMap:Re,alphaTest:Fe,alphaHash:Ne,combine:d.combine,mapUv:re&&p(d.map.channel),aoMapUv:ee&&p(d.aoMap.channel),lightMapUv:ue&&p(d.lightMap.channel),bumpMapUv:_e&&p(d.bumpMap.channel),normalMapUv:he&&p(d.normalMap.channel),displacementMapUv:Ae&&p(d.displacementMap.channel),emissiveMapUv:Me&&p(d.emissiveMap.channel),metalnessMapUv:we&&p(d.metalnessMap.channel),roughnessMapUv:Ge&&p(d.roughnessMap.channel),anisotropyMapUv:Te&&p(d.anisotropyMap.channel),clearcoatMapUv:U&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(d.sheenRoughnessMap.channel),specularMapUv:ge&&p(d.specularMap.channel),specularColorMapUv:Pe&&p(d.specularColorMap.channel),specularIntensityMapUv:ke&&p(d.specularIntensityMap.channel),transmissionMapUv:Q&&p(d.transmissionMap.channel),thicknessMapUv:pe&&p(d.thicknessMap.channel),alphaMapUv:Re&&p(d.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(he||le),vertexNormals:!!H.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!H.attributes.uv&&(re||Re),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||H.attributes.normal===void 0&&he===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:k,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:O,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:re&&d.map.isVideoTexture===!0&&lt.getTransfer(d.map.colorSpace)===gt,decodeVideoTextureEmissive:Me&&d.emissiveMap.isVideoTexture===!0&&lt.getTransfer(d.emissiveMap.colorSpace)===gt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Et,flipSided:d.side===Tt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ze&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&d.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function T(d){let M=[];if(d.shaderID?M.push(d.shaderID):(M.push(d.customVertexShaderID),M.push(d.customFragmentShaderID)),d.defines!==void 0)for(let F in d.defines)M.push(F),M.push(d.defines[F]);return d.isRawShaderMaterial===!1&&(g(M,d),h(M,d)),M.push(d.customProgramCacheKey),M.join()}function g(d,M){d.push(M.precision),d.push(M.outputColorSpace),d.push(M.envMapMode),d.push(M.envMapPMREM),d.push(M.envMapMaxLod),d.push(M.envMapSize),d.push(M.mapUv),d.push(M.alphaMapUv),d.push(M.lightMapUv),d.push(M.aoMapUv),d.push(M.bumpMapUv),d.push(M.normalMapUv),d.push(M.displacementMapUv),d.push(M.emissiveMapUv),d.push(M.metalnessMapUv),d.push(M.roughnessMapUv),d.push(M.anisotropyMapUv),d.push(M.clearcoatMapUv),d.push(M.clearcoatNormalMapUv),d.push(M.clearcoatRoughnessMapUv),d.push(M.diffuseRoughnessMapUv),d.push(M.iridescenceMapUv),d.push(M.iridescenceThicknessMapUv),d.push(M.sheenColorMapUv),d.push(M.sheenRoughnessMapUv),d.push(M.specularMapUv),d.push(M.specularColorMapUv),d.push(M.specularIntensityMapUv),d.push(M.transmissionMapUv),d.push(M.thicknessMapUv),d.push(M.combine),d.push(M.fogExp2),d.push(M.sizeAttenuation),d.push(M.morphTargetsCount),d.push(M.numSunLights),d.push(M.numDirLights),d.push(M.numPointLights),d.push(M.numSpotLights),d.push(M.numSpotLightMaps),d.push(M.numHemiLights),d.push(M.numRectAreaLights),d.push(M.numSunLightShadows),d.push(M.numDirLightShadows),d.push(M.numPointLightShadows),d.push(M.numSpotLightShadows),d.push(M.numSpotLightShadowsWithMaps),d.push(M.numLightProbeGrids),d.push(M.shadowMapType),d.push(M.toneMapping),d.push(M.numClippingPlanes),d.push(M.numClipIntersection),d.push(M.depthPacking)}function h(d,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let M=u[d.type],F;if(M){let x=Yn[M];F=Ju.clone(x.uniforms)}else F=d.uniforms;return F}function S(d,M){let F=f.get(M);return F!==void 0?++F.usedTimes:(F=new q1(i,M,d,s),l.push(F),f.set(M,F)),F}function A(d){if(--d.usedTimes===0){let M=l.indexOf(d);l[M]=l[l.length-1],l.pop(),f.delete(d.cacheKey),d.destroy()}}function R(d){o.remove(d)}function _(){o.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:y,acquireProgram:S,releaseProgram:A,releaseShaderCache:R,programs:l,dispose:_}}function K1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,T,g,h){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:T,renderOrder:u.renderOrder,z:g,group:h},i[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=v,y.materialVariant=a(u),y.groupOrder=T,y.renderOrder=u.renderOrder,y.z=g,y.group=h),e++,y}function c(u,p,v,T,g,h,y){y.reversedDepth===!0&&(g=-g);let S=o(u,p,v,T,g,h);v.transmission>0?n.push(S):v.transparent===!0?s.push(S):t.push(S)}function l(u,p,v,T,g,h){let y=o(u,p,v,T,g,h);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function f(u,p){t.length>1&&t.sort(u||Z1),n.length>1&&n.sort(p||gf),s.length>1&&s.sort(p||gf)}function m(){for(let u=e,p=i.length;u<p;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:m,sort:f}}function $1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vf,i.set(n,[a])):s>=r.length?(a=new vf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new te,color:new rt};break;case"SpotLight":t={position:new te,direction:new te,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new te,halfWidth:new te,halfHeight:new te};break}return i[e.id]=t,t}}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nv=0;function iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sv(i){let e=new ev,t=tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new te,r=new vt,a=new vt;function o(l){let f=0,m=0,u=0,p=0,v=0,T=0,g=0,h=0,y=0,S=0,A=0,R=0,_=0,d=0,M=0,F=0;l.sort(iv);for(let b=0,w=l.length;b<w;b++){let D=l[b],H=D.color,C=D.intensity,P=D.distance,N=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ti?N=D.shadow.map.texture:N=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=H.r*C,m+=H.g*C,u+=H.b*C;else if(D.isSunLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,X=t.get(D);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[v]=X,n.sunShadowMap[v]=N;let K=W.getViewportCount();for(let O=0;O<K;O++)n.sunShadowMatrix[T+O]=W.getMatrix(O),n.sunShadowCascade[T+O]=W._cascadeData[O];T+=K,v++}n.sun[p]=V,p++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,X=t.get(D);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,n.directionalShadow[g]=X,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=D.shadow.matrix,R++}n.directional[g]=V,g++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(H).multiplyScalar(C),V.distance=P,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[y]=V;let W=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,W.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[y]=W.matrix,D.castShadow){let X=t.get(D);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=N,d++}y++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(H).multiplyScalar(C),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=V,S++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let W=D.shadow,X=t.get(D);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,n.pointShadow[h]=X,n.pointShadowMap[h]=N,n.pointShadowMatrix[h]=D.shadow.matrix,_++}n.point[h]=V,h++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(C),V.groundColor.copy(D.groundColor).multiplyScalar(C),n.hemi[A]=V,A++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=u;let x=n.hash;(x.sunLength!==p||x.directionalLength!==g||x.pointLength!==h||x.spotLength!==y||x.rectAreaLength!==S||x.hemiLength!==A||x.numSunShadows!==v||x.numDirectionalShadows!==R||x.numPointShadows!==_||x.numSpotShadows!==d||x.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=h,n.hemi.length=A,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,x.sunLength=p,x.directionalLength=g,x.pointLength=h,x.spotLength=y,x.rectAreaLength=S,x.hemiLength=A,x.numSunShadows=v,x.numDirectionalShadows=R,x.numPointShadows=_,x.numSpotShadows=d,x.numSpotMaps=M,n.version=nv++)}function c(l,f){let m=0,u=0,p=0,v=0,T=0,g=0,h=f.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let A=l[y];if(A.isSunLight){let R=n.sun[m];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(h),m++}else if(A.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),u++}else if(A.isSpotLight){let R=n.spot[v];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),v++}else if(A.isRectAreaLight){let R=n.rectArea[T];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(h),a.identity(),r.copy(A.matrixWorld),r.premultiply(h),a.extractRotation(r),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),T++}else if(A.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(h),p++}else if(A.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(h),g++}}}return{setup:o,setupView:c,state:n}}function xf(i){let e=new sv(i),t=[],n=[],s=[];function r(m){f.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function c(){e.setup(t),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function l(m){e.setupView(t,m)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function rv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xf(i),e.set(s,[o])):r>=a.length?(o=new xf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ov=`uniform sampler2D shadow_pass;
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
}`,lv=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],cv=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],yf=new vt,Er=new te,Vc=new te;function hv(i,e,t){let n=new Gi,s=new st,r=new st,a=new Je,o=new Ba,c=new Na,l={},f=t.maxTextureSize,m={[wi]:Tt,[Tt]:wi,[Et]:Et},u=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:av,fragmentShader:ov}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new zt;v.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new bt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let h=this.type;this.render=function(_,d,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===xu&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let F=i.getRenderTarget(),x=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Wi),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let D=h!==this.type;D&&d.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(C=>C.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,C=_.length;H<C;H++){let P=_[H],N=P.shadow;if(N===void 0){et("WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let V=N.getFrameExtents();s.multiply(V),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/V.y),s.y=r.y*V.y,N.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=W,N.map===null||D===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ls){if(P.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new an(s.x,s.y,{format:Ti,type:In,minFilter:qt,magFilter:qt,generateMipmaps:!1}),N.map.texture.name=P.name+".shadowMap",N.map.depthTexture=new si(s.x,s.y,Mn),N.map.depthTexture.name=P.name+".shadowMapDepth",N.map.depthTexture.format=Hn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=St,N.map.depthTexture.magFilter=St}else P.isPointLight?(N.map=new Cr(s.x),N.map.depthTexture=new fr(s.x,Pn)):(N.map=new an(s.x,s.y),N.map.depthTexture=new si(s.x,s.y,Pn)),N.map.depthTexture.name=P.name+".shadowMap",N.map.depthTexture.format=Hn,this.type===vr?(N.map.depthTexture.compareFunction=W?Ec:Tc,N.map.depthTexture.minFilter=qt,N.map.depthTexture.magFilter=qt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=St,N.map.depthTexture.magFilter=St);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let X=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();P.isPointLight!==!0&&N.updateMatrices(P,M);let K=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let O=0;O<X;O++){let L=N.getCamera(O);if(P.isPointLight){let z=N.camera,G=N.matrix,j=P.distance||z.far;j!==z.far&&(z.far=j,z.updateProjectionMatrix()),Er.setFromMatrixPosition(P.matrixWorld),z.position.copy(Er),Vc.copy(z.position),Vc.add(lv[O]),z.up.copy(cv[O]),z.lookAt(Vc),z.updateMatrixWorld(),G.makeTranslation(-Er.x,-Er.y,-Er.z),yf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),N._frustum.setFromProjectionMatrix(yf,z.coordinateSystem,z.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,O),i.clear();else{O===0&&(i.setRenderTarget(N.map),i.clear());let z=N.getViewport(O);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),w.viewport(a)}n=N.getFrustum(O),A(d,M,L,P,K,this.type)}N.isPointLightShadow!==!0&&this.type===Ls&&y(N,M),N.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(F,x,b)};function y(_,d){let M=e.update(T);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new an(s.x,s.y,{format:Ti,type:In}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(d,null,M,u,T,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(d,null,M,p,T,null)}function S(_,d,M,F){let x=null,b=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(b!==void 0)x=b;else if(x=M.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let w=x.uuid,D=d.uuid,H=l[w];H===void 0&&(H={},l[w]=H);let C=H[D];C===void 0&&(C=x.clone(),H[D]=C,d.addEventListener("dispose",R)),x=C}if(x.visible=d.visible,x.wireframe=d.wireframe,F===Ls?x.side=d.shadowSide!==null?d.shadowSide:d.side:x.side=d.shadowSide!==null?d.shadowSide:m[d.side],x.alphaMap=d.alphaMap,x.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,x.map=d.map,x.clipShadows=d.clipShadows,x.clippingPlanes=d.clippingPlanes,x.clipIntersection=d.clipIntersection,x.displacementMap=d.displacementMap,x.displacementScale=d.displacementScale,x.displacementBias=d.displacementBias,x.wireframeLinewidth=d.wireframeLinewidth,x.linewidth=d.linewidth,M.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let w=i.properties.get(x);w.light=M}return x}function A(_,d,M,F,x,b){if(_.visible===!1)return;if(_.layers.test(x)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===Ls)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let H=e.update(_),C=_.material;if(Array.isArray(C)){let P=H.groups;for(let N=0,V=P.length;N<V;N++){let W=P[N],X=C[W.materialIndex];if(X&&X.visible){let K=S(_,X,F,b);_.onBeforeShadow(i,_,d,M,H,K,W),i.renderBufferDirect(M,null,H,K,_,W),_.onAfterShadow(i,_,d,M,H,K,W)}}}else if(C.visible){let P=S(_,C,F,b);_.onBeforeShadow(i,_,d,M,H,P,null),i.renderBufferDirect(M,null,H,P,_,null),_.onAfterShadow(i,_,d,M,H,P,null)}}let D=_.children;for(let H=0,C=D.length;H<C;H++)A(D[H],d,M,F,x,b)}function R(_){_.target.removeEventListener("dispose",R);for(let M in l){let F=l[M],x=_.target.uuid;x in F&&(F[x].dispose(),delete F[x])}}}function uv(i,e){function t(){let Q=!1,pe=new Je,be=null,Re=new Je(0,0,0,0);return{setMask:function(Fe){be!==Fe&&!Q&&(i.colorMask(Fe,Fe,Fe,Fe),be=Fe)},setLocked:function(Fe){Q=Fe},setClear:function(Fe,Ne,Ze,ye,nt){nt===!0&&(Fe*=ye,Ne*=ye,Ze*=ye),pe.set(Fe,Ne,Ze,ye),Re.equals(pe)===!1&&(i.clearColor(Fe,Ne,Ze,ye),Re.copy(pe))},reset:function(){Q=!1,be=null,Re.set(-1,0,0,0)}}}function n(){let Q=!1,pe=!1,be=null,Re=null,Fe=null;return{setReversed:function(Ne){if(pe!==Ne){let Ze=e.get("EXT_clip_control");Ne?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),pe=Ne;let ye=Fe;Fe=null,this.setClear(ye)}},getReversed:function(){return pe},setTest:function(Ne){Ne?k(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Ne){be!==Ne&&!Q&&(i.depthMask(Ne),be=Ne)},setFunc:function(Ne){if(pe&&(Ne=qu[Ne]),Re!==Ne){switch(Ne){case ya:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case As:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case ws:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ne}},setLocked:function(Ne){Q=Ne},setClear:function(Ne){Fe!==Ne&&(Fe=Ne,pe&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){Q=!1,be=null,Re=null,Fe=null,pe=!1}}}function s(){let Q=!1,pe=null,be=null,Re=null,Fe=null,Ne=null,Ze=null,ye=null,nt=null;return{setTest:function(Ye){Q||(Ye?k(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Ye){pe!==Ye&&!Q&&(i.stencilMask(Ye),pe=Ye)},setFunc:function(Ye,Ue,Ve){(be!==Ye||Re!==Ue||Fe!==Ve)&&(i.stencilFunc(Ye,Ue,Ve),be=Ye,Re=Ue,Fe=Ve)},setOp:function(Ye,Ue,Ve){(Ne!==Ye||Ze!==Ue||ye!==Ve)&&(i.stencilOp(Ye,Ue,Ve),Ne=Ye,Ze=Ue,ye=Ve)},setLocked:function(Ye){Q=Ye},setClear:function(Ye){nt!==Ye&&(i.clearStencil(Ye),nt=Ye)},reset:function(){Q=!1,pe=null,be=null,Re=null,Fe=null,Ne=null,Ze=null,ye=null,nt=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,f={},m={},u={},p=new WeakMap,v=[],T=null,g=!1,h=null,y=null,S=null,A=null,R=null,_=null,d=null,M=new rt(0,0,0),F=0,x=!1,b=null,w=null,D=null,H=null,C=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=V>=1):W.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=V>=2);let X=null,K={},O=i.getParameter(i.SCISSOR_BOX),L=i.getParameter(i.VIEWPORT),z=new Je().fromArray(O),G=new Je().fromArray(L);function j(Q,pe,be,Re){let Fe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(Q,Ne),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<be;Ze++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(pe+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ne}let J={};J[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(i.DEPTH_TEST),a.setFunc(bs),he(!1),Ae(nc),k(i.CULL_FACE),ue(Wi);function k(Q){f[Q]!==!0&&(i.enable(Q),f[Q]=!0)}function Z(Q){f[Q]!==!1&&(i.disable(Q),f[Q]=!1)}function ie(Q,pe){return Q===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pe&&u[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),u[i.DRAW_FRAMEBUFFER]=pe,u[i.READ_FRAMEBUFFER]=pe,!0):u[Q]===pe?!1:(i.bindFramebuffer(Q,pe),u[Q]=pe,!0)}function re(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),u[Q]||null}function Y(Q,pe){let be=v,Re=!1;if(Q){be=p.get(pe),be===void 0&&(be=[],p.set(pe,be));let Fe=Q.textures;if(be.length!==Fe.length||be[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,Ze=Fe.length;Ne<Ze;Ne++)be[Ne]=i.COLOR_ATTACHMENT0+Ne;be.length=Fe.length,Re=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Re=!0);Re&&i.drawBuffers(be)}function se(Q){return T!==Q?(i.useProgram(Q),T=Q,!0):!1}let q={[Xi]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};q[Mu]=i.MIN,q[bu]=i.MAX;let ee={[Ka]:i.ZERO,[Za]:i.ONE,[Au]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[$a]:i.DST_ALPHA,[wu]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[eo]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(Q,pe,be,Re,Fe,Ne,Ze,ye,nt,Ye){if(Q===Wi){g===!0&&(Z(i.BLEND),g=!1);return}if(g===!1&&(k(i.BLEND),g=!0),Q!==ja){if(Q!==h||Ye!==x){if((y!==Xi||R!==Xi)&&(i.blendEquation(i.FUNC_ADD),y=Xi,R=Xi),Ye)switch(Q){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",Q);break}S=null,A=null,_=null,d=null,M.set(0,0,0),F=0,h=Q,x=Ye}return}Fe=Fe||pe,Ne=Ne||be,Ze=Ze||Re,(pe!==y||Fe!==R)&&(i.blendEquationSeparate(q[pe],q[Fe]),y=pe,R=Fe),(be!==S||Re!==A||Ne!==_||Ze!==d)&&(i.blendFuncSeparate(ee[be],ee[Re],ee[Ne],ee[Ze]),S=be,A=Re,_=Ne,d=Ze),(ye.equals(M)===!1||nt!==F)&&(i.blendColor(ye.r,ye.g,ye.b,nt),M.copy(ye),F=nt),h=Q,x=!1}function _e(Q,pe){Q.side===Et?Z(i.CULL_FACE):k(i.CULL_FACE);let be=Q.side===Tt;pe&&(be=!be),he(be),Q.blending===Ds&&Q.transparent===!1?ue(Wi):ue(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),a.setFunc(Q.depthFunc),a.setTest(Q.depthTest),a.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Re=Q.stencilWrite;o.setTest(Re),Re&&(o.setMask(Q.stencilWriteMask),o.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),o.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),we(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(Q){b!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),b=Q)}function Ae(Q){Q!==gu?(k(i.CULL_FACE),Q!==w&&(Q===nc?i.cullFace(i.BACK):Q===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),w=Q}function Me(Q){Q!==D&&(N&&i.lineWidth(Q),D=Q)}function we(Q,pe,be){Q?(k(i.POLYGON_OFFSET_FILL),(H!==pe||C!==be)&&(H=pe,C=be,a.getReversed()&&(pe=-pe,be=-be),i.polygonOffset(pe,be))):Z(i.POLYGON_OFFSET_FILL)}function Ge(Q){Q?k(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function le(Q){Q===void 0&&(Q=i.TEXTURE0+P-1),X!==Q&&(i.activeTexture(Q),X=Q)}function B(Q,pe,be){be===void 0&&(X===null?be=i.TEXTURE0+P-1:be=X);let Re=K[be];Re===void 0&&(Re={type:void 0,texture:void 0},K[be]=Re),(Re.type!==Q||Re.texture!==pe)&&(X!==be&&(i.activeTexture(be),X=be),i.bindTexture(Q,pe||J[Q]),Re.type=Q,Re.texture=pe)}function xe(){let Q=K[X];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function me(){try{i.texSubImage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function je(){try{i.texSubImage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function U(){try{i.texStorage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function E(){try{i.texStorage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function ne(){try{i.texImage2D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function ve(){try{i.texImage3D(...arguments)}catch(Q){$e("WebGLState:",Q)}}function fe(Q){return m[Q]!==void 0?m[Q]:i.getParameter(Q)}function Ee(Q,pe){m[Q]!==pe&&(i.pixelStorei(Q,pe),m[Q]=pe)}function Ce(Q){z.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),z.copy(Q))}function de(Q){G.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),G.copy(Q))}function ge(Q,pe){let be=l.get(pe);be===void 0&&(be=new WeakMap,l.set(pe,be));let Re=be.get(Q);Re===void 0&&(Re=i.getUniformBlockIndex(pe,Q.name),i.uniformBlockBinding(pe,Re,Re),be.set(Q,Re))}function Pe(Q,pe,be){let Fe=l.get(pe).get(Q);c[Fe]!==be&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,be),c[Fe]=be)}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},X=null,K={},u={},c={},p=new WeakMap,v=[],T=null,g=!1,h=null,y=null,S=null,A=null,R=null,_=null,d=null,M=new rt(0,0,0),F=0,x=!1,b=null,w=null,D=null,H=null,C=null,z.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:Z,bindFramebuffer:ie,getBoundFramebuffer:re,drawBuffers:Y,useProgram:se,setBlending:ue,setMaterial:_e,setFlipSided:he,setCullFace:Ae,setLineWidth:Me,setPolygonOffset:we,setScissorTest:Ge,activeTexture:le,bindTexture:B,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ie,texImage2D:ne,texImage3D:ve,pixelStorei:Ee,getParameter:fe,updateUBOMapping:ge,uniformBlockBinding:Pe,texStorage2D:U,texStorage3D:E,texSubImage2D:me,texSubImage3D:je,compressedTexSubImage2D:Be,compressedTexSubImage3D:Te,scissor:Ce,viewport:de,reset:ke}}function fv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,f=new WeakMap,m=new Set,u,p=new WeakMap,v=new Set,T=new FinalizationRegistry(U=>v.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(U,E){return g?new OffscreenCanvas(U,E):nr("canvas")}function y(U,E,ne){let ve=1,fe=Te(U);if((fe.width>ne||fe.height>ne)&&(ve=ne/Math.max(fe.width,fe.height)),ve<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ee=Math.floor(ve*fe.width),Ce=Math.floor(ve*fe.height);u===void 0&&(u=h(Ee,Ce));let de=E?h(Ee,Ce):u;return de.width=Ee,de.height=Ce,de.getContext("2d").drawImage(U,0,0,Ee,Ce),et("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ee+"x"+Ce+")."),de}else return"data"in U&&et("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),U;return U}function S(U){return U.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function A(U){i.generateMipmap(U)}function R(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,E,ne,ve,fe,Ee=!1){if(U!==null){if(i[U]!==void 0)return i[U];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ce;ve&&(Ce=e.get("EXT_texture_norm16"),Ce||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=E;if(E===i.RED&&(ne===i.FLOAT&&(de=i.R32F),ne===i.HALF_FLOAT&&(de=i.R16F),ne===i.UNSIGNED_BYTE&&(de=i.R8),ne===i.UNSIGNED_SHORT&&Ce&&(de=Ce.R16_EXT),ne===i.SHORT&&Ce&&(de=Ce.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.R8UI),ne===i.UNSIGNED_SHORT&&(de=i.R16UI),ne===i.UNSIGNED_INT&&(de=i.R32UI),ne===i.BYTE&&(de=i.R8I),ne===i.SHORT&&(de=i.R16I),ne===i.INT&&(de=i.R32I)),E===i.RG&&(ne===i.FLOAT&&(de=i.RG32F),ne===i.HALF_FLOAT&&(de=i.RG16F),ne===i.UNSIGNED_BYTE&&(de=i.RG8),ne===i.UNSIGNED_SHORT&&Ce&&(de=Ce.RG16_EXT),ne===i.SHORT&&Ce&&(de=Ce.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RG8UI),ne===i.UNSIGNED_SHORT&&(de=i.RG16UI),ne===i.UNSIGNED_INT&&(de=i.RG32UI),ne===i.BYTE&&(de=i.RG8I),ne===i.SHORT&&(de=i.RG16I),ne===i.INT&&(de=i.RG32I)),E===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(de=i.RGB16UI),ne===i.UNSIGNED_INT&&(de=i.RGB32UI),ne===i.BYTE&&(de=i.RGB8I),ne===i.SHORT&&(de=i.RGB16I),ne===i.INT&&(de=i.RGB32I)),E===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),ne===i.UNSIGNED_INT&&(de=i.RGBA32UI),ne===i.BYTE&&(de=i.RGBA8I),ne===i.SHORT&&(de=i.RGBA16I),ne===i.INT&&(de=i.RGBA32I)),E===i.RGB&&(ne===i.UNSIGNED_SHORT&&Ce&&(de=Ce.RGB16_EXT),ne===i.SHORT&&Ce&&(de=Ce.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),E===i.RGBA){let ge=Ee?er:lt.getTransfer(fe);ne===i.FLOAT&&(de=i.RGBA32F),ne===i.HALF_FLOAT&&(de=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(de=ge===gt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Ce&&(de=Ce.RGBA16_EXT),ne===i.SHORT&&Ce&&(de=Ce.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function d(U,E){let ne;return U?E===null||E===Pn||E===Yi?ne=i.DEPTH24_STENCIL8:E===Mn?ne=i.DEPTH32F_STENCIL8:E===Fs&&(ne=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pn||E===Yi?ne=i.DEPTH_COMPONENT24:E===Mn?ne=i.DEPTH_COMPONENT32F:E===Fs&&(ne=i.DEPTH_COMPONENT16),ne}function M(U,E){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==St&&U.minFilter!==qt?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function F(U){let E=new WeakRef(U);n.get(U).__ref=E,v.add(E),T.register(U,E,E)}function x(U){let E=n.get(U).__ref;E!==void 0&&(v.delete(E),T.unregister(E))}function b(U){D(U.target)}function w(U){H(U.target)}function D(U){U.removeEventListener("dispose",b),x(U),P(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&m.delete(U)}function H(U){U.removeEventListener("dispose",w),x(U),V(U)}function C(){for(let U of v){let E=U.deref();E!==void 0&&(E.isRenderTarget===!0?H(E):D(E))}v.clear(),m.clear()}function P(U){let E=n.get(U);if(E.__webglInit===void 0)return;let ne=U.source,ve=p.get(ne);if(ve){let fe=ve[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&N(U),Object.keys(ve).length===0&&p.delete(ne)}n.remove(U)}function N(U){let E=n.get(U);i.deleteTexture(E.__webglTexture);let ne=U.source,ve=p.get(ne);delete ve[E.__cacheKey],a.memory.textures--}function V(U){let E=n.get(U);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ne=U.depthTexture;if(ne&&ne.renderTarget===U&&D(ne),U.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(E.__webglFramebuffer[fe]))for(let Ee=0;Ee<E.__webglFramebuffer[fe].length;Ee++)i.deleteFramebuffer(E.__webglFramebuffer[fe][Ee]);else i.deleteFramebuffer(E.__webglFramebuffer[fe]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[fe])}else{if(Array.isArray(E.__webglFramebuffer))for(let fe=0;fe<E.__webglFramebuffer.length;fe++)i.deleteFramebuffer(E.__webglFramebuffer[fe]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let fe=0;fe<E.__webglColorRenderbuffer.length;fe++)E.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[fe]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ve=U.textures;for(let fe=0,Ee=ve.length;fe<Ee;fe++){let Ce=n.get(ve[fe]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(ve[fe])}n.remove(U)}let W=0;function X(){W=0}function K(){return W}function O(U){W=U}function L(){let U=W;return U>=s.maxTextures&&et("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,U}function z(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.mipmapsAutoUpdate),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function G(U,E){let ne=n.get(U);if(U.isVideoTexture&&je(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ne.__version!==U.version){let ve=U.image;if(ve===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(ne,U,E);return}}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+E)}function j(U,E){let ne=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){ue(ne,U,E);return}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+E)}function J(U,E){let ne=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){ue(ne,U,E);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+E)}function k(U,E){let ne=n.get(U);if(U.version>0&&ne.__version!==U.version){_e(ne,U,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+E)}let Z={[wa]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},ie={[St]:i.NEAREST,[to]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Fu]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},re={[Ou]:i.NEVER,[Rc]:i.ALWAYS,[zu]:i.LESS,[Tc]:i.LEQUAL,[ku]:i.EQUAL,[Ec]:i.GEQUAL,[Hu]:i.GREATER,[Gu]:i.NOTEQUAL};function Y(U,E){let ne=E.magFilter,ve=E.minFilter;if(E.type===Mn&&E.format!==Hn&&E.format!==Wn&&e.has("OES_texture_float_linear")===!1&&((ne!==St||ve!==St&&ve!==to)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=St,ve=ve!==St&&ve!==qt&&E.mipmaps.length>0?to:St),i.texParameteri(U,i.TEXTURE_WRAP_S,Z[E.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Z[E.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Z[E.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ie[ne]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ie[ve]),E.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,re[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===St||E.minFilter!==vc&&E.minFilter!==ai||E.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function se(U,E){let ne=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",b),F(E));let ve=E.source,fe=p.get(ve);fe===void 0&&(fe={},p.set(ve,fe));let Ee=z(E);if(Ee!==U.__cacheKey){fe[Ee]===void 0&&(fe[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),fe[Ee].usedTimes++;let Ce=fe[U.__cacheKey];Ce!==void 0&&(fe[U.__cacheKey].usedTimes--,Ce.usedTimes===0&&N(E)),U.__cacheKey=Ee,U.__webglTexture=fe[Ee].texture}return ne}function q(U,E,ne){return Math.floor(Math.floor(U/ne)/E)}function ee(U,E,ne,ve){let Ee=U.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ne,ve,E.data);else{Ee.sort((ke,Q)=>ke.start-Q.start);let Ce=0;for(let ke=1;ke<Ee.length;ke++){let Q=Ee[Ce],pe=Ee[ke],be=Q.start+Q.count,Re=q(pe.start,E.width,4),Fe=q(Q.start,E.width,4);pe.start<=be+1&&Re===Fe&&q(pe.start+pe.count-1,E.width,4)===Re?Q.count=Math.max(Q.count,pe.start+pe.count-Q.start):(++Ce,Ee[Ce]=pe)}Ee.length=Ce+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ke=0,Q=Ee.length;ke<Q;ke++){let pe=Ee[ke],be=Math.floor(pe.start/4),Re=Math.ceil(pe.count/4),Fe=be%E.width,Ne=Math.floor(be/E.width),Ze=Re,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Ne,Ze,ye,ne,ve,E.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function ue(U,E,ne){let ve=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ve=i.TEXTURE_3D);let fe=se(U,E),Ee=E.source;t.bindTexture(ve,U.__webglTexture,i.TEXTURE0+ne);let Ce=n.get(Ee);if(Ee.version!==Ce.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ye=lt.getPrimaries(lt.workingColorSpace),nt=E.colorSpace===hn?null:lt.getPrimaries(E.colorSpace),Ye=E.colorSpace===hn||ye===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ge=y(E.image,!1,s.maxTextureSize);ge=Be(E,ge);let Pe=r.convert(E.format,E.colorSpace),ke=r.convert(E.type),Q=_(E.internalFormat,Pe,ke,E.normalized,E.colorSpace,E.isVideoTexture);Y(ve,E);let pe,be=E.mipmaps,Re=E.isVideoTexture!==!0,Fe=Ce.__version===void 0||fe===!0,Ne=Ee.dataReady,Ze=M(E,ge);if(E.isDepthTexture)Q=d(E.format===Wn,E.type),Fe&&(Re?t.texStorage2D(i.TEXTURE_2D,1,Q,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Q,ge.width,ge.height,0,Pe,ke,null));else if(E.isDataTexture)if(be.length>0){Re&&Fe&&t.texStorage2D(i.TEXTURE_2D,Ze,Q,be[0].width,be[0].height);for(let ye=0,nt=be.length;ye<nt;ye++)pe=be[ye],Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,pe.width,pe.height,Pe,ke,pe.data):t.texImage2D(i.TEXTURE_2D,ye,Q,pe.width,pe.height,0,Pe,ke,pe.data);E.generateMipmaps=!1}else Re?(Fe&&t.texStorage2D(i.TEXTURE_2D,Ze,Q,ge.width,ge.height),Ne&&ee(E,ge,Pe,ke)):t.texImage2D(i.TEXTURE_2D,0,Q,ge.width,ge.height,0,Pe,ke,ge.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Re&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Q,be[0].width,be[0].height,ge.depth);for(let ye=0,nt=be.length;ye<nt;ye++)if(pe=be[ye],E.format!==Ln)if(Pe!==null)if(Re){if(Ne)if(E.layerUpdates.size>0){let Ye=Nc(pe.width,pe.height,E.format,E.type);for(let Ue of E.layerUpdates){let Ve=pe.data.subarray(Ue*Ye/pe.data.BYTES_PER_ELEMENT,(Ue+1)*Ye/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Ue,pe.width,pe.height,1,Pe,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,pe.width,pe.height,ge.depth,Pe,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,Q,pe.width,pe.height,ge.depth,0,pe.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,pe.width,pe.height,ge.depth,Pe,ke,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,Q,pe.width,pe.height,ge.depth,0,Pe,ke,pe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Re&&Fe&&t.texStorage2D(i.TEXTURE_2D,Ze,Q,be[0].width,be[0].height);for(let ye=0,nt=be.length;ye<nt;ye++)pe=be[ye],E.format!==Ln?Pe!==null?Re?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,pe.width,pe.height,Pe,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,Q,pe.width,pe.height,0,pe.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,pe.width,pe.height,Pe,ke,pe.data):t.texImage2D(i.TEXTURE_2D,ye,Q,pe.width,pe.height,0,Pe,ke,pe.data)}else if(E.isDataArrayTexture)if(Re){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,Q,ge.width,ge.height,ge.depth),Ne)if(E.layerUpdates.size>0){let ye=Nc(ge.width,ge.height,E.format,E.type);for(let nt of E.layerUpdates){let Ye=ge.data.subarray(nt*ye/ge.data.BYTES_PER_ELEMENT,(nt+1)*ye/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ge.width,ge.height,1,Pe,ke,Ye)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Pe,ke,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,ge.width,ge.height,ge.depth,0,Pe,ke,ge.data);else if(E.isData3DTexture)Re?(Fe&&t.texStorage3D(i.TEXTURE_3D,Ze,Q,ge.width,ge.height,ge.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Pe,ke,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Q,ge.width,ge.height,ge.depth,0,Pe,ke,ge.data);else if(E.isFramebufferTexture){if(Fe)if(Re)t.texStorage2D(i.TEXTURE_2D,Ze,Q,ge.width,ge.height);else{let ye=ge.width,nt=ge.height;for(let Ye=0;Ye<Ze;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,Q,ye,nt,0,Pe,ke,null),ye>>=1,nt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ye=i.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==ye){ye.appendChild(ge),m.add(E),ye.onpaint=Ve=>{let ht=Ve.changedElements;for(let Jt of m)ht.includes(Jt.image)&&(Jt.needsUpdate=!0)},ye.requestPaint();return}let nt;try{nt=ye.getElementImageDefaultSize(ge)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;ye.requestPaint();return}let Ye=Math.ceil(nt.width),Ue=Math.ceil(nt.height);if(Ye===0||Ue===0)return;(Fe||U.__width!==Ye||U.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ye,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Ye,U.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ge,{width:Ye,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Re&&Fe){let ye=Te(be[0]);t.texStorage2D(i.TEXTURE_2D,Ze,Q,ye.width,ye.height)}for(let ye=0,nt=be.length;ye<nt;ye++)pe=be[ye],Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Pe,ke,pe):t.texImage2D(i.TEXTURE_2D,ye,Q,Pe,ke,pe);E.generateMipmaps=!1}else if(Re){if(Fe){let ye=Te(ge);t.texStorage2D(i.TEXTURE_2D,Ze,Q,ye.width,ye.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,ke,ge)}else t.texImage2D(i.TEXTURE_2D,0,Q,Pe,ke,ge);S(E)&&E.mipmapsAutoUpdate===!0&&A(ve),Ce.__version=Ee.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function _e(U,E,ne){if(E.image.length!==6)return;let ve=se(U,E),fe=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ne);let Ee=n.get(fe);if(fe.version!==Ee.__version||ve===!0){t.activeTexture(i.TEXTURE0+ne);let Ce=lt.getPrimaries(lt.workingColorSpace),de=E.colorSpace===hn?null:lt.getPrimaries(E.colorSpace),ge=E.colorSpace===hn||Ce===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Pe=E.isCompressedTexture||E.image[0].isCompressedTexture,ke=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let Ue=0;Ue<6;Ue++)!Pe&&!ke?Q[Ue]=y(E.image[Ue],!0,s.maxCubemapSize):Q[Ue]=ke?E.image[Ue].image:E.image[Ue],Q[Ue]=Be(E,Q[Ue]);let pe=Q[0],be=r.convert(E.format,E.colorSpace),Re=r.convert(E.type),Fe=_(E.internalFormat,be,Re,E.normalized,E.colorSpace),Ne=E.isVideoTexture!==!0,Ze=Ee.__version===void 0||ve===!0,ye=fe.dataReady,nt=M(E,pe);Y(i.TEXTURE_CUBE_MAP,E);let Ye;if(E.isDepthTexture){if(Fe=d(E.format===Wn,E.type),Ze)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,pe.width,pe.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Fe,pe.width,pe.height,0,be,Re,null)}else if(Pe){Ne&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Fe,pe.width,pe.height);for(let Ue=0;Ue<6;Ue++){Ye=Q[Ue].mipmaps;for(let Ve=0;Ve<Ye.length;Ve++){let ht=Ye[Ve];E.format!==Ln?be!==null?Ne?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ve,0,0,ht.width,ht.height,be,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ve,Fe,ht.width,ht.height,0,ht.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ve,0,0,ht.width,ht.height,be,Re,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ve,Fe,ht.width,ht.height,0,be,Re,ht.data)}}}else{if(Ye=E.mipmaps,Ne&&Ze){Ye.length>0&&nt++;let Ue=Te(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Fe,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ke){Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Q[Ue].width,Q[Ue].height,be,Re,Q[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Fe,Q[Ue].width,Q[Ue].height,0,be,Re,Q[Ue].data);for(let Ve=0;Ve<Ye.length;Ve++){let Jt=Ye[Ve].image[Ue].image;Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ve+1,0,0,Jt.width,Jt.height,be,Re,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ve+1,Fe,Jt.width,Jt.height,0,be,Re,Jt.data)}}else{Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,be,Re,Q[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Fe,be,Re,Q[Ue]);for(let Ve=0;Ve<Ye.length;Ve++){let ht=Ye[Ve];Ne?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ve+1,0,0,be,Re,ht.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ve+1,Fe,be,Re,ht.image[Ue])}}}S(E)&&E.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Ee.__version=fe.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function he(U,E,ne,ve,fe,Ee){let Ce=r.convert(ne.format,ne.colorSpace),de=r.convert(ne.type),ge=_(ne.internalFormat,Ce,de,ne.normalized,ne.colorSpace),Pe=n.get(E),ke=n.get(ne);if(ke.__renderTarget=E,!Pe.__hasExternalTextures){let Q=Math.max(1,E.width>>Ee),pe=Math.max(1,E.height>>Ee);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ee,ge,Q,pe,E.depth,0,Ce,de,null):t.texImage2D(fe,Ee,ge,Q,pe,0,Ce,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,fe,ke.__webglTexture,0,Ie(E)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,fe,ke.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(U,E,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,U),E.depthBuffer){let ve=E.depthTexture,fe=ve&&ve.isDepthTexture?ve.type:null,Ee=d(E.stencilBuffer,fe),Ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(E),Ee,E.width,E.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(E),Ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,U)}else{let ve=E.textures;for(let fe=0;fe<ve.length;fe++){let Ee=ve[fe],Ce=r.convert(Ee.format,Ee.colorSpace),de=r.convert(Ee.type),ge=_(Ee.internalFormat,Ce,de,Ee.normalized,Ee.colorSpace);me(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(E),ge,E.width,E.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(E),ge,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ge,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(U,E,ne){let ve=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(E.depthTexture);fe.__renderTarget=E;let Ee=ve?E.depthTexture.image[0]:E.depthTexture.image;(!fe.__webglTexture||Ee.width!==E.width||Ee.height!==E.height)&&(Ee.width=E.width,Ee.height=E.height,E.depthTexture.needsUpdate=!0),ve?k(E.depthTexture,0):G(E.depthTexture,0);let Ce=fe.__webglTexture,de=Ie(E),ge=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Pe=E.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hn)me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ge,Ce,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ge,Ce,0);else if(E.depthTexture.format===Wn)me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ge,Ce,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ge,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(U){let E=n.get(U),ne=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let ve=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ve){let fe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ve.removeEventListener("dispose",fe)};ve.addEventListener("dispose",fe),E.__depthDisposeCallback=fe}E.__boundDepthTexture=ve}if(U.depthTexture&&!E.__autoAllocateDepthBuffer)if(ne)for(let ve=0;ve<6;ve++)Me(E.__webglFramebuffer[ve],U,ve);else U.texture.mipmaps.length>0?Me(E.__webglFramebuffer[0],U,0):Me(E.__webglFramebuffer,U,0);else if(ne){E.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ve]),E.__webglDepthbuffer[ve]===void 0)E.__webglDepthbuffer[ve]=i.createRenderbuffer(),Ae(E.__webglDepthbuffer[ve],U,!1);else{let fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=E.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ee)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ae(E.__webglDepthbuffer,U,!1);else{let fe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(U,E,ne){let ve=n.get(U);E!==void 0&&he(ve.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&we(U)}function le(U){let E=U.texture,ne=n.get(U),ve=n.get(E);U.addEventListener("dispose",w),F(U);let fe=U.textures,Ee=U.isWebGLCubeRenderTarget===!0,Ce=fe.length>1;if(Ce||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=E.version,a.memory.textures++),Ee){ne.__webglFramebuffer=[];for(let de=0;de<6;de++)if(E.mipmaps.length>0){ne.__webglFramebuffer[de]=[];for(let ge=0;ge<E.mipmaps.length;ge++)ne.__webglFramebuffer[de][ge]=i.createFramebuffer()}else ne.__webglFramebuffer[de]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ne.__webglFramebuffer=[];for(let de=0;de<E.mipmaps.length;de++)ne.__webglFramebuffer[de]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let de=0,ge=fe.length;de<ge;de++){let Pe=n.get(fe[de]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&me(U)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let de=0;de<fe.length;de++){let ge=fe[de];ne.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[de]);let Pe=r.convert(ge.format,ge.colorSpace),ke=r.convert(ge.type),Q=_(ge.internalFormat,Pe,ke,ge.normalized,ge.colorSpace,U.isXRRenderTarget===!0),pe=Ie(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Q,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ne.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(ne.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Y(i.TEXTURE_CUBE_MAP,E);for(let de=0;de<6;de++)if(E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)he(ne.__webglFramebuffer[de][ge],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ge);else he(ne.__webglFramebuffer[de],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);S(E)?A(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let de=0,ge=fe.length;de<ge;de++){let Pe=fe[de],ke=n.get(Pe),Q=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Q=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ke.__webglTexture),Y(Q,Pe),he(ne.__webglFramebuffer,U,Pe,i.COLOR_ATTACHMENT0+de,Q,0),S(Pe)&&A(Q)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ve.__webglTexture),Y(de,E),E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)he(ne.__webglFramebuffer[ge],U,E,i.COLOR_ATTACHMENT0,de,ge);else he(ne.__webglFramebuffer,U,E,i.COLOR_ATTACHMENT0,de,0);S(E)?A(de):E.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&we(U)}function B(U){let E=U.textures;for(let ne=0,ve=E.length;ne<ve;ne++){let fe=E[ne];if(S(fe)&&fe.mipmapsAutoUpdate===!0){let Ee=R(U),Ce=n.get(fe).__webglTexture;t.bindTexture(Ee,Ce),A(Ee),t.unbindTexture()}}}let xe=[];function Se(U){if(U.samples>0){if(me(U)===!1){let E=U.textures,ne=U.width,ve=U.height,fe=i.COLOR_BUFFER_BIT,Ee=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(U),de=E.length>1;if(de)for(let Pe=0;Pe<E.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Pe=0;Pe<E.length;Pe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Pe]);let ke=n.get(E[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,ne,ve,0,0,ne,ve,fe,i.NEAREST),c===!0&&(xe.length=0,xe.push(i.COLOR_ATTACHMENT0+Pe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&xe.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Pe=0;Pe<E.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Pe]);let ke=n.get(E[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let E=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ie(U){return Math.min(s.maxSamples,U.samples)}function me(U){let E=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function je(U){let E=a.render.frame;f.get(U)!==E&&(f.set(U,E),U.update())}function Be(U,E){let ne=U.colorSpace,ve=U.format,fe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ne!==$s&&ne!==hn&&(lt.getTransfer(ne)===gt?(ve!==Ln||fe!==cn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",ne)),E}function Te(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=X,this.getTextureUnits=K,this.setTextureUnits=O,this.setTexture2D=G,this.setTexture2DArray=j,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=Ge,this.setupRenderTarget=le,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=he,this.useMultisampledRTT=me,this.dispose=C}function dv(i,e){function t(n,s=hn){let r,a=lt.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===so)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===yc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===no)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===bc)return i.ALPHA;if(n===Ac)return i.RGB;if(n===Ln)return i.RGBA;if(n===Hn)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===ro)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===oo)return i.RGBA_INTEGER;if(n===_r||n===Mr||n===br||n===Ar)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===ho||n===uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo||n===go||n===vo||n===wr||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===po)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===go)return r.COMPRESSED_R11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yo||n===_o||n===Mo||n===bo||n===Ao||n===wo||n===So||n===To||n===Eo||n===Ro||n===Co||n===Po||n===Io||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_o)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Co)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===Fo||n===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Sr||n===Oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,m=null,u=null,p=null,v=null,T=typeof XRWebGLBinding<"u",g=new Kc,h={},y=t.getContextAttributes(),S=null,A=null,R=[],_=[],d=new st,M=null,F=null,x=new Yt;x.viewport=new Je;let b=new Yt;b.viewport=new Je;let w=[x,b],D=new Qa,H=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let G=R[z];return G===void 0&&(G=new Es,R[z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(z){let G=R[z];return G===void 0&&(G=new Es,R[z]=G),G.getGripSpace()},this.getHand=function(z){let G=R[z];return G===void 0&&(G=new Es,R[z]=G),G.getHandSpace()};function P(z){let G=_.indexOf(z.inputSource);if(G===-1)return;let j=R[G];j!==void 0&&(j.update(z.inputSource,z.frame,l||a),j.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let z=0;z<R.length;z++){let G=_[z];G!==null&&(_[z]=null,R[z].disconnect(G))}H=null,C=null,g.reset();for(let z in h)delete h[z];if(e.setRenderTarget(S),p=null,u=null,m=null,s=null,A=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(d.width,d.height,!1),F!==null){let z=F.camera;z.fov=F.fov,z.zoom=F.zoom,z.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,J=null,k=null;y.depth&&(k=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=y.stencil?Wn:Hn,J=y.stencil?Yi:Pn);let Z={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Z),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new an(u.textureWidth,u.textureHeight,{format:Ln,type:cn,depthTexture:new si(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new an(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),L.setContext(s),L.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(z){for(let G=0;G<z.removed.length;G++){let j=z.removed[G],J=_.indexOf(j);J>=0&&(_[J]=null,R[J].disconnect(j))}for(let G=0;G<z.added.length;G++){let j=z.added[G],J=_.indexOf(j);if(J===-1){for(let Z=0;Z<R.length;Z++)if(Z>=_.length){_.push(j),J=Z;break}else if(_[Z]===null){_[Z]=j,J=Z;break}if(J===-1)break}let k=R[J];k&&k.connect(j)}}function W(z,G){G===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(G.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let G=z.near,j=z.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(j=g.depthFar)),D.near=b.near=x.near=G,D.far=b.far=x.far=j,(H!==D.near||C!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,C=D.far),D.layers.mask=z.layers.mask|6,x.layers.mask=D.layers.mask&-5,b.layers.mask=D.layers.mask&-3;let J=z.parent,k=D.cameras;W(D,J);for(let Z=0;Z<k.length;Z++)W(k[Z],J);D.projectionMatrix.copy(x.projectionMatrix),D.projectionMatrixInverse.copy(x.projectionMatrixInverse),F===null&&z.isPerspectiveCamera&&(F={camera:z,fov:z.fov,zoom:z.zoom}),X(z,D,J)};function X(z,G,j){j===null?z.matrix.copy(G.matrixWorld):(z.matrix.copy(j.matrixWorld),z.matrix.invert(),z.matrix.multiply(G.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ea*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(z){return h[z]};let K=null;function O(z,G){if(f=G.getViewerPose(l||a),v=G,f!==null){let j=f.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let J=!1;j.length!==D.cameras.length&&(D.cameras.length=0,J=!0);for(let re=0;re<j.length;re++){let Y=j[re],se=null;if(p!==null)se=p.getViewport(Y);else{let ee=m.getViewSubImage(u,Y);se=ee.viewport,re===0&&(e.setRenderTargetTextures(A,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(A))}let q=w[re];q===void 0&&(q=new Yt,q.layers.enable(re),q.viewport=new Je,w[re]=q),q.matrix.fromArray(Y.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Y.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(se.x,se.y,se.width,se.height),re===0&&(D.matrix.copy(q.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),J===!0&&D.cameras.push(q)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=n.getBinding();let re=m.getDepthInformation(j[0]);re&&re.isValid&&re.texture&&g.init(re,s.renderState)}if(k&&k.includes("camera-access")&&T){e.state.unbindTexture(),m=n.getBinding();for(let re=0;re<j.length;re++){let Y=j[re].camera;if(Y){let se=h[Y];se||(se=new dr,h[Y]=se);let q=m.getCameraImage(Y);se.sourceTexture=q}}}}for(let j=0;j<R.length;j++){let J=_[j],k=R[j];J!==null&&k!==void 0&&k.update(J,G,l||a)}K&&K(z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),v=null}let L=new _f;L.setAnimationLoop(O),this.setAnimationLoop=function(z){K=z},this.dispose=function(){}}},gv=new vt,Pf=new tt;Pf.set(-1,0,0,0,1,0,0,0,1);function vv(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,Dc(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,y,S,A){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(g,h):h.isMeshLambertMaterial?(r(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(g,h),m(g,h)):h.isMeshPhongMaterial?(r(g,h),f(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(g,h),u(g,h),h.isMeshPhysicalMaterial&&p(g,h,A)):h.isMeshMatcapMaterial?(r(g,h),v(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),T(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(a(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?c(g,h,y,S):h.isSpriteMaterial?l(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Tt&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Tt&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let y=e.get(h),S=y.envMap,A=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(A)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pf),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function a(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function c(g,h,y,S){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*y,g.scale.value=S*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function l(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function m(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,y){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Tt&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function T(g,h){let y=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xv(i,e,t,n){let s={},r={};function a(y,S){let A=S.program;n.uniformBlockBinding(y,A,s[y.id])}function o(y,S){let A=s[y.id];A===void 0&&(v(y),A=c(y),s[y.id]=A,y.addEventListener("dispose",g));let R=S.program;n.updateUBOMapping(y,R);let _=e.render.frame;r[y.id]!==_&&(l(y),r[y.id]=_)}function c(y){let S=i.createBuffer(),A=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],A=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,d=A.length;_<d;_++){let M=A[_];if(Array.isArray(M))for(let F=0,x=M.length;F<x;F++)f(M[F],_,F,R);else f(M,_,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,A,R){if(u(y,S,A,R)===!0){let _=y.__offset,d=y.value;if(Array.isArray(d)){let M=0;for(let F=0;F<d.length;F++){let x=d[F],b=T(x,!0);m(x,y.__data,M),M+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function m(y,S,A){typeof y=="number"||typeof y=="boolean"?S[A]=y:y.isMatrix3?(S[A]=y.elements[0],S[A+1]=y.elements[1],S[A+2]=y.elements[2],S[A+3]=0,S[A+4]=y.elements[3],S[A+5]=y.elements[4],S[A+6]=y.elements[5],S[A+7]=0,S[A+8]=y.elements[6],S[A+9]=y.elements[7],S[A+10]=y.elements[8],S[A+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-A),A):y.toArray(S,A)}function u(y,S,A,R){let _=y.value,d=S+"_"+A;if(Array.isArray(_)){R[d]===void 0&&(R[d]=[]);let M=R[d],F=!1;for(let x=0;x<_.length;x++)p(_[x],M,x)===!0&&(F=!0);return F}return p(_,R,d)}function p(y,S,A){if(S[A]===void 0)return typeof y=="number"||typeof y=="boolean"?S[A]=y:ArrayBuffer.isView(y)?S[A]=y.slice():S[A]=y.clone(),!0;{let R=S[A];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return S[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function v(y){let S=y.uniforms,A=0,R=16;for(let d=0,M=S.length;d<M;d++){let F=Array.isArray(S[d])?S[d]:[S[d]];for(let x=0,b=F.length;x<b;x++){let w=F[x],D=Array.isArray(w.value)?w.value:[w.value],H=Array.isArray(S[d])||Array.isArray(w.value),C=A;for(let N=0,V=D.length;N<V;N++){let W=D[N],X=T(W,H),K=A%R,O=K%X.boundary,L=K+O;A+=O,L!==0&&R-L<X.storage&&(A+=R-L),N===0&&(C=A),A+=X.storage}let P=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new P((A-C)/Float32Array.BYTES_PER_ELEMENT),w.__offset=C}}let _=A%R;return _>0&&(A+=R-_),y.__size=A,y.__cache={},this}function T(y,S){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=16,A.storage=48):y.isMatrix4?(A.boundary=16,A.storage=64):y.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):et("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(y){let S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:h}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function _v(){return Xn===null&&(Xn=new Cs(yv,16,16,Ti,In),Xn.name="DFG_LUT",Xn.minFilter=qt,Xn.magFilter=qt,Xn.wrapS=zn,Xn.wrapT=zn,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var Xo=class{constructor(e={}){let{canvas:t=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=cn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let T=p,g=new Set([oo,ao,ro]),h=new Set([cn,Pn,Fs,Yi,io,so]),y=new Uint32Array(4),S=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,_=null,d=[],M=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1,w=null,D=null,H=null,C=null;this._outputColorSpace=Ut;let P=0,N=0,V=null,W=-1,X=null,K=new Je,O=new Je,L=null,z=new rt(0),G=0,j=t.width,J=t.height,k=1,Z=null,ie=null,re=new Je(0,0,j,J),Y=new Je(0,0,j,J),se=!1,q=new Gi,ee=new Da,ue=!1,_e=!1,he=new vt,Ae=new te,Me=new Je,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function le(){return V===null?k:1}let B=n;function xe(I,$){return t.getContext(I,$)}let Se,Ie,me,je,Be,Te,U,E,ne,ve,fe,Ee,Ce,de,ge,Pe,ke,Q,pe,be,Re,Fe,Ne;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),B===null){let $="webgl2";if(B=xe($,I),B===null)throw xe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(I){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),$e("WebGLRenderer: "+I.message),I}function Ze(){Se=new Ig(B),Se.init(),Re=new dv(B,Se),Ie=new _g(B,Se,e,Re),me=new uv(B,Se),Ie.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),D=B.createFramebuffer(),H=B.createFramebuffer(),C=B.createFramebuffer(),je=new Fg(B),Be=new K1,Te=new fv(B,Se,me,Be,Ie,Re,je),U=new Pg(x),E=new D0(B),Fe=new xg(B,E),ne=new Lg(B,E,je,Fe),ve=new Ng(B,ne,E,Fe,je),Q=new Bg(B,Ie,Te),ge=new Mg(Be),fe=new j1(x,U,Se,Ie,Fe,ge),Ee=new vv(x,Be),Ce=new $1,de=new rv(Se),ke=new vg(x,U,me,ve,v,c),Pe=new hv(x,ve,Ie),Ne=new xv(B,je,Ie,me),pe=new yg(B,Se,je),be=new Dg(B,Se,je),je.programs=fe.programs,x.capabilities=Ie,x.extensions=Se,x.properties=Be,x.renderLists=Ce,x.shadowMap=Pe,x.state=me,x.info=je}T!==cn&&(F=new Og(T,t.width,t.height,o,s,r));let ye=new Zc(x,B);this.xr=ye,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=Se.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Se.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I===void 0||I===k||(k=I,this.setSize(j,J,!1))},this.getSize=function(I){return I.set(j,J)},this.setSize=function(I,$,ce=!0){if(ye.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}j=I,J=$,t.width=Math.floor(I*k),t.height=Math.floor($*k),ce===!0&&(t.style.width=I+"px",t.style.height=$+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(j*k,J*k).floor()},this.setDrawingBufferSize=function(I,$,ce){j=I,J=$,k=ce,t.width=Math.floor(I*ce),t.height=Math.floor($*ce),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,I,$)},this.setEffects=function(I){if(T===cn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let $=0;$<I.length;$++)if(I[$].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(K)},this.getViewport=function(I){return I.copy(re)},this.setViewport=function(I,$,ce,ae){I.isVector4?re.set(I.x,I.y,I.z,I.w):re.set(I,$,ce,ae),me.viewport(K.copy(re).multiplyScalar(le()).round())},this.getScissor=function(I){return I.copy(Y)},this.setScissor=function(I,$,ce,ae){I.isVector4?Y.set(I.x,I.y,I.z,I.w):Y.set(I,$,ce,ae),me.scissor(O.copy(Y).multiplyScalar(le()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(I){me.setScissorTest(se=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){ie=I},this.getClearColor=function(I){return I.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,ce=!0){let ae=0;if(I){let oe=!1;if(V!==null){let Le=V.texture.format;oe=g.has(Le)}if(oe){let Le=V.texture.type,He=h.has(Le),De=ke.getClearColor(),Oe=ke.getClearAlpha(),Qe=De.r,Ke=De.g,it=De.b;He?(y[0]=Qe,y[1]=Ke,y[2]=it,y[3]=Oe,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=Qe,S[1]=Ke,S[2]=it,S[3]=Oe,B.clearBufferiv(B.COLOR,0,S))}else ae|=B.COLOR_BUFFER_BIT}$&&(ae|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ae|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&B.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),w=I},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),F!==null&&F.dispose(),ke.dispose(),Ce.dispose(),de.dispose(),Te.dispose(),Be.dispose(),U.dispose(),ve.dispose(),ne.dispose(),Fe.dispose(),Ne.dispose(),fe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",ts),ye.removeEventListener("sessionend",ns),Lt.stop()};function nt(I){I.preventDefault(),Ic("WebGLRenderer: Context Lost."),b=!0}function Ye(){Ic("WebGLRenderer: Context Restored."),b=!1;let I=je.autoReset,$=Pe.enabled,ce=Pe.autoUpdate,ae=Pe.needsUpdate,oe=Pe.type;Ze(),je.autoReset=I,Pe.enabled=$,Pe.autoUpdate=ce,Pe.needsUpdate=ae,Pe.type=oe}function Ue(I){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ve(I){let $=I.target;$.removeEventListener("dispose",Ve),ht($)}function ht(I){Jt(I),Be.remove(I)}function Jt(I){let $=Be.get(I).programs;$!==void 0&&($.forEach(function(ce){fe.releaseProgram(ce)}),(I.isShaderMaterial||I.isNodeMaterial)&&fe.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,ce,ae,oe,Le){$===null&&($=we);let He=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,De=qs(I,$,ce,ae,oe);me.setMaterial(ae,He);let Oe=ce.index,Qe=1;if(ae.wireframe===!0){if(Oe=ne.getWireframeAttribute(ce),Oe===void 0)return;Qe=2}let Ke=ce.drawRange,it=ce.attributes.position,We=Ke.start*Qe,at=(Ke.start+Ke.count)*Qe;Le!==null&&(We=Math.max(We,Le.start*Qe),at=Math.min(at,(Le.start+Le.count)*Qe)),Oe!==null?(We=Math.max(We,0),at=Math.min(at,Oe.count)):it!=null&&(We=Math.max(We,0),at=Math.min(at,it.count));let wt=at-We;if(wt<0||wt===1/0)return;Fe.setup(oe,ae,De,ce,Oe);let mt,yt=pe;if(Oe!==null&&(mt=E.get(Oe),yt=be,yt.setIndex(mt)),oe.isMesh)ae.wireframe===!0?(me.setLineWidth(ae.wireframeLinewidth*le()),yt.setMode(B.LINES)):yt.setMode(B.TRIANGLES);else if(oe.isLine){let kt=ae.linewidth;kt===void 0&&(kt=1),me.setLineWidth(kt*le()),oe.isLineSegments?yt.setMode(B.LINES):oe.isLineLoop?yt.setMode(B.LINE_LOOP):yt.setMode(B.LINE_STRIP)}else oe.isPoints?yt.setMode(B.POINTS):oe.isSprite&&yt.setMode(B.TRIANGLES);if(oe.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))yt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let kt=oe._multiDrawStarts,Xe=oe._multiDrawCounts,Xt=oe._multiDrawCount,pt=Oe?E.get(Oe).bytesPerElement:1,Fi=Be.get(ae).currentProgram.getUniforms();for(let Ht=0;Ht<Xt;Ht++)Fi.setValue(B,"_gl_DrawID",Ht),yt.render(kt[Ht]/pt,Xe[Ht])}else if(oe.isInstancedMesh)yt.renderInstances(We,wt,oe.count);else if(ce.isInstancedBufferGeometry){let kt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Xe=Math.min(ce.instanceCount,kt);yt.renderInstances(We,wt,Xe)}else yt.render(We,wt)};function dt(I,$,ce,ae){w!==null&&I.isNodeMaterial&&w.setObject(ae,I),ue===!0&&ge.setState(I,ce,!1),I.transparent===!0&&I.side===Et&&I.forceSinglePass===!1?(I.side=Tt,I.needsUpdate=!0,Di(I,$,ae),I.side=wi,I.needsUpdate=!0,Di(I,$,ae),I.side=Et):Di(I,$,ae)}this.compile=function(I,$,ce=null){ce===null&&(ce=I),w!==null&&w.renderStart(I,$,ce),_=de.get(ce),_.init($),M.push(_),ce.traverseVisible(function(oe){oe.isLight&&oe.layers.test($.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),I!==ce&&I.traverseVisible(function(oe){oe.isLight&&oe.layers.test($.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),_.setupLights(),w!==null&&w.updateLights(_.state.lightsArray),_e=this.localClippingEnabled,ue=ge.init(this.clippingPlanes,_e),ue===!0&&ge.setGlobalState(this.clippingPlanes,$),w!==null&&Pe.render(_.state.shadowsArray,ce,$);let ae=new Set;return I.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Le=oe.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let De=Le[He];dt(De,ce,$,oe),ae.add(De)}else dt(Le,ce,$,oe),ae.add(Le)}),_=M.pop(),w!==null&&w.renderEnd(),ae},this.compileAsync=function(I,$,ce=null){let ae=this.compile(I,$,ce);return new Promise(oe=>{function Le(){if(ae.forEach(function(He){let Oe=Be.get(He).currentProgram;(Oe===void 0||Oe.isReady())&&ae.delete(He)}),ae.size===0){oe(I);return}setTimeout(Le,10)}Se.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ii=null;function es(I){Ii&&Ii(I)}function ts(){Lt.stop()}function ns(){Lt.start()}let Lt=new _f;Lt.setAnimationLoop(es),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(I){Ii=I,ye.setAnimationLoop(I),I===null?Lt.stop():Lt.start()},ye.addEventListener("sessionstart",ts),ye.addEventListener("sessionend",ns),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w!==null&&w.renderStart(I,$);let ce=ye.enabled===!0&&ye.isPresenting===!0,ae=F!==null&&(V===null||ce)&&F.begin(x,V);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera($),$=ye.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,$,V),_=de.get(I,M.length),_.init($),_.state.textureUnits=Te.getTextureUnits(),M.push(_),he.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ee.setFromArrayCamera($):q.setFromProjectionMatrix(he,yn,$.reversedDepth),_e=this.localClippingEnabled,ue=ge.init(this.clippingPlanes,_e),R=Ce.get(I,d.length),R.init(),d.push(R),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let He=x.xr.getDepthSensingMesh();He!==null&&tn(He,$,-1/0,x.sortObjects)}tn(I,$,0,x.sortObjects),R.finish(),w!==null&&w.updateLights(_.state.lightsArray),x.sortObjects===!0&&R.sort(Z,ie),Ge=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ge&&ke.addToRenderList(R,I),this.info.autoReset===!0&&this.info.reset(),ue===!0&&ge.beginShadows();let oe=_.state.shadowsArray;if(Pe.render(oe,I,$),ue===!0&&ge.endShadows(),(ae&&F.hasRenderPass())===!1){let He=R.opaque,De=R.transmissive;if(_.setupLights(),$.isArrayCamera){let Oe=$.cameras;if(De.length>0)for(let Qe=0,Ke=Oe.length;Qe<Ke;Qe++){let it=Oe[Qe];is(He,De,I,it)}Ge&&ke.render(I);for(let Qe=0,Ke=Oe.length;Qe<Ke;Qe++){let it=Oe[Qe];nn(R,I,it,it.viewport)}}else De.length>0&&is(He,De,I,$),Ge&&ke.render(I),nn(R,I,$)}V!==null&&N===0&&(Te.updateMultisampleRenderTarget(V),Te.updateRenderTargetMipmap(V)),ae&&F.end(x),I.isScene===!0&&I.onAfterRender(x,I,$),Fe.resetDefaultState(),W=-1,X=null,M.pop(),M.length>0?(_=M[M.length-1],Te.setTextureUnits(_.state.textureUnits),ue===!0&&ge.setGlobalState(x.clippingPlanes,_.state.camera)):_=null,d.pop(),d.length>0?R=d[d.length-1]:R=null,w!==null&&w.renderEnd()};function tn(I,$,ce,ae){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let He=$.isArrayCamera?ee:q;if(!I.frustumCulled||I.intersectsFrustum(He)){ae&&Me.setFromMatrixPosition(I.matrixWorld).applyMatrix4(he);let De=ve.update(I),Oe=I.material;Oe.visible&&R.push(I,De,Oe,ce,Me.z,null,$)}}else if(I.isMesh||I.isLine||I.isPoints){let He=$.isArrayCamera?ee:q;if(!I.frustumCulled||I.intersectsFrustum(He)){let De=ve.update(I),Oe=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Me.copy(I.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Me.copy(De.boundingSphere.center)),Me.applyMatrix4(I.matrixWorld).applyMatrix4(he)),Array.isArray(Oe)){let Qe=De.groups;for(let Ke=0,it=Qe.length;Ke<it;Ke++){let We=Qe[Ke],at=Oe[We.materialIndex];at&&at.visible&&R.push(I,De,at,ce,Me.z,We,$)}}else Oe.visible&&R.push(I,De,Oe,ce,Me.z,null,$)}}}let Le=I.children;for(let He=0,De=Le.length;He<De;He++)tn(Le[He],$,ce,ae)}function nn(I,$,ce,ae){let{opaque:oe,transmissive:Le,transparent:He}=I;_.setupLightsView(ce),ue===!0&&ge.setGlobalState(x.clippingPlanes,ce),ae&&me.viewport(K.copy(ae)),oe.length>0&&di(oe,$,ce),Le.length>0&&di(Le,$,ce),He.length>0&&di(He,$,ce),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function is(I,$,ce,ae){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ae.id]===void 0){let We=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ae.id]=new an(1,1,{generateMipmaps:!0,type:We?In:cn,minFilter:ai,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Le=_.state.transmissionRenderTarget[ae.id],He=ae.viewport||K;Le.setSize(He.z*x.transmissionResolutionScale,He.w*x.transmissionResolutionScale);let De=x.getRenderTarget(),Oe=x.getActiveCubeFace(),Qe=x.getActiveMipmapLevel();x.setRenderTarget(Le),x.getClearColor(z),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),Ge&&ke.render(ce);let Ke=x.toneMapping;x.toneMapping=Vn;let it=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),_.setupLightsView(ae),ue===!0&&ge.setGlobalState(x.clippingPlanes,ae),di(I,ce,ae),Te.updateMultisampleRenderTarget(Le),Te.updateRenderTargetMipmap(Le),Se.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let at=0,wt=$.length;at<wt;at++){let mt=$[at],{object:yt,geometry:kt,material:Xe,group:Xt}=mt;if(Xe.side===Et&&yt.layers.test(ae.layers)){let pt=Xe.side;Xe.side=Tt,Xe.needsUpdate=!0,mn(yt,ce,ae,kt,Xe,Xt),Xe.side=pt,Xe.needsUpdate=!0,We=!0}}We===!0&&(Te.updateMultisampleRenderTarget(Le),Te.updateRenderTargetMipmap(Le))}x.setRenderTarget(De,Oe,Qe),x.setClearColor(z,G),it!==void 0&&(ae.viewport=it),x.toneMapping=Ke}function di(I,$,ce){let ae=$.isScene===!0?$.overrideMaterial:null;for(let oe=0,Le=I.length;oe<Le;oe++){let He=I[oe],{object:De,geometry:Oe,group:Qe}=He,Ke=He.material;Ke.allowOverride===!0&&ae!==null&&(Ke=ae),De.layers.test(ce.layers)&&mn(De,$,ce,Oe,Ke,Qe)}}function mn(I,$,ce,ae,oe,Le){w!==null&&oe.isNodeMaterial&&w.setObject(I,oe),I.onBeforeRender(x,$,ce,ae,oe,Le),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),oe.onBeforeRender(x,$,ce,ae,I,Le),oe.transparent===!0&&oe.side===Et&&oe.forceSinglePass===!1?(oe.side=Tt,oe.needsUpdate=!0,x.renderBufferDirect(ce,$,ae,oe,I,Le),oe.side=wi,oe.needsUpdate=!0,x.renderBufferDirect(ce,$,ae,oe,I,Le),oe.side=Et):x.renderBufferDirect(ce,$,ae,oe,I,Le),I.onAfterRender(x,$,ce,ae,oe,Le)}function Li(I){let $=0;for(let ce of I)ce.texture!==null&&$++;return $}function Di(I,$,ce){$.isScene!==!0&&($=we);let ae=Be.get(I),oe=_.state.lights,Le=_.state.shadowsArray,He=oe.state.version,De=fe.getParameters(I,oe.state,Le,$,ce,_.state.lightProbeGridArray),Oe=fe.getProgramCacheKey(De),Qe=ae.programs;ae.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?$.environment:null,ae.fog=$.fog;let Ke=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ae.envMap=U.get(I.envMap||ae.environment,Ke),ae.envMapRotation=ae.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,Qe===void 0&&(I.addEventListener("dispose",Ve),Qe=new Map,ae.programs=Qe,ae.programVariants=new Map);let it=Qe.get(Oe);if(it!==void 0){if(ae.currentProgram===it&&ae.lightsStateVersion===He)return ss(I,De),it}else De.uniforms=fe.getUniforms(I),w!==null&&I.isNodeMaterial&&w.build(I,ce,De),I.onBeforeCompile(De,x),it=fe.acquireProgram(De,Oe),Qe.set(Oe,it),ae.uniforms=De.uniforms;let We=ae.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(We.clippingPlanes=ge.uniform),ss(I,De),ae.needsLights=Vr(I),ae.lightsStateVersion=He,ae.needsLights&&(We.ambientLightColor.value=oe.state.ambient,We.sunLights.value=oe.state.sun,We.sunLightShadows.value=oe.state.sunShadow,We.directionalLights.value=oe.state.directional,We.directionalLightShadows.value=oe.state.directionalShadow,We.spotLights.value=oe.state.spot,We.spotLightShadows.value=oe.state.spotShadow,We.rectAreaLights.value=oe.state.rectArea,We.ltc_1.value=oe.state.rectAreaLTC1,We.ltc_2.value=oe.state.rectAreaLTC2,We.pointLights.value=oe.state.point,We.pointLightShadows.value=oe.state.pointShadow,We.hemisphereLights.value=oe.state.hemi,We.sunShadowMatrix.value=oe.state.sunShadowMatrix,We.sunShadowCascade.value=oe.state.sunShadowCascade,We.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,We.spotLightMatrix.value=oe.state.spotLightMatrix,We.spotLightMap.value=oe.state.spotLightMap,We.pointShadowMatrix.value=oe.state.pointShadowMatrix),ae.numLightProbeGrids=Li(_.state.lightProbeGridArray),ae.currentProgram=it,ae.uniformsList=null,it}function Ys(I,$,ce,ae,oe){let Le=Be.get(I),He=Le.currentProgram.id+","+ae+","+oe,De=Le.programVariants.get(He);return De===void 0?(De=Di(I,$,ce),Le.programVariants.set(He,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=ae,Le.toneMapping=oe),De}function Kn(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=Bs.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function ss(I,$){let ce=Be.get(I);ce.outputColorSpace=$.outputColorSpace,ce.batching=$.batching,ce.batchingColor=$.batchingColor,ce.instancing=$.instancing,ce.instancingColor=$.instancingColor,ce.instancingMorph=$.instancingMorph,ce.skinning=$.skinning,ce.morphTargets=$.morphTargets,ce.morphNormals=$.morphNormals,ce.morphColors=$.morphColors,ce.morphTargetsCount=$.morphTargetsCount,ce.numClippingPlanes=$.numClippingPlanes,ce.numIntersection=$.numClipIntersection,ce.vertexAlphas=$.vertexAlphas,ce.vertexTangents=$.vertexTangents,ce.toneMapping=$.toneMapping}function qs(I,$,ce,ae,oe){$.isScene!==!0&&($=we),Te.resetTextureUnits();let Le=$.fog,He=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?$.environment:null,De=V===null?x.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:lt.workingColorSpace,Oe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Qe=U.get(ae.envMap||He,Oe),Ke=ae.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,it=!!ce.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),We=!!ce.morphAttributes.position,at=!!ce.morphAttributes.normal,wt=!!ce.morphAttributes.color,mt=Vn;ae.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(mt=x.toneMapping);let yt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,kt=yt!==void 0?yt.length:0,Xe=Be.get(ae),Xt=_.state.lights;if(ue===!0&&(_e===!0||I!==X)){let _t=I===X&&ae.id===W;ge.setState(ae,I,_t)}let pt=!1,Fi=!1;ae.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Xt.state.version||oe.isBatchedMesh&&Xe.batching===!1||!oe.isBatchedMesh&&Xe.batching===!0||oe.isBatchedMesh&&Xe.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&Xe.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&Xe.instancing===!1||!oe.isInstancedMesh&&Xe.instancing===!0||oe.isSkinnedMesh&&Xe.skinning===!1||!oe.isSkinnedMesh&&Xe.skinning===!0||oe.isInstancedMesh&&Xe.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Xe.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Xe.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Xe.instancingMorph===!1&&oe.morphTexture!==null||Xe.envMap!==Qe||ae.fog===!0&&Xe.fog!==Le||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ge.numPlanes||Xe.numIntersection!==ge.numIntersection)||Xe.vertexAlphas!==Ke||Xe.vertexTangents!==it||Xe.morphTargets!==We||Xe.morphNormals!==at||Xe.morphColors!==wt||Xe.morphTargetsCount!==kt||Xe.numLightProbeGrids!==Li(_.state.lightProbeGridArray)?pt=!0:(Xe.outputColorSpace!==De||Xe.toneMapping!==mt)&&(Fi=!0):(pt=!0,Xe.__version=ae.version);let Ht=Xe.currentProgram;(pt===!0||Fi===!0)&&(Ht=Fi===!0?Ys(ae,$,oe,De,mt):Di(ae,$,oe),w&&ae.isNodeMaterial&&w.onUpdateProgram(ae,Ht,Xe));let Wr=!1,pi=!1,Bi=!1,ft=Ht.getUniforms(),Nt=Xe.uniforms;if(me.useProgram(Ht.program)&&(Wr=!0,pi=!0,Bi=!0),ae.id!==W&&(W=ae.id,pi=!0),Wr||X!==I){me.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ft.setValue(B,"projectionMatrix",I.projectionMatrix),ft.setValue(B,"viewMatrix",I.matrixWorldInverse);let Dt=ft.map.cameraPosition;Dt!==void 0&&Dt.setValue(B,Ae.setFromMatrixPosition(I.matrixWorld)),Ie.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&ft.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),X!==I&&(X=I,pi=!0,Bi=!0)}if(Xe.needsLights&&(Xt.state.sunShadowMap.length>0&&ft.setValue(B,"sunShadowMap",Xt.state.sunShadowMap,Te),Xt.state.directionalShadowMap.length>0&&ft.setValue(B,"directionalShadowMap",Xt.state.directionalShadowMap,Te),Xt.state.spotShadowMap.length>0&&ft.setValue(B,"spotShadowMap",Xt.state.spotShadowMap,Te),Xt.state.pointShadowMap.length>0&&ft.setValue(B,"pointShadowMap",Xt.state.pointShadowMap,Te)),oe.isSkinnedMesh){ft.setOptional(B,oe,"bindMatrix"),ft.setOptional(B,oe,"bindMatrixInverse");let _t=oe.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),ft.setValue(B,"boneTexture",_t.boneTexture,Te))}oe.isBatchedMesh&&(ft.setOptional(B,oe,"batchingTexture"),ft.setValue(B,"batchingTexture",oe._matricesTexture,Te),ft.setOptional(B,oe,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",oe._indirectTexture,Te),ft.setOptional(B,oe,"batchingColorTexture"),oe._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",oe._colorsTexture,Te));let wn=ce.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Q.update(oe,ce,Ht),(pi||Xe.receiveShadow!==oe.receiveShadow)&&(Xe.receiveShadow=oe.receiveShadow,ft.setValue(B,"receiveShadow",oe.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&$.environment!==null&&(Nt.envMapIntensity.value=$.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=_v()),pi){if(ft.setValue(B,"toneMappingExposure",x.toneMappingExposure),Xe.needsLights&&rs(Nt,Bi),Le&&ae.fog===!0&&Ee.refreshFogUniforms(Nt,Le),Ee.refreshMaterialUniforms(Nt,ae,k,J,_.state.transmissionRenderTarget[I.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let _t=A,Dt=0;for(let Bn of _.state.lightProbeGridArray)Bn.texture!==null&&(_t.textures[Dt]=Bn.texture,_t.min[Dt]=Bn.boundingBox.min,_t.max[Dt]=Bn.boundingBox.max,_t.resolution[Dt]=Bn.resolution,_t.intensity[Dt]=Bn.intensity,Dt++);for(let Bn in _t)_t[Bn].length=Dt;Nt.probesSH.value=_t.textures,Nt.probesMin.value=_t.min,Nt.probesMax.value=_t.max,Nt.probesResolution.value=_t.resolution,Nt.probesIntensity.value=_t.intensity}Bs.upload(B,Kn(Xe),Nt,Te)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Bs.upload(B,Kn(Xe),Nt,Te),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&ft.setValue(B,"center",oe.center),ft.setValue(B,"modelViewMatrix",oe.modelViewMatrix),ft.setValue(B,"normalMatrix",oe.normalMatrix),ft.setValue(B,"modelMatrix",oe.matrixWorld),ae.uniformsGroups!==void 0){let _t=ae.uniformsGroups;for(let Dt=0,Bn=_t.length;Dt<Bn;Dt++){let Fh=_t[Dt];Ne.update(Fh,Ht),Ne.bind(Fh,Ht)}}return Ht}function rs(I,$){I.ambientLightColor.needsUpdate=$,I.sunLights.needsUpdate=$,I.sunLightShadows.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function Vr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,$,ce){let ae=Be.get(I);ae.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Be.get(I.texture).__webglTexture=$,Be.get(I.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ce,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let ce=Be.get(I);ce.__webglFramebuffer=$,ce.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,ce=0){V=I,P=$,N=ce;let ae=null,oe=!1,Le=!1;if(I){let De=Be.get(I);if(De.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(B.FRAMEBUFFER,De.__webglFramebuffer),K.copy(I.viewport),O.copy(I.scissor),L=I.scissorTest,me.viewport(K),me.scissor(O),me.setScissorTest(L),W=-1;return}else if(De.__webglFramebuffer===void 0)Te.setupRenderTarget(I);else if(De.__hasExternalTextures)Te.rebindTextures(I,Be.get(I.texture).__webglTexture,Be.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ke=I.depthTexture;if(De.__boundDepthTexture!==Ke){if(Ke!==null&&Be.has(Ke)&&(I.width!==Ke.image.width||I.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(I)}}let Oe=I.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);let Qe=Be.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Qe[$])?ae=Qe[$][ce]:ae=Qe[$],oe=!0):I.samples>0&&Te.useMultisampledRTT(I)===!1?ae=Be.get(I).__webglMultisampledFramebuffer:Array.isArray(Qe)?ae=Qe[ce]:ae=Qe,K.copy(I.viewport),O.copy(I.scissor),L=I.scissorTest}else K.copy(re).multiplyScalar(k).round(),O.copy(Y).multiplyScalar(k).round(),L=se;if(ce!==0&&(ae=D),me.bindFramebuffer(B.FRAMEBUFFER,ae)&&me.drawBuffers(I,ae),me.viewport(K),me.scissor(O),me.setScissorTest(L),oe){let De=Be.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+$,De.__webglTexture,ce)}else if(Le){let De=$;for(let Oe=0;Oe<I.textures.length;Oe++){let Qe=Be.get(I.textures[Oe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Oe,Qe.__webglTexture,ce,De)}}else if(I!==null&&ce!==0){let De=Be.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,De.__webglTexture,ce)}W=-1};function Ct(I){let $=Be.get(I);return($.__readFormat!==I.format||$.__readType!==I.type)&&($.__readFormat=I.format,$.__readType=I.type,$.__formatReadable=Ie.textureFormatReadable(I.format),$.__typeReadable=Ie.textureTypeReadable(I.type)),$}this.readRenderTargetPixels=function(I,$,ce,ae,oe,Le,He,De=0){if(!(I&&I.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Be.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let Qe=me.getBoundFramebuffer(B.READ_FRAMEBUFFER);me.bindFramebuffer(B.READ_FRAMEBUFFER,Oe);try{let Ke=I.textures[De],it=Ke.format,We=Ke.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+De);let at=Ct(Ke);if(at.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-ae&&ce>=0&&ce<=I.height-oe&&B.readPixels($,ce,ae,oe,Re.convert(it),Re.convert(We),Le)}finally{me.bindFramebuffer(B.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(I,$,ce,ae,oe,Le,He,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Be.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if($>=0&&$<=I.width-ae&&ce>=0&&ce<=I.height-oe){let Qe=me.getBoundFramebuffer(B.READ_FRAMEBUFFER);me.bindFramebuffer(B.READ_FRAMEBUFFER,Oe);let Ke=I.textures[De],it=Ke.format,We=Ke.type;I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+De);let at=Ct(Ke);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,wt),B.bufferData(B.PIXEL_PACK_BUFFER,Le.byteLength,B.STREAM_READ),B.readPixels($,ce,ae,oe,Re.convert(it),Re.convert(We),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(B.READ_FRAMEBUFFER,Qe);let mt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Yu(B,mt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,wt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Le),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(wt),B.deleteSync(mt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,ce=0){let ae=Math.pow(2,-ce),oe=Math.floor(I.image.width*ae),Le=Math.floor(I.image.height*ae),He=$!==null?$.x:0,De=$!==null?$.y:0;Te.setTexture2D(I,0),me.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ce,0,0,He,De,oe,Le),me.unbindTexture()},this.copyTextureToTexture=function(I,$,ce=null,ae=null,oe=0,Le=0){let He,De,Oe,Qe,Ke,it,We,at,wt,mt=I.isCompressedTexture?I.mipmaps[Le]:I.image;if(ce!==null)He=ce.max.x-ce.min.x,De=ce.max.y-ce.min.y,Oe=ce.isBox3?ce.max.z-ce.min.z:1,Qe=ce.min.x,Ke=ce.min.y,it=ce.isBox3?ce.min.z:0;else{let ft=Math.pow(2,-oe);He=Math.floor(I.width*ft),De=Math.floor(I.height*ft),I.isDataArrayTexture?Oe=mt.depth:I.isData3DTexture?Oe=Math.floor(mt.depth*ft):Oe=1,Qe=0,Ke=0,it=0}ae!==null?(We=ae.x,at=ae.y,wt=ae.z):(We=0,at=0,wt=0);let yt=Re.convert($.format),kt=Re.convert($.type),Xe;$.isData3DTexture?(Te.setTexture3D($,0),Xe=B.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Te.setTexture2DArray($,0),Xe=B.TEXTURE_2D_ARRAY):(Te.setTexture2D($,0),Xe=B.TEXTURE_2D),me.activeTexture(B.TEXTURE0),me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,$.flipY),me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),me.pixelStorei(B.UNPACK_ALIGNMENT,$.unpackAlignment);let Xt=me.getParameter(B.UNPACK_ROW_LENGTH),pt=me.getParameter(B.UNPACK_IMAGE_HEIGHT),Fi=me.getParameter(B.UNPACK_SKIP_PIXELS),Ht=me.getParameter(B.UNPACK_SKIP_ROWS),Wr=me.getParameter(B.UNPACK_SKIP_IMAGES);me.pixelStorei(B.UNPACK_ROW_LENGTH,mt.width),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt.height),me.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),me.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),me.pixelStorei(B.UNPACK_SKIP_IMAGES,it);let pi=I.isDataArrayTexture||I.isData3DTexture,Bi=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let ft=Be.get(I),Nt=Be.get($),wn=Be.get(ft.__renderTarget),_t=Be.get(Nt.__renderTarget);me.bindFramebuffer(B.READ_FRAMEBUFFER,wn.__webglFramebuffer),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Dt=0;Dt<Oe;Dt++)pi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.get(I).__webglTexture,oe,it+Dt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Be.get($).__webglTexture,Le,wt+Dt)),B.blitFramebuffer(Qe,Ke,Qe+He,Ke+De,We,at,We+He,at+De,B.DEPTH_BUFFER_BIT,B.NEAREST);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(oe!==0||I.isRenderTargetTexture||Be.has(I)){let ft=Be.get(I),Nt=Be.get($);me.bindFramebuffer(B.READ_FRAMEBUFFER,H),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,C);for(let wn=0;wn<Oe;wn++)pi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ft.__webglTexture,oe,it+wn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,oe),Bi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.__webglTexture,Le,wt+wn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,Le),oe!==0?B.blitFramebuffer(Qe,Ke,Qe+He,Ke+De,We,at,We+He,at+De,B.COLOR_BUFFER_BIT,B.NEAREST):Bi?B.copyTexSubImage3D(Xe,Le,We,at,wt+wn,Qe,Ke,He,De):B.copyTexSubImage2D(Xe,Le,We,at,Qe,Ke,He,De);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bi?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Xe,Le,We,at,wt,He,De,Oe,yt,kt,mt.data):$.isCompressedArrayTexture?B.compressedTexSubImage3D(Xe,Le,We,at,wt,mt.width,mt.height,Oe,yt,mt.data):B.texSubImage3D(Xe,Le,We,at,wt,He,De,Oe,yt,kt,mt):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Le,We,at,He,De,yt,kt,mt.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Le,We,at,mt.width,mt.height,yt,mt.data):B.texSubImage2D(B.TEXTURE_2D,Le,We,at,He,De,yt,kt,mt);me.pixelStorei(B.UNPACK_ROW_LENGTH,Xt),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt),me.pixelStorei(B.UNPACK_SKIP_PIXELS,Fi),me.pixelStorei(B.UNPACK_SKIP_ROWS,Ht),me.pixelStorei(B.UNPACK_SKIP_IMAGES,Wr),Le===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&B.generateMipmap(Xe),me.unbindTexture()},this.initRenderTarget=function(I){Be.get(I).__webglFramebuffer===void 0&&Te.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Te.setTextureCube(I,0):I.isData3DTexture?Te.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Te.setTexture2DArray(I,0):Te.setTexture2D(I,0),me.unbindTexture()},this.resetState=function(){P=0,N=0,V=null,me.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var un=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Pr=(i,e,t)=>({value:new te(i,e,t)}),If=new Cs(new Uint8Array([255,255,255,255]),1,1);If.needsUpdate=!0;var Lf={uT:{value:0},uRes:{value:new st(1,1)},uPx:{value:1.5},uLit:{value:new Array(8).fill(0)},uBg:{value:new rt},uTop:{value:new rt},uFog:{value:.012},uDay:{value:0},uKeep:{value:.02},uSun:Pr(.4,.8,.45),uSunC:Pr(.6,.6,.6),uSkyC:Pr(.5,.5,.5),uGndC:Pr(.4,.4,.4),uLamp:{value:Array.from({length:6},()=>new Je(0,-999,0,0))},uLampC:Pr(1,.72,.4),uSh:{value:If},uShM:{value:new vt},uShOn:{value:0}},Qi=`uniform vec3 uBg,uSun,uSunC,uSkyC,uGndC,uLampC;uniform float uFog,uShOn;uniform vec4 uLamp[6];uniform sampler2D uSh;uniform mat4 uShM;
float shadow(vec3 p,vec3 n){if(uShOn<.5)return 1.;vec3 s=(uShM*vec4(p+n*.07+uSun*.03,1.)).xyz*.5+.5;vec2 e=abs(s.xy-.5)*2.;float k=max(e.x,e.y);if(k>=1.||s.z>=1.)return 1.;const float d=1./2048.;float z=s.z-.0005,a=0.;vec2 q=s.xy*2048.-.5,f=fract(q),b=(floor(q)+.5)*d;
  for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++){vec2 o=vec2(float(i),float(j)),w=max(1.-abs(o-f)*.5,0.);a+=w.x*w.y*step(z,texture2D(uSh,b+o*d).r);}a*=.25;return mix(a,1.,smoothstep(.8,1.,k));}
vec3 fogged(vec3 c,vec3 p){return mix(uBg,c,exp(-uFog*distance(cameraPosition,p)*.8));}
vec3 shade(vec3 c,vec3 n,vec3 p){vec3 l=mix(uGndC,uSkyC,n.y*.5+.5);float d=dot(n,uSun);if(d>0.)l+=uSunC*d*shadow(p,n);for(int i=0;i<6;i++){vec3 v=uLamp[i].xyz-p;float r=length(v);l+=uLampC*uLamp[i].w*(.35+.65*max(0.,dot(n,v/r)))/(1.+r*r*.09);}return fogged(c*l,p);}`;var It=Lf;var Mv="uniform float uT;vec3 wave(vec3 p,float g){if(g>6.5){p.y+=.16*sin(p.x*.22+uT*1.1)+.12*sin(p.z*.31-uT*.9+p.x*.07);}else if(g>5.5){float k=clamp((p.y-uSway)*.09,0.,1.);p.x+=k*k*1.6*sin(uT*.8+p.z*.4+p.y*.12);p.z+=k*k*1.1*cos(uT*.65+p.x*.37);}return p;}";var bv=()=>new At({uniforms:Object.assign({uSway:{value:0},uMul:{value:1}},Lf),side:Et,transparent:!1,depthWrite:!0,vertexShader:`attribute vec3 iA,iB,iC;attribute vec2 iG;uniform vec2 uRes;uniform float uPx,uFog,uLit[8],uSway,uMul,uKeep;uniform vec3 uBg;varying vec3 vC;${Mv}
    void main(){vec4 a=modelViewMatrix*vec4(wave(iA,iG.x),1.),b=modelViewMatrix*vec4(wave(iB,iG.x),1.);float n=-.06;if(a.z>n&&b.z>n){gl_Position=vec4(2.,2.,2.,1.);return;}if(a.z>n)a=mix(b,a,(n-b.z)/(a.z-b.z));else if(b.z>n)b=mix(a,b,(n-a.z)/(b.z-a.z));
    vec4 p=projectionMatrix*a,q=projectionMatrix*b;vec2 s=p.xy/p.w*uRes,e=q.xy/q.w*uRes,d=e-s;float l=length(d);d=l>.001?d/l:vec2(1.,0.);vec4 r=position.y<.5?p:q;float z=-(position.y<.5?a.z:b.z),w=${un?"uPx*iG.y*clamp(9./z,.62,1.7)":"max(uPx*.55,iG.y*.012*projectionMatrix[1][1]*uRes.y/z)"};vec2 o=(vec2(-d.y,d.x)*position.x+d*(position.y<.5?-.5:.5))*w;r.xy+=o/uRes*r.w;gl_Position=r;
    int g=int(iG.x+.5);float k=g>=1&&g<=5?uLit[g]:1.;float f=max(uKeep*k,exp(-uFog*z));vC=mix(uBg,iC,clamp(f*mix(.30,1.,k)*uMul,0.,1.));}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"});var Os=class{constructor(e){this.max=e;let t=this.geo=new gr;t.setAttribute("position",new Zt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);for(let[n,s]of[["iA",3],["iB",3],["iC",3],["iG",2]]){let r=new cr(new Float32Array(e*s),s);r.setUsage(Cc),t.setAttribute(n,r)}this.mesh=new bt(t,bv()),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.mesh.layers.set(1),this.n=0}begin(){this.n=0}line(e,t,n,s){let r=this.n;if(r>=this.max)return;let a=this.geo.attributes;a.iA.array.set(e,r*3),a.iB.array.set(t,r*3),a.iC.array.set(n,r*3),a.iG.array[r*2]=0,a.iG.array[r*2+1]=s||1,this.n++}poly(e,t,n,s){for(let r=0;r<e.length-(n?0:1);r++)this.line(e[r],e[(r+1)%e.length],t,s)}end(){this.geo.instanceCount=this.n;for(let e of["iA","iB","iC","iG"])this.geo.attributes[e].needsUpdate=!0}};var Kb=vn(Jo()),Zb=vn(Df()),$b=vn(Ff()),eA=vn(Bf()),tA=vn(Nf()),nA=vn(Uf()),iA=vn(Of());var nl=i=>new te(i[0],i[1],i[2]),fn=(i,e,t,n)=>{let s=(r,a)=>{let o=r.clone().normalize(),c=a.clone().addScaledVector(o,-a.dot(o)).normalize();return new vt().makeBasis(o,c,new te().crossVectors(o,c))};return new _n().setFromRotationMatrix(s(nl(t),nl(n)).multiply(s(nl(i),nl(e)).transpose()))};function zf(i){let e=i.humanoid,t=y=>e.getNormalizedBoneNode(y),n=y=>e.getRawBoneNode(y),s=y=>y.getWorldPosition(new te);i.scene.updateMatrixWorld(!0);let r={};for(let y of["hips","leftUpperLeg","leftLowerLeg","leftFoot","spine","chest","upperChest","neck","head","leftUpperArm"])r[y]=s(n(y));let a=(r.leftUpperLeg.y-r.leftFoot.y)/.785,o=t("hips").position.clone(),c={},l=(y,S,A)=>{c[y]=S;let R=t(y);R&&R.quaternion.copy(A?c[A].clone().invert().multiply(S):S)},f=[1,0,0],m=[0,1,0],u=[0,0,1],p=y=>y.map(S=>-S),v=(y,S,A)=>y.map((R,_)=>R+(S[_]-R)*A),T=(y,S)=>y.map((A,R)=>A-S[R]),g=(y,S)=>[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]];function h(y,S){l("hips",fn(m,f,y.up,y.left)),l("spine",fn(m,f,v(y.up,y.cu,.4),v(y.left,y.cl,.35)),"hips"),l("chest",fn(m,f,v(y.up,y.cu,.8),v(y.left,y.cl,.7)),"spine"),l("upperChest",fn(m,f,y.cu,y.cl),"chest");let A=g(y.hu,y.hf);l("neck",fn(m,f,v(y.cu,y.hu,.5),v(y.cl,A,.5)),"upperChest"),l("head",fn(m,f,y.hu,A),"neck");for(let[_,d,M]of[["left","L",1],["right","R",-1]]){let F=T(y["kn"+d],y["hi"+d]),x=T(y["an"+d],y["kn"+d]),b=y.left,w=p(m);l(_+"UpperLeg",fn(w,f,F,b),"hips"),l(_+"LowerLeg",fn(w,f,x,b),_+"UpperLeg"),l(_+"Foot",fn(u,m,y["fw"+d],p(y["so"+d])),_+"LowerLeg"),l(_+"Toes",fn(u,m,y["tw"+d],v(p(y["so"+d]),m,.2)),_+"Foot");let D=T(y["el"+d],y["sh"+d]),H=y["fd"+d],C=[M,0,0],P=[0,-M,0],N=g(D,H);Math.hypot(...N)<.04&&(N=g(D,y.cf));let V=Math.max(0,D[1]/.25+.2)*.45,W=T(y["sh"+d],y.che),X=W[0]*y.cf[0]+W[1]*y.cf[1]+W[2]*y.cf[2],K=v(v(y.cl.map(j=>j*M),y.cu,V-.06+(S.br||0)*.1),y.cf,X*3.2);l(_+"Shoulder",fn(C,u,K,y.cf),"upperChest"),l(_+"UpperArm",fn(C,P,D,N),_+"Shoulder"),l(_+"LowerArm",fn(C,P,H,N),_+"UpperArm"),l(_+"Hand",c[_+"LowerArm"].clone(),_+"LowerArm");let O=S.open?.12:1;for(let j of["Index","Middle","Ring","Little"])for(let[J,k]of[["Proximal",1.15],["Intermediate",1.35],["Distal",.8]]){let Z=t(_+j+J);Z&&Z.rotation.set(0,0,-M*k*O)}let L=t(_+"ThumbMetacarpal"),z=t(_+"ThumbProximal"),G=t(_+"ThumbDistal");L&&L.rotation.set(0,M*.35*O,-M*.25*O),z&&z.rotation.set(0,M*.55*O,0),G&&G.rotation.set(0,M*.6*O,0)}let R=((y.hiL[1]+y.hiR[1])/2-.07)*a+r.leftFoot.y;t("hips").position.set(o.x+y.pel[0]*a,o.y+R-r.leftUpperLeg.y,o.z+y.pel[2]*a)}return{N:t,RAW:n,wp:s,rest:r,legS:a,pose:h}}var kf=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};var Av=[[-140,48,.352,.078,.052,16.5],[145,42,.385,.06,.05,15],[100,32,.265,.07,.055,4],[-105,30,.24,.05,.05,3.5],[42,32,.385,.045,.1,6.5],[0,36,.505,.02,.019,5],[0,24,.45,.014,.018,3.2],[-50,34,.562,.045,.024,11],[62,42,.632,.08,.058,9.5],[0,46,.672,.09,.072,10],[148,34,.64,.085,.068,8.5],[-150,36,.63,.085,.068,8.5],[128,24,.15,.05,.035,-6],[-128,24,.15,.05,.035,-6],[180,34,.49,.03,.028,-7],[-52,20,.505,.022,.02,-2.6],[52,20,.505,.022,.02,-2],[180,14,.37,.05,.04,-4],[-45,26,.33,.09,.1,-3.5]],wv=i=>i<.515?-.032+.025*(i-.101)/.414:-.007+.007*(i-.515)/.353,Sv=(i,e)=>{let t=0;for(let[n,s,r,a,o,c]of Av){let l=Math.abs(e-n);l>180&&(l=360-l),t+=c*Math.exp(-Math.pow(l/s,2)-Math.pow((i-r)/(i>r?a:o),2))}return t};var Hf=(i,e,t)=>{if(e<.1||e>.63)return 0;let n=Sv(e,Math.atan2(Math.abs(i)-.077,t-wv(e))*180/Math.PI);return Math.max(-1,Math.min(1,(n-3)/(n>3?9:11)))*kf(.16,.26,e)*(1-kf(.56,.63,e))};var $c=Math.PI/2,Dn=(i,e,t)=>Math.max(e,Math.min(t,i)),Ji=(i,e,t)=>(t=Dn((t-i)/(e-i),0,1),t*t*(3-2*t)),sl=(i,e)=>Math.exp(-i*i/(2*e*e)),li=(i,e,t,n,s=1.4,r=0)=>(a,o)=>{let c=a-i[0],l=o-i[1],f=Math.hypot(c,l)||1e-9,m=e[0]-i[0],u=e[1]-i[1],p=Math.hypot(m,u),v=Math.acos(Dn((c*m+l*u)/(f*p),-1,1))*57.3;if(v>=n||f>=p*s)return[0,0,0];let T=Math.cos(v/n*$c)**2,g=T*(f<p?Math.sin(f/p*$c)**1.5:Math.cos((f-p)/(p*(s-1))*$c)**1.2)*t*.001;return[-c/f*g,-l/f*g,f<p?r*.001*T*Math.sin(f/p*Math.PI):0]},$t=(i,e,t,n)=>(s,r)=>{let a=sl(s-i[0],e)*sl(r-i[1],t)*.001;return[n[0]*a,n[1]*a,(n[2]||0)*a]},Ei=(...i)=>(e,t)=>{let n=[0,0,0];for(let s of i){let r=s(e,t);n[0]+=r[0],n[1]+=r[1],n[2]+=r[2]}return n},Tv={rina:[.045,1.4394,.0226,.0146,.0078,1.3891,.0259,1.4782,.0633,1.4796],yuna:[.0445,1.4408,.0227,.0088,.0084,1.3866,.0242,1.4761,.0658,1.481],coco:[.0463,1.4405,.0216,.0128,.012,1.3902,.0345,1.484,.0559,1.4801],sora:[.0456,1.4395,.0224,.0107,.0096,1.3881,.0271,1.4853,.064,1.4778],toki:[.0452,1.4406,.022,.0088,.0125,1.3826,.0238,1.4746,.065,1.476],mata:[.0446,1.4419,.0204,.0114,.0132,1.3849,.025,1.4836,.0653,1.4799],kagami:[.0482,1.4399,.0191,.0166,.0071,1.3877,.0362,1.487,.0556,1.4778],biri:[.0471,1.4414,.0207,.0123,.018,1.3879,.029,1.482,.0626,1.4783],sumi:[.0444,1.4406,.0221,.0113,.0066,1.3854,.024,1.4835,.067,1.4812]},hi=["frontM","frontL","corr","proc","palp","orb","lev","zyg","levL","ris","dep","depL","ment","oris","mass","jaw"],il=hi.length,ci=Object.fromEntries(hi.map((i,e)=>[i,e])),eh=[1.7,1.8,1.9,1.9,1.35,1.35,1.4,1.15,1.3,1.1,1.3,1.4,1.5,1.4,1.6,1],Ev=([i,e,t,n,s,r,a,o,c,l])=>{let f=Math.min(12.5,s*1e3),m=v=>1+s*1.6/Math.hypot(s-v[0],r-v[1]),u=[.06,e-.016],p=[.058,r+.002];return{frontM:li([a*.8,o+.062],[a+.002,o],5.5,30,1.35),frontL:li([c-.004,l+.06],[c-.012,l+.002],5,34,1.35),corr:Ei(li([.002,o-.02],[a+.01,o],5.2,42,1.55),$t([a*.5,o-.004],.008,.01,[0,-1.2,1])),proc:Ei(li([.002,e-.012],[a*.55,o-.006],3.2,34,1.5),$t([.004,e+.006],.006,.006,[0,0,.8])),palp:Ei($t([i,e-n*.95],t*.75,n*.62,[0,2.2,0]),$t([i,e+n*1.05],t*.8,n*.55,[0,-1.5,0])),orb:Ei($t([i+.004,e-n-.014],.02,.0105,[-.3,3.6,1.6]),$t([i,e-n*.95],t*.8,n*.6,[0,1.8,0]),$t([i+t*1.15,e+.004],.01,.014,[-1.6,.2,.4]),$t([c,l],.014,.008,[-.4,-1,0])),lev:$t([i,e+n],t*.85,n*.55,[0,2.8,0]),zyg:Ei(li(u,[s,r],f*.62,40,m(u),1.2),$t([s+.012,r+.013],.009,.009,[.4,1,1.1])),levL:Ei(li([.02,e-.01],[s*.55,r+4e-4],2.2,24,1.02,.6),$t([.01,1.409],.006,.007,[1,1.6,.3])),ris:li(p,[s,r],f*.42,30,m([.058,r])),dep:li([s+.012,r-.034],[s,r],f*.36,24,1.25),depL:li([.012,r-.034],[s*.5,r-4e-4],2.2,30,1.02),ment:Ei($t([0,r-.02],.012,.008,[0,3.4,1]),$t([0,r-.004],.01,.004,[0,1.3,.6])),oris:(v,T)=>{let g=1-Ji(.012,.03,Math.hypot(v,(T-r)*1.6));return[-v*.3*g,-(T-r)*.18*g,1.6*.001*g*sl(v,.012)]},mass:Ei($t([.052,r+.004],.01,.014,[1.3,.2,.6]),(v,T)=>{let g=(1-Ji(.01,.022,Math.abs(v)))*sl(T-r,.007);return[0,-(T-r)*.38*g,-.4*.001*g]}),jaw:(v,T)=>{let g=Ji(r-.002,r-.03,T)*(1-Ji(.045,.07,Math.abs(v)));return[0,-6*.001*g,-1.2*.001*g]}}},Rv={rina:{g:{palp:.6,zyg:1.05,corr:1.3,lev:1.1},r:{lev:.12}},yuna:{e:{lev:.12},g:{zyg:.5,jaw:.85,orb:.6,corr:1.25,frontM:.5,frontL:.6,dep:.8},r:{corr:.22,mass:.2},lr:{zyg:[1.35,.5]}},coco:{g:{palp:.7,zyg:1.2,orb:1.35,jaw:1.15,corr:.7,dep:.55},r:{zyg:.28,orb:.1,frontM:.08}},sora:{e:{lev:.45},g:{palp:.1,zyg:.6,jaw:.95,corr:.7,mass:.7,lev:1.3,frontL:.8,dep:.6,ment:.6},r:{close:.2}},toki:{e:{lev:.3},g:{palp:.7,mass:1.2,zyg:.75,frontL:1.1,jaw:.8},r:{mass:.2},lr:{frontL:[1.3,.4],zyg:[.7,1.2]}},mata:{g:{palp:.7,zyg:.9,orb:1.3,jaw:.8,corr:.8,lev:.8},r:{zyg:.12}},kagami:{g:{palp:.6,corr:.65,frontM:1.45,ment:1.25,dep:1.1,zyg:.85,lev:.4},r:{frontM:.22}},biri:{g:{zyg:1,corr:1.1,jaw:1.1},r:{frontL:.1,zyg:.08},lr:{zyg:[1.12,.88],frontL:[.6,1.3]}},sumi:{g:{palp:.7,zyg:.6,orb:.8,jaw:.9,corr:.7,frontM:1.05,lev:.75,dep:.8,mass:.8},r:{frontM:.12,close:.06}}};function Cv(i,e){let t=1-Dn(i.mouth*1.6,0,1),n=Math.max(Ji(.45,.95,i.ef),i.grit*.9),s=i.tire*(1-.6*n);e.fill(0);let r=(a,o)=>{e[ci[a]]=o};return r("mass",(.15*i.ef+.85*n)*(.35+.65*t)),r("corr",n*1.15+.25*i.tire*i.ef),r("proc",n*.7),r("palp",.12*i.ef+.26*n),r("orb",Math.max(.12*n,i.joy*.95)),r("ment",.45*n*t),r("oris",.3*n*t),r("jaw",Dn(i.mouth*(1.45+.35*i.tire)+i.joy*.42+i.wow*.45,0,1.2)),r("frontM",.55*s+.35*i.mouth*(1-n)+.8*i.wow),r("frontL",.35*i.joy+.9*i.wow),r("levL",.9*i.mouth*n),r("zyg",i.joy*1.1),r("lev",.6*i.wow),e}var Ir=(i,e,t,n,s)=>Math.abs(i[e*3]-t)+Math.abs(i[e*3+1]-n)+Math.abs(i[e*3+2]-s)<9;function Gf(i,e,t){let n=Tv[i.id],s=Rv[i.id];if(!n)return null;let r=i.n,a=e.attributes.position.array,o=e.attributes.normal.array,c=e.attributes.shade.array,l=e.attributes.si.array,f=e.attributes.mb.array,m=e.attributes.ma.array,u=e.attributes.sway.array,p=[],v=[];for(let J=0;J<r;J++){if(l[J*4]!==5||u[J])continue;let k=Ir(c,J,255,210,200)?0:Ir(c,J,220,211,220)?1:Ir(c,J,255,255,255)?2:Ir(c,J,200,154,154)?3:Ir(c,J,240,232,232)?4:-1;k>=0&&(p.push(J),v.push(k))}let T=p.length;if(!T)return null;let g=(J,k)=>i.lo[k]+a[J*3+k]/65535*(i.hi[k]-i.lo[k]),h=p.map(J=>g(J,0)),y=p.map(J=>g(J,1)),S=p.map(J=>g(J,2)),A=[];for(let J=0;J<T;J++)!v[J]&&S[J]>-.02&&o[p[J]*3+2]>20&&A.push(J);let R=(J,k)=>{let Z=0,ie=0;for(let re of A){let Y=(h[re]-J)**2+(y[re]-k)**2+4e-6,se=1/(Y*Y);Z+=se*S[re],ie+=se}return Z/ie},_=.004,d=Ev(n),M=hi.map(()=>[]);for(let J=0;J<T;J++){let k=h[J],Z=y[J],ie=S[J];if(ie<-.045||v[J]===4)continue;let re=Ji(-.045,-.01,ie),Y=null,se=0;hi.forEach((q,ee)=>{if(!(v[J]===1&&q!=="palp"&&q!=="orb"&&q!=="lev"))for(let ue of[1,-1]){let _e=Ji(-.004,.004,ue*k)*re;if(!_e)continue;let he=d[q](ue*k,Z),Ae=he[0]*ue*_e*eh[ee],Me=he[1]*_e*eh[ee];Math.abs(Ae)+Math.abs(Me)+Math.abs(he[2])<2e-5||(Y===null&&(Y=ie>0?(R(k+_,Z)-R(k-_,Z))/(2*_):0,se=ie>0?(R(k,Z+_)-R(k,Z-_))/(2*_):0),M[ee].push(J,ue>0?0:1,Ae,Me,he[2]*_e*eh[ee]+Dn(Y,-1.5,1.5)*Ae+Dn(se,-1.5,1.5)*Me))}})}let F=M.map(J=>Float32Array.from(J)),x=new Float32Array(T*3),b=new Float32Array(T*3);p.forEach((J,k)=>{for(let Z=0;Z<3;Z++)x[k*3+Z]=f[J*3+Z]/127*i.mo,b[k*3+Z]=m[J*3+Z]/127*i.mo});let w=new t(new Float32Array(r*3),3);w.setUsage(35048),e.setAttribute("mb",w);let D=[];{let J=p[0],k=J;for(let Z of p)Z>k+40&&(D.push([J*3,(k-J+1)*3]),J=Z),k=Z;D.push([J*3,(k-J+1)*3])}let H=new Float32Array(il),C=new Float32Array(il),P=new Float32Array(T*3),N={ef:0,tire:0,mouth:0,joy:0,grit:0,wow:0},V=Math.min(1,(n[3]/.014)**1.5),W=hi.map(J=>(s.g[J]||1)*(J==="palp"?V:1)),X=hi.map(J=>s.r[J]||0),K=hi.map(J=>s.lr&&s.lr[J]||[1,1]),O=s.r.close||0,L=hi.map(J=>s.e&&s.e[J]||0),z=r*7%10,G=0,j=(J,k)=>{P.fill(0);let Z=[0,0],ie=1-G;for(let se=0;se<2;se++)Z[se]=Dn(O*ie+J[ci.orb]*.42+J[ci.palp]*.22-J[ci.lev]*.15,-.12,1)*(1-k)+k;let re=J[ci.jaw]*.84;for(let se=0;se<T;se++){let q=h[se]>0?Z[0]:Z[1];for(let ee=0;ee<3;ee++)P[se*3+ee]=x[se*3+ee]*q+b[se*3+ee]*re;v[se]===4&&(P[se*3+2]=-.0024-.0016*Math.max(0,q))}for(let se=0;se<il;se++){let q=J[se];if(q<.004)continue;let ee=F[se],ue=Math.min(1.5,q*K[se][0]),_e=Math.min(1.5,q*K[se][1]);for(let he=0;he<ee.length;he+=5){let Ae=ee[he]*3,Me=ee[he+1]?_e:ue;P[Ae]+=ee[he+2]*Me,P[Ae+1]+=ee[he+3]*Me,P[Ae+2]+=ee[he+4]*Me}}let Y=w.array;for(let se=0;se<T;se++){let q=p[se]*3;Y[q]=P[se*3],Y[q+1]=P[se*3+1],Y[q+2]=P[se*3+2]}w.clearUpdateRanges();for(let[se,q]of D)w.addUpdateRange(se,q);w.needsUpdate=!0};return{now:C,count:T,names:hi,write:j,drive(J,k){for(let ie in N)N[ie]=Dn(J[ie]||0,0,1);Cv(N,H),z+=k,G+=(Dn(N.ef*1.3+N.joy+N.grit+N.wow,0,1)-G)*(k>0?Math.min(1,k*4):1);let Z=1+.07*Math.sin(z*31)*N.ef;for(let ie=0;ie<il;ie++){let re=Dn((H[ie]*W[ie]+L[ie]*N.ef)*1.2*(ie===ci.mass||ie===ci.palp?Z:1)+X[ie]*(1-.6*G)*(ie===ci.zyg?1-N.ef:1),0,1.4),Y=re>C[ie];C[ie]+=(re-C[ie])*(k>0?Math.min(1,k*(ie===ci.jaw?22:Y?12:4)):1)}j(C,Dn(J.blink||0,0,1))}}}var qn=["hips","spine","chest","upperChest","neck","head"];for(let i of["left","right"])for(let e of["Shoulder","UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot","Toes"])qn.push(i+e);var rl=qn.length,Ri={hips:null,spine:"hips",chest:"spine",upperChest:"chest",neck:"upperChest",head:"neck"};for(let i of["left","right"]){Ri[i+"Shoulder"]="upperChest",Ri[i+"UpperLeg"]="hips";for(let[e,t]of[["UpperArm","Shoulder"],["LowerArm","UpperArm"],["Hand","LowerArm"],["LowerLeg","UpperLeg"],["Foot","LowerLeg"],["Toes","Foot"]])Ri[i+e]=i+t}function Pv(i){let e={},t=new on;for(let s of qn){let r=e[s]=new on,a=i[s],o=Ri[s]?i[Ri[s]]:[0,0,0];r.position.set(a[0]-o[0],a[1]-o[1],a[2]-o[2]),(Ri[s]?e[Ri[s]]:t).add(r)}let n=zf({scene:t,humanoid:{getNormalizedBoneNode:s=>e[s]||null,getRawBoneNode:s=>e[s]}});return(s,r,a)=>{n.pose(s,r),t.updateMatrixWorld(!0),qn.forEach((o,c)=>{let l=e[o].matrixWorld.elements,f=i[o],m=c*12;for(let u=0;u<3;u++){let p=l[u],v=l[4+u],T=l[8+u];a[m+u*4]=p,a[m+u*4+1]=v,a[m+u*4+2]=T,a[m+u*4+3]=l[12+u]-(p*f[0]+v*f[1]+T*f[2])}})}}var nh=`attribute vec4 si,sw;attribute vec3 mb,ma,mh,ms;attribute float sway,glow;attribute vec4 mu;uniform vec4 uMu[8];uniform vec3 uSm,uCm,uCt;uniform vec4 uB[${rl*3}];uniform vec3 uLo,uSz,uSw,uAt;uniform float uFl,uGr;uniform vec4 uMo;uniform float uH;uniform vec4 uLg[4];uniform vec4 uBr;attribute vec2 fl;uniform vec4 uFw;uniform vec3 uFa;uniform vec4 uTo[2];
vec3 bone(vec3 p,float w){vec3 r=vec3(0.);for(int i=0;i<4;i++){float k=sw[i];if(k<.004)continue;int b=int(si[i]+.5)*3;vec4 q=vec4(p,w);r+=k*vec3(dot(uB[b],q),dot(uB[b+1],q),dot(uB[b+2],q));}return r;}
vec2 wav(){vec3 p=uLo+position*uSz;bool a=abs(fl.y)>.9;float q=a?abs(p.x):-p.y,r=a?p.y*14.+p.z*13.:dot(p.xz,vec2(9.,13.)),s=q*36.-uFw.z+r,t=q*61.-uFw.z*1.37-r*.7+1.7;return vec2(.55+.3*sin(s)+.15*sin(t),10.8*cos(s)+9.2*cos(t));}
float lee(vec3 n){return fl.x*(abs(fl.y)>.2&&abs(fl.y)<.8?uFa.y:uFa.x)*smoothstep(-.15,.75,dot(n.xz,uFw.xy));}
vec3 place(){vec3 p=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w);float tw=0.;for(int i=0;i<4;i++)if(si[i]>.5&&si[i]<3.5)tw+=sw[i];if(tw>.01){float r1=(p.y-1.13)/.105,b1=(p.y-.985)/.062,rb=exp(-r1*r1),be=exp(-b1*b1),fr=smoothstep(-.03,.07,p.z);p.x*=1.+tw*uBr.x*rb;p.z+=tw*((p.z-.005)*uBr.y*rb+fr*uBr.z*be);p.y+=tw*uBr.w*smoothstep(1.08,1.26,p.y);}p=bone(p,1.);if(mu.y>.01){vec4 m=uMu[int(mu.x*127.+.5)];p+=normalize(bone(normal,0.))*(m.x*mu.y)+m.yzw*mu.y;}if(glow>.3&&glow<.7){for(int i=0;i<2;i++){vec3 a=uLg[i*2].xyz,d=uLg[i*2+1].xyz-a;float t=clamp(dot(p-a,d)/dot(d,d),-.1,1.);vec3 q=a+d*t,e=p-q;float r=uLg[0].w*(glow<.42?.7:1.),l=length(e);if(l<r)p=q+e/l*r;}}if(fl.x>.02){vec3 n=normalize(bone(normal,0.));float a=lee(n);p+=n*(a*wav().x)+vec3(uFw.x,0.,uFw.y)*(a*fl.x*.9);if(fl.y==0.)p.y+=uFa.z*fl.x*fl.x*smoothstep(0.,.02,a);}vec3 h1=uSm,h2=uSw;if(glow>.2&&glow<.7){h1=uCm;h2=uCt;}p+=h1*(4.*sway*(1.-sway))+h2*(sway*(2.*sway-1.));if(sway>.05&&glow<.1&&uLo.y+position.y*uSz.y<1.34){vec3 f=normalize(vec3(uB[9].z,uB[10].z,uB[11].z)),r=normalize(vec3(uB[9].x,uB[10].x,uB[11].x)),e=p-uTo[0].xyz,u=normalize(uTo[1].xyz-uTo[0].xyz);float y=dot(e,u),x=abs(dot(e,r)),z=dot(e-u*y,f),k=(1.-smoothstep(.13,.21,x))*smoothstep(-.16,-.06,y)*(1.-smoothstep(.26,.38,y)),b=uLo.z+position.z*uSz.z>0.?max(z,mix(.138,.08,smoothstep(.2,.36,y))):min(z,-.12);p+=f*((b-z)*k);}return p*uH;}
vec3 nor(){vec3 n=normalize(bone(normal,0.));if(mu.y>.01)n=normalize(n-bone(vec3(0.,1.,0.),0.)*(mu.z*20.*2.5*uMu[int(mu.x*127.+.5)].x));if(fl.x>.02){vec3 t=abs(fl.y)>.9?vec3(sign(fl.y),0.,0.):vec3(0.,-1.,0.);n=normalize(n-bone(t,0.)*(lee(n)*wav().y*1.6));}return n;}`,Vf=nh+`attribute vec3 shade;uniform vec3 uMir;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;void main(){vU=uv;vO=vec3(uLo.x+position.x*uSz.x,uLo.y+position.y*uSz.y,1.-step(.004,distance(shade,vec3(1.,.8235,.7843))));vF=mu.w;vM=mu.y>.01?mu.y*min(1.,uMu[int(mu.x*127.+.5)].x*110.):0.;vS=shade;vG=step(.8,glow);vT=step(.2,glow)*step(glow,.3);vN=nor();vec3 p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;vN.y*=uFl;
#ifdef MIR
{float k=2.*(dot(p.xz,uMir.xy)-uMir.z);p.xz-=k*uMir.xy;vN.xz-=2.*dot(vN.xz,uMir.xy)*uMir.xy;}
#endif
vP=p;if(glow>.2&&glow<.7)p+=normalize(cameraPosition-p)*(vT>.5?.014:glow<.42?.002:.02);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,Iv=`uniform float uDay;uniform highp sampler2DShadow uSh,uSd;uniform mat4 uShM,uSdM;
float sh4(highp sampler2DShadow t,vec3 p,float o){return (texture(t,p+vec3(-o,-o*.4,0.))+texture(t,p+vec3(o*.4,-o,0.))+texture(t,p+vec3(o,o*.4,0.))+texture(t,p+vec3(-o*.4,o,0.)))*.25;}
bool in1(vec3 p){return p.x>.005&&p.y>.005&&p.x<.995&&p.y<.995&&p.z<1.;}
float sunAt(vec3 w){if(uDay<.5)return 1.;float s=1.;vec3 p=(uShM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s=sh4(uSh,vec3(p.xy,p.z-.0008),.0005);if(s>.01){p=(uSdM*vec4(w,1.)).xyz*.5+.5;if(in1(p))s*=sh4(uSd,vec3(p.xy,p.z-.0009),.0008);}return s;}`,Wf=Iv+`uniform sampler2D map;uniform vec3 uKey,uKeyC,uAmb,uRim,uTeam,uLm;uniform float uFog,uFl,uSoft,uGr,uWf;uniform vec3 uFogC;varying vec2 vU;varying vec3 vS,vN,vP;varying float vG,vT,vM,vF;varying vec3 vO;uniform vec4 uFlu;uniform float uFlk;
void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;if(vO.z>.9&&uFlk>.01){float a=(abs(vO.x)-uFlu.x)/uFlu.z,b=(vO.y-uFlu.y)/uFlu.w;t.rgb*=mix(vec3(1.),vec3(.99,.80,.77),uFlk*exp(-a*a-b*b)*smoothstep(.45,.6,t.r));}vec3 n=normalize(vN),v=normalize(cameraPosition-vP);
#ifndef MIR
if(gl_FrontFacing!=(uFl>0.))n=-n;
#endif
float l=smoothstep(-.05,.07,dot(n,uKey));if(uDay>.5&&uFl>0.)l*=sunAt(vP+uKey*.45);if(uDay>.5&&distance(vS,vec3(0.941,0.690,0.643))<.02){vec3 q=t.rgb;t.rgb=mix(q,vec3(.985,.855,.81),.62*smoothstep(.10,.24,q.r-q.g)*smoothstep(.55,.72,q.r));}if(vT>.5)t.rgb*=uTeam;vec3 b=t.rgb*t.rgb*(t.rgb*.305+.695);float wk=uWf>.01?uWf*(1.-smoothstep(.14,.50,abs(vP.y-uGr)+.045*sin(vP.x*37.+vP.z*29.))):0.;b*=1.-vec3(.42,.38,.32)*wk;vec3 s=vS*vS*(vS*.305+.695);if(uDay>.5)s=mix(s,vec3(.62,.70,.88),.6);vec3 c=b*(mix(s,vec3(1.),max(l,max(vG,vT)))*(uKeyC+uLm*(1.-.5*uSoft))+uAmb+uLm*.25*(1.-.5*uSoft));c+=(b*.35+.035)*smoothstep(.3,.75,vM)*l;c*=1.-.4*max(0.,-vF);c+=(b*.4+vec3(.045,.05,.07))*max(0.,vF)*(.45+.55*smoothstep(-.3,.8,dot(n,uKey)));c+=uRim*mix(vec3(1.),b*2.2+.12,uSoft)*pow(1.-max(0.,dot(n,v)),3.5)*(.35+.65*smoothstep(-.2,.6,n.y));if(uSoft>0.){float M=max(c.r,max(c.g,c.b));float q=uDay>.5?.52:.34,w=uDay>.5?.5:.42;if(M>q){float k=q+w*(1.-exp(-(M-q)/w));c*=k/M;c=mix(vec3(k),c,1.+.1*smoothstep(.34,1.4,M));}}c=mix(uFogC,c,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),0.);}`,Lv=nh+"attribute vec3 line;uniform float uPx;varying vec3 vL,vP;void main(){vL=line;vec3 n=normalize(bone(normal,0.)),p=place()+uAt;p.y=uGr+(p.y-uGr)*uFl;n.y*=uFl;vec4 e=viewMatrix*vec4(p,1.);p+=n*min(.0045,max(.0011,-e.z*uPx));vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",Dv="uniform float uFog;uniform vec3 uFogC;varying vec3 vL,vP;void main(){vec3 c=mix(uFogC,vL*vL*.8,exp(-uFog*distance(cameraPosition,vP)));gl_FragColor=vec4(pow(c,vec3(.4545)),0.);}",Fv={uKey:{value:new te(-.38,.66,.65)},uKeyC:{value:new te(.86,.8,.8)},uAmb:{value:new te(.2,.2,.27)},uRim:{value:new te(.1,.12,.3)},uFog:{value:0},uFogC:{value:new te},uPx:{value:.0012},uFl:{value:1},uDay:{value:0},uSh:{value:null},uShM:{value:new vt},uSd:{value:null},uSdM:{value:new vt}},Bv=["haru","mio","tou"];function Nv(i,e){let t=e.n,n=new Int8Array(t*4),s=i.attributes.position.array,r=i.attributes.normal.array,a=i.attributes.si.array,o=i.attributes.sw.array,c=i.attributes.sway.array,l=i.attributes.glow.array,f=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)),m=(p,v,T,g)=>f(1-Math.abs(p-v)/(p<v?T:g)),u=e.joints;for(let p=0;p<t;p++){if(c[p]||l[p]>50)continue;let v=e.lo[1]+s[p*3+1]/65535*(e.hi[1]-e.lo[1]),T=r[p*3+2]/127;["left","right"].forEach((g,h)=>{let y=qn.indexOf(g+"UpperLeg"),S=y+1,A=0;for(let b=0;b<4;b++)(a[p*4+b]===y||a[p*4+b]===S)&&(A+=o[p*4+b]/255);if(A<.3)return;let R=e.lo[0]+s[p*3]/65535*(e.hi[0]-e.lo[0]),_=e.lo[2]+s[p*3+2]/65535*(e.hi[2]-e.lo[2]);n[p*4+3]=Math.round(Bv.includes(e.id)?0:Hf(R,v,_)*127);let d=u[g+"UpperLeg"][1],M=u[g+"LowerLeg"][1],F=u[g+"Foot"][1];[b=>m((d-b)/(d-M),.52,.42,.4)*f(T*.9+.45),b=>m((d-b)/(d-M),.6,.28,.34)*f(-T*.9+.35),b=>m((M-b)/(M-F),.27,.22,.42)*f(-T*.8+.5)].forEach((b,w)=>{let D=b(v)*A;D>n[p*4+1]/127&&(n[p*4]=h*4+w,n[p*4+1]=Math.round(Math.min(1,D)*127),n[p*4+2]=Math.round(Math.max(-1,Math.min(1,(b(v+.01)-b(v-.01))/.02*A/20))*127))})})}return n}function Uv(i,e){let t=e.n,n=new Int8Array(t*2),s=_=>i.attributes[_].array,r=s("position"),a=s("normal"),o=s("si"),c=s("sw"),l=s("shade"),f=s("sway"),m=s("glow"),u=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),p=globalThis.LightPeople&&globalThis.LightPeople.get(e.id,"wear");if(!p)return n;let v=(_,d)=>e.lo[d]+r[_*3+d]/65535*(e.hi[d]-e.lo[d]),T=_=>l[_*3]<<16|l[_*3+1]<<8|l[_*3+2],g=new Uint8Array(t),h=new Map;for(let _=0;_<t;_++){let d=0;for(let w=1;w<4;w++)c[_*4+w]>c[_*4+d]&&(d=w);let M=g[_]=o[_*4+d],F=v(_,1);if(f[_]||m[_]||l[_*3]>250&&l[_*3+1]<216)continue;let x=T(_),b=h.get(x)||{chest:0,y1:0,y0:9,shin:0,x1:0};h.set(x,b),M===3&&b.chest++,b.y1=Math.max(b.y1,F),F>.3&&F<.5&&b.shin++,F>.3&&(b.y0=Math.min(b.y0,F)),M>5&&M<9&&(b.x1=Math.max(b.x1,Math.abs(v(_,0))))}let y=[...h.entries()].sort((_,d)=>d[1].chest-_[1].chest)[0];if(!y)return n;let S=y[1],A=_=>_>5&&_<9||_>13&&_<17,R=_=>_===10||_===11||_===18||_===19;for(let _=0;_<t;_++){let d=h.get(T(_)),M=g[_];if(!d||f[_]||m[_])continue;let F=v(_,0),x=v(_,1),b=a[_*3+2]/127,w=T(_)===y[0],D=0,H=0;if(A(M)){let C=Math.max(0,Math.min(1,(Math.abs(F)-.17)/(S.x1-.17)));D=(S.x1>.42?Math.sin(Math.PI*C):C)*p.top,H=F>0?1:-1}else if(w&&M<4)D=(.3+.7*u((1.15-x)/.32))*u((1.34-x)/.1)*(1-u(b*2)*u((x-.95)/.08))*p.top;else if(d.y1>.8&&(!w||S.shin>9)&&(R(M)||M===0)&&x>.03){let C=d.shin>9?.1:d.y0;D=(d.shin>9?.55:.25+.75*u((.8-x)/Math.max(.05,.8-C)))*u((.74-x)/.14)*u((x-.08)/.1)*p.leg,H=.5}n[_*2]=Math.round(Math.min(1,D)*127),n[_*2+1]=Math.round(H*127)}return n}var th={rina:[.046,1.4145,.018,.009,.75,8],yuna:[.05,1.418,.02,.007,.7,14],coco:[.047,1.4135,.015,.011,.95,4],sora:[.04,1.413,.03,.012,.8,5],toki:[.052,1.409,.012,.014,.6,12],mata:[.048,1.4145,.015,.007,.65,10],kagami:[.03,1.4145,.032,.008,.8,5],biri:[.044,1.4125,.017,.009,.7,9],sumi:[.056,1.4125,.013,.013,.75,7]};async function Xf(i,e){let t={},n=null;async function s(c,l,f){let m=await fetch(c);if(!m.ok)throw new Error("lite.bin "+m.status);let u=new Uint8Array(await m.arrayBuffer());u[0]===31&&u[1]===139&&(u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let p=new DataView(u.buffer),v=p.getUint32(0,!0),T=JSON.parse(new TextDecoder().decode(u.subarray(4,4+v))),g=4+v;for(let h of T){let y=u.slice(g+h.at,g+h.at+h.bin).buffer,S=0,A=(D,H)=>{let C=new D(y,S,H);return S+=C.byteLength,C},R=new zt,_=h.n,d=(D,H,C,P)=>R.setAttribute(D,new Rt(H,C,P)),M=A(Uint16Array,h.ni);R.setIndex(new Rt(M,1)),d("position",A(Uint16Array,_*3),3,!0),d("uv",A(Uint16Array,_*2),2,!0),d("normal",A(Int8Array,_*3),3,!0);let F=A(Int8Array,_*12);["mb","ma","mh","ms"].forEach((D,H)=>{let C=new Int8Array(_*3);for(let P=0;P<_;P++)for(let N=0;N<3;N++)C[P*3+N]=F[P*12+H*3+N];d(D,C,3,!0)}),d("sway",A(Uint8Array,_),1,!0),d("shade",A(Uint8Array,_*3),3,!0),d("line",A(Uint8Array,_*3),3,!0),d("glow",A(Uint8Array,_),1,!0),d("si",A(Uint8Array,_*4),4,!1),d("sw",A(Uint8Array,_*4),4,!0),R.setAttribute("mu",new Rt(Nv(R,h),4,!0)),R.setAttribute("fl",new Rt(Uv(R,h),2,!0));let x=Gf(h,R,Rt),b=await createImageBitmap(new Blob([u.slice(g+h.at+h.bin,g+h.at+h.bin+h.img)],{type:"image/webp"}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),w=new Ot(b);w.flipY=!1,w.colorSpace=hn,w.anisotropy=4,w.generateMipmaps=!0,w.minFilter=ai,w.needsUpdate=!0,t[l||h.id]={h,g:R,t:w,face:x},n=n||Pv(h.joints),f&&f(Object.keys(t).length/T.length)}return T}let r=await s(i,"",e),a=nh+`attribute vec3 shade;uniform float uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vU=uv;vS=shade;vec3 n=nor();vN=mat3(viewMatrix)*n;float hd=0.,ft=0.,ar=0.;for(int i=0;i<4;i++){float b=si[i],w=sw[i];if(b>3.5&&b<5.5)hd+=w;if((b>11.5&&b<13.5)||b>19.5)ft+=w;if((b>5.5&&b<9.5)||(b>13.5&&b<17.5))ar+=w;}
    bool skin=distance(shade,vec3(.941,.690,.643))<.02,sash=glow>.2&&glow<.3,hair=sway>0.&&glow<.4;vC=skin||hair||hd>.45||ft>.5?0.:1.;vY=ar>.4?2.:uLo.y+position.y*uSz.y;vec3 p=place()+n*(uLn+.013*vC);if(sash)p=vec3(0.,-9.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,o="uniform sampler2D map;uniform float uK,uLn;varying vec2 vU;varying vec3 vS,vN;varying float vC,vY;void main(){vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN);if(uLn<=0.&&!gl_FrontFacing)n=-n;float l=smoothstep(-.10,.10,dot(n,normalize(vec3(-.45,.62,.55)))),p=step(.5,vC)*step(vY,.76),c=step(.5,vC)-p;if(uK>.5){gl_FragColor=vec4(c,p,0.,1.);return;}vec3 b=c+p>.5?vec3(1.-.12*smoothstep(.035,.0,abs(vY-.76))):t.rgb,q=mix(mix(vS,vec3(.78,.84,.97),c+p>.5?1.:.45),vec3(1.),l)*b;if(uLn>0.)q=b*vec3(.40,.38,.52);gl_FragColor=vec4(q,1.);}";return{ids:r.map(c=>c.id),skin(c,l,f){let m=Object.assign({},c.U,{uK:{value:l},uLn:{value:f}});return new At({uniforms:m,vertexShader:a,fragmentShader:o,side:f?Tt:Et})},has:c=>!!t[c],add:(c,l)=>s(c,l),drop(c){let l=t[c];l&&(l.g.dispose(),l.t.dispose(),delete t[c])},make(c){let{h:l,g:f,t:m,face:u}=t[c],p=l.id,v=globalThis.LightPeople?globalThis.LightPeople.shaper(p,qn,Ri,l.joints,l.h):null,T=Array.from({length:rl*3},()=>new Je),g=new Float32Array(rl*12),h=Array.from({length:4},()=>new Je(0,0,0,.112)),y=[new Je,new Je],S=(P,N)=>{let V=qn.indexOf(P)*12,W=l.joints[P],X=g,K=O=>X[V+O*4]*W[0]+X[V+O*4+1]*W[1]+X[V+O*4+2]*W[2]+X[V+O*4+3];N.x=K(0),N.y=K(1),N.z=K(2)},A=Object.assign({map:{value:m},uB:{value:T},uLo:{value:new te(...l.lo)},uSz:{value:new te(...l.hi.map((P,N)=>P-l.lo[N]))},uSw:{value:new te},uAt:{value:new te},uGr:{value:0},uWf:{value:0},uLm:{value:new te},uMo:{value:new Je},uSm:{value:new te},uCm:{value:new te},uCt:{value:new te},uMu:{value:Array.from({length:8},()=>new Je(0,0,0,0))},uTeam:{value:new te(1,1,1)},uFlu:{value:new Je(...th[p]||th.rina)},uFlk:{value:0},uH:{value:l.h},uBr:{value:new Je},uSoft:{value:l.soft||0},uMir:{value:new te},uLg:{value:h},uFw:{value:new Je(0,1,0,0)},uFa:{value:new te},uTo:{value:y}},Fv),R=P=>new At(Object.assign({uniforms:A},P)),_=new Kt,d=new zt;for(let P in f.attributes)d.setAttribute(P,f.attributes[P]);d.setIndex(f.index),d.setDrawRange(0,l.nl);let M=new bt(f,R({vertexShader:Vf,fragmentShader:Wf,side:Et})),F=new bt(d,R({vertexShader:Lv,fragmentShader:Dv,side:Tt}));for(let P of[M,F])P.frustumCulled=!1,_.add(P);M.renderOrder=1,F.renderOrder=2;let x=new bt(f,R({vertexShader:Vf,fragmentShader:Wf,side:Et,defines:{MIR:1},depthWrite:!1,depthFunc:ws,blending:ja,blendSrc:eo,blendDst:$a,blendSrcAlpha:Ka,blendDstAlpha:Za}));x.frustumCulled=!1,x.renderOrder=.5,x.visible=!1,_.add(x);let b=new te,w=new te,D=new te,H=null,C=0;return{id:p,G:_,body:M,mir:x,face:u,h:l.h*(v?globalThis.LightPeople.legs(p,l.joints,l.h):1),bare:l.bare||0,tris:(l.ni+l.nl)/3,line:F,U:A,bone:(P,N)=>{let V=qn.indexOf(P)*12,W=l.joints[P],X=g,K=O=>(X[V+O*4]*W[0]+X[V+O*4+1]*W[1]+X[V+O*4+2]*W[2]+X[V+O*4+3])*l.h;return(N||new te).set(K(0),K(1),K(2)).add(A.uAt.value)},set(P,N,V){let W=V.weight;{let G=th[p];if(G){let j=Math.min(1,.45*(V.ef||0)+.7*(V.tire||0))*G[4];A.uFlk.value+=(j-A.uFlk.value)*Math.min(1,(V.dt||0)/G[5])}}n(P,{open:!1,br:(V.br||0)-.3+(W&&W.br||0)},g),v&&v(g);for(let G=0;G<rl*3;G++)T[G].fromArray(g,G*4);["leftUpperLeg","leftLowerLeg","rightUpperLeg","rightLowerLeg"].forEach((G,j)=>S(G,h[j])),S("spine",y[0]),S("upperChest",y[1]),A.uAt.value.set(N[0],N[1],N[2]);{let G=V.bb||0,j=V.ex||0;A.uBr.value.set(.009*G,.02*G,.0042*G-.003*j,.0035*G)}if(u?(A.uMo.value.set(1,0,0,0),V.near===!1?u.skip=1:(u.drive({ef:V.ef||0,tire:V.tire||0,mouth:V.mouth,joy:V.smile,grit:V.grit||0,wow:V.wow||0,blink:V.lid===void 0?V.blink:V.lid},u.skip?0:Math.min(.05,V.dt||0)),u.skip=0)):A.uMo.value.set((V.blink||0)*l.mo,(V.mouth||0)*l.mo,(V.smile||0)*l.mo,(V.fight||0)*l.mo),W){A.uSm.value.fromArray(W.hair.out[0]),A.uSw.value.fromArray(W.hair.out[1]),A.uCm.value.fromArray(W.cloth.out[0]),A.uCt.value.fromArray(W.cloth.out[1]),W.mu.forEach((G,j)=>A.uMu.value[j].fromArray(G)),A.uFw.value.fromArray(W.flow),A.uFa.value.fromArray(W.flap);return}let X=Math.min(.05,V.dt||0),K=P.pel[1];if(H!=null&&X){let G=(K-H)/X;D.set(0,-(G-C)*.012,0),C+=(G-C)*Math.min(1,X*20)}else D.set(0,0,0);H=K,D.y=Math.max(-.12,Math.min(.12,D.y-C*.05));let O=V.wind||[0,0,0];D.x+=O[0],D.y+=O[1],D.z+=O[2],w.addScaledVector(D.sub(b).multiplyScalar(130).addScaledVector(w,-12),X),b.addScaledVector(w,X),b.length()>.6&&b.setLength(.6),A.uSw.value.copy(b),A.uSm.value.copy(b).multiplyScalar(.39),A.uSm.value.y-=.03*Math.hypot(b.x,b.z),A.uSw.value.y-=.12*Math.hypot(b.x,b.z),A.uCm.value.copy(A.uSm.value),A.uCt.value.copy(A.uSw.value)}}}}}var rA=vn(Lr()),aA=vn(Yf()),oA=vn(qf()),lA=vn(Qf()),cA=vn(Jf());var jf={coco:{rd:{sp:-4,ch:-5,hd:-4,Y:.012},bounce:1.12,arm:1.08,len:.95,out:.03},sora:{rd:{sp:-6,ch:-7,hd:-7,arm:-16,el:-10,Y:.02},bounce:.9,arm:.88,head:2,twist:.9},yuna:{rd:{arm:-8,el:6},knee:1.03,elbow:-4,arm:.95,bounce:.92},rina:{rd:{sp:2,ch:3,hd:-5,arm:6},knee:1.07,kick:1.05,arm:1.12,lean:1.5},toki:{rd:{sp:4,ch:4,hd:5,arm:8,Y:-.015},len:.94,arm:1.1,lean:2},mata:{rd:{sp:1,ch:2,hd:3,el:4},knee:.97,elbow:5},biri:{rd:{sp:3,ch:4,arm:4,Y:-.02},out:.05,arm:1.12,bounce:1.1},kagami:{rd:{sp:-2,ch:-3,hd:7,arm:-5},twist:.85,elbow:3,arm:.92},sumi:{rd:{sp:-4,ch:-4,hd:9,arm:-11,el:4,Y:.008},len:.98,arm:.94,bounce:.94,out:-.02}},Kf={coco:{cad:1.06,sway:1.15},sora:{cad:.94,sway:.8,head:2},yuna:{sway:.85},rina:{sway:1.1},toki:{cad:1.05,head:2},mata:{cad:.96,head:2},biri:{cad:1.04,sway:1.1},kagami:{cad:.96,sway:.9,head:3},sumi:{cad:.97,sway:.75,head:3}},Zf={coco:{kick:1.1},sora:{kick:.88,glide:.03,breath:3},yuna:{glide:.02,breath:3},rina:{kick:1.05},toki:{rate:1.05,side:-1},mata:{kick:.95},biri:{kick:1.08},kagami:{roll:.95,side:-1},sumi:{kick:.9,glide:.02,breath:3}};var zs=Math.PI*2;var $f=(i,e)=>i.map((t,n)=>t-e[n]),Ov=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],ih=i=>{let e=Math.hypot(...i)||1;return i.map(t=>t/e)},ed=240,ul=44,zv=[.13,.14,.17],kv=[.62,.65,.7];function td(i,e,t,n,s,r){r&&(s=n,n=zv);let a=r?.64:1,o=r?kv:n,c=r?.16:.55,l=(u,p,v,T)=>i.line(u,p,T||n,(v||1)*a),f=e.dir([1,0,0]),m=(u,p)=>u.map((v,T)=>v+f[T]*p);for(let u of[e.rear,e.front]){let p=e.dir([0,1,0]),v=e.dir([0,0,1]),T=(g,h,y)=>u.map((S,A)=>S+(p[A]*Math.cos(g)+v[A]*Math.sin(g))*h+f[A]*y);for(let g=0;g<ul;g++){let h=g/ul*zs,y=(g+1)/ul*zs;l(T(h,e.radius,0),T(y,e.radius,0),1.7),g%2===0&&l(T(h,e.radius-.045,0),T(y+zs/ul,e.radius-.045,0),.7,o)}for(let g=0;g<10;g++){let h=e.spin+g/10*zs,y=g%2?.03:-.03;l(T(h,.02,y),T(h,e.radius-.045,0),c,o)}}for(let[u,p]of[[e.bb,e.seatTop],[e.seatTop,e.headTop],[e.bb,e.headLow],[e.headTop,e.headLow]])l(u,p,2.4,s);l(e.seatTop,e.tail.map((u,p)=>(u+e.nose[p])/2),1.6);for(let u of[.045,-.045])l(m(e.bb,u*.7),m(e.rear,u),1.2,s),l(m(e.seatTop,u*.4),m(e.rear,u),1.2,s),l(m(e.headLow,u*.8),m(e.front,u),1.4,s);i.poly([e.nose,e.tailL,e.tail,e.tailR],n,!0,r?2:1.5),l(e.headTop,e.stem,1.8),l(e.barL,e.barR,1.7);for(let u of["L","R"])l(e["bar"+u],e["hood"+u],1.9),l(e["hood"+u],e["lever"+u],1.9),l(e["lever"+u],e["drop1"+u],1.2),l(e["drop1"+u],e["drop2"+u],1.7),l(e.stem,e["pad"+u],.9),l(e["pad"+u],e["aero"+u],1.3),l(e["aero"+u],e["tip"+u],1.3);{let u=ih($f(e.armL,e.armR)),p=ih(Ov(f,u)),v=.082,T=m(e.bb,-.05);for(let g=0;g<16;g++){let h=y=>T.map((S,A)=>{let R=ih($f(u,f.map(_=>_*u.reduce((d,M,F)=>d+M*f[F],0))));return S+(R[A]*Math.cos(y)+p[A]*Math.sin(y))*v});l(h(g/16*zs),h((g+1)/16*zs),1)}l(T,m(e.rear,-.05),.6)}for(let u of["L","R"])l(e["bb"+u],e["arm"+u],2),l(e["arm"+u],e["pedal"+u],2.2);l(e.bbL,e.bbR,1.6)}var fl=Math.PI/180,Hv=(i,e,t)=>Math.max(e,Math.min(t,i)),en=(i,e,t)=>i+(e-i)*t,Gv=i=>(i=Hv(i,0,1),i*i*(3-2*i)),Dr=i=>{let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},sh=i=>[0,Math.cos(i*fl),Math.sin(i*fl)];function dl(i,e){let t=Gv((i+1.5)/4),n={w:-1,hy:0,amp:1,roll:0,pt:.06,tw:-.1,pdrop:0,sp:sh(en(3,9,t)),ch:sh(en(1,7,t)),hd:sh(en(10,-3,t)),br:.2,lo:-.9},s=(a,o)=>[.05*a,-Math.cos(o*fl),Math.sin(o*fl)],r={L:[en(24,74,t),en(30,86,t)],R:[en(6,-24,t),en(26,40,t)]};for(let[a,o]of[["L",1],["R",-1]]){let[c,l]=r[a],f=s(o,c-l+72-20*t);n["t"+a]=Dr(s(o,c)),n["s"+a]=Dr(s(o,c-l)),n["d"+a]=n["e"+a]=Dr(f),n["p"+a]=0,n["y"+a]=0;let m=Math.sin(e*9+o)*.06*(1-t);n["a"+a]=Dr([o*en(.85,.42,t),en(.12,-.75,t)+m,o>0?en(0,-.5,t):en(.1,.6,t)]),n["f"+a]=Dr([o*en(.7,.05,t),en(.3,-.05,t),en(.35,.9,t)]),n["g"+a]=0}return n}var nd={scooter:{name:"\u96FB\u52D5\u30B9\u30AF\u30FC\u30BF\u30FC",world:"real",side:2.3,half:[.3,.52,.88],mass:92,clear:.2,rest:.05,sag:.05,wheels:[[0,.64],[0,-.6]],base:1.24,top:8.3,acc:3,brake:6.5,grip:.85,act:"\u30D6\u30EC\u30FC\u30AD",seat:[0,.27,-.28],hands:[.255,.465,.115],far:[4.8,5.8,1.35],reach:1.7},ferry:{name:"\u6D6E\u304D\u821F",world:"tria",side:4.6,half:[1.1,.14,1.7],mass:210,clear:0,rest:.6,sag:.1,wheels:[[.85,1.35],[-.85,1.35],[.85,-1.35],[-.85,-1.35]],hover:1,top:7.5,acc:2.6,brake:3,grip:.3,act:"\u30D6\u30EC\u30FC\u30AD",deck:.14,far:[7,8.4,1.5],reach:2.9}};var ji=nd.scooter,id=ji.half[1],sd=Math.PI/180,rh=i=>[0,Math.cos(i*sd),Math.sin(i*sd)];function rd(i,e,t){let{L:n}=i,s=1/e,r=[ji.seat[0]*s,(ji.seat[1]+id)*s,ji.seat[2]*s],a=i.clamp((t.v||0)/8,0,1),o={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:0,tw:0,gL:0,gR:0,br:.2,sp:rh(9+4*a),ch:rh(16+5*a),hd:rh(3+2*a)};for(let[c,l]of[["L",1],["R",-1]]){let f=[l*.115*s-r[0],.305*s+n.ank-r[1],.12*s-r[2]],[m,u]=i.reach(i.hip(o,l),f,n.thigh,n.shin,[l*.1,1,.9]),p=i.norm([l*.12,.02,1]);o["t"+c]=m,o["s"+c]=u,o["d"+c]=o["e"+c]=p,o["p"+c]=0,o["y"+c]=l*.12;let v=[l*ji.hands[0]*s-r[0],(ji.hands[1]+id)*s-r[1],ji.hands[2]*s-r[2]];[o["a"+c],o["f"+c]]=i.arm(o,l,v,[l*.7,-1,-.2])}return o.lo=-r[1],i.place(o,i.frame({size:1,off:r,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}function ad(i,e,t){let{L:n}=i,s=t.ride,r=i.ss((t.go||0)/4),a=Math.sin(s.t*1.7)*.012,o=i.clamp(s.acc*.035,-.12,.12),c=i.clamp(s.side*.03,-.1,.1)+a,l=.03+.012*r+.006*Math.sin(s.t*2.3),f={w:-1,hy:0,amp:1,roll:0,pdrop:0,pt:-.1*r,tw:.05*r,gL:0,gR:0,br:.2,sp:i.norm([c*.9-(t.bank||0)*.6,1,o+.03+.05*r]),ch:i.norm([c*.6-(t.bank||0)*.8,1,o*.7+.02+.04*r]),hd:i.norm([a-(t.bank||0),1,.05])},m=[c*.8,n.ank+n.thigh+n.shin+.03-l,o*.8+.01];for(let[p,v]of[["L",1],["R",-1]]){let T=[v*(.1+.04*r)-m[0],n.ank-m[1],(v>0?.05+.06*r:-.03-.07*r)-m[2]],[g,h]=i.reach(i.hip(f,v),T,n.thigh,n.shin,[v*.25,0,1]),y=i.norm([v*.28,0,1]);f["t"+p]=g,f["s"+p]=h,f["d"+p]=f["e"+p]=y,f["p"+p]=0,f["y"+p]=v*.28;let S=.2+.2*r+v*c*1.5;f["a"+p]=i.norm([v*S,-1,-.06-o]),f["f"+p]=i.norm([v*(S*.7),-1,.22+.2*r-o])}let u=Math.sin(Math.PI*i.clamp(s.t/.35,0,1));return f.lo=-m[1],i.place(u>.01?i.blend(f,{...dl(1.5,s.t),lo:f.lo},u*.8):f,i.frame({size:1,off:m,bank:t.bank||0,slope:Math.tan(i.clamp(t.tilt||0,-1,1)),yaw:t.yaw,at:[0,0,0]}))}var Wb=Math.PI*2,od=(i,e,t)=>i+(e-i)*t,cd=(i,e,t)=>Math.max(e,Math.min(t,i)),pl=i=>(i=cd(i,0,1),i*i*(3-2*i)),Vv={nagi:{look:2.8,wide:.8,blink:3.6,smile:.12,breath:13,late:.9},ren:{look:1.7,wide:1.15,blink:2.7,smile:.3,breath:17,late:.12},kaya:{look:3.4,wide:.65,blink:4.4,smile:.05,breath:12,late:.4}},Wv={look:2.2,wide:1,blink:3.2,smile:.15,breath:15,late:.3},ld=["squint","knit","brow","sad","smile","shrug","tire"];function hd(i,e){let t={...Wv,...Vv[i]},n=(e||7)*7919%2147483647,s=()=>(n=n*16807%2147483647)/2147483647,r={x:0,y:0,hx:0,hy:0,blink:0,breath:0,wake:0,f:Object.fromEntries(ld.map(g=>[g,0]))},a=0,o=0,c=1,l=1.5,f=-1,m=0,u=0,p=0,v=0,T=4;return r.step=(g,h,y,S=0)=>{if(h=h||{},(c-=g)<0){let F=s()<.45,x=t.wide*(1-.8*S);a=F?0:(s()-.5)*1*x,o=F?0:(s()-.55)*.35*x,c=t.look*(.35+1.3*s()),Math.abs(a-r.x)>.3&&s()<.6&&f<0&&(f=0)}let A=y?y[0]:a,R=y?y[1]:o,_=1-Math.exp(-g/.035),d=1-Math.exp(-g/.32);r.x+=(A-r.x)*_,r.y+=(R-r.y)*_,r.hx+=(A*.55-r.hx)*d,r.hy+=(R*.5-r.hy)*d,f<0&&(l-=g)<0&&(f=0,m=s()<.18?1:0,l=t.blink*(.4+1.2*s())),f>=0&&(f+=g,r.blink=f<.07?pl(f/.07):f<.1?1:1-pl((f-.1)/.15),f>.27&&(r.blink=0,f=m?-0:-1,m&&(m=0,f=0))),(T-=g)<0&&(v=s()<.5?0:.35+.5*s(),T=3+4*s()),p+=(v-p)*(1-Math.exp(-g/.7));for(let F of ld){let x=F==="squint"||F==="shrug"?.12:F==="smile"||F==="sad"?t.late:.3;r.f[F]+=((h[F]||0)-r.f[F])*(1-Math.exp(-g/x))}u=(u+g*od(t.breath,38,r.f.tire)/60)%1;let M=u<.4?pl(u/.4):1-pl((u-.4)/.5);return r.breath=(M-.45)*od(1,1.8,r.f.tire),r.wake+=g,r.smile=cd(t.smile+.35*p+r.f.smile*.75-r.f.sad*.5,0,1),r},r}var ml=5,ud=i=>{let e=Sl[i]||Sl[wl(i)]||[],t=[];for(let n=0;n<ml;n++){let[s,r,a,o,c]=e[n]||[0,1,0,0,0];t.push(new Je(s,1/r,a,o),new Je(c,0,0,0))}return{value:t}},fd=()=>({value:Array.from({length:ml*2},(i,e)=>new Je(0,e%2?0:1,0,0))}),gl=`uniform vec4 uFig[${ml*2}];void figs(vec3 p,out vec3 s,out vec3 d){s=vec3(1.,1.,0.);d=vec3(0.);float g=1.-smoothstep(.13,.19,abs(p.x))*smoothstep(1.10,1.17,p.y);for(int i=0;i<${ml};i++){vec4 a=uFig[i*2];float t=(p.y-a.x)*a.y,k=exp(-t*t)*g;vec3 m=vec3(a.zw,uFig[i*2+1].x)*k;s+=m;d-=m*(2.*t*a.y);}}
vec3 fig(vec3 p){vec3 s,d;figs(p,s,d);return vec3(p.x*s.x,p.y,-.01+(p.z+.01)*s.y+s.z);}
vec3 fign(vec3 p,vec3 n){vec3 s,d;figs(p,s,d);float x=n.x/s.x,z=n.z/s.y;return vec3(x,n.y-p.x*d.x*x-((p.z+.01)*d.y+d.z)*z,z);}
`;var md={nagi:{lipY:1.3825,mouthW:.0092,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,fold:[1.4557,-.00126,-.0113,.0041],tip:"#5aa3b3",shine:"#bcd6ea",cast:"#2b303e",nape:1},ren:{lipY:1.3825,mouthW:.0106,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#8a5a3c",shine:"#e0cdbb",cast:"#3a2b25",nape:0},kaya:{lipY:1.3825,mouthW:.0088,eyeY:1.4421,eyeX:.0345,cheekY:1.4175,tip:"#5a4a52",shine:"#c6cbdc",cast:"#1f1d24",nape:0}},Xv={bare:{lip:["#e08f86",.44],cheek:["#f0a090",.22],lid:["#c98a78",0]},day:{lip:["#d8705f",.55],cheek:["#f08e7c",.36],lid:["#c07a62",.32]},full:{lip:["#c23a3e",.85],cheek:["#ec7a70",.38],lid:["#8a4a48",.6]}},Yv={},gd=i=>!!md[i]&&!un,Hs=i=>new te(...[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255)),ah=([i,e])=>{let t=Hs(i);return new Je(t.x,t.y,t.z,e)};function hh(i,e,t){let n={...Xv[t],...(Yv[e]||{})[t]||{}};i.uLipC.value.copy(ah(n.lip)),i.uChk.value.copy(ah(n.cheek)),i.uLid.value.copy(ah(n.lid))}var oh={fair:{tone:"#fdeee4",mark:[0,0,.12]},base:{tone:"#f9e0d4",mark:[0,0,0]},warm:{tone:"#f3d2b8",mark:[0,0,0]},tan:{tone:"#f2cfb8",mark:[.6,.3,.08]},deep:{tone:"#d6ab90",mark:[.3,0,0]}},qv={nagi:{tone:"#fae1d4",mark:[.3,.5,.04]},ren:{tone:"#fce3d6",mark:[.1,0,.2]},kaya:{tone:"#f0cdb4",mark:[.4,0,.03]}};function uh(i,e,t){let n=oh[t]||qv[e]||oh.base,s=Hs(n.tone),r=Hs(oh.base.tone);i.uSkin.value.copy(s).divide(r),i.uMark.value.set(...n.mark,0)}var vd=`float h1(float x){return fract(sin(x*127.1)*43758.5);}float nz(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// \u3048\u308A\u3042\u3057\u306E\u4E0B\u306E\u7AEF\u3092\u3001\u6BDB\u675F\u3054\u3068\u306B\u3068\u304C\u3089\u305B\u308B
bool nape(float u,vec3 q){if(q.z>-.022||q.y>1.37)return false;float f=fract(u*1.1),r=h1(floor(u*1.1)+3.);return q.y<1.285+.022*r+.055*abs(f*2.-1.);}`,lh=[[-138,36,.35,.07,.045,9],[146,32,.388,.055,.045,8],[92,22,.285,.1,.06,4],[-100,20,.255,.06,.05,4],[38,24,.375,.05,.1,5],[0,30,.506,.026,.024,3],[0,19,.452,.016,.022,1.2],[-46,26,.572,.045,.026,9],[54,28,.64,.085,.055,7],[4,26,.68,.1,.085,6],[150,26,.625,.09,.08,6],[-150,26,.62,.09,.08,6],[180,12,.372,.055,.035,-4],[100,9,.61,.1,.09,-3]],ch=[[0,52,.165,.045,.05,8],[96,34,.248,.045,.05,8],[-78,36,.225,.055,.05,7],[40,26,.362,.055,.035,6],[140,34,.372,.05,.035,6],[-42,26,.378,.06,.04,4]],dd=[[.15,1.185,.06,1.105],[.155,1.15,.085,1.045],[-.15,1.18,-.075,1.085],[-.155,1.135,-.105,1.01],[.13,1.01,.035,.975],[-.125,.985,-.03,.955],[.215,1.17,.3,1.08],[-.215,1.175,-.31,1.06],[.225,1.02,.31,.98],[-.23,.995,-.3,.965]],pd=[[.012,.812,.085,.835],[.014,.795,.075,.775],[.09,.8,.13,.73],[.025,.76,.04,.7],[.33,.82,.26,.79],[.32,.775,.27,.72]],Qv=i=>i.toFixed(4),ks=(i,e,t,n)=>`const vec${n-t} ${i}[${e.length}]=vec${n-t}[${e.length}](${e.map(s=>`vec${n-t}(${s.slice(t,n).map(Qv).join(",")})`).join(",")});`,Jv=`${ks("LA",lh,0,3)}${ks("LB",lh,3,6)}${ks("RA",ch,0,3)}${ks("RB",ch,3,6)}${ks("FO",dd,0,4)}${ks("PA",pd,0,4)}
float hump(float A,float y,vec3 a,vec3 b){float d=abs(A-a.x);d=min(d,360.-d)/a.y;float e=(y-a.z)/(y>a.z?b.x:b.y),r=d*d+e*e;return b.z*exp(-r*(.5+.5*r));}
float crease(vec2 p,vec4 s){vec2 a=p-s.xy,b=s.zw-s.xy;float t=clamp(dot(a,b)/dot(b,b),0.,1.),w=.0085*(1.-.65*t),d=length(a-b*t)/w;return exp(-d*d)*(1.-t*.75);}
// \u4F53\u306E\u8D77\u4F0F\uFF08m\uFF09\u3002q\uFF1D\u3082\u3068\u306E\u59FF\u52E2\u3067\u306E\u5834\u6240
float hill(vec3 q,float skin){float h=0.,ax=abs(q.x);if(skin>.5){if(q.y<.80&&q.y>.10&&ax<.2){float bz=q.y<.515?-.032+.0604*(q.y-.101):-.007+.0198*(q.y-.515),A=degrees(atan(ax-.077,q.z-bz));for(int i=0;i<${lh.length};i++)h+=hump(A,q.y,LA[i],LB[i]);}else if(ax>.13&&ax<.5&&q.y>1.1){float A=degrees(atan(q.z+.0255,q.y-1.275));for(int i=0;i<${ch.length};i++)h+=hump(A,ax,RA[i],RB[i]);}return h*uDef*.001;}
if(uWear<.5||q.y<.6||ax>.2&&q.y>1.1)return 0.;if(q.y>.8949){vec2 p=vec2(atan(q.x,q.z)*.128,q.y);for(int i=0;i<${dd.length};i++)h+=crease(p,FO[i]);return h*.0042;}vec2 p=vec2(atan(ax,q.z)*.128,q.y);for(int i=0;i<${pd.length};i++)h+=crease(p,PA[i]);return h*.0038;}`,jv=`${Qi}
uniform sampler2D map;uniform vec3 uHot,uTip,uShine;uniform vec3 uCast;uniform float uOpen,uMus,uTuft,uHead,uDef,uWear,uNape;uniform vec3 uSkin;uniform vec4 uMo,uFold,uMark,uLipC,uChk,uLid,uAtF;varying vec2 vU;varying vec3 vS,vN,vP,vH,vB,vSb,vMo,vHc;varying float vAct,vGw;${vd}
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
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);}`;function xd(i,e,t,n,s,r=.5){let a=md[i],o={uFold:{value:new Je(...a.fold||[0,0,0,0])},uOpen:{value:0},uGrip:{value:0},uFig:ud(i),uCast:{value:Hs(a.cast)},uNape:{value:a.nape},uDef:{value:r},uWear:{value:1},uTuft:{value:a.tuft||60},uHead:{value:s},uSkin:{value:new te(1,1,1)},uMark:{value:new Je},uTip:{value:Hs(a.tip)},uShine:{value:Hs(a.shine)},uGaze:{value:new te},uFace:{value:new Je},uLipC:{value:new Je},uChk:{value:new Je},uLid:{value:new Je},uAtF:{value:new Je(a.lipY,a.mouthW,a.eyeX,a.cheekY)}};hh(o,i,"bare"),uh(o,i);let c=`uniform vec3 uGaze;uniform vec4 uFace,uAtF;attribute vec3 shade;vec3 mime(){vec3 q=(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)}+vec3(0.,1.38627,-.02471),o=vec3(0.);if(sway>.004||q.y<1.36||q.z<0.||abs(shade.b-.353)<.004)return o;float x=abs(q.x),s=sign(q.x),br=exp(-pow((q.y-1.481)/.015,2.))*smoothstep(.09,.06,x),inn=smoothstep(.048,.016,x);
o.y+=br*(uFace.x*.0065+uFace.w*(.0075*inn-.002)-uFace.y*.0045*inn);o.x-=s*br*uFace.y*inn*.0045;float ck=exp(-pow((x-.043)/.024,2.)-pow((q.y-1.422)/.011,2.));o.y+=ck*uFace.z*.0042;vec2 m=vec2(x-uAtF.y,q.y-uAtF.x);o.y-=exp(-dot(m/.0075,m/.0075))*uFace.w*.0034;return o*${s.toFixed(4)};}
`,l=m=>m.replace("attribute vec3 shade;","").replace("vec3 place(){vec3 p=uLo+position*uSz+(",c+"vec3 place(){vec3 p=uLo+position*uSz+vec3(uGaze.xy*step(.1,glow),uGaze.z*step(.04,glow)*(1.-step(.07,glow)*step(glow,.1)))*step(glow,.14)+mime()+(");return{mat:new At({uniforms:Object.assign({},e.uniforms,It,t,o),side:Et,fragmentShader:jv,vertexShader:`attribute vec3 cm;uniform float uAct[${n}];uniform vec3 uSun;varying vec3 vH,vB,vSb,vMo,vHc;varying float vAct,vGw;`+yd(l(e.vertexShader)).replace(/void main\(\)\{/,`void main(){vAct=cm.z*uAct[int(cm.y+.5)];vGw=glow;vB=normal;vSb=normalize(vec3(dot(bone(vec3(1.,0.,0.),0.),uSun),dot(bone(vec3(0.,1.,0.),0.),uSun),dot(bone(vec3(0.,0.,1.),0.),uSun)));vHc=bone(uLo+position*uSz-vec3(0.,1.432,-.012),0.);{vec3 o=uLo+position*uSz+(mb*uMo.x+ma*uMo.y+mh*uMo.z+ms*uMo.w)-vec3(0.,1.38627,-.02471);o=o/${s.toFixed(4)}+vec3(0.,1.38627,0.);float k=max(uMo.z,uMo.y)/.03,x2=o.x*o.x;vMo=vec3(o.x,k,o.y-(${a.lipY.toFixed(4)}-.0008+.0072*k-x2*8.*k));}vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${s.toFixed(4)};`)}),U:o}}var Kv=gl+`uniform float uGrip;vec3 roll(vec3 p,vec2 c,float a){float s=sin(a),k=cos(a);p.xy=c+mat2(k,s,-s,k)*(p.xy-c);return p;}
vec3 fist(vec3 p,vec3 c){if(uGrip<.01||p.x>-.575||p.y<1.15)return c;vec2 q=p.xy;if(q.x>-.636&&q.y<1.2625-.35*max(0.,-.60-q.x)&&p.z>-.024)return roll(c,vec2(-.585,1.252),.42*uGrip*smoothstep(-.583,-.600,q.x));c=roll(c,vec2(-.6420,1.2570),1.20*uGrip*smoothstep(-.634,-.647,q.x-.35*(q.y-1.257)));return roll(c,vec2(-.6170,1.2680),.62*uGrip*smoothstep(-.609,-.624,q.x));}
`,yd=i=>i.replace("vec3 place(){",Kv+"vec3 place(){").replace("p=bone(p,1.);","p=bone(fig(fist(p,p)),1.);").replace("vec3 nor(){vec3 n=normalize(bone(normal,0.));","vec3 bent(){vec3 b=uLo+position*uSz;if(uGrip<.01||b.x>-.5)return fign(b,normal);return fist(b,b+normalize(normal)*.001)-fist(b,b);}vec3 nor(){vec3 n=normalize(bone(bent(),0.));").replace("vec3 n=normalize(bone(normal,0.)),p=place()","vec3 n=normalize(bone(bent(),0.)),p=place()");function _d(i,e){let t=i.attributes.glow,n=[];for(let a=0;a<t.count;a+=3){let o=t.getX(a);o>.06&&o<.1&&n.push(a,a+1,a+2)}let s=new zt;for(let a in i.attributes)s.setAttribute(a,i.attributes[a]);s.setIndex(n);let r=new bt(s,new At({uniforms:e.mat.uniforms,side:Et,transparent:!0,depthWrite:!1,vertexShader:"varying float vFc;"+e.mat.vertexShader.replace(/\}\s*$/,"{float x=uLo.x+position.x*uSz.x;vFc=smoothstep(.12,.45,dot(normalize(bone(vec3(sign(x)*.5,0.,.87),0.)),normalize(cameraPosition-vP)));float w=gl_Position.w-.035;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}"),fragmentShader:"varying float vFc;"+e.mat.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a=.42*vFc;}")}));return r.frustumCulled=!1,r.renderOrder=3,r}function Md(i,e,t,n=1,s={}){let r=i.material,a=new bt(i.geometry,new At({side:Tt,uniforms:Object.assign({},r.uniforms,It,e,{uPx:{value:42e-5},uTuft:{value:60},uGrip:s.uGrip,uFig:s.uFig}),vertexShader:"attribute vec3 shade;varying vec3 vH;varying float vT;"+yd(r.vertexShader).replace(/void main\(\)\{/,`void main(){vT=abs(shade.b-.353)<.004?uv.x*uTuft:-1.;vH=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))/${t.toFixed(4)};`).replace("attribute","uniform float uTuft;attribute").replace(/\}\s*$/,"if(vT>=0.){float w=gl_Position.w+.045;gl_Position.z=(projectionMatrix[2][2]*-w+projectionMatrix[3][2])/w*gl_Position.w;}}").replace("max(.0011,-e.z*uPx)","max(.0003,-e.z*uPx*(abs(shade.b-.353)<.004?.8:distance(shade,vec3(.941,.690,.643))<.03?(uLo.y+position.y*uSz.y>1.33?.5:.75):1.))"),fragmentShader:`${Qi}${vd}varying vec3 vL,vH;varying float vT;void main(){${n?"if(vT>=0.&&nape(vT,vH))discard;":""}vec3 l=mix(uGndC,uSkyC,.6)+uSunC*.5;float nose=vT<0.&&vH.y>1.372&&vH.y<1.46&&vH.z>.03&&abs(vH.x)<.05?1.:0.;gl_FragColor=vec4(fogged(mix(mix(vL,vec3(.50,.52,.64),.22),vec3(.86,.60,.56),nose)*clamp(l*1.05,0.,1.1),vP),1.);}`.replace("varying vec3 vL,vH;","varying vec3 vL,vH,vP;")}));return a.frustumCulled=!1,a}var Td=window.LightJoints,fh=window.LightGait,Gs=window.LightStride,Zv=window.LightStand,vl=window.LightWeight,Ki=window.LightPeople,gh=window.TriCore,Fn=window.TriBike,Fr=window.TriSwim,Nr=window.TriBody,bn=window.TriMuscle,$v={...jf,...Vh},ex={...Kf,...Wh},tx={...Zf,...Xh},{clamp:dn,mix:_l,ss:dh,soft:xA,sub:Br,add:ph,len:xl,reach:nx,norm:bd,lerp:Ad}=gh,ix={rina:1.6,yuna:1.2,kagami:1.3,asa:1.6,...Gh},wd=[["L","left",1],["R","right",-1]],mh=(i,e,t)=>{if(t<=0)return i;if(t>=1)return e;let n={};for(let s in e){let r=i[s],a=e[s];n[s]=r==null?a:typeof a=="number"?_l(r,a,t):a.map((o,c)=>_l(r[c],o,t))}return n};Ki.TABLE.asa=Ki.TABLE.asa||{body:{H:168},move:{},wear:{}};for(let i in Xr)Ki.TABLE[i]={body:{...Xr[i]},...Hh[i]},Nr.MADE[i]=kh[i];var vh=i=>Object.assign({},Ki.get(i,"body"),Nr.BASE,Nr.MADE[i]);function Sd(i,e){let t=Object.assign(vh(i),e||{});return Object.assign(Ki.TABLE[i].body,t,Nr.girths(t)),Nr.body(t)}async function Ed(i){let e=await Xf(i),t={};for(let n of e.ids)t[n]=Sd(n);return{ids:e.ids,body:n=>t[n],flesh:vh,shape:(n,s)=>t[n]=Sd(n,s),make:n=>cx(e,n,t[n])}}var sx=(i,e,t,n,s,r)=>{if(!as[i])return Zv.joints(i==="asa"?"rina":i,e,t,n);let a=Ki.sway(r&&Tl[i]?Object.assign({},as[i],Tl[i]):as[i],i,n),o=Object.assign({},a,{ch:[a.ch[0],a.ch[1],a.ch[2]-.012*t],br:.25*t});if(s){let c=Math.sin(n*.37)*.6+Math.sin(n*.83+1)*.4,l=s.f.shrug;o.ch=[a.ch[0]-.012*c,a.ch[1],a.ch[2]-.016*s.breath+.05*l],o.sp=[a.sp[0]+.01*c,a.sp[1],a.sp[2]],o.pdrop=a.pdrop*(1+.25*c),o.hy=a.hy+s.hx,o.hd=[a.hd[0]+.012*c+.03*s.hx,a.hd[1],a.hd[2]-s.hy*.8+.06*l],o.br=.35*s.breath+.9*l;for(let f of r?["aL","fL"]:["aL","aR","fL","fR"])o[f]=[a[f][0]*(1+.05*s.breath-.35*l),a[f][1],a[f][2]+.012*c+(f[0]==="f"?.12:.05)*l]}return Td.joints({q:o,yaw:e,bank:0},[0,0,0])},rx=`vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 n=normalize(vN),v=normalize(cameraPosition-vP),b=t.rgb;if(dot(n,v)<-.15)n=-n;
float d=dot(n,uSun),sh=shadow(vP,n),l=smoothstep(-.18,.42,d)*sh,up=n.y*.5+.5,skin=vBare;vec3 a=mix(uGndC,uSkyC,mix(.5,up,.7)),L=a+uSunC*l*.82;for(int i=0;i<6;i++){vec3 q=uLamp[i].xyz-vP;float r=length(q);L+=uLampC*uLamp[i].w*(.35+.65*smoothstep(-.1,.6,dot(n,q/r)))/(1.+r*r*.09);}
vec3 c=b*L;c+=b*vec3(.13,.03,.01)*skin*exp(-d*d*9.)*sh;float h=max(0.,dot(n,normalize(uSun+v)));c+=uSunC*(skin*.03*pow(h,22.)+vHair*(.05+b*.6)*pow(h,16.)*.5)*l;c+=uSkyC*.16*pow(1.-max(0.,dot(n,v)),3.2)*(.35+.65*up);if(vEye>.99)c=mix(c,b*mix(vec3(1.),L,.5),.75);
c=mix(c,uHot,uMus*vAct*.62);gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),1.);`,ax=`${Qi}
uniform sampler2D map;uniform vec3 uInk,uHot;uniform float uTint,uW,uFace,uMus;varying vec3 vB,vS,vP,vN;varying vec2 vU;varying float vSash,vEye,vAct,vSkin,vHair,vBare;
void main(){if(vSash>.5)discard;${un?"":`{${rx}return;}`}vec4 t=texture2D(map,vU);if(t.a<.45)discard;vec3 d=fwidth(vB),e=smoothstep(d*(uW-.6),d*(uW+.7),vB);float l=(1.-min(e.x,min(e.y,e.z)))*(1.-.62*smoothstep(.07,.3,max(d.x,max(d.y,d.z))));if(vEye>.99&&!(t.r>.62&&t.r-t.b>.045&&t.g>.5*t.r)){gl_FragColor=vec4(t.rgb,1.);return;}
l*=1.-.7*vSkin;float day=step(.5,dot(uBg,vec3(.3,.6,.1))),v=max(t.r,max(t.g,t.b));vec3 h=t.rgb/max(v,.25),n=normalize(cross(dFdx(vP),dFdy(vP)));float s=.86+.28*max(0.,dot(n,normalize(vec3(.35,.8,.45))));
vec3 c=day>.5?mix(uInk,pow(h,vec3(1.35))*.62*mix(.55,1.,smoothstep(.15,.6,v)),max(uTint,.6)*.88):mix(mix(uInk,h,uTint*.75),uInk,.18),f=mix(uBg,day>.5?h*mix(.34,1.,smoothstep(.04,.95,v)):c,uFace*(day>.5?2.2:1.))*s;
float a=uMus*vAct;c=mix(c,uHot,min(1.,a*1.25));f=mix(f,uHot,a*.62);gl_FragColor=vec4(mix(f,c,l),1.);}`,yl=[[2,.75],[3,1.07],[4,1.35],[5,1.5],[6.5,1.93]],ox=i=>{i=dn(i,2,6.5);let e=0;for(;e<yl.length-2&&i>yl[e+1][0];)e++;let[t,n]=yl[e],[s,r]=yl[e+1];return Math.min(1,_l(n,r,(i-t)/(s-t))/Gs.stepLen(i))},lx=i=>(i.aR=bd(Ad(i.aR,[-.34,-.9,-.26],.68)),i.fR=bd(Ad(i.fR,[-.16,-.3,.94],.68)),i);function cx(i,e,t){let n=i.make(e),s=n.h,r=new Kt,a=new Float32Array(bn.N*2),o={uInk:{value:new rt(1,1,1)},uBg:It.uBg,uTint:{value:1},uW:{value:1.1},uFace:{value:.32},uMus:{value:0},uHot:{value:new rt(1,.36,.12)},uAct:{value:a}},c=vh(e),l=n.body.geometry.toNonIndexed(),f=l.attributes.position,m=f.count,u=l.attributes.si.array,p=l.attributes.sw.array,v=l.attributes.normal.array,T=l.attributes.mu.array,g=n.U.uLo.value,h=n.U.uSz.value,y=new Float32Array(m*3);for(let k=0;k<m;k++){let Z=0;for(let ue=1;ue<4;ue++)p[k*4+ue]>p[k*4+Z]&&(Z=ue);let ie=g.x+f.getX(k)*h.x,re=g.y+f.getY(k)*h.y,Y=g.z+f.getZ(k)*h.z,se=l.attributes.sway.array[k]>0,[q,ee]=se?[0,0]:bn.where(ie,re,Y,v[k*3+2]/127,v[k*3+1]/127,qn[u[k*4+Z]]);y[k*3]=k%3,y[k*3+1]=q+(ie<0?bn.N:0),y[k*3+2]=ee,q===8&&ee>0&&(T[k*4]=(ie>0?0:4)+3,T[k*4+1]=Math.round(ee*127))}l.setAttribute("cm",new Rt(y,3)),l.deleteAttribute("line");let S=n.body.material,A=gd(e)?xd(e,S,o,bn.N*2,os[e]||.9,dn(.5+(c.muL-1)*.9+(1-c.fat)*.5,.2,1.1)):null,R=A?A.mat:new At({uniforms:Object.assign({},S.uniforms,It,o),side:Et,fragmentShader:ax,vertexShader:`attribute vec3 cm;uniform float uAct[${bn.N*2}];varying vec3 vB;varying float vSash,vEye,vAct,vSkin,vHair,vBare;`+S.vertexShader.replace(/void main\(\)\{/,"void main(){vB=vec3(cm.x<.5?1.:0.,abs(cm.x-1.)<.5?1.:0.,cm.x>1.5?1.:0.);vAct=cm.z*uAct[int(cm.y+.5)];vSash=step(.2,glow)*step(glow,.3);vHair=step(.004,sway);vBare=step(distance(shade,vec3(.941,.69,.643)),.03);{vec3 q=vec3(0.,1.38627,-.02471)+(uLo+position*uSz-vec3(0.,1.38627,-.02471))*"+(.9/(os[e]||.9)).toFixed(4)+";vSkin=step(sway,.01)*smoothstep(1.36,1.375,q.y)*step(q.y,1.53)*step(0.,q.z);vEye=step(sway,.01)*step("+(os[e]?".036":".055")+",q.z)*step("+(os[e]?"1.392":"1.41")+",q.y)*step(q.y,1.476)*step(abs(q.x),.08);}")}),_=new bt(l,R);_.frustumCulled=!1,r.add(_),A&&r.add(Md(n.line,{},os[e]||.9,A.U.uNape.value,A.U),_d(l,A));let d=A?hd(e,e.charCodeAt(0)+e.length):null,M={color:new rt(1,1,1)},F=new Os(ed);r.add(F.mesh),F.mesh.visible=!1;let x=new rt,b=fh.create({},s),w=Gs.create($v[e]||{},s),D=vl.create(ix[e],Ki.get(e,"wear")),H=bn.create(),C=Fn.create(ex[e],s),P=Fr.create(tx[e],s),N=w.st.len||1;Gs.stand(w,0),Gs.go(w);let V=0,W=2,X="",K=0,O={k:0},L=new te,z=k=>n.bone(k,L).toArray(),G=(k,Z,ie)=>Td.joints({q:k,yaw:Z,lo:k.lo,bank:-(ie||0)},[0,0,0]),j=Xr[e]?3:2;function J(k,Z,ie,re){let Y=ph(Z,k.hiL.map((ee,ue)=>(ee+k.hiR[ue])/2*s)),se={dt:0,bb:ie.bb,wind:ie.wind,lid:ie.lid,blink:ie.blink,smile:ie.smile},q=Z;for(let ee=0,ue=re?j:1;ee<ue;ee++){n.set(k,q,se);let _e=z("leftUpperLeg"),he=z("rightUpperLeg");if(q=q.map((Ae,Me)=>Ae+Y[Me]-(_e[Me]+he[Me])/2),re)for(let[Ae,Me]of wd){let we=z(Me+"UpperArm"),Ge=z(Me+"LowerArm"),le=z(Me+"Hand"),B=Y.map((je,Be)=>je-(_e[Be]+he[Be])/2),xe=ph(we,B),Se=Br(k["el"+Ae],k["sh"+Ae]),[Ie,me]=nx(xe,re[Ae],xl(Br(Ge,we)),xl(Br(le,Ge)),Se);k["el"+Ae]=ph(k["sh"+Ae],Ie,.25),k["fd"+Ae]=me}}return n.set(k,q,ie),q}{let k=[0,1].map(Z=>{let ie=Fn.create({},s);for(let ue=0;ue<90;ue++)Fn.step(ie,{v:9,lean:Z},.05);let re=Fn.body(ie,Fn.pose(ie),{unit:1,at:[0,0,0]});J(re,[0,0,0],{dt:0});let Y=z("leftUpperArm"),se=z("rightUpperArm"),q=z("leftLowerArm"),ee=z("leftHand");return{sh:[(Y[0]-se[0])/2/s,((Y[1]+se[1])/2-Fn.GEOM.bb)/s,(Y[2]+se[2])/2/s],ua:xl(Br(q,Y))/s,fa:xl(Br(ee,q))/s}});Fn.tune(C,k[0].sh,k[1].sh,k[0].ua,k[0].fa)}return{id:e,root:r,look:o,bikeMat:M,dressy:!!A,makeup:k=>A&&hh(A.U,e,k),skin:k=>A&&uh(A.U,e,k),body:t,act:H.act,bike:C,run:w,get hit(){return X},get stroke(){return P.ph},head:()=>n.bone("head"),bone:k=>n.bone(k),set(k,Z,ie){X="";let re=k.yaw,Y=Math.sin(re),se=Math.cos(re),q=[k.x,k.y,k.z];V+=((k.air?1:0)-V)*(1-Math.exp(-ie/.07)),(W-=ie)<-.14&&(W=2+Math.random()*3);let ee={dt:ie,wind:[0,0,0],blink:W<0?1:0,lid:W<0?1:0,smile:k.joy?.7:.15,mouth:0,ef:0};if(F.mesh.visible=k.mode==="bike"&&!k.ride,d){let ue=null;if(k.look){let Ge=n.bone("head",L),le=k.look[0]-Ge.x,B=k.look[1]-Ge.y-.06,xe=k.look[2]-Ge.z,Se=Math.atan2(le*Math.cos(re)-xe*Math.sin(re),le*Math.sin(re)+xe*Math.cos(re));ue=[dn(Se,-.95,.95),dn(Math.atan2(B,Math.hypot(le,xe)),-.4,.4)]}let _e=d.step(ie,k.feel,ue,k.v>.5?1:0),he=_e.f,Ae=A.U;ee.blink=ee.lid=Math.max(_e.blink,.42*he.squint),ee.smile=Math.max(_e.smile,k.joy?.85:0),ee.bb=_e.breath*1.1;let Me=dn((_e.x-_e.hx)*1.5,-1,1),we=dn((_e.y-_e.hy)*2.4,-1,1);Ae.uGrip.value=k.hold?1:0,Ae.uOpen.value=dn((ee.smile-.3)*4,0,1),Ae.uGaze.value.set(.0046*Me,.003*we,-.007*dn(ee.blink*2-1,0,1)),Ae.uFace.value.set(he.brow-.35*he.squint+.06*_e.breath,he.knit+.3*he.squint,he.squint+.5*ee.smile,he.sad)}if(k.ride){let ue=k.go||0;ee.wind=[-Y*ue*.035,.012*ue,-se*ue*.035],k.ride.kind==="scooter"?J(rd(gh,s,k),q,ee,k.ride.hands):J(ad(gh,s,k),q,ee),bn.rest(H,ie)}else if(k.mode==="bike"){let ue=Math.tan(dn(k.tilt||0,-1,1)),_e=!k.coast&&!k.air&&!k.dash&&ue>(O.k>.5?.04:.08)&&k.v<9&&k.v>.8?1:0;O.k=_e,Fn.step(C,{v:k.v,lean:k.dash?1:0,stand:_e,coast:k.coast,air:k.air},ie);let he=Fn.pose(C),Ae={yaw:re,bank:k.bank||0,slope:ue},Me=Fn.body(C,he,{unit:1,at:[0,0,0],...Ae}),we=Fn.parts(C,{at:q,...Ae});ee.wind=[-Y*k.v*.035,.012*k.v,-se*k.v*.035],J(Me,q,ee,{L:we.wristL,R:we.wristR}),bn.rest(H,ie);let Ge=M.color.getRGB(x,Ut).toArray(),le=o.uInk.value.toArray();F.begin(),td(F,we,0,Ge,le.map((B,xe)=>_l(B,Ge[xe],.45)),!un),F.end()}else if(k.mode==="swim"){let ue=Math.sin(Z*1.7)*.05;k.dash&&!P.one&&P.push<.6&&Fr.pull(P),Fr.step(P,{v:k.v,under:k.surf?0:1,push:k.dash?1:dn(k.v/3.4,0,.85)},ie);let _e=dh(P.sp),he=Fr.body(P,Fr.pose(P,{}),{unit:1,at:[0,0,0],yaw:re,pitch:k.pitch||0,bank:k.bank||0});P.hit&&k.surf&&(X=P.hit),ee.wind=[-Y*k.v*.05+se*ue,.07*(1-_e)-(k.vy||0)*.05,-se*k.v*.05-Y*ue],J(he,q,ee),bn.rest(H,ie)}else{let ue=k.v,_e=dh((ue-1.9)/.9),he=ie?(ue-K)/ie:0;K=ue,fh.step(b,Math.min(ue,2.4),ie,k.slope||0),w.st.len=N*ox(Math.max(ue,2.2)),Gs.step(w,{v:Math.max(ue,2.2),a:dn(k.acc==null?he:k.acc,-5,5),slope:k.slope||0},ie),!k.air&&ue>.4&&(X=ue>2.2?w.hit:b.hit);let Ae=k.hold?lx:le=>le,Me=_e<1?G(Ae(fh.pose(b,Math.sin(Z*1.7)*.4)),re):null;if(_e>0){let le=Gs.pose(w,{dig:dn((ue-4.5)/3.5,0,.55)});k.air&&(w.load=0),vl.body(D,w,le,ie);let B=G(Ae(le),re,k.bank);Me=Me?mh(Me,B,_e):B}let we=dn(1-ue/.5,0,1);we>0&&(Me=mh(Me,sx(e,re,Math.sin(Z*1.7),Z,d,k.hold),we)),V>.01&&(Me=mh(Me,G(dl(k.vy||0,Z),re),dh(V))),k.air||_e<=0?bn.rest(H,ie):bn.step(H,w,ie,{acc:k.acc||0,slope:k.slope||0});let Ge=w.v;w.v=ue/s,vl.soft(D,w,Me,re,ie),w.v=Ge,wd.forEach(([le],B)=>{let xe=H.act[le],Se=D.mu,Ie=vl.P.bulge;Se[B*4][0]=Ie[0]*xe[1]*c.muL,Se[B*4+1][0]=Ie[1]*xe[2]*c.muL,Se[B*4+2][0]=Ie[2]*xe[3]*c.muL,Se[B*4+3][0]=.006*xe[8]*c.muU}),ee.weight=D,n.set(Me,q,ee)}this.lid=ee.lid,a.set(H.act.L,0),a.set(H.act.R,bn.N)}}}var hx={none:0,poplin:1,jersey:2,linen:3,denim:4,rib:5,organza:6,tights:7,skin:8,leather:9,rubber:10,wood:11,mesh:12,seer:13},ux=`${gl}attribute vec4 si,sw;attribute vec3 ex;uniform vec4 uB[66];uniform vec4 uBr;uniform vec3 uLo,uSz,uAt,uSway,uHip;uniform vec4 uStick;uniform vec3 uGrip,uHang[2],uJ[6],uArm[6];uniform float uDent,uH,uGrow,uPad,uEdge,uCape;uniform vec2 uLift,uSheet,uTuck,uDrape;varying vec2 vU,vM;varying vec3 vN,vP;varying float vY,vS;uniform float uDen;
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
void main(){vU=uv;vM=uv*uSheet;vec3 q=uLo+position*uSz+normal*uGrow,p=put(q),n=normalize(bone(uCape>0.?normal:fign(q,normal),0.));if(uStick.w>.5){/* \u624B\u306B\u6301\u3064\u9577\u3044\u7269\uFF1A\u306B\u304E\u308B\u6240\u304B\u3089\u3001uStick \u306E\u5411\u304D\u3078\u307E\u3063\u3059\u3050 */vec3 d=uStick.xyz,a=normalize(cross(vec3(0.,0.,1.),d)),b=cross(d,a);p=uGrip-d*q.y+a*q.x+b*q.z;n=normalize(-d*normal.y+a*normal.x+b*normal.z);}p+=n*.003*ex.x;/* \u3059\u305D\u306E\u6298\u308A\u8FD4\u3057\u306E\u5185\u3068\u5916\u304C\u3001\u540C\u3058\u5834\u6240\u306B\u91CD\u306A\u3089\u306A\u3044\u3088\u3046\u306B */vY=q.y;
  if(ex.x>.004||ex.z>.004||uCape>0.){vec3 a=normalize(abs(normal.y)>.9?cross(normal,vec3(1.,0.,0.)):cross(normal,vec3(0.,1.,0.))),b=cross(normal,a);vec3 m=cross(put(q+a*.004)-p,put(q+b*.004)-p);float l=length(m);if(l>1e-7){m/=l;n=normalize(mix(n,dot(m,n)<0.?-m:m,.85));}}
  /* \u30BF\u30A4\u30C4\u306E\u7CF8\u306E\u6DF7\u307F\u3050\u3042\u3044\uFF1A\u592A\u3044\u6240\u307B\u3069\u306E\u3073\u3066\u3001\u3046\u3059\u3044\u3002\u8DB3\u9996\u306F\u6DF7\u3080\u3002\u3072\u3056\u3092\u66F2\u3052\u308B\u3068\u3001\u524D\u306F\u306E\u3073\u3066\u3046\u3059\u304F\u3001\u3046\u3089\u306F\u5BC4\u3063\u3066\u6FC3\u3044 */vS=1.;if(uDen>0.){int i=q.x>0.?0:3;vec3 a=normalize(uJ[i+1]-uJ[i]),b=normalize(uJ[i+2]-uJ[i+1]);float bend=clamp(1.-dot(a,b),0.,1.),k=(q.y-.47)/.075,near=exp(-k*k)*bend,ank=exp(-pow((q.y-.12)/.03,2.));vS=mix(1.3,.84,smoothstep(.13,.68,q.y))*(1.+ank*.3)*(1.+near*(normal.z>0.?-.45:.8));}
  vN=n;vP=p*uH+uAt;/* \u8F2A\u90ED\u7DDA\uFF1A\u5916\u3078\u5C11\u3057\u3075\u304F\u3089\u307E\u305B\u305F\u88CF\u306E\u9762 */if(uEdge>0.)vP+=n*max(.0004,distance(cameraPosition,vP)*uEdge);vec4 e=viewMatrix*vec4(vP,1.);gl_Position=projectionMatrix*e;/* \u5916\u306E\u670D\u307B\u3069\u3001\u5965\u884C\u304D\u3060\u3051\u5C11\u3057\u624B\u524D\u306B\u7F6E\u304F\uFF1A\u91CD\u306A\u308A\u304C\u3074\u3063\u305F\u308A\u306E\u6240\u3067\u3001\u4E0B\u306E\u670D\u3084\u808C\u304C\u3061\u3089\u3064\u304B\u306A\u3044 */e.z+=mix(uLift.x,uLift.y,smoothstep(1.19,1.25,q.y))-(uEdge>0.?uCape*.12:0.);/* y\uFF1D\u80A9\u3072\u3082\u306E\u6240 */vec4 g=projectionMatrix*e;gl_Position.z=g.z/g.w*gl_Position.w;}`,fx=`${Qi}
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
  gl_FragColor=vec4(fogged(clamp(c,0.,1.),vP),a);}`;function xh(i,e,t,n){let s=o=>{let c=new te(1,1,1);return o&&c.set(...[1,3,5].map(l=>parseInt(o.slice(l,l+2),16)/255)),c},r=Object.assign({},It,i,{map:{value:t},uLo:{value:new te(...e.lo)},uSz:{value:new te(...e.hi.map((o,c)=>o-e.lo[c]))},uSheet:{value:new st(...e.size)},uBack:{value:new Je(...n.back?s(n.back).toArray():[0,0,0],n.back?1:0)},uTone:{value:Array.isArray(n.tone)?new te(...n.tone):s(n.tone)},uBase:{value:s(n.base)},uUnder:{value:Array.isArray(n.under)?new te(...n.under):s(n.under)},uWeave:{value:hx[n.weave||"none"]},uAmt:{value:n.amt==null?n.weave&&n.weave!=="none"?1:0:n.amt},uAlpha:{value:n.alpha==null?1:n.alpha},uDen:{value:n.den||0},uGloss:{value:n.gloss||0},uScale:{value:n.scale||1},uGrow:{value:n.grow||0},uDepth:{value:0},uStick:{value:n.stick||new Je(0,0,0,0)},uGrip:{value:n.grip||new te},uCape:{value:n.cape||0},uEdge:{value:n.edge||0},uToon:{value:n.toon||0},uDrape:{value:new st(...n.drape||[2.2,1])},uDent:{value:n.dent||0},uFine:{value:new Je(...n.fine?n.fine.slice(0,4):[-9,-9,99,99])},uPad:{value:n.pad||0},uLift:{value:new st(n.lift||0,n.strap||n.lift||0)},uTuck:{value:new st(...n.tuck||[0,0])},uClip:{value:new st(...n.clip||[-9,9])}}),a=o=>new At(Object.assign({uniforms:r,vertexShader:ux,fragmentShader:fx,side:Et},o));return n.edge?[a({side:Tt})]:n.alpha<1?[a({colorWrite:!1,depthWrite:!0}),a({transparent:!0,depthWrite:!1,depthFunc:As})]:[a({})]}var dx=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296),Mh=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),px=i=>"#"+i.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join(""),Ur=(i,e,t)=>{let n=Mh(i),s=Mh(e);return px(n.map((r,a)=>r+(s[a]-r)*t))},ut=Math.PI*2,Vs=(i,e,t,n)=>{let[s,r,a,o]=i,c=0;for(let l=r-e;l<r+o+e;l+=e*.86,c++)for(let f=s-e+c%2*e/2;f<s+a+e;f+=e)n(f+(t()-.5)*e*.34,l+(t()-.5)*e*.34,t)},yh=(i,e)=>{i.beginPath();let t=e.length,n=(r,a)=>[(r[0]+a[0])/2,(r[1]+a[1])/2],s=n(e[t-1],e[0]);i.moveTo(...s);for(let r=0;r<t;r++)i.quadraticCurveTo(...e[r],...n(e[r],e[(r+1)%t]));i.fill()},_h={none(){},stripe(i,e,t){i.fillStyle=t.c;for(let n=Math.ceil(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)t.from!=null&&n<t.from||t.to!=null&&n>t.to||(i.fillRect(e[0],n,e[2],t.w),t.twin&&i.fillRect(e[0],n+t.w*2.1,e[2],t.w))},pin(i,e,t){i.fillStyle=t.c;let n=Math.ceil(e[2]/2/t.g);for(let s=-n;s<=n;s++){let r=s*t.g+(t.off||0);i.fillRect(r-t.w/2,e[1],t.w,e[3]),t.twin&&i.fillRect(r+t.w*1.6,e[1],t.w,e[3]),t.c2&&(i.fillStyle=t.c2,i.fillRect(r+t.g/2-t.w*.2,e[1],t.w*.4,e[3]),i.fillStyle=t.c)}},gingham(i,e,t){i.fillStyle=t.c,i.globalAlpha=.5;for(let n=Math.floor(e[0]/t.g)*t.g;n<e[0]+e[2];n+=t.g)i.fillRect(n,e[1],t.g/2,e[3]);for(let n=Math.floor(e[1]/t.g)*t.g;n<e[1]+e[3];n+=t.g)i.fillRect(e[0],n,e[2],t.g/2);i.globalAlpha=1},madras(i,e,t){let n=[[0,.5,t.c],[.62,.06,t.c2],[.76,.14,t.c3||t.c2],[.94,.03,t.c2]];for(let s of[0,1])for(let[r,a,o]of n){i.fillStyle=o,i.globalAlpha=.42;let c=e[s],l=c+e[2+s];for(let f=Math.floor(c/t.g)*t.g+r*t.g;f<l;f+=t.g)s?i.fillRect(e[0],f,e[2],a*t.g):i.fillRect(f,e[1],a*t.g,e[3])}i.globalAlpha=1},dots(i,e,t,n){i.fillStyle=t.c;let s=t.g,r=0;for(let a=Math.floor(e[1]/s)*s;a<e[1]+e[3]+s;a+=s*.5,r++)for(let o=Math.floor(e[0]/s)*s+r%2*s/2;o<e[0]+e[2]+s;o+=s)i.beginPath(),i.arc(o,a,t.w,0,ut),i.fill()},leaf(i,e,t,n){Vs(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*ut);let o=t.g*(.42+.16*a());if(a()<.62){i.fillStyle=a()<.5?t.c:t.c2;for(let c=-4;c<=4;c++)i.save(),i.rotate(c*.3),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.12,o*.5,0,o*(1-Math.abs(c)*.09)),i.quadraticCurveTo(-o*.12,o*.5,0,0),i.fill(),i.restore()}else{i.fillStyle=t.c3;for(let c=0;c<5;c++)i.save(),i.rotate(c*ut/5),yh(i,[[0,0],[o*.3,o*.22],[o*.26,o*.56],[0,o*.5],[-o*.26,o*.56],[-o*.3,o*.22]]),i.restore();i.fillStyle=t.c4||t.c,i.beginPath(),i.arc(0,0,o*.1,0,ut),i.fill()}i.restore()})},floret(i,e,t,n){Vs(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate(a()*ut);let o=t.g*(.17+.07*a());i.strokeStyle=t.c2,i.lineWidth=t.g*.03,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.8,-o*1.1,o*.4,-o*2.3),i.stroke(),i.fillStyle=t.c2,yh(i,[[o*.5,-o*1.2],[o*1.5,-o*1.1],[o*1.1,-o*1.8]]),i.fillStyle=a()<.7?t.c:t.c3||t.c;for(let c=0;c<5;c++)i.beginPath(),i.arc(Math.cos(c*ut/5)*o*.62,Math.sin(c*ut/5)*o*.62,o*.46,0,ut),i.fill();i.fillStyle=t.c4||"#f6d670",i.beginPath(),i.arc(0,0,o*.32,0,ut),i.fill(),i.restore()})},ripple(i,e,t,n){Vs(e,t.g,n,(s,r,a)=>{let o=3+Math.floor(a()*3),c=a()*ut,l=t.g*(.08+.03*a());i.strokeStyle=a()<.75?t.c:t.c2;for(let f=1;f<=o;f++)i.lineWidth=t.g*.022*(1.4-f/o*.7),i.beginPath(),i.ellipse(s,r,l*f*1.35,l*f*.8,0,c+f*.7,c+f*.7+ut*(.62+.3*a())),i.stroke();a()<.3&&(i.fillStyle=t.c3,i.beginPath(),i.arc(s+l,r+l*.4,t.g*.03,0,ut),i.fill())})},pinwheel(i,e,t,n){Vs(e,t.g,n,(s,r,a)=>{let o=t.g*(.24+.12*a()),c=[t.c,t.c2,t.c3];i.save(),i.translate(s,r),i.rotate(a()*ut);let l=Math.floor(a()*3);for(let f=0;f<4;f++)i.save(),i.rotate(f*ut/4),i.fillStyle=c[(l+f%2)%3],i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.quadraticCurveTo(o*.9,o*.62,o*.42,o*.46),i.closePath(),i.fill(),i.restore();i.fillStyle=t.c4||"#fff",i.beginPath(),i.arc(0,0,o*.13,0,ut),i.fill(),i.restore()})},asagao(i,e,t,n){Vs(e,t.g,n,(s,r,a)=>{i.save(),i.translate(s,r),i.rotate((a()-.5)*1.2);let o=t.g*(.2+.07*a()),c=a()<.6?t.c:t.c2;i.strokeStyle=t.c3,i.lineWidth=t.g*.018,i.beginPath(),i.moveTo(-o*.6,-o*2),i.bezierCurveTo(o*1.4,-o*1.6,-o*1.3,-o*.7,0,0),i.stroke(),i.fillStyle=t.c3;for(let l of[-1,1])i.save(),i.translate(l*o*.7,-o*1.15),i.rotate(l*.7),yh(i,[[0,-o*.5],[o*.42,-o*.05],[o*.2,o*.42],[0,o*.2],[-o*.2,o*.42],[-o*.42,-o*.05]]),i.restore();i.fillStyle=c,i.beginPath();for(let l=0;l<=40;l++){let f=l/40*ut,m=o*(1+.05*Math.cos(f*5));i.lineTo(Math.cos(f)*m,Math.sin(f)*m)}i.fill(),i.fillStyle="rgba(255,255,255,.86)";for(let l=0;l<5;l++)i.save(),i.rotate(l*ut/5),i.beginPath(),i.moveTo(-o*.05,0),i.lineTo(0,o*.86),i.lineTo(o*.05,0),i.fill(),i.restore();i.beginPath(),i.arc(0,0,o*.27,0,ut),i.fill(),i.restore()})},flock(i,e,t,n){i.fillStyle=t.c,Vs(e,t.g,n,(s,r,a)=>{i.beginPath();for(let o=0;o<6;o++){let c=o/6*ut;i.moveTo(s,r),i.arc(s+Math.cos(c)*t.w,r+Math.sin(c)*t.w,t.w*.5,0,ut)}i.fill()})},drops(i,e,t,n){for(let s=0;s<(t.n||420);s++){let r=t.bot+(t.top-t.bot)*n()**1.9,a=e[0]+e[2]*n(),o=.0012+.0042*n()**3;i.fillStyle=t.c2,i.globalAlpha=.5,i.beginPath(),i.ellipse(a+o*.25,r-o*.3,o,o*1.25,0,0,ut),i.fill(),i.globalAlpha=.95,i.fillStyle=t.c,i.beginPath(),i.ellipse(a,r,o*.86,o*1.08,0,0,ut),i.fill()}i.globalAlpha=1},dip(i,e,t){let n=i.createLinearGradient(0,t.from,0,t.to);n.addColorStop(0,t.c),n.addColorStop(1,t.c+"00"),i.fillStyle=n,i.fillRect(...e)},block(i,e,t){for(let[n,s,r]of t.b)i.fillStyle=r,i.fillRect(e[0],n,e[2],s-n)}},mx={wave(i,e){i.strokeStyle=e.c,i.lineCap="round";for(let t=0;t<4;t++){i.lineWidth=.0075-t*.0012,i.beginPath();for(let n=0;n<=60;n++){let s=(n/60-.5)*e.s*(1-t*.13),r=-t*e.s*.115+Math.sin(n/60*ut*2.5+t*1.1)*e.s*.036;n?i.lineTo(s,r):i.moveTo(s,r)}i.stroke()}},two(i,e){i.fillStyle=e.c,i.fillRect(-e.s/2,.004,e.s,e.w||.012),i.fillStyle=e.c2||e.c,i.fillRect(-e.s/2,-.004-(e.w||.012),e.s,e.w||.012)},sun(i,e){i.fillStyle=e.c,i.beginPath(),i.arc(0,0,e.s*.3,0,ut),i.fill(),i.lineWidth=e.s*.055,i.strokeStyle=e.c2,i.lineCap="round";for(let t=0;t<14;t++){let n=t/14*ut;i.beginPath(),i.moveTo(Math.cos(n)*e.s*.39,Math.sin(n)*e.s*.39),i.lineTo(Math.cos(n)*e.s*(.47+.05*(t%2)),Math.sin(n)*e.s*(.47+.05*(t%2))),i.stroke()}},wheel(i,e){i.strokeStyle=e.c,i.lineWidth=e.s*.05;for(let t of[-.27,.27])i.beginPath(),i.arc(t*e.s,0,e.s*.2,0,ut),i.stroke();i.lineWidth=e.s*.04,i.lineJoin="round",i.beginPath(),i.moveTo(-.27*e.s,0),i.lineTo(-.1*e.s,.23*e.s),i.lineTo(.17*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.closePath(),i.moveTo(-.1*e.s,.23*e.s),i.lineTo(-.02*e.s,0),i.moveTo(.27*e.s,0),i.lineTo(.14*e.s,.32*e.s),i.lineTo(.21*e.s,.35*e.s),i.stroke()}};function Rd(i,e,t){let[n,s]=i.size,r=document.createElement("canvas");r.width=Math.round(n*t),r.height=Math.round(s*t);let a=r.getContext("2d"),o=e.c||"#ffffff",c=e.edge||Ur(o,"#1c1830",.28),l=[...i.name+o].reduce((x,b)=>x*31+b.charCodeAt(0)>>>0,7),f=e.alpha<1;a.fillStyle=o,a.fillRect(0,0,r.width,r.height);let m=(x,b)=>{let w=i.panels[x];if(!w)return;let[D,H,C,P,N,V]=w;a.save(),a.beginPath(),a.rect((D-.005)*t,(H-.005)*t,(C+.01)*t,(P+.01)*t),a.clip(),a.setTransform(t,0,0,-t,(D-N)*t,(H+P+V)*t),b(a,[N-.01,V-.01,C+.02,P+.02],x),a.restore()},u=(x,b)=>x.forEach(w=>m(w,b)),p=(x,b,w,D)=>{a.strokeStyle=D||"#2a2444",a.lineCap="round",a.lineJoin="round";for(let H=5;H>0;H--)a.globalAlpha=w/5,a.lineWidth=b*H/5,a.beginPath(),x.length===4?(a.moveTo(...x[0]),a.bezierCurveTo(...x[1],...x[2],...x[3])):x.forEach((C,P)=>P?a.lineTo(...C):a.moveTo(...C)),a.stroke();a.globalAlpha=1},v=(x,b,w)=>{a.strokeStyle=b||c,a.lineWidth=w||.0016,a.setLineDash([.006,.0032]),a.beginPath(),x.forEach((D,H)=>H?a.lineTo(...D):a.moveTo(...D)),a.stroke(),a.setLineDash([])},T=(x,b,w)=>{a.strokeStyle=w||c,a.lineWidth=b||.002,a.beginPath(),x.forEach((D,H)=>H?a.lineTo(...D):a.moveTo(...D)),a.stroke()},g=["front","back","sleeve","sfront","sback","collar","pocket","eri","upper"].filter(x=>i.panels[x]),h=[].concat(e.print||[]);for(let x of h)u(x.on||g.filter(b=>b!=="eri"&&b!=="upper"),(b,w,D)=>_h[x.p](b,w,x,dx(l+D.length*977+D.charCodeAt(1))));e.sleeve&&m("sleeve",(x,b)=>{x.fillStyle=e.sleeve,x.fillRect(...b)});for(let[x,b]of Object.entries(e.parts||{}))m(x,(w,D)=>{w.fillStyle=b,w.fillRect(...D)});for(let x of e.mark||[])m(x.on,b=>{b.save(),b.translate(x.u,x.v),x.rot&&b.rotate(x.rot),mx[x.m](b,x),b.restore()});let y=f?.4:1,S=i.name,A=i.panels.front?i.panels.front[5]+.03:0;if(/tee|singlet|camp|over|blouse|sheer|veil/.test(S)){for(let x of["front","back"])m(x,()=>{for(let b of[1,-1])p([[b*.215,1.15],[b*.17,1.135],[b*.12,1.11],[b*.07,1.1]],.02,.066*y),p([[b*.21,1.12],[b*.17,1.08],[b*.13,1.02],[b*.115,.95]],.02,.054*y),p([[b*.2,1],[b*.16,.985],[b*.1,.995],[b*.05,.98]],.02,.038*y),p([[b*.13,A+0],[b*.125,A+.06],[b*.14,A+.1],[b*.15,A+.15]],.024,.041*y)});m("sleeve",()=>{for(let x of[-.14,-.02,.1])p([[x,.17],[x+.02,.21],[x-.01,.25],[x+.015,i.hide.arm||.3]],.02,.046*y)})}if(/wide|shorts|runner/.test(S))for(let x of["front","back"])m(x,()=>{for(let b of[1,-1])p([[b*.02,.8],[b*.06,.825],[b*.1,.83],[b*.16,.86]],.022,.066),p([[b*.025,.78],[b*.06,.77],[b*.1,.745],[b*.14,.75]],.02,.05),p([[b*.11,.72],[b*.1,.6],[b*.115,.45],[b*.105,A]],.034,.041)});let R=Mh(o).reduce((x,b)=>x+b,0)<330,_=e.fold?e.fold:R?Ur(o,"#060a1c",.5):Ur(o,"#1b2c5e",.34),d=(x,b,w,D,H=.62)=>{let C=[],P=[];for(let N=0;N<=14;N++){let V=N/14,W=1-V,X=W*W*x[0]+2*W*V*b[0]+V*V*w[0],K=W*W*x[1]+2*W*V*b[1]+V*V*w[1],O=2*W*(b[0]-x[0])+2*V*(w[0]-b[0]),L=2*W*(b[1]-x[1])+2*V*(w[1]-b[1]),z=Math.hypot(O,L)||1,G=D*Math.sin(Math.PI*V**.7)*.5;C.push([X-L/z*G,K+O/z*G]),P.unshift([X+L/z*G*.35,K-O/z*G*.35])}a.fillStyle=_,a.globalAlpha=H,a.beginPath(),[...C,...P].forEach((N,V)=>V?a.lineTo(...N):a.moveTo(...N)),a.fill(),a.globalAlpha=1},M=x=>{x(1),x(-1)};if(S==="slim")for(let x of["front","back"])m(x,()=>M(b=>{let w=b*.072;e.press&&(T([[w+b*.0025,.9],[w+b*.0025,.3]],.0022,e.press+"55"),T([[w,.9],[w,.3]],.0018,_+"66")),T([[b*.2,.98],[b*.2,.18]],.0016,_),v([[b*.1965,.98],[b*.1965,.18]],c,.0012),d([b*.012,.8],[b*.05,.812],[b*.1,.835],.006,.26),b>0?(d([.13,.545],[.1,.52],[.06,.528],.007,.34),d([.035,.7],[.07,.66],[.085,.6],.007,.26)):d([-.12,.49],[-.09,.478],[-.05,.492],.006,.3),d([b*.055,.985],[b*.06,.95],[b*.063,.9],.006);for(let[D,H,C,P]of[[.03,.3,.12,.009],[.16,.275,.07,.01],[.035,.25,.13,.009],[.15,.232,.06,.008],[.04,.215,.14,.007]])d([b*D,H+.012],[b*(D+C)/2,H-.012],[b*C,H+.004],P,.5)}));if(S==="cape"&&e.bind)for(let x of["front","back"])m(x,(b,w)=>{let D=C=>.965-.12*Math.cos(C-.85)-.09*Math.max(0,Math.cos(C-.85))**5;b.fillStyle=e.bind,b.beginPath();let H=[];for(let C=0;C<=160;C++){let P=w[0]+w[2]*C/160,N=x==="front"?P/.24:-Math.sign(P||1)*(Math.PI-Math.abs(P)/.24);H.push([P,D(N)+.011])}b.moveTo(w[0],w[1]),H.forEach(C=>b.lineTo(...C)),b.lineTo(w[0]+w[2],w[1]),b.fill()});if(S==="cape")for(let x of["front","back"])m(x,()=>{for(let[b,w,D]of[[-.3,.98,.022],[-.19,.9,.026],[-.08,.86,.02],[.04,.8,.026],[.14,.86,.02],[.25,.84,.028],[.34,.98,.02]])d([b*.62,1.27],[b*.92,1.12],[b*1.06,w],D)});let F=e.stitch===void 0?c:e.stitch;if(i.panels.front&&F&&(u(["front","back"],(x,b)=>{if(!/yukata/.test(S))for(let w of[.016,.0185])v([[b[0],A+w+(S==="blouse"?.02:0)],[b[0]+b[2],A+w+(S==="blouse"?.02:0)]],F)}),m("sleeve",(x,b)=>{let w=b[1]+b[3]-.04;v([[b[0],w-.016],[b[0]+b[2],w-.016]],F)})),/wide|shorts|runner|slim/.test(S)&&(m("front",()=>{T([[0,.99],[0,.8]],.0016),S!=="runner"&&(a.strokeStyle=c,a.lineWidth=.0016,a.beginPath(),a.moveTo(.022,.97),a.lineTo(.022,.88),a.quadraticCurveTo(.018,.862,0,.855),a.stroke());for(let x of[1,-1])a.strokeStyle=c,a.lineWidth=.0022,a.beginPath(),a.moveTo(x*.105,.965),a.quadraticCurveTo(x*.12,.9,x*.2,.885),a.stroke()}),m("back",()=>{if(T([[0,.99],[0,.8]],.0016),S!=="runner")for(let x of[1,-1]){let b=x*.095;T([[b-.045,.915],[b+.045,.915],[b+.045,.835],[b,.815],[b-.045,.835],[b-.045,.915]],.0018)}}),e.side&&u(["front","back"],(x,b,w)=>{x.fillStyle=e.side;for(let D of[1,-1])x.fillRect(D>0?.212:-.4,b[1],.188,b[3])}),m("rib",(x,b)=>{x.fillStyle=e.waist||o,x.fillRect(...b),e.cord&&(x.strokeStyle=e.cord,x.lineWidth=.004)})),m("rib",(x,b)=>{e.rib&&(x.fillStyle=e.rib,x.fillRect(...b))}),m("pocket",(x,b)=>{T([[b[0]+.02,b[1]+b[3]-.042],[b[0]+b[2]-.02,b[1]+b[3]-.042]],.0018)}),m("collar",()=>{}),m("button",(x,b)=>{x.fillStyle=e.button||Ur(o,"#ffffff",.6),x.fillRect(...b),x.fillStyle="rgba(30,20,40,.55)";for(let[w,D]of[[-1,-1],[1,1],[-1,1],[1,-1]])x.beginPath(),x.arc(w*.0011,.01+D*.0011,7e-4,0,ut),x.fill()}),S==="yukata"&&(m("front",(x,b)=>p([[-.03,.9],[-.05,.7],[-.045,.4],[-.06,.1]],.016,.16)),m("back",()=>T([[0,.08],[0,1.4]],.0016)),u(["sfront","sback"],(x,b)=>{p([[.2,1.2],[.24,1.1],[.23,1],[.27,.93]],.016,.13),p([[.36,1.2],[.34,1.1],[.38,1],[.36,.93]],.016,.11)}),m("eri",(x,b)=>{x.fillStyle=e.eri||o,x.fillRect(...b)}),m("obi",(x,b)=>{x.fillStyle=e.obi,x.fillRect(...b),_h.stripe(x,b,{w:.0035,g:.027,c:e.obi2}),x.fillStyle=e.obi3||e.obi2,x.fillRect(b[0],1.044,b[2],.009)}),m("knot",(x,b)=>{x.fillStyle=e.obi,x.fillRect(...b),_h.stripe(x,b,{w:.0035,g:.027,c:e.obi2}),p([[-.17,.05],[-.1,.02],[-.05,.02],[-.02,.012]],.013,.3),p([[.17,.05],[.1,.02],[.05,.02],[.02,.012]],.013,.3)})),i.kind==="shoe"){let x=e.sole||"#f6f3ea",b=i.panels.upper&&(w=>m("upper",(D,H)=>{for(let C of[0,.16])D.save(),D.beginPath(),D.rect(H[0],C?.158:-.02,H[2],C?.2:.178),D.clip(),D.translate(0,C),w(D,H),D.restore()}));m("sole",(w,D)=>{if(w.fillStyle=x,w.fillRect(...D),e.sole2&&(w.fillStyle=e.sole2,w.fillRect(D[0],S==="canvas"?.014:-.02,D[2],S==="canvas"?.004:.027)),S==="espa")for(let H=0;H<90;H++)w.fillStyle=H%2?"#c79a5a":"#e4c48a",w.save(),w.translate(-.15+H*.0037,0),w.transform(1,0,.6,1,0,0),w.fillRect(0,-.02,.0037,.06),w.restore()}),S==="racer"&&b(w=>{w.fillStyle=e.c2,w.beginPath(),w.moveTo(-.11,0),w.lineTo(-.045,0),w.quadraticCurveTo(-.045,.06,-.07,.125),w.lineTo(-.12,.125),w.fill(),w.beginPath(),w.moveTo(.145,0),w.lineTo(.09,0),w.quadraticCurveTo(.098,.028,.08,.08),w.lineTo(.15,.08),w.fill(),w.strokeStyle=e.c3,w.lineWidth=.007,w.lineCap="round";for(let D of[0,.014])w.beginPath(),w.moveTo(-.034+D,.028),w.quadraticCurveTo(.012+D,.034,.036+D,.062),w.stroke()}),S==="canvas"&&b(w=>{v([[-.03,.02],[-.028,.1]],e.c3||c),v([[.022,.02],[.03,.05],[.02,.09]],e.c3||c),w.fillStyle=e.c2||c,w.fillRect(-.105,.05,.022,.06)}),m("cap",(w,D)=>{w.fillStyle=x,w.fillRect(...D)}),m("lace",(w,D)=>{w.fillStyle=e.lace||"#ffffff",w.fillRect(...D)}),S==="sport"&&b(w=>{w.fillStyle=e.c2||c,w.fillRect(-.15,.046,.32,.0014),w.fillRect(-.15,.053,.32,.0014)}),m("buckle",(w,D)=>{w.fillStyle=e.metal||"#e6d3a0",w.fillRect(...D)}),m("wood",(w,D)=>{w.fillStyle=e.wood||"#d9b07c",w.fillRect(...D),e.top&&(w.fillStyle=e.top,w.fillRect(D[0],.0065,D[2],.02))}),m("strap",(w,D)=>{if(w.fillStyle=e.strap||"#c8354a",w.fillRect(...D),e.strap2){w.fillStyle=e.strap2;for(let H=0;H<26;H++)w.beginPath(),w.arc(-.1+H*.008,.03+H%2*.004-.002,.0011,0,ut),w.fill()}})}return/legs|ankles/.test(S)&&e.leg&&m("skin",(x,b)=>{let w=e.leg;if(w.p==="dots"){x.fillStyle=w.c;for(let C=0,P=.1;P<.8;P+=.02,C++)for(let N=-.36+C%2*.0125;N<.36;N+=.025)x.beginPath(),x.arc(N,P,.0034,0,ut),x.fill()}let D=.3456,H=C=>{for(let P of[-.18,.18])x.save(),x.beginPath(),x.rect(P-.178,0,.356,.9),x.clip(),x.translate(P,0),C(),x.restore()};if(w.p==="ribs"&&H(()=>{let C=D/36;for(let P=-19;P<=19;P++)x.fillStyle=w.c,x.fillRect((P+.5)*C-C*.2,0,C*.4,.9),x.fillStyle=w.c2,x.fillRect(P*C-C*.14,0,C*.28,.9)}),w.p==="cable"&&H(()=>{let C=D/6,P=.036,N=.0112;for(let V=-3;V<=3;V++){let W=V*C;for(let X of[-.5,-.4,.4,.5])x.fillStyle=w.c,x.fillRect(W+X*C-.0011,0,.0022,.9);x.fillStyle=Ur(o,w.c,.45),x.fillRect(W-N*1.55,0,N*3.1,.9);for(let X=-P;X<.9;X+=P/2)for(let[K,O]of[[.0118,w.c],[.0088,o],[.0036,w.c2]])x.strokeStyle=O,x.lineWidth=K,x.lineCap="round",x.beginPath(),x.moveTo(W-N*.78,X),x.bezierCurveTo(W-N*.78,X+P*.3,W+N*.78,X+P*.22,W+N*.78,X+P*.52),x.stroke()}}),w.p==="net"&&H(()=>{let C=D/34,P=C*1.35;x.strokeStyle=x.fillStyle=w.c,x.lineWidth=w.w||.0014;for(let N=-100;N<40;N++)for(let V of[1,-1])x.beginPath(),x.moveTo(V*N*C,0),x.lineTo(V*(N*C+.9/P*C),.9),x.stroke();for(let N=0;N*P/2<.9;N++)for(let V=-18;V<=18;V++)x.beginPath(),x.arc((V+N%2/2)*C,N*P/2,.0013,0,ut),x.fill()}),w.p==="argyle"&&H(()=>{let C=D/6,P=.098;for(let N=-1;N*P/2<.95;N++)for(let V=-4;V<=4;V++){let W=(V+(N&1)/2)*C,X=N*P/2;x.fillStyle=N&1?w.c:w.c2,x.beginPath(),x.moveTo(W,X-P/2),x.lineTo(W+C/2,X),x.lineTo(W,X+P/2),x.lineTo(W-C/2,X),x.fill()}x.strokeStyle=w.c3,x.lineWidth=.0013,x.setLineDash([.004,.002]);for(let N=-30;N<30;N++)for(let V of[1,-1])x.beginPath(),x.moveTo((N+.25)*C*V,0),x.lineTo((N+.25+.9/P)*C*V,.9),x.stroke();x.setLineDash([])}),w.p==="flora"&&H(()=>{let C=D/4;x.fillStyle=x.strokeStyle=w.c,x.lineCap="round";for(let P=-3;P<=3;P++){let N=P*C,V=(P&1)*.06;x.lineWidth=.0016,x.beginPath();for(let W=0;W<=.9;W+=.006){let X=N+Math.sin((W+V)/.12*ut)*C*.2;W?x.lineTo(X,W):x.moveTo(X,W)}x.stroke();for(let W=-.12+V;W<.95;W+=.06){let X=Math.round((W-V)/.06),K=X%2?1:-1,O=N+K*C*.2;x.save(),x.translate(O+K*.006,W+.03-.03*(X%2,0));for(let L=0;L<5;L++)x.save(),x.rotate(L*ut/5+X),x.beginPath(),x.ellipse(0,.0082,.0046,.0066,0,0,ut),x.fill(),x.restore();x.restore();for(let L of[-1,1])x.save(),x.translate(N-K*C*.12,W+.012*L),x.rotate(K*(.9+.5*L)),x.beginPath(),x.ellipse(0,.007,.0028,.0075,0,0,ut),x.fill(),x.restore()}}}),w.p==="rib"){x.fillStyle=w.c;for(let C=-.36;C<.36;C+=.0125)x.fillRect(C,0,.0036,.9)}if(w.p==="seam"){x.fillStyle=w.c;for(let C of[-.18,.18])x.fillRect(C+Math.sign(C)*.079,0,.007,.9)}if(w.p==="panel"){x.fillStyle=w.c;for(let C of[-1,1])x.beginPath(),x.moveTo(C*.235,.8),x.bezierCurveTo(C*.235,.6,C*.27,.5,C*.25,.3),x.lineTo(C*.262,.1),x.lineTo(C*.285,.1),x.bezierCurveTo(C*.275,.3,C*.3,.5,C*.262,.8),x.fill()}if(w.p==="diamond"){x.strokeStyle=w.c,x.lineWidth=.0016;let C=.03;for(let P=-1.2;P<1.2;P+=C)x.beginPath(),x.moveTo(P,0),x.lineTo(P+.42,.9),x.moveTo(P,0),x.lineTo(P-.42,.9),x.stroke()}}),r}var Zi={weave:"poplin"},Or={weave:"jersey"},Ci={weave:"linen"},gx={weave:"denim"};var wA={nagi:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u80CC\u4E2D\u3060\u3051\u306B\u3001\u6CE2\u306E\u3057\u3057\u3085\u3046",wear:[["tee",{...Or,c:"#eef1ee",rib:"#dfe5e3",mark:[{on:"back",m:"wave",u:0,v:1.13,s:.2,c:"#2f7f95"}]}],["wide",{...Ci,c:"#39607c",edge:"#22415a",waist:"#33566f"}]],shoe:["canvas",{c:"#e9e4d6",c2:"#39607c",lace:"#ffffff",sole2:"#39607c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u8272\u306E\u30B7\u30A2\u30FC\u30B7\u30E3\u30C4\u3092\u3001\u767D\u3044\u30BF\u30F3\u30AF\u30C8\u30C3\u30D7\u306B\u91CD\u306D\u308B",wear:[["singlet",{...Or,c:"#f6f3ea"}],["shorts",{...Ci,c:"#2f4f6b",waist:"#2f4f6b"}],["sheer",{weave:"organza",c:"#8fd3e8",alpha:.4,edge:"#4f9db8",button:"#ffffff"}]],shoe:["strappy",{c:"#8a6a4c",sole:"#c9a57c"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"3\u6BB5\u306E\u30EF\u30F3\u30D4\u30FC\u30B9\u3002\u4E0B\u3078\u884C\u304F\u307B\u3069\u3001\u8272\u304C\u6DF1\u3044",wear:[["dress",{weave:"poplin",c:"#dcecee",edge:"#7fa9b4",print:[{p:"block",b:[[.2,.488,"#5f9fb4"],[.488,.738,"#9cc8d2"]]}]}]],shoe:["espa",{...Ci,c:"#f4efe2"}]},{id:"run",n:"\u904B\u52D5",say:"\u8EFD\u3044\u7DE8\u307F\u76EE\u306E\u30B7\u30E3\u30C4\u3068\u3001\u3072\u3056\u4E0B\u307E\u3067\u306E\u904B\u52D5\u7528\u30BF\u30A4\u30C4",wear:[["singlet",{weave:"mesh",c:"#2a8c9c",edge:"#17606e",mark:[{on:"back",m:"two",u:0,v:1.12,s:.16,w:.02,c:"#f2b84a",c2:"#dff0ee"}]}],["runner",{weave:"poplin",c:"#1f3344",side:"#dff0ee",waist:"#16283a"}]],tights:{c:"#22313f",den:.985,hem:.3,foot:0,leg:{p:"panel",c:"#2f5e70"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#f2b84a",c2:"#e08a2c",c3:"#ffffff",sole:"#ffffff",sole2:"#2a8c9c"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u767D\u5730\u306B\u3001\u85CD\u306E\u6C34\u306E\u8F2A",wear:[["yukata",{...Zi,c:"#f3f4ef",edge:"#c9d3d6",eri:"#f3f4ef",print:[{p:"ripple",g:.135,c:"#27517e",c2:"#5d9bb8",c3:"#d9604f"}],obi:"#27517e",obi2:"#4b7ba6",obi3:"#e8c56a"}]],shoe:["geta",{wood:"#c99a64",strap:"#27517e",strap2:"#ffffff"}]}],ren:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"\u5927\u304D\u306A\u8449\u306E\u958B\u895F\u30B7\u30E3\u30C4",wear:[["camp",{weave:"poplin",c:"#f4c23a",edge:"#b9841c",button:"#fff6dc",print:[{p:"leaf",g:.125,c:"#1f5f58",c2:"#2f8a6c",c3:"#e4503f",c4:"#fbe7a6"}]}],["shorts",{...gx,c:"#34507e",edge:"#d99a4a",stitch:"#d99a4a",waist:"#34507e"}]],shoe:["sport",{c:"#e4503f",c2:"#f7d9a0",sole:"#2a2f3c"}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u6C34\u7389\u306E\u30C1\u30E5\u30FC\u30EB\u3092\u3001\u8D64\u3044\u30B9\u30AB\u30FC\u30C8\u306B\u91CD\u306D\u308B",wear:[["tee",{...Or,c:"#fbf7ec",rib:"#e4503f",hemTuck:1,print:[{p:"stripe",w:.009,g:.034,c:"#26304a",from:.9,to:1.2}]}],["skirt",{...Zi,c:"#d8463c",waist:"#d8463c",rib:"#26304a"}],["tulle",{weave:"organza",c:"#ffc9bd",alpha:.26,edge:"#f2a497",stitch:null,print:[{p:"dots",g:.085,w:.0062,c:"#26304a"}]}]],tights:{c:"#26304a",den:.72,leg:{p:"dots",c:"#141a2c"}},shoe:["canvas",{c:"#e4503f",c2:"#26304a",lace:"#ffffff",sole2:"#26304a"}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u683C\u5B50\u306E\u30B7\u30E3\u30C4\u3092\u7FBD\u304A\u308B",wear:[["tee",{...Or,c:"#26304a",rib:"#26304a",mark:[{on:"front",m:"sun",u:0,v:1.1,s:.15,c:"#f4c23a",c2:"#f4c23a"}]}],["shorts",{...Ci,c:"#f1e6cc",waist:"#f1e6cc"}],["over",{...Ci,c:"#fbf3df",edge:"#c96f4a",print:[{p:"madras",g:.105,c:"#e8743c",c2:"#2b8c8c",c3:"#f4c23a"}]}]],shoe:["espa",{...Zi,c:"#e8743c"}]},{id:"run",n:"\u904B\u52D5",say:"\u81EA\u8EE2\u8ECA\u306E\u5370\u3068\u3001\u5DE6\u53F3\u3067\u8272\u306E\u3061\u304C\u3046\u305D\u3067",wear:[["tee",{weave:"mesh",c:"#f4c23a",rib:"#26304a",sleeve:"#26304a",edge:"#b9841c",mark:[{on:"front",m:"wheel",u:0,v:1.07,s:.19,c:"#26304a"}],print:[{p:"block",b:[[.8,.9,"#e4503f"]],on:["front","back"]}]}],["runner",{weave:"poplin",c:"#26304a",side:"#e4503f",waist:"#26304a"}]],tights:{c:"#1c2233",den:.985,hem:.12,foot:0,leg:{p:"panel",c:"#e4503f"},gloss:.12},shoe:["racer",{weave:"mesh",c:"#e4503f",c2:"#a92c2c",c3:"#ffe08a",sole:"#ffffff",sole2:"#26304a"}]},{id:"yukata",n:"\u6D74\u8863",say:"\u7D3A\u5730\u306B\u3001\u56DE\u308B\u98A8\u8ECA",wear:[["yukata",{...Zi,c:"#232c4c",edge:"#131a33",eri:"#232c4c",print:[{p:"pinwheel",g:.135,c:"#f4c23a",c2:"#e4503f",c3:"#f6efe0",c4:"#232c4c"}],obi:"#f4c23a",obi2:"#e39a2a",obi3:"#e4503f"}]],shoe:["geta",{wood:"#7a4a32",strap:"#e4503f",strap2:"#ffe9b8"}]}],kaya:[{id:"town",n:"\u753A\u3092\u6B69\u304F",say:"2\u672C\u305A\u3064\u306A\u3089\u3076\u3001\u7D30\u3044\u3057\u307E",wear:[["blouse",{...Zi,c:"#fbf8f0",edge:"#cfc4c4",rib:"#fbf8f0",button:"#e2dccb",print:[{p:"pin",w:.0028,g:.032,twin:1,c:"#7f6aa0"}]}],["skirt",{...Ci,c:"#5c4674",rib:"#4d3a63"}]],tights:{c:"#2b2336",den:.62},shoe:["strappy",{c:"#3a2c3f",sole:"#6b5148",gloss:.3}]},{id:"sheer",n:"\u30B7\u30FC\u30B9\u30EB\u30FC",say:"\u82B1\u3092\u6563\u3089\u3057\u305F\u30B7\u30A2\u30FC\u306E\u7FBD\u7E54\u308A",wear:[["tee",{...Or,c:"#f7f2ea",rib:"#efe7dc",mark:[{on:"front",m:"two",u:0,v:1.09,s:.1,w:.005,c:"#d9553f",c2:"#7f6aa0"}]}],["wide",{...Ci,c:"#efe9dd",waist:"#efe9dd",edge:"#c4b9a8"}],["veil",{weave:"organza",c:"#c9b3df",alpha:.42,edge:"#9c80ba",stitch:null,print:[{p:"flock",g:.07,w:.0052,c:"#f8f1ff"}]}]],shoe:["strappy",{c:"#c9a06a",sole:"#e2c79c",gloss:.3}]},{id:"dress",n:"\u6D77\u306E\u305D\u3070",say:"\u6731\u8272\u306E\u5C0F\u82B1\u306E\u30EF\u30F3\u30D4\u30FC\u30B9",wear:[["dress",{...Zi,c:"#fbf4ea",edge:"#d8a493",print:[{p:"floret",g:.062,c:"#d9553f",c2:"#7a8f62",c3:"#8d74ae"}]}]],shoe:["espa",{...Ci,c:"#d9553f"}]},{id:"run",n:"\u904B\u52D5",say:"\u80F8\u306B2\u672C\u306E\u7DDA\u3002\u3059\u305D\u306B\u5207\u308C\u3053\u307F",wear:[["singlet",{weave:"mesh",c:"#e4553c",edge:"#a8331f",print:[{p:"stripe",w:.014,g:9,twin:1,c:"#fff6ea"},{p:"block",b:[[1.075,1.089,"#fff6ea"],[1.103,1.117,"#fff6ea"]]}]}],["runner",{weave:"poplin",c:"#2c2440",waist:"#2c2440"}]],tights:{c:"#2c2440",den:.985,hem:.46,foot:0,gloss:.12},shoe:["racer",{weave:"mesh",c:"#fbf6ec",c2:"#e4553c",c3:"#2c2440",sole:"#ffffff",sole2:"#e4553c"}]},{id:"yukata",n:"\u6D74\u8863",say:"2\u672C\u306E\u3057\u307E\u306B\u3001\u671D\u9854",wear:[["yukata",{...Zi,c:"#4a3a66",edge:"#2e2244",eri:"#4a3a66",print:[{p:"pin",w:.004,g:.052,twin:1,c:"#6b5890"},{p:"asagao",g:.17,c:"#e98fa6",c2:"#a9c4ee",c3:"#7fae8c"}],obi:"#f0e2c4",obi2:"#d9b98a",obi3:"#d9553f"}]],shoe:["geta",{wood:"#3b2a2c",strap:"#e98fa6",strap2:"#ffffff"}]}]};var bh={nagi:[{id:"cape",line:34e-5,toon:1,n:"\u96E8\u4E0A\u304C\u308A\u306E\u30B1\u30FC\u30D7",say:"\u5DE6\u306E\u524D\u304C\u9577\u3044\u3001\u306A\u306A\u3081\u306E\u3059\u305D\u3002\u96E8\u306E\u8272\u306E\u3001\u3046\u3059\u3044\u5E03",wear:[["knit",{weave:"none",c:"#343b45",edge:"#20252d",rib:"#343b45",print:[{p:"pin",w:.0022,g:.0085,c:"#2a3039"}]}],["slim",{weave:"denim",amt:.6,c:"#7f92a4",edge:"#4c5e72",waist:"#7f92a4",fold:"#223044",press:"#a9bac8",print:[{p:"dip",c:"#2b3a4b",from:.2,to:.86}]}],["cape",{weave:"none",c:"#a9dbe0",edge:"#6fb3bd",back:"#4d8f9e",gloss:.35,bind:"#2f7c8b",print:[{p:"drops",c:"#e4f7f8",c2:"#5fa9b5",top:1.2,bot:.74}],parts:{cord:"#e23b56"}}],["umbrella",{weave:"none",c:"#e23b56",parts:{wood:"#c79a62",metal:"#dfe5e8",strap:"#b02840"}}]],shoe:["rain",{weave:"none",c:"#f1f5f5",edge:"#b9c9cd",sole:"#2f7c8b",gloss:.5,parts:{lip:"#2f7c8b"}}]}]},vx=["tee","singlet","camp","over","blouse","dress","yukata","knit"],xx=["skirt","wide","shorts","runner","dress","yukata","slim"];function Cd(i){let e=i.wear.filter(([,n])=>!(n.alpha<1)).map(([n])=>n),t=[];return e.some(n=>vx.includes(n)&&n!=="over")||t.push("\u900F\u3051\u306A\u3044\u4E0A\u7740\u304C\u306A\u3044"),e.some(n=>xx.includes(n))||t.push("\u900F\u3051\u306A\u3044\u30B9\u30AB\u30FC\u30C8\u304B\u30BA\u30DC\u30F3\u304C\u306A\u3044"),t}var yx=/^slim$/,Pd=[.941,.69,.643];async function Id(i){let e=await fetch(i);if(!e.ok)throw new Error("wear.bin "+e.status);let t=new Uint8Array(await e.arrayBuffer());t[0]===31&&t[1]===139&&(t=new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let n=new DataView(t.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a={};for(let l of s)a[l.name]={h:l,make(){if(this.g)return this.g;let f=t.slice(r+l.at,r+l.at+l.bin).buffer,m=new zt,u=l.n,p=0,v=(T,g)=>{let h=new T(f,p,g);return p+=h.byteLength,h};m.setIndex(new Rt(v(Uint16Array,l.ni),1));for(let[T,g,h,y]of[["position",Uint16Array,3,1],["uv",Uint16Array,2,1],["normal",Int8Array,3,1],["si",Uint8Array,4,0],["sw",Uint8Array,4,1],["ex",Uint8Array,3,1]])m.setAttribute(T,new Rt(v(g,u*h),h,!!y));return this.g=m}};let o=l=>{let f=l.geometry,m=f.attributes,u=l.material.uniforms,p=u.map.value.image,v=document.createElement("canvas");v.width=p.width,v.height=p.height;let T=v.getContext("2d",{willReadFrequently:!0});T.drawImage(p,0,0);let g=T.getImageData(0,0,v.width,v.height).data,h=[];for(let y=0;y<m.position.count;y++){if(m.sway.getX(y)>0||Math.hypot(...Pd.map((_,d)=>m.shade.getComponent(y,d)-_))>.03)continue;let S=Math.abs(u.uLo.value.x+m.position.getX(y)*u.uSz.value.x),A=u.uLo.value.y+m.position.getY(y)*u.uSz.value.y;if(!(S>.5||A>1.31&&A<1.36&&S<.05))continue;let R=(Math.min(v.height-1,Math.floor(m.uv.getY(y)*v.height))*v.width+Math.min(v.width-1,Math.floor(m.uv.getX(y)*v.width)))*4;h.push([g[R],g[R+1],g[R+2]])}return h.length?(h.sort((y,S)=>y[0]+y[1]+y[2]-S[0]-S[1]-S[2]),h[Math.floor(h.length*.6)].map(y=>y/255)):[.95,.8,.7]};function c(l,f,m){m=m||{};let u=Cd(f);if(u.length)throw new Error(f.id+"\uFF1A"+u.join("\u3001"));let p=l.root.children.find(le=>le.isMesh&&le.geometry.attributes.shade),v=p.material.uniforms,T=p.geometry,g=m.px||900,h=new Kt,y=[],S=o(p),A=l.root.children.filter(le=>le.isMesh&&le.geometry.attributes.shade).map(le=>{let B=le.geometry,xe=B.attributes,Se=B.index,Ie=Se?Se.count:xe.position.count,me=Se?Be=>Se.getX(Be):Be=>Be,je=[];for(let Be=0;Be<Ie;Be+=3){let Te=me(Be),U=Math.abs(v.uLo.value.x+xe.position.getX(Te)*v.uSz.value.x),E=v.uLo.value.y+xe.position.getY(Te)*v.uSz.value.y,ne=xe.sway.getX(Te)>0||Math.abs(xe.shade.getZ(Te)-.353)<.004,ve=Math.hypot(...Pd.map((fe,Ee)=>xe.shade.getComponent(Te,Ee)-fe))<.03;(ne||E>1.355||ve&&(U>.53||U<.075&&E>1.308))&&je.push(Te,me(Be+1),me(Be+2))}return B.setIndex(je),[B,Se]}),R=Array.from({length:6},()=>new te),_=Array.from({length:6},()=>new te),d={uB:v.uB,uFig:v.uFig||fd(),uBr:v.uBr,uH:v.uH,uAt:v.uAt,uSway:{value:new te},uHip:{value:new te},uHang:{value:[new te(0,-1,0),new te(0,-1,0)]},uJ:{value:R},uArm:{value:_}},M=(()=>{let le=document.createElement("canvas");le.width=le.height=4;let B=le.getContext("2d");return B.fillStyle="#fff",B.fillRect(0,0,4,4),le})();function F(le,B,xe){let Se=a[le];if(!Se)throw new Error("\u670D\u304C\u306A\u3044 "+le);let Ie=Se.make(),me=new ur(B?Rd(Se.h,B,Math.min(B.px||g,2048/Math.max(...Se.h.size))):M);me.colorSpace=hn,me.flipY=!1,me.anisotropy=8;let je=f.line&&!(xe.alpha<1)?f.line:0,Be=xh(d,Se.h,me,{toon:f.toon,...xe}).concat(je?xh(d,Se.h,me,{...xe,edge:je}):[]),Te=Be.map((U,E)=>{let ne=new bt(Ie,U);return ne.frustumCulled=!1,ne.renderOrder=xe.alpha<1?20+E:0,h.add(ne),ne});return y.push({name:le,L:Te,t:me,g:Ie}),Te}let x=(le,B)=>le.forEach(xe=>xe.geometry=B),b=(le,B)=>{let xe=a[le],Se=xe.make().clone(),Ie=Se.attributes.position,me=xe.h.lo,je=xe.h.hi,Be=[];for(let Te=0;Te<Se.index.count;Te+=3){let U=[0,1,2].map(E=>Se.index.getX(Te+E));U.some(E=>B(Math.abs(me[0]+Ie.getX(E)*(je[0]-me[0])),me[1]+Ie.getY(E)*(je[1]-me[1])))&&Be.push(...U)}return Se.setIndex(Be),Se},w=f.wear.filter(([,le])=>!(le.alpha<1)).map(([le])=>a[le].h.hide),D=Math.max(0,...w.map(le=>le.arm||0)),H=Math.min(9,...w.map(le=>le.leg||9)),C=a[f.shoe[0]].h.hide.foot,P=f.tights,N={weave:"skin",amt:0,tone:S};{let le=F("arms",null,N);D&&x(le,b("arms",B=>B>D))}{let le=F("chest",null,{...N,grow:-.0015});D&&x(le,b("chest",B=>B<.07))}let V=P?{weave:P.weave||"tights",base:P.c,tone:null,under:S,den:P.den,gloss:P.gloss||0,amt:P.den<.9?.25:.5}:null,W=H>1?.8:H;(!P||P.hem)&&!a[f.shoe[0]].h.hide.shin&&x(F("legs",null,N),b("legs",(le,B)=>B<(P?P.hem+.02:W))),P&&x(F("legs",{c:P.c,leg:P.leg,px:P.leg?2200:0},{...V,grow:.0016,lift:.001}),b("legs",(le,B)=>B<W&&B>(P.hem||0))),C&&P&&P.foot!==0&&a.ankles&&F("ankles",{c:P.c,leg:P.leg,px:P.leg?2200:0},{...V,grow:.0016,lift:.001}),C||(P&&P.foot!==0?F("feet",{c:P.c},{...V,grow:4e-4}):F("feet",{c:"#ffffff",parts:{nail:"#ffd9d0"}},N));let X=new Je(0,-1,0,1),K=new te,O=.745,L=0,z=le=>f.wear.some(([B])=>B===le),G=f.wear.filter(([le])=>a[le].h.hide.hem),j=z("skirt"),J=j?9:Math.min(9,...G.filter(([le,B])=>le!=="over"&&!(B.alpha<1)).map(([le])=>a[le].h.hide.hem)),k={tee:.013,singlet:.012,camp:.016,blouse:.014,over:.026,sheer:.025,veil:.03,tulle:.026},Z={knit:.005,taper:.01,slim:.01,barrel:.01,trail:.022,float:.03,bishop:.006,letter:.02,lapel:.026,belt:.016,post:.023,cape:.034,umbrella:.004};for(let[le,B]of f.wear){let xe=G.some(([Ie])=>Ie===le),Se=j&&xe&&!(B.alpha<1);F(le,B,{stick:le==="umbrella"?X:null,grip:K,back:B.back,lift:Z[le]?Z[le]:B.alpha<1?.045:le==="over"?.013:xe?.009:j?.014:.004,strap:le==="singlet"||le==="dress"?.034:0,weave:B.weave,base:B.c,alpha:B.alpha,gloss:B.gloss,amt:B.amt,scale:B.scale,pad:Se?0:k[le],drape:xe?[1.5,0]:null,toon:f.toon&&yx.test(le)?.45:f.toon,cape:le==="cape"?.043:0,dent:/^(cape|umbrella)$/.test(le)?0:le==="singlet"||le==="dress"||le==="knit"?.05:.046,tuck:Se?[.985,.19]:null,clip:Se?[.978,9]:!xe&&J<9&&!(B.alpha<1)?[-9,J+.03]:null}).forEach(Ie=>{le!=="over"&&xe&&z("over")&&(Ie.geometry=b(le,(me,je)=>me<(je>1?.1:.15)))})}{let[le,B]=f.shoe;F(le,B,{lift:.003,fine:a[le].h.panels.upper,weave:B.weave||(le==="strappy"?"leather":le==="geta"?"wood":le==="canvas"?"poplin":"none"),gloss:B.gloss==null?.06:B.gloss})}l.root.add(h);let ie=a[f.shoe[0]].h.lift*v.uH.value,re=le=>({p:le.clone(),v:new te}),Y=re(new te),se=[re(new te(0,-1,0)),re(new te(0,-1,0))],q=new te,ee=new te,ue=new te,_e=new te,he=!0,Ae=(le,B,xe,Se)=>{for(let Ie=0,me=Math.max(1,Math.ceil(Se/.008)),je=Se/me;Ie<me;Ie++)le.v.addScaledVector(q.copy(ee).sub(le.p).multiplyScalar(B).addScaledVector(le.v,-xe),je),le.p.addScaledVector(le.v,je)},Me=(le,B)=>(B.copy(l.bone(le)).sub(v.uAt.value).divideScalar(v.uH.value),B);function we(le,B){B=B||{};let xe=B.yaw||0,Se=B.v||0,Ie=v.uB.value,me=Math.sin(xe),je=Math.cos(xe);["leftUpperLeg","leftLowerLeg","leftFoot","rightUpperLeg","rightLowerLeg","rightFoot"].forEach((Te,U)=>Me(Te,R[U])),["leftUpperArm","leftLowerArm","leftHand","rightUpperArm","rightLowerArm","rightHand"].forEach((Te,U)=>Me(Te,_[U]));{let Te=_[4],U=_[5];K.copy(U).addScaledVector(q.copy(U).sub(Te).normalize(),.075);let E=Math.min(1,(K.y+ie/v.uH.value)/O),ne=Math.sqrt(1-E*E),ve=Math.cos(xe),fe=Math.sin(xe);q.set((-.8*ve+.6*fe)*ne,-E,(.8*fe+.6*ve)*ne);let Ee=Math.max(0,Math.min(1,(Se-.8)/1.2));L+=(Ee-L)*(he?1:1-Math.exp(-le/.18));let Ce=.42*Math.max(0,Math.min(1,((U.x-(R[0].x+R[3].x)/2)*me+(U.z-(R[0].z+R[3].z)/2)*je)/.2));q.lerp(ee.set(-me*Ce-ve*.08,-.9,-je*Ce+fe*.08),L).normalize(),X.set(q.x,q.y,q.z,1),K.addScaledVector(q,-.035*L),K.x-=ve*.02*L,K.z+=fe*.02*L}if(B.hold){let U=(E,ne,ve,fe,Ee)=>Ee.set(Ie[51].x*E+Ie[51].y*ne+Ie[51].z*ve+Ie[51].w*fe,Ie[52].x*E+Ie[52].y*ne+Ie[52].z*ve+Ie[52].w*fe,Ie[53].x*E+Ie[53].y*ne+Ie[53].z*ve+Ie[53].w*fe);U(-.6125,1.2475,-.025,1,K),U(0,0,-1,0,q).normalize(),q.y-=.7*(1-.6*L),q.normalize(),X.set(q.x,q.y,q.z,1),K.addScaledVector(q,-.03*L)}d.uHip.value.copy(R[0]).add(R[3]).multiplyScalar(.5);let Be=d.uHip.value;he&&ue.copy(Be),_e.copy(Be).sub(ue).divideScalar(Math.max(le,.001)),ue.copy(Be),ee.set(-me*Math.min(.09,Se*.017)-_e.x*.05,-Math.max(-.4,Math.min(.4,_e.y))*.05,-je*Math.min(.09,Se*.017)-_e.z*.05),he&&(Y.p.copy(ee),Y.v.set(0,0,0)),Ae(Y,90,11,Math.min(le,.05)),d.uSway.value.copy(Y.p),[["left",1],["right",-1]].forEach(([,Te],U)=>{let E=(U?15:7)*3;ee.set(-Ie[E].y,-Ie[E+1].y,-Ie[E+2].y).multiplyScalar(.22);let ne=Math.max(0,-Ie[E+1].x*Te),ve=.3+.55*ne+Se*.05,fe=.16+.1*ne;ee.x+=Math.cos(xe)*Te*fe-me*ve,ee.z+=-Math.sin(xe)*Te*fe-je*ve,ee.y-=1,ee.normalize(),he&&(se[U].p.copy(ee),se[U].v.set(0,0,0)),Ae(se[U],70,9,Math.min(le,.05)),d.uHang.value[U].copy(se[U].p)}),he=!1}return{root:h,step:we,off:()=>{l.root.remove(h);for(let[le,B]of A)le.setIndex(B);for(let le of y){le.t.dispose();for(let B of le.L)B.material.dispose(),B.geometry!==le.g&&B.geometry.dispose()}},lift:ie,reset(){he=!0},tris:y.reduce((le,B)=>le+B.L[0].geometry.index.count/3,0)+T.index.count/3,draws:y.reduce((le,B)=>le+B.L.length,1),skin:S,U:d,made:y}}return{dress:c,items:a}}var xt=i=>document.getElementById(i),Qt=new URLSearchParams(location.search),NA=Math.PI*2,Ah=(i,e,t)=>Math.max(e,Math.min(t,i));var zr=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255),Ih={rina:"\u30EA\u30CA",coco:"\u30B3\u30B3",sora:"\u30BD\u30E9",yuna:"\u30E6\u30CA",toki:"\u30C8\u30AD",mata:"\u30E1\u30A4",kagami:"\u30AB\u30CE",biri:"\u30CB\u30B3",sumi:"\u30B9\u30DF",chika:"\u30C1\u30AB",aki:"\u30A2\u30AD",mio:"\u30DF\u30AA",saki:"\u30B5\u30AD",tomo:"\u30C8\u30E2",nagi:"\u30CD\u30BB\u30DE",ren:"\u30D3\u30E2\u30CA",kaya:"\u30AB\u30D4\u30DE",shino:"\u30B7\u30CE",ritsu:"\u30EA\u30C4",maki:"\u30DE\u30AD",taku:"\u30BF\u30AF",sou:"\u30BD\u30A6",kai:"\u30AB\u30A4"},Gr={real:{n:"\u73FE\u5B9F",bg:"#111a38",ink:"#8fa4e8",lamp:"#ffc878",hero:"#fff1de"},tria:{n:"\u30C8\u30E9\u30A4\u30A2",bg:"#eef9f1",ink:"#2f8f5e",lamp:"#ff7a1a",hero:"#23324a",day:1},athlon:{n:"\uFF13",bg:"#062b4a",ink:"#5fc6ec",lamp:"#ffe08a",hero:"#eafcff"}},Ws={stand:["\u7ACB\u3064","run",0],walk:["\u6B69\u304F","run",1.4],run:["\u8D70\u308B","run",5],bike:["\u3053\u3050","bike",8.5],swim:["\u6CF3\u3050","swim",1.5],dive:["\u3082\u3050\u308B","swim",2.4]},Dd={H:["\u8EAB\u9577",145,195,1,"cm"],muU:["\u4E0A\u534A\u8EAB\u306E\u7B4B\u8089",.6,1.8,.02],muL:["\u811A\u306E\u7B4B\u8089",.6,1.8,.02],fat:["\u8102\u80AA",.4,2.2,.02],low:["\u8102\u80AA\u306E\u3064\u304F\u6240",-.8,.8,.02]},_x={bare:"\u7D20\u9854",day:"\u3075\u3060\u3093",full:"\u3057\u3063\u304B\u308A"},Mx={"":"\u3082\u3068\u306E\u8272",fair:"\u660E\u308B\u3044",warm:"\u9EC4\u307F",tan:"\u65E5\u3084\u3051",deep:"\u3053\u3044"},Fd={"":["\u3075\u3064\u3046",null],sun:["\u307E\u3076\u3057\u3044",{squint:.9,knit:.3}],cold:["\u5BD2\u3044",{shrug:1,knit:.5,sad:.2}],tired:["\u3064\u304B\u308C\u305F",{tire:1,sad:.45,squint:.25}],glad:["\u3046\u308C\u3057\u3044",{smile:1,brow:.5}],sad:["\u3055\u3073\u3057\u3044",{sad:1}]},Bd=(i,e)=>i==="H"?`${Math.round(e)}cm`:i==="low"?e<-.12?"\u304A\u306A\u304B\u30FB\u8155":e>.12?"\u8170\u30FB\u811A":"\u5168\u4F53":`${Math.round(e*100)}%`,bx=Qt.get("only")&&Qt.get("only").split(",").filter(i=>Ih[i]),qe={who:Qt.get("who")||"rina",act:Qt.get("act")||"run",world:Qt.get("world")||"real",all:Qt.has("all"),mus:Qt.has("mus"),slow:Qt.has("slow"),near:Qt.has("near"),make:Qt.get("make")||"bare",skin:Qt.get("skin")||"",mood:""};un||(delete Gr.athlon,delete Ws.bike);Ws[qe.act]||(qe.act="run");Gr[qe.world]||(qe.world="real");var Jn=null,An=[],Sh=0,Th=0,Qn=+(Qt.get("yaw")||.75),ui=+(Qt.get("pitch")||.1),$i=1,Eh=0,kr=[1,1],Hr={},Ml=new Xo({canvas:xt("cv"),antialias:!0,preserveDrawingBuffer:Qt.has("still")}),fi=new rr,pn=new Yt(26,1,.05,80),Pi=new Os(700);fi.add(Pi.mesh);fi.background=new rt;pn.layers.enable(1);var Ax=new At({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU;void main(){float r=length(vU);gl_FragColor=vec4(.02,.03,.08,.34*smoothstep(1.,.1,r));}"}),Rh=[],wh=null,Ld=i=>!un&&bh[i.id]&&Ws[qe.act][1]==="run";function wx(i){if(!Ld(i)){i.w&&(i.w.off(),i.w=null);return}i.w||i.busy||(i.busy=!0,wh=wh||Id("wear-hero.bin?v=1"),wh.then(t=>{i.busy=!1,An.includes(i)&&Ld(i)&&!i.w&&(i.w=t.dress(i,bh[i.id].at(-1),{px:innerWidth<800?700:900}))}).catch(t=>{console.error(t)}))}var Sx=i=>{i.w&&(i.w.off(),i.w=null),fi.remove(i.root),i.root.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})};function Al(){let i=Gr[qe.world],e=zr(i.bg),t=document.documentElement.style;It.uBg.value.setRGB(...e),It.uTop.value.setRGB(...e),It.uFog.value=.02,It.uDay.value=i.day||0,It.uKeep.value=0;{let n=i.day?{sun:[.5,.72,.62],c:[.5,.46,.38],sky:[.66,.7,.76],gnd:[.5,.5,.48]}:{sun:[.5,.72,.62],c:[.46,.45,.44],sky:[.56,.58,.68],gnd:[.36,.36,.46]};It.uSun.value.set(...n.sun).normalize(),It.uSunC.value.set(...n.c),It.uSkyC.value.set(...n.sky),It.uGndC.value.set(...n.gnd)}fi.background.setRGB(...e,Ut);for(let n of An)n.look.uInk.value.setRGB(...zr(i.hero)),n.look.uTint.value=1,n.look.uMus.value=qe.mus?1:0,n.look.uHot.value.setRGB(...i.day?[.86,.16,.05]:[1,.38,.14]),n.bikeMat.color.setRGB(...zr(i.lamp),Ut);t.setProperty("--bg",i.bg),t.setProperty("--ink",i.day?"#1d2b3a":"#eef4ff"),t.setProperty("--lamp",i.lamp),t.setProperty("--line",i.day?"rgb(29 43 58/.35)":"rgb(238 244 255/.35)"),document.querySelector("meta[name=theme-color]").content=i.bg}function bl(){for(An.forEach(Sx),An=(qe.all?bx||Jn.ids.filter(i=>Ih[i]):[qe.who]).map(i=>{let e=Jn.make(i);return fi.add(e.root),e.makeup(qe.make),e.skin(qe.skin),e});Rh.length<An.length;){let i=new bt(new Vi(1,1).rotateX(-Math.PI/2),Ax);i.position.y=.004,Rh.push(i),fi.add(i)}Al();for(let i=0;i<40;i++)Lh(1/60);Tx()}function Lh(i){let[,e,t]=Ws[qe.act],n=An.length,s=e==="run"?.85:2.1;Th+=t*i,Sh+=i,An.forEach((r,a)=>{let o=(a-(n-1)/2)*s,c=qe.act==="swim";wx(r),r.set({mode:e,hold:!!r.w,x:o,y:e==="swim"?1:r.w?r.w.lift:0,z:0,yaw:(qe.act==="stand",0),v:t*(e==="run"&&t>3?.55+.45*r.body.power:1),vy:0,bank:0,pitch:0,tilt:0,surf:c?1:0,coast:!1,feel:qe.feel,look:qe.look},Sh,i),r.w&&r.w.step(i,{v:t,yaw:0,hold:1})}),Rh.forEach((r,a)=>{r.visible=a<n&&e!=="swim",r.position.x=(a-(n-1)/2)*s,r.scale.set(e==="bike"?.7:.62,1,e==="bike"?2:.62)})}function Ch(){let i=Ws[qe.act][1],e=Gr[qe.world],t=zr(e.ink),n=zr(e.bg),s=t.map((g,h)=>g*.4+n[h]*.6),r=An.length,a=r>1?(r-1)*(i==="run"?.85:2.1):0;Pi.begin();let o=qe.act==="swim"?1:0,c=Th%1,l=Math.ceil(3+a/2);if(qe.act!=="dive"){for(let g=-l;g<=l;g++)Pi.line([g,o,-7],[g,o,7],s,un?.8:.25);for(let g=-7;g<=7;g++){let h=y=>qe.act==="swim"?Math.sin(y*1.7+g+Sh*1.4)*.018:0;if(qe.act==="swim")for(let y=-l;y<l;y++)Pi.line([y,o+h(y),g-c],[y+1,o+h(y+1),g-c],s,un?.8:.25);else Pi.line([-l,o,g-c],[l,o,g-c],s,un?.8:.25)}}else for(let g=0;g<60;g++){let h=Math.sin(g*91.7)*3,y=1+Math.sin(g*37.1)*1.4,S=((g*.77-Th)%12+12)%12-6;Pi.line([h,y,S],[h,y,S+.16],s,un?1:.4)}Pi.end();let f=kr[0]/kr[1];if(qe.near&&r===1){let g=An[0].head(),h=.62/2/Math.tan(pn.fov*Math.PI/360)*Math.max(1,.75/f)*$i;pn.aspect=f,pn.position.set(g.x+Math.sin(Qn)*Math.cos(ui)*h,g.y+.05+Math.sin(ui)*h,g.z+Math.cos(Qn)*Math.cos(ui)*h),pn.lookAt(g.x,g.y+.05,g.z),pn.updateProjectionMatrix(),Ml.render(fi,pn);return}let m=[0,i==="swim"?.95:i==="bike"?.8:.84,0],u=i==="run"?.35:.9,p=(i==="run"?1.05:2)+a*Math.abs(Math.cos(Qn)),v=Math.max(i==="swim"?1.5:i==="bike"?1.75:1.95,p/f),T=v/2/Math.tan(pn.fov*Math.PI/360)*$i+(a/2*Math.abs(Math.sin(Qn))+u)*.6;pn.aspect=f,pn.position.set(m[0]+Math.sin(Qn)*Math.cos(ui)*T,m[1]+Math.sin(ui)*T,m[2]+Math.cos(Qn)*Math.cos(ui)*T),pn.lookAt(...m),pn.updateProjectionMatrix(),Ml.render(fi,pn)}function Dh(){let i=innerWidth,e=innerHeight,t=i>820,n=xt("panel").getBoundingClientRect(),s=Math.max(80,t?i-n.width:i),r=Math.max(80,t?e:e-n.height);kr[0]===s&&kr[1]===r||(kr=[s,r],Ml.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),Ml.setSize(s,r),It.uRes.value.set(s/2,r/2),It.uPx.value=.62)}function Tx(){let i=Jn.body(qe.who);xt("num").innerHTML=[["\u8EAB\u9577",`${Math.round(i.height*100)}cm`],["\u4F53\u91CD",`${i.mass.toFixed(1)}kg`],["\u4F53\u8102\u80AA",`${Math.round(i.fat*100)}%`],["\u7B4B\u8089",`${Math.round(i.muscle*100)}%`],["\u91CD\u5FC3\u306E\u9AD8\u3055",`${Math.round(i.com*100)}cm`],["\u811A\u306E\u529B\uFF08\u4F53\u91CD\u3042\u305F\u308A\uFF09",`${i.power.toFixed(2)}\u500D`]].map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(""),xt("body").hidden=qe.all,xt("look").hidden=!An.some(e=>e.dressy);for(let e in Dd){let t=(Hr[qe.who]||{})[e]??Jn.flesh(qe.who)[e];xt("t-"+e).value=t,xt("o-"+e).textContent=Bd(e,t)}}function jn(){let i=(e,t)=>{for(let n of xt(e).children)n.setAttribute("aria-pressed",n.dataset.v===t)};i("who",qe.all?"all":qe.who),i("act",qe.act),i("world",qe.world),i("make",qe.make),i("skin",qe.skin),i("mood",qe.mood),xt("mus").setAttribute("aria-pressed",qe.mus),xt("slow").setAttribute("aria-pressed",qe.slow),xt("near").setAttribute("aria-pressed",qe.near)}var Xs=(i,e)=>{xt(i).innerHTML=Object.entries(e).map(([t,n])=>`<button data-v="${t}">${n}</button>`).join("")};Xs("who",{...Ih,all:"\u5168\u54E1"});Xs("act",Object.fromEntries(Object.entries(Ws).map(([i,e])=>[i,e[0]])));Xs("world",Object.fromEntries(Object.entries(Gr).map(([i,e])=>[i,e.n])));Xs("make",_x);Xs("skin",Mx);Xs("mood",Object.fromEntries(Object.entries(Fd).map(([i,e])=>[i,e[0]])));xt("tune").innerHTML=Object.entries(Dd).map(([i,[e,t,n,s]])=>`<label for="t-${i}"><span>${e}</span><output id="o-${i}"></output><input id="t-${i}" type="range" min="${t}" max="${n}" step="${s}"></label>`).join("");xt("who").addEventListener("click",i=>{let e=i.target.closest("button");!e||!Jn||(qe.all=e.dataset.v==="all",qe.all||(qe.who=e.dataset.v),jn(),bl())});xt("act").addEventListener("click",i=>{let e=i.target.closest("button");e&&(qe.act=e.dataset.v,jn())});xt("world").addEventListener("click",i=>{let e=i.target.closest("button");e&&(qe.world=e.dataset.v,jn(),Al())});for(let[i,e]of[["make",(t,n)=>t.makeup(n)],["skin",(t,n)=>t.skin(n)],["mood",()=>{qe.feel=Fd[qe.mood][1]}]])xt(i).addEventListener("click",t=>{let n=t.target.closest("button");n&&(qe[i]=n.dataset.v,An.forEach(s=>e(s,qe[i])),jn())});xt("mus").addEventListener("click",()=>{qe.mus=!qe.mus,jn(),Al()});xt("near").addEventListener("click",()=>{qe.near=!qe.near,jn()});xt("slow").addEventListener("click",()=>{qe.slow=!qe.slow,jn()});var Ph=0,Nd=()=>{Ph=0,Jn.shape(qe.who,Hr[qe.who]),bl()};xt("tune").addEventListener("input",i=>{let e=i.target.id.slice(2);Hr[qe.who]={...Hr[qe.who]||{},[e]:+i.target.value},xt("o-"+e).textContent=Bd(e,+i.target.value),Ph||(Ph=setTimeout(Nd,60))});xt("reset").addEventListener("click",()=>{delete Hr[qe.who],Nd()});{let i=new Map,e=0,t=xt("cv");t.addEventListener("pointerdown",n=>{t.setPointerCapture(n.pointerId),i.set(n.pointerId,[n.clientX,n.clientY]),e=0}),t.addEventListener("pointermove",n=>{let s=i.get(n.pointerId);if(s&&(i.size===1&&(Qn-=(n.clientX-s[0])*.008,ui=Ah(ui+(n.clientY-s[1])*.006,-.5,1.4)),s[0]=n.clientX,s[1]=n.clientY,i.size===2)){let[r,a]=[...i.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);e&&($i=Ah($i*e/o,.3,2)),e=o}});for(let n of["pointerup","pointercancel"])t.addEventListener(n,s=>{i.delete(s.pointerId),e=0});t.addEventListener("wheel",n=>{n.preventDefault(),$i=Ah($i*Math.exp(n.deltaY*.001),.3,2)},{passive:!1}),addEventListener("keydown",n=>{/INPUT/.test(n.target.tagName)||(n.key==="ArrowLeft"?Qn-=.1:n.key==="ArrowRight"&&(Qn+=.1))})}addEventListener("resize",Dh);new ResizeObserver(Dh).observe(xt("panel"));function Ud(i){requestAnimationFrame(Ud);let e=Math.min(.05,(i-Eh)/1e3);Eh=i,!document.hidden&&(Lh(e*(qe.slow?.2:1)),Ch())}(async()=>{Dh(),jn();try{Jn=await Ed("frame.bin?v=11")}catch(i){xt("msg").textContent="\u30AD\u30E3\u30E9\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044",console.error(i);return}xt("msg").hidden=!0;for(let i of[...xt("who").children])i.dataset.v!=="all"&&!Jn.ids.includes(i.dataset.v)&&i.remove();Jn.ids.includes(qe.who)||(qe.who="rina",jn()),bl(),window.__ch={st:qe,STAND:as,sc:fi,floor:Pi,pose:Lh,draw:Ch,dress:bl,buttons:jn,paint:Al,get men(){return An},K:Jn,cam:(i,e,t)=>{Qn=i,ui=e,$i=t||1}},Qt.has("still")?Ch():requestAnimationFrame(i=>{Eh=i,Ud(i)})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
